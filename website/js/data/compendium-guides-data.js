/**
 * World of Warcraft: Forever — Endgame Compendium Guides Data
 * Pure Data Layer containing 4 high-impact Classic+ Level 60 reference guides:
 *   1. PvP & Battlegrounds Master Playbook (Darkspear Islands, Battle for Gilneas, Honor 3.0 & Rewards)
 *   2. World Buffs, Camping Buffs & Raid Stacking Rules (Exact Forever Matrix)
 *   3. Iconic Class Quests & Epic Level 60 Mounts (Forsaken Charger, Charger, Dreadsteed & Class Chains)
 *   4. Forever-Original Reputations Farming Compendium (Guardians of Hyjal, The Watchers, Nightclaw Druids & More)
 *
 * All quartermaster coordinates, camping mutual-exclusion rules, battleground objectives, and item IDs
 * are verified against this site's datamined datasets (reputation-data.js, camping-matrix-data.js,
 * battlegrounds-data.js, item-database-data.js) and Patch 1.60.1 live realms.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const g = (id, label) => `[${label}](#guides/${id})`;
  const it = (id, name) => `[${name}](https://www.wowhead.com/forever/item=${id})`;

  // =========================================================================
  // 1. PvP & Battlegrounds Master Playbook (Honor 3.0 + Custom BGs)
  // =========================================================================
  const PVP_PLAYBOOK = {
    id: 'guide-pvp-battlegrounds-hub',
    pinned: 3,
    pinLabel: 'PvP 60',
    category: 'PvP & Tournaments',
    title: 'PvP & Battlegrounds Master Playbook: Darkspear Islands, Battle for Gilneas & Honor 3.0',
    source: 'WoW Forever Honor 3.0 Rules · battlegrounds-data.js · reputation-data.js',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/achievement_pvp_h_14.jpg',
    summary: 'Complete Level 60 PvP guide for WoW Forever: Honor Points (25k cap) vs Rank Points (Ranks 1–14), tactical playbooks for Darkspear Islands (15v15) and Battle for Gilneas (10v10), Classic BG tweaks, and PvP quartermasters.',
    content: `### Overview: Honor 3.0 in WoW Forever

WoW Forever replaces 2005's cutthroat server-standing decay grind with a decoupled **two-currency system (Honor 3.0)**:

| Currency | Cap / Scope | How It Works |
|---|---|---|
| **Honor Points** | **25,000 cap** (Spendable Currency) | Earned from Honorable Kills, BG completions, Marks of Honor, and PvP quests. Used to buy PvP gear, weapons, mounts, and consumables. **Spending Honor NEVER slows down or lowers your Rank.** |
| **Rank Points** | **Seasonal Weekly Cap** (Ranks 1–14) | Earned through Battlegrounds and weekly/daily PvP quests (*Field of Honor*). Unlocks permanent rank thresholds from **Private/Scout (R1)** to **Grand Marshal/High Warlord (R14)** so you can buy rank-gated gear with Honor Points. |

💡 **Key Takeaway:** Always spend Honor Points before hitting the 25,000 cap—your Rank Point climb tracks separately, and you are no longer competing against 24/7 bracket-breakers on your realm.

---

### Custom Battleground #1: Darkspear Islands (15v15)

Set off the coast of Dustwallow Marsh, **Darkspear Islands** is WoW Forever's flagship 15v15 hybrid map combining **4 static capture points** with a **contested central flag**. First team to **2,000 points** wins (brackets: 30–39, 40–49, 50–59, 60).

| Objective | Type | Map Coords | Tactical Priority |
|---|---|---|---|
| **Camp** | Base | \`42.1, 62.4\` | Home/west node — keep 1 stealth-checker on defense at all times |
| **Ruins** | Base | \`61.2, 62.1\` | Southern contested node — strong sightlines for casters |
| **Abandoned Tower** | Tower | \`61.6, 45.2\` | Key chokepoint & ambush high ground between north/south lanes |
| **Shipwreck Cove** | Base | \`41.5, 43.4\` | Northern flank node — fast bridge rotation to center |
| **Darkspear Flag** | Center Flag | \`51.1, 52.4\` | High-swing bonus points — only run the flag when holding **2+ bases** |

#### Winning 15v15 Rotation
1. **3-Base Lock First, Flag Second:** Secure your natural base + 2 contested nodes before over-committing bodies to the **Darkspear Flag** (\`51.1, 52.4\`). Chasing the flag while holding only 1 base bleeds ticks fast.
2. **Never Leave Nodes Naked:** Assign a **Hunter** (Flare + Pet), **Warlock** (Felhunter), or **Paladin** (Consecration) to sit every owned base against stealth back-caps.
3. **Control the Bridges & Abandoned Tower:** Bottleneck enemy rotations at the bridges around **Abandoned Tower** (\`61.6, 45.2\`) with Frost Novas, Earthbind, and Traps.
4. **Faction Reputation:** Every match awards **Theramore Expeditionary Force** (Alliance, 43 rewards) or **Darkspear Raiders** (Horde, 53 rewards) reputation—pick up the daily/weekly BG quests before queueing!

---

### Custom Battleground #2: Battle for Gilneas (10v10)

**Battle for Gilneas** is a fast-paced **10v10** 3-node resource race (**2,000 resources** to win) built around tight 2-base holds across **Lighthouse**, **Waterworks**, and **Mines**.

#### Core 10v10 Strategy
- **The 2-Base Rule (Waterworks + Home):** Waterworks is the high-value mid-map pivot because its graveyard controls quick reinforcement to either **Lighthouse** or **Mines**. Win the opening 8v8 Waterworks teamfight while 1 defender caps your home node and 1 rogue/druid probes the enemy home node.
- **Spin the Flag, Don't Fight on the Road:** Every extra 6 seconds you delay a Waterworks cap via AoE / dots / Bubble / Ice Block lets your respawning wave arrive from graveyard.
- **Call Inc Counts Fast:** Use crisp callouts (\`"WW inc 3"\`, \`"Mine inc 2"\`) and rotate **only** the exact number needed so you never abandon your second base.

---

### Classic Battlegrounds in Forever (WSG · AB · AV)

| Battleground | Size | Forever Meta & Win Focus |
|---|---|---|
| **Warsong Gulch** | 10v10 | Dedicated Flag Carrier (**Druid** / **Prot-Holy Paladin** — Horde now has **Undead Paladins** with Blessing of Freedom & Bubble!) + 2 healers on offense/defense split. |
| **Arathi Basin** | 15v15 | Hold **Blacksmith + Lumber Mill + Home** (or Farm/Stables triangle). Blacksmith graveyard splits the entire map. |
| **Alterac Valley** | 40v40 | **Call to Arms: AV** weekends yield peak Honor/hour and fast Stormpike / Frostwolf Exalted rewards (${it(19096, 'Frostwolf Advisor\'s Pendant')}, Don Julio's Band, Unstoppable Force). |

---

### PvP Faction Quartermasters & Rewards

| Faction | Side | Verified Quartermaster & Coords | Rewards |
|---|---|---|---|
| **Theramore Expeditionary Force** | Alliance | Bryanna Embreeze (The Barrens \`63.4, 58.7\`) & BG vendors | 43 cataloged items (Darkspear Islands rep) |
| **Darkspear Raiders** | Horde | Bryanna Embreeze (\`63.4, 58.7\`) · Creeg Bothunk (\`65.0, 34.6\`, The Barrens) | 53 cataloged items (Darkspear Islands rep) |
| **Silverwing Sentinels / Warsong Outriders** | A / H | Illiyana Moonblaze (Ashenvale \`61.5, 83.8\`) · Kelm Hargunth (Barrens \`46.7, 8.4\`) | WSG bracers, pants & epics |
| **League of Arathor / The Defilers** | A / H | Samuel Hawke (Arathi \`46.0, 45.4\`) · Rutherford Twing (Arathi \`73.4, 29.9\`) | AB shoulders, belts & boots |
| **Stormpike Guard / Frostwolf Clan** | A / H | Thanthaldis Snowgleam (\`39.5, 81.7\`) · Jekyll Flandring (\`62.8, 59.4\`, Alterac) | AV rings, weapons, off-hands & mounts |

💡 **Related:** Browse every PvP faction reward in the [Reputation Tracker](#codex/reputation) and check BG weekend rotations in the [Events Calendar](#codex/events), plus ${g('guide-darkspear-islands-pvp', 'Darkspear Islands Overview')} and ${g('guide-pvp-ranks', 'Ranks 1–14 Breakdown')}.`
  };

  // =========================================================================
  // 2. World Buffs, Camping Buffs & Raid Stacking Rules
  // =========================================================================
  const BUFF_STACKING = {
    id: 'guide-world-buffs-stacking-rules',
    pinned: 4,
    pinLabel: 'Raid Rules',
    raid: true,
    category: 'Dungeons & Raids',
    title: 'World Buffs, Camping Buffs & Raid Stacking Rules (WoW Forever Reference)',
    source: 'Blizzard Dec 9–18 Hotfixes & Patch 1.60.2 PTR · camping-matrix-data.js · consumables-data.js',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_holy_mindvision.jpg',
    summary: 'Exact stacking rules in WoW Forever: why World Buffs are disabled inside Tier 1 raids, the Dec 18 Camping Buff pause/resume QoL overhaul, complete Camping vs Class Buff exclusion table, 1-hour Elixirs, and 1.60.2 PTR Sundered Armor preview.',
    content: `### 1. World Buffs in WoW Forever: Disabled Inside Raids

Unlike 2019 Classic Era, **WoW Forever removes the World Buff meta from raiding**:

- **Strict Raid Ban:** Every World Buff (*Rallying Cry of the Dragonslayer*, *Warchief's Blessing / Might of Stormwind*, *Songflower Serenade*, *Dire Maul Tribute*, *Darkmoon Faire Sayge fortunes*) carries **"No effect while in a raid instance"** and is **immediately stripped/nullified** upon zoning into **The Barrow Deeps (10m)**, **Hyjal Summit (20m)**, or **Onyxia's Lair (40m)**.
- **Where World Buffs DO Work:** Open-world farming, **5-player dungeons** (Blackmaw Hold, Shaper's Terrace, Strat/Scholo/DM), World PvP, and leveling.
- **Capital-Wide Drops (Dec 9 Hotfix):** World Buff turn-ins now apply globally across **all faction capital cities** (not just Stormwind/Orgrimmar and no longer spamming low-level zones like The Barrens).

---

### 2. Camping Buffs vs. Class Buffs (Exact Mutual-Exclusion Matrix)

WoW Forever's **Camping** profession objects let small groups and 10-man raids cover missing class buffs—**they DO NOT stack with their matching class buff** (verified from \`camping-matrix-data.js\`):

- **✅ Dec 18 Quality-of-Life Overhaul (LIVE):** Camping buffs are **no longer wiped/lost** when you receive an overlapping class buff! Instead, the Camping buff dynamically shifts to **0 value** while the stronger non-camping buff is active and **automatically resumes its full effect** once the class buff expires or is canceled.
- **🔧 Dec 17 Camp Chair Fix:** *Leader of the Pack* and *Moonkin Aura* no longer improperly stack with the *Camp Chair* camping buff.

| Camp Object | Profession | Level 60 Benefit (Sit 1 Min) | Mutually Exclusive With (Does NOT Stack) |
|---|---|---|---|
| **Mana Well** (${it(279956, 'Mana Well')}) | Alchemy | +29 Mana per 5 sec (lvl 54+) | **Blessing of Wisdom** |
| **Sharpening Wheel** (${it(279944, 'Sharpening Wheel')}) | Blacksmithing | +34 Strength (lvl 52+) | **Strength of Earth Totem** |
| **Enchanted Lute** (${it(279976, 'Enchanted Lute')}) | Enchanting | +163 Armor, +7 All Stats, +6 All Res | **Mark of the Wild** |
| **First Aid Kit** (${it(279968, 'First Aid Kit')}) | First Aid | +56 Stamina (lvl 60+) | **Power Word: Fortitude** |
| **Fish Bowl** (${it(279967, 'Fish Bowl')}) | Fishing | +8% All Stats | **Blessing of Kings** |
| **Incense Candle** (${it(279962, 'Incense Candle')}) | Herbalism | Intellect scaling by level | **Arcane Intellect** |
| **Lodestone** (${it(279960, 'Lodestone')}) | Mining | Attack Power scaling by level | **Blessing of Might** |
| **Camp Chair** (${it(279979, 'Camp Chair')}) | Skinning | +2% Spell Critical Strike | **Moonkin Aura** |
| **Faction Banner** (${it(279972, 'Horde Banner')} / ${it(279973, 'Alliance Banner')}) | Tailoring | +32 Spirit (lvl 60+) | **Divine Spirit** |

💡 **10-Man Barrow Deeps Pro Tip:** Missing a Druid, Priest, or Mage in your 10-man comp? Drop an **Expert Campfire Kit** (10 feature slots) outside the instance with an **Enchanted Lute**, **First Aid Kit**, **Fish Bowl**, and **Incense Candle** to plug every missing raid buff without respecing!

---

### 3. What DOES Stack in Tier 1 Raids (Post-Dec 11 Buff)

| Layer | Examples | Stacks With | Forever Notes |
|---|---|---|---|
| **Hyjal Flask** | Flask of Supreme Power / Titans / Distilled Wisdom | Everything (persists through death) | Crafted with Mount Hyjal materials |
| **1-Hour Stat Elixirs** | Mongoose, Giants, Greater Arcane, Shadow Power, Firepower, Fortitude | Flasks + Food + Class Buffs + Weapon Oils | **Dec 11 Hotfix:** All stat elixirs now last **1 full hour**! |
| **Well Fed Food** | Grilled Squid, Nightfin Soup, Blessed Sunfruit, Smoked Desert Dumplings | Flasks + Elixirs + Class Buffs | Check exact AH cost in the [BiS Consumables Cart](#bis) |
| **Weapon Enchants / Oils** | Brilliant Wizard Oil, Brilliant Mana Oil, Dense/Elemental Sharpening Stones, Windfury | Flasks + Elixirs + Food | Note: **Windfury Totem** overwrites MH stones/oils on Horde melee (keep OH stone/oil!) |
| **Protection Potions** | ${it(13457, 'Greater Fire')}, ${it(13458, 'Greater Nature')}, ${it(13456, 'Greater Frost')}, ${it(13459, 'Greater Shadow')}, ${it(13461, 'Greater Arcane')} | Everything (pre-pot 2 min before pull!) | Shares 2-min potion CD with Mana/Health pots |
| **Leveling XP Stack** | **Cozy Sleeping Bag** (+3% XP) + **Camp Tent** (Rested XP) + Food | Stacks cleanly outdoors & in dungeons | Does not affect Level 60 raid throughput |

---

### 4. Raid Buff & Debuff Coverage Checklist (Forever Dual-Faction Parity)

Because WoW Forever includes **Horde Undead Paladins** and **Alliance Dwarf Shamans**, **BOTH factions** can now bring complete Paladin + Shaman utility to every 10-man and 20-man raid:

- **Core Raid Buffs (Must Cover via Class OR Camp):** Power Word: Fortitude, Mark of the Wild, Arcane Intellect, Divine Spirit, Blessing of Kings, Blessing of Might/Salvation/Wisdom, Windfury / Strength of Earth / Grace of Air / Mana Spring Totems, Battle Shout, Trueshot Aura, Leader of the Pack / Moonkin Aura.
- **Core Raid Debuffs:** Sunder Armor (5 stacks) + Faerie Fire + Curse of Recklessness (armor zeroing), Curse of the Elements / Curse of Shadow, Improved Scorch / Winter's Chill / Shadow Weaving, Judgement of Wisdom / Light, Demoralizing Shout + Thunder Clap (boss attack mitigation).
  - **🔮 Patch 1.60.2 PTR Preview — Unified "Sundered Armor":** On the 1.60.2 PTR, Warrior *Sunder Armor* and Rogue *Expose Armor* are merged into one shared 5-stack debuff (**Sundered Armor**), permanently ending Classic Warrior/Rogue armor-debuff overwrites!
- **Resistance Coverage:** **Nature Resistance Totem / Aspect of the Wild** (mandatory for Hyjal Summit), **Frost Resistance Aura / Totem** (Barrow Deeps Well of Sorrow & Anara Chillwind), **Fire Resistance Aura / Totem** (Onyxia's Lair), **Shadow Protection** (Priest buff for Kathris & Barrow Deeps).

💡 Plan your exact 10m/20m roster coverage in the [Raid Comp Builder](#tracker) and review boss-specific consumables in ${g('guide-tier1-raid-consumables', 'Tier 1 Raid Consumables')}.`
  };

  // =========================================================================
  // 3. Iconic Class Quests & Epic Level 60 Mounts
  // =========================================================================
  const CLASS_MOUNTS_QUESTS = {
    id: 'guide-class-mounts-epic-quests',
    pinned: 6,
    pinLabel: 'Class Chains',
    category: 'Classes & Specs',
    title: 'Iconic Class Quests & Epic Level 60 Mounts: Forsaken Charger, Charger, Dreadsteed & Epics',
    source: 'WoW Forever Class Rules · forever-quests-data.js · topic-guides-data.js',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/ability_mount_charger.jpg',
    summary: 'Complete Level 40 & 60 class mount walkthroughs (Horde Undead Paladin Forsaken Charger, Alliance Charger, Warlock Dreadsteed of Xoroth), plus Level 60 epic class questlines and essential 30–60 class milestones.',
    content: `### Overview: Class Mounts & Epic Chains at Level 60

At Level 60, standard Journeyman Riding + swift mount costs roughly **1,000–1,200g** before faction discounts. **Paladins (both Alliance and Horde Undead!)** and **Warlocks** bypass much of that raw gold sink via iconic epic class mount questlines—and WoW Forever streamlines riding-skill integration upon completion.

---

### 1. Paladin Epic Mount: Alliance Charger & Horde **Forsaken Charger** (Level 60)

In WoW Forever, **Paladin is a true dual-faction class**—**Horde Undead Paladins** complete the Forsaken parallel chain for their exclusive **Forsaken Charger** (100% speed), while Alliance Human/Dwarf Paladins complete the Silver Hand **Charger** chain.

| Stage | Objective / Location | Key Materials & Tips |
|---|---|---|
| **Level 40 Free Mount** | Train **Summon Warhorse** / **Summon Forsaken Warhorse** at your Paladin trainer | Zero mount gold required at Level 40—saves ~100g immediately! *(Dec 18 hotfix: missed Apprentice Riding can be claimed free from Lord Grayson Shadowbreaker or Danitha Morr!)* |
| **Step 1: Initiation (60)** | Speak to your Paladin Master (**Lord Grayson Shadowbreaker** in Stormwind Cathedral for Alliance; **Undercity Royal Quarter / Tirisfal Paladin Master** for Horde Undead Paladins) | Requires Level 60 + Level 40 Warhorse learned |
| **Step 2: Sanctified Materials** | Gather **6 Arcanite Bars**, **40 Runecloth**, **10 Arthas' Tears**, **5 Stratholme Holy Water** (crates in Stratholme), **1 Azerothian Diamond**, **1 Pristine Black Diamond**, plus vendor-purchased **Arcanite Barding** & **Manna-Enriched Horse Feed** | Buy **Stratholme Holy Water** while farming Undead Strat for Pre-BiS; craft/buy Arcanite Bars early |
| **Step 3: Dire Maul West** | Clear to **Tendris Warpwood** / **Immol'thar** area to cleanse the **Arcanite Barding** and recover the **Ancient Equine Spirit** blessing | Bring a standard 5-man Dire Maul West group |
| **Step 4: Scholomance Finale** | Enter **Scholomance** (Rattlegore's cellar) and activate the **Divination Scryer** to summon 4 waves of Undead Spirits followed by **Death Knight Darkreaver** | **Pro Tip:** Use **Judgement of Wisdom/Light** to match the spirit aura mechanics and bring an off-healer or Paladin stack—multiple Paladins can complete the kill on a single summon! |

💡 See our dedicated ${g('guide-undead-paladin', 'Horde Undead Paladin (Forsaken Crusader) Guide')} for lore, racial synergies (*Will of the Forsaken* + plate healing/tanking), and starter quests.

---

### 2. Warlock Epic Mount: **Dreadsteed of Xoroth** (Level 60)

Starts with **Mor'zul Bloodbringer** at Altar of Storms in Burning Steppes (open to both Alliance and Horde Warlocks; *Dec 18 hotfix: Warlocks who missed free Apprentice Riding at 40 can claim it from Zevrost or Ursula Deline!*):

1. **Rage of Blood & Bell/Wheel/Candle Setup:** Farm **30 Raging Beast's Blood** in Winterspring, then travel to **Jaedenar (Felwood)** to negotiate with **Lord Banehollow** (buy *Shadowy Potion* disguise from **Gorzeeki Wildeyes** so Shadow Council mobs stay friendly).
2. **Materials Checklist:** **35 Black Dragonscales**, **6 Large Brilliant Shards**, **25 Dark Iron Ore**, **3 Arcanite Bars**, **10 Elixirs of Shadow Power**, plus **250g** for the three reusable ritual items (**Bell of Dethmoora**, **Wheel of the Black March**, **Doomsday Candle**).
   - 💰 **Massive Gold Saver:** Only **ONE** Warlock in the party needs the 250g Bell/Wheel/Candle kit! Pay a veteran Warlock 25–50g to bring their kit into Dire Maul West and save ~200g.
3. **Scholomance Imp Delivery:** Clear to the Alchemy Lab near **Ras Frostwhisper** in ${g('guide-dungeon-scholomance', 'Scholomance')} to create the **Parchment** with **J'eevee's Jar**.
4. **Dire Maul West Ritual (Immol'thar Pedestal):** Kill **Immol'thar**, clear the circular room, then drop Bell + Wheel + Candle.
   - **Tactic:** Keep **Banish** & **Enslave Demon** rolling on Dreadguards/Felguards, repair broken ritual items immediately with **Black Lodestone**, then kill **Lord Hel'nurath** and talk to the **Dreadsteed Spirit**!

---

### 3. Iconic Level 50–60 Class Questlines (All 9 Classes)

| Class | Level 50 Sunken Temple Chain | Signature Level 60 / Endgame Class Milestones |
|---|---|---|
| **Warrior** | *A Troubled Spirit* → *Voodoo Feathers* (3 rewards incl. Diamond Flask) | **Whirlwind Weapon** (30+), **Quel'Serrar** (*Foror's Compendium of Dragon Slaying* drop in Dire Maul → heat blade in **Onyxia's Flame Breath** → temper in her corpse!) |
| **Paladin** | *Chillwind Point / Undercity* → *Forging the Mightstone* | **Verigan's Fist** (20+), **Alliance Charger** & **Horde Forsaken Charger** (60), **Quel'Serrar** (Dire Maul + Onyxia) |
| **Hunter** | *The Hunter's Charm* → *The Green Drake* (Devilsaur Eye / Tooth) | **Tome of Tranquilizing Shot** (drops from **Tracker Stillwind** in Hyjal Summit!), Beast Mastery pet taming & **Rhok'delar** classic lineage |
| **Rogue** | *A Simple Request* → *The Azure Key* (Whisperwalk Boots / Ebon Mask) | **Poisons & Thistle Tea** (20+), **Ravenholdt** lockpicking & pickpocket chains |
| **Priest** | *Cenarion Aid* → *Blood of Morphaz* | **Racial Priest Spells** (Fear Ward / Devouring Plague / Starshards), **Taldramir** Healer Legendary Staff (Hyjal Summit: **Nythus → The Wild King**!) |
| **Shaman** | *Elemental Mastery* → *Da Voodoo* | **Alliance Dwarf Shaman** & Horde Earth/Fire/Water/Air Totems (${g('guide-dwarf-shaman-totems', 'Dwarf Shaman Totems')}), **Taldramir** Healer Legendary Staff |
| **Mage** | *Magic Dust* → *Destroy Morphaz* (Glacial Spike / Arcane Crystal) | **Polymorph variants**, **Comprehend Scroll** (${g('guide-mage-comprehension-scrolls', 'Mage Scrolls Guide')}), **Arcane Brilliance** & **Water Rank 7** (Dire Maul East *Hydrospawn* quest!) |
| **Warlock** | *An Imp's Request* → *Trolls of a Feather* | **Succubus / Felhunter / Infernal / Doomguard** quests, **Dreadsteed of Xoroth** (60) |
| **Druid** | *Torwa Pathfinder* → *A Better Ingredient* | **Bear / Aquatic / Cat / Travel / Snake Form** (${g('guide-druid-forms', 'Druid Forms')}), **Swift Flight / Moonglade** chains, **Taldramir** Healer Legendary Staff |

💡 **Deep Dive Links:** See every single Level 50 step in ${g('guide-sunken-temple-class-quests', 'Sunken Temple Class Quests (All 9 Classes)')}, Level 10–30 weapons in ${g('guide-weapon-class-quests', 'Classic+ Class Weapons (10–30)')}, and the full 7-step Legendary Staff guide in ${g('guide-taldramir-legendary', 'Taldramir Legendary Walkthrough')}.`
  };

  // =========================================================================
  // 4. Forever-Original Reputations Farming Compendium
  // =========================================================================
  const FOREVER_REPS = {
    id: 'guide-forever-reputations-farming',
    pinned: 7,
    pinLabel: 'Reputations',
    category: 'Leveling & Quests',
    title: 'Forever-Original Reputations Farming Guide: Guardians of Hyjal, The Watchers, Nightclaw Druids & More',
    source: 'reputation-data.js · tier1-raids-data.js · forever-quests-data.js',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_tabardpvp_01.jpg',
    summary: 'Neutral-to-Exalted farming routes, verified quartermaster coordinates, and top rewards for every custom WoW Forever faction: The Watchers, Guardians of Hyjal, Nightclaw Druids, Powderfuse, Barkskin Burrow, BG factions, and Supply Logistics.',
    content: `### Overview: Priority Forever Factions at Level 60

WoW Forever introduces **13+ custom or newly expanded factions** on top of Classic's reputations. Focus your weekly lockout and open-world time in this priority order:

| Priority | Faction | Side | Verified Quartermaster & Location | Why Farm It |
|---|---|---|---|---|
| **#1 (Raid)** | **The Watchers** | Neutral | **Nelanna Keeneye** — Winterspring (\`52.8, 40.4\`, outside Barrow Deeps) | **19 rewards**: Scaling Epic **Signet Rings** (Friendly → Exalted) + **Honored unlocks Vord'anaar Prison** (Barrow Deeps Bosses 6–8 via *Brooch of the Wardens*!) |
| **#2 (Raid)** | **Guardians of Hyjal** | Neutral | **Rhylin Stonethorn** — Mount Hyjal | **Revered:** *Rousing Seed Pod* (equip two Artisan's tier crafted items); **Exalted:** Tabard & Hyjal Summit progression |
| **#3 (PvP)** | **Theramore Expeditionary Force** / **Darkspear Raiders** | A / H | **Bryanna Embreeze** (Barrens \`63.4, 58.7\`) · **Creeg Bothunk** (Barrens \`65.0, 34.6\`) | **43 Alliance / 53 Horde rewards**: Darkspear Islands PvP gear, rings, cloaks & weapons |
| **#4 (Zone)** | **Nightclaw Druids** | Neutral | **Vayn Moongaze** — Zephras Isle (\`63.8, 36.1\`) | **50 cataloged rewards**: leveling gear, recipes, and unique Zephras cosmetics |
| **#5 (Zone)** | **Barkskin Burrow** | Neutral | **Dala Fairmaw** — Mount Hyjal (\`21.0, 78.4\`) | **10 rewards**: Furbolg camp quests & Mount Hyjal consumables/gear |
| **#6 (Zone)** | **Powderfuse** | Neutral | **Friz Frazzlespark** — The Riverglades (\`77.1, 52.9\`) | **6 rewards**: Goblin engineering/trade rewards tied to Powderfuse Port & Riverglades |
| **#7 (Supply)** | **Azeroth Commerce Authority** / **Durotar Supply & Logistics** | A / H | **Tamelyn Aldridge** (Redridge \`10.6, 71.4\`) · **Gishah** (Barrens \`49.4, 29.4\`) | Waylaid Supply Crate turn-ins — fast early bags, recipes & leveling gear |

---

### 1. The Watchers (Barrow Deeps — Mandatory for Vord'anaar Unlock!)

- **How to Farm:** Clear all 5 open **Barrow Deeps (10-Player)** bosses & trash weekly, and turn in **Unsullied Owl Statuettes** to **Nelanna Keeneye** (\`52.8, 40.4\` Winterspring).
- **Honored Milestone (Unlocks Bosses 6–8):** Combine all 5 boss *Corrupted Shards* into a **Corrupted Gemstone**, buy **Intricate Filigree** from Nelanna at **Honored**, and craft the **Brooch of the Wardens** (+2 Arcanite Bars, +1 Greater Eternal Essence) to unseal *Vord'anaar Prison*!
- **Exalted Payoff:** Your scaling **Watchers Signet** upgrades at Friendly, Honored, Revered, and Exalted into a top-tier Level 60 epic raid ring for DPS, Tanks, and Healers.

---

### 2. Guardians of Hyjal & Barkskin Burrow (Mount Hyjal)

- **Guardians of Hyjal:** Complete the Mount Hyjal storyline quests (${g('guide-zone-mount-hyjal', 'Mount Hyjal Zone Guide')}) and clear **Hyjal Summit (20-Player)** weekly. Target **Revered** first if your profession uses Artisan's tier gear (*Rousing Seed Pod*).
- **Barkskin Burrow:** Located in southwestern Mount Hyjal around \`21.0, 78.4\`. Starts Hostile—complete the initial furbolg peace/aid quests near Barkskin Burrow to flip Neutral and unlock **Dala Fairmaw's** 10 faction rewards.

---

### 3. Nightclaw Druids (Zephras Isle) & Powderfuse (Riverglades)

- **Nightclaw Druids (50 Rewards):** Sweep the **129 Zephras Isle quests** in ${g('guide-zephras-isle-zone', 'Zephras Isle Zone Guide')} and check **Vayn Moongaze** (\`63.8, 36.1\`) as you cross Friendly, Honored, and Revered—this is one of the deepest non-raid vendor tables in Forever.
- **Powderfuse (6 Rewards):** Take the Steamwheedle sea route from Tanaris to **Powderfuse Port** in ${g('guide-zone-riverglades', 'The Riverglades')} and run the Powderfuse Port & Farholde quest hubs to unlock **Friz Frazzlespark** (\`77.1, 52.9\`).

---

### 4. Darkspear Islands PvP Reps & Supply Logistics

- **Theramore Expeditionary Force (Alliance) / Darkspear Raiders (Horde):** Queue **Darkspear Islands (15v15)** continuously on **Call to Arms: Darkspear Islands** weekends (see ${g('guide-pvp-battlegrounds-hub', 'PvP Playbook')}). Turn in Marks of Honor and complete BG quests for huge rep spikes.
- **Azeroth Commerce Authority / Durotar Supply & Logistics:** Fill **Waylaid Supply Crates** dropped across leveling dungeons and open-world mobs—see exact turn-in math in ${g('guide-supply-crates-rep', 'Supply Crate Rep Math')} and ${g('guide-merchants-favor', 'Merchant\'s Favor Overview')}.

---

### 5. Emerging & Lore Factions in Client Data

Client faction tables also track **Emerald Wardens**, **Bolder'ok Clan** (Horde), **High Order** (Alliance), and **Windshapers** (Horde). Their vendor reward tables currently list 0 active items in Build 1.60.1—we track them live in the [Reputation Tracker](#codex/reputation) and will publish full farm routes the moment Blizzard activates their quartermasters!

💡 **Don't Forget Classic Endgame Reps:** Pair your Forever grind with ${g('guide-shendralar-reputation', 'Shen\'dralar (Dire Maul Arcanums)')}, ${g('guide-craftsmans-writs', 'Craftsman\'s Writs (Argent Dawn)')}, and ${g('guide-undermine-reals-rep-priority', 'Undermine Reals & Rep Priority')}.`
  };

  // =========================================================================
  // 5. Editorial: Tier 1 Raid DPS Meta, Warcraft Logs & Class Buff Wishlist
  // =========================================================================
  const DPS_META_EDITORIAL = {
    id: 'guide-t1-raid-dps-meta-analysis',
    pinned: 1,
    pinLabel: 'DPS Meta',
    raid: true,
    category: 'Dungeons & Raids',
    title: 'The Rogue Monopoly & The Frost Abyss: Tier 1 Raid DPS Meta (Updated Dec 25, 2026)',
    source: 'WoW Forever Compendium Editorial · Warcraft Logs Forever (Dec 14–25, 2026) · MythicSim',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_spyglass_03.jpg',
    summary: 'Deep-dive editorial on Tier 1 Warcraft Logs with a December 25 Week 2–3 follow-up: Arms Warrior surging after Dec 15 buffs, Arcane/Fire Mage receiving +9%–19% buffs Dec 22–23, Subtlety Rogue still #1, and Vord\'anaar Prison + Umbrinoth now unlocked.',
    content: `### 📌 Week 2–3 Follow-Up Addendum (Updated December 25, 2026)

In the 11 days since our Week 1 snapshot below, **raid log volume on Warcraft Logs tripled** across both **Barrow Deeps** and **Hyjal Summit** — and two major tuning passes validated our exact watchlist:

- **⚔️ Arms Warrior Surged Immediately (Dec 15 Buffs LIVE):** Our Week 1 prediction hit the bullseye — Dec 15's **Mortal Strike (150%)** + **Spearing Strike (+15 Rage)** buffs combined with Dec 14 iLvl 70 weapons vaulted **Arms Warrior** sharply up Week 2 meters, overtaking Fury in multiple 95th-percentile brackets!
- **✨🔥 Arcane & Fire Mages Got Their Buffs (Dec 22–23 LIVE):** Blizzard deployed **+9% to +19% base damage buffs** across 7 Arcane & Fire spells (**Arcane Wrath +19%**, **Arcane Blast +14%**, **Arcane Missiles +13%**, **Fireball +13%**, **Scorch +12%**, **Pyroblast +11%**, **Fire Blast +9%**), plus *Arcanum of Rapidity* gained **+1% Spell Haste**! **Frost Mage** received no changes yet and remains on watch for Blizzard's **January 2027** tuning pass.
- **🗡️ Subtlety Rogue Still Rules #1, Affliction Climbed:** Even after Week 2–3 gear & tuning, **Subtlety Rogue** holds the clear #1 spot across Hyjal Summit & Barrow Deeps, **Affliction Warlock** climbed further, and **Survival Hunter** remains rock-solid in upper-mid tiers.
- **🔥 Vord'anaar Prison & Unnerfed Umbrinoth Open:** Raiders unlocked Bosses 6–8 and discovered secret 9th boss **Umbrinoth** (explicitly excluded from Dec 16 raid nerfs; ~5,500 raid DPS / 8:30 berserk check).

---

### Editorial Overview: Week 1 Reality Check (December 14, 2026)

Five days after **The Barrow Deeps (10-player)**, **Hyjal Summit (20-player)**, and **Onyxia's Lair (40-player)** swung open on December 9, we finally have enough public combat logs on [Warcraft Logs Forever](https://www.warcraftlogs.com/forever/) to separate pre-launch spreadsheet hype from live raid reality.

And the Week 1 picture is wild: **Rogues have built a yellow fortress at the top of the meters**, hybrid DPS specs have pulled off the biggest Classic+ glow-up in Warcraft history, and **Mages—every single spec of them—are shivering in the bottom five**.

<figure class="guide-figure"><img src="images/editorial/barrow-deeps-wcl-dps-2026-12-14.png" alt="Warcraft Logs Forever Barrow Deeps DPS rankings across all percentiles and normalized scores as of December 14, 2026" loading="lazy" /><figcaption><strong>Historical Week 1 Snapshot — Warcraft Logs Barrow Deeps (All Bosses · All Percentiles · Normalized Scores)</strong> captured <strong>December 14, 2026</strong> via <a href="https://www.warcraftlogs.com/forever/" target="_blank" rel="noopener noreferrer">warcraftlogs.com/forever</a>. During Week 1, Vord'anaar Prison (Bosses 6–8) was still reputation-gated behind The Watchers Honored (unlocked Dec 15 alongside Secret Boss #9 Umbrinoth) and pre-dates the Dec 15 Arms buffs, Dec 16 raid nerfs, and Dec 22 Arcane/Fire Mage (+9%–19%) buff wave detailed above.</figcaption></figure>

---

### 1. The Yellow Wall: Why All Three Rogue Specs Rule the Top 4

If you thought 2019 Classic Era was "World of Warriorcraft," welcome to **Week 1 World of Roguecraft**:

- **Subtlety Rogue (#1, ~74.5 median / ~107.2 peak)** isn't merely winning—it is in a different zip code. Look at the left edge of Subtlety's yellow box: its **25th-percentile floor (~66)** sits *above the 50th-percentile median of every non-Rogue spec in the entire raid* (even #3 Affliction Warlock at ~63).
- **Assassination Rogue (#2, ~69.5 median / ~103.6 peak)** and **Combat Rogue (#4, ~61.5 median / ~92.6 peak)** lock down three of the top four slots.
- **Why did Rogues pull away so hard in Forever?** Two structural reasons collide in Barrow Deeps:
  1. **Zero World Buffs Flatten Warrior Scaling:** Without *Rallying Cry*, *Songflower*, and *Warchief's Blessing* supercharging white-hit crit rates inside raids (${g('guide-world-buffs-stacking-rules', 'Raid Buff Rules')}), early-tier Warriors don't swim in infinite Rage the way they did in 2019 Classic. Energy, meanwhile, ticks at full speed on every single pull regardless of gear level.
  2. **Self-Contained Burst & Mechanic Uptime:** Forever's revamped Subtlety and Assassination kits thrive on short-to-medium 10-man boss kills, movement-heavy dodges, and rapid target swaps (like **Elder Tangleclaw's** four totems and **Well of Sorrow** adds).

---

### 2. The Classic+ Plot Twist: Hybrids Arrived, Mages Froze

Zoom past the yellow wall and the middle of the chart tells an awesome story for Classic+ design:

- **DoT Casters Are Eating Well:** **Affliction Warlock (#3, ~63.0)** and **Shadow Priest (#5, ~58.5)** are the undisputed caster kings of Week 1. On movement-heavy fights like **Chillhowl** and **Amethrax**, keeping DoTs rolling while repositioning beats hard-casting every time—and Shadow Priest's off-healing/mana utility makes it an auto-invite in 10-man groups.
- **Shamans & Boomkins Are Legitimate Raid DPS:** **Enhancement Shaman (#7, ~56.0, ~91.8 ceiling)**, **Elemental Shaman (#9, ~54.3, ~88.6 ceiling)**, and **Balance Druid (#11, ~53.5, ~85.0 ceiling)** are right in the meat of the pack—and Enhancement's top-end parse dot (~91.8) is actually **higher than Fury Warrior's (~91.0)**!
- **The Best Intra-Class Balance Award Goes to Hunters:** **Survival (#10, ~55.2)**, **Beast Mastery (#12, ~55.3)**, and **Marksmanship (#13, ~54.0)** are clustered within ~1.3 normalized points of each other. Play whichever Hunter spec you enjoy most.
- **The Mage Meltdown:** **Arcane (#16, ~52.5)**, **Fire (#18, ~51.2)**, and **Frost (#20, ~42.0)** are all trapped in the bottom five. Worse yet, **Frost Mage's absolute 99th-percentile ceiling (~68.8) doesn't even touch Subtlety Rogue's average median (~74.5)**.

---

### 3. Complete 20-Spec Barrow Deeps Snapshot (Dec 14, 2026)

Approximate normalized score readings from the December 14 Warcraft Logs whisker plot (All Percentiles, Barrow Deeps open bosses):

| Rank | Specialization | Median | 25th–75th Box | Peak Dot | Week 1 Meta Verdict |
|---|---|---:|---:|---:|---|
| **1** | **Subtlety Rogue** | ~74.5 | ~66.0 – 83.5 | ~107.2 | 🏆 **Outlier King** — dominant floor & ceiling; expect a gentle tap later |
| **2** | **Assassination Rogue** | ~69.5 | ~60.5 – 78.5 | ~103.6 | 🗡️ **S-Tier** — poison scaling + Energy reliability shine in 10-man |
| **3** | **Affliction Warlock** | ~63.0 | ~53.0 – 72.5 | ~93.2 | 🟣 **#1 Caster** — thrives on movement & multi-target uptime |
| **4** | **Combat Rogue** | ~61.5 | ~53.5 – 70.3 | ~92.6 | ⚔️ **A+ Tier** — "worst" Rogue spec is still #4 overall |
| **5** | **Shadow Priest** | ~58.5 | ~50.0 – 67.5 | ~85.8 | 🌑 **10-Man MVP** — top-5 median plus massive raid utility |
| **6** | **Demonology Warlock** | ~57.5 | ~48.5 – 66.5 | ~86.4 | 😈 **Strong A-Tier** — benefits from Dec 10 pet auto-attack easing (-17%) |
| **7** | **Enhancement Shaman** | ~56.0 | ~47.3 – 65.5 | ~91.8 | ⚡ **High-Ceiling Hybrid** — top-end dot rivals Combat & Fury |
| **8** | **Fury Warrior** | ~55.8 | ~46.2 – 65.5 | ~91.0 | 🪓 **Scaling Monster** — Dec 14 iLvl 70 raid weapons LIVE + Dec 15 *Enrage* rework inbound |
| **9** | **Elemental Shaman** | ~54.3 | ~44.7 – 64.1 | ~88.6 | 🌩️ **Healthy Mid-Pack** — strong burst ceiling with solid caster synergy |
| **10** | **Survival Hunter** | ~55.2 | ~47.0 – 63.7 | ~84.5 | 🏹 **Balanced** — trailed pre-launch sim hype, still rock-solid |
| **11** | **Balance Druid** | ~53.5 | ~43.5 – 63.4 | ~85.0 | 🦉 **Viable Caster** — Moonkin Aura + competitive throughput |
| **12** | **Beast Mastery Hunter** | ~55.3 | ~48.3 – 63.0 | ~81.6 | 🐾 **High Floor** — tightest consistency among Hunters, lower top dot |
| **13** | **Marksmanship Hunter** | ~54.0 | ~45.8 – 62.6 | ~84.8 | 🎯 **Balanced** — Trueshot Aura value makes MM an easy 10-man slot |
| **14** | **Feral Druid** | ~50.8 | ~40.4 – 62.5 | ~89.0 | 🐆 **Highest Skill Spread** — mediocre median, massive ~89 ceiling dot |
| **15** | **Destruction Warlock** | ~51.2 | ~41.7 – 61.7 | ~81.0 | 🔥 **Needs Direct-Cast Love** — overshadowed by Affliction & Demo |
| **16** | **Arcane Mage** | ~52.5 | ~43.7 – 61.6 | ~82.4 | ✨ **Best Mage, Still Lagging** — burst windows pay a steep mana/movement tax |
| **17** | **Retribution Paladin** | ~52.3 | ~43.6 – 61.5 | ~85.6 | 🛡️ **Dec 14 Hexcalibur Buff LIVE** — strong ~85.6 peak dot + mandatory dual-faction Blessings |
| **18** | **Fire Mage** | ~51.2 | ~41.3 – 61.0 | ~83.3 | 🔥 **Needs Scaling** — lacks crit mass & Ignite snowball in pre-raid gear |
| **19** | **Arms Warrior** | ~46.4 | ~37.7 – 55.2 | ~79.9 | 🔧 **Buffs Landing Dec 15** — Mortal Strike 150% + Spearing Strike +15 Rage! |
| **20** | **Frost Mage** | ~42.0 | ~34.7 – 49.3 | ~68.8 | 🚨 **Emergency Buff Needed** — dead last by a mile; collateral from PvP nerf |

---

### 4. Five Things People Misread About These Logs (Before You Reroll!)

⚠️ **Never take a Week 1 aggregate bar chart at face value.** Before anyone in your guild demands a reroll, read the five statistical traps baked straight into this screenshot:

1. **The "50 Public Kills" Banner & Vord'anaar Prison Blindspot:** Look right above the graph: *"Bosses will only be included in the aggregated data below after 50 public kills of that boss have been logged."* Because **Barrow Deeps Bosses 6–8** inside *Vord'anaar Prison* require **The Watchers (Honored)** and the *Brooch of the Wardens*, **this chart ONLY measures Bosses 1–5** (*Chillhowl, Khalith the Dreadspinner, Amethrax, Elder Tangleclaw, Well of Sorrow*). Frost-themed mechanics and heavy movement skew early numbers heavily against turret casters.
2. **Normalized Scores Magnify One Outlier Spec:** Warcraft Logs normalizes every boss around the top parse on that boss. Because Subtlety and Assassination Rogues are firing ~103–107 normalized rockets, every other spec gets visually squashed downward into the 50s—even though spots **#6 through #18 are actually clustered within just ~6 normalized points of each other**! That middle band is surprisingly tight.
3. **Read the Dots, Not Just the Boxes (Ceiling vs. Floor):** Look at **Feral Druid (#14)**. Its median (~50.8) looks sleepy, yet its **max dot (~89.0)** beats Shadow Priest, Demonology, all three Hunters, and all three Mages! Same story for **Enhancement Shaman (~91.8)**, **Fury Warrior (~91.0)**, and **Retribution Paladin (~85.6)**. Wide boxes mean high execution/gear/comp variance—not a broken spec.
4. **10-Man Synergy Tax vs. Self-Sufficient Specs:** In a 10-player Barrow Deeps roster, you rarely have every single raid debuff (5x Sunder, Faerie Fire, Curse of Recklessness, Windfury, Curse of the Elements, Improved Scorch, Judgement of Wisdom) unless your raid leader plugs missing buffs with **Camping Objects** (${g('guide-world-buffs-stacking-rules', 'Camping Buff Matrix')}). Synergy-hungry specs (Warriors, Fire Mages, Ret Paladins) always look noticeably stronger in **20-player Hyjal Summit** than in 10-player Barrow Deeps.
5. **Mixed Pre-Nerf / Post-Nerf Data + Two Massive Patches:** This 2-week window mixes brutal December 9 launch-night pulls with post-December 10 nerfs (-25% melee damage, -20% boss HP). Even more importantly, **Monday Dec 14's 375-item Raid Loot Overhaul (NOW LIVE — iLvl 68–72)** and **Tuesday Dec 15's Class Tuning** will reshuffle weapon-scaling classes and healer mana endurance within 48 hours!

---

### 5. Sims vs. Live Reality: Why Patchwerk Spreadsheets Missed Week 1

Pre-launch **MythicSim** profiles and community tier lists hyped specs like **Survival Hunter** and theoretical turret-caster rotations as runaway S-tier picks. So why did live Barrow Deeps logs flip the script?

- **Target-Swap & Movement Tax:** Patchwerk sims assume 100% standstill uptime on one training dummy. Barrow Deeps forces constant dodging (*Chillhowl's Blizzard / Stalagmite Upheaval*, *Amethrax's Geode Pulse*) and rapid add swaps (*Elder Tangleclaw's* four totems, *Well of Sorrow's Corrupted Tears*). Instant-cast melee, Energy banking, and rolling DoTs preserve ~95% of their sim output; hard-casting Mages and Destruction Warlocks bleed 15–25% of theirs.
- **No-World-Buff Crit Starvation:** Fire Mage and Fury Warrior sims scale super-linearly with crit chance and weapon DPS. In Week 1 pre-raid blues without World Buffs, Fire hasn't crossed the crit threshold where procs snowball, while Rogues and Affliction Warlocks operate near peak efficiency out of the gate.
- **Consumable Friction (Just Fixed Dec 11):** Launch-week raiders were stingy with 30-minute elixirs and pricey flasks. Following the December 11 overhaul (1-hour elixirs, slashed flask/potion herbs, buffed Supply Crates — see ${g('guide-tier1-raid-consumables', 'Tier 1 Raid Consumables')}), caster spell-power and mana uptime will climb sharply in Week 2.

---

### 6. Our Editorial Buff & Tuning Wishlist: Who Needs Help Next?

Blizzard already nailed the first priority with tomorrow's **December 15 Healer & Warrior Pass** (huge buffs to Holy Paladin, Disc/Holy Priest, Resto Shaman, Arms, and Fury). Looking strictly at DPS balance after those land, here is where the tuning hammer should swing next:

#### 🚨 Tier 1 Emergency: **Frost Mage** (Immediate PvE Buff Needed)
- Sitting dead last at **~42.0 median** and **~68.8 ceiling**—nearly **33 normalized points** behind Subtlety Rogue—Frost Mage also caught stray fire from the unannounced December 11 *Winter's Chill* lower-rank Frostbolt proc nerf aimed at PvP.
- **Our Fix:** Keep PvP burst in check, but give max-rank **Frostbolt** and Frost's PvE capstone talents a clean **+15–20% boss-only damage boost** (for example, granting a partial Shatter crit/damage bonus against Freeze-immune bosses). Frost should be the reliable, mana-safe progression spec—not a 20th-place anchor.

#### 🔥 Tier 2 Priority: **Fire Mage, Arcane Mage & Destruction Warlock** (Direct-Cast Payoff)
- All three direct-damage caster specs sit bunched between **#15 and #18 (~51–52.5 median)**. If cast-time casters have to eat a heavy movement tax in Forever's modern encounters, they deserve noticeably higher turret payoff when they plant their feet—plus slightly gentler mana burn on Arcane and Fire before Tier 1 set bonuses kick in.
- **Our Fix:** Modest **+6–10% direct-spell scaling** on *Fireball / Pyroblast*, *Arcane* sustain tuning, and a small **Destruction** *Immolate / Conflagrate / Shadowburn* boss bump so Warlocks have three genuinely distinct raid specs instead of "play Affliction or Demo."

#### 🛡️ Tier 3 Watchlist: **Retribution Paladin & Arms/Fury Warrior** (Wait for Dec 14–15 Data First!)
- **Warriors:** Arms (#19, ~46.4) looks grim in Week 1 logs, but tomorrow's **December 15** buff to **Mortal Strike (150% weapon damage)** and **Spearing Strike (+15 Rage generator)**—paired with Fury's crit-guaranteed **Enrage** and the **now-live Dec 14 iLvl 70 raid weapons** (*Wyr'raendor* 67.0 DPS, *Vis'kag* / *Deathbringer* 51.5 DPS)—could easily vault both specs 5–8 spots up the chart overnight. Hold off on further Warrior changes until Week 2 logs settle.
- **Retribution Paladin (#17, ~52.3, ~85.6 ceiling):** Dual-faction Paladins (Alliance + Horde Undead!) already earn a raid slot on utility alone, and Ret's ~85.6 peak dot proves it scales with strong two-handers. Let the **now-live Dec 14 raid loot upgrades** (*Hexcalibur* buffed to iLvl 70, 3.40s, 67.1 DPS, +13 Holy SP) hit Week 2 logs first; if Ret's median still trails ~55 next week, give Seal/Crusader Strike a light **+5–7% nudge**.

#### ⚖️ The Rogue Question: **Buff Up First, Tap Gently Second**
- Classic+ feels best when Blizzard lifts struggling specs into the fun zone rather than swinging a sledgehammer at the #1 class. Bring **Mages** and **Destruction** up first, let **Dec 14 raid loot** and **Dec 15 Warrior buffs** roll into 20-man **Hyjal Summit** logs, and *then*—if **Subtlety Rogue** is still sitting 10+ normalized points above the entire field—apply a surgical **6–8% ceiling trim** rather than gutting a genuinely fun spec.

---

💡 **Explore More:** Pair this meta snapshot with our ${g('guide-barrow-deeps-boss-guide', 'Barrow Deeps 10-Man Boss Guide')}, ${g('guide-hyjal-summit-boss-guide', 'Hyjal Summit 13-Boss Guide')}, ${g('guide-class-mage-60', 'Level 60 Mage Guide')}, ${g('guide-class-warrior-60', 'Level 60 Warrior Guide')}, and the live [Pre-Raid & Tier 1 BiS Planner](#bis).`
  };

  // =========================================================================
  // 6. Crafted Tier 1 ("Artisan's Tier") & Rousing Seed Pod Master Guide
  // =========================================================================
  const ARTISANS_TIER_GUIDE = {
    id: 'guide-crafted-tier1-artisans-tier',
    pinned: 2,
    pinLabel: 'Crafted T1',
    raid: true,
    category: 'Economy & Professions',
    title: 'Crafted Tier 1 ("Artisan\'s Tier") & Rousing Seed Pod: Complete 300-Skill Crafting Matrix',
    source: 'WoW Forever Professions & Guardians of Hyjal Data · Build 1.60.1.71619 (Dec 26, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_herb_09.jpg',
    summary: 'Complete guide to WoW Forever\'s Bind-on-Equip Crafted Tier 1 ("Artisan\'s Tier") sets across Tailoring, Leatherworking & Blacksmithing: Aisarra Nightmeadow recipes, Malleable Essence of Nature disenchanting costs, upgrading equip cap 1 -> 2 via Rousing Seed Pod, plus all 25 extra raid-material crafts.',
    content: `### Overview: How Crafted Tier 1 ("Artisan's Tier") Works

WoW Forever lets **300-skill Blacksmiths, Leatherworkers, and Tailors** craft **Bind-on-Equip (BoE) Tier 1 set pieces** that count directly toward your class's **Tier 1 set bonuses**!

| Core Rule | Confirmed Mechanics (Build 1.60.1.71619) |
|---|---|
| **Craftable Slots (4 of 6)** | **Shoulders, Hands, Legs, and Feet** *(Head & Chest remain raid-drop tokens only)* |
| **Recipe Vendor** | **Aisarra Nightmeadow** in Mount Hyjal (requires **Guardians of Hyjal** reputation) |
| **Core Raid Reagent** | **Malleable Essence of Nature** — obtained by **disenchanting raid epic drops** from *Hyjal Summit* and *The Barrow Deeps* |
| **Default Equip Cap** | **Unique-Equipped: Artisan's Tier (1)** — wear **1** crafted Tier 1 piece by default |
| **Upgrade Cap to 2 Pieces** | Purchase ${it(274379, 'Rousing Seed Pod')} (**10g**, **Guardians of Hyjal — Revered** from *Rhylin Stonethorn*) to permanently raise your equip limit from **1 → 2** (unlocks instant 2-piece Tier 1 bonus!) |
| **Malleable Essence Costs** | **Legs:** 8× Essence for pattern + **5×** to craft (**13 total**) · **Shoulders / Hands / Feet:** 6× Essence for pattern + **3×** to craft (**9 total** each) |

💡 **Smart Gearing Strategy:** Because **Shoulders** (*Kathris*) and **Feet** (*Tracker Stillwind*) drop in Hyjal Summit while **Hands & Legs** tokens are much scarcer early on, crafting **Legs + Hands** (once you use ${it(274379, 'Rousing Seed Pod')} at Revered!) is often the fastest path to completing your 4-piece / 5-piece Tier 1 bonus!

---

### 1. Blacksmithing 300 — Plate Artisan's Tier (Warrior & Paladin · 20 Pieces)

Standard base materials alongside **Malleable Essence of Nature**: **Shoulders/Hands/Feet** need \`3× Malleable Essence, 2× Arcanite Bar, 12× Heavy Thorium Bar, 1× Elemental Flux\`; **Legs** need \`5× Malleable Essence, 4× Arcanite Bar, 18× Heavy Thorium Bar, 1× Elemental Flux\`.

| Class & Set | Shoulders (3×) | Hands (3×) | Legs (5×) | Feet (3×) |
|---|---|---|---|---|
| **Warrior — Battlegear of Glory (DPS)** | ${it(273946, 'Shoulders of Glory')} | ${it(273945, 'Gauntlets of Glory')} | ${it(273944, 'Legplates of Glory')} | ${it(273947, 'Greaves of Glory')} |
| **Warrior — Battleplate of Glory (Prot)** | ${it(273950, 'Pauldrons of Glory')} | ${it(273949, 'Handguards of Glory')} | ${it(273948, 'Legguards of Glory')} | ${it(273951, 'Sabatons of Glory')} |
| **Paladin — Justice (Ret / Holy / Prot)** | ${it(273910, 'Spaulders')} / ${it(273914, 'Epaulets')} / ${it(273918, 'Pauldrons')} | ${it(273909, 'Gauntlets')} / ${it(273913, 'Gloves')} / ${it(273917, 'Handguards')} | ${it(273908, 'Leggings')} / ${it(273912, 'Legplates')} / ${it(273916, 'Legguards')} | ${it(273911, 'Greaves')} / ${it(273915, 'Treads')} / ${it(273919, 'Sabatons')} |

*(All Paladin sets are fully craftable and equippable on both Alliance and **Horde Undead Paladins**!)*

---

### 2. Leatherworking 300 — Leather & Mail Artisan's Tier (Druid, Shaman, Hunter, Rogue · 36 Pieces)

| Class & Set | Shoulders (3×) | Hands (3×) | Legs (5×) | Feet (3×) |
|---|---|---|---|---|
| **Rogue — Grimstitch Armor** | ${it(273930, 'Grimstitch Spaulders')} | ${it(273929, 'Grimstitch Gloves')} | ${it(273928, 'Grimstitch Pants')} | ${it(273931, 'Grimstitch Boots')} |
| **Hunter — Wildstalker Armor** | ${it(273902, "Wildstalker's Spaulders")} | ${it(273901, "Wildstalker's Gauntlets")} | ${it(273900, "Wildstalker's Legguards")} | ${it(273903, "Wildstalker's Greaves")} |
| **Shaman — Spiritcaller (3 Specs)** | ${it(273934, 'Spaulders')} / ${it(273938, 'Epaulets')} / ${it(276540, 'Mantle')} | ${it(273933, 'Grips')} / ${it(273937, 'Gauntlets')} / ${it(276539, 'Gloves')} | ${it(273932, 'Leggings')} / ${it(273936, 'Pants')} / ${it(276538, 'Kilt')} | ${it(273935, 'Treads')} / ${it(273939, 'Greaves')} / ${it(276541, 'Boots')} |
| **Druid — Grovekeeper (4 Specs)** | ${it(273886, 'Shoulderpads')} / ${it(273890, 'Mantle')} / ${it(273894, 'Pauldrons')} / ${it(273898, 'Spaulders')} | ${it(273885, 'Grips')} / ${it(273889, 'Mitts')} / ${it(273893, 'Handguards')} / ${it(273897, 'Gauntlets')} | ${it(273884, 'Trousers')} / ${it(273888, 'Kilt')} / ${it(273892, 'Legguards')} / ${it(273896, 'Leggings')} | ${it(273887, 'Stompers')} / ${it(273891, 'Sandals')} / ${it(273895, 'Boots')} / ${it(273899, 'Treads')} |

---

### 3. Tailoring 300 — Cloth Artisan's Tier (Mage, Warlock, Priest · 16 Pieces)

| Class & Set | Shoulders (3×) | Hands (3×) | Legs (5×) | Feet (3×) |
|---|---|---|---|---|
| **Mage — Manaflare Regalia** | ${it(273906, 'Manaflare Mantle')} | ${it(273905, 'Manaflare Gloves')} | ${it(273904, 'Manaflare Pants')} | ${it(273907, 'Manaflare Boots')} |
| **Warlock — Demonheart Raiment** | ${it(273942, 'Demonheart Spaulders')} | ${it(273941, 'Demonheart Gloves')} | ${it(273940, 'Demonheart Leggings')} | ${it(273943, 'Demonheart Boots')} |
| **Priest — Conviction (Holy/Disc & Shadow)** | ${it(273922, 'Mantle')} / ${it(273926, 'Pauldrons')} | ${it(273921, 'Gloves')} / ${it(273925, 'Handguards')} | ${it(273920, 'Pants')} / ${it(273924, 'Leggings')} | ${it(273923, 'Treads')} / ${it(273927, 'Boots')} |

---

### 4. Bonus: 25 Non-Set Raid-Drop Crafts Using Malleable Essence of Nature

Don't forget the **25 standalone BoE raid recipes** (dropped from Hyjal & Barrow Deeps trash/bosses) that also consume *Malleable Essence of Nature* — these do **NOT** count against your Artisan's Tier cap:

- **Blacksmithing (7):** ${it(279265, 'Azerothium Legplates')} (3×), ${it(279260, "Forest Defender's Axe")} (4×), ${it(279261, 'Greenhammer')} (2×), ${it(279259, 'Ironwood Blade')} (2×), ${it(279262, 'Evergreen Shield')} (2×), ${it(279264, 'Heavy Thorium Gauntlets')} (2×), ${it(279263, 'Depleted Thorium Sabatons')} (2×).
- **Leatherworking (6):** ${it(279253, "Outlaw's Collar")} (3×), ${it(279254, 'Elderwild Pants')} (3×), ${it(279255, 'Eternity Pauldrons')} (2×), ${it(279257, 'Mourning Handguards')} (2×), ${it(279252, 'Elderwild Waistcord')} (2×), ${it(279256, 'Tranquil Wristguards')} (1×).
- **Tailoring (5):** ${it(279266, 'Robes of Fiery Devastation')} (3×), ${it(279267, 'Mana-infused Cord')} (2×), ${it(279268, 'Rime-encrusted Boots')} (2×), ${it(279270, 'Cloak of Earth and Sky')} (1×), ${it(279269, 'Fel Cape')} (1×).
- **Enchanting Relics & Off-Hand (6):** ${it(279246, 'Torch of Light')} (2×), ${it(279250, 'Idol of Swiftness')} (1×), ${it(279251, 'Idol of the Ursine Twins')} (1×), ${it(279248, 'Libram of Infusion')} (1×), ${it(279247, 'Steadfast Libram')} (1×), ${it(279249, 'Totem of Urgency')} (1×).
- **Engineering (1):** ${it(279273, 'Hyper Deluxe Sniper Rifle Mk XVII')} (4×).

💡 **Live Material Prices:** Look up current Dec 25 Auction House prices for *Arcanite Bars*, *Mooncloth*, *Fel Hide*, and *Nexus Crystals* in the [Professions Hub](#professions) and [Item DB & Market](#database).`
  };

  // =========================================================================
  // 7. Quel'Shalla, the Perfect Darkness & Secret Boss Umbrinoth Walkthrough
  // =========================================================================
  const QUELSHALLA_GUIDE = {
    id: 'guide-quelshalla-umbrinoth-secret',
    pinned: 1,
    pinLabel: 'Secret Weapon',
    raid: true,
    category: 'Exploration & Secrets',
    title: 'Quel\'Shalla, the Perfect Darkness & Secret Boss Umbrinoth: Complete Walkthrough & Loot',
    source: 'WoW Secret Finding Community · Method.gg · Zockify · Build 1.60.1.71619 (Dec 26, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_sword_39.jpg',
    summary: 'Complete step-by-step walkthrough for WoW Forever\'s hidden warglaive-model epic sword Quel\'Shalla, the Perfect Darkness (iLvl 70, 51.6 DPS, +60/+120 AP vs Demons proc) — from Sonya\'s Darkened Glaive through summoning and defeating unnerfed Secret Boss #9 Umbrinoth.',
    content: `### Overview: Forever's Hidden Warglaive-Style Epic Sword

**Quel'Shalla, the Perfect Darkness** is an **Item Level 70** secret one-handed sword (with a unique warglaive visual) uncovered in **The Barrow Deeps** during Week 2. Its questline doubles as the lore gateway to **Umbrinoth**, the unnerfed secret 9th boss of The Barrow Deeps!

| Stat / Property | Sonya's Darkened Glaive (Start) | Quel'Shalla, the Perfect Darkness (Final) |
|---|---|---|
| **Item Level** | 70 | **70** |
| **Slot / Weapon Type** | One-Hand Sword *(Warglaive look)* | One-Hand Sword *(Warglaive look)* |
| **Damage / Speed** | ~51.6 DPS | **90 – 168 Damage · 2.50 Speed (51.6 DPS)** |
| **Stamina** | -11 Stamina *(cursed gag look — DO NOT VENDOR!)* | **-10 Stamina** |
| **Offensive Stats** | None | **+20 Attack Power · +1% Critical Strike** |
| **Equip / Proc** | Starts hidden chain when equipped | **Chance on hit:** **+60 Attack Power for 10 sec** (**DOUBLED to +120 AP against Demons!**) |

⚠️ **DO NOT VENDOR OR DISENCHANT \`Sonya's Darkened Glaive\`!** Its negative Stamina makes it look like a cursed joke drop, but equipping it starts the entire **Quel'Shalla** secret questline.

---

### Complete 4-Stage Walkthrough

#### Stage 1: Loot *Sonya's Darkened Glaive* in Barrow Deeps (10-Player)
1. Unlock **Vord'anaar Prison** (Bosses 6–8) with **Brooch of the Wardens** (Honored with *The Watchers* + 5 Corrupted Shards + *Intricate Filigree* from Nelanna Keeneye).
2. Defeat **Sonya Darkhallow** (8th boss — see our ${g('guide-barrow-deeps-boss-guide', 'Barrow Deeps 9-Boss Guide')}).
3. Open the **Cache of the Warden** *(fixed Dec 18 to spawn unlocked and lootable by all participants)*. **Sonya's Darkened Glaive** has roughly a **9% – 14% drop chance**.

#### Stage 2: Speak to Maerion Thaelemaches (Mount Hyjal)
1. At Level 60, **equip *Sonya's Darkened Glaive*** so the blade is visible in your hand.
2. Travel to **Mount Hyjal** and locate **Maerion Thaelemaches** (near *Dae'gun*).
3. Wielding the glaive triggers unique secret dialogue instructing you to consult a Kaldorei artifact scholar.

#### Stage 3: Visit Lorekeeper Lydros (Dire Maul North)
1. Enter **Dire Maul North** (bring the *Crescent Key* or a Rogue/Blacksmith/Engineer to open the library doors) and head up the ramp to the **Athenaeum Library**.
2. Speak to **Lorekeeper Lydros** while carrying the glaive to begin **"The Darkened Glaive"**. He identifies the blade as **Quel'Shalla** and sends you back to **Maerion Thaelemaches** in Mount Hyjal.
3. Return to Maerion to receive your final cleansing instructions.

#### Stage 4: Summon & Defeat Secret Boss #9 — Umbrinoth!
1. Return to **The Barrow Deeps (10-Player)** and defeat **Sonya Darkhallow** normally.
2. **Cast any standard Resurrection spell** (Priest, Paladin, Shaman, or Druid *Rebirth*) on **Sonya Darkhallow's corpse** and speak to her resurrected form — she opens a **green-lit hidden passage** leading down to **Umbrinoth**!
3. **Empower the Blade During the Fight:** Keep **Sonya's Darkened Glaive equipped** during the Umbrinoth encounter to soak power from his spawned demon minions (**80% Fel Imps, 60% Enraged Felguard, 40% Felhunters**) and finish off **Umbrinoth** himself.
4. Cleansing the corruption transforms the blade into **Quel'Shalla, the Perfect Darkness**!

---

### Umbrinoth (Secret 9th Boss) Quick Tactics & iLvl 72–75 Loot Table

Blizzard **explicitly excluded Umbrinoth from the December 16 raid nerfs** (World First: US guild *ice bear / POLAR* on Dec 15 in 16 pulls):

- **Recommended Comp:** **1 Tank · 3 Healers · 6 DPS** (strict **8:30 hard berserk**, ~5,500 raid DPS check; stack **Fire Resistance** for *Rain of Chaos*).
- **Dispels:** **Druids/Mages** decurse *Mark of Doom*; **Priests/Paladins** dispel *Mark of Chaos* **only after the target moves to the wall**.
- **20% Burn Phase:** Ignore remaining mechanics/adds and burn Umbrinoth with every cooldown before 8:30.
- **Confirmed Drops (iLvl 72–75):**
  - **🏆 Armplates of Dominion** *(Plate Wrist · **iLvl 75** · ~3% rare chase drop)*
  - **Umbrinoth's Heart** *(Healer/Caster Neck · iLvl 72)*
  - **Deepburn Mantle** *(Cloth Shoulders · iLvl 72)* · **Legionmaster's Handgrips** *(Mail Hands, SP · iLvl 72)*
  - **Defiance Waistcord** *(Cloth Waist)* · **Legwraps of Gathering Flame** *(Cloth Legs)* · **Darklash Girdle** *(Mail Waist)* · **Warhide Vest** *(Mail Chest)* · **Fallen World Girdle** *(Plate Waist)*

💡 **Bonus Cross-Secret Synergy:** **Quel'Shalla** also works as a valid dual-channel blade alongside *Eluvi'ana* during the 40-player **Altairus** finale of the ${g('guide-dawn-waker-secret', 'Dawn Waker Secret (Eluvi\'tor)')}!`
  };

  const TIER05_GUIDE = {
    id: 'guide-tier05-dungeon-set-2',
    category: 'Dungeons & Raids',
    title: 'Tier 0.5 (Dungeon Set 2) Questline Walkthrough: An Earnest Proposition → Lord Valthalak',
    source: 'WoW Forever Season 1 Live (Build 1.60.1.71619) · Legacy Challenge Tracker · BiS Item Database',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_boots_plate_03.jpg',
    summary: 'Complete 4-phase walkthrough for the Tier 0.5 Dungeon Set 2 upgrade chain (worth 1 Season 1 Legacy Point + pre-raid BiS pieces like Boots of Heroism & Darkmantle 4pc): every dungeon boss, 45-minute Baron Strat route, full materials shopping list, and Lord Valthalak tactics.',
    content: `### Why Run Tier 0.5 (Dungeon Set 2) in WoW Forever?

Even with Tier 1 raids open, the **Tier 0.5 (Dungeon Set 2)** upgrade chain remains one of the highest-value Level 60 projects for mains and alts:

1. **Season 1 Legacy Point:** Completing **"Saving the Best for Last"** (defeating **Lord Valthalak** in UBRS) unlocks the **"Lord Valthalak Laid to Rest"** account-wide Legacy Challenge (**+1 Legacy Point** toward your 65-point cap — track it on the **[Legacy Tab](#legacy)**).
2. **Pre-Raid & Flex-Slot BiS Gear:** Multiple upgraded pieces rival early raid loot — including ${it(21995, 'Boots of Heroism')}, ${it(21997, 'Breastplate of Heroism')}, ${it(21998, 'Gauntlets of Heroism')}, ${it(21999, 'Helm of Heroism')}, and the iconic Rogue 4-piece **Darkmantle** energy proc (${it(22003, 'Darkmantle Boots')}, ${it(22006, 'Darkmantle Gloves')}, ${it(22005, 'Darkmantle Cap')}, ${it(22009, 'Darkmantle Tunic')}).
3. **Permanent UBRS Summon Tool:** The final **Brazier of Beckoning** stays in your bags forever, letting you summon Lord Valthalak and hidden dungeon bosses for guildmates and alts.

---

### Full Materials Shopping Checklist (Buy Before Starting)

Check live prices in the **[Item Database Market](#database)** before buying — crafting materials fluctuate heavily after raid resets:

| Phase | Required Materials & Gold |
|---|---|
| **Phase 1 (Bracers)** | Tier 0 Bracers + **20g** + 15 Silithus Venom Samples (or Twilight drops) |
| **Phase 2 (Gloves & Belt)** | Tier 0 Gloves & Belt + **1×** ${it(16006, 'Delicate Arcanite Converter')}, **4×** ${it(9061, 'Goblin Rocket Fuel')}, **3×** ${it(11371, 'Dark Iron Bar')}, **20×** Enchanted Leather / **4×** ${it(14342, 'Mooncloth')} / **4×** ${it(15407, 'Cured Rugged Hide')} (varies by armor class) |
| **Phase 3 (Boots, Legs & Shoulders)** | Tier 0 Boots, Legs & Shoulders + **45-Minute Stratholme Undead** timed clear + **1×** ${it(13512, 'Flask of Supreme Power')} (or 1× Flask of the Titans / Distilled Wisdom — cheapest AH flask works!) + **40g** |
| **Phase 4 (Chest & Helm)** | Tier 0 Chest & Helm + **3×** ${it(12360, 'Arcanite Bar')} + **1×** ${it(13457, 'Greater Fire Protection Potion')} (recommended for Lord Valthalak) + **120g** |

---

### Step-by-Step 4-Phase Walkthrough

#### Phase 1: An Earnest Proposition (Bracers)
- **Start NPC:** **Deliana** (Ironforge — Hall of Explorers, Alliance) or **Mokvar** (Orgrimmar — Valley of Wisdom near Thrall, Horde).
- Hand over your **Tier 0 Bracers** + **20g**, then travel to **Silithus** to collect **15 Blood Samples** from hive silithids (easy solo/duo farm) and return for your upgraded **Tier 0.5 Bracers**.

#### Phase 2: The Ectoplasmic Distiller (Gloves & Belt)
- **Mux Manascrambler** in Gadgetzan (Tanaris) tasks you with building an **Ectoplasmic Distiller** using ${it(16006, 'Delicate Arcanite Converter')} and ${it(9061, 'Goblin Rocket Fuel')}.
- Collect **12 Ectoplasm** each from **Silithus** (ghosts near Southwind Village), **Eastern Plaguelands** (Darrowshire / Corin's Crossing), and **Winterspring** (Lake Kel'Theril) by dropping the distiller next to ghost corpses before looting.
- Turn in **Magma Core** (BRD — Incendius / Fire Elementals) and your class-specific crafting reagents to receive your upgraded **Tier 0.5 Gloves & Belt** plus the **Extra-Dimensional Ghost Revealer**.

#### Phase 3: Dead Man's Plea — 45-Minute Stratholme & Arena (Boots, Legs & Shoulders)
1. **45-Minute Baron Rivendare Run (${g('guide-dungeon-stratholme', 'Stratholme Guide')}):** The timer starts the instant you open the **Service Gate** in Stratholme Undead! Bring a clean 5-man group (skip optional trash, pull fast through the 3 ziggurats, pop cooldowns on Ramstein & Baron Rivendare) and rescue **Ysida Harmon** in the cage before 45:00 expires.
2. **Blackrock Depths Arena Challenge:** Use the **Banner of Provocation** inside the Ring of Law to summon **Theldren** and his 4 random arena gladiator allies. CC healers/casters first and burn Theldren down.
3. **Summon Left & Right Pieces:** Use your **Brazier of Beckoning** to defeat **Mor Grayhoof** (LBRS), **Isalien** (Dire Maul East), **Jarien & Sothos** (Stratholme Live), and **Kormok** (Scholomance) as directed by your faction chain.
4. Upgrade your **Tier 0.5 Boots, Legs, and Shoulders**!

#### Phase 4: Saving the Best for Last — Lord Valthalak (Chest & Helm)
1. Collect **40 Ogre Warbeads / Dungeon Drops** and forge the complete **Brazier of Beckoning** from **Bodley** inside Blackrock Mountain (use your *Extra-Dimensional Ghost Revealer* near the UBRS balcony to see him!).
2. Enter **Upper Blackrock Spire (${g('guide-dungeon-upper-blackrock-spire', 'UBRS Guide')})**, clear **The Beast's** room, and summon **Lord Valthalak** on the embers.
3. **Lord Valthalak Quick Tactics:**
   - **Spectral Assassins (40% & 15%):** Hard-swap immediately to spawning ghosts—if they reach a player, they explode for heavy Shadow damage.
   - **Shadow Wrath & Fire Nova:** Keep Fire/Shadow resistance aura/totem up and pre-pot ${it(13457, 'Greater Fire Protection Potion')} on squishy DPS/healers.
   - **At 15% HP:** Valthalak spawns a **Staff of Beckoning** healing add — interrupt/nuke it fast, then finish the boss.
4. Return to **Deliana / Mokvar** to claim your **Tier 0.5 Chest & Helm** and unlock your **Season 1 Legacy Point**!

🔗 **Next Step:** Pair your fresh Tier 0.5 pieces with ${g('guide-undermine-reals-rep-priority', 'Undermine Reals & Reputation Priority')} and ${g('guide-tier1-barrow-deeps-hyjal-prep', 'Tier 1 Raid Prep')}.`
  };

  const HC_SURVIVAL_GUIDE = {
    id: 'guide-hardcore-self-found-survival',
    interactiveWidget: 'hardcore-planner',
    category: 'Leveling & Quests',
    title: 'Hardcore Self-Found & Forever Danger-Zone Survival Guide (Feb 4, 2027)',
    source: 'Patch 1.60.2 PTR Testing · WoW Forever Dungeon & Zone Audits · Hardcore Legacy Checklist',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_shadow_deathscream.jpg',
    summary: 'Survival playbook for WoW Forever Hardcore & Self-Found (launching Feb 4, 2027): best Self-Found profession pairs per class, mandatory escape consumables, deadliest Forever-specific dungeon & zone traps, and strategies for all 5 Solo Elite Hardcore Legacy Trials.',
    content: `### Hardcore & Self-Found Launch Overview (February 4, 2027 · 3:00 PM PST)

Ahead of the **Patch 1.60.2 Hardcore Ruleset** launch (track the live countdown on the **[Operations Hub](#overview)** and check off all 12 Hardcore-only points in the **[Legacy Tab](#legacy)**), surviving to Level 60 on WoW Forever comes with a twist: **10 brand-new Forever dungeons and revamped zones** contain mechanics that Classic veterans have never faced on one life!

For core rules, titles (**the Undying** / **the Lone Survivor**), and Free Mortal Transfers, see ${g('guide-hardcore-launch-prep', 'WoW Forever Hardcore Launch Prep')}.

---

### 1. Best Self-Found Profession Pairs (No AH · No Trade · No Mail)

On **Self-Found** (required for *No One to Rely On* at Lv 30, *Alone Against Death* at Lv 60, and the title **the Lone Survivor**), you cannot buy gear, potions, or bags from other players:

| Role / Class | #1 Self-Found Combo | Why It Wins on One Life |
|---|---|---|
| **Warrior · Paladin · Rogue · Shaman** | **Mining + Engineering** | ${it(4366, 'Target Dummy')}, ${it(4392, 'Advanced Target Dummy')}, and ${it(16023, 'Masterwork Target Dummy')} are the single strongest wipe-prevention tools in Classic. Plus Iron Grenades (AoE stun) and early goggles. |
| **Mage · Warlock · Priest** | **Tailoring + Enchanting** *(early)* → **Herbalism + Alchemy** *(mid/late)* | Craft your own bags & **Greater Magic Wand** early, or start **Herbalism + Alchemy** from Level 1 for unlimited ${it(2459, 'Swiftness Potion')}, ${it(1710, 'Greater Healing Potion')}, and ${it(5634, 'Free Action Potion')}. |
| **Hunter · Druid** | **Skinning + Leatherworking** *(or Mining + Engineering)* | Self-sufficient armor kits, steady vendor gold for Level 40 riding, or Engineering dummies + bombs to bail out bad pet/pull moments. |
| **Every Class (Mandatory Secondaries)** | **First Aid + Cooking + Camping** | Keep Bandages maxed, always cook Well Fed food, and grab ${it(211527, 'Cozy Sleeping Bag')} early for extra rested XP and safer leveling pace! |

---

### 2. Mandatory Hardcore Escape Kit (Never Leave Town Without These)

- **Aggro Drop:** ${it(4366, 'Target Dummy')} / ${it(4392, 'Advanced Target Dummy')} / ${it(16023, 'Masterwork Target Dummy')} — drops combat leash and absorbs lethal hits while you run.
- **Sprint Escape:** ${it(2459, 'Swiftness Potion')} (+50% run speed for 15s) and ${it(2820, 'Nifty Stopwatch')} (Badlands quest reward — 40% sprint for 10s, **does NOT share cooldown with potions!**).
- **Emergency Immunity:** ${it(3387, 'Limited Invulnerability Potion')} (6s physical immunity — stops melee bursts & fall damage) and **Alliance-only** ${it(5816, 'Light of Elune')} (Ashenvale quest — macro with Hearthstone for a 1-time guaranteed escape!).
- **CC & Debuff Breakers:** ${it(5634, 'Free Action Potion')}, ${it(9030, 'Restorative Potion')}, and ${it(10418, 'Glimmering Mithril Insignia')} (Blacksmithing anti-fear trinket).
- **HP Buffers:** ${it(250334, 'Elixir of Fortitude')}, ${it(1710, 'Greater Healing Potion')}, and ${it(13446, 'Major Healing Potion')} bound to an instant panic hotkey.

---

### 3. Deadliest WoW Forever-Specific Traps (Read Before Pulling!)

Classic veterans know about Stitches, Son of Arugal, and Elevator Boss — here are the **WoW Forever-original** killers that claim Hardcore characters:

1. **${g('guide-hall-of-thanes', 'Hall of Thanes (Lv 13–20)')}:** **Plunder** patrols the hallway and uses a heavy **Knock Away** that punts tanks straight into unpulled packs; **Durgen Dirgehammer** casts an 8-second AoE **Fear** that sends groups into Dark Iron Looters. *Rule: clear every room behind you and tank backs to walls!*
2. **${g('guide-ruins-of-lordaeron', 'Ruins of Lordaeron (Lv 15–22)')}:** **The Baron's Knockout** chunks ~50% of a tank's HP in one hit plus a stun — entering below 85% HP is an instant death. **The Abandoned** spawns via a 4-wave ambush in Market Square; pull back and stun *Life Drain*.
3. **${g('guide-excavation-site', 'Excavation Site: Wetlands (Lv 27–34)')}:** Dense Dark Iron patrol overlaps and caster bursts — never chain-pull around blind corners in the dig tunnels.
4. **${g('guide-city-of-dalaran', 'City of Dalaran (Lv 26–32)')}:** High spell burst from Violet Citadel/Underbelly casters; bring interrupts, Magic dispels, and line-of-sight pulls.
5. **${g('guide-zone-mount-hyjal', 'Mount Hyjal — Darkwhisper Gorge Entrance (Lv 55–60)')}:** Level 57–58 Hederine slayers, **Lady Hederine (Lv 61)**, and patrolling elites guard the road in from Winterspring — **NEVER ride solo through Darkwhisper Gorge at 55–57**; bring a group or stealth/invis!
6. **${g('guide-shapers-terrace', "The Shaper's Terrace (Lv 55–60)")}:** Devilsaurs cast a 5-second AoE Fear, Ravasaurs stack lethal bleeds, and **Direhorn Matriarch** stacks *Puncture* (+10% dmg taken/stack) and charges players over 10 yds away.

---

### 4. Tips for the 5 Hardcore Solo Elite Legacy Trials

The 12 Hardcore Legacy Points include **5 Solo Elite / Boss Trials** (1 pt per level bracket, must be killed **ungrouped before outleveling the bracket**):

- **Over-Prep Every Pull:** Walk in with full **Camping buffs** (Dec 18 fix: they pause cleanly if overlapped!), ${it(250334, 'Elixir of Fortitude')}, Food buff, Sharpening Stone/Wizard Oil, and a fresh **Target Dummy** off cooldown.
- **Clear Surrounding Patrols First:** 90% of solo elite deaths happen from a respawn or patrol add rather than the elite itself — clear a 40-yard perimeter and check timers before engaging.
- **Know Your Reset Line:** Before pulling, identify your exact sprint path (or reset rock/water jump) and keep ${it(2459, 'Swiftness Potion')} + ${it(10720, 'Gnomish Net-o-Matic Projector')} / slows ready if a resist streak hits.`
  };

  const PATCH_1602_HUB = {
    id: 'guide-patch-1602-ptr-hub',
    category: 'Dungeons & Raids',
    title: 'Patch 1.60.2 PTR Hub & Early 2027 Roadmap Tracker (Hardcore · Sundered Armor · Mounts)',
    source: 'Patch 1.60.2 PTR (Opened Dec 15–16, 2026) · Kaivax Dec 19 Developer Letter · Live Client Datamining',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/ability_warrior_sunder.jpg',
    summary: 'Living Patch 1.60.2 PTR tracker: Hardcore Ruleset launch (Feb 4, 2027), Self-Found & Free Mortal Transfers, unified Sundered Armor debuff rework for Warriors & Rogues, Skyborne SD/HD model updates, datamined mounts, and Blizzard\'s January 2027 roadmap preview.',
    content: `### Patch 1.60.2 Status Overview (As of January 1, 2027)

- **Live Realms:** Running **Build 1.60.1.71619** (Dec 15–23 hotfixes, Tier 1 raid nerfs, Vord'anaar Prison + Secret Boss Umbrinoth, Dec 22 Arcane/Fire Mage buffs, Winter Veil through Jan 2).
- **Public Test Realm (PTR):** **Patch 1.60.2 PTR** opened **December 15–16, 2026** with **Hardcore Ruleset** testing active right now.
- **Confirmed Release Date:** **Thursday, February 4, 2027 at 3:00 PM PST** (live countdown on the **[Operations Hub](#overview)**).

---

### 1. Confirmed Patch 1.60.2 Headline Features

| Feature | Confirmed PTR Details |
|---|---|
| **💀 Hardcore Ruleset** | Dedicated permadeath megarealm (one life, no resurrections). Includes optional **Self-Found** toggle (no AH, trade, or mail) and **Free Mortal Transfers** to standard Normal realms if you die. Full guide: ${g('guide-hardcore-launch-prep', 'Hardcore Launch Prep')}. |
| **🏆 12 Hardcore Legacy Points** | Separate from the standard 65-point Season 1 pool: **5 Level Milestones** (Lv 10/20/30/40/50), **2 Self-Found Milestones** (Lv 30 & Lv 60), and **5 Solo Elite Trials**, plus Lv 60 titles **the Undying** & **the Lone Survivor**. Track all 12 in the **[Legacy Tab](#legacy)**! |
| **🛡️ Unified "Sundered Armor" Debuff** | **Sunder Armor** (Warrior) and **Expose Armor** (Rogue) no longer conflict or require awkward overwrite rules — both apply and refresh a single shared **Sundered Armor** debuff stacking up to **5 times**! Major raid QoL win for physical DPS comps. |
| **🧝 Skyborne SD & HD Model Updates** | PTR client quietly added updated **Skyborne SD character models** alongside HD polish for players using Classic visual settings or Classic Purist mode. |
| **🐓 Datamined New Mounts** | **Golden Rooster** and **Golden Sea Turtle** mounts spotted in 1.60.2 PTR strings (acquisition methods not yet confirmed by Blizzard). |
| **🎒 Profession Titles & 40-Slot Reagent Bag** | 1.60.2 PTR datamining also surfaced **profession mastery titles** and a **40-slot reagent bag** (acquisition details still unconfirmed ahead of the January 2027 roadmap). |
| **⚒️ High-End Crafting Material Cuts** | 1.60.2 PTR reduces endgame crafting mat costs on several specialty items (*Dark Iron Brazier*, *Wisplight Lantern*, *Drums of Glory*, *Shroud of Stars*, *Moongazer's Lens*): **12 → 8** Arcanite Bars / Nexus Crystals / Cured Rugged Hides / Mooncloth, and **12 → 6** Delicate Arcanite Converters. |

---

### 2. What "Sundered Armor" Changes for Tier 1 Raids

Currently on live **1.60.1**, Warriors and Rogues have to carefully coordinate *Sunder Armor* vs *Improved Expose Armor* so tanks don't lose threat-building Sunder casts. In **Patch 1.60.2**:
- Warriors and Rogues contribute to the **same 5-stack Sundered Armor debuff**, letting tanks open immediately while Rogues help maintain armor shred without blocking Sunder Armor refreshes.
- Expect faster armor-shred ramp on short 10-man **Barrow Deeps** bosses and cleaner physical DPS uptimes on **Umbrinoth's** strict 8:30 berserk check.

---

### 3. Blizzard's December 19 Letter & January 2027 Roadmap

On **December 19, 2026**, Community Manager **Kaivax** posted an end-of-year update from the WoW Forever team with two key takeaways:
1. **Steadier Tuning Cadence:** The rapid-fire launch hotfix cadence (600+ item buffs, sweeping raid retunes, and weekly class passes) will slow down into steadier, more predictable patches now that early gearing has stabilized.
2. **January 2027 Roadmap Reveal:** Blizzard promised a full preview of **2027 content plans, systems, and class follow-ups** (with players closely watching **Frost Mage** after Dec 22's Arcane/Fire buffs, plus post-Tier 1 raid cadence and Season 1 progression).

📌 **Bookmark this page:** We will update this tracker the day Blizzard drops the January 2027 roadmap and each new 1.60.2 PTR build!`
  };

  const GUIDES = [PATCH_1602_HUB, HC_SURVIVAL_GUIDE, TIER05_GUIDE, QUELSHALLA_GUIDE, ARTISANS_TIER_GUIDE, DPS_META_EDITORIAL, PVP_PLAYBOOK, BUFF_STACKING, CLASS_MOUNTS_QUESTS, FOREVER_REPS];
  const ids = new Set(GUIDES.map(x => x.id));
  window.WOW_COMPENDIUM_GUIDES = GUIDES;
  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = (window.WOW_TOOLS_DATA.guides || []).filter(x => !ids.has(x.id)).concat(GUIDES);
  }
})();
