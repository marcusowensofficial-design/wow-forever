/**
 * World of Warcraft: Forever — Level 60 Endgame Masterclass Guides (Build 1.60.1.71619)
 * Five data-driven endgame playbooks cross-indexed against all 28 Level 60 BiS specs,
 * 23 Tier 1 raid encounters, Powderfuse Port Black Market ceilings, and Dec 27 AH scans.
 */
(function () {
  'use strict';

  const MASTERCLASS_GUIDES = [
    {
      id: 'guide-t1-loot-contention-sr-matrix',
      pinned: 1,
      pinLabel: '28-Spec Matrix',
      raid: true,
      added: '2026-12-27',
      interactiveWidget: 'loot-contention',
      title: 'Tier 1 Loot Contention, Soft-Reserve (SR) & Loot Council Matrix (All 28 Specs)',
      category: 'Dungeons & Raids',
      source: 'Cross-Indexed All 28 Level 60 Raid BiS Tables · Build 1.60.1.71619',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_coin_02.jpg',
      summary: 'Stop opening 28 browser tabs on raid night. Every single Tier 1 Raid BiS drop across Barrow Deeps (10m), Hyjal Summit (20m), and Onyxia (40m) ranked by exact cross-spec competition, Smart SR targets, Crafted/Real skips, and Loot Council priority.',
      content: `### Why This Matrix Exists (And Why PUG SRs Go Wrong)

Most players look at their own class BiS list in isolation and burn both Soft Reserves on a flashy neck, belt, or helmet—only to discover **9 other specs in the raid have the exact same item as Raid BiS #1**. Use the interactive **28-Spec Contention Matrix** above to filter by your exact spec, spot **1–2 spec uncontested BiS drops**, and immediately see which slots you should **craft or buy with Tarnished Undermine Reals** instead of fighting half the raid.

---

### The Top 10 Most Contested Raid Drops in Tier 1 (SR Trap Warning)

Computed directly across all **28 Level 60 Raid BiS lists** (220 unique BiS #1 items):

| Item | Slot | Boss / Source | Specs Competing | Smart SR / Loot Council Verdict |
|---|---|---|---|---|
| **Moonsplitter Cord** | Waist | Anara Chillwind (Hyjal 20m) | **10 specs** (Arms/Fury, Ret, 3x Hunter, 3x Rogue, Enh) | **Mega-Contested.** Never blind-SR in a PUG unless 2x SR + low physical count; LC to highest raid-DPS uptime melee/hunter. |
| **Thaloruun, Crown of the Wild King** | Head | The Wild King (Hyjal 20m) | **10 specs** (Arms/Fury, Ret, Surv, 3x Rogue, Enh, Cat/Bear) | **Mega-Contested.** Final boss helm; Feral Bear/Cat & Enh gain the largest slot delta over pre-BiS. |
| **Locket of Forbidden Love** | Neck | Ravus & Darlissa (Barrow Deeps 10m) | **9 specs** (Arms/Fury, Ret, 3x Hunter, Assa/Combat, Enh) | **10-man bottleneck.** Funnel a guild group with 2–3 physical specs per split rather than rolling 1v6 in PUGs. |
| **Belt of the Archmage** | Waist | Tailoring (Crafted) | **8 specs** (Shadow, 3x Mage, 3x Warlock, Balance) | **ZERO RAID RNG.** Craft or buy—never spend a raid SR or LC vote on a caster belt! |
| **Weakness Analyzer** | Trinket | Pix Xizzix (125 Undermine Reals) | **7 specs** (Prot Pal, Shadow, Ele, 3x Mage, Balance) | **ZERO RAID RNG.** Guaranteed Booty Bay vendor purchase; frees both trinket SRs for raid drops. |
| **Ancient Cornerstone Grimoire** | Off Hand | Onyxia (40m) | **7 specs** (3x Mage, 3x Warlock, Balance) | **40-man bottleneck.** Strong LC prio to core Arcane/Fire Mages & Destruction Warlocks. |
| **King's Covenant** | Neck | Hyjal Summit / Barrow Deeps | **7 specs** (Ele, Arcane/Fire, 3x Warlock, Balance) | **High-value caster neck.** Prioritize classes with lowest alternative hit/spell-power neck options. |
| **Wand of Forgotten Wails** | Ranged | Old Gloomlurker (Hyjal 20m) | **7 specs** (Shadow, 3x Mage, 3x Warlock) | **Easy PUG SR win** when casters waste SRs on Soulrip Staff or Wild King loot. |
| **Eskhandar's Pelt** | Back | Chillhowl (Barrow Deeps 10m) | **6 specs** (Arms/Fury, Surv, 3x Rogue) | **Wing-1 No-Attunement Boss!** Farm weekly in split 10-mans; zero Brooch of the Wardens required. |
| **Soulrip Staff** | Main Hand | Kathris the Haunted (Hyjal 20m) | **6 specs** (Shadow, Arcane/Fire, Aff/Destro, Balance) | **Flagship caster weapon.** Award via LC to 100% attendance casters before alts or hybrid off-specs. |

---

### The 4-Tier Loot Council Framework for WoW Forever 1.60.1

Because **World Buffs have no effect inside raids** and **Blessing of Salvation does not exist**, raid throughput is constrained differently than in 2019 Classic:

1. **Tier 1 Priority — Tank Threat & Survival Gatekeepers:** Main Tank weapon/shield/expertise upgrades (*Strataspike*, *Crystalline Rampart*, *Adaptive Combat Assistant*, Tier 1 tank pieces) unlock **every single DPS in the raid** to open faster without threat-capping on Onyxia P3, Old Gloomlurker, and Umbrinoth.
2. **Tier 2 Priority — Healer Mana & Legendary Funnel:** Assign your guild's **Taldramir, the Whispering Wood** staff recipient before pulling Nythus & The Wild King, and route 4-way healer BiS (*Belt of Restorative Gales*, *Shroud of Vitality*, *Shackles of Lost Sisters*) to your highest-attendance raid healers.
3. **Tier 3 Priority — Largest Upgrade Delta Over Craft/Real Floor:** Before awarding a contested drop, verify whether a candidate can equip a **Crafted Artisan's Tier** item (*Belt of the Archmage*, *Robe of the Archmage*, *Shoulders of Glory*, *Torch of Light*, *Hide of the Wild*) or a **Pix Xizzix Undermine Real** piece (*Weakness Analyzer*, *Serenity Field*, *Libram of Law/Economy*, *Totem of the Maelstrom*, *Swarming Idol*).
4. **Tier 4 Priority — Uncontested & Split-Farm Optimization:** Barrow Deeps (10m) resets weekly with **zero attunement needed for Wing 1** (Chillhowl → Well of Sorrow). Split your 20-man Hyjal roster into two balanced 10-man Barrow Deeps teams (even physical/caster ratios) to double your guild's *Eskhandar's Pelt*, *Crystalstring Hornbow*, *Vambraces of Echoing Stone*, and *Leggings of Overwhelming Power* drops every single week.

---

### PUG Soft-Reserve (SR) Rules of Thumb

- **Rule 1 (Check Competition First):** In a 2x SR Hyjal PUG, pair **one dream drop** (e.g. *Soulrip Staff* or *Thaloruun*) with **one low-competition 1–2 spec drop** from the interactive matrix above so you walk out with real upgrades every lockout.
- **Rule 2 (Never SR a Wing-1 10-Man Drop Over a 20-Man Drop):** *Eskhandar's Pelt* and *Crystalstring Hornbow* drop off the very first boss of Barrow Deeps (10m)—run a 10-man split with friends instead of competing against 19 strangers.
- **Rule 3 (Check Your Spec's Uncontested Slots):** Use the **Spec filter** in the matrix above and switch Contention to **1–2 Specs (Smart SR / Free Loot)** to see every single Raid BiS piece virtually nobody else in your raid wants.`
    },
    {
      id: 'guide-forever-combat-math-myths',
      pinned: 2,
      pinLabel: '1.60.1 Math',
      added: '2026-12-27',
      interactiveWidget: 'parse-diagnostic',
      title: 'Classic Myth vs. Forever 1.60.1 Reality: Combat Math, Threat & Camp Buffs',
      category: 'Classes & Specs',
      source: 'Build 1.60.1.71619 Live Mechanics · Patch 1.60.2 PTR Preview',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_holy_mindvision.jpg',
      summary: 'Half the Level 60 playerbase is still playing on 2019 Classic / Era muscle memory and silently losing 15–25% throughput. The complete breakdown of No World Buffs in Raids, No Salvation threat ceilings, Expertise vs. Weapon Skill, Skill-20 Camp Objects, and Patch 1.60.2 Sundered Armor.',
      content: `### Why 2019 Classic Habits Actively Cost You DPS & HPS in WoW Forever

WoW Forever runs on the **12.0 Camelot engine (Build 1.60.1.71619)** with reworked talent trees, standardized **2 Active + 2 Passive** racials, **no World Buffs inside raid instances**, and **no Blessing of Salvation**. Players importing 2019 Classic Era guides routinely over-index on dead stats, rip threat on pull, or skip free raid-legal Camp Object buffs.

---

### Side-by-Side: 2019 Classic Myth vs. Forever 1.60.1 Reality

| System | 2019 Classic Muscle Memory (WRONG Here) | WoW Forever 1.60.1 Reality (DO THIS) |
|---|---|---|
| **World Buffs** | "Collect Dragonslayer, WCB, Songflower, DM Tribute & raid-log." | **Explicitly disabled in raids** (*"No effect while in a raid instance"*). Use World Buffs for 5-man dungeons, open-world farming, and leveling only. |
| **Pre-Pull Raid Buffs** | "Only class buffs + flasks matter inside the instance." | **Skill-20 Profession Camp Objects work in raids!** Pair an *Expert Campfire Kit* with missing class buffs (see mutual-exclusion rules below). |
| **Threat & Salvation** | "Alliance gets Blessing of Salvation so DPS opens full blast at 0.5s." | **Blessing of Salvation is gone** (and Horde has Undead Paladins!). Threat management is symmetric: Tanks need snap-threat openers + Hit/Expertise; DPS must respect 2–3s pulls & threat-drop tools (*Feint*, *Fade*, *Vanish*, *Invisibility/Threat reduction talents*). |
| **Weapon Skill Racials** | "Roll Human for +5 Swords or Orc for +5 Axes or lose 15% DPS." | **Old weapon-skill racials were removed.** Every race has standardized 2 Active + 2 Passive racials; mitigate boss Dodge/Parry and Glancing Blows via **Hit + Expertise** gear, talents, and weapon choices. |
| **Healer Mana Scaling** | "Short 40s World-Buffed boss kills mean stacking pure +Healing and ignoring MP5/downranking." | **Longer un-world-buffed fights** (especially 8:30 *Umbrinoth*, *Nythus*, *The Wild King*) make **MP5, Intellect, Major Mana Potions on cooldown, Dark Runes, and deliberate spell downranking** mandatory. |
| **Crit Cap & Rage** | "Stack 40%+ Crit to hit soft-cap with World Buffs." | Without Dragonslayer/Songflower/Mongoose-stacking crit inflation, **Attack Power, Hit Cap, Expertise, and Haste** gain massive relative value over raw crit stacking. |
| **Armor Debuffs (1.60.2)** | "Only Warriors bring Sunder Armor." | **Patch 1.60.2 PTR** introduces unified **Sundered Armor** parity—track debuff slot coverage cleanly without forcing rigid single-class stacks. |

---

### Verified Level 60 Combat Breakpoints (vs. Level 63 Raid Bosses)

Use the **Hit & Defense Cap Solver** inside the **BiS Gear Planner** (\`#bis\`) to check your live equipped totals against these targets:

| Role | Primary Cap | Target vs. Lv 63 Boss | Practical Raid Takeaway |
|---|---|---|---|
| **2H Melee / Special Attacks** | Yellow Hit Cap | **9%** (6% with +5 equiv. skill/talents) | Missing a Mortal Strike, Bloodthirst, Crusader Strike, or Stormstrike destroys rotation pacing. Cap Yellow Hit before chasing Crit. |
| **Dual-Wield Melee** | Yellow Hit + White Hit | **9% Yellow** (then stack Hit/Expertise) | Without World Buff rage flood, **Hit + Expertise** smooths Warrior rage and Rogue poison/energy procs far more reliably than raw Crit. |
| **Melee & Tank Expertise** | Dodge Cap (from behind) | **Reduce Boss Dodge/Parry** | Every 1% Expertise removes dodged special attacks (and from the front for tanks, prevents boss **Parry-Haste** spikes that delete tanks on *Amethrax* and *Umbrinoth*). |
| **Tanks (Survival)** | Crit Immunity / Mitigation | **440 Defense** (or talent-adjusted equivalent) + Armor/HP | Prioritize **Hit + Threat stats** on farm bosses (*Chillhowl*, *Onyxia P1*) and **Defense + Stamina + Resistance** on heavy hitters (*Umbrinoth*, *Amethrax*, *Nythus*). |
| **Hunters (Ranged)** | Ranged Hit Cap | **9%** | Zero glancing blows on ranged attacks; hit cap is non-negotiable so Aimed Shot / Multi-Shot / Tranquilizing Shot never miss. |
| **Spell Casters** | Spell Hit Cap | **16%** (minus class Hit talents like *Elemental Precision*, *Suppression*, *Shadow Focus*, *Arcane Focus*) | Because fights last 3–8 minutes without World Buffs, missed spells waste both DPS and finite mana bars. Hit Cap → Spell Power → Crit. |
| **Healers** | Throughput vs. Longevity | **Downrank + MP5** | Use our **Healer Downranking Calculator** (\`#tools\`) tuned to Level 60 \`+1,200\` Healing Power curves; keep 1 high-efficiency rank and 1 emergency max-rank bound. |

---

### Skill-20 Profession Camp Objects: The "Forever World Buff" Replacement

Every profession unlocks a **Skill-20 Camp Object** you can drop at an **Expert Campfire Kit** (supports up to **10 simultaneous features**; sitting/crafting for 1 minute applies the buff, and **Dec 18 QoL** fixed camp buffs so they **pause instead of vanishing** when overlapped):

| Camp Object | Profession (Skill 20) | Level 52–60 Buff | Mutually Exclusive With | When to Drop in Raids |
|---|---|---|---|---|
| **Mana Well** | Alchemy | **+29 MP5** (Lv 54+) | *Blessing of Wisdom* | Any 10-man Barrow Deeps / split raid lacking a second Paladin. |
| **Sharpening Wheel** | Blacksmithing | **+34 Strength** (Lv 52+) | *Strength of Earth Totem* | Melee groups without an Enhancement/Resto Shaman in-party. |
| **Enchanted Lute** | Enchanting | **+163 Armor, +7 All Stats, +6 All Res** | *Mark of the Wild* | 10-man splits without a Druid—zero excuse to pull unbuffed! |
| **Field Provisions / Feast & Utility Objects** | Cooking / Engineering / Tailoring / LW | Complementary Stamina, Spirit & QoL buffs | Respective class auras | Drop before every Barrow Deeps & Hyjal pull; check the **Camping Matrix** (\`#professions\`) for all 39 objects. |

---

### Threat Ceilings Without Salvation: 5 Rules That Stop 90% of Wipes

1. **The 2-Global Rule (5 Seconds on Onyxia P3):** Let your tank land Shield Slam / Bloodthirst / Righteous Fury Consecration / Maul + 1 full threat cycle before popping *Recklessness*, *Death Wish*, *Arcane Power*, or *Combustion*.
2. **Respect Tank Parry-Haste:** Melee DPS standing even 1 degree in front of a boss triggers **boss parries**, which accelerate the boss's next swing timer by up to 40% and kill the tank through cooldowns.
3. **Use Threat Drops Proactively, Not at 99%:** Rogues (*Vanish* / *Feint*), Hunters (*Feign Death*), Priests (*Fade*), and Mages/Warlocks managing threat dumps early gain **more total fight DPS** than holding stops at the end.
4. **Watch Threat-Reset Bosses:** *Old Gloomlurker* (Hyjal), *Onyxia* (Wing Buffet P1 + P2→P3 landing), and *Amethrax* (tank swaps) wipe greedy DPS—always check your threat meter immediately on swap/landing.
5. **Leverage Horde Undead Paladins & Alliance Shamans:** WoW Forever gives **both factions** full Blessing + Totem parity. Build balanced 5-man groups in our **Raid Comp Builder** (\`#codex\`) so every melee group gets *Windfury + Might/Kings* and every caster/healer group gets *Mana Spring / Tranquil Air / Wisdom / Kings*.`
    },
    {
      id: 'guide-fresh-60-skip-matrix',
      pinned: 3,
      pinLabel: '72-Hr Route',
      added: '2026-12-27',
      title: 'The 72-Hour Fresh 60 Skip Matrix: Stop Grinding Trap Pre-BiS',
      category: 'Leveling & Quests',
      source: 'Cross-Indexed Pre-Raid vs. Raid BiS + Pix Xizzix Reals + Wing-1 Barrow Deeps',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_boots_05.jpg',
      summary: 'Stop burning 40 hours farming 2% drop-rate dungeon pre-BiS that gets deleted on your very first raid night. Exact verified Trap-vs-Skip table across all 28 specs, Pix Xizzix Undermine Real Raid BiS buys, and the fastest Hour-by-Hour Fresh 60 → Tier 1 route.',
      content: `### The Biggest Mistake Fresh Level 60 Players Make

Traditional "Fresh 60" checklists tell you to spam Stratholme, Scholomance, BRD, and UBRS until every single slot is Pre-Raid BiS. In **WoW Forever 1.60.1**, that advice wastes **25–40 hours**—because **three deterministic / low-barrier sources** immediately hand you **true Tier 1 Raid BiS #1 items** that crush dungeon pre-BiS:

1. **Barrow Deeps Wing 1 (5 Bosses, ZERO Attunement Needed):** Walk straight in at Level 60 via Winterspring, Mount Hyjal, or Blackmaw Hold. Wing 1 drops **15+ true Raid BiS #1 items**!
2. **Pix Xizzix (Booty Bay, 28.5, 75.8 — Tarnished Undermine Reals):** Sells **guaranteed Raid BiS #1 trinkets, relics, and belts** with zero drop-rate RNG.
3. **Crafted Artisan's Tier & Classic Epics:** Tailoring, Blacksmithing, Leatherworking, and Enchanting 300 produce **Raid BiS #1 slots** you can equip the same hour you ding 60.

---

### Verified "STOP GRINDING THIS" Trap Pre-BiS → Instant Skip Matrix

Mined directly from all **28 Level 60 Pre-Raid vs. Raid BiS tables** in our database:

| Spec(s) | Slot | TRAP Dungeon Grind (SKIP!) | Instant Forever 1.60.1 Skip (TRUE RAID BiS #1) | Skip Type |
|---|---|---|---|---|
| **BM / MM / Survival Hunter** | Back | *Cape of the Black Baron* (Strat UD — endless Baron spam) | **Eskhandar's Pelt** (Chillhowl — Surv) / **Omenfur Pelt** (Elder Tangleclaw — BM/MM) | **Barrow Deeps Wing 1** |
| **Fury/Prot Warrior, Surv Hunter, Combat Rogue** | Ranged | *Blackcrow* (LBRS) / *Satyr's Bow* (DM:E) | **Crystalstring Hornbow** (Chillhowl — 1st boss of Barrow Deeps 10m!) | **Barrow Deeps Wing 1** |
| **Shadow Priest** | Head | *Spellweaver's Turban* (UBRS Drakkisath) | **Crown of the Hollow Queen** (Chillhowl — 1st boss!) | **Barrow Deeps Wing 1** |
| **Affliction & Demonology Warlock** | Legs | *Leggings of Torment* (Entire Tier 0.5 Lord Valthalak chain!) | **Leggings of Overwhelming Power** (Well of Sorrow — Wing 1!) | **Barrow Deeps Wing 1** |
| **Holy Paladin** | Feet | *Verdant Footpads* (Stonespine rare spawn in Strat UD) | **Broodweaver's Sabatons** (Khalith the Dreadspinner — Wing 1!) | **Barrow Deeps Wing 1** |
| **Restoration Shaman** | Hands & MH | *Hands of the Exalted Herald* (BRD) & *Gift of the Elven Magi* (Strat Live) | **Hands of the Ancestors** (Elder Tangleclaw) & **Gallowsbough** (Khalith — Wing 1!) | **Barrow Deeps Wing 1** |
| **Prot Pal, Shadow, Ele, 3x Mage, Balance** | Trinket | Endless dungeon trinket RNG (*Briarwood Reed* / *Eye of the Beast*) | **Weakness Analyzer** (Pix Xizzix, Booty Bay — **125 Reals**, 7-spec Raid BiS #1!) | **Undermine Reals** |
| **Resto Shaman & Resto Druid** | Trinket | Low-drop healer dungeon trinkets | **Serenity Field** (Pix Xizzix — Raid BiS #1!) | **Undermine Reals** |
| **Protection Warrior** | Trinket | Rare tanking dungeon trinket farms | **Adaptive Combat Assistant** (Pix Xizzix — Raid BiS #1!) | **Undermine Reals** |
| **Paladin / Shaman / Druid** | Relic / Belt | World/dungeon relic farms | **Libram of Economy** (Holy), **Libram of Law** (Prot/Ret), **Totem of the Maelstrom** (Enh), **Swarming Idol** (Balance), **Shifter's Belt** (Feral Cat) | **Undermine Reals** |
| **All 8 Caster DPS Specs** | Waist | *Ban'thok Sash* (BRD Arena Ok'thor RNG) | **Belt of the Archmage** (Tailoring — 8-spec Raid BiS #1!) | **Crafted** |
| **Disc & Holy Priest** | Wand | *Wand of Eternal Light* (BRD Secret Safe) | **Torch of Light** (Enchanting 300 — ask any city Enchanter!) | **Crafted** |
| **Arms Warrior** | Shoulder | *Dark Warder's Pauldrons* (BRD Stilgiss) | **Shoulders of Glory** (Crafted Artisan Tier 1!) | **Crafted** |

---

### High-Value Pix Xizzix Pre-BiS Bridge Pieces (Zero-RNG Slot Fillers)

If you're swimming in Reals from your first 60 dungeon tour, these Pix Xizzix items fill **6–12 specs' Pre-BiS slots** immediately:
- **Arcanoweave Cloak** — Pre-BiS for **12 specs** (casters & hybrids).
- **Cutthroat's Signet** — Pre-BiS for **10 specs** (melee & hunters).
- **Howler's Furs** — Pre-BiS for **9 specs** (physical DPS cloaks until *Eskhandar's Pelt* / *Omenfur Pelt*).
- **Channeler's Ring** — Pre-BiS for **9 specs** (casters).
- **Drape of Recovery** — Pre-BiS for **6 specs** (healers).
- **Damaged Undermine Supply Crate** (5 Reals each) — Never cap out at **165/165 Reals**! Burn excess Reals on crates for extra gold & raid materials.

---

### The 72-Hour Fresh 60 → Tier 1 Raid-Ready Roadmap

#### Hours 0–12 (Day 1: Unlocks, Free Power & First Reals)
1. **Lock Level 60 Ranks, 51-Point Spec & Legacy Points (65/65):** Grab all trainer spells and review your **Legacy Talents** (\`#legacy\`) before setting foot in a dungeon.
2. **Start Onyxia Attunement Immediately:** Pick up *Dragonkin Menace* (Alliance) or *Warlord's Command* (Horde) **before** your first BRD/LBRS/UBRS runs so every dungeon clear double-dips attunement + Tarnished Undermine Reals!
3. **Do Your Pix Xizzix Weekly & First 1x Dungeon World Tour:** Run **1x clear** of BRD, LBRS, UBRS, Stratholme, Scholomance, Dire Maul, **Blackmaw Hold (56)**, and **Shaper's Terrace (58)** for boss Reals + one-time dungeon quests (remember WoW Forever's anti-spam bonus rewards variety!).
4. **Equip Budget Crafted & Enchanted Slots:** Buy/craft your **Tier-1-viable crafted pieces** (*Belt of the Archmage*, *Torch of Light*, *Hide of the Wild*) and slap budget enchants + **Skill-20 Camp Objects** in your bags.

#### Hours 12–36 (Day 2: Barrow Deeps Wing 1 + Watchers Honored)
1. **Enter Barrow Deeps (10m) Wing 1 — ZERO Attunement Needed:** Clear **Chillhowl → Khalith → Amethrax → Elder Tangleclaw → Well of Sorrow** with a fresh-60 guild/PUG group.
   - **Funnel the 5 Corrupted Shards** (BoP, one per Wing-1 boss) to **one designated raid member** to forge the **Corrupted Gemstone → Brooch of the Wardens** (*Thera Duskwhisper* in Winterspring; requires **The Watchers — Honored**, *Intricate Filigree*, *2x Arcanite Bar*, *Greater Eternal Essence*). Only **one** person per raid needs the Brooch to open Vord'anaar Prison!
2. **Cash In Your First 100–125 Undermine Reals** at Pix Xizzix (Booty Bay \`28.5, 75.8\`) for your spec's **Raid BiS trinket/relic/belt** from the table above.
3. **Check Powderfuse Port (Riverglades \`78.2, 51.9\`):** Visit *Mister Graphed* (price ceilings) and *Friz Frazzlespark* before paying inflated AH prices for crafting mats.

#### Hours 36–72 (Day 3: Onyxia 40m + Hyjal Summit 20m Entry)
1. **Finish Onyxia Attunement & Join a 40-Man Clear:** With Dec 16 nerfs (\`-33%\` P2 Boss HP, \`-30%\` Whelp/Guard HP), Onyxia is the easiest Tier 1 raid on live realms—grab your **Tier 1 Helm**, **Onyxia Tooth Pendant/Head**, or **Deathbringer / Ancient Cornerstone Grimoire**.
2. **Step Into Hyjal Summit (20m) & Barrow Deeps Inner Prison (Bosses 6–8):** Bring a **Budget Raid Night** consumable pack (under 4g/hr — see our **Post-Deflation Raid Economy Guide**) and use our **Tier 1 Loot Contention Matrix** to aim your Soft Reserves at uncontested 1–2 spec Raid BiS slots.
3. **Skip Tier 0.5 Unless Your Spec Actually Needs It:** Most specs only need 0–2 pieces of Tier 0.5; check your spec's Raid BiS in \`#bis\` before spending hundreds of gold on timed Strat/Valthalak steps.`
    },
    {
      id: 'guide-post-deflation-raid-economy',
      pinned: 4,
      pinLabel: 'Gold & Ceilings',
      added: '2026-12-27',
      interactiveWidget: 'raid-budget',
      title: 'Post-Deflation Raid Economy: Powderfuse Ceilings & "Budget vs. Parse" Consumes',
      category: 'Economy & Professions',
      source: 'Dec 27 Live AH Scan + Powderfuse Port Mister Graphed Stock (NPC #263384)',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_bag_10_black.jpg',
      summary: 'Stop going broke every Tuesday after the Dec vendor-shuffle nerfs. Interactive Weekly Raid Gold Calculator, Mister Graphed\'s exact Powderfuse Port price ceilings, an "85% Power for 25% Gold" consumable tier list, and class-matched farms that fund your entire raid week in under 60 minutes.',
      content: `### The New Economic Reality After the December Deflation Hotfixes

Blizzard's December economy pass permanently nerfed raw-gold vendor shuffles (slashing 6 endgame reagents from **2.50g → 50s** vendor sell price) and compressed old AoE raw-gold farms. The surprise upside? **Consumable prices crashed alongside inflation**—if you know **what to skip on farm nights** and **never overpay above Powderfuse Port's vendor ceilings**, a full week of Tier 1 raiding costs a fraction of what players think.

Use the **Interactive Raid Gold Burn & Farm Payback Calculator** above to price your exact weekly raid budget using live AH scan data.

---

### Powderfuse Port Black Market: Mister Graphed's Hard Price Ceilings

Located in **Powderfuse Port, The Riverglades (\`78.2, 51.9\`)** (accessible via boat from Steamwheedle Port, Tanaris), **Mister Graphed (Agent of the Black Market, NPC #263384)** sells 15 endgame materials & items at **fixed vendor ceilings**. **NEVER buy these on the AH above his vendor price—and watch items climbing toward ceiling for early craft stockpiling:**

- **Arcane Crystal (\`#12363\`):** Hard ceiling **50.00g** · Live AH median **~16g** (safe to buy on AH; never panic-buy above 50g).
- **Black Lotus (\`#13468\`):** Hard ceiling **50.00g** · Live AH median **~7.2–7.4g** (why Tier 1 Flasks sit at just **15–17g**!).
- **Fel Crystal (\`#248819\`):** Hard ceiling **50.00g** · Live AH median **~22.7–24.0g** (already halfway to ceiling—the tightest bottleneck reagent on the server!).
- **Pristine Scale (\`#249429\`) & Torbernite (\`#248820\`):** Hard ceiling **50.00g** · Live AH **~2.0–2.2g**.
- **Death Lotus (\`#248822\`), Pyrite (\`#249391\`), Frilled Lichen (\`#249399\`), Rosecap (\`#249424\`), Bauxite (\`#249425\`), Pitchblende (\`#249426\`), Pristine Leather/Hide (\`#249427/#249428\`), Stranglevine (\`#249274\`):** Hard ceilings **5g–50g** · Live AH **2s–54s** (always buy on AH, never from vendor).
- **Gift of Galloping (\`#271871\`):** Fixed **150.00g** direct purchase.

---

### "85% Power for 25% Gold": Budget Farm Night vs. Parse / Umbrinoth Night

The single biggest gold leak in Tier 1 raiding is popping **parse-only luxury consumes** on farm bosses like Chillhowl, Bandalar, or post-nerf Onyxia:

| Slot / Category | Budget Farm Night (Keep Every Pull!) | Cost (Dec 27 AH) | Full Parse / Umbrinoth Progression | Cost (Dec 27 AH) | DPS/HPS-per-Gold Verdict |
|---|---|---|---|---|---|
| **Flask (2 hr)** | Skip on farm (use Skill-20 Camp Buffs + Elixirs) | **0.00g** | *Flask of the Titans / Supreme Power / Distilled Wisdom* | **~16.0–16.9g** | **Mandatory ONLY on Umbrinoth, Nythus, Wild King, or MT progression.** |
| **Primary Elixir** | *Elixir of the Mongoose* (34s) / *Greater Arcane Elixir* (88s) / *Shadow/Frost Power* (31–53s) | **0.31–0.88g** | Same + *Elixir of Demonslaying* (Umbrinoth!) + *Winterfall Firewater* (1.00g) | **+1.00–2.50g** | **Best gold value in the game.** Always run Mongoose / Arcane / Shadow / Frost! |
| **Weapon Imbue** | *Dense Sharpening Stone* (**7s!**) / Mage *Comprehension Scrolls* / Wizard Oil | **0.07–0.40g** | *Elemental Sharpening Stone* (**2.95g** — 42x pricier!) | **2.95g / 30m** | **#1 Gold Trap on Farm.** Save Elemental Stones strictly for Umbrinoth & parse nights. |
| **Food Buff** | *Grilled Squid* (**3s!**) / *Nightfin Soup* (**1s!**) / *Runn Tum Tuber* (**10s!**) | **0.01–0.17g** | *Smoked Desert Dumplings* (**17s**) / *Blessed Sunfruit* | **0.17g** | Dirt cheap—zero excuse to ever pull without food! |
| **Mana / Rage Pots** | *Major Mana Potion* (87s) only on long bosses / *Major Healing Potion* (25s) | **0.25–0.87g** | *Major Mana* on CD + *Dark Rune* (**1.50g**) / *Mighty Rage* (**80s**) | **2.37g / pull** | **Biggest healer cost driver.** Use Dark Runes on Umbrinoth/Wild King, NOT Wing-1 farm. |
| **Protection Pots** | 1x pre-pop only on *Well of Sorrow* / *Ancient of Decay* / *Anara* | **0.30–1.16g** | Double-pop *Greater Nature Prot* (**1.16g**), *Fire Prot* (**67s**), *Shadow Prot* (**69s**) | **2–6g / raid** | Craft or buy *Greater Nature Protection Potions* mid-week (Thu–Sun), never Tuesday night! |

---

### Post-Deflation Sustainable Gold Farms by Class (Fund Your Week in < 60 Mins)

| Class / Role | Top Post-Deflation Farm | Est. Yield | Why It Still Prints Gold After Dec Nerfs |
|---|---|---|---|
| **All Classes (Weekly)** | **Pix Xizzix Weekly Satchel** + Excess **Undermine Supply Crates** (5 Reals) | **10–100g / wk** | Zero-competition guaranteed payout; never let Reals sit capped at 165. |
| **Warrior / Paladin** | **Zul'Farrak Boss & Graveyard Route** + **Tank Reserve / Strat Live Orb Runs** | **45–80g / hr** | Righteous Orbs & disenchant shards stay pegged to real player enchants (*Crusader*), immune to vendor nerfs. |
| **Rogue / Druid** | **BRD Pickpocket + Boss Loop** / **Stealth Herbalism (Dreamfoil / Mountain Silversage)** | **45–75g / hr** | Raid herbalism demand stays constant every Tuesday regardless of raw-gold deflation. |
| **Mage / Warlock** | **Dire Maul: East Lashers + Rich Thorium (Mining)** / **DM:N Hyenas** | **55–95g / hr** | Herbs + Arcane Crystals (16g) + Fel/Endgame drops scale directly with raid demand. |
| **Hunter** | **Dire Maul: North Solo Tribute Runs** | **70–110g / hr** | Major Mana Potions (87s each!), Large Brilliant Shards (see **Disenchant Flips** in \`#database\`), and Tribute loot sales remain #1 solo gold/hr. |
| **Any Crafter / AH Player** | **Disenchant Arbitrage + Mid-Week Consume Flipping** | **50–120g / hr** | Open our **Market Tools & Disenchant Flips** tab (\`#database\`) to buy underpriced greens/blues below shard EV and stock *Nature/Fire Protection Potions* on weekends for Tuesday raid spikes. |`
    },
    {
      id: 'guide-t1-raid-leader-playbook',
      pinned: 5,
      pinLabel: 'RL Tactical Kit',
      raid: true,
      added: '2026-12-27',
      interactiveWidget: 'boss-dispel-matrix',
      title: 'Tier 1 Raid Leader Tactical Playbook: 23-Boss Dispel Matrix, Skips & Umbrinoth Audit',
      category: 'Dungeons & Raids',
      source: 'Live Build 1.60.1.71619 · Dec 16–18 Hotfixes Verified',
      icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_bannerpvp_02.jpg',
      summary: 'Boss guides explain abilities; raid leaders wipe on logistics. Interactive 23-boss Dispel, Resistance & Pet-Hazard filter grid with 1-click /rw macros, the Umbrinoth 5,500 DPS Readiness Audit, Dec 18 chamber-reset avoidance, and a 90-minute clear pacing sheet.',
      content: `### Why Guilds Wipe in Tier 1 (Hint: It Isn't Boss Mechanics)

Across **Barrow Deeps (9 bosses)**, **Hyjal Summit (13 bosses)**, and **Onyxia's Lair (40m)**, 80% of avoidable wipes come from **4 raid-leader logistics traps**:
1. **Unassigned Dispels & Pet-Dispel Explosions:** Dispelling a hunter/warlock pet on **Umbrinoth** triggers raid-wide explosions, while spam-dispelling Disease in melee on **Ancient of Decay** floods the entire room with lethal ground pools.
2. **Dec 18 Chamber-Reset Boundaries:** Pulling **Anara Chillwind** or **Council of Thorns** even slightly past their chamber threshold instantly resets the encounter after the Dec 18 hotfix.
3. **Under-Tuning for Umbrinoth (Unnerfed Dec 16):** While *Amethrax*, *Time-Lost Battalion*, *Nythus*, *The Wild King*, and *Onyxia* received sweeping Dec 16–18 nerfs, **Umbrinoth was NOT nerfed**—bringing a casual 2-tank comp hits the 8:30 hard berserk every pull.
4. **Slow Wing Ordering & Missing Brooch/Glaive Prep:** Walking into Barrow Deeps without knowing who holds the **Brooch of the Wardens** or **The Darkened Glaive** kills 30 minutes of raid momentum.

Use the **Interactive 23-Boss Dispel & Macro Matrix** above to filter by mechanic and copy ready-to-paste \`/rw\` calls directly into your game client.

---

### The Umbrinoth (Secret 9th Boss) 5,500 Raid DPS Readiness Audit

Before activating the **Sonya Darkhallow resurrection sequence** (*The Darkened Glaive* → *Maerion Thaelemaches* in Mount Hyjal → *Lorekeeper Lydros* in Dire Maul Library), verify all 6 checkpoints:

1. **Mandatory Comp (\`1 Tank / 3 Healers / 6 DPS\`):** Dropping the second tank for a 6th DPS is strongly advised to clear the **~5,500 total raid DPS** requirement before the **8:30 hard berserk** while surviving intense raid-wide Chaos damage.
2. **Split Dispel Assignments (Zero Overlap, ZERO Pet Dispels!):**
   - **Mark of Doom (Curse):** Assign **Mages / Druids** exclusively.
   - **Mark of Chaos (Magic):** Target **runs out of raid stack first**, then **Paladins / Priests** cleanse.
   - **CRITICAL PET RULE:** Configure Decursive / unit-frame filters to **IGNORE PETS**—dispelling a pet detonates the raid!
3. **Phase-by-Phase Nether Tear Positioning Timeline:**
   - **100% → 80%:** Stack melee cleanly to split **Infernal Slash** damage; save major 3–5 min burst for adds/20% burn.
   - **80% (Fel Imps):** Instant AoE/cleave burn; interrupt casts cleanly.
   - **60% (Enraged Felguard):** Tank drags **EAST** immediately; DPS swaps cleanly without cleaving healers.
   - **40% (Felhunters):** Tank drags **WEST**; protect healers from mana-burn/silences and burn fast.
   - **20% → 0% (Chaos Burn):** All remaining mechanics overlap simultaneously. Physical DPS pop **Elixir/Potion of Demonslaying** + execute CDs; healers chain **Major Mana Potions + Dark Runes**; Fire Resistance pieces smooth *Rain of Chaos* spikes.
4. **Pre-Pull Consumable Check:** Full Flasks (*Titans / Supreme Power / Distilled Wisdom*), **Skill-20 Camp Object buffs**, *Greater Fire Protection Potions*, and *Demonslaying* for melee/hunters.

---

### Post-Dec-18 Wipe-Prevention & Fast-Clear Pacing Sheet

#### Barrow Deeps (10m) — Target Clear: 75–95 Minutes (9/9)
- **Wing 1 (Open — 25–30 min):** *Chillhowl → Khalith & Broodweaver (Poison Cleansing Totem down!) → Amethrax (15s Jagged Wounds swap, clockwise rotation) → Elder Tangleclaw (dedicated ranged totem killer) → Well of Sorrow (4:00 DPS race)*.
- **Gate Check:** Designated **Brooch of the Wardens** holder unlocks Vord'anaar Prison.
- **Inner Prison (25–30 min):** *Ravus & Darlissa (Tremor/Fear Ward!) → Del'lynar Songwood → Sonya Darkhallow (strict 2-man kick rotation)*.
- **Secret Finale (15–25 min):** Trigger Sonya resurrection → **Umbrinoth** with full consumables & \`1T/3H/6DPS\` comp.

#### Hyjal Summit (20m) — Target Clear: 110–140 Minutes (13/13)
- **Mandatory Opener:** **Bandalar** (cleave Treant waves on off-tank).
- **Verdant Labyrinth & Southern Peaks:** **Ancient of Decay** (disease targets run to outer wall BEFORE cleanse) → **Time-Lost Battalion** (Dec 16–18 nerfed: Vaelorian \`-40% HP\`, Boulder Toss \`-60%\`) → **Sylvestris Dusksong** (shared HP, 8-yd ranged spread).
- **The Undergrove:** **Old Gloomlurker** (hold DPS 2s on threat-reset swaps) → **Gharalis** (kite dry platforms) → **Kathris the Haunted** (fast decurses, CC ghosts, 40% burn).
- **Frozen & Outer Summit (Dec 18 Safety):** **Anara Chillwind** (stay strictly inside chamber bounds! 2:25 Singularity check) → **Elder Minderel** (Dec 18 Ala'ro heal-trigger—assign dedicated kickers!) → **Tracker Stillwind** (backs to inner cliff wall).
- **Inner Summit & Pinnacle Finale:** **Council of Thorns** (20+ yd separation strictly INSIDE chamber bounds—never kite past doorway!) → **Nythus** (Dec 16–18 nerfed \`-20% HP/-25% melee\`; save all CDs for \`+100% Dreamless\` burn; Legendary Stage 1) → **The Wild King** (Dec 16 Dreamfall \`-60%\`; Fear Ward/Tremor up; Taldramir Finale).

#### Onyxia's Lair (40m) — Target Clear: 15 Minutes
- **Phase 1:** MT anchors North Wall (zero breath/tail sweeps; watch Wing Buffet threat drop).
- **Phase 2 (Dec 16 Nerfed: \`-33%\` Boss HP, \`-30%\` Whelps/Guards):** Spread 10 yds, burn whelps fast, dodge Deep Breath.
- **Phase 3:** **5-second strict DPS hold** on landing, Tremor Totem + Fear Ward active on MT, dodge lava cracks.`
    }
  ];

  if (typeof window !== 'undefined' && window.WOW_TOOLS_DATA && Array.isArray(window.WOW_TOOLS_DATA.guides)) {
    for (const g of MASTERCLASS_GUIDES) {
      if (!window.WOW_TOOLS_DATA.guides.some(existing => existing.id === g.id)) {
        window.WOW_TOOLS_DATA.guides.unshift(g);
      }
    }
  }
})();
