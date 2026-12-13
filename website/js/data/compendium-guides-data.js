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
    source: 'Blizzard Dec 9–11 Hotfixes · camping-matrix-data.js · consumables-data.js',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_holy_mindvision.jpg',
    summary: 'Exact stacking rules in WoW Forever: why World Buffs are disabled inside Tier 1 raids, the complete Camping Object vs Class Buff mutual-exclusion table, 1-hour Elixir changes, and Raid Buff/Debuff coverage.',
    content: `### 1. World Buffs in WoW Forever: Disabled Inside Raids

Unlike 2019 Classic Era, **WoW Forever removes the World Buff meta from raiding**:

- **Strict Raid Ban:** Every World Buff (*Rallying Cry of the Dragonslayer*, *Warchief's Blessing / Might of Stormwind*, *Songflower Serenade*, *Dire Maul Tribute*, *Darkmoon Faire Sayge fortunes*) carries **"No effect while in a raid instance"** and is **immediately stripped/nullified** upon zoning into **The Barrow Deeps (10m)**, **Hyjal Summit (20m)**, or **Onyxia's Lair (40m)**.
- **Where World Buffs DO Work:** Open-world farming, **5-player dungeons** (Blackmaw Hold, Shaper's Terrace, Strat/Scholo/DM), World PvP, and leveling.
- **Capital-Wide Drops (Dec 9 Hotfix):** World Buff turn-ins now apply globally across **all faction capital cities** (not just Stormwind/Orgrimmar and no longer spamming low-level zones like The Barrens).

---

### 2. Camping Buffs vs. Class Buffs (Exact Mutual-Exclusion Matrix)

WoW Forever's **Camping** profession objects let small groups and 10-man raids cover missing class buffs—**they DO NOT stack with their matching class buff** (verified from \`camping-matrix-data.js\`):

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
| **Level 40 Free Mount** | Train **Summon Warhorse** / **Summon Forsaken Warhorse** at your Paladin trainer | Zero mount gold required at Level 40—saves ~100g immediately! |
| **Step 1: Initiation (60)** | Speak to your Paladin Master (**Lord Grayson Shadowbreaker** in Stormwind Cathedral for Alliance; **Undercity Royal Quarter / Tirisfal Paladin Master** for Horde Undead Paladins) | Requires Level 60 + Level 40 Warhorse learned |
| **Step 2: Sanctified Materials** | Gather **6 Arcanite Bars**, **40 Runecloth**, **10 Arthas' Tears**, **5 Stratholme Holy Water** (crates in Stratholme), **1 Azerothian Diamond**, **1 Pristine Black Diamond**, plus vendor-purchased **Arcanite Barding** & **Manna-Enriched Horse Feed** | Buy **Stratholme Holy Water** while farming Undead Strat for Pre-BiS; craft/buy Arcanite Bars early |
| **Step 3: Dire Maul West** | Clear to **Tendris Warpwood** / **Immol'thar** area to cleanse the **Arcanite Barding** and recover the **Ancient Equine Spirit** blessing | Bring a standard 5-man Dire Maul West group |
| **Step 4: Scholomance Finale** | Enter **Scholomance** (Rattlegore's cellar) and activate the **Divination Scryer** to summon 4 waves of Undead Spirits followed by **Death Knight Darkreaver** | **Pro Tip:** Use **Judgement of Wisdom/Light** to match the spirit aura mechanics and bring an off-healer or Paladin stack—multiple Paladins can complete the kill on a single summon! |

💡 See our dedicated ${g('guide-undead-paladin', 'Horde Undead Paladin (Forsaken Crusader) Guide')} for lore, racial synergies (*Will of the Forsaken* + plate healing/tanking), and starter quests.

---

### 2. Warlock Epic Mount: **Dreadsteed of Xoroth** (Level 60)

Starts with **Mor'zul Bloodbringer** at Altar of Storms in Burning Steppes (open to both Alliance and Horde Warlocks):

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

  const GUIDES = [PVP_PLAYBOOK, BUFF_STACKING, CLASS_MOUNTS_QUESTS, FOREVER_REPS];
  const ids = new Set(GUIDES.map(x => x.id));
  window.WOW_COMPENDIUM_GUIDES = GUIDES;
  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = (window.WOW_TOOLS_DATA.guides || []).filter(x => !ids.has(x.id)).concat(GUIDES);
  }
})();
