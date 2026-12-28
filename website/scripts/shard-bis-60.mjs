#!/usr/bin/env node
/**
 * Splits monolithic `js/data/bis-60-data.js` (~15.4 MB) into 9 deduplicated
 * per-class JSON shards under `dist/js/data/bis-shards/` (~400 KB–1.2 MB each)
 * plus a compact `manifest.json`. Identical `doll.horde` entries are collapsed
 * to `"@sameAsAlliance"` to cut payload ~40% further.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIS_PATH = path.join(ROOT, 'js', 'data', 'bis-60-data.js');
const OUT_DIR = path.join(ROOT, 'dist', 'js', 'data', 'bis-shards');

function compactDoll(obj) {
  if (!obj || !obj.doll || !obj.doll.alliance || !obj.doll.horde) return obj;
  const copy = { ...obj, doll: { alliance: obj.doll.alliance, horde: {} } };
  let deduped = 0;
  for (const [slot, hItem] of Object.entries(obj.doll.horde)) {
    const aItem = obj.doll.alliance[slot];
    if (aItem && JSON.stringify(aItem) === JSON.stringify(hItem)) {
      copy.doll.horde[slot] = '@sameAsAlliance';
      deduped++;
    } else {
      copy.doll.horde[slot] = hItem;
    }
  }
  return { compacted: copy, deduped };
}

export function shardBis60(outDir = OUT_DIR) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(BIS_PATH, 'utf8'), ctx);
  const data = ctx.window.WOW_BIS_DATA_60;
  const meta = ctx.window.WOW_BIS_METADATA_60;

  fs.mkdirSync(outDir, { recursive: true });
  const manifest = {
    version: meta?.version || '1.60.1.71619',
    lastUpdated: meta?.lastUpdated || '2026-12-27',
    classes: data.classes,
    shards: {}
  };

  let totalBytes = 0;
  let totalDeduped = 0;

  for (const cls of data.classes || []) {
    const cObj = data[cls.id];
    if (!cObj) continue;
    const compactSpecs = (cObj.specs || []).map(sp => {
      const r1 = compactDoll(sp);
      totalDeduped += r1.deduped || 0;
      const nextSp = r1.compacted || sp;
      if (Array.isArray(nextSp.wowheadSets)) {
        nextSp.wowheadSets = nextSp.wowheadSets.map(ws => {
          const r2 = compactDoll(ws);
          totalDeduped += r2.deduped || 0;
          return r2.compacted || ws;
        });
      }
      return nextSp;
    });
    const shard = { ...cObj, specs: compactSpecs };
    const json = JSON.stringify(shard);
    const outFile = path.join(outDir, `${cls.id}.json`);
    fs.writeFileSync(outFile, json, 'utf8');
    manifest.shards[cls.id] = { file: `js/data/bis-shards/${cls.id}.json`, bytes: Buffer.byteLength(json, 'utf8'), specs: compactSpecs.length };
    totalBytes += Buffer.byteLength(json, 'utf8');
  }

  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  const origBytes = fs.statSync(BIS_PATH).size;
  console.log(`✓ Sharded bis-60-data.js into ${Object.keys(manifest.shards).length} class shards (${(totalBytes / 1048576).toFixed(2)} MB total vs ${(origBytes / 1048576).toFixed(2)} MB monolithic; ${totalDeduped} duplicate faction slots collapsed)`);
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  shardBis60();
}
