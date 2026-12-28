/**
 * World of Warcraft: Forever — Hyjal Summit (20-Player) Raid Boss Guide Data
 * Pure data layer for the color-coded 20-man Hyjal Summit guide (all 13 live bosses across 5 wings)
 * plus copy-ready Raid Leader /rw, DPS, Tank, and Healer macros (all verified <= 255 characters).
 *
 * Sources (verified Dec 12–13, 2026 — Patch 1.60.1 post-Dec 10–11 hotfixes):
 *  - This site's tier1-raids-data.js (boss roster, wings, token drops, Dec 10–11 tuning)
 *  - Wowhead Forever, Method.gg, Warcraft Tavern, Conquest Capped & Mobalytics Hyjal guides
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const DATA = {
    key: 'hyjal-summit',
    eyebrow: '🏔️ 20-PLAYER ENDGAME RAID',
    entrancesTitle: '🗺️ Hyjal Summit Access & Quartermaster',
    title: 'Hyjal Summit (20-Player) — Complete 13-Boss & Role Guide',
    asOf: 'December 27, 2026 · Build 1.60.1.71619 (Post-Dec 16–18 Raid Nerfs · Big Bauble Bag Fix · Dec 14 Loot Overhaul)',
    statusNote: 'All 13 bosses are LIVE with no attunement required (Level 60). Defeat Bandalar first to unlock all wings leading to The Wild King — whose capstone quest "The Wild King Must Die" now rewards the 22-slot Big Bauble Bag (retroactive via Rix Xizzix in Booty Bay!).',
    quickFacts: [
      { label: 'Raid Size', value: '20 Players · Level 60', tone: 'gold' },
      { label: 'Live Bosses', value: '13 / 13 Open Now', tone: 'emerald' },
      { label: 'Tier 1 Tokens', value: 'Shoulders · Boots · Chest', tone: 'sky' },
      { label: 'Legendary Drop', value: 'Taldramir (Nythus → Wild King)', tone: 'violet' }
    ],
    entrances: [
      { zone: 'Mount Hyjal', coords: 'Nordrassil Summit Gate', note: 'Enter via Winterspring Timbermaw pass or direct Mount Hyjal flight path' },
      { zone: 'Guardians of Hyjal', coords: 'Rhylin Stonethorn (Mount Hyjal)', note: 'Raid reputation vendor — earn Guardians of Hyjal rep from bosses & trash' },
      { zone: 'Tier 1 Redemption', coords: 'Loren Ravenlock (NPC #268155)', note: 'Turn in Harbinger / Sentinel / Warden Shoulders, Boots & Chest tokens' }
    ],
    prepChecklist: [
      {
        title: 'Recommended 20-Man Comp',
        tone: 'sky',
        text: 'Bring **2–3 Tanks** (3rd tank or durable OT shines on *Council of Thorns* & *Time-Lost Battalion*), **4–5 Healers**, and **12–13 DPS** with strong cleave/multi-DoT, reliable interrupts, and heavy AoE stuns/snares for *Kathris* ghosts.'
      },
      {
        title: 'Mandatory Utility & Dispels',
        tone: 'emerald',
        text: '**Disease dispels** (Priest/Paladin/Shaman) for *Ancient of Decay*, **Decurses** (Mage/Druid) for *Kathris* *Tortured Mind* (prevents permanent MC), **Water Breathing / Aquatic Form** for *Gharalis* pearls, and **AoE Stuns** (*Holy Wrath*, *War Stomp*, *Nova*) for ghosts.'
      },
      {
        title: 'No World Buffs · Nature & Frost Res',
        tone: 'amber',
        text: '**World Buffs are stripped on zone-in.** Bring **1-hr Stat Elixirs** (Dec 11 buff) and **Hyjal Flasks**. **Nature Resistance** aura/totem + Greater Nature Protection Potions carry *Bandalar*, *Ancient of Decay*, *Nythus*, and *The Wild King*; **Frost/Arcane Res** helps *Anara Chillwind*.'
      },
      {
        title: 'Dec 14–17 Nerfs, Loot Overhaul & 22-Slot Bag (LIVE)',
        tone: 'violet',
        text: '**Dec 16 Sweeping Nerfs LIVE:** Trash **-15% HP / -10% melee**, *Bandalar* **-30% melee / -40% Thorns**, *Vaelorian* **-40% HP / -20% melee**, *Old Gloomlurker* **-30% melee**, *Kathris* **-20% HP / -80% Fragmented Soul**, and *The Wild King* **-40% HP / -30% melee / -60% Dreamfall** (clarified Dec 17). **Dec 15 Quest Fix:** *"The Wild King Must Die"* awards **Big Bauble Bag (22-slot)** (claim retroactively from *Rix Xizzix*, Booty Bay `/way 28.4 75.8`). **Dec 14 Loot Overhaul:** 159 drops + all 18 T1 sets upgraded to **iLvl 68–72**!'
      }
    ],
    recommendedOrder: [
      { num: 1, name: 'Bandalar', anchor: 'sec-1-bandalar', diff: '2/5', comp: '2T · 4H · 14D', theme: 'nature' },
      { num: 2, name: 'Ancient of Decay', anchor: 'sec-2-ancient-of-decay', diff: '2/5', comp: '2T · 4–5H · 13D', theme: 'venom' },
      { num: 3, name: 'Time-Lost Battalion', anchor: 'sec-3-time-lost-battalion', diff: '3/5', comp: '2T · 4–5H · 13D', theme: 'arcane' },
      { num: 4, name: 'Sylvestris Dusksong', anchor: 'sec-4-sylvestris-dusksong', diff: '3/5', comp: '2T · 4–5H · 13D', theme: 'frost' },
      { num: 5, name: 'Old Gloomlurker', anchor: 'sec-5-old-gloomlurker', diff: '3/5', comp: '2T · 4–5H · 13D', theme: 'abyss' },
      { num: 6, name: 'Gharalis the Abyssal', anchor: 'sec-6-gharalis-the-abyssal', diff: '3/5', comp: '2T · 5H · 13D', theme: 'abyss' },
      { num: 7, name: 'Kathris (T1 Shoulders)', anchor: 'sec-7-kathris-the-haunted', diff: '4/5', comp: '2T · 4–5H · 13D', theme: 'arcane' },
      { num: 8, name: 'Anara Chillwind', anchor: 'sec-8-anara-chillwind', diff: '4/5', comp: '2T · 5H · 13D', theme: 'frost' },
      { num: 9, name: 'Elder Minderel', anchor: 'sec-9-elder-minderel', diff: '3/5', comp: '2T · 4–5H · 13D', theme: 'frost' },
      { num: 10, name: 'Tracker Stillwind (T1 Boots)', anchor: 'sec-10-tracker-stillwind', diff: '3/5', comp: '2T · 5H · 13D', theme: 'nature' },
      { num: 11, name: 'Council of Thorns', anchor: 'sec-11-council-of-thorns', diff: '5/5', comp: '3–4T · 5H · 11D', theme: 'venom' },
      { num: 12, name: 'Nythus (Legendary Start)', anchor: 'sec-12-nythus-the-dreambound', diff: '4/5', comp: '2T · 5H · 13D', theme: 'nature' },
      { num: 13, name: 'The Wild King (T1 Chest)', anchor: 'sec-13-the-wild-king', diff: '5/5', comp: '2T · 5H · 13D', theme: 'abyss' }
    ],
    bosses: [
      {
        id: 'sec-1-bandalar',
        order: 1,
        name: 'Bandalar',
        subtitle: 'Gateway Boss (Required 1st) · Centaur Guardian & Treant Waves',
        theme: 'nature',
        icon: '🌿',
        difficulty: '2 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '3 – 5 mins',
        shard: 'Unlocks All Hyjal Wings · 19 Drops',
        damageProfile: 'Nature AoE (Heaven\'s Wrath & Roots) · Frontal Wild Slash · Thorns Aura · Treant Cleave',
        overall: [
          '**Mandatory First Kill:** Defeating Bandalar opens the upper and underground Hyjal Summit wings. Dec 10 cut Boss/Treant HP **-20%** & Thorns **-15%**; **Dec 16 further cut melee damage -30% and Thorns Aura -40%**.',
          '**Face Away for Wild Slash:** *Wild Slash* is a lethal frontal Nature cone—**only the active tank stands in front of Bandalar**.',
          '**Scatter 10+ Yards for Heaven\'s Wrath:** Players debuffed with *Heaven\'s Wrath* explode in a 10-yard lightning blast on expiration—run immediately into empty space away from teammates.',
          '**Stack & Cleave Treants (Force of Nature):** Off-tank snaps all 7 Treants onto Bandalar\'s flank so melee/casters cleave them down cleanly before the next wave.'
        ],
        roles: {
          tank: [
            'Anchor Bandalar facing strictly away from the raid so *Wild Slash* never clips melee or ranged.',
            'Off-tank picks up all 7 *Force of Nature* Treants instantly and drags them beside Bandalar\'s back/flank for fast AoE cleave.',
            'Pop Nature Resistance totem/aura and watch *Thorns Aura* recoil if threat is tight.'
          ],
          healer: [
            'Maintain **Nature Resistance Totem / Aspect of the Wild** across groups.',
            'Dispel *Entangling Roots* off trapped players immediately—especially anyone targeted by *Heaven\'s Wrath*.',
            'Spot-heal melee taking continuous *Thorns Aura* reflection and top the off-tank when 7 Treants connect.'
          ],
          melee: [
            'Stay strictly behind Bandalar (never cross the frontal *Wild Slash* cone).',
            'Watch your own HP against *Thorns Aura* during high-haste bursts; run 10+ yds out the instant you receive *Heaven\'s Wrath*.',
            'Save Sweeping Strikes / Blade Flurry / Whirlwind for the 7-Treant *Force of Nature* waves.'
          ],
          ranged: [
            'Maintain loose spread so *Heaven\'s Wrath* targets have clean lanes to run out 10+ yards.',
            'Wait 1–2 seconds for the off-tank to group Treants, then burn them down rapidly with AoE.',
            'Use Freedom/dispels or shapeshift out of *Entangling Roots* immediately.'
          ]
        },
        wipes: [
          { symptom: 'Melee cluster gets deleted simultaneously', fix: 'Boss turned during Wild Slash or a Heaven\'s Wrath target failed to run 10+ yds out of melee.' },
          { symptom: 'Treants overwhelm healers', fix: 'Off-tank must grab all 7 Treants immediately and DPS must cleave them down before the next wave.' }
        ]
      },
      {
        id: 'sec-2-ancient-of-decay',
        order: 2,
        name: 'Ancient of Decay',
        subtitle: 'Verdant Labyrinth · Room-Space Management & Controlled Disease Dispels',
        theme: 'venom',
        icon: '🍄',
        difficulty: '2 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '4 – 5 mins',
        shard: 'Verdant Labyrinth · 18 Drops',
        damageProfile: 'Mycosis Disease · Putrefaction Exploding Spores · Rotting Breath (Tank Healing Reduction)',
        overall: [
          '**DO NOT Blindly Dispel Mycosis:** Dispelling *Mycosis* drops a **permanent fungus patch** on the floor that applies stacking *Spore-Scarred* and re-infects anyone who touches it. **Infected players MUST run to the outer perimeter BEFORE healers dispel!**',
          '**Hard Tank Swaps on Rotting Breath:** 15-yard frontal cone reducing healing received by **-25% per stack**—swap tanks cleanly every **1–2 stacks**.',
          '**Move Together Around Putrefaction:** Exploding mushroom patches bloom under feet; kite the boss smoothly along the room edge so clean floor lasts the whole fight (Dec 10 hotfix cut HP & Mycosis dmg **-20%**).'
        ],
        roles: {
          tank: [
            'Face Ancient of Decay strictly away from the raid; 15-yard *Rotting Breath* cuts healing by 25% per stack.',
            'Taunt-swap cleanly at **1–2 stacks** of *Rotting Breath* and brace with defensives for *Putrid Strike* slams.',
            'Rotate the boss steadily around clean ground as outer-edge *Mycosis* puddles accumulate.'
          ],
          healer: [
            '**NEVER spam-cleanse Mycosis in the middle of the raid!** Wait until the afflicted player reaches the outer wall, then dispel immediately.',
            'Coordinate tank heals tightly whenever *Rotting Breath* stacks are up before the swap completes.',
            'Keep mobile heals rolling as the raid shifts away from *Putrefaction* mushroom blooms.'
          ],
          melee: [
            'Never stand in front of the boss; track *Putrefaction* spawns under your feet and sidestep cleanly.',
            'If you get *Mycosis*, **stop DPS immediately and sprint to the assigned outer wall**—call for dispel once clear of the group.'
          ],
          ranged: [
            'Stack loosely as a moving pack so *Putrefaction* spawns neatly in one zone instead of carpeting the entire arena.',
            'Run *Mycosis* debuffs directly to the outer perimeter wall before calling for a disease cleanse.'
          ]
        },
        wipes: [
          { symptom: 'Arena center covered in permanent fungus patches', fix: 'Healers dispelled Mycosis inside the raid instead of waiting for players to reach the wall.' },
          { symptom: 'Active tank dies suddenly despite spam heals', fix: 'Too many Rotting Breath (-25% healing) stacks—force tank swap at 1–2 stacks.' }
        ]
      },
      {
        id: 'sec-3-time-lost-battalion',
        order: 3,
        name: 'Time-Lost Battalion',
        subtitle: 'Southern Peaks · 3-Commander Sequential Council (Vaelorian, Basaltus & Astraea)',
        theme: 'arcane',
        icon: '⏳',
        difficulty: '3 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '5 – 6 mins',
        shard: 'Southern Peaks · 14 Drops',
        damageProfile: 'Fel Kindling Splash · Chaos Brand Fel Fire · Vaelorian -40% HP / -20% Melee & Boulder Toss -60% (Dec 16)',
        overall: [
          '**3 Sequential Commanders + Historical Add Waves (Dec 16 Nerfs):** Face **Vaelorian** (**-40% HP / -20% melee**), **Basaltus** (*Boulder Toss* **-60%**), and **Astraea** alongside waves of archers, dryads, treants, and bears.',
          '**Vaelorian — Dispel Fel Kindling & Kite Fel Fire:** Spread loosely so *Fel Kindling* (Magic DoT) does not splash neighbors and dispel fast; tank kites *Chaos Brand* Fel Fire pools along the perimeter.',
          '**Basaltus & Astraea — Respect Frontals & Target Swaps:** Never stand in front of *Basaltus* cleaves or *Astraea* breaths; prioritize dangerous add waves (healer dryads / archers) cleanly when commanders rotate.'
        ],
        roles: {
          tank: [
            'Slowly kite **Vaelorian** along the outer edge whenever *Chaos Brand* drops Fel Fire underneath him.',
            'Snap incoming historical add waves quickly and face **Basaltus** and **Astraea** away from the raid at all times.',
            'Prepare mitigation for *Phasic Rend* and *Chaotic Attack* (nerfed -10% on Dec 10).'
          ],
          healer: [
            'Prioritize fast **Magic dispels** on *Fel Kindling* to prevent ticking AoE fire splashes.',
            'Watch spiked physical hits on ranged from *Time-Lost Arrows* and raid damage during Vaelorian\'s *Metamorphosis*.',
            'Conserve mana between commander transitions so you stay strong through overlaps.'
          ],
          melee: [
            'Cleave historical adds into the active commander while keeping clear of Fel Fire trails and frontal cones.',
            'Loosely spread around the hitbox during Vaelorian\'s *Metamorphosis* to minimize chaotic splash.'
          ],
          ranged: [
            'Stay loosely spread for *Fel Kindling* and *Metamorphosis* splash; interrupt/burn priority caster adds.',
            'Shift smoothly onto each incoming commander and step out of targeted *Time-Lost Arrows*.'
          ]
        },
        wipes: [
          { symptom: 'Raid burns down to fire splash during Vaelorian', fix: 'Dispel Fel Kindling faster and stop stacking tightly during Metamorphosis.' },
          { symptom: 'Floor flooded with Fel Fire in the middle', fix: 'Tank must edge-kite Vaelorian around the perimeter during Chaos Brand.' }
        ]
      },
      {
        id: 'sec-4-sylvestris-dusksong',
        order: 4,
        name: 'Sylvestris Dusksong',
        subtitle: 'Southern Peaks · Shared-HP Huntress & Stormwraith Duo',
        theme: 'frost',
        icon: '🦅',
        difficulty: '3 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '4 – 5 mins',
        shard: 'Southern Peaks · 10 Drops (Eskhandar\'s Right Claw)',
        damageProfile: 'Shared-HP Duo · Ricochet Bouncing Arrows · Rain of Arrows · Stormwraith Air AoE',
        overall: [
          '**Shared Health Pool:** Sylvestris Dusksong and her giant storm bird **Stormwraith** share ONE health bar—multi-DoT and cleave both whenever positioning permits!',
          '**Spread Against Ricochet & Dodge Rain of Arrows:** Ranged and healers must spread out so *Ricochet* arrows don\'t bounce across stacked clusters, and immediately move out of *Rain of Arrows* ground zones.',
          '**Air Phase Storm Burst:** When Stormwraith takes flight and channels storm AoE, healers roll raid cooldowns while DPS pivot fully onto Sylvestris.'
        ],
        roles: {
          tank: [
            'Assign **Tank 1 to Sylvestris** and **Tank 2 to Stormwraith**; keep them angled safely away from the raid.',
            'Coordinate spacing so ranged aren\'t trapped between *Rain of Arrows* and melee cleaves.',
            'Keep defensive cooldowns ready during Stormwraith swoops and enrage windows.'
          ],
          healer: [
            'Prepare raid-wide healing cooldowns whenever Stormwraith lifts off for its storm AoE.',
            'Spot-heal random *Ricochet* arrow targets rapidly so no one gets double-tapped during *Rain of Arrows*.',
            'Stay spread apart so arrows cannot bounce through the healer group.'
          ],
          melee: [
            'Maximize uptime on Sylvestris and cleave Stormwraith whenever both are in range (shared HP pool!).',
            'Immediately step out of *Rain of Arrows* reticles and watch positioning during shield/transition swaps.'
          ],
          ranged: [
            'Spread cleanly to break *Ricochet* chains; multi-DoT both Sylvestris and Stormwraith for double value.',
            'Hard-swap cleanly whenever shield mechanics or air phases make one target immune/priority.'
          ]
        },
        wipes: [
          { symptom: 'Ranged/healers rapidly drop in pairs', fix: 'Players stood too close and bounced Ricochet arrows—enforce loose spread.' },
          { symptom: 'Slow kill / healer OOM', fix: 'Take full advantage of multi-DoTing both targets since they share one health pool.' }
        ]
      },
      {
        id: 'sec-5-old-gloomlurker',
        order: 5,
        name: 'Old Gloomlurker',
        subtitle: 'The Undergrove · Fog Visibility, Add Separation & Threat-Reset Swaps',
        theme: 'abyss',
        icon: '🌫️',
        difficulty: '3 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '4 – 5 mins',
        shard: 'The Undergrove · 18 Drops',
        damageProfile: 'Writhing Agony Raid Aura · Mournful Blow (Knockback + Threat Wipe) · Gruesome Wail (-10% Dec 10)',
        overall: [
          '**HARD-SWAP Mist-Forgotten Horrors Immediately:** *Beseech the Mists* spawns Horrors hidden in the fog that channel unavoidable raid-wide *Writhing Agony*. Assign a spotter to mark and kill every Horror within **~20 seconds** (HP nerfed **-25%** Dec 10).',
          '**PULL HORRORS AWAY FROM THE BOSS:** Any add standing inside *Renewing Fog* near Old Gloomlurker heals for **10% max HP/sec**! Off-tank must drag every Horror cleanly away from the boss.',
          '**Instant Tank Swap on Mournful Blow:** Knocks back the active tank and **resets their threat to zero**—off-tank must taunt immediately so the boss stays anchored away from adds.'
        ],
        roles: {
          tank: [
            'Tank 1 holds Old Gloomlurker strictly stationary; Tank 2 stays #2 on threat and **taunts immediately after every Mournful Blow** threat wipe.',
            'Whoever is off-tanking intercepts every spawned **Mist-Forgotten Horror** and drags it **completely out of Renewing Fog** so it stops healing for 10%/sec.'
          ],
          healer: [
            'Expect continuous raid-wide ticking damage whenever a Horror channels *Writhing Agony*—ramp AoE heals until the add dies.',
            'Top the tank taking *Mournful Blow* knockback and heal through *Gruesome Wail* (nerfed -10% Dec 10).'
          ],
          melee: [
            'Never cleave Horrors on top of the boss—wait until the tank drags the Horror out of *Renewing Fog*, then burst it down.',
            'Watch your threat immediately after *Mournful Blow* wipes the active tank\'s aggro.'
          ],
          ranged: [
            'Position ~30 yards out to handle aura mechanics and scan the fog edges for newly spawned Horrors.',
            'Hard-swap to every **Mist-Forgotten Horror** the second it spawns so *Writhing Agony* stops ticking.'
          ]
        },
        wipes: [
          { symptom: 'Horrors never die and raid rots to Writhing Agony', fix: 'Horrors were tanked too close to the boss and healed 10%/sec from Renewing Fog—pull them far away!' },
          { symptom: 'Boss runs into melee/ranged mid-fight', fix: 'Mournful Blow wiped Tank 1 threat; Tank 2 must stay #2 on threat and taunt instantly.' }
        ]
      },
      {
        id: 'sec-6-gharalis-the-abyssal',
        order: 6,
        name: 'Gharalis the Abyssal',
        subtitle: 'The Undergrove · Submerged Pearl Summon & Acid Platform Kite',
        theme: 'abyss',
        icon: '🐊',
        difficulty: '3 / 5',
        comp: '2 Tanks · 5 Healers · 13 DPS',
        killTime: '5 – 6 mins',
        shard: 'The Undergrove · 15 Drops',
        damageProfile: 'Boiling Scream Raid Bleed (-10%/-20% Dec 10) · Rotting Spit Acid Pools · Vicious Bite Tank Bleed',
        overall: [
          '**Pre-Fight Summon Event:** Collect **4 Pearls of Elune** from the deep water around the stone platform and place them on the pedestals to summon Gharalis. Use **Druid Aquatic Form** or **Elixir of Water Breathing** to slip past elite *Underdusk Frenzy* packs.',
          '**Perimeter Rotation for Rotting Spit:** Purple acid cones/pools restrict the circular platform—tanks smoothly **circle Gharalis around the rim** so the raid always has dry floor.',
          '**Roll Healer Cooldowns on Boiling Scream:** Heavy raid-wide AoE + non-dispellable Bleed (nerfed -10% initial / -20% periodic Dec 10). Pair *Vicious Bite* bleed tank swaps cleanly, and manage ghostly *Kathris* phase transitions.'
        ],
        roles: {
          tank: [
            'Swap steadily on stacking *Vicious Bite* tank bleeds so neither tank gets gibbed during a *Boiling Scream*.',
            'Smoothly rotate Gharalis around the outer edge of the stone platform after each *Rotting Spit* acid pool.',
            'Pick up ghostly transition adds immediately when Kathris temporarily possesses/intervenes.'
          ],
          healer: [
            'Assign a **healing cooldown rotation** for every *Boiling Scream* (non-dispellable bleed ticks hard across all 20 players).',
            'Maintain heavy HoTs and direct heals on whichever tank carries *Vicious Bite* bleed stacks.'
          ],
          melee: [
            'Follow the boss smoothly around the edge of the platform—never stand in purple *Rotting Spit* acid.',
            'Pop defensive cooldowns / healthstones on overlapping *Boiling Scream* bleeds and cleave transition phases.'
          ],
          ranged: [
            'Hold clean dry space near the center/opposite arc of the platform and shift ahead of *Rotting Spit* pools.',
            'Wash off *Reeking Miasma* cleanly if dipping water edges is safe and clear of *Underdusk Frenzy* hazards.'
          ]
        },
        wipes: [
          { symptom: 'Raid bleeds out after the 2nd or 3rd Boiling Scream', fix: 'Assign dedicated healer CDs per Scream and have everyone pop Healthstones/Potions on high bleed ticks.' },
          { symptom: 'Platform completely covered in purple acid', fix: 'Tank must edge-kite Gharalis tightly along the perimeter instead of parking in the middle.' }
        ]
      },
      {
        id: 'sec-7-kathris-the-haunted',
        order: 7,
        name: 'Kathris the Haunted',
        subtitle: 'The Undergrove End-Boss · Tier 1 Shoulders · 40% Burn, Decurses & Ghost CC',
        theme: 'arcane',
        icon: '👻',
        difficulty: '4 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '3 – 4 mins',
        shard: 'Drops Tier 1 Shoulder Tokens (Harbinger / Sentinel / Warden)',
        damageProfile: 'Shrouding Bolt Tank Buster · Raid-Wide Shriek Silence · Tortured Mind Curse · Ghost Intermissions',
        overall: [
          '**Starts at ~40% HP — Strict Intensity Check:** Kathris triggers intermissions at **30%, 20%, and 10% HP**.',
          '**Interrupt EVERY Shriek (1.5s Cast):** An un-interrupted *Shriek* **silences the entire raid** and causes instant wipes—run a strict 3-person interrupt rotation!',
          '**INSTANT Decurse on Tortured Mind:** Mages & Druids must decurse *Tortured Mind* immediately or afflicted players become **permanently Mind Controlled**.',
          '**30% / 20% / 10% Ghost Intermissions:** Targeted players run *Soul Tether / Soul Rip* away from the raid, then **chain AoE stuns, roots, and Paladin Holy Wrath** to lock down and nuke the player-ghost copies before they reach Kathris!'
        ],
        roles: {
          tank: [
            '**Taunt-swap after EVERY Shrouding Bolt**—stacking damage increase will one-shot any tank who takes two in a row.',
            'Help kick *Shriek* if on primary interrupt duty and stun/slow any stray ghost reaching center during intermissions.'
          ],
          healer: [
            'Pre-heal the incoming tank right before every *Shrouding Bolt* swap.',
            'If targeted by *Soul Tether* at 30%/20%/10%, run immediately to the drop zone so your ghost spawns far from Kathris.',
            'Paladins: weave **Holy Wrath** on undead ghosts during intermissions!'
          ],
          melee: [
            'Lock down **every 1.5s Shriek cast** with a strict kick rotation (Rogues/Warriors/Shamans).',
            'At 30%/20%/10%, immediately pivot to stun, hamstring, and nuke ghosts before they touch Kathris.'
          ],
          ranged: [
            '**Mages & Druids:** *Tortured Mind* decurse is #1 priority over DPS—never let a curse expire into permanent MC!',
            'Drop *Soul Tether* away from the boss, then Frost Nova / Earthbind / AoE burst the ghosts at 30%, 20%, and 10%.'
          ]
        },
        wipes: [
          { symptom: 'Players turn hostile permanently mid-fight', fix: 'Tortured Mind curse expired—assign dedicated Mage/Druid decursers.' },
          { symptom: 'Raid silenced then wiped', fix: 'Missed a 1.5s Shriek interrupt—set up a 3-player marked kick rotation.' },
          { symptom: 'Instant raid wipe at 30%/20%/10%', fix: 'Ghosts reached Kathris—drop Soul Tether farther out and chain AoE stuns/snares/Holy Wrath.' }
        ]
      },
      {
        id: 'sec-8-anara-chillwind',
        order: 8,
        name: 'Anara Chillwind',
        subtitle: 'Frozen Summit · Strict 2:25 Singularity Timer & Lunar Starfall Control',
        theme: 'frost',
        icon: '🌙',
        difficulty: '4 / 5',
        comp: '2 Tanks · 5 Healers · 13 DPS',
        killTime: '4 – 5 mins',
        shard: 'Frozen Summit · 16 Drops',
        damageProfile: 'Singularity (2:25 Timer) · Starfall (+0.5s Delay) · Lunar Cascade & Lunar Mark (Dec 11 -35% Dmg, Now Resistable)',
        overall: [
          '**RESPECT THE 2:25 SINGULARITY TIMER:** *Singularity* triggers on a **fixed clock (~2m 25s)** rather than boss HP%. Never tunnel HP pushes blindly—prepare raid positioning and cooldowns for the timer!',
          '**Massive Dec 10–11 Tuning:** Dec 10 cut HP/Cascade/Singularity **-20%** and added **+0.5s Starfall delay + target lock**; Dec 11 Round 2 cut *Singularity*, *Starfall*, and *Lunar Venting* by **-35%** and made them **resistable** (*Arcane/Frost Resistance* now pays off!).',
          '**Lunar Mark & Starfall Spacing (Dec 18 Reset Fix):** *Lunar Mark* hits 5 targets (down from 6)—spread cleanly so *Starfall* drops do not overlap. **Stay inside Anara\'s chamber** — as of the Dec 18 hotfix, pulling her outside her room immediately resets the encounter!'
        ],
        roles: {
          tank: [
            'Hold Anara cleanly in an open lane with clear visibility for *Starfall* target locks.',
            'Call out the **2:25 Singularity timer** 15 seconds early so the raid resets positioning and defensive CDs.',
            'Swap/mitigate smoothly around *Lunar Fire* (CD adjusted Dec 11) and wear Frost/Arcane Resistance if needed.'
          ],
          healer: [
            'Track the **5 Lunar Mark** targets closely and keep them topped before *Lunar Cascade* or *Starfall* lands.',
            'Roll raid-wide healing CDs and Greater Arcane/Frost Protection Potions on the **2:25 Singularity** window.'
          ],
          melee: [
            'Watch the **+0.5s Starfall lock indicator** and immediately sidestep out of locked impact zones.',
            'Hold defensive cooldowns (Healthstone / Protection Potion) for the 2:25 *Singularity* pulse.'
          ],
          ranged: [
            'Maintain wide spread so *Lunar Mark* and *Starfall* impacts stay isolated.',
            'Use Resistance auras/totems (now fully effective after Dec 11 Round 2) and keep steady damage without crossing allies during *Singularity*.'
          ]
        },
        wipes: [
          { symptom: 'Raid blindsided by Singularity mid-push', fix: 'Singularity is strictly time-based (~2:25), not HP-based—run a pull timer and call it 15s early.' },
          { symptom: 'Overlapping Starfall one-shots', fix: 'Spread out and step cleanly out of the +0.5s locked Starfall drop zones.' }
        ]
      },
      {
        id: 'sec-9-elder-minderel',
        order: 9,
        name: 'Elder Minderel',
        subtitle: 'Frozen Summit · Duo Encounter with Ala\'ro & Moonfire Pressure',
        theme: 'frost',
        icon: '🦉',
        difficulty: '3 / 5',
        comp: '2 Tanks · 4–5 Healers · 13–14 DPS',
        killTime: '3 – 5 mins',
        shard: 'Frozen Summit · 9 Drops',
        damageProfile: 'Moonfire Direct + DoT (-10% Dec 10) · Dual-Target Tank Pressure (Elder Minderel & Ala\'ro)',
        overall: [
          '**Dual Encounter (Elder Minderel & Ala\'ro · Dec 18 Fix):** Both Elder Minderel and companion **Ala\'ro** received a **-10% health nerf** plus **-10% Moonfire** cuts (and **-25% Hyjal melee**). As of Dec 18, healing NPC **Ala\'ro** cleanly triggers encounter start.',
          '**Separate & Control Both Targets:** Keep dedicated tanks on Elder Minderel and Ala\'ro so cleaves and alpine bursts don\'t spike one tank down.',
          '**Magic Dispels & Sustain:** Rapidly dispel ticking *Moonfire* DoTs across the raid and maintain clean spacing on the snowy ridge.'
        ],
        roles: {
          tank: [
            'Assign Tank 1 to **Elder Minderel** and Tank 2 to **Ala\'ro**; position cleanly to protect melee and healers.',
            'Maintain steady mitigation against simultaneous physical + lunar/nature magic hits.'
          ],
          healer: [
            'Keep both tanks healthy concurrently and aggressively cleanse/heal through *Moonfire* DoT pressure.',
            'Watch mana conservation across steady raid-wide lunar ticks.'
          ],
          melee: [
            'Follow the raid leader\'s focus target order cleanly without standing in Ala\'ro frontal cleaves.',
            'Interrupt priority casts whenever kickable and use personal defensives if stacked with *Moonfire*.'
          ],
          ranged: [
            'Multi-DoT both targets when kill order allows, focusing primary burst on the called target.',
            'Spread neatly across the alpine ridge to avoid splash hazards.'
          ]
        },
        wipes: [
          { symptom: 'One tank gets burst down on pull', fix: 'Split Elder Minderel and Ala\'ro cleanly onto two tanks with pre-HoTs.' },
          { symptom: 'Healers bleed mana to Moonfire', fix: 'Dispel Moonfire DoTs promptly instead of trying to brute-force heal every tick.' }
        ]
      },
      {
        id: 'sec-10-tracker-stillwind',
        order: 10,
        name: 'Tracker Stillwind',
        subtitle: 'Outer Summit · Tier 1 Boots · Open-Cliff Knockback, Traps & Multi-Shot',
        theme: 'nature',
        icon: '🏹',
        difficulty: '3 / 5',
        comp: '2 Tanks · 5 Healers · 13 DPS',
        killTime: '4 – 5 mins',
        shard: 'Drops Tier 1 Boots Tokens + Tome of Tranquilizing Shot',
        damageProfile: 'Cliff Fall Knockback (Howling Wind) · Pierce Armor Tank Swap · Multi-Shot Cone · Freezing Traps',
        overall: [
          '**OPEN CLIFF ARENA — FALLING IS INSTANT DEATH!** Fought on a wall-less snowy plateau; **always position with maximum runway behind you**.',
          '**Walk INTO Howling Wind:** When *Howling Wind* pushes the raid backward, **hold W and run straight into the wind**—never jump or let it slide you off the cliff!',
          '**Swap on Pierce Armor & Dodge 3-Second Traps:** Tanks taunt-swap on *Pierce Armor*; everyone watches for *Freezing Arrow* traps (arm after **3 seconds**) and avoids the wide *Multi-Shot* frontal cone.'
        ],
        roles: {
          tank: [
            'Tank Stillwind near the **center of the plateau** with your back angled toward the widest floor—never near a cliff edge.',
            '**Taunt-swap immediately** whenever *Pierce Armor* lands so armor reduction doesn\'t chunk you.',
            'Keep Stillwind angled so *Multi-Shot* sweeps empty ground instead of stacked healers.'
          ],
          healer: [
            'Position centrally and never tunnel castbars during *Howling Wind*—**walk into the wind first, heal on the move!**',
            'Top tanks rapidly during *Pierce Armor* swaps and spot-heal any *Multi-Shot* clips.'
          ],
          melee: [
            'Stay centered behind Stillwind (avoiding *Multi-Shot* cone) and step out of *Freezing Traps* during the 3-second arming delay.',
            'During *Howling Wind*, stop greedy casts/positions and run directly into the push direction.'
          ],
          ranged: [
            'Spread in a clean inner arc—never stand within 15 yards of the cliff edge.',
            'Watch your feet for 3-second arming *Freezing Traps* and run straight into *Howling Wind*.'
          ]
        },
        wipes: [
          { symptom: 'Half the raid falls off the plateau', fix: 'Position closer to center and stop casting immediately to run straight into Howling Wind.' },
          { symptom: 'Trapped players get pushed off or killed', fix: 'Step out of Freezing Arrow traps during the 3-second arming window.' }
        ]
      },
      {
        id: 'sec-11-council-of-thorns',
        order: 11,
        name: 'Council of Thorns',
        subtitle: 'Inner Summit · 4-Druid Council · 20+ Yd Separation & Barkskin Swaps',
        theme: 'venom',
        icon: '🌳',
        difficulty: '5 / 5',
        comp: '3–4 Tanks · 5 Healers · 11–12 DPS',
        killTime: '6 – 8 mins',
        shard: 'Inner Summit Gatekeeper · Hardest Council in T1',
        damageProfile: '4 Simultaneous Druid Bosses · Overlapping Buff Auras · Hurricane / Maul · Treant Spawns',
        overall: [
          '**4 Simultaneous Druid Bosses — Strict 20+ Yard Separation (Dec 18 Reset Fix):** Keep non-focus bosses **at least 20+ yards apart** so council proximity buffs never compound — while **staying inside the chamber boundaries** (Dec 18 hotfix resets the encounter if dragged outside the room).',
          '**Pre-Assign Every Tank & Interrupt:** Every Druid needs a dedicated tank (3–4 tanks/off-tanks) and marked interrupt assignments for deadly casts like *Hurricane* and heals.',
          '**Instant Target Swap on Barkskin:** The instant the focus Druid activates **Barkskin** (heavy damage reduction), **hard-swap immediately** to the backup focus target until Barkskin expires.'
        ],
        roles: {
          tank: [
            'Pre-assign 1 dedicated tank per Druid (or 3 tanks + durable plate/bear OT) and **pull them 20+ yards apart immediately**.',
            'Watch *Maul* physical spikes and coordinate intercepting spawned Treants without dragging bosses together.'
          ],
          healer: [
            'Assign dedicated healers to each tank lane so no isolated tank goes out of range across the 20+ yard split.',
            'Prepare heavy AoE healing for any *Hurricane* ticks and rapid cleanses on Druid dots/roots.'
          ],
          melee: [
            'Stick strictly to the Raid Leader\'s Skull target; **swap immediately when Barkskin activates**.',
            'Maintain strict interrupt coverage on assigned caster Druids and cleave spawned Treants safely.'
          ],
          ranged: [
            'Respect the wide arena spacing so you stay in healer range while avoiding *Hurricane* zones.',
            'Swap cleanly off *Barkskin* targets immediately and help control/nuke Treant waves.'
          ]
        },
        wipes: [
          { symptom: 'Bosses buff each other and melt tanks', fix: 'Bosses drifted within 20 yards—assign fixed floor markers in four corners.' },
          { symptom: 'Fight drags forever and healers go OOM', fix: 'DPS tunneled through Barkskin instead of immediately hard-swapping to the backup target.' }
        ]
      },
      {
        id: 'sec-12-nythus-the-dreambound',
        order: 12,
        name: 'Nythus the Dreambound',
        subtitle: 'Inner Summit · Legendary Taldramir Stage 1 · Rootburn & +100% Dreamless Burn',
        theme: 'nature',
        icon: '🐉',
        difficulty: '4 / 5',
        comp: '2 Tanks · 5 Healers · 13 DPS',
        killTime: '5 – 6 mins',
        shard: 'Drops Twisted Bough of the World Tree (Legendary Staff Start)',
        damageProfile: 'Rootbound Agony (2s Raid Aura) · Emerald Lightning Chains · Crushing Brambles · Breath of Decay (2-Stack Swap)',
        overall: [
          '**Continuous Raid Rot (Dec 16 Nerfed):** *Rootbound Agony* ticks every 2s from pull to kill — Dec 16 cut Nythus **-20% HP / -25% melee** and toned down *Rootbound Agony* & *Emerald Lightning*, but Nature Resistance totems/auras remain mandatory.',
          '**2-Stack Tank Swap on Breath of Decay:** Frontal Nature cone increasing Nature damage taken by **+60% per stack**—swap cleanly on **2 stacks** while facing Nythus toward one wall.',
          '**FREE Crushing Brambles Roots Fast (Dec 17–18 Tuning):** Traps ~6 players in roots with a **20-second lethal crush cast**—hard-swap DPS immediately (note: Dec 17–18 hotfixes recalibrated *Crushing Brambles* stun immunity & HP, so prioritize direct burst DPS over relying solely on stuns).',
          '**Ride Unstable Dream → NUKE Dreamless Waking:** At 100% mana, Nythus knocks everyone back and grants **+1000% Mana Regen & +15% Haste for 30s** (+15% dmg taken), then enters **Dreamless Waking (stunned, +100% damage taken for 10s)**—save ALL major offensive CDs for that 10s burn!'
        ],
        roles: {
          tank: [
            'Face Nythus strictly toward one side of the arena away from the melee/healer stack.',
            '**Taunt-swap cleanly at 2 stacks of Breath of Decay** (+60% Nature damage taken per stack).',
            'Re-anchor fast after the *Unstable Dream* knockback so Nythus never breathes across the raid.'
          ],
          healer: [
            'Stack tightly with melee on the opposite flank for efficient AoE healing through *Rootbound Agony* (2s ticks).',
            'Take full advantage of **Unstable Dream\'s +1000% Mana Regen** for 30s—ramp max-rank heals to cover the +15% damage taken window!'
          ],
          melee: [
            'Stack cleanly on the designated flank behind/beside Nythus; hard-swap immediately to nearby **Crushing Brambles**.',
            'Hold Trinkets, Recklessness, Adrenaline Rush, and potions for the **10-second Dreamless Waking (+100% dmg taken)** window!'
          ],
          ranged: [
            '**Spread wide** to prevent *Emerald Lightning* from chaining across ranged.',
            'Hard-swap and CC/nuke **Crushing Brambles** before the 20s crush finishes, then unleash all burst during **Dreamless Waking**.'
          ]
        },
        wipes: [
          { symptom: 'Trapped players die inside roots', fix: 'DPS didn\'t hard-swap to Crushing Brambles fast enough—call roots immediately and CC/burst them within 20s.' },
          { symptom: 'Ranged die in cascades during Aura ticks', fix: 'Ranged stacked too tightly and chained Emerald Lightning—enforce wide ranged spacing.' },
          { symptom: 'Tank dies to a single Breath', fix: 'Missed the 2-stack Breath of Decay swap (+60% Nature dmg taken per stack).' }
        ]
      },
      {
        id: 'sec-13-the-wild-king',
        order: 13,
        name: 'The Wild King (Valdrus Blackthorne)',
        subtitle: 'Pinnacle of the Dream · Final Boss · Tier 1 Chest, Shapeshifts & Taldramir Finale',
        theme: 'abyss',
        icon: '👑',
        difficulty: '5 / 5',
        comp: '2 Tanks · 5 Healers · 13 DPS',
        killTime: '7 – 9 mins',
        shard: 'Drops Tier 1 Chest Tokens + Completes Taldramir + Big Bauble Bag (22-Slot Quest!)',
        damageProfile: 'Dreamfall Raid DoT (-60% Dec 16) · Dire Laceration (-50% Healing) · Wild Spirits (60%) · Assimilation Pools (45%)',
        overall: [
          '**Endurance Finale (Nerfed Dec 16 — Clarified Dec 17):** Health cut **-40%**, melee damage **-30%**, and *Dreamfall* damage **-60%**! Bring **Nature Resistance** aura/totems, Greater Nature Protection Potions, and mana runes — plus grab *"The Wild King Must Die"* from Jereman for the **22-slot Big Bauble Bag** (retroactive via Rix Xizzix in Booty Bay!).',
          '**Swap EVERY Dire Laceration:** Heavy tank bleed cutting healing received by **-50%** + 10-yard splash—off-tank taunts on every application; tanks stay 10+ yards from melee.',
          '**Shapeshift Phases:** **Spider Form** = stack & AoE-cleave ~5 *Silken Tomb* webs; **Thunder Lizard Form** = brace for physical charges; **Raven Form** = Fear Ward / Tremor Totem against fears.',
          '**60% Wild Spirits & 45% Assimilation Pools:** From 60%, **nuke fixating Wild Spirits before they touch their target** (instant raid-wipe explosion!). At 45% Wild Form, **NEVER stand in green Assimilation pools**—standing in them **heals The Wild King**!'
        ],
        roles: {
          tank: [
            '**Taunt-swap on EVERY Dire Laceration** (-50% healing + 10-yd splash); keep active tank clear of melee.',
            'Position Valdrus cleanly out of green **Assimilation** pools below 45% so melee can hit him without healing the boss.',
            'Use Fear Ward / Berserker Rage / Tremor Totem on **Raven Form** fears.'
          ],
          healer: [
            'Pre-top the raid during the 3-second **Dreamfall** cast (persistent 2s raid DoT, heavily nerfed **-60% on Dec 16**).',
            'Pace mana carefully—use Dark Runes & Mana Potions early so you survive the 45% → 0% Wild Form endurance burn.',
            'Immediately step out of green *Assimilation* pools and drop Tremor/Fear Wards for Raven Form.'
          ],
          melee: [
            'In **Spider Form**, collapse tightly and AoE-cleave *Silken Tomb* webs instantly.',
            'Below 60%, help intercept/slow any **Wild Spirit** crossing center; below 45%, **step completely out of green Assimilation pools** before swinging!'
          ],
          ranged: [
            'Below 60%, **Wild Spirits are #1 priority above boss DPS**—if even one reaches its fixate target, it explodes and wipes the raid!',
            'Stack fast for Spider *Silken Tombs*, stay clear of *Assimilation* healing pools below 45%, and save execute cooldowns for the final burn.'
          ]
        },
        wipes: [
          { symptom: 'Sudden raid-wide explosion below 60%', fix: 'A Wild Spirit reached its fixated target—assign dedicated ranged nukers + slows on every Spirit spawn.' },
          { symptom: 'Boss HP keeps climbing in Wild Form (<45%)', fix: 'Players stood inside green Assimilation pools, healing The Wild King—move out immediately!' },
          { symptom: 'Active tank dies during Dreamfall', fix: 'Swap immediately on every Dire Laceration (-50% healing bleed) and keep tanks clear of splash.' }
        ]
      }
    ],
    macroGroups: [
      {
        boss: 'Bandalar & Ancient of Decay (Early Wings)',
        icon: '🌿',
        theme: 'nature',
        macros: [
          {
            id: 'hyjal-rl-bandalar',
            label: 'Bandalar — Pre-Pull /rw',
            code: '/rw BANDALAR: Face away for Wild Slash! Heaven\'s Wrath = RUN 10+ YDS OUT immediately! OT grabs all 7 Treants onto boss flank -> CLEAVE down! Dispel Entangling Roots fast!'
          },
          {
            id: 'hyjal-rl-decay',
            label: 'Ancient of Decay — Pre-Pull /rw',
            code: '/rw ANCIENT OF DECAY: Swap tanks every 1-2 Rotting Breath! DO NOT dispel Mycosis in raid — infected RUN TO OUTER WALL FIRST, then dispel! Move together out of Putrefaction!'
          },
          {
            id: 'hyjal-rl-decay-mycosis',
            label: 'Ancient of Decay — Live Mycosis Callout',
            code: '/rw MYCOSIS OUT! RUN TO OUTER WALL BEFORE HEALERS DISPEL — NO FUNGUS IN CENTER!'
          }
        ]
      },
      {
        boss: 'Old Gloomlurker, Gharalis & Kathris (The Undergrove)',
        icon: '👻',
        theme: 'arcane',
        macros: [
          {
            id: 'hyjal-rl-gloomlurker',
            label: 'Old Gloomlurker — Pre-Pull /rw',
            code: '/rw GLOOMLURKER: Pull Mist-Forgotten Horrors FAR from boss (Renewing Fog heals 10%/s) & NUKE in 20s! OT taunt INSTANTLY on Mournful Blow threat wipe!'
          },
          {
            id: 'hyjal-rl-kathris',
            label: 'Kathris (T1 Shoulders) — Pre-Pull /rw',
            code: '/rw KATHRIS: Swap EVERY Shrouding Bolt! KICK EVERY 1.5s Shriek! DECURSE Tortured Mind INSTANTLY (or perm MC)! 30/20/10% Soul Tether RUN OUT -> AoE STUN & NUKE GHOSTS!'
          },
          {
            id: 'hyjal-rl-kathris-ghosts',
            label: 'Kathris — Live 30%/20%/10% Intermission',
            code: '/rw INTERMISSION! SOUL TETHER OUT -> CHAIN AOE STUNS / HOLY WRATH / SNARES -> KILL ALL GHOSTS BEFORE BOSS!'
          }
        ]
      },
      {
        boss: 'Anara, Stillwind & Council of Thorns (Summit Wings)',
        icon: '🌙',
        theme: 'frost',
        macros: [
          {
            id: 'hyjal-rl-anara',
            label: 'Anara Chillwind — Pre-Pull /rw',
            code: '/rw ANARA: SINGULARITY IS ON A 2:25 CLOCK (not HP%)! Spread for Lunar Mark & dodge +0.5s Starfall locks! Frost/Arcane Res works (Dec 11 hotfix) — save CDs for 2:25!'
          },
          {
            id: 'hyjal-rl-stillwind',
            label: 'Tracker Stillwind (T1 Boots) — Pre-Pull /rw',
            code: '/rw STILLWIND: OPEN CLIFF = INSTANT DEATH! Fight near center! Swap Pierce Armor, dodge 3s Traps & Multi-Shot cone! HOWLING WIND = STOP CASTING & RUN STRAIGHT INTO WIND!'
          },
          {
            id: 'hyjal-rl-council',
            label: 'Council of Thorns — Pre-Pull /rw',
            code: '/rw COUNCIL OF THORNS: Keep all 4 Druids 20+ YDS APART! Dedicated tanks + kicks on Hurricane! BARKSKIN UP = HARD-SWAP TO BACKUP TARGET IMMEDIATELY!'
          }
        ]
      },
      {
        boss: 'Nythus & The Wild King (Pinnacle Finale)',
        icon: '👑',
        theme: 'abyss',
        macros: [
          {
            id: 'hyjal-rl-nythus',
            label: 'Nythus (Legendary Start) — Pre-Pull /rw',
            code: '/rw NYTHUS: Swap on 2x Breath of Decay! Ranged SPREAD for Lightning! HARD-SWAP Crushing Brambles (<20s)! Unstable Dream = +1000% Mana -> SAVE ALL DPS CDS FOR 10s DREAMLESS WAKING (+100% DMG)!'
          },
          {
            id: 'hyjal-rl-wildking',
            label: 'The Wild King (T1 Chest) — Pre-Pull /rw',
            code: '/rw WILD KING: Swap EVERY Dire Laceration (-50% heal)! Spider = STACK & CLEAVE Tombs! Raven = Fear Ward/Tremor! 60% NUKE WILD SPIRITS FIRST! 45% STAY OUT OF GREEN POOLS (HEALS BOSS)!'
          },
          {
            id: 'hyjal-rl-wildking-spirits',
            label: 'The Wild King — Live 60% Spirits / 45% Pools',
            code: '/rw WILD SPIRITS OUT -> HARD-SWAP & KILL BEFORE TARGET! BELOW 45% GET OUT OF GREEN ASSIMILATION POOLS IMMEDIATELY!'
          }
        ]
      }
    ],
    dpsMacroGroups: [
      {
        boss: 'Priority Swaps: Horrors, Ghosts, Brambles & Wild Spirits',
        icon: '🎯',
        theme: 'nature',
        macros: [
          {
            id: 'hyjal-dps-horror-swap',
            label: 'Old Gloomlurker — Instant Mist-Forgotten Horror Swap',
            note: 'Instantly acquires Mist-Forgotten Horrors hidden in fog so Writhing Agony stops ticking.',
            code: '/targetexact Mist-Forgotten Horror\n/startattack'
          },
          {
            id: 'hyjal-dps-brambles-swap',
            label: 'Nythus — Crushing Brambles Hard-Swap',
            note: 'Breaks trapped teammates out well before the 20-second crush finishes.',
            code: '/targetexact Crushing Brambles\n/startattack'
          },
          {
            id: 'hyjal-dps-spirit-swap',
            label: 'The Wild King — Wild Spirit Hard-Swap (<60%)',
            note: 'Stops fixating Wild Spirits from reaching their target and exploding the raid.',
            code: '/targetexact Wild Spirit\n/startattack'
          },
          {
            id: 'hyjal-dps-shriek-kick',
            label: 'Kathris — Stopcast Focus Interrupt (Shriek 1.5s)',
            note: 'Set Kathris as /focus so you can kick Shriek instantly even while cleaving or repositioning. Swap Kick for Pummel / Earth Shock / Counterspell.',
            code: '#showtooltip Kick\n/stopcasting\n/cast [@focus,harm,nodead][harm,nodead] Kick'
          }
        ]
      }
    ],
    tankMacroGroups: [
      {
        boss: 'Hyjal Threat-Wipe & Bleed/Breath Tank Swaps',
        icon: '🛡️',
        theme: 'abyss',
        macros: [
          {
            id: 'hyjal-tank-swap',
            label: 'Universal Hyjal Taunt-Swap + Callout',
            note: 'Works for Ancient of Decay (Rotting Breath), Old Gloomlurker (Mournful Blow), Kathris (Shrouding Bolt), Stillwind (Pierce Armor), Nythus (Breath of Decay), and Wild King (Dire Laceration). Swap Taunt for Growl / Righteous Defense.',
            code: '#showtooltip Taunt\n/cast [@mouseover,harm,nodead][harm,nodead] Taunt\n/ra TAUNTED %t — SWAP COMPLETE!'
          },
          {
            id: 'hyjal-tank-horror-pull',
            label: 'Old Gloomlurker — Grab Horror Out of Renewing Fog',
            note: 'Snaps Mist-Forgotten Horror immediately so you can drag it away from the boss\'s 10%/sec healing fog.',
            code: '/targetexact Mist-Forgotten Horror\n/cast Taunt\n/startattack'
          }
        ]
      }
    ],
    healerMacroGroups: [
      {
        boss: 'Hyjal Dispels, Decurses & Active-Tank Auto-Heal',
        icon: '💚',
        theme: 'venom',
        macros: [
          {
            id: 'hyjal-healer-decurse',
            label: 'Kathris — Mouseover Tortured Mind Decurse',
            note: 'Zero-delay decurse to prevent permanent Mind Control. Druids keep Remove Curse; Mages swap to Remove Lesser Curse.',
            code: '#showtooltip Remove Curse\n/cast [@mouseover,help,nodead][help,nodead][@player] Remove Curse'
          },
          {
            id: 'hyjal-healer-disease',
            label: 'Ancient of Decay — Mouseover Mycosis Cleanse (Wall Only!)',
            note: 'Only fire after the afflicted player reaches the outer perimeter wall. Swap Cure Disease for Cleanse / Abolish Disease.',
            code: '#showtooltip Cure Disease\n/cast [@mouseover,help,nodead][help,nodead][@player] Cure Disease'
          },
          {
            id: 'hyjal-healer-targettarget',
            label: 'Auto Active-Tank Heal Across Swaps',
            note: 'Keep the boss targeted to monitor Breath of Decay / Dire Laceration / Shrouding Bolt swaps while automatically healing whoever holds aggro.',
            code: '#showtooltip Greater Heal\n/cast [@targettarget,help,nodead][help,nodead][@player] Greater Heal'
          }
        ]
      }
    ]
  };

  const contentMarkdown = [
    '### Raid-Wide Overview & Prep',
    'Hyjal Summit is WoW Forever\'s 20-player Tier 1 raid beside Nordrassil in Mount Hyjal (all 13 bosses live with no attunement; defeat Bandalar first to unlock all wings). Drops Tier 1 Shoulders (Kathris), Boots (Tracker Stillwind), Chest (The Wild King), and the Healer Legendary Staff Taldramir (Nythus → Wild King). World buffs are disabled inside raids; bring 1-hr elixirs, Hyjal flasks, Nature Resistance, and Frost/Arcane Resistance for Anara.',
    '### 1. Bandalar',
    'Gateway Boss (Required 1st). Face away for Wild Slash frontal cone. Scatter 10+ yards for Heaven\'s Wrath lightning blasts. Off-tank drags 7 Force of Nature Treants onto boss flank to cleave. Dispel Entangling Roots and watch Thorns Aura.',
    '### 2. Ancient of Decay',
    'Verdant Labyrinth. Hard tank-swap every 1–2 Rotting Breath (-25% healing). NEVER dispel Mycosis inside the raid—infected players sprint to the outer wall first so permanent fungus patches stay on the perimeter. Move together around Putrefaction blooms.',
    '### 3. Time-Lost Battalion',
    'Southern Peaks. Three sequential commanders (Vaelorian, Basaltus, Astraea) plus historical add waves. Spread and dispel Fel Kindling; edge-kite Vaelorian during Chaos Brand Fel Fire; respect Basaltus cleaves and Astraea breaths.',
    '### 4. Sylvestris Dusksong',
    'Southern Peaks. Sylvestris and Stormwraith share a single health pool—2 tanks, multi-DoT/cleave both. Spread to break Ricochet arrow bounces, dodge Rain of Arrows, and roll raid healing CDs during Stormwraith air storms.',
    '### 5. Old Gloomlurker',
    'The Undergrove. Pull spawned Mist-Forgotten Horrors far away from the boss (Renewing Fog heals them 10%/sec) and burn within 20s to stop Writhing Agony. Instant tank-swap on Mournful Blow threat wipe.',
    '### 6. Gharalis the Abyssal',
    'The Undergrove. Collect 4 underwater Pearls of Elune (Aquatic Form / Water Breathing) to summon. Rotate smoothly along platform rim for Rotting Spit acid pools, swap on Vicious Bite bleeds, and rotate healer CDs for Boiling Scream raid bleeds.',
    '### 7. Kathris the Haunted',
    'The Undergrove End-Boss (Tier 1 Shoulders). Starts at 40% HP. Taunt-swap every Shrouding Bolt, kick every 1.5s Shriek silence, instantly decurse Tortured Mind (prevents permanent MC), and at 30%/20%/10% run Soul Tether out then chain AoE stuns/Holy Wrath to kill ghosts.',
    '### 8. Anara Chillwind',
    'Frozen Summit. Singularity triggers on a strict ~2:25 timer (not HP%). Spread for Lunar Mark and sidestep +0.5s locked Starfall zones. Post-Dec 11 Round 2 hotfix cut Singularity/Starfall/Venting by -35% and made them resistable.',
    '### 9. Elder Minderel',
    'Frozen Summit. Two-tank split on Elder Minderel and companion Ala\'ro (both nerfed -10% HP & Moonfire Dec 10). Cleanse Moonfire DoTs promptly and maintain clean spacing.',
    '### 10. Tracker Stillwind',
    'Outer Summit (Tier 1 Boots + Tome of Tranquilizing Shot). Wall-less cliff plateau—falling is instant death! Tank near center, swap Pierce Armor, dodge 3s Freezing Traps and Multi-Shot, and run straight INTO Howling Wind.',
    '### 11. Council of Thorns',
    'Inner Summit. Four simultaneous Druid bosses—keep non-focus bosses 20+ yards apart with 3–4 tanks, interrupt Hurricane/heals, and hard-swap off any target casting Barkskin immediately.',
    '### 12. Nythus the Dreambound',
    'Inner Summit (Twisted Bough of the World Tree — Legendary Stage 1). Continuous Rootbound Agony 2s Nature aura; 2-stack Breath of Decay tank swaps; spread ranged for Emerald Lightning; hard-swap Crushing Brambles (<20s); use Unstable Dream (+1000% mana regen) and save all burst CDs for 10s Dreamless Waking (+100% dmg taken).',
    '### 13. The Wild King (Valdrus Blackthorne)',
    'Pinnacle of the Dream Final Boss (Tier 1 Chest + Taldramir Awakening). Swap every Dire Laceration (-50% heal), pre-top Dreamfall DoT, stack & cleave Spider Silken Tombs, counter Raven fears, hard-swap 60% Wild Spirits before they explode, and NEVER stand in 45% Assimilation green pools (heals boss).',
    '### Raid Leader Callout Macros',
    'Copy-and-paste /rw Raid Warning callouts (<=255 chars) for Bandalar, Ancient of Decay, Old Gloomlurker, Kathris, Anara Chillwind, Tracker Stillwind, Council of Thorns, Nythus, and The Wild King.',
    '### DPS Utility & Target-Swap Macros',
    'Instant target-swap macros for Mist-Forgotten Horrors, Crushing Brambles, Wild Spirits, and @focus Shriek interrupts.',
    '### Tank Utility & Taunt-Swap Macros',
    'Universal Hyjal taunt-swap callout macro and Old Gloomlurker Horror grab macro.',
    '### Healer Utility & Cleanse Macros',
    'Mouseover Tortured Mind decurse, wall-only Mycosis disease cleanse, and @targettarget active-tank auto-heal.'
  ].join('\n\n');

  const GUIDE_ENTRY = {
    id: 'guide-hyjal-summit-boss-guide',
    pinned: 1,
    pinLabel: '20-Man Raid',
    raid: true,
    structuredRaidKey: 'hyjal-summit',
    title: 'Hyjal Summit (20-Man) Boss Guide: All 13 Encounters, Roles & Raid Lead Macros',
    category: 'Dungeons & Raids',
    source: 'Blizzard Dec 10–17 Hotfixes · Method.gg · Warcraft Tavern · Conquest Capped (Dec 25, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_misc_branch_01.jpg',
    summary: 'Complete color-coded 20-player walkthrough for all 13 live Hyjal Summit bosses (post-Dec 16 nerfs & Big Bauble Bag 22-slot quest reward): Tank/Healer/Melee/Ranged duties, wipe diagnostics, Tier 1 token & Taldramir milestones, and ready-to-paste /rw macros.',
    content: contentMarkdown
  };

  window.WOW_HYJAL_SUMMIT_GUIDE_DATA = DATA;
  window.WOW_HYJAL_SUMMIT_GUIDE_ENTRY = GUIDE_ENTRY;

  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = [
      GUIDE_ENTRY,
      ...(window.WOW_TOOLS_DATA.guides || []).filter(g => g.id !== GUIDE_ENTRY.id)
    ];
  }
})();
