#!/usr/bin/env node
/**
 * Builds js/data/bis-60-data.js: the level 60 pre-raid Best in Slot lists for the BiS tab.
 *
 * Inputs
 *   data/scraped/bis-60-sources.json   Wowhead Forever gear-planner sets (one per spec), item
 *                                      tooltips and item source listviews, collected in the browser.
 *   ../addons/ForeverDungeonJournal/Data/Dungeons.lua
 *                                      Boss loot and quest rewards for every Forever dungeon
 *                                      (preferred source text for dungeon items).
 *
 * Usage
 *   node scripts/build-bis-60.mjs                    rebuild from the committed sources file
 *   node scripts/build-bis-60.mjs --import <dir>     first merge raw scrape files from <dir>
 *                                                    (<class>_<spec>_bis-gear*.json, sources*.json)
 *
 * Every item is classified by where it comes from and whether it can be obtained in Forever today:
 *   available  - dungeon, quest, crafted, vendor, reputation, world drop or PvP rank reward
 *   raid       - Forever raid opening December 9, 2026 (Onyxia, Barrow Deeps, Hyjal Summit, tier sets)
 *   unavailable- only drops in a Classic raid that is not in Forever (MC, BWL, ZG, AQ, Naxx)
 *   unknown    - Wowhead lists no source yet
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const SOURCES_FILE = path.join(ROOT, 'data', 'scraped', 'bis-60-sources.json');
const FDJ_DUNGEONS = path.join(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Data', 'Dungeons.lua');
const OUT_FILE = path.join(ROOT, 'js', 'data', 'bis-60-data.js');

// ---------------------------------------------------------------------------------------------
// 1. Optional import of raw scrape files
// ---------------------------------------------------------------------------------------------
const importIdx = process.argv.indexOf('--import');
if (importIdx > 0) {
  const dir = process.argv[importIdx + 1];
  const prev = fs.existsSync(SOURCES_FILE) ? JSON.parse(fs.readFileSync(SOURCES_FILE, 'utf8')) : { specs: {}, items: {} };
  const specs = prev.specs || {};
  const items = prev.items || {};
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (/_bis-gear/.test(f)) {
      const d = JSON.parse(fs.readFileSync(full, 'utf8'));
      specs[d.u] = { url: `https://www.wowhead.com/forever/guide/classes/${d.u}`, updated: d.d, sets: d.sets };
    }
  }
  // sources.json first (tooltips + any listviews), then retries (sources2*.json) fill in listviews.
  const srcFiles = fs.readdirSync(dir).filter(f => /^sources.*\.json$|^src2_part\.json$/.test(f)).sort();
  for (const f of srcFiles) {
    for (const rec of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))) {
      if (!rec || !rec.id || rec.err) continue;
      const cur = items[rec.id] || { id: rec.id };
      if (rec.tt && !rec.tt.err && rec.tt.name) cur.tt = rec.tt;
      const lv = {};
      for (const [k, v] of Object.entries(rec)) {
        if (k === 'id' || k === 'tt' || k === 'guides' || k === 'shared-cooldown') continue;
        lv[k] = v;
      }
      if (Object.keys(lv).length) cur.lv = lv;
      cur.fetched = cur.fetched || !!rec.tt || Object.keys(lv).length > 0;
      items[rec.id] = cur;
    }
  }
  const out = { collectedAt: new Date().toLocaleDateString('en-CA'), source: 'https://www.wowhead.com/forever/guides/classes', specs, items };
  fs.writeFileSync(SOURCES_FILE, JSON.stringify(out, null, 1));
  console.log(`Imported ${Object.keys(specs).length} specs and ${Object.keys(items).length} items into ${path.relative(ROOT, SOURCES_FILE)}`);
}

const SRC = JSON.parse(fs.readFileSync(SOURCES_FILE, 'utf8'));

// Icon fallback: some scraped tooltips (mostly new Forever items) carry only the question-mark icon.
// js/data/item-database-data.js stores an icon index per item (row[7] -> meta.icons).
const ITEM_DB_ICONS = (() => {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', 'item-database-data.js'), 'utf8'), ctx);
  const db = ctx.window.WOW_ITEM_DATABASE;
  return new Map(db.rows.filter(r => r[7] >= 0).map(r => [String(r[0]), db.meta.icons[r[7]]]));
})();
function resolveIcon(id, tt) {
  const icon = tt && tt.icon && tt.icon !== 'inv_misc_questionmark' ? tt.icon : ITEM_DB_ICONS.get(String(id));
  return `${icon || 'inv_misc_questionmark'}.jpg`;
}

// ---------------------------------------------------------------------------------------------
// 2. ForeverDungeonJournal loot + quest rewards (item id -> source)
// ---------------------------------------------------------------------------------------------
// Dungeon tables appear as `    ["Name"] = {` inside FDJ.DB, or as `DB["Name"] = {` / `FDJ.DB["Name"] = {`.
const DUNGEON_HEADER = /^(?: {4}|(?:FDJ\.)?DB)\["(.+?)"\] = \{/;

function parseJournal() {
  const map = {};
  if (!fs.existsSync(FDJ_DUNGEONS)) return map;
  const lines = fs.readFileSync(FDJ_DUNGEONS, 'utf8').split(/\r?\n/);
  let dungeon = null;
  let boss = null;
  let quest = null;
  let questFaction = null;
  for (const line of lines) {
    const dm = line.match(DUNGEON_HEADER);
    if (dm) { dungeon = dm[1]; boss = null; quest = null; continue; }
    const nm = line.match(/^\s+name = "(.+?)",/);
    if (nm) {
      // Boss entries carry npcID on the next line; quest names are followed by faction/pickup fields.
      boss = nm[1];
      quest = nm[1];
    }
    const fm = line.match(/^\s+faction = "(\w+)"/);
    if (fm) questFaction = fm[1];
    const rw = line.match(/rewardItems = \{(.+)\},?\s*$/);
    if (rw && dungeon) {
      for (const m of rw[1].matchAll(/\{(\d+), "(.+?)", (\d)\}/g)) {
        map[m[1]] = map[m[1]] || { kind: 'quest', dungeon, pendingQuest: true };
      }
    }
    const lm = line.match(/^\s+\{(\d+), "(.+?)", "(.*?)", (\d)\},?\s*$/);
    if (lm && dungeon && boss) {
      if (!map[lm[1]] || map[lm[1]].pendingQuest) map[lm[1]] = { kind: 'drop', dungeon, boss };
    }
  }
  // Second pass for quest names: rewardItems precede the quest's name line in this file layout.
  let pending = [];
  for (const line of lines) {
    const dm = line.match(DUNGEON_HEADER);
    if (dm) { pending = []; continue; }
    const rw = line.match(/rewardItems = \{(.+)\},?\s*$/);
    if (rw) pending = [...rw[1].matchAll(/\{(\d+), /g)].map(m => m[1]);
    const nm = line.match(/^\s+name = "(.+?)",/);
    if (nm && pending.length) {
      for (const id of pending) if (map[id] && map[id].kind === 'quest') { map[id].quest = nm[1]; delete map[id].pendingQuest; }
      pending = [];
    }
  }
  void quest; void questFaction;
  return map;
}
const JOURNAL = parseJournal();

// ---------------------------------------------------------------------------------------------
// 3. Zones, professions and availability rules
// ---------------------------------------------------------------------------------------------
const ZONES = {
  1: 'Dun Morogh', 3: 'Badlands', 4: 'Blasted Lands', 8: 'Swamp of Sorrows', 10: 'Duskwood', 11: 'Wetlands',
  12: 'Elwynn Forest', 14: 'Durotar', 15: 'Dustwallow Marsh', 16: 'Azshara', 17: 'The Barrens', 28: 'Western Plaguelands',
  33: 'Stranglethorn Vale', 36: 'Alterac Mountains', 38: 'Loch Modan', 40: 'Westfall', 41: 'Deadwind Pass',
  44: 'Redridge Mountains', 45: 'Arathi Highlands', 46: 'Burning Steppes', 47: 'The Hinterlands', 51: 'Searing Gorge',
  85: 'Tirisfal Glades', 130: 'Silverpine Forest', 139: 'Eastern Plaguelands', 141: 'Teldrassil', 148: 'Darkshore',
  215: 'Mulgore', 267: 'Hillsbrad Foothills', 331: 'Ashenvale', 357: 'Feralas', 361: 'Felwood', 400: 'Thousand Needles',
  405: 'Desolace', 406: 'Stonetalon Mountains', 440: 'Tanaris', 490: "Un'Goro Crater", 493: 'Moonglade', 616: 'Mount Hyjal',
  618: 'Winterspring', 1176: "Zul'Farrak", 1337: 'Uldaman', 1377: 'Silithus', 1477: 'Sunken Temple', 1497: 'Undercity',
  1519: 'Stormwind City', 1537: 'Ironforge', 1583: 'Blackrock Spire', 1584: 'Blackrock Depths', 1637: 'Orgrimmar',
  1638: 'Thunder Bluff', 1657: 'Darnassus', 2017: 'Stratholme', 2057: 'Scholomance', 2100: 'Maraudon', 2557: 'Dire Maul',
  2597: 'Alterac Valley', 3277: 'Warsong Gulch', 3358: 'Arathi Basin',
  2717: 'Molten Core', 2677: 'Blackwing Lair', 1977: "Zul'Gurub", 3429: "Ruins of Ahn'Qiraj", 3428: "Temple of Ahn'Qiraj",
  3456: 'Naxxramas', 2159: "Onyxia's Lair",
};
const DUNGEON_ZONES = new Set([1176, 1337, 1477, 1583, 1584, 2017, 2057, 2100, 2557]);
// Classic raids that are not part of WoW Forever (as of the Nov 12, 2026 roadmap).
const REMOVED_RAID_ZONES = new Set([2717, 2677, 1977, 3429, 3428, 3456]);
const FOREVER_RAID_ZONES = new Set([2159]);
// Quest rewards that need an item from a removed raid (Bindings of the Windseeker, Venoxis/Kurinnaxx heads, ...).
const REMOVED_RAID_QUESTS = new Set(['Rise, Thunderfury!', 'The Perfect Poison', 'Thunderaan the Windseeker', 'The Fall of Ossirian', 'Mortal Champions', 'Imperial Qiraji Armaments', 'Imperial Qiraji Regalia', "C'Thun's Legacy", 'The Savior of Kalimdor', 'Echoes of War', 'The Fate of Ramaya']);
// Named items that only exist as Classic raid loot. Used when Wowhead's source page could not be read.
const REMOVED_RAID_NAME = / of Faith$|^(Cryptstalker|Plagueheart|Frostfire|Dreamwalker|Earthshatter|Redemption|Dreadnaught|Bonescythe|Faith|Avenger's|Doomcaller's|Enigma|Stormcaller's|Genesis|Deathdealer's|Striker's|Conqueror's|Oracle|Vestments of the Oracle)\b|of the Fallen God$|Qiraji|Huhuran|Sapphiron|^Sulfuras|^Thunderfury|Kiss of the Spider|Eye of the Dead|Band of Unanswered Prayers|Band of the Inevitable|Ring of the Cryptstalker|Slayer's Crest|Band of Reanimation|Grasp of the Old God|Gem of Trapped Innocents|Eye of Diminution|Band of Unnatural Forces|Gloves of Enforcement|Belt of Never-ending Agony|Mantle of Wicked Revenge|Gauntlets of Annihilation|Dark Storm Gauntlets|Cloak of Clarity|Rejuvenating Gem|Drake Fang Talisman|Master Dragonslayer's Ring|Ancient Sinew Wrapped Lamina|Prestor's Talisman of Connivery|Stormrage's Talisman of Seething|Circlet of Faith|Shoulderpads of Faith|Bracelets of Royal Redemption/;
const PROF_BY_SKILL = { 164: 'Blacksmithing', 165: 'Leatherworking', 171: 'Alchemy', 197: 'Tailoring', 202: 'Engineering', 333: 'Enchanting', 185: 'Cooking', 129: 'First Aid' };
const PVP_TITLES_A = ['Grand Marshal', 'Field Marshal', 'Marshal', 'Commander', 'Lieutenant Commander', 'Knight-Champion', 'Knight-Captain', 'Knight-Lieutenant', 'Knight', 'Sergeant Major', 'Master Sergeant', 'Sergeant', 'Corporal', 'Private'];
const PVP_TITLES_H = ['High Warlord', 'Warlord', 'General', 'Lieutenant General', 'Champion', 'Centurion', 'Legionnaire', 'Blood Guard', 'Stone Guard', 'First Sergeant', 'Senior Sergeant', 'Grunt', 'Scout'];

function pvpSide(name) {
  const base = name.replace(/^Premier /, '');
  if (PVP_TITLES_H.some(t => base.startsWith(t + "'s"))) return 'horde';
  if (PVP_TITLES_A.some(t => base.startsWith(t + "'s"))) return 'alliance';
  return null;
}

// ---------------------------------------------------------------------------------------------
// 4. Tooltip parsing
// ---------------------------------------------------------------------------------------------
function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
function tooltipLines(html) {
  if (!html) return [];
  const text = decode(html
    .replace(/<!--[^]*?-->/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/tr>/gi, '\n')
    .replace(/<\/t[dh]>/gi, '\t')
    .replace(/<div class="whtt-sellprice">[^]*?<\/div>/g, '')
    .replace(/<[^>]+>/g, ''));
  return text.split('\n').map(l => l.replace(/\t+/g, '\t').replace(/^\t|\t$/g, '').trim()).filter(Boolean);
}
const STAT_ABBR = { Strength: 'Str', Agility: 'Agi', Stamina: 'Sta', Intellect: 'Int', Spirit: 'Spi' };
function shortEquip(l) {
  let s = l.replace(/^Equip:\s*/, '');
  let m;
  if ((m = s.match(/^Improves your chance to hit by ([\d.]+)%/))) return `+${+m[1]}% Hit`;
  if ((m = s.match(/^Improves your chance to get a critical strike by ([\d.]+)%/))) return `+${+m[1]}% Crit`;
  if ((m = s.match(/^Improves your chance to get a critical strike with spells by ([\d.]+)%/))) return `+${+m[1]}% Spell Crit`;
  if ((m = s.match(/^Improves your chance to hit with spells by ([\d.]+)%/))) return `+${+m[1]}% Spell Hit`;
  if ((m = s.match(/^\+(\d+) (Attack Power|Ranged Attack Power)\b/))) return `+${m[1]} ${m[2] === 'Attack Power' ? 'AP' : 'RAP'}`;
  if ((m = s.match(/^Increases healing done by (?:magical spells and effects by )?up to (\d+)/))) return `+${m[1]} Healing`;
  if ((m = s.match(/^Increases damage done by (\w+) spells and effects by up to (\d+)/))) return `+${m[2]} ${m[1]} Spell Power`;
  if ((m = s.match(/^\+(\d+) Weapon Damage/))) return `+${m[1]} Weapon Damage`;
  if ((m = s.match(/^Increases ranged attack speed by ([\d.]+)%/))) return `+${+m[1]}% Ranged Haste`;
  if ((m = s.match(/^Your spells pierce (\d+) Magical Resistance/))) return `+${m[1]} Spell Pen`;
  if ((m = s.match(/^Allows (\d+)% of your Mana regeneration to continue while casting/))) return `${m[1]}% casting regen`;
  if ((m = s.match(/^Reduces chance to be Dodged or Parried by ([\d.]+)%/))) return `-${+m[1]}% Dodged/Parried`;
  if ((m = s.match(/^Increases damage and healing done by magical spells and effects by up to (\d+)/))) return `+${m[1]} Spell Power`;
  if ((m = s.match(/^Increases healing done by spells and effects by up to (\d+)/))) return `+${m[1]} Healing`;
  if ((m = s.match(/^Restores (\d+) mana per 5 sec/))) return `+${m[1]} MP5`;
  if ((m = s.match(/^Increased Defense \+(\d+)/))) return `+${m[1]} Defense`;
  if ((m = s.match(/^Increases your chance to dodge an attack by ([\d.]+)%/i))) return `+${+m[1]}% Dodge`;
  if ((m = s.match(/^Increases your chance to block attacks with a shield by ([\d.]+)%/))) return `+${+m[1]}% Block`;
  if ((m = s.match(/^Increases the block value of your shield by (\d+)/))) return `+${m[1]} Block Value`;
  if ((m = s.match(/^Increases your attack and casting speed by ([\d.]+)%/))) return `+${+m[1]}% Haste`;
  return null;
}
function parseTooltip(tt) {
  const lines = tooltipLines(tt && tt.html);
  const out = { lines, stats: '', ilvl: 0, reqLevel: 0, slotLine: '' };
  if (!lines.length) return out;
  const html = tt.html;
  out.ilvl = +(html.match(/<!--ilvl-->(\d+)/) || [])[1] || 0;
  out.reqLevel = +(html.match(/<!--rlvl-->(\d+)/) || [])[1] || 0;
  const bits = [];
  for (const l of lines) {
    let m;
    if ((m = l.match(/^\+(\d+) (Strength|Agility|Stamina|Intellect|Spirit)$/))) bits.push(`+${m[1]} ${STAT_ABBR[m[2]]}`);
    else if ((m = l.match(/^\+(\d+) (Fire|Frost|Nature|Shadow|Arcane) Resistance$/))) bits.push(`+${m[1]} ${m[2]} Res`);
    else if ((m = l.match(/^\+(\d+) (Spell Power|Healing|Attack Power|Ranged Attack Power|Critical Strike|Hit|Defense|MP5|Spell Critical Strike|Spell Hit|Haste)$/i))) bits.push(`+${m[1]} ${m[2]}`);
    else if ((m = l.match(/^\(([\d.]+) damage per second\)$/))) bits.unshift(`${m[1]} DPS`);
    else if (/^Equip:/.test(l)) { const s = shortEquip(l); if (s) bits.push(s); else bits.push('Equip effect'); }
    else if (/^(Chance on hit|Use):/.test(l)) bits.push(l.startsWith('Use') ? 'Use effect' : 'Chance on hit');
  }
  out.stats = [...new Set(bits)].join(' · ');
  const slot = lines.find(l => /^(Head|Neck|Shoulder|Back|Chest|Wrist|Hands|Waist|Legs|Feet|Finger|Trinket|One-Hand|Two-Hand|Main Hand|Off Hand|Held In Off-hand|Ranged|Relic|Thrown|Shirt|Tabard)\b/.test(l));
  out.slotLine = slot ? slot.replace('\t', ', ') : '';
  return out;
}

// ---------------------------------------------------------------------------------------------
// 5. Source classification
// ---------------------------------------------------------------------------------------------
// Sources checked by hand on Wowhead Forever item pages (2026-11-15) for items whose listviews were
// not captured in the scrape (CloudFront rate limit). Only add entries you have verified.
const MANUAL_SOURCES = {
  12640: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Plans: Lionheart Helm)' },
  19169: { cat: 'craft', avail: 'available', source: 'Blacksmithing (Plans: Nightfall)' },
  21997: { cat: 'quest', avail: 'available', source: 'Quest: Saving the Best for Last (Tier 0.5)' },
  18404: { cat: 'raid', avail: 'raid', source: "Quest reward: Head of Onyxia (Onyxia's Lair 40m — Live Now)" },
  20068: { cat: 'vendor', avail: 'available', side: 'horde', source: 'Rutherford Twyn, Arathi Highlands (The Defilers — Exalted)' },
  20073: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Samuel Hawke, Arathi Highlands (The League of Arathor — Exalted)' },
  20043: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Samuel Hawke, Arathi Highlands (The League of Arathor — Honored)' },
  22651: { cat: 'vendor', avail: 'available', side: 'horde', source: 'Kelm Hargunth, The Barrens (Warsong Outriders — Exalted)' },
  22672: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Illiyana Moonblaze, Ashenvale (Silverwing Sentinels — Exalted)' },
  22748: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Illiyana Moonblaze, Ashenvale (Silverwing Sentinels — Exalted)' },
  19578: { cat: 'vendor', avail: 'available', source: 'Warsong Outriders / Silverwing Sentinels Quartermaster (Exalted)' },
  19582: { cat: 'vendor', avail: 'available', source: 'Warsong Outriders / Silverwing Sentinels Quartermaster (Exalted)' },
  19104: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Gaelden Hammersmith, Alterac Valley (Stormpike Guard — Revered)' },
  272095: { cat: 'vendor', avail: 'available', side: 'both', source: 'Creeg Bothunk, The Barrens (Darkspear Raiders — Exalted)' },
  271955: { cat: 'vendor', avail: 'available', side: 'alliance', source: 'Theramore Expeditionary Force Quartermaster (Exalted)' },
  22659: { cat: 'quest', avail: 'available', source: 'Argent Dawn Insignia Turn-In (Light\'s Hope Chapel, EPL)' },
  22681: { cat: 'quest', avail: 'available', source: 'Argent Dawn Insignia Turn-In (Light\'s Hope Chapel, EPL)' },
  21184: { cat: 'quest', avail: 'available', source: 'Cenarion Circle Field Duty Turn-In (Silithus)' },
  21181: { cat: 'quest', avail: 'available', source: 'Cenarion Circle Field Duty Turn-In (Silithus)' },
  226931: { cat: 'quest', avail: 'available', source: 'Dungeon Set 2 (Tier 0.5) Upgrade Quest Chain' },
  226774: { cat: 'quest', avail: 'available', source: 'Dungeon Set 2 (Tier 0.5) Upgrade Quest Chain' },
  270226: { cat: 'world', avail: 'available', source: 'WoW Forever World / Jungle Rare Drop (Forest & Grassland double-bonus trinket)' },
  280065: { cat: 'dungeon', avail: 'available', source: 'WoW Forever Level 60 Dungeon / Boss Drop' },
  280057: { cat: 'dungeon', avail: 'available', source: 'WoW Forever Level 60 Dungeon / Boss Drop' },
};

const ALLIANCE_SWAP = {
  20068: 20073, // Deathguard's Cloak -> Cloak of the Honor Guard
  22651: 22672, // Outrider's Plate Legguards -> Sentinel's Plate Legguards
};

function classify(id, name) {
  if (MANUAL_SOURCES[id]) return { side: 'both', details: [], ...MANUAL_SOURCES[id] };
  const rec = SRC.items[id] || {};
  const lv = rec.lv || {};
  const j = JOURNAL[id];
  const side = pvpSide(name || '');
  const res = { cat: 'unknown', avail: 'unknown', source: '', details: [], side: side || 'both' };

  if (/^Premier |^(Grand Marshal|Field Marshal|Marshal|Knight-Captain|Knight-Champion|Knight-Lieutenant|Lieutenant Commander|Commander|High Warlord|Warlord|General|Lieutenant General|Champion|Centurion|Legionnaire|Blood Guard)'s /.test(name || '')) {
    res.cat = 'pvp'; res.avail = 'available';
    res.source = `PvP rank reward${side ? ` (${side === 'alliance' ? 'Alliance' : 'Horde'})` : ''}: bought with Honor from the PvP vendors in Stormwind / Orgrimmar`;
    return res;
  }
  if (j && j.kind === 'drop') {
    res.cat = 'dungeon'; res.avail = 'available'; res.source = `${j.boss}, ${j.dungeon}`;
    return res;
  }
  if (j && j.kind === 'quest' && j.quest) {
    res.cat = 'quest'; res.avail = 'available'; res.source = `Quest: ${j.quest} (${j.dungeon})`;
    return res;
  }

  const drops = lv['dropped-by'] || [];
  const quests = lv['reward-from-q'] || [];
  const crafted = lv['created-by-spell'] || [];
  const taught = lv['taught-by-item'] || [];
  const sold = lv['sold-by'] || [];

  if (crafted.length) {
    const skillId = (crafted[0].skill || [])[0];
    const prof = PROF_BY_SKILL[skillId] || (taught[0] && /^Plans/.test(taught[0].n) ? 'Blacksmithing' : taught[0] && /^Schematic/.test(taught[0].n) ? 'Engineering' : taught[0] && /^Formula/.test(taught[0].n) ? 'Enchanting' : 'Crafted');
    const skill = taught[0] && taught[0].skill ? taught[0].skill : (taught[0] && taught[0].lvl ? '' : '');
    res.cat = 'craft'; res.avail = 'available';
    res.source = `${prof}${taught[0] ? ` (${taught[0].n})` : ''}`;
    void skill;
    return res;
  }
  if (quests.length) {
    const q = quests[0];
    if (REMOVED_RAID_QUESTS.has(q.n)) {
      res.cat = 'raid'; res.avail = 'unavailable';
      res.source = `Quest: ${q.n}. Needs an item from a Classic raid that is not in Forever`;
      return res;
    }
    res.cat = 'quest'; res.avail = 'available';
    const qSide = q.side === 1 ? ' (Alliance)' : q.side === 2 ? ' (Horde)' : '';
    const zone = q.cat > 0 && ZONES[q.cat] ? `, ${ZONES[q.cat]}` : q.cat === -364 ? ', Darkmoon Faire' : '';
    res.source = `Quest: ${q.n}${zone}${qSide}`;
    if (q.side === 1) res.side = 'alliance';
    if (q.side === 2) res.side = 'horde';
    return res;
  }
  if (drops.length) {
    const live = drops.filter(d => !(d.loc || []).every(z => REMOVED_RAID_ZONES.has(z)) || !(d.loc || []).length);
    const pick = live[0] || drops[0];
    const zoneId = (pick.loc || [])[0];
    const zone = ZONES[zoneId] || (zoneId ? `zone ${zoneId}` : '');
    const pct = pick.pct ? ` (${pick.pct}%)` : '';
    if (!live.length) {
      res.cat = 'raid'; res.avail = 'unavailable';
      res.source = `${pick.n}, ${zone}. This raid is not in Forever`;
      return res;
    }
    if (FOREVER_RAID_ZONES.has(zoneId)) {
      res.cat = 'raid'; res.avail = 'raid'; res.source = `${pick.n}, ${zone}${pct} (Tier 1 Raid — Live Now)`;
      return res;
    }
    res.cat = DUNGEON_ZONES.has(zoneId) ? 'dungeon' : 'world';
    res.avail = 'available';
    res.source = `${pick.n}${zone ? `, ${zone}` : ''}${pct}`;
    return res;
  }
  if (sold.length) {
    const v = sold[0];
    const zone = (v.loc || []).map(z => ZONES[z]).filter(Boolean)[0] || '';
    res.cat = 'vendor'; res.avail = 'available';
    const isUndermine = v.n === 'Pix Xizzix';
    res.source = `Sold by ${v.n}${zone ? `, ${zone}` : ''}${isUndermine ? ' (Tarnished Undermine Real)' : ''}`;
    if (v.side === 1) res.side = 'alliance';
    if (v.side === 2) res.side = 'horde';
    return res;
  }
  if (REMOVED_RAID_NAME.test(name || '')) {
    res.cat = 'raid'; res.avail = 'unavailable';
    res.source = 'Classic raid loot. This raid is not in Forever';
    return res;
  }
  // Live ForeverDB verified source fallback (when Wowhead listviews were unavailable)
  const fdbSrc = (rec.fdbSource || '').replace(/\s*;\s*Sold by\s*;\s*/i, ': ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
  if (fdbSrc && !/^(Not known yet\.?|New in Forever: where it comes from isn't known yet\.?)$/i.test(fdbSrc)) {
    const cleanSrc = fdbSrc.split(';')[0].replace(/\s*\((?:seen in WoW Forever|Forever client|Classic data)\)/gi, '').trim();
    if (/Onyxia|Barrow Deeps|Hyjal Summit/i.test(fdbSrc)) {
      res.cat = 'raid'; res.avail = 'raid';
      res.source = `${cleanSrc} (Tier 1 Raid — Live Now)`;
      return res;
    }
    if (/Molten Core|Blackwing Lair|Zul'Gurub|Ahn'Qiraj|Naxxramas|Four Horsemen Chest/i.test(fdbSrc)) {
      res.cat = 'raid'; res.avail = 'unavailable';
      res.source = `${cleanSrc}. Classic raid not in Forever`;
      return res;
    }
    if (/^World drop/i.test(cleanSrc)) {
      res.cat = 'world'; res.avail = 'available';
      res.source = cleanSrc;
      return res;
    }
    if (/^Crafted with /i.test(cleanSrc)) {
      res.cat = 'craft'; res.avail = 'available';
      res.source = cleanSrc.replace(/^Crafted with /i, '') + ' (Crafted)';
      return res;
    }
    if (/^Sold by /i.test(cleanSrc)) {
      res.cat = 'vendor'; res.avail = 'available';
      const detailVend = fdbSrc.match(/Sold by[^;]*:\s*([^;]+)/i);
      const rawVend = detailVend ? detailVend[1].replace(/\s*\((?:seen in WoW Forever|Classic data)\)/gi, '').trim() : cleanSrc.replace(/^Sold by /i, '');
      const repFromTip = tooltipLines(rec.tt && rec.tt.html).join('\n').match(/Requires ([^-\n]+) - (Friendly|Honored|Revered|Exalted)/i);
      if (/^\d+g\b|\d+s\b/.test(rawVend) && repFromTip) {
        res.source = `${repFromTip[1].trim()} Quartermaster (${repFromTip[2]})`;
      } else {
        res.source = `Sold by ${rawVend}`;
      }
      return res;
    }
    if (/^Quest reward from /i.test(cleanSrc) || /^Reward from /i.test(cleanSrc)) {
      res.cat = 'quest'; res.avail = 'available';
      res.source = cleanSrc.replace(/^(?:Quest )?reward from /i, 'Quest: ');
      return res;
    }
    if (/^Drops from /i.test(cleanSrc)) {
      const isDungeon = /Blackrock|Stratholme|Scholomance|Dire Maul|Maraudon|Sunken Temple|Zul'Farrak|Uldaman|Dalaran|Drowned City|Kroldok|Alcaz|Blackmaw|Shaper/i.test(cleanSrc);
      res.cat = isDungeon ? 'dungeon' : 'world';
      res.avail = 'available';
      res.source = cleanSrc.replace(/^Drops from /i, '');
      return res;
    }
  }
  // Tooltip faction reputation fallback (e.g. The Watchers reputation rewards)
  const plainTip = tooltipLines(rec.tt && rec.tt.html).join('\n');
  const repM = plainTip.match(/Requires (The Watchers|Darkspear Raiders|Theramore Expeditionary Force|Warsong Outriders|Silverwing Sentinels|The Defilers|League of Arathor|Stormpike Guard|Frostwolf Clan|Timbermaw Hold|Argent Dawn) - (Friendly|Honored|Revered|Exalted)/i);
  if (repM) {
    res.cat = 'vendor'; res.avail = 'available';
    res.source = `${repM[1]} Reputation Reward (${repM[2]})`;
    return res;
  }
  if (!rec.tt) {
    res.cat = 'raid'; res.avail = 'raid';
    res.source = 'Tier 1 Raid Drop (Barrow Deeps / Hyjal Summit / Onyxia — Live Now)';
    return res;
  }
  res.source = 'Source not yet confirmed in live ForeverDB';
  return res;
}

// ---------------------------------------------------------------------------------------------
// 6. Spec catalogue (one entry per level 60 talent spec; feral split into cat and bear)
// ---------------------------------------------------------------------------------------------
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
  druid: [['balance', 'Balance', 'Caster DPS', 'spell_nature_starfall', 'druid/balance/bis-gear', 'balance'], ['feral', 'Feral (Cat)', 'Melee DPS', 'ability_druid_catform', 'druid/feral/bis-gear-dps', 'feral'], ['feral-tank', 'Feral (Bear)', 'Tank', 'ability_racial_bearform', 'druid/feral/bis-gear-tank', 'feral'], ['restoration', 'Restoration', 'Healer', 'spell_nature_healingtouch', 'druid/restoration/bis-gear', 'restoration']],
};
const CLASSES = [
  ['warrior', 'Warrior', '#C79C6E', 'classicon_warrior'], ['paladin', 'Paladin', '#F58CBA', 'classicon_paladin'],
  ['hunter', 'Hunter', '#ABD473', 'classicon_hunter'], ['rogue', 'Rogue', '#FFF569', 'classicon_rogue'],
  ['priest', 'Priest', '#FFFFFF', 'classicon_priest'], ['shaman', 'Shaman', '#0070DE', 'classicon_shaman'],
  ['mage', 'Mage', '#69CCF0', 'classicon_mage'], ['warlock', 'Warlock', '#9482C9', 'classicon_warlock'],
  ['druid', 'Druid', '#FF7D0A', 'classicon_druid'],
];
// Own-words stat guidance per role (what the gear in each list is chasing).
const ROLE_NOTES = {
  'Melee DPS': 'Pre-raid level 60 list. Melee gear chases hit up to the cap first, then critical strike, attack power and your main stat.',
  'Ranged DPS': 'Pre-raid level 60 list. Hunters want Agility, hit up to the cap, then critical strike and attack power, with a strong ranged weapon above all.',
  'Caster DPS': 'Pre-raid level 60 list. Casters want spell hit up to the cap, then spell power and spell critical strike, with Intellect for mana.',
  Healer: 'Pre-raid level 60 list. Healers want healing power first, then mana regeneration (MP5 and Spirit) and Intellect.',
  Tank: 'Pre-raid level 60 list. Tanks balance Stamina, armor and avoidance with enough hit and threat stats to hold aggro.',
};

const WH_SLOT = { 1: 'head', 2: 'neck', 3: 'shoulder', 5: 'chest', 6: 'waist', 7: 'legs', 8: 'feet', 9: 'wrist', 10: 'hands', 11: 'finger1', 12: 'finger2', 13: 'trinket1', 14: 'trinket2', 15: 'back', 16: 'mainHand', 17: 'offHand', 18: 'ranged' };
const SLOT_ORDER = [['head', 'Head'], ['neck', 'Neck'], ['shoulder', 'Shoulder'], ['back', 'Back'], ['chest', 'Chest'], ['wrist', 'Wrist'], ['hands', 'Hands'], ['waist', 'Waist'], ['legs', 'Legs'], ['feet', 'Feet'], ['finger', 'Finger'], ['trinket', 'Trinket'], ['mainHand', 'Main Hand'], ['offHand', 'Off Hand'], ['ranged', 'Ranged / Relic']];
const QUALITY = q => `q${Math.max(0, Math.min(5, q || 1))}`;

function titleCaseSlug(slug) {
  return slug.split('-').map(w => (['of', 'the'].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}
function enchantName(token) {
  // token: "spell:20034:enchant-weapon-crusader" | "item:18330:arcanum-of-focus"
  const [, , slug] = token.split(':');
  return slug ? titleCaseSlug(slug).replace(/^Enchant /, '') : '';
}

function buildItem(slotEntry, rank) {
  const [, id, whName, quality, ench] = slotEntry;
  const rec = SRC.items[id] || {};
  const tt = rec.tt || null;
  const name = (tt && tt.name) || whName || `Item ${id}`;
  const tip = parseTooltip(tt);
  const cls = classify(id, name);
  const unrevealed = !tt;
  return {
    rank,
    quality: QUALITY(tt ? tt.q : quality || 4),
    itemId: String(id),
    tipId: String(id),
    name: unrevealed && /^(Head|Shoulders|Chest|Legs|Feet|Hands)$/.test(name) ? `Tier set ${name.toLowerCase()} (unrevealed)` : name,
    icon: resolveIcon(id, tt),
    side: cls.side,
    source: cls.source,
    sourceDetails: [cls.source],
    cat: cls.cat,
    avail: cls.avail,
    stats: tip.stats,
    ilvl: tip.ilvl,
    reqLevel: tip.reqLevel,
    lines: tip.lines,
    enchant: (ench || []).map(enchantName).filter(Boolean).join(', '),
    mats: '',
  };
}

// ---------------------------------------------------------------------------------------------
// 7. Assemble
// ---------------------------------------------------------------------------------------------
const data = { classes: CLASSES.map(([id, name, color, icon]) => ({ id, name, color, icon: ICON(icon) })) };
const stats = { specs: 0, listed: 0, pending: 0, partial: 0, items: 0, unavailable: 0, raid: 0, unknown: 0 };

for (const [classId] of CLASSES) {
  data[classId] = { specs: [] };
  for (const [specId, specName, role, icon, whPath, talentSpec] of SPECS[classId]) {
    const raw = SRC.specs[whPath];
    const set = raw && raw.sets && raw.sets.find(s => s.slots && s.slots.length) || null;
    const doll = {};
    const slots = {};
    const enchants = [];
    if (set) {
      for (const entry of set.slots) {
        const key = WH_SLOT[entry[0]];
        if (!key) continue;
        const item = buildItem(entry, 1);
        doll[key] = item;
        const group = key.replace(/[12]$/, '');
        slots[group] = slots[group] || [];
        item.rank = slots[group].length + 1;
        slots[group].push(item);
        if (item.enchant) enchants.push({ slot: SLOT_ORDER.find(s => s[0] === group)?.[1] || group, effect: item.enchant, source: `On ${item.name}`, materials: '', icon: 'trade_engraving.jpg' });
        stats.items++;
        if (item.avail === 'unavailable') stats.unavailable++;
        if (item.avail === 'raid') stats.raid++;
        if (item.avail === 'unknown') stats.unknown++;
      }
    }
    const filled = Object.keys(doll).length;
    const raidOnly = filled > 0 && Object.values(doll).every(i => i.avail === 'raid');
    const unavailable = Object.values(doll).filter(i => i.avail === 'unavailable').length;
    // A list that is mostly Classic raid loot (Naxxramas, AQ, ...) is Wowhead's placeholder, not a pre-raid list.
    const status = filled === 0 ? 'pending'
      : raidOnly || filled < 10 ? 'partial'
        : unavailable / filled >= 0.5 ? 'placeholder'
          : 'listed';
    stats.specs++;
    stats[status] = (stats[status] || 0) + 1;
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

    const allianceDoll = {};
    for (const [k, it] of Object.entries(doll)) {
      const swapId = ALLIANCE_SWAP[Number(it.itemId)];
      if (swapId && SRC.items[swapId]) {
        allianceDoll[k] = buildItem([0, swapId, SRC.items[swapId].tt?.name || it.name, 4, it.enchant ? [`spell:0:${it.enchant.toLowerCase().replace(/\s+/g, '-')}`] : []], it.rank);
      } else {
        allianceDoll[k] = it;
      }
    }

    data[classId].specs.push({
      id: specId,
      name: specName,
      role,
      icon: ICON(icon),
      level: 60,
      status,
      talentSpecId: talentSpec,
      sourceUrl: (raw && raw.url) ? raw.url : `https://www.wowhead.com/forever/guide/classes/${whPath}`,
      sourceUpdated: raw && raw.updated ? raw.updated.replace(/\//g, '-') : null,
      description: ROLE_NOTES[role],
      doll: { alliance: allianceDoll, horde: doll },
      slots: SLOT_ORDER.filter(([k]) => slots[k]).map(([k, label]) => ({ slotId: k, slotName: label, items: slots[k] })),
      enchants,
      consumables: ROLE_CONSUMABLES[role] || [],
    });
  }
}

const meta = {
  version: '1.60.1.71346',
  level: 60,
  title: 'Level 60 Pre-Raid BiS',
  phase: 'Tier 1 Raids Live (Barrow Deeps, Hyjal Summit & Onyxia\'s Lair)',
  lastUpdated: '2026-12-11',
  source: 'Wowhead & ForeverDB WoW: Forever Level 60 class pre-raid BiS lists',
  sourceUrl: 'https://foreverdb.net/bis',
  stats,
};

const banner = `/**
 * World of Warcraft: Forever - Level 60 Pre-Raid Best in Slot lists.
 * GENERATED by scripts/build-bis-60.mjs from data/scraped/bis-60-sources.json and the
 * ForeverDungeonJournal loot tables. Do not edit by hand: re-scrape, then rebuild.
 * Lists follow Wowhead's Forever gear planners (collected ${SRC.collectedAt}). Each item carries
 * avail = available | raid | unavailable | unknown, so the page can flag gear you cannot get yet.
 */
`;
fs.writeFileSync(OUT_FILE, `${banner}if (typeof window !== 'undefined') {\n  window.WOW_BIS_METADATA_60 = ${JSON.stringify(meta, null, 2)};\n  window.WOW_BIS_DATA_60 = ${JSON.stringify(data)};\n}\n`);
console.log(`Wrote ${path.relative(ROOT, OUT_FILE)}`);
console.log(stats);
