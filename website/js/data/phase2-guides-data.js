/**
 * World of Warcraft: Forever — Phase 2 Essential Guides Dataset
 * Adds the dedicated Skyborne Race & Zephras Isle 1–12 Guide and the Master
 * 1–60 Leveling Route & Dungeon Checkpoints Guide into window.WOW_TOOLS_DATA.guides.
 */
(function () {
  'use strict';

  const EXTRA_GUIDES = [
    {
      id: 'guide-skyborne-race',
      pinned: 2,
      pinLabel: 'New Race',
      added: '2026-12-27',
      title: 'Skyborne Race Guide: Racials, Classes & Zephras Isle 1–12 Walkthrough',
      category: 'Leveling & Quests',
      source: 'Live Client Build 1.60.1.71619 · Zephras Isle Verification',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/ability_druid_flightform.jpg',
      summary: 'Complete guide to WoW Forever\'s playable Skyborne race: standardized 2 Active + 2 Passive racial toolkit, eligible classes (Warrior, Hunter, Rogue, Druid, Mage, Shaman), faction choice at Level 12, and Zephras Isle quest route.',
      content: `### Overview: The Skyborne in WoW Forever

The **Skyborne** are World of Warcraft: Forever's signature playable race, starting on the floating archipelago of **Zephras Isle** before pledging allegiance to either the **Alliance** or the **Horde** upon completing the Level 1–12 story arc.

---

### Eligible Classes & Roles

| Class | Primary Roles | Why Skyborne Shines |
|---|---|---|
| **Warrior** | Tank / Melee DPS | High mobility utility and outdoor traversal on Zephras & Hyjal cliffs |
| **Hunter** | Ranged / Melee Survival | Seamless kiting and terrain disengagement with aerial slow-fall utility |
| **Rogue** | Melee DPS / PvP | Escape vertical terrain in World PvP and Battlegrounds |
| **Druid** | Tank / Healer / DPS | Dual-faction Druid option with seamless movement synergy |
| **Mage (High Order)** | Ranged DPS | Authentic Skyborne arcane lineage with crisp AoE leveling |
| **Shaman (Windshaper)** | Healer / Melee / Caster | Elemental & Enhancement wind-aspect synergy |

---

### Standardized 2 Active + 2 Passive Racial Toolkit

WoW Forever standardizes every race to **2 Active + 2 Passive** racials (obsolete Classic weapon-skill racials were permanently removed):
- **Walk on Air (Active):** Brief levitation / controlled glide across chasms and cliff drops — massive safety net on Hardcore realms and outdoor farming routes.
- **Skysight / Read Leyline (Active):** Reveals hidden leyline surges, nearby resource nodes, and tactical stealth/exploration cues across Azeroth.
- **Passive Toolkit:** Balanced secondary combat and resistance passives tuned to stay competitive with Human, Orc, Troll, Dwarf, and Undead without forcing a single mandatory PvE race.

---

### Zephras Isle 1–12 Leveling Checkpoints

1. **Levels 1–5 (Starter Aerie):** Complete the introductory class quests and learn your core primary professions early (grab Herbalism/Mining or Skinning immediately for easy silver).
2. **Levels 6–9 (Skyward Terraces):** Clear the local rare spawns (check the **Interactive World Atlas Map** for Zephras Isle spawn pins) and pick up green weapon upgrades before crossing to the lower terraces.
3. **Levels 10–12 (Faction Allegiance Finale):** Complete the Zephras Isle climax questline to choose **Alliance** (routes to Stormwind/Darkshore) or **Horde** (routes to Orgrimmar/The Barrens), then jump directly into **Hall of Thanes (Lv 14)** or **Ragefire Chasm / Deadmines**.`
    },
    {
      id: 'guide-leveling-1-60-master',
      pinned: 3,
      pinLabel: '1–60 Route',
      added: '2026-12-27',
      title: '1–60 Master Leveling Route: Classic+ Zones, 10 New Dungeons & Hardcore Safety',
      category: 'Leveling & Quests',
      source: 'Live Build 1.60.1.71619 · ForeverDB Quest & Dungeon Curve',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_map_01.jpg',
      summary: 'End-to-end 1–60 leveling roadmap integrating WoW Forever\'s anti-dungeon-spam XP curve, Cozy Sleeping Bag (+3% stacking XP), all 10 new Classic+ dungeons, Zephras Isle, The Riverglades, and Mount Hyjal.',
      content: `### Core WoW Forever Leveling Rules (Build 1.60.1.71619)

- **Anti-Dungeon-Spam Curve:** Repeatedly grinding the same dungeon yields diminished XP; running each of the **35 dungeon wings once for its dungeon quests** is the fastest XP/hour in the game.
- **Cozy Sleeping Bag:** Unlock at Level 10–15 in Westfall or The Barrens for a stacking **+3% kill XP** buff.
- **Camping Buffs (Dec 18 QoL):** Campfire buffs now pause instead of disappearing when overlapped by temporary buffs.
- **Dual Specialization (Level 40, 50g):** Unlock a Tank/Healer off-spec at 40 to guarantee instant dungeon invites from 40–60.

---

### 1–60 Bracket-by-Bracket Roadmap

| Bracket | Alliance Zones | Horde Zones | Must-Run Dungeons (1x Quest Clear) |
|---|---|---|---|
| **1–12** | Elwynn / Dun Morogh / Teldrassil / Zephras Isle | Durotar / Tirisfal / Mulgore / Zephras Isle | None (grab professions + Sleeping Bag prep) |
| **12–20** | Westfall → Loch Modan → Darkshore | The Barrens → Silverpine Forest | **Hall of Thanes (14)**, RFC (14), **Ruins of Lordaeron (18)**, Deadmines (18), WC (18) |
| **20–30** | Redridge → Duskwood → Wetlands → Ashenvale | Stonetalon → Ashenvale → Hillsbrad → 1k Needles | SFK (22), BFD (24), Stockade (24), **Excavation Site: Wetlands (29)**, Gnomeregan (29), RFK (30) |
| **30–40** | **The Riverglades** → STV → Arathi → Desolace | **The Riverglades** → STV → Arathi → Desolace | **City of Dalaran (31)**, SM GY/Lib/Arm/Cath (30–39), **The Drowned City (36)**, RFD (38) |
| **40–50** | Tanaris → Feralas → Hinterlands → Searing Gorge | Tanaris → Feralas → Hinterlands → Badlands | Uldaman (41), Zul'Farrak (44), **Krol'dok Stronghold (44)**, Maraudon (46), **Alcaz Prison (48)** |
| **50–60** | **Mount Hyjal** → Un'Goro → Felwood → WPL/EPL → Winterspring | **Mount Hyjal** → Un'Goro → Felwood → WPL/EPL → Winterspring | Sunken Temple (50), BRD (52), **Blackmaw Hold (56)**, **Shaper's Terrace (58)**, LBRS/UBRS/DM/Scholo/Strat (56–60) |

---

### Hardcore & Self-Found Safety Checkpoints (Patch 1.60.2 PTR)

- **Over-level elite caves by +2 to +3 levels** and always verify exit paths before entering enclosed subzones in *The Riverglades* and *Mount Hyjal*.
- Keep **First Aid** maxed (crafts standard healing potions on Hardcore realms) and always carry **Target Dummies** or **Swiftness Potions**.
- Check the **1–60 Weapon Progression** tab every 4–6 levels — upgrading your weapon is the single biggest survival and kill-speed jump for melee and hunters.`
    }
  ];

  if (typeof window !== 'undefined' && window.WOW_TOOLS_DATA && Array.isArray(window.WOW_TOOLS_DATA.guides)) {
    for (const g of EXTRA_GUIDES) {
      if (!window.WOW_TOOLS_DATA.guides.some(existing => existing.id === g.id)) {
        window.WOW_TOOLS_DATA.guides.unshift(g);
      }
    }
  }
})();
