/**
 * Compile the raw Wowhead Forever weapon / shield / off-hand catalogs used by
 * scripts/rebuild-weapon-paths.mjs from listview captures.
 *
 * Capture (in the in-app browser, one page at a time, ~20 s apart — Wowhead 403s curl):
 *   https://www.wowhead.com/forever/items/weapons/<slug>   (slugs below)
 *   https://www.wowhead.com/forever/items/armor/shields
 *   https://www.wowhead.com/forever/items/armor/off-hand-frills
 * On each page save `g_listviews.items.data` (drop the `__`-prefixed keys) as
 * <capture-dir>/<name>.json, using the names in CAPTURES.
 *
 * Usage: node scripts/compile-wowhead-forever-catalog.mjs <capture-dir>
 * Writes: data/scraped/wowhead_forever_{weapons,shields,offhands}.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRAPED = path.join(ROOT, 'data', 'scraped');
const dir = process.argv[2];
if (!dir) { console.error('usage: node scripts/compile-wowhead-forever-catalog.mjs <capture-dir>'); process.exit(1); }

// name → [wowhead slug, weapon subclass]
const CAPTURES = {
  sword1: ['one-handed-swords', 7], sword2: ['two-handed-swords', 8],
  axe1: ['one-handed-axes', 0], axe2: ['two-handed-axes', 1],
  mace1: ['one-handed-maces', 4], mace2: ['two-handed-maces', 5],
  dagger: ['daggers', 15], polearm: ['polearms', 6], fist: ['fist-weapons', 13],
  staves: ['staves', 10], bow: ['bows', 2], gun: ['guns', 3], crossbow: ['crossbows', 18],
  thrown: ['thrown', 16], wand: ['wands', 19]
};

const load = name => {
  const p = path.join(dir, `${name}.json`);
  if (!fs.existsSync(p)) throw new Error(`missing capture ${p}`);
  const rows = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (!Array.isArray(rows) || !rows.length) throw new Error(`empty capture ${p}`);
  return rows;
};
const sortRows = rows => rows.sort((a, b) => (a.reqlevel || 0) - (b.reqlevel || 0) || a.name.localeCompare(b.name));

const weapons = new Map();
for (const [name, [, subId]] of Object.entries(CAPTURES)) {
  for (const it of load(name)) {
    if (it.subclass === undefined) it.subclass = subId;
    weapons.set(it.id, it);
  }
}
const shields = load('shield').filter(x => x.classs === 4 && x.subclass === 6);
const offhands = load('holdable').filter(x => x.classs === 4 && x.slot === 23);

const write = (file, rows) => {
  fs.writeFileSync(path.join(SCRAPED, file), JSON.stringify(sortRows(rows), null, 2), 'utf8');
  console.log(`${file}: ${rows.length}`);
};
write('wowhead_forever_weapons.json', [...weapons.values()]);
write('wowhead_forever_shields.json', shields);
write('wowhead_forever_offhands.json', offhands);
