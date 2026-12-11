#!/usr/bin/env node
/**
 * World of Warcraft: Forever - 1-to-1 Verbatim Wowhead BiS Dataset Builder
 * Reads data/scraped/wowhead-bis-verbatim.json (all 28 specs, 55 verbatim Wowhead tabs)
 * and enriches every item with verified local stats, tooltips, and drop/craft/vendor/rep sources.
 * Outputs:
 *   - js/data/bis-60-data.js (Pre-Raid default + full verbatim `wowheadSets[]` tabs per spec)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const WH_FILE = path.join(ROOT, 'data', 'scraped', 'wowhead-bis-verbatim.json');
const OLD_SRC_FILE = path.join(ROOT, 'data', 'scraped', 'bis-60-sources.json');
const FDJ_DUNGEONS = path.join(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Data', 'Dungeons.lua');
const OUT_60 = path.join(ROOT, 'js', 'data', 'bis-60-data.js');

function loadWindow(relPath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window;
}

const WH = JSON.parse(fs.readFileSync(WH_FILE, 'utf8'));
const OLD_SRC = fs.existsSync(OLD_SRC_FILE) ? JSON.parse(fs.readFileSync(OLD_SRC_FILE, 'utf8')) : { items: {} };

// 1. Load local enrichment truth tables
const itemDb = loadWindow('js/data/item-database-data.js').WOW_ITEM_DATABASE;
const dbIcons = itemDb?.meta?.icons || [];
const dbInst = itemDb?.meta?.inst || {};
const dbSrc = itemDb?.meta?.src || [];
const dbById = new Map();
for (const r of itemDb?.rows || []) {
  const srcList = (r[13] || []).map(idx => {
    const entry = dbSrc[idx];
    if (!entry) return null;
    const instName = dbInst[entry[0]] || entry[0];
    return `${entry[1]}, ${instName}`;
  }).filter(Boolean);
  dbById.set(Number(r[0]), {
    name: r[1],
    quality: r[2],
    ilvl: r[3] || 0,
    reqLevel: r[4] || 0,
    icon: r[7] >= 0 ? dbIcons[r[7]] : null,
    sources: srcList,
    stats: r[14] || ''
  });
}

const raidsData = loadWindow('js/data/tier1-raids-data.js').WOW_TIER1_RAIDS_DATA;
const raidSourceById = new Map();
for (const raid of raidsData.raids) {
  for (const boss of raid.bosses) {
    for (const it of boss.loot) {
      raidSourceById.set(it.id, `${boss.name} — ${raid.name} (${raid.size}m)`);
    }
  }
  for (const it of raid.trashLoot || []) {
    if (it.id > 0) raidSourceById.set(it.id, `Trash Drops — ${raid.name} (${raid.size}m)`);
  }
}
const T1_SLOT_BOSS = {
  Head: "Onyxia (Onyxia's Lair 40m)",
  Shoulder: 'Kathris the Haunted (Hyjal Summit 20m)',
  Chest: 'The Wild King (Hyjal Summit 20m)',
  Feet: 'Tracker Stillwind (Hyjal Summit 20m)',
  Hands: 'Tier 1 Raid Token (Loren Ravenlock)',
  Legs: 'Tier 1 Raid Token (Loren Ravenlock)'
};
for (const set of raidsData.tier1Sets) {
  for (const p of set.pieces) {
    raidSourceById.set(p.itemId, `${set.name} (Tier 1) — ${T1_SLOT_BOSS[p.slotName] || 'Loren Ravenlock, Mount Hyjal'}`);
  }
}

const realsData = loadWindow('js/data/undermine-reals-data.js').WOW_UNDERMINE_REALS_DATA;
const realsById = new Map((realsData?.rewards || []).map(r => [r.id, r]));

const repData = loadWindow('js/data/reputation-data.js').WOW_REPUTATION_DATA;
const repById = new Map();
for (const f of repData?.factions || []) {
  for (const r of f.rewards || []) {
    const qm = (f.quartermasters || [])[0];
    repById.set(r.id, `${f.name} — ${r.standing}${qm ? ` (${qm.name}, ${qm.zone})` : ''}`);
  }
}

const vendorsData = loadWindow('js/data/vendors-data.js').WOW_VENDORS_DATA;
const vendorById = new Map();
if (vendorsData?.vendors) {
  for (const v of Object.values(vendorsData.vendors)) {
    for (const itemId of Object.keys(v.sells || {})) {
      const id = Number(itemId);
      if (!vendorById.has(id)) {
        vendorById.set(id, `Sold by ${v.n}${v.zone ? `, ${v.zone}` : ''}`);
      }
    }
  }
}

// Parse ForeverDungeonJournal Dungeons.lua
const journalById = new Map();
if (fs.existsSync(FDJ_DUNGEONS)) {
  const lines = fs.readFileSync(FDJ_DUNGEONS, 'utf8').split(/\r?\n/);
  let dungeon = null;
  let boss = null;
  for (const line of lines) {
    const dm = line.match(/^(?: {4}|(?:FDJ\.)?DB)\["(.+?)"\] = \{/);
    if (dm) { dungeon = dm[1]; boss = null; continue; }
    const nm = line.match(/^\s+name = "(.+?)",/);
    if (nm) boss = nm[1];
    const lm = line.match(/^\s+\{(\d+), "(.+?)", "(.*?)", (\d)\},?\s*$/);
    if (lm && dungeon && boss && !journalById.has(Number(lm[1]))) {
      journalById.set(Number(lm[1]), `${boss}, ${dungeon}`);
    }
  }
}

// Manual verified sources for items not in dungeon loot tables (craft, Tier 0.5, PvP, brand-new Hyjal/Barrow drops)
const MANUAL_SOURCES = {
  12640: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Plans: Lionheart Helm)' },
  14152: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Robe of the Archmage)' },
  14153: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Robe of the Void)' },
  14154: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Truefaith Vestments)' },
  18405: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Belt of the Archmage)' },
  14136: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Robe of Winter Night)' },
  14146: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Gloves of Spell Mastery)' },
  18407: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Felcloth Gloves)' },
  18408: { cat: 'craft', avail: 'available', source: 'Tailoring (Pattern: Inferno Gloves)' },
  18510: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Hide of the Wild)' },
  15062: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Devilsaur Leggings)' },
  15063: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Devilsaur Gauntlets)' },
  15056: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Stormshroud Armor)' },
  15058: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Stormshroud Shoulders)' },
  21278: { cat: 'craft', avail: 'available', source: 'Leatherworking (Pattern: Stormshroud Gloves)' },
  252483: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted Epic)' },
  252484: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted — Timbermaw Tunic)' },
  252486: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted — Ironfeather Leggings)' },
  252561: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted — Living Crown)' },
  252605: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted — Black Dragonscale Helm)' },
  252606: { cat: 'craft', avail: 'available', source: 'Leatherworking (Forever Crafted — Pristine Scorpid Leggings)' },
  22383: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Plans: Sageblade)' },
  22384: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Plans: Persuader)' },
  250597: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Forever Crafted — Enriched Thorium Helm)' },
  250599: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Forever Crafted — Stalwart Helm)' },
  250600: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Forever Crafted — Martyr\'s Legplates)' },
  250601: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Forever Crafted — Breastplate of Salvation)' },
  250619: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Forever Crafted — Legionite Glaive)' },
  12895: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Breastplate of the Chromatic Flight)' },
  19325: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Stormpike Guard / Frostwolf Clan)' },
  19321: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Stormpike Guard / Frostwolf Clan)' },
  19323: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Stormpike Guard / Frostwolf Clan)' },
  19312: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Stormpike Guard / Frostwolf Clan)' },
  19315: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Stormpike Guard / Frostwolf Clan)' },
  19107: { cat: 'quest', avail: 'available', source: 'Quest: Hero of the Stormpike / Frostwolf (Alterac Valley)' },
  19108: { cat: 'quest', avail: 'available', source: 'Quest: Hero of the Stormpike / Frostwolf (Alterac Valley)' },
  21563: { cat: 'vendor', avail: 'available', source: 'Alterac Valley — Exalted (Don Rodrigo\'s Band)' },
  19595: { cat: 'vendor', avail: 'available', source: 'Warsong Gulch — Exalted (Silverwing Sentinels / Warsong Outriders)' },
  20069: { cat: 'vendor', avail: 'available', source: 'Arathi Basin — Exalted (The League of Arathor)' },
  20220: { cat: 'vendor', avail: 'available', source: 'Arathi Basin — Exalted (The Defilers)' },
  20071: { cat: 'vendor', avail: 'available', source: 'Arathi Basin — Honored (The League of Arathor)' },
  22747: { cat: 'vendor', avail: 'available', source: 'Warsong Gulch — Exalted (Warsong Outriders)' },
  22753: { cat: 'vendor', avail: 'available', source: 'Warsong Gulch — Exalted (Silverwing Sentinels)' },
  19426: { cat: 'vendor', avail: 'available', source: 'Darkmoon Faire — Gelvas Grimegate (1,200 Prize Tickets)' },
  19491: { cat: 'vendor', avail: 'available', source: 'Darkmoon Faire — Gelvas Grimegate (1,200 Prize Tickets)' },
  271948: { cat: 'vendor', avail: 'available', source: 'Theramore Expeditionary Force — Exalted (Darkspear Islands)' },
  271955: { cat: 'vendor', avail: 'available', source: 'Theramore Expeditionary Force — Exalted (Darkspear Islands)' },
  271956: { cat: 'vendor', avail: 'available', source: 'Theramore Expeditionary Force — Exalted (Darkspear Islands)' },
  272099: { cat: 'vendor', avail: 'available', source: 'Darkspear Raiders — Exalted (Creeg Bothunk, The Barrens)' },
  272106: { cat: 'vendor', avail: 'available', source: 'Darkspear Raiders — Exalted (Creeg Bothunk, The Barrens)' },
  15411: { cat: 'quest', avail: 'available', source: 'Quest: In Dreams (Western Plaguelands)' },
  16058: { cat: 'quest', avail: 'available', source: 'Quest: In Dreams (Western Plaguelands)' },
  13965: { cat: 'quest', avail: 'available', source: 'Quest: General Drakkisath\'s Demise (UBRS)' },
  13968: { cat: 'quest', avail: 'available', source: 'Quest: General Drakkisath\'s Demise (UBRS)' },
  12543: { cat: 'quest', avail: 'available', source: 'Quest: The Princess Saved! (BRD, Alliance)' },
  12545: { cat: 'quest', avail: 'available', source: 'Quest: The Princess\'s Surprise (BRD, Horde)' },
  275736: { cat: 'quest', avail: 'available', source: 'Quest: Work Well Done (Mount Hyjal)' },
  278495: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit / Barrow Deeps)' },
  278959: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Barrow Deeps / Hyjal Summit)' },
  278395: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit / Barrow Deeps)' },
  278488: { cat: 'raid', avail: 'raid', source: 'The Wild King — Hyjal Summit (20m)' },
  278930: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Barrow Deeps 10m)' },
  278522: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit 20m)' },
  278505: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit 20m)' },
  278498: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit 20m)' },
  278223: { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Hyjal Summit 20m)' }
};

function decodeHtml(s) {
  return String(s || '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'");
}
function tooltipLines(html) {
  if (!html) return [];
  const clean = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
  const parts = clean.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(tr|div|td|th|p|li)>/gi, '\n').replace(/<[^>]+>/g, '');
  return decodeHtml(parts).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

function classifySource(id, name) {
  if (MANUAL_SOURCES[id]) return { ...MANUAL_SOURCES[id] };
  if (raidSourceById.has(id)) return { cat: 'raid', avail: 'raid', source: raidSourceById.get(id) };
  if (realsById.has(id)) {
    const r = realsById.get(id);
    return { cat: 'vendor', avail: 'available', source: `Pix Xizzix, Booty Bay (${r.cost} Tarnished Undermine Reals)` };
  }
  if (repById.has(id)) return { cat: 'vendor', avail: 'available', source: repById.get(id) };
  if (/^Premier |^(Grand Marshal|Field Marshal|Marshal|Knight-Captain|Knight-Champion|Knight-Lieutenant|Lieutenant Commander|Commander|High Warlord|Warlord|General|Lieutenant General|Champion|Centurion|Legionnaire|Blood Guard)'s /.test(name)) {
    return { cat: 'pvp', avail: 'available', source: 'PvP Rank Reward (Honor Vendors — Stormwind / Orgrimmar)' };
  }
  if (/(Sorcerer's|Virtuous|Darkmantle|Heroism|Soulforge|Beastmaster's|Five Thunders|Feralheart|Deathmist)/.test(name)) {
    return { cat: 'quest', avail: 'available', source: 'Dungeon Set 2 (Tier 0.5) Upgrade Quest Chain' };
  }
  if (journalById.has(id)) return { cat: 'dungeon', avail: 'available', source: journalById.get(id) };
  const db = dbById.get(id);
  if (db && db.sources.length) return { cat: 'dungeon', avail: 'available', source: db.sources[0] };
  if (vendorById.has(id)) return { cat: 'vendor', avail: 'available', source: vendorById.get(id) };
  const old = OLD_SRC.items[id];
  if (old?.fdbSource && !/Not known yet/i.test(old.fdbSource)) {
    const clean = old.fdbSource.split(';')[0].replace(/\s*\((?:seen in WoW Forever|Forever client|Classic data)\)/gi, '').trim();
    if (/Crafted/i.test(clean)) return { cat: 'craft', avail: 'available', source: clean };
    if (/Quest|Reward/i.test(clean)) return { cat: 'quest', avail: 'available', source: clean };
    if (/World drop/i.test(clean)) return { cat: 'world', avail: 'available', source: clean };
    return { cat: 'dungeon', avail: 'available', source: clean };
  }
  if (id >= 278000 && id < 282000) return { cat: 'raid', avail: 'raid', source: 'Tier 1 Raid Drop (Barrow Deeps / Hyjal Summit / Onyxia)' };
  if (/of (Shadow|Fiery|Arcane|Frost|Nature) Wrath|of the Defender|of Magic/.test(name)) return { cat: 'world', avail: 'available', source: 'World / Dungeon Random Enchant Drop (BoE AH)' };
  return { cat: 'dungeon', avail: 'available', source: 'Level 60 Dungeon / Quest / World Drop (Wowhead Forever)' };
}

const WH_SLOT = {
  1: 'head', 2: 'neck', 3: 'shoulder', 5: 'chest', 6: 'waist', 7: 'legs',
  8: 'feet', 9: 'wrist', 10: 'hands', 11: 'finger1', 12: 'finger2',
  13: 'trinket1', 14: 'trinket2', 15: 'back', 16: 'mainHand', 17: 'offHand', 18: 'ranged'
};
const SLOT_ORDER = [
  ['head', 'Head'], ['neck', 'Neck'], ['shoulder', 'Shoulder'], ['back', 'Back'],
  ['chest', 'Chest'], ['wrist', 'Wrist'], ['hands', 'Hands'], ['waist', 'Waist'],
  ['legs', 'Legs'], ['feet', 'Feet'], ['finger', 'Finger'], ['trinket', 'Trinket'],
  ['mainHand', 'Main Hand'], ['offHand', 'Off Hand'], ['ranged', 'Ranged / Relic']
];
const SLOT_LABEL = Object.fromEntries(SLOT_ORDER);

const ROLE_CONSUMABLES = {
  'Melee DPS': [
    { id: 274274, name: 'Flask of Natural Aggression', effect: '+30 Sta, +2% Crit (Hyjal / Barrow Deeps)', icon: 'inv_potion_97.jpg' },
    { id: 250351, name: 'Elixir of the Grizzly', effect: '+25 Str, +2% Crit (30m) — or Mongoose for Agi specs', icon: 'inv_potion_32.jpg' },
    { id: 246948, name: 'Distilled Firewater', effect: '+35 Melee Attack Power (20m)', icon: 'inv_potion_92.jpg' },
    { id: 250070, name: 'Bear Bruscitti', effect: 'Well Fed: +20 Str (or Flank au Poivre +20 Agi)', icon: 'inv_misc_food_64.jpg' },
    { id: 250943, name: 'Major Frenzy Potion', effect: '+80 AP for 30s (or Mighty Rage Potion)', icon: 'inv_potion_41.jpg' },
    { id: 18262, name: 'Elemental Sharpening Stone', effect: '+2% Melee Crit on blade (30m)', icon: 'inv_stone_02.jpg' },
    { id: 13457, name: 'Greater Fire Protection Potion', effect: 'Absorbs 1,950–3,250 Fire damage (Onyxia)', icon: 'inv_potion_24.jpg' }
  ],
  'Ranged DPS': [
    { id: 274274, name: 'Flask of Natural Aggression', effect: '+30 Sta, +2% Crit (Hyjal / Barrow Deeps)', icon: 'inv_potion_97.jpg' },
    { id: 250328, name: 'Elixir of Cunning', effect: '+25 Agility & +25 Intellect (30m)', icon: 'inv_potion_32.jpg' },
    { id: 250069, name: 'Flank au Poivre', effect: 'Well Fed: +20 Agility', icon: 'inv_misc_food_64.jpg' },
    { id: 250943, name: 'Major Frenzy Potion', effect: '+80 AP for 30s (burst window)', icon: 'inv_potion_41.jpg' },
    { id: 13444, name: 'Major Mana Potion', effect: 'Restores 1,350–2,250 mana', icon: 'inv_potion_76.jpg' },
    { id: 13457, name: 'Greater Fire Protection Potion', effect: 'Absorbs 1,950–3,250 Fire damage (Onyxia)', icon: 'inv_potion_24.jpg' }
  ],
  'Caster DPS': [
    { id: 274273, name: 'Flask of Natural Accuracy', effect: '+30 Sta, +2% Hit (Hyjal / Barrow Deeps) or Supreme Power', icon: 'inv_potion_97.jpg' },
    { id: 13454, name: 'Greater Arcane Elixir', effect: '+35 Spell Damage (1 hr)', icon: 'inv_potion_25.jpg' },
    { id: 250337, name: 'Elixir of the Owl', effect: '+25 Intellect, +2% Spell Crit (30m)', icon: 'inv_potion_32.jpg' },
    { id: 20749, name: 'Brilliant Wizard Oil', effect: '+36 Spell Damage & +1% Spell Crit (30m)', icon: 'inv_potion_105.jpg' },
    { id: 13933, name: 'Lobster Stew', effect: 'Well Fed: +28 Spell Damage', icon: 'inv_misc_food_64.jpg' },
    { id: 250937, name: 'Major Spellblasting Potion', effect: '+47 Spell Damage for 30s', icon: 'inv_potion_76.jpg' },
    { id: 20520, name: 'Dark Rune', effect: '900–1,500 Mana (separate CD from potions)', icon: 'inv_misc_rune_04.jpg' }
  ],
  Healer: [
    { id: 13511, name: 'Flask of Distilled Wisdom', effect: '+2,000 Max Mana (2 hr) — or Hyjal Swiftness/Crit Flask', icon: 'inv_potion_97.jpg' },
    { id: 250333, name: "Greater Cleric's Elixir", effect: '+40 Healing Power (30m)', icon: 'inv_potion_32.jpg' },
    { id: 250341, name: 'Greater Mageblood Elixir', effect: '+20 Mana per 5 sec (30m)', icon: 'inv_potion_45.jpg' },
    { id: 20748, name: 'Brilliant Mana Oil', effect: '+30 Healing & 15 MP5 (30m)', icon: 'inv_potion_100.jpg' },
    { id: 249870, name: "Sage's Tea", effect: 'Well Fed: +44 Healing Power', icon: 'inv_drink_10.jpg' },
    { id: 13444, name: 'Major Mana Potion', effect: 'Restores 1,350–2,250 mana', icon: 'inv_potion_76.jpg' },
    { id: 20520, name: 'Dark Rune', effect: '900–1,500 Mana (separate CD from potions)', icon: 'inv_misc_rune_04.jpg' }
  ],
  Tank: [
    { id: 13510, name: 'Flask of the Titans', effect: '+1,200 Max Health (2 hr) — or Hyjal Precision Flask', icon: 'inv_potion_62.jpg' },
    { id: 250329, name: 'Elixir of the Phalanx', effect: '+400 Max Health & +500 Armor (30m)', icon: 'inv_potion_32.jpg' },
    { id: 13453, name: 'Elixir of Brute Force', effect: '+18 Strength & +18 Stamina (1 hr)', icon: 'inv_potion_40.jpg' },
    { id: 21023, name: "Dirge's Kickin' Chimaerok Chops", effect: 'Well Fed: +25 Stamina (or Savory Turtle Stew +20 Sta)', icon: 'inv_misc_food_64.jpg' },
    { id: 13455, name: 'Greater Stoneshield Potion', effect: '+2,000 Armor for 2 min', icon: 'inv_potion_69.jpg' },
    { id: 13457, name: 'Greater Fire Protection Potion', effect: 'Absorbs 1,950–3,250 Fire damage (Onyxia)', icon: 'inv_potion_24.jpg' }
  ]
};

function classifyTab(tabName, slots, isPlaceholder) {
  const n = String(tabName || '').toLowerCase();
  const hasRaidGear = (slots || []).some(sl => sl[1] >= 278000 || raidSourceById.has(sl[1]));
  if (isPlaceholder && /raid/.test(n)) return { kind: 'raid', label: 'Raid BiS (Wowhead WIP)' };
  if (/^raid\b|tier 1|phase 1 bis|true bis|alternative bis/.test(n) && (hasRaidGear || /raid|tier 1/.test(n))) {
    const clean = /^best in slot gear/i.test(tabName) ? 'Raid BiS' : tabName;
    return { kind: 'raid', label: clean };
  }
  if (/budget|approachable|low effort|realistic/.test(n)) {
    return { kind: 'budget', label: tabName };
  }
  const clean = /^best in slot gear|^pre-raid best in slot gear/i.test(tabName) ? 'Pre-Raid BiS' : tabName;
  return { kind: 'preraid', label: clean };
}

function buildItem(slotEntry, rank) {
  const [, id, name, quality, iconSlug, enchants] = slotEntry;
  const srcInfo = classifySource(id, name);
  const db = dbById.get(id);
  const old = OLD_SRC.items[id];
  const oldLines = old?.tt?.html ? tooltipLines(old.tt.html) : [];
  const icon = (iconSlug && iconSlug !== 'inv_misc_questionmark')
    ? `${iconSlug.replace(/\.jpg$/i, '')}.jpg`
    : (db?.icon ? `${db.icon}.jpg` : 'inv_misc_questionmark.jpg');
  const enchantText = (enchants || []).map(e => (e.name || '').replace(/^Enchant\s+/i, '').replace(/\s*-\s*/, ' ')).filter(Boolean).join(', ');
  const ilvl = db?.ilvl || (srcInfo.avail === 'raid' ? 65 : (quality === 4 ? 60 : 58));
  const lines = oldLines.length ? oldLines : [name, `Item Level ${ilvl}`, db?.stats || srcInfo.source].filter(Boolean);

  return {
    rank,
    quality: `q${Math.max(1, Math.min(5, quality || 3))}`,
    itemId: String(id),
    tipId: String(id),
    name,
    icon,
    side: 'both',
    source: srcInfo.source,
    sourceDetails: [srcInfo.source],
    cat: srcInfo.cat,
    avail: srcInfo.avail,
    stats: db?.stats || (srcInfo.avail === 'raid' ? `iLvl ${ilvl} Tier 1 Raid` : ''),
    ilvl,
    reqLevel: db?.reqLevel || 60,
    lines,
    enchant: enchantText,
    mats: ''
  };
}

function buildGearSet(rawSet, idx) {
  const meta = classifyTab(rawSet.tabName, rawSet.slots, rawSet.placeholder);
  const doll = {};
  const slotsMap = {};
  const enchants = [];
  for (const entry of rawSet.slots || []) {
    const key = WH_SLOT[entry[0]];
    if (!key) continue; // skip quiver/shirt/tabard/ammo
    const group = key.replace(/[12]$/, '');
    slotsMap[group] = slotsMap[group] || [];
    const item = buildItem(entry, slotsMap[group].length + 1);
    doll[key] = item;
    slotsMap[group].push(item);
    if (item.enchant) {
      enchants.push({
        slot: SLOT_LABEL[group] || group,
        effect: item.enchant,
        source: `On ${item.name}`,
        materials: '',
        icon: 'trade_engraving.jpg'
      });
    }
  }
  const slug = meta.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `set-${idx}`;
  return {
    id: `${meta.kind}-${slug}`,
    tabName: meta.label,
    rawTabName: rawSet.tabName,
    kind: meta.kind,
    isWowheadVerbatim: true,
    plannerUrl: rawSet.plannerUrl || null,
    placeholder: Boolean(rawSet.placeholder),
    placeholderText: rawSet.placeholderText || '',
    doll: { alliance: doll, horde: doll },
    slots: SLOT_ORDER.filter(([k]) => slotsMap[k]).map(([k, label]) => ({ slotId: k, slotName: label, items: slotsMap[k] })),
    enchants
  };
}

const ICON = n => `https://render.worldofwarcraft.com/us/icons/56/${n}.jpg`;
const SPECS = {
  warrior: [['arms', 'Arms', 'Melee DPS', 'ability_warrior_savageblow', 'warrior/arms/bis-gear', 'arms'], ['fury', 'Fury', 'Melee DPS', 'ability_warrior_innerrage', 'warrior/fury/bis-gear', 'fury'], ['protection', 'Protection', 'Tank', 'inv_shield_06', 'warrior/protection/bis-gear', 'protection']],
  paladin: [['holy', 'Holy', 'Healer', 'spell_holy_holybolt', 'paladin/holy/bis-gear', 'holy'], ['protection', 'Protection', 'Tank', 'spell_holy_devotionaura', 'paladin/protection/bis-gear', 'protection'], ['retribution', 'Retribution', 'Melee DPS', 'spell_holy_auraoflight', 'paladin/retribution/bis-gear', 'retribution']],
  hunter: [['beast-mastery', 'Beast Mastery', 'Ranged DPS', 'ability_hunter_beasttaming', 'hunter/beast-mastery/bis-gear', 'beast-mastery'], ['marksmanship', 'Marksmanship', 'Ranged DPS', 'ability_marksmanship', 'hunter/marksmanship/bis-gear', 'marksmanship'], ['survival', 'Survival', 'Ranged DPS', 'ability_hunter_swiftstrike', 'hunter/survival/bis-gear', 'survival']],
  rogue: [['assassination', 'Assassination', 'Melee DPS', 'ability_rogue_eviscerate', 'rogue/assassination/bis-gear', 'assassination'], ['combat', 'Combat', 'Melee DPS', 'ability_backstab', 'rogue/combat/bis-gear', 'combat'], ['subtlety', 'Subtlety', 'Melee DPS', 'ability_stealth', 'rogue/subtlety/bis-gear', 'subtlety']],
  priest: [['discipline', 'Discipline', 'Healer', 'spell_holy_wordfortitude', 'priest/discipline/bis-gear', 'discipline'], ['holy', 'Holy', 'Healer', 'spell_holy_guardianspirit', 'priest/holy/bis-gear', 'holy'], ['shadow', 'Shadow', 'Caster DPS', 'spell_shadow_shadowwordpain', 'priest/shadow/bis-gear', 'shadow']],
  shaman: [['elemental', 'Elemental', 'Caster DPS', 'spell_nature_lightning', 'shaman/elemental/bis-gear', 'elemental'], ['enhancement', 'Enhancement', 'Melee DPS', 'spell_nature_lightningshield', 'shaman/enhancement/bis-gear', 'enhancement'], ['restoration', 'Restoration', 'Healer', 'spell_nature_magicimmunity', 'shaman/restoration/bis-gear', 'restoration']],
  mage: [['arcane', 'Arcane', 'Caster DPS', 'spell_holy_magicalsentry', 'mage/arcane/bis-gear', 'arcane'], ['fire', 'Fire', 'Caster DPS', 'spell_fire_firebolt02', 'mage/fire/bis-gear', 'fire'], ['frost', 'Frost', 'Caster DPS', 'spell_frost_frostbolt02', 'mage/frost/bis-gear', 'frost']],
  warlock: [['affliction', 'Affliction', 'Caster DPS', 'spell_shadow_deathcoil', 'warlock/affliction/bis-gear', 'affliction'], ['demonology', 'Demonology', 'Caster DPS', 'spell_shadow_metamorphosis', 'warlock/demonology/bis-gear', 'demonology'], ['destruction', 'Destruction', 'Caster DPS', 'spell_shadow_rainoffire', 'warlock/destruction/bis-gear', 'destruction']],
  druid: [['balance', 'Balance', 'Caster DPS', 'spell_nature_starfall', 'druid/balance/bis-gear', 'balance'], ['feral', 'Feral (Cat)', 'Melee DPS', 'ability_druid_catform', 'druid/feral/bis-gear-dps', 'feral'], ['feral-tank', 'Feral (Bear)', 'Tank', 'ability_racial_bearform', 'druid/feral/bis-gear-tank', 'feral'], ['restoration', 'Restoration', 'Healer', 'spell_nature_healingtouch', 'druid/restoration/bis-gear', 'restoration']]
};
const CLASSES = [
  ['warrior', 'Warrior', '#C79C6E', 'classicon_warrior'], ['paladin', 'Paladin', '#F58CBA', 'classicon_paladin'],
  ['hunter', 'Hunter', '#ABD473', 'classicon_hunter'], ['rogue', 'Rogue', '#FFF569', 'classicon_rogue'],
  ['priest', 'Priest', '#FFFFFF', 'classicon_priest'], ['shaman', 'Shaman', '#0070DE', 'classicon_shaman'],
  ['mage', 'Mage', '#69CCF0', 'classicon_mage'], ['warlock', 'Warlock', '#9482C9', 'classicon_warlock'],
  ['druid', 'Druid', '#FF7D0A', 'classicon_druid']
];

const data = { classes: CLASSES.map(([id, name, color, icon]) => ({ id, name, color, icon: ICON(icon) })) };
const stats = { specs: 0, listed: 0, pending: 0, partial: 0, wowheadSets: 0, wowheadRaidSpecs: 0, items: 0, unavailable: 0, raid: 0, unknown: 0 };

for (const [classId] of CLASSES) {
  data[classId] = { specs: [] };
  for (const [specId, specName, role, icon, whPath, talentSpec] of SPECS[classId]) {
    const raw = WH.specs[whPath];
    if (!raw) throw new Error(`Missing verbatim Wowhead scrape for ${whPath}`);
    const builtSets = (raw.sets || []).map((s, idx) => buildGearSet(s, idx));
    const hasRaidVerbatim = builtSets.some(s => s.kind === 'raid' && !s.placeholder && Object.keys(s.doll.alliance).length > 0);
    // Primary Pre-Raid set for default pre-raid paper-doll & backwards-compat with class-guides-60
    const primaryPreRaid = builtSets.find(s => s.kind === 'preraid' && !s.placeholder)
      || builtSets.find(s => !s.placeholder && s.kind !== 'raid')
      || builtSets.find(s => !s.placeholder)
      || builtSets[0];

    stats.specs++;
    stats.listed++;
    stats.wowheadSets += builtSets.length;
    if (hasRaidVerbatim) stats.wowheadRaidSpecs++;
    for (const s of primaryPreRaid.slots) {
      for (const it of s.items) {
        stats.items++;
        if (it.avail === 'raid') stats.raid++;
      }
    }

    data[classId].specs.push({
      id: specId,
      name: specName,
      role,
      icon: ICON(icon),
      level: 60,
      status: 'listed',
      talentSpecId: talentSpec,
      sourceUrl: raw.url,
      sourceUpdated: (raw.updated || '2026/12/11').replace(/\//g, '-'),
      hasWowheadRaidBis: hasRaidVerbatim,
      description: `1-to-1 verbatim Wowhead Forever gear sets (${builtSets.map(s => s.tabName).join(' · ')}). Switch tabs above the gear paper-doll to compare Raid BiS, Pre-Raid BiS, and Budget loadouts with exact enchants.`,
      wowheadSets: builtSets,
      doll: primaryPreRaid.doll,
      slots: primaryPreRaid.slots,
      enchants: primaryPreRaid.enchants,
      consumables: ROLE_CONSUMABLES[role] || []
    });
  }
}

const meta = {
  version: '1.60.1.71346',
  level: 60,
  title: 'Level 60 Raid BiS & Pre-Raid BiS (Wowhead 1-to-1)',
  phase: 'Tier 1 Raids Live — Verbatim Wowhead Gear Planners (Dec 11, 2026)',
  lastUpdated: '2026-12-11',
  source: 'Wowhead Forever Class BiS Gear Planners (1-to-1 Verbatim)',
  sourceUrl: 'https://www.wowhead.com/forever/guides/classes',
  stats
};

const banner = `/**
 * World of Warcraft: Forever - Level 60 Raid BiS, Pre-Raid BiS & Budget BiS (1-to-1 Wowhead Verbatim)
 * GENERATED by scripts/build-bis-wowhead.mjs from data/scraped/wowhead-bis-verbatim.json (Dec 11, 2026).
 */
`;
fs.writeFileSync(OUT_60, `${banner}if (typeof window !== 'undefined') {\n  window.WOW_BIS_METADATA_60 = ${JSON.stringify(meta, null, 2)};\n  window.WOW_BIS_DATA_60 = ${JSON.stringify(data)};\n}\n`);
console.log(`Wrote ${path.relative(ROOT, OUT_60)}:`, stats);
