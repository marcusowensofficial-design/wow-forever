/**
 * Syncs ForeverChanges.pro live class/spell/talent diffs into:
 *   - website/data/forever_changes.json
 *   - website/js/data/changes-data.js
 *
 * Extracts the Next.js RSC `feed.entries` payload from https://foreverchanges.pro/changes,
 * preserves existing per-class hero descriptions, and recomputes summary stats.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const CHANGES_URL = 'https://foreverchanges.pro/changes';
const JSON_PATH = path.join(ROOT, 'data', 'forever_changes.json');
const JS_PATH = path.join(ROOT, 'js', 'data', 'changes-data.js');

function computeStats(entries) {
  let talentsChanged = 0;
  let talentsNew = 0;
  let talentsRemoved = 0;
  let spellsChanged = 0;
  let spellsTotal = 0;

  for (const e of entries) {
    const kind = e.kind || '';
    const rck = e.reported_change_kind || '';
    if (kind === 'talent') {
      if (rck === 'added' || rck === 'new') talentsNew++;
      else if (rck === 'removed') talentsRemoved++;
      else if (rck !== 'unchanged') talentsChanged++;
    } else if (kind === 'spell') {
      spellsTotal++;
      if (rck !== 'unchanged' && e.spellbook_status !== 'same') {
        spellsChanged++;
      }
    }
  }

  return {
    allChanges: talentsChanged + talentsNew + talentsRemoved + spellsChanged,
    talentsChanged,
    talentsNew,
    talentsRemoved,
    spellsChanged,
    spellsTotal,
    everything: entries.length
  };
}

function extractBuild(entries) {
  const counts = new Map();
  for (const e of entries) {
    for (const src of e.sources || []) {
      if (Array.isArray(src) && typeof src[1] === 'string' && /^1\.60\./.test(src[1])) {
        counts.set(src[1], (counts.get(src[1]) || 0) + 1);
      }
    }
  }
  let best = '1.60.1.71619';
  let max = -1;
  for (const [b, c] of counts.entries()) {
    if (c > max) {
      max = c;
      best = b;
    }
  }
  return best;
}

async function run() {
  console.log(`Fetching ${CHANGES_URL}...`);
  const res = await fetch(CHANGES_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 100; Win64; x64) AppleWebKit/537.36' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${CHANGES_URL}`);
  const html = await res.text();

  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m => m[1])
    .filter(s => s.includes('self.__next_f.push') && s.includes('racesByClass'));
  if (!scripts.length) throw new Error('Could not locate ForeverChanges RSC payload script.');

  const m = scripts[0].match(/self\.__next_f\.push\(\[1,("[\s\S]*")\]\)/);
  if (!m) throw new Error('Could not parse RSC push payload.');
  const unescaped = JSON.parse(m[1]);
  const arr = JSON.parse(unescaped.slice(unescaped.indexOf('['), unescaped.lastIndexOf(']') + 1));
  const props = arr[3]?.children?.[0]?.[3];
  const entries = props?.feed?.entries;
  if (!Array.isArray(entries) || entries.length < 500) {
    throw new Error(`Unexpected entries payload (length=${entries?.length ?? 0}).`);
  }

  const existing = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
  const classes = existing.classes || {};

  // Recompute stats while preserving curated hero descriptions & race lists
  if (classes.all) {
    const s = computeStats(entries);
    classes.all.stats = s;
    if (typeof classes.all.heroDesc === 'string') {
      classes.all.heroDesc = classes.all.heroDesc.replace(
        /\d+ new talents, \d+ changed talents and \d+ changed spells/,
        `${s.talentsNew} new talents, ${s.talentsChanged} changed talents and ${s.spellsChanged} changed spells`
      );
    }
  }
  for (const [slug, cls] of Object.entries(classes)) {
    if (slug === 'all') continue;
    const clsEntries = entries.filter(e => e.class === slug);
    cls.stats = computeStats(clsEntries);
    if (props.racesByClass && Array.isArray(props.racesByClass[slug])) {
      cls.races = props.racesByClass[slug];
    }
  }

  const build = extractBuild(entries);
  const dateLabel = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const updated = { classes, entries };

  fs.writeFileSync(JSON_PATH, JSON.stringify(updated, null, 2) + '\n', 'utf8');
  const jsOut = `/**
 * World of Warcraft: Forever - Changes Master Dataset
 * Auto-synced from data/forever_changes.json (Updated ${dateLabel} — Build ${build})
 */
window.WOW_CHANGES_DATA = ${JSON.stringify(updated, null, 2)};
`;
  fs.writeFileSync(JS_PATH, jsOut, 'utf8');
  console.log(`Synced ${entries.length} entries (Build ${build}) -> forever_changes.json & changes-data.js`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
