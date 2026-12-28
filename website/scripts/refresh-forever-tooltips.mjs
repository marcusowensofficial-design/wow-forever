/**
 * Refresh WoW Forever item tooltips for the weapon / shield / off-hand catalogs.
 *
 * The old scratch/forever_items_cache.json was filled from classic.wowhead.com
 * first, so items Forever re-tuned (Wowhead marks ~580 with stats_changed) carried
 * Classic stats. This fetches the Forever tooltip for every catalog item that can
 * appear in a leveling path and stores plain tooltip lines in
 * data/scraped/forever_tooltips.json (resumable; already-fetched ids are skipped
 * unless --force).
 *
 * Polite by design: one request at a time, ~1.2 s apart, stop on the first 403/429.
 *
 * Usage: node scripts/refresh-forever-tooltips.mjs [--force] [--limit N]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { netherTooltipLines } from './lib/nether-tooltip.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRAPED = path.join(ROOT, 'data', 'scraped');
const OUT = path.join(SCRAPED, 'forever_tooltips.json');
const force = process.argv.includes('--force');
const limitArg = process.argv.indexOf('--limit');
const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity;
const DELAY_MS = 1200;

const catalog = ['weapons', 'shields', 'offhands']
  .flatMap(n => JSON.parse(fs.readFileSync(path.join(SCRAPED, `wowhead_forever_${n}.json`), 'utf8')));
const store = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};

// Only items that can reach a leveling path (same coarse filters as rebuild-weapon-paths.mjs)
const wanted = catalog.filter(r =>
  r.quality > 0 && r.quality < 5 && (r.level || 0) < 70 &&
  ![14, 20].includes(r.classs === 2 ? r.subclass : -1) &&
  !/^\(DNT\)|^\(OLD\)|^Monster -|\b(test|deprecated)\b/i.test(r.name || ''));
const todo = wanted.filter(r => force || !store[r.id]).slice(0, limit);
console.log(`[tooltips] ${wanted.length} relevant items, ${todo.length} to fetch`);

const save = () => fs.writeFileSync(OUT, JSON.stringify(store, null, 1), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));

let done = 0;
for (const r of todo) {
  const res = await fetch(`https://nether.wowhead.com/forever/tooltip/item/${r.id}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', Accept: 'application/json' }
  }).catch(e => ({ ok: false, status: `network ${e.message}` }));
  if (res.status === 403 || res.status === 429) {
    console.error(`[tooltips] HTTP ${res.status} at id ${r.id} — stopping. Re-run later to resume.`);
    break;
  }
  if (res.ok) {
    const j = await res.json().catch(() => null);
    if (j?.tooltip) {
      store[r.id] = { name: j.name, icon: j.icon, quality: j.quality, lines: netherTooltipLines(j.tooltip), fetchedAt: new Date().toISOString().slice(0, 10) };
    }
  } else {
    console.warn(`[tooltips] id ${r.id}: ${res.status}`);
  }
  if (++done % 50 === 0) { save(); console.log(`[tooltips] ${done}/${todo.length}`); }
  await sleep(DELAY_MS);
}
save();
console.log(`[tooltips] done: ${done} fetched, ${Object.keys(store).length} stored`);
