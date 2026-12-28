/**
 * World of Warcraft: Forever — Community Addon Ecosystem & 12.0 Engine Compatibility Directory
 * Pure Data Layer — Loaded under index.html Data Layer
 */
(function () {
  'use strict';

  window.WOW_COMMUNITY_ADDONS_DATA = {
    engineNote: 'WoW Forever runs on the Camelot 12.0 (Interface 16001) client with in-combat secret-value disarmament. Traditional WeakAuras combat solvers are disabled in combat — use Blizzard\'s Native Cooldown Manager + zero-taint 16001 addons below.',
    categories: ['All', 'Questing & Maps', 'Raids & Combat', 'Economy & Bags', 'Unit Frames & UI'],
    addons: [
      { name: 'Questie (Forever 16001)', category: 'Questing & Maps', compat: '16001 Ready', desc: 'Map quest pins, hub clustering, and objective tracking updated for Zephras Isle, Riverglades, and Mount Hyjal.', url: 'https://www.curseforge.com/wow/addons/questie' },
      { name: 'TomTom', category: 'Questing & Maps', compat: '16001 Ready', desc: 'Powers every 1-click /way waypoint button across this site\'s World Atlas, Rares Radar, and Professions routes.', url: 'https://www.curseforge.com/wow/addons/tomtom' },
      { name: 'Deadly Boss Mods (DBM) / BigWigs', category: 'Raids & Combat', compat: '12.0 Adapted', desc: 'Encounter phase timers and audio alerts adapted for Barrow Deeps, Hyjal Summit, Umbrinoth, and Onyxia under 12.0 rules.', url: 'https://www.curseforge.com/wow/addons/deadly-boss-mods' },
      { name: 'Details! / Native Damage Meter', category: 'Raids & Combat', compat: '12.0 Adapted', desc: 'DPS/HPS breakdowns, death recaps, and interrupt logs compatible with Forever\'s 12.0 combat log boundary.', url: 'https://www.curseforge.com/wow/addons/details' },
      { name: 'Auctionator', category: 'Economy & Bags', compat: '16001 Ready', desc: 'Fast posting, undercut scanning, and shopping lists — pairs cleanly alongside ForeverMarket.', url: 'https://www.curseforge.com/wow/addons/auctionator' },
      { name: 'Baganator / BetterBags', category: 'Economy & Bags', compat: '16001 Ready', desc: 'Categorized single-frame bags and bank search with instant reagent & Tier 0.5/T1 token filtering.', url: 'https://www.curseforge.com/wow/addons/baganator' },
      { name: 'AtlasLoot Classic+', category: 'Raids & Combat', compat: '16001 Ready', desc: 'Quick reference for Classic & Forever dungeon loot, PvP ranks, and faction reputation rewards.', url: 'https://www.curseforge.com/wow/addons/atlaslootclassic' },
      { name: 'Leatrix Plus & Leatrix Maps', category: 'Unit Frames & UI', compat: '16001 Ready', desc: 'Auto-sell junk, auto-repair, faster looting, and revealed fog-of-war maps with dungeon entrances.', url: 'https://www.curseforge.com/wow/addons/leatrix-plus-classic' },
      { name: 'Cell / Clique', category: 'Unit Frames & UI', compat: '12.0 Adapted', desc: 'Zero-taint click-casting and clean raid frames for Holy Paladins, Disc/Holy Priests, and Resto Shamans/Druids.', url: 'https://www.curseforge.com/wow/addons/clique' },
      { name: 'Blizzard Native Cooldown Manager', category: 'Unit Frames & UI', compat: 'Built-In (12.0)', desc: 'Replaces combat WeakAuras: open Esc → Edit Mode → Cooldown Manager to track procs, DoTs, and major CDs with 0 taint.', url: '#systems' }
    ],
    waMigrationSteps: [
      'Open Esc → Edit Mode → enable Essential Cooldowns, Utility Cooldowns, and Tracked Buffs bars.',
      'Move your class proc alerts (Infusion of Light, Clearcasting, Windfury/Seal Twist, Nightfall) into the center HUD lane.',
      'Replace out-of-combat WeakAuras (raid buff checks, loot/wishlist, gold tracking) with zero-taint 16001 addons like ForeverBlessings, ForeverLiquid, and ForeverDungeonJournal.'
    ]
  };
})();
