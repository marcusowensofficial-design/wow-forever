#!/usr/bin/env node
/**
 * Comprehensive verification of the Dec 14, 2026 Raid Loot Overhaul (375 buffed items)
 * across ForeverDungeonJournal and all WoW Forever website data files.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FDJ_ROOT = path.join(ROOT, '..', 'addons', 'ForeverDungeonJournal');

function loadWindow(relPath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window;
}

const diffs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'scraped', 'wowhead-dec14-raid-diffs.json'), 'utf8'));
const dec14 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json'), 'utf8')).items;

const errors = [];
const assert = (cond, msg) => { if (!cond) errors.push(msg); };

// Expected iLvl map for all 375 buffed items
const expectedIlvl = new Map();
for (const d of diffs) {
  const ilvlCh = (d.changes || []).find(c => c.startsWith('Item Level:'));
  if (ilvlCh) {
    const m = ilvlCh.match(/➞\s*(\d+)/);
    if (m) expectedIlvl.set(d.id, Number(m[1]));
  }
}
console.log(`[verify-dec14] Checking ${diffs.length} buffed items (${expectedIlvl.size} with explicit iLvl bumps)...`);

// 1. Check FDJ Data/Raids.lua & Data/ItemReqLevels.lua
const raidsLua = fs.readFileSync(path.join(FDJ_ROOT, 'Data', 'Raids.lua'), 'utf8');
const raidsIds = new Set([...raidsLua.matchAll(/\{(\d{4,6}),/g)].map(m => Number(m[1])));
for (const d of diffs) {
  if (['Onyxia', 'Barrow Deeps', 'Hyjal Summit'].includes(d.section)) {
    assert(raidsIds.has(d.id), `FDJ Data/Raids.lua missing [${d.section}] item ${d.id} (${d.name})`);
  }
}

const reqLua = fs.readFileSync(path.join(FDJ_ROOT, 'Data', 'ItemReqLevels.lua'), 'utf8');
const reqIlvlById = new Map();
for (const m of reqLua.matchAll(/\[(\d+)\]\s*=\s*\d+,[^\r\n]*\(iLvl (\d+)\)/g)) {
  reqIlvlById.set(Number(m[1]), Number(m[2]));
}
for (const [id, wantIlvl] of expectedIlvl) {
  if (reqIlvlById.has(id)) {
    assert(reqIlvlById.get(id) === wantIlvl, `FDJ ItemReqLevels.lua stale iLvl for ${id}: got ${reqIlvlById.get(id)}, want ${wantIlvl}`);
  }
}
console.log(`[verify-dec14] FDJ check complete (Raids.lua has ${raidsIds.size} IDs, ItemReqLevels checked).`);

// 2. Check js/data/item-database-data.js
const itemDb = loadWindow('js/data/item-database-data.js').WOW_ITEM_DATABASE;
const dbMap = new Map(itemDb.rows.map(r => [r[0], r]));
for (const d of diffs) {
  const r = dbMap.get(d.id);
  assert(!!r, `item-database-data.js missing buffed item ${d.id} (${d.name})`);
  if (r && expectedIlvl.has(d.id)) {
    assert(r[3] === expectedIlvl.get(d.id), `item-database-data.js stale iLvl for ${d.id} (${d.name}): got ${r[3]}, want ${expectedIlvl.get(d.id)}`);
  }
}
console.log(`[verify-dec14] item-database-data.js checked (${itemDb.rows.length} rows).`);

// 3. Check js/data/gear-sets-data.js (18 T1 sets)
const gearSets = loadWindow('js/data/gear-sets-data.js').WOW_GEAR_SETS;
const t1Sets = gearSets.filter(s => s.id >= 2098 && s.id <= 2115);
assert(t1Sets.length === 18, `Expected 18 Tier 1 sets, got ${t1Sets.length}`);
for (const s of t1Sets) {
  for (const p of s.pieces) {
    assert(p.icon && p.icon !== 'inv_misc_questionmark', `gear-sets-data.js T1 piece ${p.itemId} (${p.name}) still has questionmark icon`);
    assert(p.stats && p.stats.length > 0, `gear-sets-data.js T1 piece ${p.itemId} (${p.name}) missing stats`);
    if (expectedIlvl.has(p.itemId)) {
      assert(p.ilvl === expectedIlvl.get(p.itemId), `gear-sets-data.js T1 piece ${p.itemId} stale iLvl: got ${p.ilvl}, want ${expectedIlvl.get(p.itemId)}`);
    }
  }
}
console.log(`[verify-dec14] gear-sets-data.js checked (18 T1 sets, 108 pieces).`);

// 4. Check js/data/tier1-raids-data.js
const t1Raids = loadWindow('js/data/tier1-raids-data.js').WOW_TIER1_RAIDS_DATA;
let t1DropCount = 0;
for (const r of t1Raids.raids) {
  for (const b of r.bosses) {
    for (const it of b.loot) {
      t1DropCount++;
      if (expectedIlvl.has(it.id)) {
        assert(it.ilvl === expectedIlvl.get(it.id), `tier1-raids-data.js stale iLvl for ${it.id} (${it.name}): got ${it.ilvl}, want ${expectedIlvl.get(it.id)}`);
      }
    }
  }
}
for (const s of t1Raids.tier1Sets) {
  for (const p of s.pieces) {
    if (expectedIlvl.has(p.itemId)) {
      assert(p.ilvl === expectedIlvl.get(p.itemId), `tier1-raids-data.js T1 piece ${p.itemId} stale iLvl: got ${p.ilvl}, want ${expectedIlvl.get(p.itemId)}`);
    }
  }
}
const handsTok = t1Raids.tokenMatrix.slots.find(s => s.slot === 'Hands');
const legsTok = t1Raids.tokenMatrix.slots.find(s => s.slot === 'Legs');
assert(handsTok?.tokens?.harbinger === 279036 && legsTok?.tokens?.harbinger === 279039, 'tier1-raids-data.js missing T1 Hands/Legs token IDs');
console.log(`[verify-dec14] tier1-raids-data.js checked (${t1DropCount} boss drops + 18 T1 sets).`);

// 5. Check js/data/bis-60-data.js & js/data/bis-t1-data.js
function checkBisDataset(relPath, globalName) {
  const data = loadWindow(relPath)[globalName];
  let checkedItems = 0;
  function checkItem(it, ctxLabel) {
    if (!it || !it.itemId) return;
    const id = Number(it.itemId);
    if (!expectedIlvl.has(id)) return;
    checkedItems++;
    const want = expectedIlvl.get(id);
    assert(it.ilvl === want, `${relPath} [${ctxLabel}] stale iLvl for ${id} (${it.name}): got ${it.ilvl}, want ${want}`);
    if (Array.isArray(it.lines)) {
      const ilvlLine = it.lines.find(l => /^Item Level \d+$/i.test(l));
      if (ilvlLine) {
        const lineNum = Number(ilvlLine.match(/\d+/)[0]);
        assert(lineNum === want, `${relPath} [${ctxLabel}] stale tooltip line "${ilvlLine}" for ${id} (${it.name}), want ${want}`);
      }
    }
  }
  for (const cls of data.classes) {
    for (const sp of data[cls.id].specs) {
      for (const side of ['alliance', 'horde']) {
        for (const [k, it] of Object.entries(sp.doll?.[side] || {})) checkItem(it, `${cls.id}/${sp.id}/doll/${side}/${k}`);
      }
      for (const sl of sp.slots || []) {
        for (const it of sl.items || []) checkItem(it, `${cls.id}/${sp.id}/slot/${sl.slotId}`);
      }
      for (const ws of sp.wowheadSets || []) {
        for (const side of ['alliance', 'horde']) {
          for (const [k, it] of Object.entries(ws.doll?.[side] || {})) checkItem(it, `${cls.id}/${sp.id}/wh/${ws.id}/${k}`);
        }
        for (const sl of ws.slots || []) {
          for (const it of sl.items || []) checkItem(it, `${cls.id}/${sp.id}/wh/${ws.id}/slot/${sl.slotId}`);
        }
      }
    }
  }
  console.log(`[verify-dec14] ${relPath} checked (${checkedItems} buffed item instances verified).`);
}
checkBisDataset('js/data/bis-60-data.js', 'WOW_BIS_DATA_60');
checkBisDataset('js/data/bis-t1-data.js', 'WOW_BIS_DATA_T1');

// 6. Check guides/articles have no stale future-tense Dec 14 loot strings
for (const rel of ['js/data/barrow-deeps-guide-data.js', 'js/data/hyjal-summit-guide-data.js', 'js/data/endgame-guides-data.js']) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert(!/Incoming Monday, December 14|Hold all raid drops|Keep all raid drops/.test(txt), `${rel} still contains stale future-tense Dec 14 text`);
}

if (errors.length) {
  console.error(`[verify-dec14] FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error('  -', e);
  process.exit(1);
}
console.log('[verify-dec14] ALL CHECKS PASSED WITH 0 ERRORS!');
