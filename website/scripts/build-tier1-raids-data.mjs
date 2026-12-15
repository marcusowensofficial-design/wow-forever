#!/usr/bin/env node
/**
 * World of Warcraft: Forever - Tier 1 Raids Dataset Builder
 * Parses ../addons/ForeverDungeonJournal/Data/Raids.lua + js/data/gear-sets-data.js
 * + js/data/item-database-data.js + data/scraped/raid-items-dec14.json (Dec 14, 2026 Overhaul)
 * to emit js/data/tier1-raids-data.js (window.WOW_TIER1_RAIDS_DATA).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAIDS_LUA = path.join(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Data', 'Raids.lua');
const OUT_FILE = path.join(ROOT, 'js', 'data', 'tier1-raids-data.js');

function loadWindowGlobal(relPath, globalName) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window[globalName];
}

// 1. Load Item DB icons/ilvl + optional local cache tooltips
const itemDb = loadWindowGlobal('js/data/item-database-data.js', 'WOW_ITEM_DATABASE');
const dbById = new Map();
if (itemDb && Array.isArray(itemDb.rows)) {
  const icons = itemDb.meta?.icons || [];
  for (const r of itemDb.rows) {
    dbById.set(Number(r[0]), {
      name: r[1],
      quality: r[2],
      ilvl: r[3] || 0,
      reqLevel: r[4] || 0,
      icon: r[7] >= 0 ? icons[r[7]] : null,
      stats: r[14] || ''
    });
  }
}

let itemCache = {};
const cachePath = path.join(ROOT, 'scratch', 'forever_items_cache.json');
if (fs.existsSync(cachePath)) {
  try { itemCache = JSON.parse(fs.readFileSync(cachePath, 'utf8')); } catch { itemCache = {}; }
}

let dec14Items = {};
const dec14Path = path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json');
if (fs.existsSync(dec14Path)) {
  try { dec14Items = JSON.parse(fs.readFileSync(dec14Path, 'utf8')).items || {}; } catch { dec14Items = {}; }
}

function slotFallbackIcon(slot) {
  const s = String(slot || '').toLowerCase();
  if (s.includes('head')) return 'inv_helmet_06';
  if (s.includes('shoulder')) return 'inv_shoulder_02';
  if (s.includes('chest')) return 'inv_chest_plate04';
  if (s.includes('waist')) return 'inv_belt_13';
  if (s.includes('legs')) return 'inv_pants_04';
  if (s.includes('feet')) return 'inv_boots_05';
  if (s.includes('wrist')) return 'inv_bracer_07';
  if (s.includes('hands')) return 'inv_gauntlets_04';
  if (s.includes('back')) return 'inv_misc_cape_18';
  if (s.includes('neck')) return 'inv_jewelry_necklace_09';
  if (s.includes('finger')) return 'inv_jewelry_ring_35';
  if (s.includes('trinket')) return 'inv_jewelry_talisman_07';
  if (s.includes('shield')) return 'inv_shield_06';
  if (s.includes('staff')) return 'inv_staff_30';
  if (s.includes('sword')) return 'inv_sword_39';
  if (s.includes('axe')) return 'inv_axe_12';
  if (s.includes('mace')) return 'inv_hammer_05';
  if (s.includes('dagger')) return 'inv_weapon_shortblade_25';
  if (s.includes('fist')) return 'inv_weapon_hand_01';
  if (s.includes('polearm')) return 'inv_spear_06';
  if (s.includes('bow')) return 'inv_weapon_bow_08';
  if (s.includes('wand')) return 'inv_wand_07';
  if (s.includes('relic') || s.includes('totem') || s.includes('libram')) return 'inv_relics_idolofhealth';
  if (s.includes('quest')) return 'inv_misc_gem_amethyst_02';
  if (s.includes('recipe') || s.includes('book')) return 'inv_scroll_03';
  if (s.includes('bag')) return 'inv_misc_bag_22';
  return 'inv_misc_orb_05';
}

// 2. Parse Raids.lua
const lua = fs.readFileSync(RAIDS_LUA, 'utf8');

function extractLuaTableBlock(src, anchor) {
  const idx = src.indexOf(anchor);
  if (idx < 0) return '';
  const start = src.indexOf('{', idx);
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return src.slice(start, i + 1);
    }
  }
  return '';
}

function parseLootMap(block) {
  const map = {};
  const bossRe = /\["([^"]+)"\]\s*=\s*\{([\s\S]*?)\n {4}\},/g;
  let m;
  while ((m = bossRe.exec(block)) !== null) {
    const boss = m[1];
    const items = [];
    const itemRe = /\{(\d+),\s*"([^"]+)",\s*"([^"]*)",\s*(\d)[^}]*\}/g;
    let im;
    while ((im = itemRe.exec(m[2])) !== null) {
      const id = Number(im[1]);
      const name = im[2];
      const slot = im[3];
      const quality = Number(im[4]);
      const db = dbById.get(id);
      const cached = itemCache[String(id)];
      const live14 = dec14Items[String(id)];
      const rawIcon = (live14?.icon && live14.icon !== 'inv_misc_questionmark')
        ? live14.icon
        : ((cached?.icon && cached.icon !== 'inv_misc_questionmark')
          ? cached.icon
          : (db?.icon && db.icon !== 'inv_misc_questionmark' ? db.icon : slotFallbackIcon(slot)));
      items.push({
        id,
        name: live14?.name || name,
        slot,
        quality,
        ilvl: live14?.ilvl || db?.ilvl || (quality === 4 ? 65 : 60),
        icon: rawIcon.replace(/\.jpg$/i, ''),
        stats: live14?.stats || cached?.stats || db?.stats || '',
        lines: live14?.lines || undefined,
        buffedDec14: !!live14?.buffedDec14,
        isToken: /^Corrupted (Helm|Pauldrons|Chestguard|Boots|Gloves|Leggings) of the (Harbinger|Sentinel|Warden)$/.test(name),
        isShard: /^Corrupted .+ Shard$/.test(name)
      });
    }
    map[boss] = items;
  }
  return map;
}

const lootMap = parseLootMap(extractLuaTableBlock(lua, 'local LOOT ='));
const trashMap = parseLootMap(extractLuaTableBlock(lua, 'local RAID_TRASH ='));

const npcMap = {};
const npcBlock = extractLuaTableBlock(lua, 'local RAID_NPCS =');
for (const nm of npcBlock.matchAll(/\["([^"]+)"\]\s*=\s*(\d+)/g)) {
  npcMap[nm[1]] = Number(nm[2]);
}

// Verified Dec 10-11, 2026 boss tuning, wing/unlock metadata & legendary notes
const BOSS_NOTES = {
  'Chillhowl': { wing: 'Open Wing (Shard 1/5)', locked: false, hotfixDec10: 'Health -20%, Blizzard -10%, fixed Stalagmite Upheaval double-hit. All raid melee damage -25%.', dropHighlight: 'Corrupted Chillhowl Shard (Brooch 1/5), Eskhandar\'s Pelt' },
  'Khalith the Dreadspinner': { wing: 'Open Wing (Shard 2/5)', locked: false, hotfixDec10: 'Khalith & Broodweaver Arrax health -10%; Ruinous Blight initial hit -10%.', dropHighlight: 'Corrupted Dreadspinner Shard (Brooch 2/5), Gallowsbough, The Hanging Thread' },
  'Amethrax': { wing: 'Open Wing (Shard 3/5)', locked: false, hotfixDec10: 'Geode Pulse damage -10%.', dropHighlight: 'Corrupted Amethrax Shard (Brooch 3/5), Strataspike, Crystalline Rampart' },
  'Ravus and Darlissa': { wing: 'Open Wing (Shard 4/5)', locked: false, hotfixDec10: 'Two-boss encounter; raid-wide -25% melee damage nerf applied Dec 10.', dropHighlight: 'Drops 4th Brooch of the Wardens shard (loot table updating via live kills)' },
  'Elder Tangleclaw': { wing: 'Open Wing (Shard 5/5)', locked: false, hotfixDec10: 'Boss, Crushing Waters, and all 4 totems health -20%.', dropHighlight: 'Corrupted Tangleclaw Shard (Brooch 5/5), Blackmaw Chopper, The Tangleclaw' },
  'Well of Sorrow': { wing: 'Vord\'anaar Prison (Brooch Locked)', locked: true, hotfixDec10: 'Boss & Corrupted Tears health -20%; Power Overwhelming -20% per stack.', dropHighlight: 'Hexcalibur (2H Sword), Riptide Pendant, Corrupted Sorrowful Shard' },
  'Del\'lynar Songwood': { wing: 'Vord\'anaar Prison (Brooch Locked)', locked: true, hotfixDec10: 'Unlocked with Brooch of the Wardens (Honored Watchers + 5 shards). Raid-wide -25% melee nerf.', dropHighlight: 'Vord\'anaar Prison encounter (loot table updating via live clears)' },
  'Sonya Darkhallow': { wing: 'Vord\'anaar Prison (Brooch Locked)', locked: true, hotfixDec10: 'Final Vord\'anaar Prison boss; requires Brooch of the Wardens.', dropHighlight: 'Final Barrow Deeps encounter (loot table updating via live clears)' },
  'Bandalar': { wing: 'Gateway Boss (Required 1st)', locked: false, hotfixDec10: 'Boss & Treants health -20%; Thorns aura -15%. Raid-wide -25% melee nerf.', dropHighlight: 'Eskhandar\'s Left Claw, Dreampiercer, Seed of Eternity (19 drops)' },
  'Ancient of Decay': { wing: 'Verdant Labyrinth / Overworld', locked: false, hotfixDec10: 'Health -20%; Mycosis damage -20%.', dropHighlight: 'Wyr\'raendor the Rotcleaver, Bulwark of Lost Seasons (18 drops)' },
  'Time-Lost Battalion': { wing: 'Southern Peaks', locked: false, hotfixDec10: 'Chaotic Attack & Phasic Rend damage -10%.', dropHighlight: 'Rumination, Phantom Commander Cloak, Astral Veil (14 drops)' },
  'Sylvestris Dusksong': { wing: 'Southern Peaks', locked: false, hotfixDec10: 'Raid-wide -25% melee nerf applied Dec 10.', dropHighlight: 'Eskhandar\'s Right Claw, Featherstorm Longbow, Libram of the Wild Sky' },
  'Old Gloomlurker': { wing: 'The Undergrove', locked: false, hotfixDec10: 'Mist-Forgotten Horrors health -25%; Gruesome Wail -10%.', dropHighlight: 'Old Gloomlurker Eye, Dreadmire Hatchet, Wand of Forgotten Wails (18 drops)' },
  'Gharalis the Abyssal': { wing: 'The Undergrove', locked: false, hotfixDec10: 'Boiling Scream initial -10%, periodic -20%.', dropHighlight: 'Halberd of Regret, Abysswalker Greathammer, Totem of The Undergrove (15 drops)' },
  'Kathris the Haunted': { wing: 'The Undergrove · T1 Shoulders', locked: false, hotfixDec10: 'Drops Tier 1 Shoulder tokens (Harbinger / Sentinel / Warden).', dropHighlight: 'Tier 1 Shoulder Tokens + Soulrip Staff + Whisperchain Amulet' },
  'Anara Chillwind': { wing: 'Frozen Summit', locked: false, hotfixDec10: 'Health -20%, Lunar Cascade -20%, Singularity -20%; Starfall +0.5s delay & target lock.', dropHighlight: 'Eventide Blade, Prism of Duality, Wand of Pale Light (16 drops)' },
  'Elder Minderel': { wing: 'Frozen Summit', locked: false, hotfixDec10: 'Elder Minderel & Ala\'ro health -10%; Moonfire direct & DoT -10%.', dropHighlight: 'Shroud of Vitality, Cowl of Winter\'s Grace, Waistband of Ala\'ro' },
  'Tracker Stillwind': { wing: 'Outer Summit · T1 Boots', locked: false, hotfixDec10: 'Drops Tier 1 Boots tokens (Harbinger / Sentinel / Warden) + Tome of Tranquilizing Shot.', dropHighlight: 'Tier 1 Boots Tokens + Cloak of the Unerring + Tome of Tranquilizing Shot' },
  'Council of Thorns': { wing: 'Inner Summit', locked: false, hotfixDec10: 'Multi-boss council encounter; raid-wide -25% melee nerf.', dropHighlight: 'Rootbinder\'s Boots, Leggings of Ancient Council' },
  'Nythus the Dreambound': { wing: 'Inner Summit · Legendary Start', locked: false, hotfixDec10: 'Drops Twisted Bough of the World Tree (Stage 1 of Healer Legendary Staff Taldramir).', dropHighlight: 'Twisted Bough of the World Tree (Legendary Start) + Despair\'s End' },
  'The Wild King': { wing: 'Final Boss · T1 Chest & Legendary Finale', locked: false, hotfixDec10: 'Dreamfall -10%; fixed bug blocking Dreamfall / Convoke casts. Drops T1 Chest tokens & completes Taldramir.', dropHighlight: 'Tier 1 Chest Tokens + Sorlandris + Darkened Apotheosis Signet + Taldramir Awakening' },
  'Onyxia': { wing: 'Wyrmbog Cavern · T1 Helm', locked: false, hotfixDec10: 'Retuned Dec 7 for Lv60 Forever; Enrage extended 10 -> 12 min on Dec 10 (+500 Phys dmg, +50% speed). Weekly lockout.', dropHighlight: 'Tier 1 Helm Tokens + Vis\'kag + Deathbringer + Key to the Kingdom + Matron\'s Call + Head of Onyxia' }
};

// Also ensure Nythus includes the confirmed Legendary Stage 1 drop
if (lootMap['Nythus the Dreambound'] && !lootMap['Nythus the Dreambound'].some(i => i.id === 266151)) {
  lootMap['Nythus the Dreambound'].unshift({
    id: 266151,
    name: 'Twisted Bough of the World Tree',
    slot: 'Two-Hand, Staff (Legendary Stage 1)',
    quality: 5,
    ilvl: 62,
    icon: 'inv_staff_30',
    stats: 'Starts the 7-part healer legendary quest chain for Taldramir, the Whispering Wood (Priest, Shaman, Druid).',
    isToken: false,
    isShard: false,
    isLegendary: true
  });
}

const RAIDS = [
  {
    id: 'barrow-deeps',
    name: 'The Barrow Deeps',
    size: 10,
    zone: 'Mount Hyjal / Winterspring (/way 52.8, 40.4)',
    lockout: 'Weekly',
    attunement: 'None for first 5 bosses; Brooch of the Wardens (Honored Watchers + 5 shards + 200g Intricate Filigree) unlocks final 3 Vord\'anaar Prison bosses.',
    reputation: 'The Watchers',
    ilvlRange: '68–70 standard · 75 chaser (Dec 14 Buff)',
    worldBuffs: false,
    wowheadOverview: 'https://www.wowhead.com/forever/guide/raids/barrow-deeps-overview',
    wowheadLoot: 'https://www.wowhead.com/forever/guide/raids/barrow-deeps/rewards-loot-item-levels',
    summary: '10-player subterranean raid beneath Mount Hyjal. Run weekly alongside Hyjal Summit; trash & bosses build The Watchers reputation for Friendly–Exalted ilvl 60–68 signets.',
    bossOrder: [
      'Chillhowl', 'Khalith the Dreadspinner', 'Amethrax', 'Ravus and Darlissa',
      'Elder Tangleclaw', 'Well of Sorrow', 'Del\'lynar Songwood', 'Sonya Darkhallow'
    ],
    trashLoot: trashMap['Barrow Deeps'] || []
  },
  {
    id: 'hyjal-summit',
    name: 'Hyjal Summit',
    size: 20,
    zone: 'Mount Hyjal (beside Nordrassil)',
    lockout: 'Weekly',
    attunement: 'None (Level 60 required). Bandalar must be defeated first to open upper & underground wings.',
    reputation: 'Guardians of Hyjal',
    ilvlRange: '68–72 standard · 75 chaser · T1 Tokens (Dec 14 Buff)',
    worldBuffs: false,
    wowheadOverview: 'https://www.wowhead.com/forever/guide/raids/hyjal-summit-overview',
    wowheadLoot: 'https://www.wowhead.com/forever/guide/raids/hyjal-summit/rewards-loot-item-levels',
    summary: '20-player flagship Tier 1 raid surrounding Nordrassil. Drops Tier 1 Shoulders (Kathris), Boots (Tracker Stillwind), Chest (The Wild King), and the Stage 1 Healer Legendary staff (Nythus).',
    bossOrder: [
      'Bandalar', 'Ancient of Decay', 'Time-Lost Battalion', 'Sylvestris Dusksong',
      'Old Gloomlurker', 'Gharalis the Abyssal', 'Kathris the Haunted', 'Anara Chillwind',
      'Elder Minderel', 'Tracker Stillwind', 'Council of Thorns', 'Nythus the Dreambound', 'The Wild King'
    ],
    trashLoot: trashMap['Hyjal Summit'] || []
  },
  {
    id: 'onyxias-lair',
    name: 'Onyxia\'s Lair',
    size: 40,
    zone: 'Wyrmbog, Dustwallow Marsh (/way 52.6, 76.8)',
    lockout: 'Weekly (changed from Classic 5-day)',
    attunement: 'Drakefire Amulet (item=16309) required in bags for every raider.',
    reputation: 'None (Conqueror of the Lair Legacy Point)',
    ilvlRange: '68–70 · 75 chaser · T1 Helm Tokens (Dec 14 Buff)',
    worldBuffs: false,
    wowheadOverview: 'https://www.wowhead.com/forever/guide/raids/onyxias-lair-overview',
    wowheadLoot: 'https://www.wowhead.com/forever/guide/raids/onyxias-lair-overview',
    summary: '40-player Forever Edition dragon encounter retuned for Level 60 with a 12-minute Enrage timer (extended Dec 10), weekly reset, new Forever epic drops, and all Tier 1 Helm tokens.',
    bossOrder: ['Onyxia'],
    trashLoot: []
  }
].map(r => ({
  ...r,
  bosses: r.bossOrder.map((bName, idx) => ({
    order: idx + 1,
    name: bName,
    npcId: npcMap[bName] || 0,
    ...(BOSS_NOTES[bName] || { wing: r.name, locked: false, hotfixDec10: 'Live in Build 1.60.1.71346', dropHighlight: '' }),
    loot: lootMap[bName] || []
  }))
}));

// 3. Tier 1 Token Matrix & Redemption Details (verified Dec 10, 2026)
const TOKEN_MATRIX = {
  redemptionNpc: {
    name: 'Loren Ravenlock',
    npcId: 268044,
    zone: 'Mount Hyjal (near the Summit)',
    note: 'Turn in each Corrupted Tier 1 token alongside its dungeon quest items to claim your spec-specific Tier 1 piece.'
  },
  groups: [
    { id: 'harbinger', name: 'Harbinger', classes: ['Warrior', 'Shaman', 'Warlock'], color: '#f97316' },
    { id: 'sentinel', name: 'Sentinel', classes: ['Paladin', 'Rogue', 'Priest'], color: '#f472b6' },
    { id: 'warden', name: 'Warden', classes: ['Hunter', 'Mage', 'Druid'], color: '#38bdf8' }
  ],
  slots: [
    {
      slot: 'Head',
      boss: 'Onyxia',
      raid: 'Onyxia\'s Lair (40m)',
      questName: 'The Weight of the World',
      dungeonReqs: [
        { id: 285808, name: 'Eye of Blackhand', source: 'Warchief Rend Blackhand (UBRS)' },
        { id: 285868, name: 'Eye of Drakkisath', source: 'General Drakkisath (UBRS)' }
      ],
      tokens: { harbinger: 279033, sentinel: 279032, warden: 279031 }
    },
    {
      slot: 'Shoulder',
      boss: 'Kathris the Haunted',
      raid: 'Hyjal Summit (20m)',
      questName: 'The Eyes of the Spire',
      dungeonReqs: [
        { id: 285872, name: 'Mantle of the Grand Crusader', source: 'Grand Crusader Dathrohan / Balnazzar (Strat Live)' },
        { id: 285873, name: 'Shattered Pauldron of Rivendare', source: 'Baron Rivendare (Strat Undead)' }
      ],
      tokens: { harbinger: 279030, sentinel: 279029, warden: 279028 }
    },
    {
      slot: 'Chest',
      boss: 'The Wild King',
      raid: 'Hyjal Summit (20m)',
      questName: 'Redemption at Loren Ravenlock',
      dungeonReqs: [],
      tokens: { harbinger: 279026, sentinel: 279025, warden: 279024 }
    },
    {
      slot: 'Feet',
      boss: 'Tracker Stillwind',
      raid: 'Hyjal Summit (20m)',
      questName: 'Redemption at Loren Ravenlock',
      dungeonReqs: [],
      tokens: { harbinger: 279042, sentinel: 279041, warden: 279040 }
    },
    {
      slot: 'Hands',
      boss: 'Undiscovered (Vord\'anaar Prison / Hyjal)',
      raid: 'Tier 1 (iLvl 70 Token)',
      questName: 'Redemption at Loren Ravenlock',
      dungeonReqs: [],
      tokens: { harbinger: 279036, sentinel: 279035, warden: 279034 }
    },
    {
      slot: 'Legs',
      boss: 'Undiscovered (Vord\'anaar Prison / Hyjal)',
      raid: 'Tier 1 (iLvl 72 Token)',
      questName: 'Redemption at Loren Ravenlock',
      dungeonReqs: [],
      tokens: { harbinger: 279039, sentinel: 279038, warden: 279037 }
    }
  ]
};

// 4. All 18 Tier 1 Sets from gear-sets-data.js with spec labels & flex-slot advice
const allSets = loadWindowGlobal('js/data/gear-sets-data.js', 'WOW_GEAR_SETS') || [];
const SET_SPEC_META = {
  2098: { spec: 'Arcane / Fire / Frost', role: 'Caster DPS', token: 'warden', flexSlot: 'Head or Feet (5/6 max bonus — keep best off-piece spellpower/crit slot)' },
  2099: { spec: 'Combat / Assassination / Subtlety', role: 'Melee DPS', token: 'sentinel', flexSlot: 'Shoulder (keep Darkspear Pauldrons / T1 off-piece with +Crit/Hit)' },
  2100: { spec: 'Affliction / Demo / Destro', role: 'Caster DPS', token: 'harbinger', flexSlot: 'Chest or Hands (keep highest Spellpower/Hit off-piece)' },
  2101: { spec: 'BM / Marksmanship / Survival', role: 'Ranged DPS', token: 'warden', flexSlot: 'Shoulder (Wildstalker\'s Spaulders gained +1% Crit Dec 10; flex Boots/Hands)' },
  2102: { spec: 'Arms / Fury', role: 'Melee DPS', token: 'harbinger', flexSlot: 'Head — ALWAYS keep Lionheart Helm (+18 Str, +2% Hit, +2% Crit) as your 1 flex slot!' },
  2103: { spec: 'Protection', role: 'Tank', token: 'harbinger', flexSlot: 'Hands or Boots (swap for highest Mitigation / Defense / Hit raid offset)' },
  2104: { spec: 'Holy / Discipline', role: 'Healer', token: 'sentinel', flexSlot: 'Feet or Hands (keep highest +Healing / MP5 off-piece)' },
  2105: { spec: 'Shadow', role: 'Caster DPS', token: 'sentinel', flexSlot: 'Head or Feet (5pc reworked Dec 9 — push 5pc for Mind Blast/SW:P value)' },
  2106: { spec: 'Retribution', role: 'Melee DPS', token: 'sentinel', flexSlot: 'Head — keep Lionheart Helm (+2% Hit / +2% Crit) as your 1 flex slot!' },
  2107: { spec: 'Holy', role: 'Healer', token: 'sentinel', flexSlot: 'Hands or Feet (keep highest +Healing / Spell Crit off-piece)' },
  2108: { spec: 'Protection', role: 'Tank', token: 'sentinel', flexSlot: 'Legs or Boots (balance Spellpower threat vs Defense/Block)' },
  2109: { spec: 'Restoration', role: 'Healer', token: 'harbinger', flexSlot: 'Hands or Feet (keep highest +Healing / MP5 raid offset)' },
  2110: { spec: 'Enhancement', role: 'Melee DPS', token: 'harbinger', flexSlot: 'Shoulder or Hands (keep highest Crit/Hit mail/leather offset)' },
  2111: { spec: 'Elemental', role: 'Caster DPS', token: 'harbinger', flexSlot: 'Feet or Chest (push 4pc double-bonus + 5pc Lightning/Nature synergy)' },
  2112: { spec: 'Restoration', role: 'Healer', token: 'warden', flexSlot: 'Feet or Hands (pair 5pc with Taldramir legendary staff chase)' },
  2113: { spec: 'Feral Tank (Bear)', role: 'Tank', token: 'warden', flexSlot: 'Hands or Feet (keep highest Armor / Stamina / Hit offset)' },
  2114: { spec: 'Balance', role: 'Caster DPS', token: 'warden', flexSlot: 'Feet or Hands (5pc updated Dec 9 — prioritize 5pc + 4pc double bonus)' },
  2115: { spec: 'Feral DPS (Cat)', role: 'Melee DPS', token: 'warden', flexSlot: 'Head (keep Wolfshead Helm if energy-shifting still beats T1 5pc, else 5pc + Shoulder flex)' }
};

const tier1Sets = allSets
  .filter(s => s.id >= 2098 && s.id <= 2115)
  .map(s => {
    const meta = SET_SPEC_META[s.id] || { spec: 'All Specs', role: 'DPS', token: 'harbinger', flexSlot: 'Choose 5 of 6 pieces to keep 1 off-piece BiS' };
    const double4pc = (s.bonuses || []).filter(b => b.pieces === 4).length >= 2;
    return {
      id: s.id,
      name: s.name,
      className: s.className,
      spec: meta.spec,
      role: meta.role,
      tokenGroup: meta.token,
      flexSlotAdvice: meta.flexSlot,
      hasDouble4pc: double4pc,
      piecesCount: s.piecesCount || (s.pieces || []).length,
      pieces: (s.pieces || []).map(p => {
        const db = dbById.get(Number(p.itemId));
        const live14 = dec14Items[String(p.itemId)];
        return {
          itemId: p.itemId,
          slotName: p.slotName,
          name: live14?.name || p.name,
          quality: p.quality || 4,
          ilvl: live14?.ilvl || p.ilvl || db?.ilvl || 65,
          stats: live14?.stats || p.stats || db?.stats || '',
          lines: live14?.lines || undefined,
          buffedDec14: !!live14?.buffedDec14,
          icon: (live14?.icon && live14.icon !== 'inv_misc_questionmark')
            ? live14.icon
            : ((p.icon && p.icon !== 'inv_misc_questionmark') ? p.icon : (db?.icon && db.icon !== 'inv_misc_questionmark' ? db.icon : slotFallbackIcon(p.slotName)))
        };
      }),
      bonuses: s.bonuses || [],
      hotfixNote: s.hotfixNote || (double4pc ? 'Dec 10 hotfix: gained second 4-piece bonus (+24 AP or +14 Spell Power).' : '')
    };
  });

const payload = {
  meta: {
    build: '1.60.1.71346 (Dec 14 Loot Overhaul)',
    lastUpdated: '2026-12-14',
    raidsOpened: '2026-12-09',
    totalRaids: RAIDS.length,
    totalBosses: RAIDS.reduce((acc, r) => acc + r.bosses.length, 0),
    totalLootItems: RAIDS.reduce((acc, r) => acc + r.bosses.reduce((a, b) => a + b.loot.length, 0) + r.trashLoot.length, 0),
    totalTier1Sets: tier1Sets.length
  },
  raids: RAIDS,
  tokenMatrix: TOKEN_MATRIX,
  tier1Sets,
  legendary: {
    id: 266153,
    name: 'Taldramir, the Whispering Wood',
    classes: ['Priest', 'Shaman', 'Druid'],
    ilvl: 65,
    stats: '+10 Sta, +38 Int, +15 Spi · +176 Healing / +58 Spell Dmg · Wisp HoT (720 over 18s, instant flourish <20% HP, 10s CD)',
    stage1Boss: 'Nythus the Dreambound (Hyjal Summit 20m)',
    finalBoss: 'The Wild King (Hyjal Summit 20m)',
    wowheadUrl: 'https://www.wowhead.com/forever/guide/raids/taldramir-the-whispering-wood-legendary-walkthrough'
  }
};

const out = `/**
 * World of Warcraft: Forever - Tier 1 Raids, Boss Loot, Token Matrix & 18 Tier 1 Sets
 * GENERATED by scripts/build-tier1-raids-data.mjs (December 14, 2026 Raid Loot Overhaul — 375+ items buffed)
 * Sources: ForeverDungeonJournal/Data/Raids.lua, gear-sets-data.js, data/scraped/raid-items-dec14.json.
 */
if (typeof window !== 'undefined') {
  window.WOW_TIER1_RAIDS_DATA = ${JSON.stringify(payload, null, 2)};
}
`;

fs.writeFileSync(OUT_FILE, out, 'utf8');
console.log(`Built ${path.relative(ROOT, OUT_FILE)}: ${payload.meta.totalRaids} raids, ${payload.meta.totalBosses} bosses, ${payload.meta.totalLootItems} drops, ${payload.meta.totalTier1Sets} Tier 1 sets.`);
