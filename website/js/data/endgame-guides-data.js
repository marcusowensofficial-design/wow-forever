/**
 * World of Warcraft: Forever - Endgame Guides (Level 60 & Tier 1 raid prep)
 * Onyxia attunement (Drakefire Amulet) for both factions, a level 60 checklist,
 * Barrow Deeps & Hyjal Summit prep (boss rosters, Hyjal flasks) and the Onyxia encounter
 * (Classic baseline). Raid guides label every claim: Confirmed / Game data / Classic / Unknown.
 *
 * Sources (checked November 22, 2026):
 *  - Blizzard: "World of Warcraft: Forever Raid Overview — Locations, Raid Sizes and Attunement" (Oct 20, 2026)
 *  - Wowhead Forever quest data (quest names, objectives and quest levels for every step)
 *  - Fan guides for level requirements and coordinates Blizzard has not published
 *    (Timesaver, Conquest Capped, wow4ever.quest, MMONerds, wowforeverleveling.com)
 *  - This site's own hotfix log (core-data.js) and reputation data (reputation-data.js)
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const q = (id, name) => `[${name}](https://www.wowhead.com/forever/quest=${id})`;
  const g = (id, label) => `[${label}](#guides/${id})`;

  const ONYXIA = {
    id: 'guide-onyxia-attunement',
    pinned: 5, pinLabel: 'Raid Prep', raid: true,
    title: 'Onyxia Attunement: Drakefire Amulet Quest Chain (Alliance & Horde)',
    category: 'Dungeons & Raids',
    source: 'Blizzard raid overview · Wowhead Forever quest data · community attunement guides',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_jewelry_talisman_11.jpg',
    summary: 'Every step of the Drakefire Amulet chain for both factions. Every raider needs the amulet in their bags to enter Onyxia\'s Lair (live since December 9).',
    content: `### Overview: Why Start Now

**Onyxia's Lair** (40-player, Dustwallow Marsh) is **live now** (opened **December 9, 2026**) alongside Barrow Deeps and Hyjal Summit. Blizzard requires **each member of the raid to carry the Drakefire Amulet** to enter. It only has to be in your bags, not equipped. The chain sends you through Blackrock Depths and Blackrock Spire several times, so start it as soon as you hit 55–60.

| Parameter | Drakefire Amulet Attunement |
|---|---|
| **Reward** | [Drakefire Amulet](https://www.wowhead.com/forever/item=16309): Neck, item level 63, +10 Stamina, +15 Fire Resistance, requires level 50 |
| **Alliance start** | Helendis Riverhorn, Morgan's Vigil, Burning Steppes (about \`85.7, 69.0\`) |
| **Horde start** | Warlord Goretooth, Kargath, Badlands (\`5.8, 47.5\`) |
| **Dungeons involved** | ${g('guide-dungeon-blackrock-depths', 'Blackrock Depths')} (Alliance), ${g('guide-dungeon-lower-blackrock-spire', 'Lower Blackrock Spire')} (Horde), ${g('guide-dungeon-upper-blackrock-spire', 'Upper Blackrock Spire')} (both) |
| **Final boss** | General Drakkisath, Upper Blackrock Spire |
| **Raid lockout** | Weekly (Blizzard's current plan for all raids) |

⚠️ **Level requirements:** Blizzard has not published the minimum levels. Community guides report **48** to start the Alliance chain (most later steps need **50**) and **55** for every Horde step. Quest levels on Wowhead run from 54 to 60, so plan to finish at 60 either way.

🔒 **No shortcut:** Community guides report that the Chipped Drakefire Amulet skip from Classic is not sold in Forever. Every raider runs the full chain on each character.

---

### Alliance Chain (16 Quests)

#### Part 1: The True Masters (Burning Steppes, Redridge, Stormwind)
1. ${q(4182, 'Dragonkin Menace')}: **Helendis Riverhorn** at Morgan's Vigil. Kill 15 Black Broodlings, 10 Black Dragonspawn, 4 Black Wyrmkin and 1 Black Drake in the Burning Steppes. Shareable.
2. ${q(4183, 'The True Masters')} (part 1): take Helendis's letter to **Magistrate Solomon** in the Lakeshire town hall, Redridge Mountains.
3. ${q(4184, 'The True Masters')} (part 2): take Solomon's Plea to **Highlord Bolvar Fordragon** in Stormwind Keep.
4. ${q(4185, 'The True Masters')} (part 3): speak with **Lady Katrana Prestor** next to Bolvar, then with Bolvar again.
5. ${q(4186, 'The True Masters')} (part 4): bring Bolvar's Decree back to Solomon in Lakeshire.
6. ${q(4223, 'The True Masters')} (part 5): Solomon sends you to **Marshal Maxwell** at Morgan's Vigil (about \`84.7, 68.9\`).
7. ${q(4224, 'The True Masters')} (part 6): find **Ragged John** in the north of the Burning Steppes (about \`65.0, 23.6\`), hear his story, then report to Maxwell.

#### Part 2: Marshal Windsor (Blackrock Depths)
8. ${q(4241, 'Marshal Windsor')}: find Windsor in the **Detention Block** of ${g('guide-dungeon-blackrock-depths', 'Blackrock Depths')}. High Interrogator Gerstahn drops the Prison Cell Key; rogues can pick the cell doors.
9. ${q(4242, 'Abandoned Hope')}: give Maxwell the bad news.
10. ${q(4264, 'A Crumpled Up Note')}: a rare drop from Blackrock Depths mobs starts this quest. Bring it to Windsor in his cell. Not shareable, so anyone who sees it drop should loot it.
11. ${q(4282, 'A Shred of Hope')}: recover Windsor's Lost Information from **Golem Lord Argelmach** and **General Angerforge** (Shadowforge City, past the Shadowforge Key gate).
12. ${q(4322, 'Jail Break!')}: escort Windsor to his confiscated gear and free his friends on the way. The quest fails if he dies. Return to Maxwell.

#### Part 3: The Great Masquerade (Stormwind)
13. ${q(6402, 'Stormwind Rendezvous')}: go to the Stormwind city gates and speak with **Squire Rowe** so Windsor knows you have arrived.
14. ${q(6403, 'The Great Masquerade')}: follow and protect Reginald Windsor through Stormwind to the keep, where Lady Prestor is unmasked. If Windsor does not appear, talk to Squire Rowe again.
15. ${q(6501, 'The Dragon\'s Eye')}: Bolvar gives you the Fragment of the Dragon's Eye. Find someone who can restore its power: **Haleh** at the top of Mazthoril, Winterspring (about \`54.5, 51.2\`).
16. ${q(6502, 'Drakefire Amulet')}: Haleh sends you to kill **General Drakkisath** in ${g('guide-dungeon-upper-blackrock-spire', 'Upper Blackrock Spire')} for the Blood of the Black Dragon Champion. Bring it back to her for the amulet.

---

### Horde Chain (15 Quests)

#### Part 1: Blackrock Spire & Orgrimmar
1. ${q(98325, 'Blood and Thunder')} (new in Forever): speak to **Warlord Goretooth** in Kargath, Badlands, to join the Kargath Expeditionary Force.
2. ${q(4903, 'Warlord\'s Command')}: kill **Highlord Omokk**, **War Master Voone** and **Overlord Wyrmthalak** in ${g('guide-dungeon-lower-blackrock-spire', 'Lower Blackrock Spire')} and recover the Important Blackrock Documents. Return to Goretooth. Not shareable.
3. ${q(4941, 'Eitrigg\'s Wisdom')}: speak with **Eitrigg**, then **Thrall**, in Thrall's chamber in Orgrimmar.
4. ${q(4974, 'For The Horde!')}: kill **Warchief Rend Blackhand** and bring his head to Thrall. The head drops for everyone on the quest.
5. ${q(6566, 'What the Wind Carries')}: listen to Thrall's story.
6. ${q(6567, 'The Champion of the Horde')}: find **Rexxar**, who walks the roads of Desolace between the Stonetalon Mountains and Feralas.
7. ${q(6568, 'The Testament of Rexxar')}: deliver Rexxar's Testament to **Myranda the Hag** at Sorrow Hill, Western Plaguelands (\`50.8, 77.8\`).

#### Part 2: The Disguise
8. ${q(6569, 'Oculus Illusions')}: collect **20 Black Dragonspawn Eyes** in Upper Blackrock Spire. Rookery Hatchers and Guardians, Rage Talon Dragonspawn and Flamescales drop them most often.
9. ${q(6570, 'Emberstrife')}: Myranda gives you the Amulet of Draconic Subversion. Go to **Emberstrife's Den** in the Wyrmbog, southern Dustwallow Marsh (about \`56.6, 87.6\`). Equip the amulet **inside the den** (it does not work outside), then speak with Emberstrife.

#### Part 3: The Test of Skulls (elite drakes: bring a group)
10. ${q(6582, 'The Test of Skulls, Scryer')}: blue drake **Scryer** in Mazthoril, Winterspring.
11. ${q(6583, 'The Test of Skulls, Somnus')}: green drake **Somnus** in the Swamp of Sorrows, near the Sunken Temple.
12. ${q(6584, 'The Test of Skulls, Chronalis')}: bronze drake **Chronalis** at the Caverns of Time entrance, Tanaris.
13. ${q(6585, 'The Test of Skulls, Axtroz')}: red drake **Axtroz** at the gates of Grim Batol, Wetlands. Emberstrife only offers this one after the other three.

Each skull drops for everyone on the quest, so one group can finish all four together.

#### Part 4: Ascension
14. ${q(6601, 'Ascension...')}: Emberstrife gives you the Dull Drakefire Amulet. Take it to **Rexxar** in Desolace.
15. ${q(6602, 'Blood of the Black Dragon Champion')}: kill **General Drakkisath** in ${g('guide-dungeon-upper-blackrock-spire', 'Upper Blackrock Spire')} (the disguise does not work there), loot his blood and return to Rexxar, who turns the Dull amulet into the Drakefire Amulet.

⚠️ **Where is Rend?** Blizzard's Forever raid overview says you fight Rend in **Lower** Blackrock Spire. In Classic, and in Wowhead's Forever loot data, he is in **Upper** Blackrock Spire. If he is not where you expect, check the other wing.

---

### Group Planning Tips

- **Batch Drakkisath kills:** both factions end on Drakkisath, and community guides report the blood drops for everyone on the quest. One Upper Blackrock Spire run can finish the whole guild.
- **Escorts:** Jail Break! and The Great Masquerade fail if Windsor dies. Bring a healer and clear ahead of him.
- **Upper Blackrock Spire access:** Classic needed a Seal of Ascension to open the door. Blizzard has not confirmed whether Forever still does, so bring someone who has one (see the ${g('guide-dungeon-lower-blackrock-spire', 'Lower Blackrock Spire guide')}).
- **Fire resistance:** Blizzard advises building fire resistance before Onyxia but gives no target. The amulet itself adds +15. See the ${g('guide-level-60-checklist', 'Level 60 Checklist')} for prep.

📦 Sources: quest names, objectives and order are checked against Wowhead Forever quest data and Blizzard's raid overview. Level requirements and NPC coordinates come from community guides and may change.`
  };

  const CHECKLIST = {
    id: 'guide-level-60-checklist',
    pinned: 2, pinLabel: 'Raid Prep', raid: true,
    title: 'Level 60 Checklist: Tier 1 Raids Progression (Barrow Deeps, Hyjal & Onyxia)',
    category: 'Dungeons & Raids',
    source: 'Blizzard hotfix notes · this site\'s data · community level 60 guides',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/achievement_level_60.jpg',
    summary: 'Just hit 60? The priority order for Tier 1 raiding: Onyxia attunement, riding, pre-raid gear, fire resistance, reputations, Legacy points and gold.',
    content: `### Overview: The Order That Matters

Barrow Deeps (10-player), Hyjal Summit (20-player) and Onyxia's Lair (40-player) are **live now** (opened **December 9, 2026**) and reset weekly. Barrow Deeps and Hyjal Summit only need level 60. Onyxia needs an attunement, so it comes first.

| Priority | Task | Why now |
|---|---|---|
| **1** | Onyxia attunement | The only task with a hard deadline: no amulet, no entry |
| **2** | Journeyman Riding | Saves hours on every attunement and dungeon trip |
| **3** | Pre-raid gear | Fill your weakest slots and your weapon first |
| **4** | Fire resistance & consumables | Onyxia is a fire fight; world buffs don't work in raids |
| **5** | Reputations, Legacy points, gold | Steady progress you can do between runs |

---

### 1. Start the Onyxia Attunement

Every raider needs the Drakefire Amulet in their bags. The chain runs through Blackrock Depths and Blackrock Spire, so start it on your first day at 60.

🎯 Full step-by-step chain for both factions: ${g('guide-onyxia-attunement', 'Onyxia Attunement guide')}.

---

### 2. Train Journeyman Riding

Every trainer, the Honored discount and the free first mount: ${g('guide-riding-first-mount', 'Riding & Your First Mount')}.

- **Cost (community reports from the client):** about **1,000 gold** for Journeyman Riding (mount speed 60% → 100%), plus about **200 gold** for a swift mount.
- **Discount:** reaching **Honored** with your home faction gives 10% off riding training. Skyborne get it from Genn Fairweather on Zephras Isle (fixed in the Nov 19 hotfix).
- **Class mounts:** Paladins and Warlocks have class quests for their level 60 mounts.

---

### 3. Collect Pre-Raid Gear

- **BiS lists:** open the BiS tab and pick **Level 60 Pre-Raid** for your spec's full list, with drop sources.
- **Classic dungeons:** ${g('guide-dungeon-stratholme', 'Stratholme')}, ${g('guide-dungeon-scholomance', 'Scholomance')}, ${g('guide-dungeon-dire-maul', 'Dire Maul')}, ${g('guide-dungeon-blackrock-depths', 'Blackrock Depths')}, ${g('guide-dungeon-lower-blackrock-spire', 'Lower')} and ${g('guide-dungeon-upper-blackrock-spire', 'Upper Blackrock Spire')}. Each guide lists the BiS items it drops and which specs want them.
- **New Forever dungeons:** ${g('guide-blackmaw-hold', 'Blackmaw Hold')} (55–60, Azshara) and ${g('guide-shapers-terrace', 'Shaper\'s Terrace')} (58–60, Un'Goro Crater; bring Power Crystals).
- **Upgrade order:** weapon first, then your weakest slots. Don't chase every BiS piece before raids open.
- **Reset cap:** since the Nov 20 hotfix you can enter each dungeon **5 times per hour** (was 10). Plan farming runs around it.

⏰ **Time-limited:** since the Nov 13 hotfix, you can permanently exchange a **Blessed Band of Light** for a **Channeler's Ring** at Pix Xizzix's vendor, but only **until raids open**.

---

### 4. Fire Resistance & Consumables

- **Fire resistance:** Blizzard advises building it before Onyxia but has not given a target. The Drakefire Amulet adds +15. Crafted fire resistance gear and the cloak enchant are the easiest additions.
- **World buffs:** they still work in the open world and dungeons (since **Dec 9**, *Warchief's Blessing*, *Might of Stormwind*, and *Rallying Cry of the Dragonslayer* apply across **all six capital cities**, while *Warchief's Blessing* and *Might of Stormwind* no longer apply in starter zones), but they have **no effect inside raids**. Since Dec 3, Dire Maul Tribute buffs also clear on death, and since Dec 7, BoP encounter rewards (including the Tribute chest) require being present for the boss kill. Spend your raid prep on flasks, elixirs and food instead, and bring spares for wipes.
- **Darkmoon Faire Decks (Dec 9):** Darkmoon Faire Decks are now **operational** — turn in completed decks for raid trinkets.
- **Health & consumables (Dec 1 hotfix):** Stamina above 20 now grants **15 health per point** (was 10), raising typical level 60 health pools by ~35%, and healing potions, bandages, food, and drinks restore **+25%** more.
- **Camp buffs:** player campfires still matter. The Permanence and Gourmand Legacy perks make party and food buffs last longer (see ${g('guide-camping-master', 'Camping')}).

---

### 5. Reputations Worth Starting

| Faction | Where | Why |
|---|---|---|
| **Argent Dawn** | Quartermasters in Eastern Plaguelands (\`71.8, 50.2\`) and Western Plaguelands (Chillwind Camp \`42.8, 83.7\`; the Bulwark \`26.6, 55.2\`) | Scourgestones from Stratholme and Scholomance; recipes at Honored and Revered |
| **Timbermaw Hold** | Meilosh, Felwood (\`65.7, 2.8\`) | Recipes and gear from furbolg turn-ins |
| **Thorium Brotherhood** | Searing Gorge / Blackrock Depths | Classic source of fire resistance crafting recipes |
| **Guardians of Hyjal** (new) | Mount Hyjal | Forever faction tied to the Hyjal raids; rewards not confirmed yet |

---

### 6. Legacy Points

- Reaching **60** awards your third class Legacy milestone (after 25 and 45).
- **Dungeons:** clear 6, 10 and then 17 different dungeons for the Novice, Experienced and Master Spelunker challenges. Since the Nov 13 hotfix, Balnazzar in Stratholme counts.
- **Professions:** crafting professions award Legacy points at 150, 225 and 300.
- **Raids:** Onyxia, Hyjal Summit, and Barrow Deeps each have live Season 1 Conqueror challenges (plus 12 separate Hardcore Legacy Points arriving Feb 4, 2027).

See the ${g('guide-legacy-talents', 'Legacy System guide')} for the perk trees.

---

### 7. Gold Without XP-to-Gold

- At 60, finished quests **do not** turn XP into gold. To make up for it, most **level 48+ quests now reward gold** directly (since the Nov 10 hotfix).
- **Save your 55–60 quests** and do them at 60 for both gold and gear.
- **Sell what raiders need:** flasks, elixirs, fire resistance gear and enchanting materials will be in demand in the week before December 9.
- **Dual Spec** costs 50 gold at a trainer (unlocked at level 40). It's worth having a raid spec and a farming or PvP spec (${g('guide-dual-spec-economics', 'Dual Spec guide')}).

---

### 8. PvP at 60 (Optional)

- **Alterac Valley** (40v40) is open to levels 51–60. Since the Nov 17 hotfix, its quests are level 58.
- **Darkspear Islands** (15v15) and **Warsong Gulch** (flag capture honor buffed from 80 → **180** on Dec 10) also have a level 60 bracket.
- Honor buys a blue PvP set, which makes a solid pre-raid backup (${g('guide-pvp-ranks', 'PvP Honor Ranks guide')}).

---

### Live Tier 1 Raids Status (Dec 9 Launch · Dec 16 Nerfs Live)

| Milestone | Status |
|---|---|
| **Barrow Deeps (10m)** | ✅ Live (8 Standard + Secret Boss Umbrinoth · Dec 16 nerfs applied) |
| **Hyjal Summit (20m)** | ✅ Live (13 Bosses · Dec 16 nerfs applied · Big Bauble Bag 22-slot reward) |
| **Onyxia's Lair (40m)** | ✅ Live (Drakefire Amulet attunement · -33% HP Dec 16 tuning) |
| **Hardcore (1.60.2 PTR)** | 🔥 PTR Active — Official Hardcore Ruleset launches Feb 4, 2027 |

📦 Sources: hotfix dates come from Blizzard's notes in this site's news feed. Riding costs and some reputation details come from community guides and may change.`
  };

  const it = (id, name) => `[${name}](https://www.wowhead.com/forever/item=${id})`;

  // Status legend used by the raid guides below. Upgrade a line to ✅ only after it is seen in game.
  const LEGEND = `| Label | Meaning |
|---|---|
| ✅ **Confirmed** | Published by Blizzard or verified in game |
| 📋 **Game data** | Found in the game files (Legacy achievements, Wowhead Forever), not yet seen in the raid |
| 📜 **Classic baseline** | How it worked in Classic; Forever may have changed it |
| ❓ **Unknown** | Not confirmed in game yet. Updated as live raid data lands |`;

  const HYJAL_RAIDS = {
    id: 'guide-tier1-barrow-deeps-hyjal-prep',
    pinned: 3, pinLabel: 'Raid Prep', raid: true,
    title: 'Barrow Deeps & Hyjal Summit: Boss Rosters, Dec 16 Nerfs, Umbrinoth & Raid Prep',
    category: 'Dungeons & Raids',
    source: 'Blizzard Dec 10–18 Hotfixes · ForeverDungeonJournal · Wowhead Dec 14 Raid Loot Overhaul (#384226)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_herb_heartblossom.jpg',
    summary: 'Confirmed sizes, entrances, live boss rosters (including secret 9th Barrow Deeps boss Umbrinoth), Dec 16 sweeping raid nerfs (-15% trash HP, Wild King -40% HP), Dec 14 Loot Overhaul (375+ items to iLvl 68–72), Big Bauble Bag 22-slot reward, and Hyjal flasks.',
    content: `### Overview: Live Tier 1 Raids & Dec 14–18 Updates

The two brand-new Tier 1 raids, **The Barrow Deeps** (10-player) and **Hyjal Summit** (20-player), are **live now** (opened **December 9, 2026**) alongside ${g('guide-onyxia-encounter', 'Onyxia\'s Lair')}.

- **🔥 Dec 16 Sweeping Raid Nerfs (NOW LIVE):** Acknowledging launch tuning drove prohibitive consumable costs, Blizzard cut all non-boss trash by **-15% HP / -10% melee** across both raids alongside major boss cuts (including *The Wild King* **-40% HP / -30% melee / -60% Dreamfall**, *Vaelorian* **-40% HP**, *Bandalar* & *Old Gloomlurker* **-30% melee**, *Kathris* **-20% HP / -80% Fragmented Soul**, extended *Well of Sorrow* enrage, and *Onyxia* **-33% HP**). **Secret 9th Barrow Deeps boss Umbrinoth was explicitly excluded** to stay an elite challenge!
- **📦 Dec 14 Raid Items Overhaul (375+ Items Buffed):** Upgraded **Onyxia's Lair (19)**, **The Barrow Deeps (42)**, **Hyjal Summit (159)**, all **18 Tier 1 Sets**, and **Quel'Serrar** to **iLvl 68–72** (2H ~67 DPS, 1H ~51.5 DPS).
- **🎒 Dec 15 Hyjal Quest Fix (22-Slot Bag!):** *"The Wild King Must Die"* now rewards **Big Bauble Bag** (Unique BoP 22-slot bag) — if you finished it before the fix, claim it retroactively from **Rix Xizzix** in Booty Bay (\`/way 28.4, 75.8\`).
- **👻 Dec 17–18 QoL Fixes:** Dead raiders in Barrow Deeps can talk to the ghostly **Fallen Warden** near the Winterspring entrance to teleport to the Mount Hyjal entrance; *Cache of the Wardens* spawns unlocked; *Conqueror of the Deeps* credit fixed for Del'lynar & Sonya.

This guide labels every fact by verification status:

${LEGEND}

| | The Barrow Deeps | Hyjal Summit |
|---|---|---|
| **Size** | ✅ 10-player | ✅ 20-player |
| **Bosses** | ✅ 8 Standard + **1 Secret (Umbrinoth)** | ✅ 13 |
| **Where** | ✅ Mount Hyjal, Winterspring (with Fallen Warden spirit teleport) & Blackmaw Hold | ✅ Mount Hyjal, beside Nordrassil |
| **Attunement** | ✅ None for Bosses 1–5; Brooch of the Wardens for 6–8; Resurrect Sonya for #9 | ✅ None required |
| **Lockout** | ✅ Weekly | ✅ Weekly |
| **Layout** | ✅ Several paths + Vord'anaar Prison + hidden Umbrinoth chamber | ✅ Bandalar first, then routes above and below ground |
| **World buffs** | ✅ No effect inside raids | ✅ No effect inside raids |
| **Dec 10–16 Tuning** | ✅ Dec 10 (-25% melee) + **Dec 16 (-15% trash HP / -10% melee, boss cuts, Well timer extended; Umbrinoth unnerfed)** | ✅ Dec 10 (-25% melee) + **Dec 16 (-15% trash HP / -10% melee, Wild King -40% HP, Bandalar/Gloomlurker -30% melee, Vaelorian -40% HP, Kathris -20% HP)** |

🗺️ Getting there and the zone quests: ${g('guide-zone-mount-hyjal', 'Mount Hyjal zone guide')}. The road in has elite level 57–58 mobs, so travel in a group.

---

### The Barrow Deeps: Boss Roster (8 + Secret Boss #9)

✅ Verified in game and against Blizzard's **December 10–18 hotfix** notes. All non-encounter trash received **-25% melee (Dec 10)** plus **-15% HP & -10% melee (Dec 16)**.

| # | Encounter | Confirmed Dec 10–18 Tuning & Notes |
|---|---|---|
| 1 | **Chillhowl** | ✅ Dec 10 HP -20% / *Blizzard* -10%; further Dec 16 HP & melee nerfs |
| 2 | **Khalith the Dreadspinner** | ✅ Dec 10 HP -10% / *Ruinous Blight* initial -10%; further Dec 16 nerfs |
| 3 | **Amethrax** | ✅ Dec 10 *Geode Pulse* -10%; further Dec 16 HP & melee nerfs |
| 4 | **Elder Tangleclaw** | ✅ Dec 10 Boss & Totems HP -20%; further Dec 16 nerfs |
| 5 | **Well of Sorrow** | ✅ Dec 10 HP & *Power Overwhelming* -20%; **Dec 16 enrage timer extended** |
| 6 | **Ravus and Darlissa** | ✅ Vord'anaar Prison (Brooch key) — shared HP dual-boss + charm CC |
| 7 | **Del'lynar Songwood** | ✅ Vord'anaar Prison — alternating 4-player Arcane Orb soaks; Dec 17 credit fixed |
| 8 | **Sonya Darkhallow** | ✅ Vord'anaar Final Boss — Dark Phases & 20% Avatar swap; **resurrect her corpse to unlock #9!** |
| 9 | **🔥 Umbrinoth (Secret)** | ✅ **Hidden Pit Lord — EXCLUDED from Dec 16 nerfs!** 8:30 berserk, iLvl 72–75 loot (*Armplates of Dominion*, *Umbrinoth's Heart*) & *Quel'Shalla* quest |

---

### Hyjal Summit: Boss Roster (13)

✅ Verified in game and against Blizzard's **December 10–17 hotfix** notes. All non-encounter trash received **-25% melee (Dec 10)** plus **-15% HP & -10% melee (Dec 16)**.

| # | Encounter | Confirmed Dec 10–17 Tuning & Notes |
|---|---|---|
| 1 | **Bandalar** | ✅ Dec 10 HP -20% / Thorns -15%; **Dec 16 melee -30% & Thorns Aura -40%** |
| 2 | **Ancient of Decay** | ✅ Dec 10 HP -20% / *Mycosis* -20%; Dec 16 trash & tuning pass |
| 3 | **Time-Lost Battalion** | ✅ Dec 10 *Chaotic Attack* / *Phasic Rend* -10%; **Dec 16 Vaelorian HP -40% & melee -20%** |
| 4 | **Sylvestris Dusksong** | ✅ Shared-HP Huntress & Stormwraith duo |
| 5 | **Old Gloomlurker** | ✅ Dec 10 Horrors HP -25% / *Gruesome Wail* -10%; **Dec 16 melee -30%** |
| 6 | **Gharalis the Abyssal** | ✅ Dec 10 *Boiling Scream* initial -10%, periodic -20% |
| 7 | **Kathris the Haunted** | ✅ **Dec 16 HP -20%, *Fragmented Soul* HP -80%**, *Tortured Mind* tuned |
| 8 | **Anara Chillwind** | ✅ Dec 10–11: HP -20%, *Singularity* / *Starfall* / *Lunar Venting* -35% (resistable); Dec 17 reset boundary fix |
| 9 | **Elder Minderel** | ✅ Dec 10 HP & *Moonfire* -10%; Dec 17 reset & scripting fixes |
| 10 | **Tracker Stillwind** | ✅ Outer Summit cliff boss (Tier 1 Boots + *Tome of Tranquilizing Shot*) |
| 11 | **Council of Thorns** | ✅ 4-Druid council; Dec 17 reset & scripting fixes |
| 12 | **Nythus the Dreambound** | ✅ Drops Stage 1 of **Taldramir** Healer Legendary Staff |
| 13 | **The Wild King** | ✅ **Dec 16 (clarified Dec 17): HP -40%, melee -30%, *Dreamfall* -60%** · Quest *"The Wild King Must Die"* rewards **Big Bauble Bag (22-slot)**! |

---

### Hyjal-Only Flasks (New in Forever)

📋 Four new Alchemy flasks give **+30 Stamina** everywhere, plus a bonus that **only works in Mount Hyjal, Hyjal Summit and the Barrow Deeps**. They are not useful in Onyxia's Lair. Each lasts **2 hours**, persists through death, and requires level 55. Only one flask can be active at a time. Stats were checked against Wowhead Forever's item data on November 23.

| Flask | Hyjal bonus | Reagents |
|---|---|---|
| ${it(274273, 'Flask of Natural Accuracy')} | +2% Hit Chance | 1 ${it(248822, 'Death Lotus')}, 12 ${it(248821, 'Demonsage')}, 9 ${it(13464, 'Golden Sansam')}, 1 ${it(18256, 'Imbued Vial')} |
| ${it(274274, 'Flask of Natural Aggression')} | +2% Critical Strike Chance | 1 Death Lotus, 18 Demonsage, 6 ${it(13465, 'Mountain Silversage')}, 1 Imbued Vial |
| ${it(274275, 'Flask of Natural Precision')} | 2% less chance to be dodged or parried | 1 Death Lotus, 12 ${it(248823, 'Marefoil')}, 9 ${it(13463, 'Dreamfoil')}, 1 Imbued Vial |
| ${it(274276, 'Flask of Natural Swiftness')} | +2% Haste | 1 Death Lotus, 18 Marefoil, 6 ${it(13467, 'Icecap')}, 1 Imbued Vial |

Recipes: ${it(274277, 'Accuracy')}, ${it(274278, 'Aggression')}, ${it(274279, 'Precision')}, ${it(274280, 'Swiftness')}. Where to get them is ❓ on this site so far.

💰 **Gold tip:** Death Lotus, Demonsage and Marefoil are new Forever herbs and every flask needs a Death Lotus. Herbalists should start stockpiling now. See the ${g('guide-zone-mount-hyjal', 'Mount Hyjal guide')} for where they grow.

---

### Prep Checklist (Safe to Do Now)

1. **Gear:** fill your weakest slots from the BiS tab's **Level 60 Pre-Raid** lists. Weapon first.
2. **Flasks:** decide which Hyjal flask fits your spec. Hit suits casters and physical DPS below the hit cap, Haste or Crit suits everyone else, and Precision suits melee.
3. **Other consumables:** they work inside raids even though world buffs don't. Forever added new elixirs, food and potions for every role. Full lists: ${g('guide-tier1-raid-consumables', 'Tier 1 Raid Consumables by Role')}.
4. **Reputation:** start **Guardians of Hyjal** (new in Forever). Its rewards are ❓, but it is the raid zone's faction.
5. **Group:** plan a 10-player and a 20-player roster. With the weekly lockout, a guild can run both raids every week.

---

### Brooch of the Wardens & Tier 1 Token Drops (Live Dec 10–11)

- **Barrow Deeps 3 Locked Bosses (Vord'anaar Prison):** The first 5 Barrow Deeps bosses drop 5 Corrupted Shards (${it(277172, 'Chillhowl')}, ${it(277174, 'Dreadspinner')}, ${it(277179, 'Amethrax')}, ${it(277175, 'Tangleclaw')}, and Well of Sorrow). Combine them into ${it(277154, 'Corrupted Gemstone')} to start ${q(96265, 'Secret of the Barrow Deeps')}, then purchase ${it(277153, 'Intricate Filigree')} (200g, **Honored** with The Watchers from **Nelanna Keeneye** at \`/way 52.8 40.4\` Winterspring) to forge ${it(277136, 'Brooch of the Wardens')} and unlock the final 3 bosses.
- **Tier 1 Token Redemption (**Loren Ravenlock**, Mount Hyjal):**
  - **Harbinger** (Warrior / Shaman / Warlock) · **Sentinel** (Paladin / Rogue / Priest) · **Warden** (Hunter / Mage / Druid)
  - **Head:** Onyxia (Onyxia's Lair — requires ${it(285808, 'Eye of Blackhand')} & ${it(285868, 'Eye of Drakkisath')} from UBRS)
  - **Shoulder:** Kathris the Haunted (Hyjal Summit — requires ${it(285872, 'Mantle of the Grand Crusader')} & ${it(285873, 'Shattered Pauldron of Rivendare')} from Stratholme)
  - **Chest:** The Wild King (Hyjal Summit) · **Feet:** Tracker Stillwind (Hyjal Summit)
  - **18 Tier 1 Sets:** 6 pieces per set with a **5-piece max bonus** (and 11 DPS sets gained a **second 4pc bonus** of +24 AP / +14 SP on Dec 10). Browse all 225 raid drops and set breakpoints in the [Tier 1 Raid Hub](#codex/raids).
- **Guardians of Hyjal (Revered):** **Rhylin Stonethorn** in Mount Hyjal sells ${it(274379, 'Rousing Seed Pod')} (Revered, 10g) — permanently increases your equippable **Artisan's Tier** item limit from 1 to **2**!
- **Healer Legendary Staff:** **Nythus the Dreambound** drops ${it(266151, 'Twisted Bough of the World Tree')}, starting the 7-part quest chain for ${it(266153, 'Taldramir, the Whispering Wood')}. Full walkthrough: ${g('guide-taldramir-legendary', 'Taldramir Legendary Staff Guide')}.

📦 Sources: verified against live Build 1.60.1.71619, Blizzard's Dec 10–18 hotfixes, ForeverDungeonJournal raid tables, and Wowhead Forever raid guides.`
  };

  const ONYXIA_FIGHT = {
    id: 'guide-onyxia-encounter',
    pinned: 2, pinLabel: '40-Man Raid', raid: true,
    structuredRaidKey: 'onyxia-lair',
    title: 'Onyxia\'s Lair (40-Man) Boss Guide: 3-Phase Roles, Dec 16 Nerfs & Macros',
    category: 'Dungeons & Raids',
    source: 'Blizzard Dec 10–16 Hotfixes · Dec 14 Loot Overhaul (#384226) · ForeverDB',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/achievement_boss_onyxia.jpg',
    summary: 'How the Onyxia fight works phase by phase for your 40-player raid (live since December 9), including the Dec 10 12-minute Enrage update and Dec 16 -33% Onyxia HP / -30% Guards & Whelps nerf.',
    content: `### Overview: Read This First

**Onyxia's Lair** (40-player, Dustwallow Marsh) is **live now** (opened December 9) and is the one Tier 1 raid with a Classic history. Every raider needs the **Drakefire Amulet** (${g('guide-onyxia-attunement', 'attunement guide')}).

⚠️ **Dec 7–16 Tuning (LIVE):** The phase outline below is 📜 how Onyxia worked in Classic. In Forever, **December 7** retuned Onyxia for level 60, **December 10** extended her **Enrage timer to 12 minutes** (was 10 min), and the **December 16 raid nerf hotfix** cut **Onyxia's health by -33%** and reduced **Onyxian Lair Guards & Whelps health by -30%**!

${LEGEND}

| | Onyxia's Lair |
|---|---|
| **Size** | ✅ 40-player |
| **Entry** | ✅ Drakefire Amulet in your bags |
| **Lockout** | ✅ Weekly |
| **World buffs** | ✅ No effect inside raids |
| **Enrage timer** | 📋 12-minute enrage (extended from 10 min on Dec 10; +50% attack speed, +500 base Physical damage) |
| **Fire resistance target** | ❓ Blizzard advises building some, with no number given |
| **Loot** | ✅ Tier 1 Helm Tokens (Harbinger/Sentinel/Warden) + 16 epic drops (incl. new Forever drops: ${it(278551, "Matron's Call")}, ${it(278550, "Regent's Veil")}, ${it(279047, 'Black Court Bindings')}, ${it(278548, 'Sash of the Broodmother')}, ${it(278552, 'Grips of Influence')}, ${it(278549, 'Bracers of Royal Authority')}) — full table in [Tier 1 Raid Hub](#codex/raids) |
| **Legacy challenge** | 📋 Conqueror of the Lair |

---

### Phase 1: On the Ground (100% to 65%) 📜

- **Tank:** pull Onyxia to the back of the room and turn her so her head faces the wall, away from the raid.
- **Everyone else:** stand at her **sides**. Never stand in front of her (**Flame Breath**) or behind her (**Tail Sweep** knocks you into the whelp caves).
- **Wing Buffet** knocks the tank back and lowers threat, so DPS should give the tank a few seconds before going all out.
- **Melee:** attack from her side, between the front legs and the tail.

---

### Phase 2: In the Air (65% to 40%) 📜

- She lifts off and circles the room. **Ranged DPS** carry this phase. Melee switch to whelps.
- **Fireball** hits a random player and splashes anyone close by. Spread out and keep a few yards from each other.
- **Deep Breath** is the raid killer: she flies to one side of the room and breathes fire across the whole middle. When her emote appears, **run to the sides of the room**, out of her path.
- **Onyxian Whelps** pour out of the two side caves in waves. Assign off-tanks and area-of-effect damage to each side, and don't let whelps reach the healers.

---

### Phase 3: Back on the Ground (40% to 0%) 📜

- She lands and the tank picks her up again, facing away from the raid as in Phase 1.
- **Bellowing Roar** fears the whole raid every so often. Feared players run into **lava eruptions** from the floor cracks. Fear counters are the key to this phase:
  - **Priests:** Fear Ward on the main tank
  - **Shamans:** Tremor Totem in melee groups
  - **Warriors:** Berserker Rage, timed for the Roar
- Stack the tank's healers so the fear does not run them out of range.
- Whelps keep coming from the caves, so leave a few players on whelp duty.

---

### Role Checklist 📜

| Role | Job |
|---|---|
| **Main tank** | Face her away from everyone. Keep a Fear Ward or Berserker Rage for Phase 3 |
| **Off-tanks** | Whelp duty in Phase 2 and 3, one per cave |
| **Ranged DPS** | Main damage in Phase 2. Spread for Fireball |
| **Melee DPS** | Her sides only. Whelps in Phase 2 |
| **Healers** | Spread in Phase 2. Watch whoever gets hit by Fireball. Stay in range of the tank in Phase 3 |
| **Raid leader** | Call Deep Breath and the landing |

---

### Fire Resistance, Dec 16 Tuning & Raid Leader Macros ✅

- **Dec 16 Tuning (Live):** Onyxia's health pool was reduced by **-33%**, and **Onyxian Lair Guards & Onyxian Whelps** had their health reduced by **-30%**, shortening Phase 2 significantly so 30–40 player raids can cleanly push 65% → 40% before a second Deep Breath.
- **Fire Resistance Targets:** **Main Tank:** 150–200 unbuffed Fire Res (250+ buffed with Fire Resist Totem/Aura) + Onyxia Scale Cloak / Drakefire Amulet (+15 FR). **Raid DPS/Healers:** 60–100 buffed FR + ${it(13457, 'Greater Fire Protection Potion')} pre-popped before Phase 2.
- **Copyable Raid Leader \`/rw\` Macros:**
  - Phase 2: \`/rw PHASE 2! Ranged spread 10yds for Fireball — Melee & Off-Tanks split East/West whelp caves — WATCH FOR DEEP BREATH!\`
  - Phase 3: \`/rw PHASE 3 LANDING! Hold DPS 5s for MT threat — Fear Ward / Tremor Totems down — Avoid lava cracks!\`
- **Flasks:** Hyjal flasks only work inside Mount Hyjal raids. For Onyxia, use Classic flasks (${it(13510, 'Flask of the Titans')}, ${it(13511, 'Flask of Distilled Wisdom')}, ${it(13512, 'Flask of Supreme Power')}).
- **Phase 2 / Molten Core Roadmap Status:** Molten Core is **not live in Phase 1** (intentionally omitted at launch in favor of Barrow Deeps & Hyjal Summit); Blizzard has confirmed Phase 2 raid cadence will be announced following Patch 1.60.2 (Hardcore launch Feb 4, 2027).
- **Everything else by role:** ${g('guide-tier1-raid-consumables', 'Tier 1 Raid Consumables by Role')}, ${g('guide-level-60-checklist', 'Level 60 Checklist')}, and ${g('guide-tier1-barrow-deeps-hyjal-prep', 'Barrow Deeps & Hyjal Summit prep')}.

📦 Sources: Verified against live Dec 14–16 Onyxia clears, Dec 14 loot overhaul (#384226), and ForeverDB item tables.`
  };

  const CONSUMABLES = {
    id: 'guide-tier1-raid-consumables',
    pinned: 4, pinLabel: 'Raid Prep', raid: true,
    title: 'Tier 1 Raid Consumables by Role: What to Bring (New Forever Items Included)',
    category: 'Dungeons & Raids',
    source: 'Wowhead Forever item tooltips · Blizzard hotfixes (checked Dec 12, 2026) · this site\'s AH scans',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_potion_97.jpg',
    summary: 'The flasks, elixirs, food, potions and class items each role should bring to Onyxia, Hyjal Summit and the Barrow Deeps — updated for the Dec 11 Consumables Overhaul (1-hr stat elixirs, 30m Firewater, cheaper flasks/pots). Every item shows today\'s AH price.',
    content: `### Overview: Raid Night Consumables (Dec 11 Overhaul Live!)

World buffs do nothing inside Forever raids, so consumables are the main way to boost your raid performance. Forever added a set of **new consumables** (marked 🆕) that most players haven't heard of yet. Many of them replace or beat the Classic options.

- **Dec 11 Consumables & Economy Overhaul:** All 30-minute stat-increase Elixirs now last **1 hour**, *Winterfall Firewater* & *Distilled Firewater* now last **30 minutes** (was 20m), and **26 Flask, Elixir, and Potion recipes** had their herb and vial costs slashed (including *Crystal Vial* replacing *Imbued Vial* on Sages, Owl, Major Mender's, Major Frenzy, and Major Spellblasting).
- **Plan per boss:** bring extra pots, food, and protection potions for progression wipes.
- **Prices:** each item shows its live AH price from this site's latest scan.
- **Stats** were checked against Forever's live client tooltips (Build **1.60.1.71346**) and hotfixes through **December 12, 2026** (including the Dec 1 **+25%** healing potion/food buff, Dec 8 **+25%** Healthstone/absorb buff, and Dec 11 duration & recipe overhaul).

| Tier | What to bring |
|---|---|
| **Casual** | Food, potions and your class reagents |
| **Serious** | Add the main elixirs for your role |
| **Max** | Add burst potions, runes, scrolls and a flask |

---

### Physical DPS (Warrior, Rogue, Hunter, Feral, Enhancement, Retribution)

| Item | Effect | Who |
|---|---|---|
| ${it(13452, 'Elixir of the Mongoose')} | +25 Agility, +2% crit, 1 hr | Agility users |
| 🆕 ${it(250328, 'Elixir of Cunning')} | +25 Agility and +25 Intellect, 1 hr | Hunters (instead of Mongoose) |
| 🆕 ${it(250351, 'Elixir of the Grizzly')} | +25 Strength, +2% crit, 1 hr | Strength users |
| 🆕 ${it(250350, 'Elixir of Ferocity')} | +18 Strength and +18 Agility, 1 hr | Hybrids that use both (Feral, Enhancement) |
| ${it(12820, 'Winterfall Firewater')} | +35 melee attack power, 30 min | Melee (buffed from 20m Dec 11) |
| 🆕 ${it(246948, 'Distilled Firewater')} | +35 melee attack power, 30 min | Melee. Craftable Winterfall Firewater (now 1 Gromsblood) |
| 🆕 ${it(250069, 'Flank au Poivre')} / ${it(250072, 'Swiftstrike Steak')} | Well Fed: +20 Agility | Agility users |
| ${it(20452, 'Smoked Desert Dumplings')} / 🆕 ${it(250070, 'Bear Bruscitti')} / 🆕 ${it(250071, 'Steaming Stag Steak')} | Well Fed: +20 Strength | Strength users. Buy whichever is cheapest |
| 🆕 ${it(250943, 'Major Frenzy Potion')} | +80 attack power for 30 sec | Burst, uses the potion cooldown |
| ${it(13442, 'Mighty Rage Potion')} | 45–75 rage and +60 Strength for 20 sec | Warriors |
| ${it(10309, 'Scroll of Agility IV')} / ${it(10310, 'Scroll of Strength IV')} | +17 Agility / Strength, 30 min | Stacks with elixirs |
| ${it(18262, 'Elemental Sharpening Stone')} | +2% melee crit, 30 min | Melee weapons |
| ${it(12643, 'Dense Weightstone')} | +8 damage, 30 min | Blunt weapons. Cheaper filler for an off-hand mace |
| ${it(13510, 'Flask of the Titans')} | +1,200 max health, 2 hr | Max tier |

**Class items:** Rogues bring ${it(7676, 'Thistle Tea')} and ${it(8928, 'Instant Poison VI')}. Hunters bring 2–3 stacks of ${it(18042, 'Thorium Headed Arrow')}.

---

### Caster DPS (Mage, Warlock, Shadow Priest, Balance, Elemental)

| Item | Effect | Who |
|---|---|---|
| ${it(13454, 'Greater Arcane Elixir')} | +35 spell damage, 1 hr | All casters |
| ${it(9264, 'Elixir of Shadow Power')} | +40 Shadow damage, 1 hr | Warlock, Shadow Priest |
| 🆕 ${it(250343, 'Elixir of Nature Power')} | +40 Nature damage, 1 hr | Balance, Elemental |
| 🆕 ${it(250337, 'Elixir of the Owl')} | +25 Intellect, +2% crit, 1 hr | Mages and healers |
| ${it(21546, 'Elixir of Holy Power')} | +40 Holy damage, 1 hr | Holy damage dealers |
| ${it(17708, 'Elixir of Frost Power')} | +15 Frost damage, 1 hr | Frost mages |
| ${it(20749, 'Brilliant Wizard Oil')} | +36 spell damage and healing, +1% spell crit, 30 min | All casters. One of the biggest boosts on this list |
| ${it(13933, 'Lobster Stew')} | Well Fed: +28 spell damage | All casters |
| ${it(13931, 'Nightfin Soup')} | Well Fed: +22 spell damage | Cheaper Lobster Stew alternative |
| 🆕 ${it(250075, 'Prehistoric Pulled Raptor')} / ${it(250067, 'Bat Hachee')} / ${it(250066, 'Soaring Pamplona')} | Well Fed: +20 Intellect | Casters short on mana |
| 🆕 ${it(250937, 'Major Spellblasting Potion')} | +47 spell damage for 30 sec | Burst, uses the potion cooldown |
| ${it(13444, 'Major Mana Potion')} | Restores 1,350–2,250 mana | All casters |
| ${it(20520, 'Dark Rune')} / ${it(12662, 'Demonic Rune')} | Mana for health, own cooldown | Use right after a potion |
| ${it(13512, 'Flask of Supreme Power')} | +150 spell damage, 2 hr | Max tier |

**Class items:** Warlocks should farm 20+ Soul Shards before raid night. Demonic Runes drop from satyrs in Felwood and Azshara.

**Fire mages:** Forever's item data has no Elixir of Greater Firepower, so there is no Fire elixir at level 60 yet. Use Greater Arcane Elixir and Brilliant Wizard Oil.

---

### Healers (Holy/Discipline Priest, Holy Paladin, Restoration Druid and Shaman)

| Item | Effect |
|---|---|
| 🆕 ${it(250333, 'Greater Cleric\'s Elixir')} | +40 healing, 1 hr |
| 🆕 ${it(250337, 'Elixir of the Owl')} | +25 Intellect, +2% crit, 1 hr |
| 🆕 ${it(250341, 'Greater Mageblood Elixir')} | +20 mana every 5 sec, 1 hr |
| 🆕 ${it(250348, 'Elixir of the Whale')} | +25 Spirit, +2% crit, 1 hr |
| 🆕 ${it(250336, 'Elixir of Wicked Regeneration')} | 9 health and 10 mana every 5 sec, 1 hr |
| ${it(20007, 'Mageblood Elixir')} | 12 mana every 5 sec, 1 hr (cheaper than Greater Mageblood) |
| ${it(20748, 'Brilliant Mana Oil')} | +30 healing and 15 mana every 5 sec, 30 min |
| 🆕 ${it(249870, 'Sage\'s Tea')} | Well Fed: +44 healing |
| 🆕 ${it(250949, 'Major Mender\'s Potion')} | +88 healing for 30 sec (uses the potion cooldown) |
| ${it(13444, 'Major Mana Potion')} + ${it(20520, 'Dark Rune')} | Separate cooldowns: use both |
| ${it(13511, 'Flask of Distilled Wisdom')} | +2,000 max mana, 2 hr (max tier) |

**Class reagents:** Priests bring Sacred Candles, Paladins Symbols of Kings, Druids Wild Thornroot and Shamans Ankhs.

⚠️ **Don't buy both:** 🆕 ${it(250338, 'Elixir of Sages')} has exactly the same tooltip as Elixir of the Whale (+25 Spirit, +2% crit). They probably share one buff and won't stack, so buy whichever is cheaper ❓.

---

### Tanks (Protection Warrior and Paladin, Bear Druid)

| Item | Effect |
|---|---|
| 🆕 ${it(250329, 'Elixir of the Phalanx')} | +400 max health and +500 armor, 1 hr |
| ${it(13453, 'Elixir of Brute Force')} | +18 Strength and Stamina, 1 hr |
| ${it(13445, 'Elixir of Greater Defense')} | +450 armor, 1 hr |
| 🆕 ${it(250335, 'Elixir of Greater Fortitude')} | +400 max health, 1 hr |
| ${it(20004, 'Major Troll\'s Blood Elixir')} | 20 health every 5 sec, 1 hr |
| ${it(21023, 'Dirge\'s Kickin\' Chimaerok Chops')} | Well Fed: +25 Stamina (best Stamina food) |
| 🆕 ${it(250068, 'Savory Turtle Stew')} | Well Fed: +20 Stamina (cheaper option) |
| 🆕 ${it(286152, 'Plated Armorfish')} | Well Fed: +150 armor (no longer multiplied by Bear/Dire Bear Form since Dec 1) |
| ${it(13455, 'Greater Stoneshield Potion')} | +2,000 armor for 2 min |
| ${it(13510, 'Flask of the Titans')} | +1,200 max health, 2 hr (max tier) |

---

### Everyone

| Item | Effect | Notes |
|---|---|---|
| ${it(13457, 'Greater Fire Protection Potion')} | Absorbs 1,950–3,250 fire damage | **Onyxia**. Tanks and healers especially |
| ${it(13446, 'Major Healing Potion')} | Restores 1,312–2,188 health (+25% Dec 1 buff) | Emergency |
| 🆕 ${it(241650, 'Major Discolored Healing Potion')} | Restores 3,281–3,719 health (+25% Dec 1 buff), then you lose 75% of it over time | A big heal that buys time for healers |
| ${it(9421, 'Major Healthstone')} | Restores health, on its own cooldown | Ask a warlock |
| ${it(5634, 'Free Action Potion')} | Immune to stun and movement impairing effects, 30 sec | Situational |
| ${it(3387, 'Limited Invulnerability Potion')} | Immune to physical attacks for 6 sec | Dropping aggro, or surviving a bad pull |
| 🆕 ${it(255722, 'Surgical Tourniquet')} / 🆕 ${it(255719, 'Powerful Poultice')} | Cures bleeds / diseases on a target. Out of combat only | Clear lingering effects between pulls |
| 🆕 ${it(275688, 'Power Recycler')} | Turns 20% of max health into 20% of max mana, energy or rage. 2 min cooldown, 5 charges | Reward from the quest ${q(92011, 'Rubble Rummage')} |
| ${it(18297, 'Thornling Seed')} | Plants a Thornling that pulls enemies | Free from Dire Maul |

**Hyjal Summit and Barrow Deeps only:** the four new Hyjal flasks (+30 Stamina, +2% Hit, Crit, Haste or Precision). Their bonus only works in Mount Hyjal and its two raids. See ${g('guide-tier1-barrow-deeps-hyjal-prep', 'Barrow Deeps & Hyjal Summit prep')}.

**Check after December 9 — confirmed live in Build 1.60.1.71619::** 🆕 ${it(250954, 'Potion of Elemental Purging')} (+105 spell damage against Elementals, 5 min) and 🆕 ${it(250955, 'Potion of Beast Slaying')} (+180 melee & ranged attack power against Beasts — Ranged AP fixed Dec 7, 5 min) are huge if a boss is the right creature type. Hyjal's boss types aren't known yet.

---

### Engineers: Explosives

Engineers can add a lot of area damage, especially on **Onyxia's whelps**. 📜 In Classic, explosives shared their own 1-minute cooldown, separate from potions.

| Item | Effect | Notes |
|---|---|---|
| ${it(10646, 'Goblin Sapper Charge')} | 450–750 Fire damage to all nearby enemies, 375–625 to you | The biggest burst. Have a healer ready |
| 🆕 ${it(260817, 'EZ-Thro Dark Bomb')} | 225–675 Fire damage and a 4 sec stun, 5 yd radius | Any damage breaks the stun |
| ${it(15993, 'Thorium Grenade')} / 🆕 ${it(260816, 'EZ-Thro Thorium Grenade')} | 300–500 Fire damage and a 3 sec stun, 3 yd radius | Same effect, buy whichever is cheaper |
| ${it(18641, 'Dense Dynamite')} / 🆕 ${it(260814, 'SAF-T Clever Dynamite')} | 340–460 Fire damage, 5 yd radius | Same effect, buy whichever is cheaper |

---

### Best Food by Class

You can only have one Well Fed buff, so pick the best one for your spec. Forever reworked many foods, so Classic food lists are often wrong. Mightfish Steak, for example, now gives attack power instead of Stamina. Any food below level 45 is a leveling food: ${it(274971, 'Briny Seafood Stew')} (+14 spell damage, level 25) looks like a raid food but gives only half of the best one.

| Class / spec | Best food | Buff | Cheaper or other option |
|---|---|---|---|
| **Mage, Warlock, Shadow Priest, Balance, Elemental** | ${it(13933, 'Lobster Stew')} / ${it(13935, 'Baked Salmon')} | +28 spell damage | ${it(13931, 'Nightfin Soup')} / ${it(6887, 'Spotted Yellowtail')} (+22) |
| **Casters short on mana** | 🆕 ${it(250075, 'Prehistoric Pulled Raptor')} | +20 Intellect | 🆕 ${it(250067, 'Bat Hachee')} / ${it(250066, 'Soaring Pamplona')} (same buff) |
| **Healers (all classes)** | 🆕 ${it(249870, 'Sage\'s Tea')} | +44 healing | 🆕 ${it(249876, 'Wicked Smoothie')} (+20 Spirit) if you run out of mana |
| **Rogue, Hunter, Feral cat** | 🆕 ${it(250069, 'Flank au Poivre')} / ${it(250072, 'Swiftstrike Steak')} | +20 Agility | Agility also gives crit, so it beats attack power food for these classes |
| **Warrior (DPS), Retribution, Enhancement** | ${it(13934, 'Mightfish Steak')} / ${it(13932, 'Poached Sunscale Salmon')} | +40 attack power | ${it(20452, 'Smoked Desert Dumplings')}, 🆕 ${it(250070, 'Bear Bruscitti')}, 🆕 ${it(250071, 'Steaming Stag Steak')} (+20 Strength = 40 AP for these classes, so buy whichever is cheaper) |
| **Tanks (Warrior, Paladin, Bear)** | ${it(21023, 'Dirge\'s Kickin\' Chimaerok Chops')} | +25 Stamina | 🆕 ${it(250068, 'Savory Turtle Stew')} (+20 Stamina), or 🆕 ${it(286152, 'Plated Armorfish')} (+150 armor) when armor matters more |

❓ In Classic, attack power food only boosted melee attacks, so Hunters should stick with Agility food until this is tested in Forever.

---

### How Consumables Stack 📜

These are Classic rules. We'll confirm them in Forever raids after launch.

| Type | Rule |
|---|---|
| **Flask** | One at a time. Lasts 2 hours and stays on through death |
| **Food** | One Well Fed buff at a time. Eat right before the pull |
| **Potions** | All potions share one 2-minute cooldown, including healing, mana, protection and burst potions |
| **Runes & Healthstone** | Dark Rune and Demonic Rune share their own cooldown, separate from potions. Healthstones have another. Use a rune right after a potion |
| **Scrolls** | Intellect, Stamina and Spirit scrolls do nothing if you already have Arcane Intellect, Fortitude or Divine Spirit. Agility and Strength scrolls stack with elixirs |
| **Weapon oils & stones** | One per weapon. Oils, stones and rogue poisons replace each other |
| **World buffs** | ✅ No effect inside Forever raids, including Dire Maul tributes and Darkmoon Faire |
| **Juju & Blasted Lands buffs** | ❓ Juju Power, R.O.I.D.S. and similar items aren't in Forever's crafting data yet. Unknown whether they exist |

📦 Sources: item effects come from live Forever tooltips (Build 1.60.1.71346) and Blizzard hotfixes through December 12, 2026 (including the Dec 11 Alchemy duration & recipe cost overhaul). Prices come from this site's latest AH scan. The role picks follow community raid-prep lists, and we checked every item against game data.`
  };

  const DARKMOON = {
    id: 'guide-darkmoon-faire-decks',
    pinned: 7, pinLabel: 'Endgame', raid: true,
    title: 'Darkmoon Faire & Level 60 Darkmoon Decks (Live Since Dec 9)',
    category: 'Dungeons & Raids',
    source: 'Wowhead Forever Darkmoon guide (Dec 9) · Blizzard Dec 8–9 hotfixes · live AH data',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_ticket_tarot_bluedragon_01.jpg',
    summary: 'All four ilvl 65 Darkmoon Deck trinkets activated on December 9, 2026. Exact Forever proc tooltips, Ace boss drop locations, currency changes, and 2026–2027 Faire dates.',
    content: `### Overview: Darkmoon Decks Are Live!

Blizzard enabled **Darkmoon Deck turn-ins on December 9, 2026** (two hours ahead of Tier 1 Raid launch). Turn completed decks in to **Professor Thaddeus Paleo** (\`/way 41.3, 70.0\` Elwynn Forest or \`/way 36.5, 38.0\` Mulgore).

- **Forever Currency Upgrade:** **Darkmoon Prize Tickets** are now stored in your **Character Currency tab** instead of consuming bag space.
- **2–8 Cards:** Random world drops from level 45–60 **Undead** and **Humanoid** mobs (Stratholme, Scholomance, Tyr's Hand, Hearthglen, Timbermaw/Cultist camps).
- **Schedule (1st Friday setup, open Monday–Sunday):**
  - **Dec 7 – Dec 13, 2026:** Mulgore *(Completed)*
  - **Jan 4 – Jan 10, 2027:** Elwynn Forest *(Next Faire!)*
  - **Feb 8 – Feb 14, 2027:** Mulgore

---

### All 4 Forever Darkmoon Decks (Req Level 60 · iLvl 65)

| Deck | Trinket Reward | Ace Drop Boss & Location | Verified Forever Effect |
|---|---|---|---|
| ${it(19228, 'Beasts Deck')} | ${it(19288, 'Darkmoon Card: Blue Dragon')} | ${it(19227, 'Ace of Beasts')} — **The Beast** (UBRS) | **3% chance on successful spellcast** to increase Spirit by **150 for 15 sec** (Huge for Priests, Resto Druids, Arcane Mages, Holy Paladins) |
| ${it(19267, 'Elementals Deck')} | ${it(19289, 'Darkmoon Card: Maelstrom')} | ${it(19268, 'Ace of Elementals')} — **Avalanchion** (Azshara), **Princess Tempestria** (Winterspring), **The Windreaver** (Silithus), **Baron Charr** (Un'Goro) | Chance on melee hit to strike for **200–300 Nature damage** (**2× damage vs Aquatic enemies**) |
| ${it(19257, 'Warlords Deck')} | ${it(19287, 'Darkmoon Card: Heroism')} | ${it(19258, 'Ace of Warlords')} — **King Gordok** (Dire Maul North) | Chance on melee hit to heal wearer for **158–238** *(Dec 17 hotfix resolved a bug where its bonus activation chance triggered inside cities and strongholds)* |
| ${it(19277, 'Portals Deck')} | ${it(19290, 'Darkmoon Card: Twisting Nether')} | ${it(19276, 'Ace of Portals')} — **Darkmaster Gandling** (Scholomance) | **10% chance on death** to resurrect with **20% health and mana** |

---

### Classic Faire Rewards Still Available
- **Gelvas Grimegate:** ${it(19291, 'Darkmoon Storage Box')} (14-slot bag), ${it(19491, 'Amulet of the Darkmoon')}, ${it(19426, 'Orb of the Darkmoon')}.
- **Sayge's Fortunes:** Remember that **world buffs do not function inside Forever raids** (Barrow Deeps, Hyjal Summit, Onyxia), so Sayge buffs are strictly for open-world/dungeon farming and PvP.

📦 Sources: Wowhead Forever Darkmoon Faire Guide (updated Dec 9, 2026) and Blizzard Dec 8–9 hotfixes.`
  };

  const TALDRAMIR = {
    id: 'guide-taldramir-legendary',
    pinned: 8, pinLabel: 'Legendary', raid: true,
    title: 'Taldramir, the Whispering Wood: Healer Legendary Staff Walkthrough',
    category: 'Dungeons & Raids',
    source: 'Wowhead Forever Taldramir walkthrough (Dec 11, 2026) · Build 1.60.1.71346',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_staff_30.jpg',
    summary: 'Complete 7-part quest & crafting walkthrough for Forever\'s first raid legendary: Taldramir, the Whispering Wood (Priest, Shaman, Druid) from Hyjal Summit.',
    content: `### Overview: Forever's Tier 1 Healer Legendary

${it(266153, 'Taldramir, the Whispering Wood')} is World of Warcraft: Forever's flagship Tier 1 raid legendary staff for **Priests, Shamans, and Druids** *(Paladins cannot equip staves)*.

| Stat / Property | Verified Value (Build 1.60.1.71346) |
|---|---|
| **Slot / Item Level** | Two-Hand Staff · Item Level 65 · Req Level 60 · BoP |
| **Base Stats** | +10 Stamina · +38 Intellect · +15 Spirit · 109–165 Dmg (3.00 Speed) |
| **Spell Power** | **+176 Healing** and **+58 Spell Damage** |
| **Legendary Proc** | Healing spells can bestow an **Awakened Wisp** healing **720 HP over 18 sec**. If the target drops **below 20% HP**, the wisp flourishes and **instantly heals for all remaining potential** (10s CD). |
| **Stage 1 Drop** | ${it(266151, 'Twisted Bough of the World Tree')} — **Nythus the Dreambound** (Hyjal Summit 20m) |
| **Finale** | Defeat **The Wild King** (Hyjal Summit 20m) carrying ${it(271789, "Nordrassil's Hope")} |

---

### Complete 7-Part Walkthrough

1. **Part 1 — The Seed of the World Tree:** Loot and equip ${it(266151, 'Twisted Bough of the World Tree')} from **Nythus the Dreambound** in Hyjal Summit. Accept ${q(94859, 'Saturated Power')} at the Mount Hyjal Inn and recover ${it(266217, 'Seed of the World Tree')} in the Well of Eternity (\`/way #2482 74.4, 36.4\`).
2. **Part 2 — The Stormrage Barrow Dens (Moonglade):** Commune with the **Slumbering Druid**, punt him to obtain ${it(267307, 'Wisp Rituals and You')}, and speak with **Elaren Stargrove** for ${it(267309, "Elaren's Ritual Notes")}.
3. **Part 3 — Elune's Light:** Infuse the Bough with Moonlight and cleanse it to upgrade into Stage 2: ${it(266152, 'Bough of the World Tree')} (iLvl 65).
4. **Part 4 — Archimonde's Fall (Solo Boss Encounter):** Enter the solo **Battle for Mount Hyjal** scenario. Heal the incapacitated **Tree of Life** while commanding **Wisp** abilities to defeat **Archimonde**.
5. **Part 5 — Elaren's Six Vessels (Guild Crafting Step):** Obtain the 6 Letters of Recommendation from **Azeroth Commerce Authority / Durotar Supply and Logistics** and coordinate six **300-skill crafters**:
   - **Alchemy** — ${it(266144, 'Blessed Moonwell Water')}: 1× ${it(266138, 'Peculiar Fungus')}, 12× ${it(13468, 'Black Lotus')}, 32× ${it(13463, 'Dreamfoil')} *(craft at Jaedenar Corrupt Moonwell)*
   - **Blacksmithing** — ${it(266145, 'Dark Iron Brazier')}: 1× ${it(266139, "Incendius' Fury")}, 12× ${it(12360, 'Arcanite Bar')}, 8× ${it(11371, 'Dark Iron Bar')} *(craft at BRD Black Anvil)*
   - **Enchanting** — ${it(266146, 'Wisplight Lantern')}: 1× ${it(266140, 'Scholomance Ritual Candle')}, 12× ${it(20725, 'Nexus Crystal')}, 8× ${it(16203, 'Greater Eternal Essence')} *(craft at Sacred Moonstone, Scholomance)*
   - **Engineering** — ${it(266147, "Moongazer's Lens")}: 1× ${it(266141, 'Radiant Power Crystal')}, 12× ${it(16006, 'Delicate Arcanite Converter')}, 4× ${it(16000, 'Thorium Tube')}, 5× ${it(7191, 'Fused Wiring')}
   - **Leatherworking** — ${it(266149, 'Drums of Glory')}: 1× ${it(266142, 'Smoldering Hide of the Beast')}, 12× ${it(15407, 'Cured Rugged Hide')}, 48× ${it(8170, 'Rugged Leather')}
   - **Tailoring** — ${it(266150, 'Shroud of Stars')}: 1× ${it(266143, 'Hexxed Cloth')}, 12× ${it(14342, 'Mooncloth')}, 32× ${it(14048, 'Bolt of Runecloth')}
6. **Part 6 — The Ritual in the Barrow Dens:** Place all six vessels with **Elaren Stargrove**, channel *Awaken the Wisps* and *Bloom* to forge ${it(271789, "Nordrassil's Hope")}.
7. **Part 7 — The Wild King:** Defeat **The Wild King** (final boss of Hyjal Summit 20m) with *Nordrassil's Hope* to awaken ${it(266153, 'Taldramir, the Whispering Wood')}.

💰 **Guild Prep Tip:** Start stockpiling **12× Black Lotus, 12× Arcanite Bar, 12× Nexus Crystal, 12× Cured Rugged Hide, and 12× Mooncloth** right now — every healer legendary requires all six 300-skill crafts.

📦 Sources: Wowhead Forever Taldramir walkthrough (updated Dec 11, 2026) and Build 1.60.1.71346 client data.`
  };

  const REALS_REP = {
    id: 'guide-undermine-reals-rep-priority',
    pinned: 9, pinLabel: 'Endgame', raid: true,
    title: 'Tarnished Undermine Real & Endgame Reputation Priority Guide',
    category: 'Dungeons & Raids',
    source: 'ForeverDungeonJournal UndermineReals.lua · Blizzard Dec 11 Crate Hotfix · Wowhead Watchers/Hyjal data (Dec 12)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_coin_02.jpg',
    summary: 'Exact gearing priority for fresh 60s and Tier 1 raiders: Pix Xizzix Tarnished Undermine Reals (including Dec 11 buffed Supply Crates with Dark Rune & Death Lotus), The Watchers rings & Brooch of the Wardens, Guardians of Hyjal Rousing Seed Pod, and Dec 8 Craftsman\'s Writs.',
    content: `### 1. Tarnished Undermine Reals (Pix Xizzix — Booty Bay \`/way 28.5, 75.8\`)

Every main boss in the **12 eligible Level 60 dungeons** (*Sunken Temple, BRD, LBRS, UBRS, DM East/West/North, Blackmaw Hold, Stratholme Living/Undead, Scholomance, Shaper's Terrace*) drops **1 Tarnished Undermine Real** once per daily reset (cap: **165 Reals**). Browse every item & live crate gold EV in the [Undermine Reals Hub](#codex/reals).

| Role | First Purchase Priority | Second Priority |
|---|---|---|
| **Melee / Tank** | **Class Epic Waist (100 Reals)** — e.g. ${it(272403, "Valiant's Waistguard")}, ${it(272395, "Assassin's Waistguard")} | ${it(272437, 'Adaptive Combat Assistant')} (125) / ${it(272408, "Cutthroat's Signet")} (75) |
| **Ranged (Hunter)** | ${it(272397, "Ranger's Belt")} (100 Reals) | ${it(272414, "Howler's Furs")} (75) / ${it(272408, "Cutthroat's Signet")} (75) |
| **Caster DPS** | ${it(272393, "Magician's Cord")} / ${it(272401, 'Elunite Cord')} / ${it(272399, "Stormseeker's Girdle")} (100) | ${it(272438, 'Weakness Analyzer')} (125) / ${it(272406, "Channeler's Ring")} (75) |
| **Healer** | Class Epic Waist (100) + **Relic (50 Reals)** (${it(272436, 'Libram of Economy')}, ${it(272431, 'Tidal Totem')}, ${it(272429, 'Idol of Synthesis')}) | ${it(272439, 'Serenity Field')} (125) / ${it(272407, 'Blessed Band of Light')} (75) |
| **Gold Farm (After Geared)** | ${it(272151, 'Damaged Undermine Supply Crate')} (**5 Reals**) | **Buffed Dec 11:** Significantly higher raid herb yields & rare drop chance; **now drops Dark Rune & Death Lotus** alongside Black Lotus, Arcane Crystal & Righteous Orb (Squid, Eel, Devilsaur Leather & Huge Emerald removed) |

---

### 2. The Watchers (Barrow Deeps 10m — Nelanna Keeneye \`/way 52.8, 40.4\` Winterspring)

- **Why prioritize:** Best-in-slot scaling rings for EVERY role from **Friendly → Exalted** (upgraded via ${it(277519, "Nelanna's Enchanted Jewel")}), **mandatory Honored unlock** for the final 3 Barrow Deeps bosses (${it(277136, 'Brooch of the Wardens')}), and ${it(280579, 'Gray Warden Saber Mount')} at Exalted.
- **Fastest Grind:** Farm Barrow Deeps trash to **Friendly** (trash rep caps at Friendly), then turn in ${it(275985, 'Unsullied Owl Statuette')} drops + clear Barrow Deeps bosses weekly.
- **At Honored:** Buy ${it(277153, 'Intricate Filigree')} (**200g**) and combine it with the 5 Corrupted Boss Shards via ${q(96265, 'Secret of the Barrow Deeps')} for **Brooch of the Wardens**.

---

### 3. Guardians of Hyjal (Hyjal Summit 20m — Rhylin Stonethorn, Mount Hyjal)

- **Huge Revered Unlock:** ${it(274379, 'Rousing Seed Pod')} (10g, Revered) — **Use: increases the limit of Artisan's Tier crafted items you can equip from 1 to 2!** Every crafter or buyer running Artisan's Tier epics should treat Guardians of Hyjal Revered as Priority #1.
- **Exalted:** ${it(274025, 'Guardians of Hyjal Tabard')}.

---

### 4. Craftsman's Writs & Waylaid Supplies (Dec 8 Overhaul)

- On **December 8, 2026**, Blizzard overhauled **Azeroth Commerce Authority** (Alliance) and **Durotar Supply and Logistics** (Horde): Craftsman's Writs are now one-time per craft awarding **175 / 225 / 300 rep**, alongside two new **3,000 and 4,000 rep** capstone turn-ins — also required for **Taldramir** Letters of Recommendation. See ${g('guide-craftsmans-writs', "Craftsman's Writs Guide")}.

📦 Sources: ForeverDungeonJournal UndermineReals.lua, Wowhead Forever Watchers & Hyjal item data (Dec 10–11, 2026), and Dec 8 hotfixes.`
  };

  const WINTER_VEIL = {
    id: 'guide-winter-veil-forever',
    title: 'Feast of Winter Veil 2026 (Presents Open Dec 25!): Forever Gifts, Cosmetic Hats & Transmog Sets',
    category: 'World & Events',
    source: 'Blizzard Dec 17–18 Holiday Hotfixes · Wowhead Forever Event #141 & Build 1.60.1.71619 (Dec 25, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_holiday_christmas_present_01.jpg',
    summary: 'Feast of Winter Veil is LIVE (Dec 15, 2026 – Jan 2, 2027) and presents under the trees in Ironforge & Orgrimmar open TODAY (December 25)! Updated for Dec 17 Cosmetic Red/Green Winter Hats and Dec 18 Winter Wonderform fix.',
    content: `### Overview: Feast of Winter Veil — Presents Open Today (Dec 25)!

**Feast of Winter Veil** (\`event=141\`) is **LIVE NOW** (**December 15, 2026 – January 2, 2027**), and the **wrapped holiday presents under the trees in Ironforge and Orgrimmar unlocked TODAY, December 25!** Log in on every character before January 2 to unwrap your seasonal gifts.

---

### Confirmed New & Updated in Forever (Build 1.60.1.71619 + Dec 17–18 Hotfixes)

| Entry | ID | Notes |
|---|---|---|
| 🆕 **A Winter Veil Gift** (Quest) | ${q(99145, 'A Winter Veil Gift')} | Level 1 seasonal quest added in Patch 1.60.1 (non-shareable, both factions) |
| 🆕 **A Winter Veil Gift** (Item) | ${it(286210, 'A Winter Veil Gift')} | BoP gift container rewarded by quest \`99145\` (*Right Click to Open*) |
| 🎩 **Cosmetic Winter Hats (Dec 17)** | ${it(21524, 'Red Winter Hat')} & ${it(21525, 'Green Winter Hat')} | **Hotfixed Dec 17:** Converted from Cloth to **Cosmetic** so ALL classes (Plate/Mail/Leather/Cloth) can wear & transmog them! |
| ❄️ **Winter Wonderform (Dec 18)** | Powderfuse Port Goblins | **Hotfixed Dec 18:** Powderfuse Port goblins fixed the *Winter Wonderform* so players can transform into winter helpers again. |
| 🔄 **Winter Veil Cookie** | ${it(21254, 'Winter Veil Cookie')} | Updated & reworded in Forever (Item Level 55 Food/Drink) |
| 🆕 **Festive Red Winter Veil Set** | Transmog \`12847\` & \`12848\` | Full set + Shorts variant (vendor-purchased cosmetic transmog) |
| 🆕 **Festive Green Winter Veil Set** | Transmog \`12849\` & \`12850\` | Full set + Shorts variant (vendor-purchased cosmetic transmog) |

---

### Classic Winter Veil Staples & Dec 25 Presents Active in Forever
- **December 25 Presents Under the Tree:** Unwrap *Gently Shaken Gift*, *Carefully Wrapped Present*, and level-tiered holiday boxes beneath the trees in Ironforge (The Commons) and Orgrimmar (Valley of Strength) from **December 25 through January 2**.
- **Greatfather Winter Quests:** Classic seasonal questline (\`7061\`, \`7042\`, \`7063\`, \`6963\`) including **Treats for Greatfather Winter** (Level 10), **You're a Mean One...** (Level 30, Abominable Greench in Alterac Mountains), and rescuing **Metzen the Reindeer** (Level 40). *(Dec 17 fix: Winter Revelers no longer transform into non-festive humans on death or spread cheer while dead.)*
- **Holiday Buff Foods & Drinks:** ${it(21241, 'Winter Veil Eggnog')}, ${it(21235, 'Winter Veil Roast')}, and ${it(17735, 'The Feast of Winter Veil')} remain active.

📦 Sources: Blizzard Dec 17–18 Hotfixes, Wowhead Forever Event #141 & Build 1.60.1.71619 verified December 25, 2026.`
  };

  const HARDCORE_PREP = {
    id: 'guide-hardcore-launch-prep',
    title: 'WoW Forever Hardcore Launch Prep (Feb 4, 2027): Official Rules, Self-Found & Survival Tiers',
    category: 'Leveling & Speed',
    source: 'Blizzard Dec 15–16 Patch 1.60.2 PTR Announcement · this site\'s 1–60 Weapon & Camping databases',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/ability_fiegndead.jpg',
    summary: 'Hardcore launches globally February 4, 2027 (3:00 PM PST) — playable NOW on the Patch 1.60.2 PTR! Official rules (Permadeath, Self-Found, Free Mortal Transfers, 12 Hardcore Legacy Points, the Undying / the Lone Survivor titles) plus safest classes & Forever survival tools.',
    content: `### Overview: Hardcore Launches Globally February 4, 2027 (1.60.2 PTR LIVE NOW!)

Blizzard officially opened the **Patch 1.60.2 PTR** on **December 15–16, 2026** and locked in the worldwide launch of the **WoW Forever Hardcore ruleset** for **Thursday, February 4, 2027 at 3:00 PM PST**! You can test it right now via the Battle.net Launcher under *PTR (WoW: Forever)*.

| Official Hardcore Feature | Confirmed Rules (Patch 1.60.2 PTR) |
|---|---|
| **Global Launch** | **February 4, 2027 at 3:00 PM PST** |
| **Permadeath & Safety Net** | Permanent death (no resurrections). Fallen characters receive a **Free Mortal Transfer** to non-Hardcore megarealms. |
| **Self-Found Mode** | Optional character-creation toggle disabling **trading, Auction House, and player mail** (drops, vendors, and self-crafting only). |
| **Hardcore Legacy Track** | Isolated one-way track adding **12 Hardcore-only Legacy Point achievements** (level milestones up to 50 + solo elite challenges). |
| **Level 60 Titles** | **the Undying** (Hardcore 60) and **the Lone Survivor** (Self-Found Hardcore 60). |
| **Classic HC Guardrails** | **24-hour sub-60 dungeon lockouts**, disabled Battlegrounds, anti-kiting mob leashing, no Bubble-Hearth escapes, and **Mak'gora (Duel to the Death)**. |

---

### Safest Hardcore Classes in Forever

| Tier | Classes | Why They Shine in Forever Hardcore |
|---|---|---|
| **S-Tier (Safest)** | **Paladin** (Alliance & **Horde Undead**!), **Hunter**, **Mage** | **Undead Paladin** gives Horde a plate/bubble/Lay on Hands powerhouse with Forsaken Charger (remember: no Bubble-Hearth in HC!); Hunters keep pet tanking + Feign Death + Build 71619 creature-type pet scaling; Frost Mage keeps Blink, Ice Block, and Nova control (and Arcane/Fire just gained +9%–19% buffs Dec 22!). |
| **A-Tier (High Control)** | **Priest**, **Warlock**, **Druid** | Wand + buffed *Soul Warding* (60% cheaper PW:S!) consistency for Priests; Voidwalker + buffed Dec 8 Healthstones (+25%!) for Warlocks; Druid Bear/Cat versatility + Travel Form + Roots. |
| **B-Tier (Skill-Based)** | **Rogue**, **Shaman** | Rogue Vanish/Evasion/Sprint save lives (watch poison/bleed breaks); Shaman gains Dwarf Shaman on Alliance, strong self-healing (*Riptide* 8s CD!), and Earthbind/Stoneclaw escape totems. |
| **C-Tier (Challenge)** | **Warrior** | Baseline **Victory Rush** plus Dec 15 *Spearing Strike* (+15 Rage) & *Mortal Strike* (150%) make Warrior leveling far smoother than 2019 Classic, but zero hard reset means weapon upgrades & potions remain mandatory. |

---

### 5 Forever-Only Hardcore Survival Advantages
1. **Use the Camping Hub Everywhere (Buffed Dec 18!):** Deploy Campfires & Sleeping Bags for sustained HP/MP regen and rested XP without risking dangerous inn runs — and as of **Dec 18**, Camping buffs **no longer wipe** when overlapped by class buffs (they pause and resume!). See the [Camping Hub](#camping) and ${g('guide-camping-master', 'Camping Master Guide')}.
2. **Respect the 24-Hour Sub-60 Dungeon Lockout:** *Hall of Thanes* (14+), *Ruins of Lordaeron* (18+), *Excavation Site: Wetlands* (29+), and *City of Dalaran* (31+) drop huge blue weapons — over-level by 2–3 levels before entering! Use our [1–60 Weapon Paths](#weapons) filtered by safe quest/vendor/crafted picks (especially crucial for **Self-Found** runs).
3. **Engineering + Alchemy / First Aid:** Target Dummies, Grenades, **Major Discolored Healing Potion** (buffed +25% Dec 1), and **Surgical Tourniquet / Powerful Poultice** (clears bleeds/diseases out of combat) are lifesavers.
4. **Skyborne Caution:** *Walk on Air* (10s glide, 90s CD) is an incredible fall-damage lifesaver on Zephras Isle and high cliffs — keybind it on Level 1!
5. **Account-Wide Legacy Tree & Rare Awareness:** Check the [World Atlas & Rare Map](#atlas) before entering new zones so you never patrol into a custom Forever elite rare, and plan around the **12 Hardcore-only Legacy Point achievements**.

📦 Sources: Blizzard Dec 15–16 Patch 1.60.2 PTR & Hardcore Launch Announcement, Build 1.60.1.71619 class/consumable tuning, and this site's 1–60 progression engine.`
  };

  const GUIDES = [ONYXIA, CHECKLIST, HYJAL_RAIDS, ONYXIA_FIGHT, CONSUMABLES, DARKMOON, TALDRAMIR, REALS_REP, WINTER_VEIL, HARDCORE_PREP];
  const ids = new Set(GUIDES.map(x => x.id));
  window.WOW_ENDGAME_GUIDES = GUIDES;
  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = (window.WOW_TOOLS_DATA.guides || []).filter(x => !ids.has(x.id)).concat(GUIDES);
  }
})();
