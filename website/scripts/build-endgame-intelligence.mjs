#!/usr/bin/env node
/**
 * Compiles compact Level 60 Endgame Intelligence data (`js/data/endgame-intelligence-data.js`)
 * from `bis-60-data.js`, `undermine-reals-data.js`, `market-data.js`, `vendors-data.js`,
 * and `item-database-data.js` so Masterclass Guides have instant, zero-latency widgets
 * without forcing eager loading of the 15 MB `bis-60-data.js` bundle on cold `/`.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadData(rel) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', rel), 'utf8'), ctx);
  return ctx.window;
}

function classifyRaid(source, cat) {
  const s = String(source || '');
  if (/Hyjal Summit|Wild King|Nythus|Council of Thorns|Anara|Minderel|Stillwind|Kathris|Gharalis|Gloomlurker|Sylvestris|Time-Lost|Ancient of Decay|Bandalar|Valdrus/i.test(s)) return 'Hyjal Summit (20m)';
  if (/Barrow Deeps|Chillhowl|Khalith|Broodweaver|Amethrax|Tangleclaw|Well of Sorrow|Ravus|Darlissa|Del'lynar|Sonya|Umbrinoth/i.test(s)) return 'Barrow Deeps (10m)';
  if (/Onyxia/i.test(s)) return "Onyxia's Lair (40m)";
  if (/Pix Xizzix|Undermine Real/i.test(s)) return 'Undermine Reals';
  if (cat === 'craft' || /Tailoring|Blacksmithing|Leatherworking|Engineering|Enchanting|Alchemy|Crafted/i.test(s)) return 'Crafted / Prof';
  if (/Darkmoon|PvP|Rank|Warsong|Arathi|Alterac|Reputation|Exalted|Revered|Watchers|Guardians/i.test(s)) return 'Rep / PvP / DMF';
  return 'Dungeon / World / Raid';
}

function srAdviceFor(count, raid) {
  if (raid === 'Crafted / Prof') return 'Craft / Buy — Never spend a Raid SR';
  if (raid === 'Undermine Reals') return 'Guaranteed Pix Xizzix vendor — 0 RNG';
  if (raid === 'Rep / PvP / DMF') return 'Deterministic grind — save SR for raid drops';
  if (count >= 6) return 'Mega-Contested SR Trap — use Loot Council or low-comp alt SR';
  if (count >= 3) return 'High Contention — strong primary SR or LC prio';
  if (count === 2) return 'Smart SR Target — only 2 specs share BiS #1';
  return 'Uncontested BiS #1 — best SR value or instant spec prio';
}

const bis = loadData('bis-60-data.js').WOW_BIS_DATA_60;
const reals = loadData('undermine-reals-data.js').WOW_UNDERMINE_REALS_DATA;
const market = loadData('market-data.js').WOW_MARKET_SCAN_DATA || {};
const vendorsRoot = Object.values(loadData('vendors-data.js'))[0];
const vendors = vendorsRoot.vendors || vendorsRoot;
const itemDb = loadData('item-database-data.js').WOW_ITEM_DATABASE;

const rowsById = new Map();
for (const r of (itemDb.rows || [])) rowsById.set(String(r[0]), r);

const realIds = new Set((reals.rewards || []).map(r => String(r.id)));
const specList = [];
const itemMap = new Map();

for (const c of (bis.classes || [])) {
  for (const sp of (bis[c.id]?.specs || [])) {
    const label = `${sp.name} ${c.name}`;
    specList.push({ label, classId: c.id, specId: sp.id, role: sp.role || 'DPS' });
    const raidSet = (sp.wowheadSets || []).find(s => s.kind === 'raid') || (sp.wowheadSets || [])[0];
    if (!raidSet?.slots) continue;
    for (const sl of raidSet.slots) {
      const top = (sl.items || [])[0];
      if (!top || !top.itemId) continue;
      const id = String(top.itemId);
      if (!itemMap.has(id)) {
        const raid = classifyRaid(top.source, top.cat);
        itemMap.set(id, {
          id: Number(id),
          name: top.name,
          slot: sl.slotName,
          q: top.quality || 'q4',
          source: top.source || 'Level 60 Raid Drop',
          raid,
          isReal: realIds.has(id),
          isCraft: raid === 'Crafted / Prof',
          specs: new Set()
        });
      }
      itemMap.get(id).specs.add(label);
    }
  }
}

const lootMatrix = [...itemMap.values()]
  .map(it => {
    const specs = [...it.specs];
    return {
      id: it.id,
      name: it.name,
      slot: it.slot,
      q: it.q,
      source: it.source,
      raid: it.raid,
      isReal: it.isReal,
      isCraft: it.isCraft,
      count: specs.length,
      specs,
      srAdvice: srAdviceFor(specs.length, it.raid)
    };
  })
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

// Mister Graphed complete stock + AH comparison
const graphed = vendors['263384']?.sells || {};
const prices = market.prices || {};
const byName = market.byName || {};

const graphedCeilings = Object.entries(graphed).map(([id, info]) => {
  const row = rowsById.get(id);
  const mp = prices[id];
  const ceilingCopper = info.p || 0;
  const ahMinCopper = mp?.minBuyout || 0;
  const ahMedCopper = mp?.med14 || ahMinCopper;
  return {
    id: Number(id),
    name: row ? row[1] : `Item #${id}`,
    ceilingGold: Number((ceilingCopper / 10000).toFixed(2)),
    ahMinGold: ahMinCopper ? Number((ahMinCopper / 10000).toFixed(2)) : null,
    ahMedGold: ahMedCopper ? Number((ahMedCopper / 10000).toFixed(2)) : null
  };
}).sort((a, b) => b.ceilingGold - a.ceilingGold || a.name.localeCompare(b.name));

// Raid consumable benchmark prices (in gold, backed by Dec 27 AH scan)
const benchmarkNames = [
  'Flask of the Titans', 'Flask of Supreme Power', 'Flask of Distilled Wisdom',
  'Elixir of the Mongoose', 'Greater Arcane Elixir', 'Elixir of Shadow Power',
  'Elixir of Frost Power', 'Elixir of Fortitude', 'Major Mana Potion',
  'Dark Rune', 'Greater Fire Protection Potion', 'Greater Nature Protection Potion',
  'Greater Shadow Protection Potion', 'Greater Frost Protection Potion',
  'Dense Sharpening Stone', 'Elemental Sharpening Stone', 'Grilled Squid',
  'Nightfin Soup', 'Runn Tum Tuber Surprise', 'Smoked Desert Dumplings',
  'Mighty Rage Potion', 'Greater Stoneshield Potion', 'Winterfall Firewater',
  'Limited Invulnerability Potion', 'Major Healing Potion', 'Free Action Potion'
];
const consumableBenchmarks = {};
for (const name of benchmarkNames) {
  const mp = byName[name.toLowerCase()];
  if (mp) {
    consumableBenchmarks[name] = {
      minGold: Number(((mp.minBuyout || 0) / 10000).toFixed(2)),
      medGold: Number(((mp.med14 || mp.minBuyout || 0) / 10000).toFixed(2)),
      qty: mp.qty || 0
    };
  }
}

// All 23 Tier 1 Raid Bosses — Dispel, Utility, Resistance, Pet-Hazard & Dec 16–18 Hotfix Matrix
const bossDispelMatrix = [
  // Barrow Deeps (9)
  { raid: 'Barrow Deeps (10m)', num: 1, name: 'Chillhowl', wing: 'Wing 1 (Open)', tags: ['Frost Res', 'Enrage'], dispel: 'None (Frost Nova freedom/blink)', keyNote: 'Soft enrage space check; drops Eskhandar\'s Pelt (6 specs) & Crystalstring Hornbow (5 specs).', rw: '/rw [Chillhowl] Kite perimeter cleanly, save cooldowns for soft enrage. Zero melee in frontal breath!' },
  { raid: 'Barrow Deeps (10m)', num: 2, name: 'Khalith & Broodweaver Arrax', wing: 'Wing 1 (Open)', tags: ['Magic', 'Poison'], dispel: 'Poison (Shaman/Pal/Druid) + Magic web breaks', keyNote: 'Split cleave + snare spiderlings; Poison Cleansing Totem trivializes raid dot.', rw: '/rw [Dual Spiders] Poison Cleansing Totem DOWN! Break web wraps fast & slow Broodlings!' },
  { raid: 'Barrow Deeps (10m)', num: 3, name: 'Amethrax', wing: 'Wing 1 (Open)', tags: ['Dec 16-18 Hotfix'], dispel: 'None (Tank Swap bleed)', keyNote: 'Dec 16–18 nerfed: Jagged Wounds now 15s (was longer); clean 2-tank swap & clockwise crystal rotation.', rw: '/rw [Amethrax] Tank swap on Jagged Wounds (15s)! Rotate clockwise around room — no crystal clipping!' },
  { raid: 'Barrow Deeps (10m)', num: 4, name: 'Elder Tangleclaw', wing: 'Wing 1 (Open)', tags: ['Interrupt', 'Totem Kill'], dispel: 'None (Kill totems instantly)', keyNote: 'Strict totem kill priority before 30% Surge burn; assign 1 ranged exclusively to totems.', rw: '/rw [Tangleclaw] SWAP TO TOTEMS INSTANTLY! Hold burst cooldowns for the 30% Surge burn!' },
  { raid: 'Barrow Deeps (10m)', num: 5, name: 'Well of Sorrow', wing: 'Wing 1 (Open)', tags: ['Frost Res', 'DPS Race'], dispel: 'Magic (stack clear)', keyNote: 'Strict 4:00 DPS race; drops the 5th Corrupted Shard needed for Brooch of the Wardens.', rw: '/rw [Well of Sorrow] 4:00 DPS RACE! Pop cooldowns on pull & reset stacks cleanly — zero slacking!' },
  { raid: 'Barrow Deeps (10m)', num: 6, name: 'Ravus & Darlissa', wing: 'Inner Prison', tags: ['Fear/Tremor', 'Interrupt'], dispel: 'Fear Ward / Tremor Totem', keyNote: 'Requires Brooch of the Wardens gate unlock; drops 9-spec contested Locket of Forbidden Love.', rw: '/rw [Ravus & Darlissa] Tremor Totem + Fear Ward UP! Kick casts & keep duo separated as assigned!' },
  { raid: 'Barrow Deeps (10m)', num: 7, name: "Del'lynar Songwood", wing: 'Inner Prison', tags: ['Magic', 'Positioning'], dispel: 'Magic', keyNote: 'Control room movement and dispel priority debuffs before raid damage overlaps.', rw: '/rw [Del\'lynar] Spread cleanly, watch floor zones & dispel priority magic debuffs on call!' },
  { raid: 'Barrow Deeps (10m)', num: 8, name: 'Sonya Darkhallow', wing: 'Inner Prison', tags: ['Interrupt', 'Secret Unlock'], dispel: 'None (Strict Kick rotation)', keyNote: 'Strict kick rotation; drops Sonya\'s Darkened Glaive (starts Quel\'Shalla / Umbrinoth unlock).', rw: '/rw [Sonya] Strict 2-man KICK rotation! Call kicks in voice — missed casts wipe the melee!' },
  { raid: 'Barrow Deeps (10m)', num: 9, name: 'Umbrinoth (Secret 9th)', wing: 'Inner Prison (Secret)', tags: ['Magic', 'Curse', 'Fire Res', 'Pet-Hazard'], dispel: 'Curse (Mark of Doom: Mage/Druid) + Magic (Mark of Chaos: Pal/Priest) — NEVER DISPEL PETS!', keyNote: 'UNNERFED Dec 16! 1T/3H/6DPS, ~5,500 raid DPS vs 8:30 berserk. 80% Imps / 60% East Felguard / 40% West Felhunters / 20% Chaos Burn. Pet dispels trigger raid-wide explosions!', rw: '/rw [UMBRINOTH] 8:30 BERSERK! Mark of Doom=DECURSE, Mark of Chaos=RUN OUT+CLEANSE. DO NOT DISPEL PETS! 80% Imps / 60% East / 40% West / 20% BURN + DEMONSLAYING!' },

  // Hyjal Summit (13)
  { raid: 'Hyjal Summit (20m)', num: 1, name: 'Bandalar', wing: 'Gateway (Req 1st)', tags: ['Magic', 'Nature Res'], dispel: 'Magic', keyNote: 'Mandatory gateway boss; cleave Treant waves cleanly without pulling extra patrol.', rw: '/rw [Bandalar] Gateway pull — stack treant waves on off-tank & cleave down before next wave!' },
  { raid: 'Hyjal Summit (20m)', num: 2, name: 'Ancient of Decay', wing: 'Verdant Labyrinth', tags: ['Magic', 'Disease', 'Nature Res', 'Pet-Hazard'], dispel: 'Controlled Disease dispels (NOT instant spam!)', keyNote: 'Disease dispel drops damaging ground pools — move to room perimeter BEFORE calling for disease cleanse; keep pets off rot.', rw: '/rw [Ancient of Decay] DO NOT spam disease dispel in melee! Run to perimeter THEN call cleanse!' },
  { raid: 'Hyjal Summit (20m)', num: 3, name: 'Time-Lost Battalion', wing: 'Southern Peaks', tags: ['Magic', 'Interrupt', 'Dec 16-18 Hotfix'], dispel: 'Magic', keyNote: 'Dec 16–18 nerfed: Vaelorian -40% HP & Boulder Toss -60% damage. Sequential 3-commander kill order.', rw: '/rw [Time-Lost Battalion] Sequential commanders — interrupt casters & dodge Boulder Toss cleanly!' },
  { raid: 'Hyjal Summit (20m)', num: 4, name: 'Sylvestris Dusksong', wing: 'Southern Peaks', tags: ['Split Cleave'], dispel: 'None (Shared-HP duo)', keyNote: 'Shared-HP Huntress + Stormwraith duo; watch lightning lines & ranged spread.', rw: '/rw [Sylvestris] Shared-HP duo! Keep tanks angled, ranged spread 8yds for Stormwraith arcs!' },
  { raid: 'Hyjal Summit (20m)', num: 5, name: 'Old Gloomlurker', wing: 'The Undergrove', tags: ['Threat Reset'], dispel: 'None (Fog + Threat Swap)', keyNote: 'Fog reduces visibility; separate adds & hold DPS 2s on threat-reset swaps. Drops 7-spec Wand of Forgotten Wails.', rw: '/rw [Old Gloomlurker] Separate adds from boss in fog! Watch threat meter on every swap!' },
  { raid: 'Hyjal Summit (20m)', num: 6, name: 'Gharalis the Abyssal', wing: 'The Undergrove', tags: ['Magic', 'Nature Res'], dispel: 'Magic', keyNote: 'Submerged pearl summon; kite cleanly around acid platforms.', rw: '/rw [Gharalis] Kite smoothly along dry platforms — zero standing in acid pools!' },
  { raid: 'Hyjal Summit (20m)', num: 7, name: 'Kathris the Haunted', wing: 'The Undergrove End', tags: ['Curse', 'Interrupt'], dispel: 'Curse (high priority) + Ghost CC', keyNote: 'Tier 1 Shoulders boss + 6-spec Soulrip Staff. Save Lust/CDs for 40% burn phase; banish/shackle/kite ghosts.', rw: '/rw [Kathris] DECURSE FAST! CC/kite ghosts & save all cooldowns for the 40% BURN phase!' },
  { raid: 'Hyjal Summit (20m)', num: 8, name: 'Anara Chillwind', wing: 'Frozen Summit', tags: ['Frost Res', 'Dec 16-18 Hotfix'], dispel: 'None (Strict 2:25 Singularity)', keyNote: 'Dec 18 fix: Stay strictly inside chamber boundary or boss resets! Drops 10-spec Moonsplitter Cord.', rw: '/rw [Anara] 2:25 SINGULARITY CHECK! Stay INSIDE chamber boundary (Dec 18 reset fix) & dodge Starfall!' },
  { raid: 'Hyjal Summit (20m)', num: 9, name: 'Elder Minderel', wing: 'Frozen Summit', tags: ['Magic', 'Interrupt', 'Dec 16-18 Hotfix'], dispel: 'Magic + Strict Interrupts', keyNote: 'Dec 18 note: Watch Ala\'ro heal-trigger timing & assign dedicated kickers so heals never land.', rw: '/rw [Elder Minderel] Dedicated kick team on heal triggers! Watch Ala\'ro link & dispel magic fast!' },
  { raid: 'Hyjal Summit (20m)', num: 10, name: 'Tracker Stillwind', wing: 'Outer Summit', tags: ['Knockback'], dispel: 'None (Back to cliff wall!)', keyNote: 'Tier 1 Boots boss; position backs away from cliff edge & clear traps before Multi-Shot.', rw: '/rw [Stillwind] BACKS TO INNER WALL — zero cliff knockoffs! Spread for Multi-Shot & clear traps!' },
  { raid: 'Hyjal Summit (20m)', num: 11, name: 'Council of Thorns', wing: 'Inner Summit', tags: ['Interrupt', 'Dec 16-18 Hotfix'], dispel: 'Magic / Barkskin Swaps', keyNote: 'Dec 18 fix: Keep all 4 druids 20+ yds apart inside chamber bounds — kiting outside triggers instant reset!', rw: '/rw [Council of Thorns] 20+ YDS SEPARATION INSIDE CHAMBER! Swap off Barkskin & never pull outside bounds!' },
  { raid: 'Hyjal Summit (20m)', num: 12, name: 'Nythus the Dreambound', wing: 'Inner Summit', tags: ['Nature Res', 'Dec 16-18 Hotfix'], dispel: 'Magic / Rootburn Breaks', keyNote: 'Dec 16–18 nerfed (-20% HP, -25% melee, Crushing Brambles tuned). Legendary Taldramir Stage 1; full burn on +100% Dreamless window.', rw: '/rw [Nythus] Break Rootburn/Brambles fast! Save ALL cooldowns for +100% Dreamless burn window!' },
  { raid: 'Hyjal Summit (20m)', num: 13, name: 'The Wild King', wing: 'Pinnacle of the Dream', tags: ['Fear/Tremor', 'Nature Res', 'Dec 16-18 Hotfix'], dispel: 'Fear Ward / Tremor Totem', keyNote: 'Dec 16 Dreamfall nerfed -60%! Tier 1 Chest + 10-spec Thaloruun Crown + Taldramir Finale.', rw: '/rw [The Wild King] Fear Ward + Tremor UP! Call shapeshift transitions & burn cleanly through Dreamfall!' },

  // Onyxia's Lair (1)
  { raid: 'Onyxia\'s Lair (40m)', num: 1, name: "Onyxia (P1 → P2 → P3)", wing: 'Dustwallow Marsh', tags: ['Fear/Tremor', 'Fire Res', 'Dec 16-18 Hotfix'], dispel: 'Fear Ward / Tremor Totem (P3 Bellowing Roar)', keyNote: 'Dec 16 nerfed: -33% P2 Boss HP & -30% Whelp/Guard HP. P1 North Wall anchor, P2 spread 10yds + dodge Deep Breath, P3 5s threat hold!', rw: '/rw [Onyxia] P1 North Wall (zero tail/breath clips) -> P2 Spread 10yds, nuke whelps, dodge Breath -> P3 HOLD DPS 5s + Tremor/Fear Ward!' }
];

const payload = {
  generatedAt: '2026-12-27',
  build: '1.60.1.71619',
  totalSpecs: specList.length,
  totalUniqueRaidBisItems: lootMatrix.length,
  specs: specList,
  lootMatrix,
  graphedCeilings,
  consumableBenchmarks,
  bossDispelMatrix
};

const outPath = path.join(ROOT, 'js', 'data', 'endgame-intelligence-data.js');
const js = `/**
 * World of Warcraft: Forever — Level 60 Endgame Intelligence Dataset
 * Generated by scripts/build-endgame-intelligence.mjs from bis-60-data.js,
 * undermine-reals-data.js, market-data.js, vendors-data.js, and Tier 1 boss data.
 * Build 1.60.1.71619 · Dec 27, 2026.
 */
(function () {
  'use strict';
  if (typeof window !== 'undefined') {
    window.WOW_ENDGAME_INTEL = ${JSON.stringify(payload)};
  }
})();
`;
fs.writeFileSync(outPath, js, 'utf8');
console.log(`✓ Wrote ${path.relative(ROOT, outPath)} (${(Buffer.byteLength(js) / 1024).toFixed(1)} KB): ${lootMatrix.length} Raid BiS items across ${specList.length} specs, ${graphedCeilings.length} Graphed ceilings, ${Object.keys(consumableBenchmarks).length} consumes, ${bossDispelMatrix.length} bosses`);
