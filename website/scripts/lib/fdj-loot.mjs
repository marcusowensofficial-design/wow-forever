/**
 * Read WoW Forever dungeon / raid loot from the ForeverDungeonJournal addon data
 * (addons/ForeverDungeonJournal/Data/Dungeons.lua and Raids.lua).
 *
 * The journal is the project's authority for Forever dungeon level ranges, boss
 * loot and dungeon quest rewards (it covers the Forever-only dungeons — Hall of
 * Thanes, Ruins of Lordaeron, The Drowned City, Krol'dok Stronghold, Alcaz Prison,
 * Blackmaw Hold, Shaper's Terrace … — that Wowhead's zone ids don't map to).
 *
 * Returns:
 *   dungeons: Map<name, { name, min, max }>
 *   itemSources: Map<itemId, { kind: 'dungeon_drop'|'dungeon_quest', dungeon, min, max, boss?, quest?, questLevel?, faction? }>
 *     (when an item comes from several places, the lowest-level source wins)
 *   raidItems: Set<itemId>  — every item on a raid boss table (never a leveling pick)
 */
import fs from 'node:fs';
import path from 'node:path';

const DUNGEON_START = /^(?:\s{4}\["([^"]+)"\]|(?:FDJ\.)?DB\["([^"]+)"\])\s*=\s*\{/;
const LOOT_TUPLE = /\{(\d+),\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*(\d)\}/g;
const REWARD_TUPLE = /\{(\d+),\s*"((?:[^"\\]|\\.)*)",\s*(\d)\}/g;

export function loadJournalLoot(addonDataDir) {
  const dungeons = new Map();
  const itemSources = new Map();
  const put = (id, src) => {
    const prev = itemSources.get(id);
    const lvl = s => s.questLevel || s.min;
    // Any boss drop, or quest versions for both factions, make the item available to both sides
    const faction = !prev ? src.faction
      : (src.kind === 'dungeon_drop' || prev.kind === 'dungeon_drop' || prev.faction !== src.faction) ? 'both' : src.faction;
    const keep = !prev || lvl(src) < lvl(prev) ? src : prev;
    itemSources.set(id, { ...keep, ...(keep.kind === 'dungeon_quest' ? { faction } : {}) });
  };

  const lines = fs.readFileSync(path.join(addonDataDir, 'Dungeons.lua'), 'utf8').split(/\r?\n/);
  let cur = null, section = null, entryName = null, entryLevel = null, entryFaction = null, pending = [];
  // A quest entry lists rewardItems before or after its name/level, so rewards are
  // flushed when the entry closes.
  const flush = () => {
    for (const id of pending) {
      put(id, { kind: 'dungeon_quest', dungeon: cur.name, min: cur.min, max: cur.max, quest: entryName || 'Dungeon Quest', questLevel: entryLevel || cur.min, faction: entryFaction });
    }
    pending = [];
  };
  // Brace depth inside the current dungeon block; a quest entry is closed when the
  // depth falls below the depth its entries open at.
  let depth = 0, entryDepth = 0;
  const braces = line => line.replace(/"(?:[^"\\]|\\.)*"/g, '').replace(/--.*$/, '');
  for (const line of lines) {
    const start = line.match(DUNGEON_START);
    if (start) {
      if (cur) flush();
      cur = { name: start[1] || start[2], min: 0, max: 0 };
      dungeons.set(cur.name, cur);
      section = null; entryName = null; entryLevel = null; depth = 1;
      continue;
    }
    if (/^FDJ\.(ORDER|ITEM_SETS)\b/.test(line)) { if (cur) flush(); cur = null; continue; }
    if (!cur) continue;

    const range = line.match(/^\s*level\s*=\s*"(\d+)-(\d+)"/);
    if (range && !cur.min) { cur.min = +range[1]; cur.max = +range[2]; continue; }
    if (/^\s*quests\s*=\s*\{/.test(line)) {
      flush(); section = 'quests'; entryName = null; entryLevel = null; entryDepth = depth + 2;
      depth += (braces(line).match(/\{/g) || []).length - (braces(line).match(/\}/g) || []).length;
      continue;
    }
    if (/^\s*bosses\s*=\s*\{/.test(line)) { flush(); section = 'bosses'; entryName = null; }

    const nm = line.match(/^\s*(?:\}, \{\s*)?name\s*=\s*"((?:[^"\\]|\\.)*)"/);
    if (nm) { entryName = nm[1]; entryLevel = null; }
    const ql = line.match(/^\s*level\s*=\s*(\d+),/);
    if (ql) entryLevel = +ql[1];
    const fm = line.match(/^\s*faction\s*=\s*"(Alliance|Horde|Both)"/);
    if (fm) entryFaction = fm[1].toLowerCase();

    if (section === 'bosses' && /\bloot\s*=|^\s*\{\d+,\s*"/.test(line)) {
      for (const m of line.matchAll(LOOT_TUPLE)) {
        put(+m[1], { kind: 'dungeon_drop', dungeon: cur.name, min: cur.min, max: cur.max, boss: entryName || 'Dungeon Boss' });
      }
    }
    if (section === 'quests' && /rewardItems\s*=/.test(line)) {
      for (const m of line.matchAll(REWARD_TUPLE)) pending.push(+m[1]);
    }

    for (const ch of braces(line)) {
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (section === 'quests' && depth === entryDepth - 1) { flush(); entryName = null; entryLevel = null; entryFaction = null; }
      }
    }
  }
  if (cur) flush();

  const raidItems = new Set();
  const raidSrc = fs.readFileSync(path.join(addonDataDir, 'Raids.lua'), 'utf8');
  for (const m of raidSrc.matchAll(LOOT_TUPLE)) raidItems.add(+m[1]);

  return { dungeons, itemSources, raidItems };
}
