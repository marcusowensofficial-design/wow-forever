/**
 * World of Warcraft: Forever — PvP Hub Dataset (Honor 3.0, Rank Gear & 12.0 PvP Macros)
 * Pure Data Layer — Loaded under index.html Data Layer
 */
(function () {
  'use strict';

  window.WOW_PVP_HUB_DATA = {
    honorCap: 25000,
    maxRankRp: 24750,
    rankGear: [
      { rank: 7, tier: 'Rare Set', name: 'Knight-Lieutenant / Blood Guard Boots & Gloves', slots: 'Hands, Feet', cost: '4,500 Honor ea', notes: 'Strong pre-raid PvP stamina + class 2pc set bonus (+20 Stam / +23 SP / +40 AP).' },
      { rank: 8, tier: 'Rare Set', name: 'Knight-Captain / Legionnaire Chest & Legs', slots: 'Chest, Legs', cost: '6,000 Honor ea', notes: 'Completes 4pc Rare PvP bonus (major utility CD reductions like Blink, Intercept, Gouge, HoJ).' },
      { rank: 10, tier: 'Rare Set', name: 'Lieutenant Commander / Champion Helm & Shoulders', slots: 'Head, Shoulders', cost: '6,500 Honor ea', notes: 'Completes 6pc Rare PvP set — competitive with Tier 1 raid gear for high-stamina PvP.' },
      { rank: 11, tier: 'Epic Mount', name: 'Black War Steed / Black War Wolf / War Raptor / Kodo / Ram / Tiger', slots: '100% Ground Mount', cost: '90g + 8,000 Honor', notes: 'Fastest affordable 100% riding mount unlock without paying 900g faction mount price.' },
      { rank: 12, tier: 'Epic Set', name: 'Marshal / General Gloves, Boots & Legs', slots: 'Hands, Feet, Legs', cost: '12,000 Honor ea', notes: 'iLvl 71 Epic PvP pieces with heavy Stamina + Crit/Hit budgets.' },
      { rank: 13, tier: 'Epic Set', name: 'Field Marshal / Warlord Helm, Shoulders & Chest', slots: 'Head, Shoulders, Chest', cost: '15,000 Honor ea', notes: 'Full 6pc Epic PvP set — BiS survivability & burst for Battlegrounds and World PvP.' },
      { rank: 14, tier: 'Epic Weapons', name: 'Grand Marshal / High Warlord Weapons & Shields', slots: '1H, 2H, Ranged, Staff, Shield', cost: '18,000–25,000 Honor', notes: 'Endgame iLvl 73–78 weapons — top-tier PvP & competitive Tier 1 PvE weapons.' }
    ],
    worldPvpHotspots: [
      { zone: 'Mount Hyjal & Barrow Deeps Entrances', level: '60', desc: 'Primary Tier 1 raid chokepoint; control the Fallen Warden spirit path and Nordrassil bridge.' },
      { zone: 'Blackrock Mountain', level: '52–60', desc: 'Constant skirmishes around BRD/UBRS/LBRS chains and Tier 0.5 dungeon groups.' },
      { zone: 'Winterspring & Everlook', level: '55–60', desc: 'Rich Thorium, Black Lotus, and Barrow Deeps southern entrance gank routes.' },
      { zone: 'Zephras Isle & The Riverglades', level: '15–45', desc: 'High-traffic Classic+ leveling hubs and rare spawn contest zones.' }
    ],
    classMacros: {
      warrior: {
        spec: 'Arms PvP (31/20/0 · 3/3 Iron Will)',
        matchups: 'Use 3/3 Iron Will (-15% Stun/Fear) vs Rogues/Priests; keep Piercing Howl on kiters; Spell Reflect/Pummel swaps on casts.',
        macros: [
          { name: 'Charge / Intercept Smart Gap Closer', code: '#showtooltip\n/cast [combat] Berserker Stance; Battle Stance\n/cast [combat] Intercept; Charge\n/cast Hamstring' },
          { name: 'Shield Bash / Pummel Interrupt', code: '#showtooltip Pummel\n/cast [stance:1/2] Berserker Stance\n/cast [@focus,harm,nodead][] Pummel' }
        ]
      },
      paladin: {
        spec: 'Holy / Shockadin PvP (Post-Dec 15 +100% Holy Shock)',
        matchups: 'Use Infusion of Light (no charges, -1s Holy Light) after Holy Shock crits; Cleanse roots/CC instantly; Blessing of Freedom on melee.',
        macros: [
          { name: 'Mouseover Blessing of Freedom', code: '#showtooltip Blessing of Freedom\n/cast [@mouseover,help,nodead][help][@player] Blessing of Freedom' },
          { name: 'Focus Hammer of Justice', code: '#showtooltip Hammer of Justice\n/cast [@focus,harm,nodead][] Hammer of Justice' }
        ]
      },
      hunter: {
        spec: 'MM / Survival PvP (Trap + Scatter Control)',
        matchups: 'Maintain 36–41yd range vs casters; Scatter → Feign Death → Freezing Trap cleanly resets melee pressure.',
        macros: [
          { name: 'Feign Death + Freezing Trap', code: '#showtooltip Freezing Trap\n/petpassive\n/stopattack\n/cast [combat] Feign Death\n/cast Freezing Trap' },
          { name: 'Mouseover Scatter Shot', code: '#showtooltip Scatter Shot\n/cast [@mouseover,harm,nodead][] Scatter Shot' }
        ]
      },
      rogue: {
        spec: 'Subtlety Hemo / Death Mark PvP',
        matchups: 'Pool energy before Kidney Shot + Death Mark burst; Gouge/Blind trinkets cleanly; Premeditation openers.',
        macros: [
          { name: 'Mouseover Blind (No Target Drop)', code: '#showtooltip Blind\n/cast [@mouseover,harm,nodead][@focus,harm,nodead][] Blind' },
          { name: 'Spammable Sap Nearest Enemy', code: '#showtooltip Sap\n/cleartarget\n/targetenemyplayer\n/cast Sap' }
        ]
      },
      priest: {
        spec: 'Discipline / Shadow PvP (Post-Dec 15 +100% Penance & Self-PI)',
        matchups: 'Power Infusion now buffs BOTH you and your target (incl. PW:S); Soul Warding (-60% PW:S mana) makes Disc a premier BG flag healer.',
        macros: [
          { name: 'Power Infusion (Focus or Self)', code: '#showtooltip Power Infusion\n/cast [@focus,help,nodead][@player] Power Infusion' },
          { name: 'Mouseover Dispel Magic', code: '#showtooltip Dispel Magic\n/cast [@mouseover,exists,nodead][] Dispel Magic' }
        ]
      },
      shaman: {
        spec: 'Elemental / Resto PvP (8s Riptide CD)',
        matchups: 'Grounding Totem eats Polymorph/Death Coil/Pyroblast; Earth Shock Rank 1 for cheap interrupts; 8s Riptide keeps mobile BGs topped.',
        macros: [
          { name: 'Rank 1 Focus Earth Shock Interrupt', code: '#showtooltip Earth Shock\n/stopcasting\n/cast [@focus,harm,nodead][] Earth Shock(Rank 1)' },
          { name: 'Grounding + Purge Swap', code: '#showtooltip Grounding Totem\n/stopcasting\n/cast Grounding Totem' }
        ]
      },
      mage: {
        spec: 'Frost / Arcane-Fire Shatter PvP (Dec 22 Buffs)',
        matchups: 'Counterspell healers at 30%; Sheep off-targets on DR; Arcane Wrath (+19%) / Fireball (+13%) punish unprotected flag carriers.',
        macros: [
          { name: 'Stopcast Focus Counterspell', code: '#showtooltip Counterspell\n/stopcasting\n/cast [@focus,harm,nodead][] Counterspell' },
          { name: 'Ice Block / Cancelblock Toggle', code: '#showtooltip Ice Block\n/stopcasting\n/cancelaura Ice Block\n/cast Ice Block' }
        ]
      },
      warlock: {
        spec: 'SL / Soul Link or Destruction PvP',
        matchups: 'Spell Lock via Felhunter on healer casts; Devour Magic offensive/defensive; Curse of Tongues shuts down casters.',
        macros: [
          { name: 'Focus Fear + Curse of Tongues', code: '#showtooltip Fear\n/cast [@focus,harm,nodead][] Fear' },
          { name: 'Felhunter Spell Lock (Focus)', code: '#showtooltip Spell Lock\n/cast [@focus,harm,nodead][] Spell Lock' }
        ]
      },
      druid: {
        spec: 'Resto / Feral Flag Carrier PvP',
        matchups: 'Powershift breaks every root/slow; Bear Form + Frenzied Regen holds flag rooms; Entangling Roots stops melee peelers.',
        macros: [
          { name: 'Travel Form Powershift (Break Roots)', code: '#showtooltip Travel Form\n/cast !Travel Form' },
          { name: 'Mouseover Abolish Poison / Remove Curse', code: '#showtooltip Remove Curse\n/cast [@mouseover,help,nodead][@player] Remove Curse' }
        ]
      }
    }
  };
})();
