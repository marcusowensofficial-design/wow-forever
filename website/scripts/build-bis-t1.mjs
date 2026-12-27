#!/usr/bin/env node
/**
 * World of Warcraft: Forever - Level 60 Tier 1 Raid BiS & Upgrade Target Builder
 * Builds js/data/bis-t1-data.js (window.WOW_BIS_DATA_T1 & window.WOW_BIS_METADATA_T1)
 * from js/data/bis-60-data.js (Pre-Raid baseline) + js/data/tier1-raids-data.js (live T1 sets & boss drops)
 * + verified Dec 9-11 Watchers Exalted Signets, Darkmoon Decks & Taldramir Legendary.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'js', 'data', 'bis-t1-data.js');

function loadWindow(relPath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window;
}

const bis60Win = loadWindow('js/data/bis-60-data.js');
const raidsWin = loadWindow('js/data/tier1-raids-data.js');
const bis60 = bis60Win.WOW_BIS_DATA_60;
const raidsData = raidsWin.WOW_TIER1_RAIDS_DATA;
const DEC14_FILE = path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json');
const DEC14_ITEMS = fs.existsSync(DEC14_FILE) ? (JSON.parse(fs.readFileSync(DEC14_FILE, 'utf8')).items || {}) : {};

// Index all raid drops by itemId for instant verified lookup
const raidDropById = new Map();
for (const raid of raidsData.raids) {
  for (const boss of raid.bosses) {
    for (const it of boss.loot) {
      raidDropById.set(it.id, { ...it, boss: boss.name, raid: `${raid.name} (${raid.size}m)` });
    }
  }
  for (const it of raid.trashLoot || []) {
    if (it.id > 0) raidDropById.set(it.id, { ...it, boss: 'Trash Drops', raid: `${raid.name} (${raid.size}m)` });
  }
}

// Verified special Tier 1 era endgame items (Umbrinoth iLvl 72–75 drops, Watchers Exalted rings, Darkmoon Decks, Taldramir Legendary)
const SPECIAL_T1_ITEMS = {
  278685: { name: 'Armplates of Dominion', quality: 4, ilvl: 75, icon: 'inv_bracer_17', source: 'Umbrinoth (Secret 9th Boss, Barrow Deeps 10m · Rare Chase Drop)', cat: 'raid', stats: '370 Armor · +23 Str · +10 Sta · Reduces chance to be Dodged or Parried' },
  278913: { name: "Umbrinoth's Heart", quality: 4, ilvl: 72, icon: 'inv_jewelry_necklace_19', source: 'Umbrinoth (Secret 9th Boss, Barrow Deeps 10m)', cat: 'raid', stats: '+12 Sta · +10 Int · +11 Spi · +Spell Damage & Healing' },
  266153: { name: 'Taldramir, the Whispering Wood', quality: 5, ilvl: 65, icon: 'inv_staff_30', source: 'Healer Legendary Quest Chain (Nythus → The Wild King, Hyjal Summit)', cat: 'raid', stats: '+10 Sta · +38 Int · +15 Spi · +176 Heal / +58 SP · Wisp 720 HoT (<20% instant flourish)' },
  275981: { name: "Warden's Signet of Ferocity", quality: 4, ilvl: 68, icon: 'inv_jewelry_ring_25', source: 'The Watchers — Exalted (Nelanna Keeneye, Winterspring /way 52.8 40.4)', cat: 'vendor', stats: '+14 Sta · +1% Hit · +34 AP' },
  275982: { name: "Warden's Signet of Brilliance", quality: 4, ilvl: 68, icon: 'inv_jewelry_ring_25', source: 'The Watchers — Exalted (Nelanna Keeneye, Winterspring /way 52.8 40.4)', cat: 'vendor', stats: '+1% Spell Crit · Spell Power (Exalted Watchers Ring)' },
  275983: { name: "Warden's Signet of Resolve", quality: 4, ilvl: 68, icon: 'inv_jewelry_ring_25', source: 'The Watchers — Exalted (Nelanna Keeneye, Winterspring /way 52.8 40.4)', cat: 'vendor', stats: 'Stamina · Spirit · Healing Power (Exalted Watchers Ring)' },
  275984: { name: "Warden's Signet of Vigilance", quality: 4, ilvl: 68, icon: 'inv_jewelry_ring_25', source: 'The Watchers — Exalted (Nelanna Keeneye, Winterspring /way 52.8 40.4)', cat: 'vendor', stats: 'Stamina · Defense · -Chance Dodged/Parried (Exalted Watchers Ring)' },
  19288: { name: 'Darkmoon Card: Blue Dragon', quality: 4, ilvl: 65, icon: 'inv_misc_ticket_tarot_bluedragon_01', source: 'Darkmoon Faire — Beasts Deck (Ace: The Beast, UBRS · Live Dec 9)', cat: 'quest', stats: '3% on spellcast: +150 Spirit for 15 sec' },
  19289: { name: 'Darkmoon Card: Maelstrom', quality: 4, ilvl: 65, icon: 'inv_misc_ticket_tarot_maelstrom_01', source: 'Darkmoon Faire — Elementals Deck (Ace: Elemental Bosses · Live Dec 9)', cat: 'quest', stats: 'Melee lightning proc 200–300 Nature dmg (2× vs Aquatic)' },
  19287: { name: 'Darkmoon Card: Heroism', quality: 4, ilvl: 65, icon: 'inv_misc_ticket_tarot_heroism_01', source: 'Darkmoon Faire — Warlords Deck (Ace: King Gordok, DM:N · Live Dec 9)', cat: 'quest', stats: 'Melee heal proc 158–238 (2× proc rate in Strongholds/Cities)' },
  18404: { name: 'Onyxia Tooth Pendant', quality: 4, ilvl: 65, icon: 'inv_jewelry_necklace_09', source: "Quest: Head of Onyxia (Onyxia's Lair 40m)", cat: 'raid', stats: '+7 Agi · +8 Sta · +10 Fire Res · +1% Hit · +1% Crit' }
};

// Map each of the 28 specs to its Tier 1 Set ID + flex-slot override (the 1 slot kept as off-piece out of 6 T1 pieces)
// + stat-verified post-Dec-14 Tier 1 raid chase upgrades (re-audited after the Dec 14 375-item overhaul)
const SPEC_T1_CONFIG = {
  'warrior/arms': { setId: 2102, flexSlot: 'head', upgrades: { neck: 278475, back: 278412, wrist: 278685, waist: 278303, finger1: 275981, finger2: 278311, trinket1: 19289, trinket2: 278939, mainHand: 278217 } },
  'warrior/fury': { setId: 2102, flexSlot: 'head', upgrades: { neck: 18404, back: 18204, wrist: 278685, waist: 278303, finger1: 275981, finger2: 278311, trinket1: 19289, trinket2: 278939, mainHand: 17075, offHand: 17068 } },
  'warrior/protection': { setId: 2103, flexSlot: 'hands', upgrades: { neck: 278538, back: 278550, wrist: 278685, waist: 278513, finger1: 275984, finger2: 18813, trinket1: 278208, trinket2: 19287, mainHand: 278218, offHand: 278216 } },

  'paladin/holy': { setId: 2107, flexSlot: 'feet', upgrades: { neck: 278913, back: 278317, wrist: 278657, finger1: 278498, finger2: 280213, trinket1: 19288, trinket2: 17064, mainHand: 278551, ranged: 278278 } },
  'paladin/protection': { setId: 2108, flexSlot: 'feet', upgrades: { neck: 278538, back: 278550, wrist: 278445, waist: 278424, finger1: 278927, finger2: 18813, trinket1: 278208, trinket2: 19287, mainHand: 278221, offHand: 278216, ranged: 278278 } },
  'paladin/retribution': { setId: 2106, flexSlot: 'head', upgrades: { neck: 278475, back: 278412, wrist: 278685, waist: 278303, finger1: 275981, finger2: 278311, trinket1: 19289, trinket2: 278939, mainHand: 278661, ranged: 278278 } },

  'hunter/beast-mastery': { setId: 2101, flexSlot: 'feet', upgrades: { neck: 278298, back: 278962, wrist: 278473, waist: 278256, finger1: 275981, finger2: 278433, trinket1: 278487, trinket2: 278939, mainHand: 278614, ranged: 278219 } },
  'hunter/marksmanship': { setId: 2101, flexSlot: 'feet', upgrades: { neck: 278298, back: 278962, wrist: 278473, waist: 278256, finger1: 275981, finger2: 278433, trinket1: 278487, trinket2: 278939, mainHand: 278614, ranged: 278219 } },
  'hunter/survival': { setId: 2101, flexSlot: 'feet', upgrades: { neck: 278298, back: 278962, wrist: 278473, waist: 278256, finger1: 275981, finger2: 278426, trinket1: 19289, trinket2: 278939, mainHand: 278669, ranged: 278666 } },

  'rogue/assassination': { setId: 2099, flexSlot: 'shoulder', upgrades: { neck: 18404, back: 18204, wrist: 278435, waist: 278308, finger1: 275981, finger2: 278426, trinket1: 19289, trinket2: 278939, mainHand: 278461, offHand: 228162, ranged: 228165 } },
  'rogue/combat': { setId: 2099, flexSlot: 'shoulder', upgrades: { neck: 18404, back: 18204, wrist: 278435, waist: 278308, finger1: 275981, finger2: 278426, trinket1: 19289, trinket2: 278939, mainHand: 17075, offHand: 278224, ranged: 228165 } },
  'rogue/subtlety': { setId: 2099, flexSlot: 'shoulder', upgrades: { neck: 18404, back: 18204, wrist: 278435, waist: 278308, finger1: 275981, finger2: 278426, trinket1: 19289, trinket2: 278939, mainHand: 278461, offHand: 228162, ranged: 228165 } },

  'priest/discipline': { setId: 2104, flexSlot: 'feet', upgrades: { neck: 278913, back: 278317, wrist: 278505, waist: 278272, finger1: 278498, finger2: 280213, trinket1: 19288, trinket2: 17064, mainHand: 266153, ranged: 278667 } },
  'priest/holy': { setId: 2104, flexSlot: 'feet', upgrades: { neck: 278913, back: 278317, wrist: 278505, waist: 278272, finger1: 278498, finger2: 280213, trinket1: 19288, trinket2: 17064, mainHand: 266153, ranged: 278667 } },
  'priest/shadow': { setId: 2105, flexSlot: 'feet', upgrades: { neck: 278913, back: 17078, wrist: 278210, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 278229, ranged: 278226 } },

  'shaman/elemental': { setId: 2111, flexSlot: 'feet', upgrades: { neck: 278913, back: 278539, wrist: 279494, waist: 279489, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 278209, offHand: 278658, ranged: 278440 } },
  'shaman/enhancement': { setId: 2110, flexSlot: 'shoulder', upgrades: { neck: 278475, back: 18204, wrist: 278473, waist: 279497, finger1: 275981, finger2: 278433, trinket1: 19289, trinket2: 278939, mainHand: 278669, ranged: 278963 } },
  'shaman/restoration': { setId: 2109, flexSlot: 'feet', upgrades: { neck: 278913, back: 278317, wrist: 278257, waist: 278295, finger1: 278498, finger2: 280213, trinket1: 19288, trinket2: 17064, mainHand: 266153, ranged: 278963 } },

  'mage/arcane': { setId: 2098, flexSlot: 'feet', upgrades: { neck: 278913, back: 278539, wrist: 278210, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 19288, mainHand: 228166, ranged: 278305 } },
  'mage/fire': { setId: 2098, flexSlot: 'feet', upgrades: { neck: 278913, back: 17078, wrist: 279047, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 278229, ranged: 278305 } },
  'mage/frost': { setId: 2098, flexSlot: 'feet', upgrades: { neck: 278913, back: 17078, wrist: 278928, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 228166, ranged: 278305 } },

  'warlock/affliction': { setId: 2100, flexSlot: 'feet', upgrades: { neck: 278913, back: 278539, wrist: 278210, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 278229, ranged: 278226 } },
  'warlock/demonology': { setId: 2100, flexSlot: 'feet', upgrades: { neck: 278913, back: 278539, wrist: 278210, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 228166, ranged: 278226 } },
  'warlock/destruction': { setId: 2100, flexSlot: 'feet', upgrades: { neck: 278913, back: 17078, wrist: 279047, waist: 278659, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 278229, ranged: 278226 } },

  'druid/balance': { setId: 2114, flexSlot: 'feet', upgrades: { neck: 278913, back: 278539, wrist: 278542, waist: 278204, finger1: 275982, finger2: 278395, trinket1: 278304, trinket2: 291869, mainHand: 228166 } },
  'druid/feral': { setId: 2115, flexSlot: 'head', upgrades: { neck: 18404, back: 18204, wrist: 278435, waist: 278308, finger1: 275981, finger2: 278426, trinket1: 19289, trinket2: 278939, mainHand: 278477 } },
  'druid/feral-tank': { setId: 2113, flexSlot: 'feet', upgrades: { neck: 278538, back: 278550, wrist: 278300, waist: 278497, finger1: 275984, finger2: 278506, trinket1: 278208, trinket2: 19287, mainHand: 278477 } },
  'druid/restoration': { setId: 2112, flexSlot: 'feet', upgrades: { neck: 278913, back: 278317, wrist: 278250, waist: 279514, finger1: 278498, finger2: 280213, trinket1: 19288, trinket2: 17064, mainHand: 266153 } }
};

const T1_SLOT_TOKEN_SOURCE = {
  head: "Tier 1 Helm Token — Onyxia (Onyxia's Lair 40m) → Loren Ravenlock",
  shoulder: 'Tier 1 Shoulder Token — Kathris the Haunted (Hyjal Summit 20m) → Loren Ravenlock',
  chest: 'Tier 1 Chest Token — The Wild King (Hyjal Summit 20m) → Loren Ravenlock',
  feet: 'Tier 1 Boots Token — Tracker Stillwind (Hyjal Summit 20m) → Loren Ravenlock',
  hands: 'Tier 1 Hands Piece — Tier 1 Raid Redemption (Loren Ravenlock, Mount Hyjal)',
  legs: 'Tier 1 Legs Piece — Tier 1 Raid Redemption (Loren Ravenlock, Mount Hyjal)'
};

const SLOT_NAME_TO_KEY = { Head: 'head', Shoulder: 'shoulder', Chest: 'chest', Hands: 'hands', Legs: 'legs', Feet: 'feet' };
const SLOT_LABELS = { head: 'Head', neck: 'Neck', shoulder: 'Shoulder', back: 'Back', chest: 'Chest', wrist: 'Wrist', hands: 'Hands', waist: 'Waist', legs: 'Legs', feet: 'Feet', finger: 'Finger', trinket: 'Trinket', mainHand: 'Main Hand', offHand: 'Off Hand', ranged: 'Ranged / Relic' };
const SLOT_ORDER = ['head', 'neck', 'shoulder', 'back', 'chest', 'wrist', 'hands', 'waist', 'legs', 'feet', 'finger', 'trinket', 'mainHand', 'offHand', 'ranged'];

const setsById = new Map(raidsData.tier1Sets.map(s => [s.id, s]));

function makeT1SetItem(piece, t1Set, slotKey, prevItem) {
  const bonusesText = (t1Set.bonuses || []).map(b => `(${b.pieces}) Set: ${b.text}`);
  const live14 = DEC14_ITEMS[String(piece.itemId)];
  const ilvl = live14?.ilvl || piece.ilvl || 65;
  const statsStr = live14?.stats || piece.stats || `${t1Set.name} (Tier 1 · 5/6 Set Target${t1Set.hasDouble4pc ? ' · 2× 4pc Bonus' : ''})`;
  const lines = (live14?.lines && live14.lines.length)
    ? live14.lines
    : [live14?.name || piece.name, `Item Level ${ilvl}`, 'Binds when picked up', `${t1Set.name} (Tier 1 Class Set)`, ...bonusesText];
  return {
    rank: 1,
    quality: 'q4',
    itemId: String(piece.itemId),
    tipId: String(piece.itemId),
    name: live14?.name || piece.name,
    icon: `${String(live14?.icon || piece.icon || 'inv_chest_plate04').replace(/\.jpg$/i, '')}.jpg`,
    side: 'both',
    source: T1_SLOT_TOKEN_SOURCE[slotKey] || 'Tier 1 Raid Set (Loren Ravenlock, Mount Hyjal)',
    sourceDetails: [T1_SLOT_TOKEN_SOURCE[slotKey] || 'Tier 1 Raid Set'],
    cat: 'raid',
    avail: 'raid',
    stats: statsStr,
    ilvl,
    reqLevel: 60,
    lines,
    enchant: prevItem?.enchant || '',
    mats: ''
  };
}

function makeRaidDropItem(id, prevItem) {
  const live14 = DEC14_ITEMS[String(id)];
  const sp = SPECIAL_T1_ITEMS[id];
  if (sp) {
    const ilvl = live14?.ilvl || sp.ilvl;
    return {
      rank: 1,
      quality: `q${sp.quality}`,
      itemId: String(id),
      tipId: String(id),
      name: live14?.name || sp.name,
      icon: `${(live14?.icon || sp.icon).replace(/\.jpg$/i, '')}.jpg`,
      side: 'both',
      source: sp.source,
      sourceDetails: [sp.source],
      cat: sp.cat,
      avail: sp.cat === 'raid' ? 'raid' : 'available',
      stats: live14?.stats || sp.stats,
      ilvl,
      reqLevel: 60,
      lines: (live14?.lines && live14.lines.length) ? live14.lines : [sp.name, `Item Level ${ilvl}`, 'Binds when picked up', sp.stats],
      enchant: prevItem?.enchant || '',
      mats: ''
    };
  }
  const d = raidDropById.get(id);
  if (!d) return null;
  const src = `${d.boss} — ${d.raid}`;
  const ilvl = live14?.ilvl || d.ilvl || 65;
  const statsStr = live14?.stats || d.stats || `${d.slot} · iLvl ${ilvl} Tier 1 Raid Drop`;
  const lines = (live14?.lines && live14.lines.length)
    ? live14.lines
    : (d.lines && d.lines.length ? d.lines : [d.name, `Item Level ${ilvl}`, 'Binds when picked up', d.slot, statsStr]);
  return {
    rank: 1,
    quality: `q${d.quality || 4}`,
    itemId: String(d.id),
    tipId: String(d.id),
    name: live14?.name || d.name,
    icon: `${String(live14?.icon || d.icon || 'inv_misc_orb_05').replace(/\.jpg$/i, '')}.jpg`,
    side: 'both',
    source: src,
    sourceDetails: [src],
    cat: 'raid',
    avail: 'raid',
    stats: statsStr,
    ilvl,
    reqLevel: 60,
    lines,
    enchant: prevItem?.enchant || '',
    mats: ''
  };
}

const outData = { classes: bis60.classes };
let totalUpgrades = 0;

for (const cls of bis60.classes) {
  outData[cls.id] = { specs: [] };
  for (const preSpec of bis60[cls.id].specs) {
    // If Wowhead has already published a verbatim Raid BiS set for this spec, use it 1-to-1!
    const whRaidSet = (preSpec.wowheadSets || []).find(s => s.kind === 'raid' && !s.placeholder && Object.keys(s.doll?.alliance || {}).length > 0);
    if (whRaidSet) {
      totalUpgrades += Object.keys(whRaidSet.doll.alliance).length;
      outData[cls.id].specs.push({
        ...preSpec,
        level: 60,
        tier: 't1',
        status: 'listed',
        isWowheadVerbatim: true,
        plannerUrl: whRaidSet.plannerUrl || preSpec.sourceUrl,
        sourceUpdated: preSpec.sourceUpdated || '2026-12-11',
        description: `1-to-1 verbatim Wowhead Forever "${whRaidSet.tabName}" loadout (Build 1.60.1.71346). Switch tabs above the paper-doll to compare Raid BiS, Pre-Raid BiS, and Budget Pre-Raid verbatim.`,
        doll: whRaidSet.doll,
        slots: whRaidSet.slots,
        enchants: whRaidSet.enchants
      });
      continue;
    }

    const cfg = SPEC_T1_CONFIG[`${cls.id}/${preSpec.id}`];
    const t1Set = cfg ? setsById.get(cfg.setId) : null;

    const allianceDoll = { ...preSpec.doll.alliance };
    const hordeDoll = { ...preSpec.doll.horde };
    const slotItems = {};

    // Seed with Pre-Raid items (marked as Pre-Raid baseline when upgraded)
    for (const s of preSpec.slots) {
      slotItems[s.slotId] = s.items.map(it => ({ ...it }));
    }

    const applyUpgrade = (dollKey, newItem) => {
      if (!newItem) return;
      totalUpgrades++;
      const prevA = allianceDoll[dollKey];
      const prevH = hordeDoll[dollKey];
      const tagged = { ...newItem, altLabel: newItem.altLabel || 'Raid BiS' };
      allianceDoll[dollKey] = tagged;
      hordeDoll[dollKey] = tagged;
      const group = dollKey.replace(/[12]$/, '');
      const existing = (slotItems[group] || []).filter(x => String(x.itemId) !== String(tagged.itemId));
      // If finger2/trinket2, keep rank 1 intact and insert at rank 2
      if (dollKey.endsWith('2') && existing.length >= 1) {
        slotItems[group] = [
          { ...existing[0], rank: 1 },
          { ...tagged, rank: 2 },
          ...existing.slice(1).map((x, i) => ({ ...x, rank: i + 3 }))
        ];
      } else {
        slotItems[group] = [
          { ...tagged, rank: 1 },
          ...existing.map((x, idx) => ({ ...x, rank: idx + 2 }))
        ];
      }
      // If upgrading to a 2H staff/weapon, clear offHand on the doll
      if (dollKey === 'mainHand' && /Two-Hand|Taldramir|Sorlandris|Key to the Kingdom|Soulrip|Gallowsbough|Hexcalibur|Wyr'raendor|Blackmaw Chopper|Dreampiercer|Strataspike/i.test(tagged.name + ' ' + tagged.stats + ' ' + (tagged.lines || []).join(' '))) {
        delete allianceDoll.offHand;
        delete hordeDoll.offHand;
      }
      void prevA; void prevH;
    };

    // 1. Apply 5-of-6 Tier 1 Class Set pieces (skipping the smart flex slot!)
    if (t1Set) {
      for (const piece of t1Set.pieces) {
        const slotKey = SLOT_NAME_TO_KEY[piece.slotName];
        if (!slotKey || slotKey === cfg.flexSlot) continue;
        applyUpgrade(slotKey, makeT1SetItem(piece, t1Set, slotKey, allianceDoll[slotKey]));
      }
    }

    // 2. Apply curated Tier 1 raid boss drops, Watchers Exalted rings & Darkmoon Decks
    if (cfg && cfg.upgrades) {
      for (const [slotKey, itemId] of Object.entries(cfg.upgrades)) {
        const built = makeRaidDropItem(itemId, allianceDoll[slotKey]);
        if (built) applyUpgrade(slotKey, built);
      }
    }

    const slots = SLOT_ORDER
      .filter(k => slotItems[k] && slotItems[k].length > 0)
      .map(k => ({ slotId: k, slotName: SLOT_LABELS[k] || k, items: slotItems[k] }));

    outData[cls.id].specs.push({
      ...preSpec,
      level: 60,
      tier: 't1',
      status: 'listed',
      sourceUpdated: '2026-12-27',
      description: t1Set
        ? `Tier 1 Raid target (${t1Set.name} 5/6 + ${cfg.flexSlot.toUpperCase()} flex off-piece${t1Set.hasDouble4pc ? ' · Dec 10 2× 4pc Bonus' : ''} · Dec 14 Overhaul + Umbrinoth iLvl 72–75). Combines live Barrow Deeps (incl. Secret Boss Umbrinoth), Hyjal Summit (20m), Onyxia (40m), Watchers Exalted Signets, and Darkmoon Decks with Pre-Raid fallbacks ranked below each slot.`
        : preSpec.description,
      tier1SetName: t1Set ? t1Set.name : '',
      tier1FlexSlot: cfg ? cfg.flexSlot : '',
      doll: { alliance: allianceDoll, horde: hordeDoll },
      slots
    });
  }
}

const meta = {
  version: '1.60.1.71619 (Dec 14 Overhaul + Umbrinoth iLvl 72–75)',
  level: 60,
  tier: 't1',
  title: 'Level 60 Tier 1 Raid BiS & Upgrade Targets',
  phase: 'Tier 1 Raids Live · Umbrinoth Unlocked (iLvl 68–75)',
  lastUpdated: '2026-12-27',
  source: 'WoW Forever Build 1.60.1.71619 (Dec 14 Loot Overhaul + Secret Boss Umbrinoth iLvl 72–75 Drops, Watchers Exalted & Darkmoon Decks)',
  sourceUrl: 'https://www.wowhead.com/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226',
  stats: { specs: 28, listed: 28, pending: 0, partial: 0, raidUpgrades: totalUpgrades }
};

const banner = `/**
 * World of Warcraft: Forever - Level 60 Tier 1 Raid BiS & Upgrade Target Lists
 * GENERATED by scripts/build-bis-t1.mjs (Build 1.60.1.71619 — Dec 14 Loot Overhaul + Secret Boss Umbrinoth iLvl 72–75)
 * Lazy-loaded via js/modules/data-loader.js ('bisT1').
 */
`;
fs.writeFileSync(OUT_FILE, `${banner}if (typeof window !== 'undefined') {\n  window.WOW_BIS_METADATA_T1 = ${JSON.stringify(meta, null, 2)};\n  window.WOW_BIS_DATA_T1 = ${JSON.stringify(outData)};\n}\n`);
console.log(`Wrote ${path.relative(ROOT, OUT_FILE)} (${meta.stats.specs} specs, ${totalUpgrades} Tier 1 raid slot upgrades).`);
