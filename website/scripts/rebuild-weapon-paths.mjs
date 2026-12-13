/**
 * WoW Forever — Weapon Paths Rebuild (weapons / wands / shields & off-hands)
 *
 * Regenerates every 1–60 weapon path from the raw Wowhead Forever catalogs
 * (data/scraped/wowhead_forever_{weapons,shields,offhands}.json) instead of
 * patching the previous hand-edited output. The raw catalog is treated as the
 * source of truth for item identity (id ↔ name), item level, required level,
 * weapon subclass, slot, faction side, class restriction and source.
 *
 * Rules enforced (each one fixes a defect found in the previous data):
 *  1. WoW Forever weapon skills per class (Paladins: axes + polearms; Druids:
 *     polearms; Rogues: one-handed axes; Hunters: no maces; Shamans: no swords;
 *     casters: no 2H maces/swords etc.). Shaman 2H axes/maces are baseline on
 *     Forever (the Enhancement talent was removed from the Forever trees).
 *  2. An item is only eligible once you can equip it: required level (max of
 *     the listview value and the tooltip "Requires Level N") plus the existing
 *     dungeon practical-level floors from build-progression.mjs.
 *  3. Items with no source AND no required level above iLvl 15 are datamined /
 *     unobtainable placeholders and are dropped (they previously showed up as
 *     "Level 1" top picks with an invented "Zone Drop / Rare Mob" source).
 *  4. Raid, PvP-rank and legendary items are not leveling weapons and are
 *     excluded (Atiesh, Grand Marshal's / High Warlord's, AQ40, ...).
 *  5. Track shape: the top pick must match the track (2H track → 2H weapon,
 *     tank track → 1H weapon, hunter → ranged, rogue → main-hand-capable 1H,
 *     casters → staff/1H, wand/shield/off-hand categories → that slot only).
 *     Alternatives still include other legal slots so the slot filter works.
 *  6. Wands live only in the Wands category, never in the Weapons path.
 *  7. Faction from the catalog `side` field, plus PvP rank names; Shaman never
 *     gets Alliance-only items. Paladin keeps full Horde coverage.
 *  8. Picks never regress: each bracket picks the best item usable by the end
 *     of that bracket, and consecutive brackets with the same pick are merged.
 *  9. Item names, icons and tooltips come from the cache only when the cache
 *     entry's name matches the catalog name for that id (the cache has ~20
 *     entries attached to the wrong id, e.g. 5196 "Smite's Mighty Hammer").
 * 10. Tooltip lines (stats) prefer the live game: ForeverScribe in-game captures
 *     (data/forever_scribe.json), then Forever tooltips from Wowhead
 *     (data/scraped/forever_tooltips.json, scripts/refresh-forever-tooltips.mjs).
 *     The old scratch cache was filled from classic.wowhead.com first, so it is
 *     only a last resort.
 * 11. Dungeon drops, dungeon quest rewards, Forever dungeon level ranges and raid
 *     loot come from the ForeverDungeonJournal addon data (scripts/lib/fdj-loot.mjs).
 *     Raid loot (Barrow Deeps, Hyjal Summit, Onyxia …) is never a leveling pick.
 *
 * Refresh inputs first:
 *   node scripts/compile-wowhead-forever-catalog.mjs <capture-dir>
 *   node scripts/refresh-forever-tooltips.mjs
 * Usage:  node scripts/rebuild-weapon-paths.mjs
 * Writes: data/scraped/forever_{weapons,wands,offhands}.json and patches the
 *         weapons/wands/offhands keys of js/data/class-progression-data.js
 *         (macros, spellbooks and milestones are preserved untouched).
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {
  calculateLevelingStatWeight,
  detectDungeonFloor,
  DUNGEON_FLOORS,
  SPECIFIC_ITEM_GATING
} from './build-progression.mjs';
import { loadJournalLoot } from './lib/fdj-loot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SCRAPED = path.join(ROOT, 'data', 'scraped');
const PROG_JS = path.join(ROOT, 'js', 'data', 'class-progression-data.js');
const CACHE_PATH = path.join(ROOT, 'scratch', 'forever_items_cache.json');
const SCRIBE_PATH = path.join(ROOT, 'data', 'forever_scribe.json');
const TOOLTIPS_PATH = path.join(SCRAPED, 'forever_tooltips.json');
const REP_PATH = path.join(ROOT, 'data', 'forever_reputation.json');
const QUESTS_JS_PATH = path.join(ROOT, 'js', 'data', 'forever-quests-data.js');
const FDJ_DATA = path.resolve(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Data');

const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const readJsonIfExists = (p, fallback) => (fs.existsSync(p) ? readJson(p) : fallback);

// ---------------------------------------------------------------------------
// 1. Inputs
// ---------------------------------------------------------------------------
const rawCatalog = [
  ...readJson(path.join(SCRAPED, 'wowhead_forever_weapons.json')),
  ...readJson(path.join(SCRAPED, 'wowhead_forever_shields.json')),
  ...readJson(path.join(SCRAPED, 'wowhead_forever_offhands.json'))
];
const cache = readJson(CACHE_PATH);
const scribeItems = readJsonIfExists(SCRIBE_PATH, { items: {} }).items || {};
const foreverTooltips = readJsonIfExists(TOOLTIPS_PATH, {});
const journal = loadJournalLoot(FDJ_DATA);

// Reputation-gated items (Revered / Exalted from forever_reputation.json + AV Exalted Tomes)
const REP_GATE_BY_ID = new Map();
const repData = readJsonIfExists(REP_PATH, { factions: [] });
for (const f of repData.factions || []) {
  for (const rw of f.rewards || []) {
    const id = Number(rw.itemId || rw.id);
    const standing = rw.standing || rw.rep || '';
    if (id && /^(Revered|Exalted)$/i.test(standing)) {
      const label = `${f.name} - ${standing}`;
      if (!REP_GATE_BY_ID.has(id)) REP_GATE_BY_ID.set(id, []);
      if (!REP_GATE_BY_ID.get(id).includes(label)) REP_GATE_BY_ID.get(id).push(label);
    }
  }
}
// AV Exalted off-hand tomes & AV weapons that may omit faction lines in live tooltips
for (const [id, label] of [
  [19308, 'Alterac Valley - Exalted'],
  [19309, 'Alterac Valley - Exalted'],
  [19310, 'Alterac Valley - Exalted'],
  [19311, 'Alterac Valley - Exalted'],
  [19312, 'Alterac Valley - Exalted'],
  [19315, 'Alterac Valley - Exalted'],
  [19321, 'Alterac Valley - Exalted'],
  [19323, 'Alterac Valley - Exalted'],
  [19324, 'Alterac Valley - Exalted'],
  [19101, 'Alterac Valley - Revered'],
  [19104, 'Alterac Valley - Revered']
]) {
  if (!REP_GATE_BY_ID.has(id)) REP_GATE_BY_ID.set(id, [label]);
}

// Forever quest levels indexed by quest ID and normalized title
const QUEST_LEVEL_BY_ID = new Map();
const QUEST_LEVEL_BY_TITLE = new Map();
if (fs.existsSync(QUESTS_JS_PATH)) {
  const qCtx = { window: {} };
  vm.createContext(qCtx);
  vm.runInContext(fs.readFileSync(QUESTS_JS_PATH, 'utf8'), qCtx);
  for (const q of qCtx.window.WOW_FOREVER_NEW_QUESTS_DATA || []) {
    if (q.id && q.level) QUEST_LEVEL_BY_ID.set(Number(q.id), Number(q.level));
    if (q.title && q.level) QUEST_LEVEL_BY_TITLE.set(String(q.title).toLowerCase().trim(), Number(q.level));
  }
}

function loadProgressionBundle() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(PROG_JS, 'utf8'), ctx);
  return ctx.window.WOW_PROGRESSION_DATA;
}
const bundle = loadProgressionBundle();
const OLD = { weapons: bundle.weapons, wands: bundle.wands, offhands: bundle.offhands };

// Previous data indexed by id (used only for icons / curated sources when the name matches)
const oldById = new Map();
for (const ds of Object.values(OLD)) {
  for (const cd of Object.values(ds)) {
    const lists = [cd.levels, cd.healingLevels, ...Object.values(cd.tracksData || {})].filter(Boolean);
    for (const l of lists) for (const st of l) for (const it of [st, ...(st.alts || []), ...(st.pool || [])]) {
      if (it.itemId && !oldById.has(it.itemId)) oldById.set(it.itemId, it);
    }
  }
}

// ---------------------------------------------------------------------------
// 2. Classification
// ---------------------------------------------------------------------------
const WEAPON_SUB = { 0: 'axe1', 1: 'axe2', 2: 'bow', 3: 'gun', 4: 'mace1', 5: 'mace2', 6: 'polearm', 7: 'sword1', 8: 'sword2', 10: 'staff', 13: 'fist', 14: 'misc', 15: 'dagger', 16: 'thrown', 18: 'crossbow', 19: 'wand', 20: 'fishing' };
const LABEL = {
  axe1: 'One-Handed Axe', axe2: 'Two-Handed Axe', mace1: 'One-Handed Mace', mace2: 'Two-Handed Mace',
  sword1: 'One-Handed Sword', sword2: 'Two-Handed Sword', polearm: 'Polearm', staff: 'Staff', dagger: 'Dagger',
  fist: 'Fist Weapon', bow: 'Bow', gun: 'Gun', crossbow: 'Crossbow', thrown: 'Thrown', wand: 'Wand',
  shield: 'Shield', holdable: 'Held In Off-hand'
};
const SLOT_TEXT = { 13: 'One-Hand', 17: 'Two-Hand', 21: 'Main Hand', 22: 'Off Hand', 14: 'Off Hand', 15: 'Ranged', 25: 'Thrown', 26: 'Ranged', 23: 'Held In Off-hand' };

function kindOf(r) {
  if (r.classs === 4) {
    if (r.subclass === 6 || r.slot === 14) return 'shield';
    if (r.slot === 23) return 'holdable';
    return null; // relics / armor
  }
  if (r.classs === 2) return WEAPON_SUB[r.subclass] || null;
  return null;
}

// WoW Forever weapon skills (trainer table): Classic plus Druid Polearms and Rogue One-Handed
// Axes; Shaman 2H axes/maces are baseline (the Enhancement talent was removed).
const PROF = {
  warrior: ['axe1', 'axe2', 'mace1', 'mace2', 'sword1', 'sword2', 'polearm', 'staff', 'dagger', 'fist', 'bow', 'gun', 'crossbow', 'thrown', 'shield'],
  paladin: ['axe1', 'axe2', 'mace1', 'mace2', 'sword1', 'sword2', 'polearm', 'shield', 'holdable'],
  hunter: ['axe1', 'axe2', 'sword1', 'sword2', 'polearm', 'staff', 'dagger', 'fist', 'bow', 'gun', 'crossbow', 'thrown'],
  rogue: ['dagger', 'fist', 'axe1', 'mace1', 'sword1', 'bow', 'gun', 'crossbow', 'thrown'],
  shaman: ['axe1', 'axe2', 'mace1', 'mace2', 'staff', 'dagger', 'fist', 'shield', 'holdable'],
  mage: ['dagger', 'sword1', 'staff', 'wand', 'holdable'],
  warlock: ['dagger', 'sword1', 'staff', 'wand', 'holdable'],
  priest: ['dagger', 'mace1', 'staff', 'wand', 'holdable'],
  druid: ['dagger', 'fist', 'mace1', 'mace2', 'polearm', 'staff', 'holdable']
};
const CLASS_MASK = { warrior: 1, paladin: 2, hunter: 4, rogue: 8, priest: 16, shaman: 64, mage: 128, warlock: 256, druid: 1024 };
// Wowhead sourcemore quest category IDs for class-exclusive quest chains
const CLASS_QUEST_CAT_MASK = {
  '-81': 1,    // Warrior
  '-141': 2,   // Paladin
  '-261': 4,   // Hunter
  '-162': 8,   // Rogue
  '-262': 16,  // Priest
  '-82': 64,   // Shaman
  '-161': 128, // Mage
  '-61': 256,  // Warlock
  '-263': 1024 // Druid
};
// Forever class-quest items whose raw catalog entry omits sourcemore / reqclass
const EXPLICIT_CLASS_MASK = {
  280604: 64, // Rage of the Storm (Shaman Lv 30)
  280605: 64, // Tidebringer's Claw (Shaman Lv 30)
  280607: 64, // Lightning's Grasp (Shaman Lv 30)
  280696: 64  // Elementalist's Guard (Shaman Lv 30)
};
// Equip-line class-ability ownership detector (strictly on Equip: lines, never item names)
const EQUIP_CLASS_PATTERNS = [
  [64,   /\b(?:Stormstrike|Healing Wave|Lesser Healing Wave|Chain Heal|Lightning Bolt|Chain Lightning|Earth Shock|Flame Shock|Frost Shock)\b/i],
  [2,    /\b(?:Crusader Strike|Divine Storm|Holy Shock|Consecration|Holy Light|Flash of Light|Seal of)\b/i],
  [1,    /\b(?:Mortal Strike|Bloodthirst|Shield Slam|Heroic Strike|Sunder Armor|Revenge)\b/i],
  [1024, /\b(?:Increased Feral Combat|Attack Power in Cat|Shred|Ferocious Bite|Starfire|Moonfire|Healing Touch|Rejuvenation)\b/i],
  [8,    /\b(?:Sinister Strike|Backstab|Eviscerate|Hemorrhage|Slice and Dice)\b/i],
  [4,    /\b(?:Aimed Shot|Multi-Shot|Arcane Shot|Serpent Sting|Raptor Strike)\b/i],
  [128,  /\b(?:Your Frostbolt|Your Fireball|Your Arcane Missiles|Your Pyroblast|Your Scorch)\b/i],
  [256,  /\b(?:Your Shadow Bolt|Your Corruption|Your Immolate|Your Drain Life|Your Searing Pain)\b/i],
  [16,   /\b(?:Your Mind Blast|Your Mind Flay|Your Shadow Word:|Your Greater Heal|Your Flash Heal)\b/i]
];

const RAID_ZONES = new Set([2717, 2159, 2677, 1977, 3429, 3428, 3456]); // MC, Ony, BWL, ZG, AQ20, AQ40, Naxx
// Forever raids (Barrow Deeps, Hyjal Summit …): add every zone a journal raid item drops in
for (const r of rawCatalog) {
  if (!journal.raidItems.has(r.id)) continue;
  for (const s of r.sourcemore || []) if (s.t === 1 && s.z) RAID_ZONES.add(s.z);
}
const PVP_ALLIANCE = /\b(?:Premier\s+)?(Grand Marshal|Field Marshal|Marshal|Commander|Lieutenant Commander|Knight-Captain|Knight-Lieutenant|Sergeant Major|Master Sergeant)'s\b/;
const PVP_HORDE = /\b(?:Premier\s+)?(High Warlord|Warlord|General|Lieutenant General|Champion|Centurion|Legionnaire|Blood Guard|Stone Guard|First Sergeant|Senior Sergeant)'s\b/;
const NOVELTY_ITEM_IDS = new Set([280317, 3424, 19292, 19293, 19295, 2410, 3421, 3422]); // Frying Pan, Bouquets, Wildflowers, Smoky Torch, Darkmoon food
const NOVELTY_NAME = /\b\d+\s+Pound\s+|\b(Wildflowers|Bouquet of)\b/i;
// BG Reputation Quartermasters (WSG / AB) — Revered/Exalted grind gear stays in alts, not Top Picks
const BG_REP_VENDORS = {
  14753: { rep: 'Silverwing Sentinels - Revered', faction: 'alliance' },
  14754: { rep: 'Warsong Outriders - Revered', faction: 'horde' },
  15127: { rep: 'The League of Arathor - Revered', faction: 'alliance' },
  15126: { rep: 'The Defilers - Revered', faction: 'horde' }
};
const TEST_NAME = /\b(test|foo|dnt|monster|copy|deprecated|debug)\b|^\(DNT\)|^\(OLD\)|^\[TMP\]|^Monster -/i;
const PROFESSION_SKILL = { 164: 'Blacksmithing', 202: 'Engineering', 165: 'Leatherworking', 197: 'Tailoring', 333: 'Enchanting', 171: 'Alchemy', 773: 'Inscription' };

// ---------------------------------------------------------------------------
// 3. Canonical item records
// ---------------------------------------------------------------------------
const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

// The catalog subclass/slot is authoritative; a few cached tooltips carry the wrong type line
// (e.g. Claymore shown as "1H Mace", Simple Dagger as "1H Sword"), so normalise it.
function withCanonicalTypeLine(lines, r, kind) {
  const slot = SLOT_TEXT[r.slot];
  if (!slot || kind === 'holdable') return lines;
  const typeLine = `${slot}\t${LABEL[kind]}`;
  const idx = lines.findIndex(l => /^(One-Hand|Two-Hand|Main Hand|Off Hand|Ranged|Thrown)\t/.test(l));
  if (idx !== -1) { lines[idx] = typeLine; return lines; }
  const bindIdx = lines.findIndex(l => /^Binds when/i.test(l));
  lines.splice(bindIdx + 1, 0, typeLine);
  return lines;
}

// Live tooltips start with the item name and carry lines the site doesn't show
const DROP_LINE = /^(Item Level \d+|Durability \d+ \/ \d+|<Random enchantment>|Sell Price.*|You haven't collected this appearance|You've collected this appearance)$/i;
const REP_LINE = /^Requires .+ - (Friendly|Honored|Revered|Exalted)$/;
function liveLines(entry, r) {
  if (!entry || norm(entry.name) !== norm(r.name) || !Array.isArray(entry.lines) || !entry.lines.length) return null;
  const lines = entry.lines.slice();
  if (norm(lines[0]) === norm(r.name)) lines.shift();
  return lines.filter((l, i) => !DROP_LINE.test(l.trim()) && lines.indexOf(l) === i);
}

function tooltipLines(r, kind) {
  const clean = arr => arr.filter((l, i) => !DROP_LINE.test(String(l || '').trim()) && arr.indexOf(l) === i);
  // 1. in-game capture, 2. Forever tooltip from Wowhead (both reflect Forever's own item tuning)
  const scribe = liveLines(scribeItems[r.id], r);
  const wowhead = liveLines(foreverTooltips[r.id], r);
  const live = scribe || wowhead;
  if (live && live.length) {
    // In-game captures omit reputation requirements the player already meets; take them from Wowhead
    if (scribe && wowhead) for (const l of wowhead) if (REP_LINE.test(l) && !live.includes(l)) live.push(l);
    return withCanonicalTypeLine(clean(live), r, kind);
  }
  // 3. legacy cache (Classic-first, may predate Forever re-tuning)
  const c = cache[r.id];
  if (c && norm(c.name) === norm(r.name) && Array.isArray(c.lines) && c.lines.length) return withCanonicalTypeLine(clean(c.lines.slice()), r, kind);
  const old = oldById.get(r.id);
  if (old && norm(old.name) === norm(r.name) && Array.isArray(old.lines) && old.lines.length) return withCanonicalTypeLine(clean(old.lines.slice()), r, kind);
  // Minimal tooltip from the catalog
  const lines = [];
  const slot = SLOT_TEXT[r.slot];
  if (slot) lines.push(`${slot}\t${LABEL[kind] || ''}`.trim());
  if (r.armor) lines.push(`${r.armor} Armor`);
  if (r.dps && r.speed && kind !== 'shield' && kind !== 'holdable') {
    lines.push(`Speed ${Number(r.speed).toFixed(2)}`);
    lines.push(`(${Number(r.dps).toFixed(2)} damage per second)`);
  }
  if (r.reqlevel) lines.push(`Requires Level ${r.reqlevel}`);
  return lines;
}

const NON_STAT_LINE = /^(Binds when|Unique|Requires Level|Requires Cooking|Requires Fishing|Durability|Classes:|Sell Price|Item Level|One-Hand|Two-Hand|Main Hand|Off Hand|Ranged|Thrown|Held In Off-hand|Speed |\(|\d+\s*-\s*\d+\s+.*Damage|Max Stack|<|You haven't collected|You've collected)/i;
function statsFromLines(lines) {
  return lines.filter(l => !NON_STAT_LINE.test(l.trim())).map(l => l.replace(/\t.*/, '').trim()).filter(Boolean).join(', ');
}

function sourceOf(r, dungeonFloor, fdj) {
  const sm = Array.isArray(r.sourcemore) ? r.sourcemore : [];
  const src = Array.isArray(r.source) ? r.source : [];
  const gating = SPECIFIC_ITEM_GATING[r.id];
  if (gating?.quest) return { kind: 'quest', title: gating.quest, detail: 'Quest Reward', text: gating.quest };

  // Dungeon Journal (authoritative for Forever dungeons)
  if (fdj?.kind === 'dungeon_drop') {
    return { kind: 'dungeon_drop', title: fdj.boss, detail: `${fdj.dungeon} (Dungeon Drop)`, text: `${fdj.boss} (${fdj.dungeon})` };
  }
  if (fdj?.kind === 'dungeon_quest') {
    return { kind: 'quest', title: fdj.quest, detail: `${fdj.dungeon} Quest Reward`, text: `${fdj.quest} (${fdj.dungeon})` };
  }

  if (dungeonFloor?.name) {
    const boss = sm.find(s => s.t === 1 && s.n)?.n || 'Dungeon Boss';
    return { kind: 'dungeon_drop', title: boss, detail: `${dungeonFloor.name} (Dungeon Drop)`, text: `${boss} (${dungeonFloor.name})` };
  }
  const quest = sm.find(s => s.t === 5 && s.n);
  if (quest || src.includes(4)) {
    const q = quest?.n || 'Quest Reward';
    return { kind: 'quest', title: q, detail: 'Quest Reward', text: q };
  }
  const craft = sm.find(s => s.t === 6);
  if (craft || src.includes(1)) {
    const prof = PROFESSION_SKILL[craft?.s] || 'Crafted';
    return { kind: 'crafted', title: prof, detail: 'Profession Craft', text: `Crafted (${prof})` };
  }
  if (src.includes(5)) {
    const npc = sm.find(s => s.t === 1 && s.n)?.n;
    return { kind: 'vendor', title: npc || 'Weapon Vendor', detail: 'Vendor Purchase', text: npc ? `Sold by ${npc}` : 'Vendor Purchase' };
  }
  const npc = sm.find(s => s.t === 1 && s.n)?.n;
  if (npc) return { kind: 'world_drop', title: npc, detail: 'Drop', text: `Dropped by ${npc}` };
  if (src.includes(2)) {
    return { kind: 'world_drop', title: r.quality >= 3 ? 'Rare World Drop' : 'Zone Drop', detail: 'World Drop', text: 'World Drop' };
  }
  return { kind: 'vendor', title: 'Starter / Trainer Weapon', detail: 'Starting equipment or weapon trainer', text: 'Starter Weapon' };
}

// "Sold by Samuel Hawke" → "Sold by Samuel Hawke (The League of Arathor - Exalted)"
function withRepText(source, lines, extraReps = []) {
  const lineReps = lines.filter(l => /^Requires .+ - (Friendly|Honored|Revered|Exalted)$/.test(l)).map(l => l.replace(/^Requires /, ''));
  const reps = [...new Set([...lineReps, ...extraReps])];
  if (!reps.length) return source;
  const req = reps.join(' or ');
  if (source.text.includes(req)) return source;
  return { ...source, detail: `${source.detail} — requires ${req}`, text: `${source.text} (${req})` };
}

function inferredClassMask(r, lines) {
  let mask = Number(r.reqclass || 0);
  if (EXPLICIT_CLASS_MASK[r.id]) mask = mask ? (mask & EXPLICIT_CLASS_MASK[r.id]) : EXPLICIT_CLASS_MASK[r.id];
  const sm = Array.isArray(r.sourcemore) ? r.sourcemore : [];
  for (const s of sm) {
    if (s.t === 5 && CLASS_QUEST_CAT_MASK[String(s.c)]) {
      const qMask = CLASS_QUEST_CAT_MASK[String(s.c)];
      mask = mask ? (mask & qMask) : qMask;
    }
  }
  if (!mask) {
    const equipText = lines.filter(l => /^Equip:/i.test(l.trim())).join(' ');
    if (equipText) {
      let found = 0;
      for (const [cm, re] of EQUIP_CLASS_PATTERNS) {
        if (re.test(equipText)) found |= cm;
      }
      if (found) mask = found;
    }
  }
  return mask;
}

function buildRecord(r) {
  const kind = kindOf(r);
  if (!kind || kind === 'fishing' || kind === 'misc' || /fishing pole/i.test(r.name || '')) return null;
  if (r.quality === 0 || NOVELTY_ITEM_IDS.has(r.id) || NOVELTY_NAME.test(r.name || '') || TEST_NAME.test(r.name || '') || r.id === 7170 || r.id === 215235) return null;

  const src = Array.isArray(r.source) ? r.source : [];
  const sm = Array.isArray(r.sourcemore) ? r.sourcemore : [];
  // Drop Darkmoon Faire novelty/food offhands & legendary quest chains
  if (sm.some(s => s.t === 5 && (s.c === -364 || s.c === -344))) return null;

  const lines = tooltipLines(r, kind);
  if (lines.some(l => /^Requires (Cooking|Fishing)\b/i.test(l.trim()))) return null;
  const tipReq = Number((lines.join('\n').match(/Requires Level (\d+)/) || [])[1] || 0);
  // Drop 0-stat RP/novelty held-in-offhand items (empty torches, props, etc.)
  const parsedStats = statsFromLines(lines);
  if (kind === 'holdable' && !parsedStats) return null;

  // No known source: only low-level common/uncommon starter gear (e.g. "Worn Shortsword") is kept.
  // Anything else is a datamined placeholder or a reward Wowhead hasn't attributed yet — we can't
  // tell players where to get it, so it isn't recommended (it used to show as "Starter Weapon").
  const inJournal = journal.itemSources.has(r.id);
  if (!src.length && !inJournal && (r.level > 15 || r.quality >= 3)) return null;

  // Raid / PvP rank / legendary — not part of a leveling path
  const isRaid = journal.raidItems.has(r.id) || sm.some(s => RAID_ZONES.has(s.z))
    || sm.some(s => s.t === 5 && RAID_ZONES.has(s.c)); // raid quests (e.g. Quel'Serrar needs Onyxia)
  const isPvpRank = PVP_ALLIANCE.test(r.name) || PVP_HORDE.test(r.name);
  if (isRaid || isPvpRank || r.quality >= 5 || r.level >= 70) return null;
  // iLvl 65+ epics outside the dungeon journal are Forever endgame gear: raid-material crafts,
  // raid/world-boss drops Wowhead hasn't zone-tagged (e.g. Valdrus Blackthorne), Hyjal rewards.
  if (r.quality >= 4 && r.level >= 65 && !inJournal) return null;

  const reqclass = inferredClassMask(r, lines);
  const isClassQuest = sm.some(s => s.t === 5 && CLASS_QUEST_CAT_MASK[String(s.c)]) || !!EXPLICIT_CLASS_MASK[r.id];
  const reqLevel = Math.max(Number(r.reqlevel || 0), tipReq) || Math.max(1, (r.level || 1) - 5);

  // Dungeon floor (practical level): the Forever Dungeon Journal's level range first — about a
  // third of the way into the range, when groups for it are easy to find — then the legacy tables.
  const fdj = journal.itemSources.get(r.id);
  const itemLike = { id: r.id, itemId: r.id, name: r.name, sourcemore: sm, source: { title: '' } };
  // Never below the curated practical level (DUNGEON_FLOORS, also enforced by validate.js), and a
  // dungeon quest reward needs the dungeon itself to be doable.
  const legacyFloor = fdj ? DUNGEON_FLOORS[fdj.dungeon.toLowerCase().replace(/^scarlet monastery: (\w+)$/, 'scarlet monastery ($1)')]?.practical || 0 : 0;
  const fdjPractical = fdj ? Math.max(legacyFloor, fdj.min + Math.floor((fdj.max - fdj.min) / 3)) : 0;
  const floor = fdj
    ? { name: fdj.dungeon, practical: fdj.kind === 'dungeon_quest' ? Math.max(fdjPractical, fdj.questLevel - 2) : fdjPractical }
    : detectDungeonFloor(itemLike);
  const gating = SPECIFIC_ITEM_GATING[r.id]?.effectiveLevel || 0;

  // Quest practical-level floor: Wowhead's r.reqlevel on quest rewards (tipReq === 0) is often the
  // minimum accept level of a quest chain (e.g. lvl 13 for iLvl 31 Tower of Althalaxx). Use exact
  // Forever quest level when known, otherwise iLvl − 4 (q2) / iLvl − 6 (q3) for non-class quests.
  const isQuestReward = !!(sm.find(s => s.t === 5) || src.includes(4));
  let questFloor = 0;
  if (isQuestReward && tipReq === 0 && !gating) {
    const qEntry = sm.find(s => s.t === 5);
    const knownQLvl = (qEntry?.ti && QUEST_LEVEL_BY_ID.get(Number(qEntry.ti)))
      || (qEntry?.n && QUEST_LEVEL_BY_TITLE.get(String(qEntry.n).toLowerCase().trim()))
      || 0;
    if (knownQLvl > 0) {
      questFloor = Math.max(1, knownQLvl - 2);
    } else if (!isClassQuest && r.level > 15 && (r.level - reqLevel) >= 8) {
      questFloor = Math.max(1, r.level - (r.quality >= 3 ? 6 : 4));
    } else if (reqLevel <= 1 && r.level > 6) {
      questFloor = r.level - 5;
    }
  } else if (reqLevel <= 1 && r.level > 6) {
    questFloor = r.level - 5;
  }

  const effectiveLevel = Math.min(60, Math.max(1, reqLevel, questFloor, floor?.practical || 0, gating, kind === 'polearm' ? 20 : 0));

  const bgVendor = sm.map(s => (s.t === 1 ? BG_REP_VENDORS[s.ti] : null)).find(Boolean);
  let faction = r.side === 1 ? 'alliance' : (r.side === 2 ? 'horde' : 'both');
  if (r.side === undefined && bgVendor?.faction) faction = bgVendor.faction;
  if (r.side === undefined && fdj?.kind === 'dungeon_quest' && fdj.faction) faction = fdj.faction;
  if (PVP_ALLIANCE.test(r.name)) faction = 'alliance';
  if (PVP_HORDE.test(r.name)) faction = 'horde';

  const c = cache[r.id];
  const cacheOk = c && norm(c.name) === norm(r.name);
  const old = oldById.get(r.id);
  const oldOk = old && norm(old.name) === norm(r.name);
  const live = foreverTooltips[r.id];
  const liveIcon = live && norm(live.name) === norm(r.name) ? live.icon : null;
  const icon = liveIcon || (cacheOk && c.icon) || (oldOk && old.icon) || r.appearances?.['0']?.[1] || sm.find(s => s.icon)?.icon || 'inv_misc_questionmark';

  const isWeapon = kind !== 'shield' && kind !== 'holdable';
  const speed = isWeapon && r.speed ? Number(r.speed).toFixed(2) : undefined;
  const dps = isWeapon && r.dps ? `${Number(r.dps).toFixed(2)} DPS` : undefined;
  const armor = Number(r.armor || (lines.join(' ').match(/(\d[\d,]*) Armor\b/) || [])[1]?.replace(/,/g, '') || 0);
  const block = Number((lines.join(' ').match(/\b(\d+) Block\b/) || [])[1] || 0);

  const lineRepGate = lines.filter(l => /^Requires .+ - (Revered|Exalted)$/.test(l)).map(l => l.replace(/^Requires /, ''));
  const extraRepGate = [...(REP_GATE_BY_ID.get(r.id) || []), ...(bgVendor ? [bgVendor.rep] : [])];
  const repGate = [...new Set([...lineRepGate, ...extraRepGate])];
  const baseSource = sourceOf(r, fdj ? null : floor, fdj);
  const source = withRepText(baseSource, lines, extraRepGate);
  // Random BoE World Drops (no specific mob/boss/quest/vendor/craft) stay as AH/Jackpot alts, not #1 Top Picks
  const isRandomWorldDrop = baseSource.kind === 'world_drop' && (baseSource.title === 'Rare World Drop' || baseSource.title === 'Zone Drop');

  return {
    id: r.id, kind, name: r.name, icon, speed, dps, armor, block,
    quality: `q${r.quality}`, iLvl: r.level, reqLevel, effectiveLevel,
    slot: r.slot, offHandOnly: r.slot === 22, mainHandOnly: r.slot === 21,
    reqclass, faction, lines,
    stats: statsFromLines(lines),
    repGate, isRandomWorldDrop,
    source
  };
}

const RECORDS = [];
const seen = new Set();
for (const r of rawCatalog) {
  if (seen.has(r.id)) continue;
  seen.add(r.id);
  const rec = buildRecord(r);
  if (rec) RECORDS.push(rec);
}

// ---------------------------------------------------------------------------
// 4. Track definitions (Spec-aware across all 9 WoW Forever classes)
// ---------------------------------------------------------------------------
const TWO_H_MELEE = ['axe2', 'mace2', 'sword2', 'polearm'];
const ONE_H_MELEE = ['axe1', 'mace1', 'sword1', 'dagger', 'fist'];
const RANGED = ['bow', 'gun', 'crossbow'];

// key: `${dataset}.${class}.${listKey}` where listKey ∈ levels | healingLevels | tracksData.<id>
const TRACKS = {
  // Warrior: 2H Arms/Fury, Dual-Wield Fury MH (Lv 20+), Protection Tank 1H
  'weapons.warrior.levels':              { role: 'melee_dps', top: TWO_H_MELEE, alts: [...TWO_H_MELEE, 'axe1', 'mace1', 'sword1'] },
  'weapons.warrior.tracksData.fury':     { role: 'melee_1h_mh', top: ['axe1', 'mace1', 'sword1', 'fist'], alts: ONE_H_MELEE, noOffHandOnly: true, startLevel: 20 },
  'weapons.warrior.tracksData.tank':     { role: 'tank_1h', top: ['axe1', 'mace1', 'sword1'], alts: ONE_H_MELEE, noOffHandOnly: true },
  // Paladin (Alliance + Undead Horde): Retribution 2H, Protection Tank 1H/SP, Holy Healer
  'weapons.paladin.levels':              { role: 'ret_2h', top: TWO_H_MELEE, alts: [...TWO_H_MELEE, 'axe1', 'mace1', 'sword1'] },
  'weapons.paladin.tracksData.tank':     { role: 'paladin_tank', top: ['sword1', 'mace1', 'axe1'], alts: ['sword1', 'mace1', 'axe1'], noOffHandOnly: true },
  'weapons.paladin.healingLevels':       { role: 'healer', top: ['mace1', 'sword1', 'axe1'], alts: ['mace1', 'sword1', 'axe1', 'mace2', 'sword2'], noOffHandOnly: true },
  // Hunter: Ranged (BM/MM/Surv) + 2H Melee / Stat Stick
  'weapons.hunter.levels':               { role: 'hunter', top: RANGED, alts: RANGED },
  'weapons.hunter.tracksData.twohand':   { role: 'hunter_melee', top: ['axe2', 'sword2', 'polearm', 'staff'], alts: ['axe2', 'sword2', 'polearm', 'staff'], startLevel: 10 },
  // Rogue: Combat Slow MH, Assassination/Subtlety Daggers, Dual-Wield Fast Off-Hand
  'weapons.rogue.levels':                { role: 'rogue_mh', top: ['sword1', 'mace1', 'axe1', 'fist'], alts: ['sword1', 'mace1', 'axe1', 'fist', 'dagger'], noOffHandOnly: true },
  'weapons.rogue.tracksData.dagger':     { role: 'rogue_dagger', top: ['dagger'], alts: ['dagger'], noOffHandOnly: true, startLevel: 1 },
  'weapons.rogue.tracksData.offhand':    { role: 'rogue_offhand', top: ['dagger', 'sword1', 'axe1', 'mace1', 'fist'], alts: ['dagger', 'sword1', 'axe1', 'mace1', 'fist'], noMainHandOnly: true, startLevel: 10 },
  // Shaman (Horde): Enhancement 2H Axes/Maces, Elemental Spell Power, Restoration Healer
  'weapons.shaman.levels':               { role: 'enh_2h', top: ['axe2', 'mace2'], alts: ['axe2', 'mace2', 'axe1', 'mace1', 'dagger', 'fist'] },
  'weapons.shaman.tracksData.elemental': { role: 'caster_nature', top: ['staff', 'mace1', 'dagger', 'fist'], alts: ['staff', 'mace1', 'dagger', 'fist', 'axe1'], noOffHandOnly: true, startLevel: 1 },
  'weapons.shaman.healingLevels':        { role: 'healer', top: ['mace1', 'axe1', 'dagger', 'fist', 'staff'], alts: ['mace1', 'axe1', 'dagger', 'fist', 'staff', 'mace2'], noOffHandOnly: true },
  // Pure & Shadow Casters (school-aware!)
  'weapons.mage.levels':                 { role: 'caster_mage', top: ['staff', 'sword1', 'dagger'], alts: ['staff', 'sword1', 'dagger'], noOffHandOnly: true },
  'weapons.warlock.levels':              { role: 'caster_warlock', top: ['staff', 'sword1', 'dagger'], alts: ['staff', 'sword1', 'dagger'], noOffHandOnly: true },
  'weapons.priest.levels':               { role: 'caster_shadow', top: ['staff', 'mace1', 'dagger'], alts: ['staff', 'mace1', 'dagger'], noOffHandOnly: true },
  'weapons.priest.healingLevels':        { role: 'healer', top: ['staff', 'mace1', 'dagger'], alts: ['staff', 'mace1', 'dagger'], noOffHandOnly: true },
  // Druid: Feral Cat, Feral Bear Tank, Balance Spell Power, Restoration Healer
  'weapons.druid.levels':                { role: 'feral_cat', top: ['mace2', 'polearm', 'staff'], alts: ['mace2', 'polearm', 'staff', 'mace1', 'dagger', 'fist'] },
  'weapons.druid.tracksData.feral_tank': { role: 'feral_tank', top: ['mace2', 'polearm', 'staff'], alts: ['mace2', 'polearm', 'staff', 'mace1', 'fist'], startLevel: 10 },
  'weapons.druid.tracksData.balance':    { role: 'caster_balance', top: ['staff', 'mace1', 'dagger'], alts: ['staff', 'mace1', 'dagger', 'mace2'], noOffHandOnly: true, startLevel: 1 },
  'weapons.druid.healingLevels':         { role: 'healer', top: ['staff', 'mace1', 'mace2', 'dagger', 'fist'], alts: ['staff', 'mace1', 'mace2', 'dagger', 'fist'], noOffHandOnly: true },
  // Wands
  'wands.mage.levels':                   { role: 'caster_wand', top: ['wand'], alts: ['wand'] },
  'wands.warlock.levels':                { role: 'caster_wand', top: ['wand'], alts: ['wand'] },
  'wands.priest.levels':                 { role: 'caster_wand', top: ['wand'], alts: ['wand'] },
  // Shields & Off-Hands
  'offhands.warrior.levels':             { role: 'tank_shield', top: ['shield'], alts: ['shield'] },
  'offhands.paladin.levels':             { role: 'tank_shield', top: ['shield'], alts: ['shield'] },
  'offhands.paladin.healingLevels':      { role: 'healer', top: ['shield'], alts: ['shield'] },
  'offhands.shaman.levels':              { role: 'tank_shield', top: ['shield'], alts: ['shield'] },
  'offhands.shaman.healingLevels':       { role: 'healer', top: ['shield'], alts: ['shield'] },
  'offhands.mage.levels':                { role: 'caster_mage', top: ['holdable'], alts: ['holdable'] },
  'offhands.warlock.levels':             { role: 'caster_warlock', top: ['holdable'], alts: ['holdable'] },
  'offhands.priest.levels':              { role: 'caster_shadow', top: ['holdable'], alts: ['holdable'] },
  'offhands.priest.healingLevels':       { role: 'healer', top: ['holdable'], alts: ['holdable'] },
  'offhands.druid.levels':               { role: 'caster_balance', top: ['holdable'], alts: ['holdable'] },
  'offhands.druid.healingLevels':        { role: 'healer', top: ['holdable'], alts: ['holdable'] }
};

// Declarative weapon track tabs shown in the UI per class
const WEAPON_TRACK_TABS = {
  warrior: [
    { id: 'primary', name: '⚔️ Two-Handed (Arms / 2H Fury)' },
    { id: 'fury',    name: '🗡️ Dual-Wield Fury (Main Hand)' },
    { id: 'tank',    name: '🛡️ Protection Tank (Fast 1-Hand)' }
  ],
  paladin: [
    { id: 'dps',    name: '⚔️ Retribution (Two-Handed)' },
    { id: 'tank',   name: '🛡️ Protection Tank (Fast 1H / Spell-Threat)' },
    { id: 'healer', name: '💚 Holy Healer' }
  ],
  hunter: [
    { id: 'primary', name: '🏹 Ranged (Bows, Guns & Crossbows)' },
    { id: 'twohand', name: '🗡️ Two-Handed Melee / Stat Stick' }
  ],
  rogue: [
    { id: 'primary', name: '⚔️ Combat (Slow Main Hand)' },
    { id: 'dagger',  name: '🗡️ Assassination / Subtlety (Daggers)' },
    { id: 'offhand', name: '⚡ Dual-Wield Off-Hand (Fast)' }
  ],
  shaman: [
    { id: 'dps',       name: '⚔️ Enhancement (Two-Handed Axes & Maces)' },
    { id: 'elemental', name: '⚡ Elemental (Spell Power)' },
    { id: 'healer',    name: '💚 Restoration Healer' }
  ],
  mage: [
    { id: 'primary', name: '❄️🔥 Fire / Frost / Arcane Caster' }
  ],
  warlock: [
    { id: 'primary', name: '🔥🌑 Affliction / Demo / Destro Caster' }
  ],
  priest: [
    { id: 'dps',    name: '🌑 Shadow DPS & Leveling' },
    { id: 'healer', name: '💚 Holy / Discipline Healer' }
  ],
  druid: [
    { id: 'dps',        name: '🐾 Feral Cat (Stat Stick)' },
    { id: 'feral_tank', name: '🐻 Feral Bear Tank (Armor & Stam)' },
    { id: 'balance',    name: '🌙 Balance (Spell Power)' },
    { id: 'healer',     name: '💚 Restoration Healer' }
  ]
};

// ---------------------------------------------------------------------------
// 5. Selection
// ---------------------------------------------------------------------------
const bracketMin = b => parseInt(String(b), 10) || 1;
const bracketMax = b => { const p = String(b).split(/[–-]/).map(s => parseInt(s, 10)); return p[1] || p[0] || 60; };
const MAX_ALTS = 16;

function eligibleFor(cls, track) {
  const mask = CLASS_MASK[cls];
  return RECORDS.filter(rec => {
    if (!track.alts.includes(rec.kind) || !PROF[cls].includes(rec.kind)) return false;
    if (rec.reqclass && !(rec.reqclass & mask)) return false;
    if (cls === 'shaman' && rec.faction === 'alliance') return false;
    if (track.noOffHandOnly && rec.offHandOnly) return false;
    if (track.noMainHandOnly && rec.mainHandOnly) return false;
    return true;
  });
}

function scoreAt(rec, role, level) {
  return calculateLevelingStatWeight({ ...rec, itemId: rec.id }, role, level);
}

function toEntry(rec, score, rank) {
  const e = {
    itemId: rec.id, name: rec.name, icon: rec.icon, weaponType: LABEL[rec.kind],
    ...(rec.speed ? { speed: rec.speed } : {}), ...(rec.dps ? { dps: rec.dps } : {}),
    quality: rec.quality, iLvl: rec.iLvl, reqLevel: rec.reqLevel, effectiveLevel: rec.effectiveLevel,
    score, rank, stats: rec.stats,
    ...(rec.kind === 'shield' || rec.kind === 'holdable' ? { armor: rec.armor, block: rec.block } : {}),
    lines: rec.lines, source: rec.source, faction: rec.faction
  };
  return e;
}

function altValue(rec) {
  const head = rec.dps ? `${rec.dps}, ${rec.speed}s, ${LABEL[rec.kind]}` : (rec.stats || LABEL[rec.kind]);
  return `${head} - ${rec.source.text}`;
}

// Fixed 2-level steps from the list's first level to 60. (Reusing the previous output's
// brackets made merged spans like "31–52" permanent, so later items could never get a step.)
function canonicalBrackets(start) {
  const out = [];
  for (let lo = start; lo <= 60; lo += 2) out.push(`${lo}–${Math.min(lo + 1, 60)}`);
  return out;
}
// Only switch weapons for a real upgrade, not a 1% bump every two levels.
const MIN_UPGRADE = 1.05;

function buildList(cls, track, brackets) {
  const pool = eligibleFor(cls, track);
  // 1. pick tops per bracket
  const picks = [];
  for (const b of brackets) {
    const lo = bracketMin(b), hi = bracketMax(b), mid = Math.round((lo + hi) / 2);
    const usable = pool.filter(r => r.effectiveLevel <= hi);
    if (!usable.length) continue;
    const scored = usable.map(r => ({ r, s: scoreAt(r, track.role, mid) }));
    const inShape = scored.filter(x => track.top.includes(x.r.kind));
    const noGrind = inShape.filter(x => !x.r.repGate.length);
    // Prefer actually targetable leveling items (Quests, Forever Dungeons, Named Drops, Vendors, Crafts)
    // over random BoE World Drops so real 1-60 players get an actionable path (BoE epics stay in alts).
    const targetable = noGrind.filter(x => !x.r.isRandomWorldDrop);
    const topPool = targetable.length ? targetable : (noGrind.length ? noGrind : inShape);
    const best = (topPool.length ? topPool : scored)
      .sort((a, b2) => b2.s - a.s || b2.r.iLvl - a.r.iLvl || a.r.id - b2.r.id)[0];
    const prev = picks[picks.length - 1];
    if (prev && (prev.rec.id === best.r.id || best.s < scoreAt(prev.rec, track.role, mid) * MIN_UPGRADE)) { prev.hi = hi; continue; }
    picks.push({ lo: prev ? prev.hi + 1 : lo, hi, rec: best.r });
  }
  // first bracket always starts at the original first bracket's min
  if (picks.length) picks[0].lo = Math.min(picks[0].lo, bracketMin(brackets[0]));

  // 2. alternatives per (merged) bracket
  const topIds = new Set(picks.map(p => p.rec.id));
  return picks.map(p => {
    const mid = Math.round((p.lo + p.hi) / 2);
    const usable = pool.filter(r => r.effectiveLevel <= p.hi && r.id !== p.rec.id)
      .map(r => ({ r, s: scoreAt(r, track.role, mid) }))
      .sort((a, b) => b.s - a.s || b.r.iLvl - a.r.iLvl);
    const fresh = usable.filter(x => x.r.effectiveLevel >= p.lo - 10 && !topIds.has(x.r.id));
    const chosen = [];
    const add = x => { if (x && !chosen.some(c => c.r.id === x.r.id)) chosen.push(x); };
    // faction counterparts first (renderer looks for the best Alliance / Horde alternative)
    const top = track.top;
    add(usable.find(x => x.r.faction === 'horde' && top.includes(x.r.kind)));
    if (cls !== 'shaman') add(usable.find(x => x.r.faction === 'alliance' && top.includes(x.r.kind)));
    add(usable.find(x => x.r.faction === 'both' && top.includes(x.r.kind)));
    // best in-shape alternatives, then other legal slots so the slot filter has something to promote
    const offShape = track.alts.some(k => !top.includes(k));
    fresh.filter(x => top.includes(x.r.kind)).slice(0, offShape ? 9 : MAX_ALTS).forEach(add);
    if (offShape) {
      add(usable.find(x => !top.includes(x.r.kind) && x.r.slot === 21)); // best Main Hand
      add(usable.find(x => !top.includes(x.r.kind) && x.r.slot === 13)); // best One-Hand
      fresh.filter(x => !top.includes(x.r.kind)).forEach(x => { if (chosen.length < MAX_ALTS + 1) add(x); });
    }
    fresh.forEach(x => { if (chosen.length < MAX_ALTS) add(x); });
    // In-shape weapons first (the renderer promotes the first matching alternative for the
    // faction counterpart), off-shape ones after so the slot filter can still find them.
    const inShape = x => (top.includes(x.r.kind) ? 1 : 0);
    const ordered = chosen.sort((a, b) => inShape(b) - inShape(a) || b.s - a.s).slice(0, MAX_ALTS + 2);
    const hero = toEntry(p.rec, scoreAt(p.rec, track.role, mid), 1);
    return {
      levelBracket: p.lo === p.hi ? `${p.lo}` : `${p.lo}–${p.hi}`,
      ...hero,
      isTopPick: true,
      alts: ordered.map((x, i) => ({ ...toEntry(x.r, x.s, i + 2), value: altValue(x.r) }))
    };
  });
}

// ---------------------------------------------------------------------------
// 6. Rebuild datasets
// ---------------------------------------------------------------------------
const out = { weapons: {}, wands: {}, offhands: {} };
const report = [];

for (const ds of ['weapons', 'wands', 'offhands']) {
  for (const [cls, oldCd] of Object.entries(OLD[ds])) {
    const cd = JSON.parse(JSON.stringify({ ...oldCd, levels: undefined, healingLevels: undefined, tracksData: undefined }));
    if (ds === 'weapons' && WEAPON_TRACK_TABS[cls]) {
      cd.tracks = WEAPON_TRACK_TABS[cls].map(t => ({ ...t }));
    }
    const firstTrackId = cd.tracks?.[0]?.id || 'primary';
    const run = (listKey, brackets) => {
      const def = TRACKS[`${ds}.${cls}.${listKey}`];
      if (!def) throw new Error(`No track definition for ${ds}.${cls}.${listKey}`);
      const list = buildList(cls, def, brackets);
      report.push(`${ds}/${cls}/${listKey}: ${list.length} steps — ${list.map(s => `${s.levelBracket} ${s.name}`).join(' | ')}`);
      return list;
    };
    cd.levels = run('levels', canonicalBrackets(bracketMin(oldCd.levels[0].levelBracket)));
    if (oldCd.healingLevels) cd.healingLevels = run('healingLevels', canonicalBrackets(bracketMin(oldCd.healingLevels[0].levelBracket)));

    const td = {};
    if (ds === 'weapons' && WEAPON_TRACK_TABS[cls]) {
      for (const tr of WEAPON_TRACK_TABS[cls]) {
        if (tr.id === firstTrackId) {
          if (oldCd.tracksData?.[tr.id]) td[tr.id] = cd.levels;
        } else if (tr.id === 'healer' && cd.healingLevels) {
          // Healer track lives in healingLevels per renderer convention
        } else {
          const def = TRACKS[`weapons.${cls}.tracksData.${tr.id}`];
          const startLvl = def?.startLevel || (oldCd.tracksData?.[tr.id]?.[0] ? bracketMin(oldCd.tracksData[tr.id][0].levelBracket) : 1);
          td[tr.id] = run(`tracksData.${tr.id}`, canonicalBrackets(startLvl));
        }
      }
    } else {
      for (const [tid, l] of Object.entries(oldCd.tracksData || {})) {
        td[tid] = tid === firstTrackId ? cd.levels : run(`tracksData.${tid}`, canonicalBrackets(bracketMin(l[0].levelBracket)));
      }
    }
    if (Object.keys(td).length) cd.tracksData = td; else delete cd.tracksData;

    // keep the original key order (classId, role, tracks, levels, healingLevels, tracksData)
    const ordered = {};
    for (const k of Object.keys(oldCd)) if (cd[k] !== undefined) ordered[k] = cd[k];
    for (const k of Object.keys(cd)) if (ordered[k] === undefined && cd[k] !== undefined) ordered[k] = cd[k];
    out[ds][cls] = ordered;
  }
}

// ---------------------------------------------------------------------------
// 7. Write
// ---------------------------------------------------------------------------
// --explain=<id>[,<id>] prints how items were read and scored (debugging aid)
const explainArg = process.argv.find(a => a.startsWith('--explain='));
if (explainArg) {
  for (const id of explainArg.slice(10).split(',').map(Number)) {
    const rec = RECORDS.find(x => x.id === id);
    if (!rec) { console.log(`${id}: not an obtainable record (filtered out)`); continue; }
    const { lines, ...rest } = rec;
    console.log(JSON.stringify(rest), '\n  lines:', JSON.stringify(lines));
    for (const role of ['melee_dps', 'caster_dps', 'healer', 'hunter', 'tank_1h', 'tank_shield', 'caster_wand']) {
      console.log(`  ${role}: L30 ${scoreAt(rec, role, 30).toFixed(1)}  L57 ${scoreAt(rec, role, 57).toFixed(1)}`);
    }
  }
}
if (process.argv.includes('--dry-run')) {
  console.log(report.join('\n'));
  console.log(`[rebuild-weapon-paths] dry run: ${RECORDS.length} obtainable items, ${report.length} lists; raid zones ${[...RAID_ZONES].join(',')}`);
  process.exit(0);
}
fs.writeFileSync(path.join(SCRAPED, 'forever_weapons.json'), JSON.stringify(out.weapons, null, 2), 'utf8');
fs.writeFileSync(path.join(SCRAPED, 'forever_wands.json'), JSON.stringify(out.wands, null, 2), 'utf8');
fs.writeFileSync(path.join(SCRAPED, 'forever_offhands.json'), JSON.stringify(out.offhands, null, 2), 'utf8');

const newBundle = { ...bundle, weapons: out.weapons, wands: out.wands, offhands: out.offhands };
const ordered = {};
for (const k of Object.keys(bundle)) ordered[k] = newBundle[k];
const js = `/**
 * World of Warcraft: Forever - Class Progression & Toolkit Dataset
 * Contains 1-60 Spellbooks, Weapon Progression, 1-Click Copyable Macros, and Leveling Milestones
 * Auto-compiled from verified Beta Forensics and multi-competitor datasets.
 * Weapon paths regenerated by scripts/rebuild-weapon-paths.mjs.
 */

if (typeof window !== 'undefined') {
  window.WOW_PROGRESSION_DATA = ${JSON.stringify(ordered)};
}
`;
fs.writeFileSync(PROG_JS, js, 'utf8');

if (process.argv.includes('--report')) console.log(report.join('\n'));
console.log(`[rebuild-weapon-paths] ${RECORDS.length} obtainable catalog items; wrote ${report.length} progression lists.`);
