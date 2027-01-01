/**
 * World of Warcraft: Forever — The Barrow Deeps (10-Player) Raid Boss Guide Data
 * Pure data layer for the color-coded 10-man Barrow Deeps guide (all 8 bosses + Secret 9th Boss Umbrinoth)
 * plus copy-ready Raid Leader /rw callout macros (all verified <= 255 characters).
 *
 * Sources (verified Dec 25, 2026 — Patch 1.60.1.71619 post-Dec 14–18 hotfixes):
 *  - Blizzard Official Hotfixes (Dec 10–18): Raid Tuning, Dec 14 Loot Overhaul, Dec 16 Nerfs & Dec 17–18 Fixes
 *  - Method.gg, Wowhead Forever & Community Guides: Vord'anaar Prison (Bosses 6–8) & Secret Boss Umbrinoth
 *  - Timesaver.gg & Warcraft Logs Forever: Damage Shares & Wipe Diagnostics
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const DATA = {
    key: 'barrow-deeps',
    title: 'The Barrow Deeps (10-Player) — Complete 9-Boss & Role Guide (Incl. Secret Boss Umbrinoth)',
    asOf: 'December 27, 2026 · Build 1.60.1.71619 (Post-Dec 16–18 Raid Nerfs · Vord\'anaar & Umbrinoth Unlocked)',
    statusNote: 'All 8 main bosses PLUS the secret 9th boss Umbrinoth are now LIVE and unlocked! First 5 bosses require no attunement; Vord\'anaar Prison (Bosses 6–8) opens with Brooch of the Wardens (The Watchers Honored); resurrect Sonya Darkhallow after defeating her to unlock Umbrinoth (explicitly EXCLUDED from the Dec 16 raid nerfs!).',
    quickFacts: [
      { label: 'Raid Size', value: '10 Players · Level 60', tone: 'gold' },
      { label: 'Total Bosses', value: '8 Standard + 1 Secret (Umbrinoth)', tone: 'emerald' },
      { label: 'Vord\'anaar Key', value: 'Brooch of the Wardens (Honored)', tone: 'sky' },
      { label: 'Weekly Reset', value: 'NA Tue 07:00 PST · EU Wed 04:00 GMT', tone: 'violet' }
    ],
    entrances: [
      { zone: 'Winterspring', coords: '/way 49.8 47.1', note: 'Watchers Quartermaster Nelanna Keeneye (/way 52.8 40.4) · Dec 17: Ghostly Fallen Warden teleports dead spirits to Hyjal entrance!' },
      { zone: 'Mount Hyjal', coords: '/way 70.0 62.0', note: 'Direct mountain entrance inside Hyjal (reachable via Fallen Warden spirit teleport from Winterspring)' },
      { zone: 'Blackmaw Hold', coords: 'Portal behind final boss', note: 'Shortcut directly from a Blackmaw Hold clear' }
    ],
    prepChecklist: [
      {
        title: 'Flexible 10-Man Comp',
        tone: 'sky',
        text: 'Bring **1 Main Tank + 1 Off-Tank with a DPS off-spec + 2 Healers + 6 DPS** (note: many **Umbrinoth** progression teams swap to **1 Tank / 3 Healers / 6 DPS**!). Use **2 Tanks** on Chillhowl, Amethrax, Ravus & Darlissa, and Sonya Darkhallow, and **1 Tank / 7 DPS** on Khalith, Tangleclaw, and Well of Sorrow.'
      },
      {
        title: 'Mandatory Utility',
        tone: 'emerald',
        text: '**Poison Dispels** (Khalith), **Reliable Slows & Hard CC** (kiting Khalith + rooting/stunning *Primal Attraction* on Ravus & Darlissa), **Resurrection Spell** (required on Sonya Darkhallow\'s corpse to unlock **Umbrinoth**!), plus **Decurse + Magic Dispel** for Umbrinoth\'s *Mark of Doom* & *Mark of Chaos*.'
      },
      {
        title: 'No World Buffs · Frost & Fire Res',
        tone: 'amber',
        text: '**World Buffs fall off** on zone-in — bring **1-hr Stat Elixirs**, **Hyjal Flasks**, and **Camping Objects** (Dec 18 QoL: Camp buffs now pause instead of wiping when overlapped!). Bring **Frost Res** for Well of Sorrow and **Fire Res** for Umbrinoth\'s *Rain of Chaos*.'
      },
      {
        title: 'Dec 14–18 Overhauls & Nerfs (LIVE)',
        tone: 'violet',
        text: '**Dec 16 Raid Nerfs LIVE:** Trash **-15% HP / -10% melee**, sweeping boss HP/melee cuts across Bosses 1–5, and **Well of Sorrow enrage timer extended** — while **Umbrinoth was explicitly EXCLUDED** to stay an elite challenge! **Dec 14 Loot Overhaul:** 42 drops buffed to **iLvl 68–70** (Umbrinoth drops **iLvl 72–75**!). **Dec 17–18 Fixes:** Ghostly *Fallen Warden* spirit teleport, *Seat of the Raven* combat-stuck fix, and *Cache of the Wardens* spawns unlocked.'
      }
    ],
    recommendedOrder: [
      { num: 1, name: 'Chillhowl', anchor: 'sec-1-chillhowl', diff: '2/5', comp: '2T · 2H · 6D', theme: 'frost' },
      { num: 2, name: 'Khalith & Arrax', anchor: 'sec-2-khalith-the-dreadspinner-broodweaver-arrax', diff: '2/5', comp: '1T · 2H · 7D', theme: 'venom' },
      { num: 3, name: 'Amethrax', anchor: 'sec-3-amethrax', diff: '3/5', comp: '2T · 2H · 6D', theme: 'arcane' },
      { num: 4, name: 'Elder Tangleclaw', anchor: 'sec-4-elder-tangleclaw', diff: '3/5', comp: '1–2T · 2H · 6–7D', theme: 'nature' },
      { num: 5, name: 'Well of Sorrow', anchor: 'sec-5-well-of-sorrow', diff: '3/5', comp: '1T · 2H · 7D', theme: 'abyss' },
      { num: 6, name: 'Ravus & Darlissa', anchor: 'sec-6-ravus-and-darlissa', diff: '3/5', comp: '2T · 2H · 6D', theme: 'venom' },
      { num: 7, name: 'Del\'lynar Songwood', anchor: 'sec-7-del-lynar-songwood', diff: '4/5', comp: '1–2T · 2H · 6–7D', theme: 'arcane' },
      { num: 8, name: 'Sonya Darkhallow', anchor: 'sec-8-sonya-darkhallow', diff: '4/5', comp: '2T · 2H · 6D', theme: 'abyss' },
      { num: 9, name: 'Umbrinoth (Secret)', anchor: 'sec-9-umbrinoth-secret-boss', diff: '5/5', comp: '1T · 3H · 6D', theme: 'frost' }
    ],
    bosses: [
      {
        id: 'sec-1-chillhowl',
        order: 1,
        name: 'Chillhowl',
        subtitle: 'Frost Yeti · Space Management & Soft Enrage',
        theme: 'frost',
        icon: '❄️',
        difficulty: '2 / 5',
        comp: '2 Tanks · 2 Healers · 6 DPS',
        killTime: '3 – 5 mins',
        shard: 'Corrupted Chillhowl Shard',
        damageProfile: 'Stalagmite Upheaval 36% · Blizzard 31% · Melee 16% · Rime Slam 12% · Snowlder Toss 5%',
        overall: [
          '**Spread 5+ Yards Always:** Keep ≥5 yards from every teammate—and **re-spread after every storm**—so *Stalagmite Upheaval* (2 underground spikes, #1 killer) and *Snowlder Toss* (5-yd knockback blast) never splash neighbors.',
          '**Tank Along the Outer Wall:** Keep Chillhowl on the room perimeter so *Furious Smash* leaves frozen *Snowdrift* DoT puddles on the edge, keeping the center open for ranged spacing and escape lanes.',
          '**Escape the Combo (`Blizzard` + `Frigid Squall` → `Furious Smash`):** During the 10s inward pull, run outward immediately—everyone must be **20+ yards away** when the channel ends to dodge the lethal *Furious Smash* blast.',
          '**Snowlder Toss:** Wait for the cast to finish, then move **5+ yards** off your spot before impact without clipping allies.'
        ],
        roles: {
          tank: [
            'Start against the outer wall and rotate Chillhowl clockwise onto clean perimeter floor after every *Furious Smash* puddle.',
            '*Rime Slam* permanently stacks **Bitter Cold** (+2% Rime Slam dmg taken per stack). Keep stacks roughly even, rotate defensives at high stacks, and taunt-swap whenever mitigation runs thin.',
            'Run out the instant *Frigid Squall* begins so you clear 20+ yards before *Furious Smash*, then immediately anchor on fresh wall space.'
          ],
          healer: [
            'Keep everyone topped continuously—low-HP players get sniped by *Stalagmite Upheaval* spikes.',
            'Pre-heal and spot-heal the active tank immediately after every *Rime Slam*.',
            'During *Blizzard* + *Frigid Squall*, heal on the move while staying 20+ yds out; use AoE heals and stay in range as the tank moves to fresh wall space.'
          ],
          melee: [
            '**Fan out 5+ yards around the hitbox**—never stack in a tight pile behind Chillhowl or spikes/snowballs will chunk the entire melee pack.',
            'Leave melee the **instant *Frigid Squall* starts**—never greed one extra swing for a *Furious Smash* death.',
            'Stay off *Snowdrift* ice patches and immediately re-spread 5+ yds after each relocation.'
          ],
          ranged: [
            'Hold the open middle with 5+ yds spacing in all directions and an unobstructed retreat lane away from the boss.',
            'Watch the ground for *Stalagmite Upheaval* trails (pop a defensive/healthstone if low) and side-step 5+ yds right after *Snowlder Toss* finishes casting.',
            'Keep DPSing while fighting *Frigid Squall* to stay 20+ yds out. If healers struggle during *Blizzard*, step past ~35 yds briefly to drop ticks.'
          ]
        },
        wipes: [
          { symptom: 'Multiple players die to one Stalagmite Upheaval', fix: 'Raid clumped after moving—explicitly re-spread 5+ yds after every Furious Smash.' },
          { symptom: 'Deaths right as Frigid Squall ends', fix: 'Call the outward run at the START of Frigid Squall, not when Smash begins.' },
          { symptom: 'Tank dies to a late Rime Slam', fix: 'Taunt-swap earlier around Bitter Cold stacks and pair high stacks with defensives + direct heals.' }
        ]
      },
      {
        id: 'sec-2-khalith-the-dreadspinner-broodweaver-arrax',
        order: 2,
        name: 'Khalith the Dreadspinner & Broodweaver Arrax',
        subtitle: 'Dual Spider Boss · Slow, Kite, Cleave & Cleanse',
        theme: 'venom',
        icon: '🕷️',
        difficulty: '2 / 5',
        comp: '1 Tank · 2 Healers · 7 DPS',
        killTime: '3 – 5 mins',
        shard: 'Corrupted Dreadspinner Shard',
        damageProfile: 'Ruinous Blight 60% · Melee 31% · Dreadful Pierce 8%',
        overall: [
          '**Kill Together (or Arrax First):** When either dies, the survivor enrages massively—if Khalith dies first, Arrax gains *Berserk* (+150% attack speed, +500 attack dmg); if Arrax dies first, Khalith gains *Enrage* (+500% attack speed, +50 dmg). **Cleave both and balance HP** (Arrax has more HP) so they die together.',
          '**Assign Primary + Backup Slows:** Khalith cannot be tanked—she **Fixates** random players for 20s—but **she can be slowed**. Assign a primary slower (Hamstring / Crippling Poison / Frostbolt) and a backup if the primary gets fixated.',
          '**Kite Wide Loops & Respect the 1s Recast:** Fixated runner kites Khalith in circles around Arrax across clear floor (avoiding slowing *Binding Webs*). **Back away right before the 20s Fixate ends**—recast is only ~1 second and insta-cocoons anyone beside her.',
          '**Instant Swaps & Poison Cleanses:** If Khalith catches someone in *Coiled Gallows* (cocoon), **hard-swap immediately** to break them out. Dispel Arrax\'s *Ruinous Blight* poison DoT relentlessly (60% of raid damage).'
        ],
        roles: {
          tank: [
            'Hold **Broodweaver Arrax** solidly in a central spot with clear 360° kiting lanes around you—do **not** waste taunts on Khalith.',
            'Call out and stack defensives/consumables for **Dreadful Pierce** (massive spike that is deadly if followed immediately by *Ruinous Blight*).',
            'Help cleanse *Ruinous Blight* if you are a Paladin or Druid tank when safe.'
          ],
          healer: [
            'Top the raid for *Ruinous Blight*\'s initial hit, then **cleanse the Poison DoT immediately** (squishiest & lowest-HP players first).',
            'Keep fast direct heals and external defensives ready for the Arrax tank right after **Dreadful Pierce**.',
            'If Fixated, call it out and prioritize smooth kiting over hard-casting while your co-healer covers the tank.'
          ],
          melee: [
            'Maintain 100% uptime on your assigned slow (*Hamstring*, *Crippling Poison*) on Khalith and cleave both bosses as she loops past Arrax.',
            '**Watch the 20s Fixate timer:** back off slightly right before it ends so you aren\'t insta-cocooned by the 1s recast.',
            'If Fixated, drop DPS immediately and kite smoothly around Arrax—never cut across the tank or into *Binding Webs*. Swap instantly to nearby *Coiled Gallows* webs.'
          ],
          ranged: [
            'Leave wide, unobstructed kiting lanes around Arrax and steer clear of ground *Binding Webs*.',
            'Multi-DoT both spiders and steer single-target damage onto Arrax (higher HP) so both die simultaneously.',
            'Apply backup slows (*Frostbolt*, *Concussive Shot*, *Earthbind*) whenever the melee slower is fixated, hard-swap to *Coiled Gallows* cocoons, and help dispel poisons if hybrid.'
          ]
        },
        wipes: [
          { symptom: 'Fixated runner gets caught and cocooned', fix: 'Slow dropped off (use a backup slower) or runner stepped into ground Binding Webs / stayed near Khalith during 1s recast.' },
          { symptom: 'Raid bleeds out after surviving Ruinous Blight', fix: 'Poison DoT wasn\'t cleansed fast enough—have hybrid Paladins/Druids/Shamans dispel right after every cast.' },
          { symptom: 'Tank explodes in the final 15%', fix: 'Khalith died too early and triggered Arrax\'s Berserk—hold Khalith damage and focus Arrax.' }
        ]
      },
      {
        id: 'sec-3-amethrax',
        order: 3,
        name: 'Amethrax',
        subtitle: 'Amethyst Giant · Tank Swap Execution & Clockwise Rotation',
        theme: 'arcane',
        icon: '💎',
        difficulty: '3 / 5',
        comp: '2 Tanks · 2 Healers · 6 DPS',
        killTime: '3 – 5 mins',
        shard: 'Corrupted Amethrax Shard',
        damageProfile: 'Geode Pulse 53% · Melee 28% · Crystal Breaker 13% · Unstable Amethyst 5%',
        cycle: [
          '2× Geode Pulse (Arcane AoE + 5s DoT)',
          'Amethyst Attunement (Crystal → Rotate CW)',
          '3× Crystal Breaker (Frontal Knockback + Swap)',
          'Amethyst Expulsion (Crystal → Rotate CW)'
        ],
        overall: [
          '**Dec 16–18 Nerfs Live:** HP and melee damage cut **-20%**, *Jagged Wounds* shortened to **15s** (was 20s), *Unstable Amethyst* **-25%**, *Crystal Breaker* **-20%**, and *Geode Pulse* **-25%**.',
          '**Strict Repeatable Cycle:** `2× Geode Pulse` → `Amethyst Attunement` → `3× Crystal Breaker` → `Amethyst Expulsion` → Repeat.',
          '**Tank Against the Wall, Raid Behind:** Active tank puts their **back to the outer wall** facing Amethrax away from the raid; everyone else stays strictly **behind or flanking** him.',
          '**Rotate Clockwise on Every Crystal:** Both *Amethyst Attunement* and *Amethyst Expulsion* spawn a ticking **Unstable Amethyst** crystal. Move boss and raid **clockwise** out of its damage radius immediately—killing him before the perimeter fills is the soft enrage.',
          '**Never Enter the Frontal Cone:** *Crystal Breaker* deals huge frontal cone damage, heavy knockback, and wipes threat—only the soaking tank may ever stand in front.'
        ],
        roles: {
          tank: [
            '**Back to the Wall:** Stay pinned against the outer wall so *Crystal Breaker* knockback never punts you across the room or spins the boss.',
            '**3× Crystal Breaker Swap:** Each hit wipes threat and applies **Jagged Wounds** (+50% Breaker dmg for **15s**, shortened from 20s Dec 16). Keep the off-tank slightly to the side (out of the cone!). **Hit 1:** Tank A soaks → Tank B instant-taunts. **Hit 2:** Tank B soaks → Tank A instant-taunts. **Hit 3:** Tank A soaks with *Jagged Wounds*—**pop major defensives/externals!**',
            'Immediately drag Amethrax clockwise along the wall away from every *Unstable Amethyst* spawn.'
          ],
          healer: [
            '**Geode Pulse (53% of Raid Damage):** Cast twice per cycle with a recovery window between casts. Each hit leaves a **5-second Arcane DoT**—top everyone before each cast, heal through the ticks, and **split cooldowns across both pulses**.',
            'Pivot to heavy tank spot-healing and externals during all 3 *Crystal Breaker* casts—especially Cast #3 on Tank A with *Jagged Wounds*.',
            'Rotate clockwise behind the boss with the raid; never cut through his frontal cone.'
          ],
          melee: [
            'Stay strictly behind or flanking Amethrax at all times and pump single-target DPS to beat the room-fill soft enrage.',
            'When a tank gets knocked back or swaps during *Crystal Breaker*, **wait half a beat for boss facing to settle** before repositioning.',
            'Follow the clockwise move out of *Unstable Amethyst* aura immediately.'
          ],
          ranged: [
            'Stay behind/flanking the boss and move clockwise with the raid whenever *Unstable Amethyst* spawns—never stand inside ticking crystal aura to finish a cast.',
            'Keep Amethrax\'s front completely clear and burn hard so you never run out of clean perimeter space.'
          ]
        },
        wipes: [
          { symptom: 'Tank dies during the 3× Crystal Breaker combo', fix: 'Off-tank stood inside Hit #1\'s cone, taunted late after threat wipe, or Tank A lacked defensives/externals on Cast #3.' },
          { symptom: 'Raid survives Geode Pulse burst then dies', fix: 'Keep healing through the 5-second Arcane DoT after impact and save throughput for Pulse #2.' },
          { symptom: 'Boss turns and cleaves melee', fix: 'Active tank wasn\'t backed squarely against the wall, or off-tank delayed taunt after threat reset.' }
        ]
      },
      {
        id: 'sec-4-elder-tangleclaw',
        order: 4,
        name: 'Elder Tangleclaw',
        subtitle: 'Furbolg Shaman · Strict Totem Kill Priority & 30% Surge',
        theme: 'nature',
        icon: '🌩️',
        difficulty: '3 / 5',
        comp: '1–2 Tanks · 2 Healers · 6–7 DPS',
        killTime: '4 – 6 mins',
        shard: 'Corrupted Tangleclaw Shard',
        damageProfile: 'Boss Melee 57% · Chain Lightning 23% · Flame Nova 12% · Crushing Waters 7%',
        priority: [
          '1. Crushing Waters (Healer / Melee)',
          '2. Fire Totem',
          '3. Wind Totem',
          '4. Crushing Waters (Ranged)',
          '5. Water Totem',
          '6. Earth Totem',
          '7. Boss'
        ],
        overall: [
          '**Spread 5+ Yards (Including Melee vs Ranged):** Stay ≥5 yards apart everywhere to stop *Chain Lightning* (up to 5 bounces, 23% of raid damage) from chaining across the group.',
          '**Single-Target Only on Totems!** AoE spells **do not hit** totems. He summons 2 random totems per cast—assign one shot-caller and hard-swap immediately using single-target abilities following the strict priority above.',
          '**Why the Order Matters:** Trapped Healer (`Crushing Waters`) is #1 emergency → **Fire Totem** stacks *Kindling Flame* (+20% *Flame Nova* dmg/stack) → **Wind Totem** stacks *Furious Assault* (+10% boss attack speed/swing; melee is 57% of raid dmg!) → **Water Totem** spawns bubbles → **Earth Totem** spawns *Raging Rumblers* that **die automatically when Earth Totem dies**.',
          '**30% Phase — `Totemic Resurgence`:** Instantly drops **all 4 totems at once** (healing any active totem to 100%). **Save offensive & defensive cooldowns for 30%**, finish existing totems before pushing if possible, then execute the exact priority order.'
        ],
        roles: {
          tank: [
            'Hold Elder Tangleclaw steady and pick up threat on *Raging Rumblers* from Earth Totems so they don\'t slap healers (don\'t waste DPS killing Rumblers—killing Earth Totem despawns them).',
            'Watch **Wind Totem** uptime: pop defensives as *Furious Assault* stacks rise, and **hold your biggest defensive CDs for 30% `Totemic Resurgence`**.',
            'Single-target assist on melee *Crushing Waters* bubbles or nearby Fire/Wind totems when safe.'
          ],
          healer: [
            'Stay spread 5+ yds for *Chain Lightning*. If trapped in *Crushing Waters*, **call your name out instantly**—the free healer pops cooldowns until you\'re out.',
            '**Fire Totem up:** Keep the entire raid topped through stacking *Flame Nova* pulses. **Wind Totem up:** Focus heavy direct heals/externals on the tank.',
            'Hold major healing cooldowns specifically for **30% `Totemic Resurgence`** (all 4 totems active at once).'
          ],
          melee: [
            'Spread 5+ yds around the boss/totems without bridging melee and ranged for *Chain Lightning*.',
            'Hard-swap with **single-target attacks** (never AoE!) following: **Melee/Healer Bubble → Fire → Wind → nearby Ranged Bubble → Water → Earth → Boss**.',
            'Save burst cooldowns for **30% `Totemic Resurgence`** to erase Fire & Wind totems instantly.'
          ],
          ranged: [
            'Spread 5+ yds apart while staying in range of the whole room so you can immediately pop distant *Crushing Waters* bubbles (especially on healers) without clumping.',
            'Hard-swap using **single-target spells** following: **Healer/Melee Bubble → Fire → Wind → Ranged Bubble → Water → Earth → Boss**.',
            'Save burst cooldowns for **30% `Totemic Resurgence`**; split DPS cleanly if a healer bubble and Fire/Wind totem overlap.'
          ]
        },
        wipes: [
          { symptom: 'Multiple players fall to Flame Nova', fix: 'DPS stayed on boss or spammed AoE (which misses totems) while Fire Totem stacked Kindling Flame.' },
          { symptom: 'Tank collapses despite healthy raid', fix: 'Wind Totem stayed alive too long stacking Furious Assault and/or tank had no defensive for final stacks.' },
          { symptom: 'Wipe right at 30% HP', fix: 'Pushed 30% with cooldowns down or totems still alive—hold offensive & healing CDs for Totemic Resurgence.' }
        ]
      },
      {
        id: 'sec-5-well-of-sorrow',
        order: 5,
        name: 'Well of Sorrow',
        subtitle: 'Water Elemental · Strict 4:00 DPS Race & Stack Management',
        theme: 'abyss',
        icon: '🌊',
        difficulty: '4 / 5',
        comp: '1 Tank · 2 Healers · 7 DPS (Mandatory 1T)',
        killTime: '3:45 – 4:00 (Hard Enrage)',
        shard: 'Corrupted Sorrowful Shard',
        damageProfile: 'Power Overwhelming 50% · Melee 24% · Merciless Flood 21% · Hydraulic Press 4%',
        overall: [
          '**Hardest Week 1 DPS Race (4:00 Hard Enrage):** At 4:00 the Well gains +150% attack speed and +500 attack damage (= wipe). **Drop your 2nd tank for a 7th DPS** and push damage relentlessly.',
          '**Abuse `Power Overwhelming` (50% of Raid Damage):** Applied to **3 random players**—grants **zero Mana/Rage/Energy cost** + **+3% Haste per stack**, while pulsing stacking damage to the carrier **and everyone within 8 yards**. **Spread 8+ yards** and **ride high stacks as long as healers can hold you** to beat the 4:00 timer!',
          '**Kill Corrupted Tears Spread Out for Puddles:** 3 elite *Corrupted Tears* spawn between debuff sets. Kill them **slightly separated on accessible floor** (don\'t stack deaths on one pixel!) so carriers have clean green puddles to step in and reset stacks to 0.',
          '**Never Leave Melee Range (`Violent Swell`) + Frost Res:** At least one player (the Tank) **must stay in melee range at all times** or the boss spams *Violent Swell* every ~0.25s and wipes the raid. *Merciless Flood* & *Hydraulic Press* are Frost damage—run Frost Res Aura/Totem & Tank FR pieces.'
        ],
        roles: {
          tank: [
            '**Stay glued in melee range at all times** so *Violent Swell* never triggers.',
            'Wear **Frost Resistance** pieces to blunt *Hydraulic Press* (instant tank-buster) & *Merciless Flood*; keep a Health Potion/Healthstone ready right after *Hydraulic Press* spikes.',
            'Pick up all **3 Corrupted Tears** immediately and park them on clean, accessible floor slightly spaced out so carriers can reset without cutting through melee. **Pop defensives when 3 Tear swings overlap with *Hydraulic Press*!**'
          ],
          healer: [
            'Track the **3 `Power Overwhelming` carriers** constantly (half of all raid damage)—let them ride high stacks for DPS, and **explicitly call for a carrier to step into a green puddle** before *Merciless Flood* if they get risky.',
            'Pre-top the whole raid before every **Merciless Flood** (21% of raid dmg) so nobody dies to Flood + a stack tick.',
            'Spot-heal the tank instantly on **Hydraulic Press**, especially while Tears are alive. If you get *Power Overwhelming*, enjoy free infinite-mana hasted heals while staying ≥8 yds from allies.'
          ],
          melee: [
            'If marked with *Power Overwhelming*, **step out of the melee pack immediately (≥8 yds)** so you never splash the tank or other melee.',
            'Go full-throttle with free Rage/Energy/Mana + huge Haste; clear stacks in a green puddle only when stacks get unsafe or called by healers, taking a clear path around allies.',
            'Cleave down **Corrupted Tears** promptly (don\'t stack all 3 deaths on the exact same pixel) and pop a defensive/pot if low during *Merciless Flood*.'
          ],
          ranged: [
            'Hold a strict **8+ yard spread** around the room with clean lanes to the green clearing puddles.',
            'When you get *Power Overwhelming*, drop mana-saving habits and spam your highest-DPS spells at absurd Haste until healers call for a reset (or right before *Merciless Flood* if high-stacked).',
            'Help kill **Corrupted Tears** *before* carriers need puddles (not after!), and use a defensive/pot if low for *Merciless Flood*.'
          ]
        },
        wipes: [
          { symptom: 'Melee group melts between Merciless Floods', fix: 'A melee Power Overwhelming carrier stayed inside the pack instead of stepping 8+ yds out.' },
          { symptom: 'Carrier dies walking to a green puddle', fix: 'Tears died too late or in unreachable/clustered spots—kill Tears earlier on open ground with clear lanes.' },
          { symptom: 'Boss hits enrage above 5% HP (timer extended Dec 16)', fix: 'Switch to 1 Tank / 7 DPS and have Power Overwhelming carriers hold higher stacks before clearing.' }
        ]
      },
      {
        id: 'sec-6-ravus-and-darlissa',
        order: 6,
        name: 'Ravus and Darlissa',
        subtitle: 'Vord\'anaar Prison · Shared Health Pool & Charm Crowd-Control',
        theme: 'venom',
        icon: '⛓️',
        difficulty: '3 / 5',
        comp: '2 Tanks · 2 Healers · 6 DPS',
        killTime: '4 – 5 mins',
        shard: 'Vord\'anaar Prison (Brooch Key)',
        damageProfile: 'Shared HP (Eternal Bondage) · Primal Attraction Charms · Out With a Bang Shadow Pools',
        overall: [
          '**Shared Health Pool (`Eternal Bondage`):** Ravus and Darlissa share a single HP bar — multi-DoT and funnel your strongest single-target rotation cleanly.',
          '**Opposite-Corner 2-Tank Split:** Park Ravus and Darlissa in **opposite back corners** of the room while the rest of the raid stacks together near one boss to give maximum runway against charms.',
          '**Instant CC on `Primal Attraction`:** Charmed players march toward the boss; if they physically reach Darlissa, she gains a devotee stack (**7 stacks triggers an enrage wipe**). **Root, stun, slow, or fear** charmed teammates immediately!',
          '**Drop `Out With a Bang` at the Edges:** Targeted players must sprint out of the raid stack so shadow puddles drop cleanly along the perimeter.'
        ],
        roles: {
          tank: [
            'Pull Ravus and Darlissa into **opposite back corners** immediately so *Primal Attraction* targets have maximum travel distance to be CC\'d.',
            'Keep bosses angled safely away from the stacked raid and use defensives whenever raid movement stretches healer range.'
          ],
          healer: [
            'Stay with the main raid stack and watch players running *Out With a Bang* shadow pools to the edge.',
            'Coordinate Fear/Root/CC coverage with DPS if a healer or CC class gets hit by *Primal Attraction*.'
          ],
          melee: [
            'Stay stacked on the assigned primary boss and keep stuns/slows (*Hamstring*, *Kidney Shot*, *Hammer of Justice*) ready for any charmed ally walking across the room.',
            'Sprint straight to the wall the instant you are targeted by *Out With a Bang* so you never foul the melee stack.'
          ],
          ranged: [
            'Multi-DoT both bosses if range permits (shared HP pool!) while keeping *Frost Nova*, *Entangling Roots*, *Psychic Scream*, and *Frost Trap* ready for *Primal Attraction* runners.',
            'Drop *Out With a Bang* shadow pools neatly on the outer wall away from escape lanes.'
          ]
        },
        wipes: [
          { symptom: 'Darlissa suddenly enrages and one-shots the raid', fix: 'Too many Primal Attraction charmed players reached her (7 stacks = enrage)—assign dedicated root/stun/slow backups.' },
          { symptom: 'Raid stack trapped in shadow pools', fix: 'Players failed to run Out With a Bang out to the room perimeter before expiration.' }
        ]
      },
      {
        id: 'sec-7-del-lynar-songwood',
        order: 7,
        name: 'Del\'lynar Songwood',
        subtitle: 'Vord\'anaar Prison · Alternating 4-Player Arcane Orb Soaks & Time Stop',
        theme: 'arcane',
        icon: '🌀',
        difficulty: '4 / 5',
        comp: '1–2 Tanks · 2 Healers · 6–7 DPS',
        killTime: '4 – 6 mins',
        shard: 'Vord\'anaar Prison (Dec 17 Credit Fixed)',
        damageProfile: 'Arcane Orb Soak Charges · Arcane Vulnerability · Arcane Images & Mana Pools · Time Stop',
        overall: [
          '**Anchor Del\'lynar in a Fixed Spot:** Holding the boss in one consistent position keeps teleport/linear mechanics predictable for soak groups.',
          '**Two Alternating 4-Player `Arcane Orb` Soak Groups:** Orbs track the current target with multiple charges and apply *Arcane Vulnerability*. Assign **Group A (4 players)** and **Group B (4 players)** to alternate soaking orbs so *Arcane Vulnerability* drops off cleanly between sets.',
          '**Dodge `Arcane Images`, Teleport Mana Pools & Runes:** Stay clear of *Arcane Images*, step immediately out of trailing mana pools left behind after teleports, and spread out when targeted by a rune.',
          '**Pre-Top for `Time Stop`:** Healers must top the entire raid before *Time Stop* resolves so nobody dies during the freeze window.'
        ],
        roles: {
          tank: [
            'Hold Del\'lynar squarely in the designated anchor spot and re-anchor promptly after teleports so soak paths stay predictable.',
            'Keep the boss pulled away from trailing teleport mana pools so melee have clean floor.'
          ],
          healer: [
            'Top the entire raid to 100% ahead of every **Time Stop** cast.',
            'Track the active 4-player *Arcane Orb* soak group and spot-heal heavy Arcane hits; rotate cooldowns if an overlap occurs.'
          ],
          melee: [
            'Know whether you are in **Soak Group A or Group B** and never double-soak while carrying *Arcane Vulnerability*.',
            'Move off trailing teleport mana pools immediately and spread cleanly if marked with a rune.'
          ],
          ranged: [
            'Execute alternating 4-player *Arcane Orb* soaks cleanly, keep safe distance from *Arcane Images*, and spread for runes.',
            'Pop defensive cooldowns or Healthstones if low right before *Time Stop* lands.'
          ]
        },
        wipes: [
          { symptom: 'Soakers get one-shot by Arcane Orbs', fix: 'Players soaked consecutively with Arcane Vulnerability still active—strictly alternate Group A and Group B.' },
          { symptom: 'Multiple deaths during Time Stop', fix: 'Raid wasn\'t pre-topped before the cast resolved, or players stood inside teleport mana pools.' }
        ]
      },
      {
        id: 'sec-8-sonya-darkhallow',
        order: 8,
        name: 'Sonya Darkhallow',
        subtitle: 'Vord\'anaar Prison Final Boss · Dark Phases, Avatar Swap & Gateway to Umbrinoth',
        theme: 'abyss',
        icon: '🗡️',
        difficulty: '4 / 5',
        comp: '2 Tanks · 2 Healers · 6 DPS',
        killTime: '5 – 6 mins',
        shard: 'Sonya\'s Darkened Glaive · Resurrect Corpse for Umbrinoth!',
        damageProfile: 'Enveloping Shadows Raid AoE · Fan of Knives · Forceful Kick Tank Swaps · 20% Avatar of Vengeance',
        overall: [
          '**Tanks Back to Wall & Swap Every `Forceful Kick`:** *Forceful Kick* punts the tank across the room and strips armor severely — anchor with backs to a wall and **taunt-swap on every single kick**.',
          '**Spread 13+ Yards for `Fan of Knives`:** Maintain loose 13+ yard spacing during normal phases to avoid overlapping bleed/knife damage and drop shadow pools cleanly.',
          '**Dark Phases (75% / 50% / 25%):** When the lights go out, **tight-stack on the designated raid marker**, watch for invisible spawning shadow traps, and move together as one pack whenever she blinks. *(Dec 22 hotfix: *Shadow Sphere* damage reduced 25%, `24 → 18`.)*',
          '**20% `Avatar of Vengeance` Hard-Swap:** At ~20% HP she summons the Avatar, granting Sonya **99% damage reduction**. **Immediately hard-swap, stun/disarm, and burn the Avatar down** with offensive cooldowns before finishing Sonya. *(After killing her, cast a Resurrection spell on her corpse to unlock **Umbrinoth**!)*'
        ],
        roles: {
          tank: [
            'Keep your **back squarely against a wall** so *Forceful Kick* never launches you out of healer range.',
            'Taunt-swap immediately on **every *Forceful Kick*** armor-strip debuff, and snap/stun the **Avatar of Vengeance** at 20%.'
          ],
          healer: [
            'Plan major raid cooldowns for **Enveloping Shadows** unavoidable AoE damage and keep both tanks topped through *Forceful Kick* swaps.',
            'Move tightly with the stack marker during the **75% / 50% / 25% Dark Phases** and keep a resurrection spell ready post-kill if your raid is pulling **Umbrinoth**!'
          ],
          melee: [
            'Spread 13+ yds around her hitbox when lights are on, then instantly collapse onto the stack marker during Dark Phases and move as one unit when she blinks.',
            '**Hard-swap at 20%** onto *Avatar of Vengeance* (apply stuns/Disarm!) — hitting Sonya while it lives deals 1% damage.'
          ],
          ranged: [
            'Stay spread 13+ yds for *Fan of Knives* and keep shadow pools clear of the stack area.',
            'Hold burst cooldowns for the **20% Avatar of Vengeance** burn so Sonya\'s 99% DR shield drops as fast as possible.'
          ]
        },
        wipes: [
          { symptom: 'Tank dies instantly after Forceful Kick', fix: 'Tank wasn\'t backed against a wall or co-tank delayed the swap after the armor-strip debuff.' },
          { symptom: 'Boss stops taking damage at 20%', fix: 'DPS didn\'t hard-swap to Avatar of Vengeance (grants Sonya 99% damage reduction)—burn & stun/disarm it immediately.' }
        ]
      },
      {
        id: 'sec-9-umbrinoth-secret-boss',
        order: 9,
        name: 'Umbrinoth (Secret 9th Boss)',
        subtitle: 'Hidden Pit Lord · UNNERFED Dec 16 · Strict 8:30 Berserk (~5,500 Raid DPS)',
        theme: 'frost',
        icon: '🔥',
        difficulty: '5 / 5 (Secret Elite)',
        comp: '1 Tank · 3 Healers · 6 DPS (Meta)',
        killTime: '7:30 – 8:30 (Hard Berserk)',
        shard: 'iLvl 72–75 Loot (Armplates of Dominion · Umbrinoth\'s Heart · Quel\'Shalla)',
        damageProfile: 'Infernal Slash · Rain of Chaos (Fire Res!) · Mark of Doom & Mark of Chaos · 80/60/40% Demon Waves',
        overall: [
          '**How to Unlock (Secret 9th Boss):** Defeat **Sonya Darkhallow** (progressing *The Darkened Glaive* chain), **cast any Resurrection spell on her corpse**, and talk to her — she opens a green-lit passage leading down to **Umbrinoth**. Explicitly **EXCLUDED from Dec 16 raid nerfs!**',
          '**Brutal 8:30 Berserk & Healer Check:** Requires roughly **~5,500 total raid DPS** alongside punishing healing throughput; most progression clears drop a second tank to run **1 Tank / 3 Healers / 6 DPS** with **Fire Resistance** gear/elixirs/auras for *Rain of Chaos*.',
          '**Split Dispel Assignments (`Mark of Doom` & `Mark of Chaos`):** **Druids/Mages** decurse *Mark of Doom*; **Priests/Paladins** magic-dispel *Mark of Chaos* **only after the target steps out toward the wall** away from the stack! *(Watch Hunter/Warlock pets — both Marks can occasionally target pets.)*',
          '**Threshold Demon Waves → 20% All-In Burn:** Handle **80% Fel Imps**, **60% Enraged Felguard**, and **40% Felhunters** cleanly. At **20% HP**, all mechanics converge — **ignore remaining adds/mechanics, pop every cooldown, and burn Umbrinoth** before 8:30!'
        ],
        roles: {
          tank: [
            'Brace with heavy mitigation, Fire Resistance, and synced healer externals for massive **Infernal Slash** hits (solo-tanking frees a 3rd healer slot).',
            'Snap incoming **60% Enraged Felguard** and **40% Felhunters** promptly without cleaving *Infernal Slash* into melee.'
          ],
          healer: [
            'Run **3 Healers** if your DPS meets the ~5,500 check. Maintain **Fire Resistance Aura/Totem** for constant *Rain of Chaos* raid pulses.',
            '**Priests/Paladins:** Dispel *Mark of Chaos* only once the afflicted player moves to the wall; **Druids** decurse *Mark of Doom* rapidly. Save major cooldowns for the **20% Burn Phase**.'
          ],
          melee: [
            'Push maximum single-target uptime to beat the strict **8:30 berserk** while cleaving **80% Fel Imps**, **60% Felguard**, and **40% Felhunters** cleanly.',
            'Step to the wall immediately if marked with *Mark of Chaos*, and tunnel Umbrinoth with every remaining cooldown below **20% HP**.'
          ],
          ranged: [
            'Bring Fire Resistance potions/elixirs for *Rain of Chaos*; **Mages/Druids** assist immediately on *Mark of Doom* decurses.',
            'Run *Mark of Chaos* out to the wall before calling for dispel, clean up the 80/60/40% waves efficiently, and go full burn below **20%**.'
          ]
        },
        wipes: [
          { symptom: 'Raid wipes to Rain of Chaos / healer OOM', fix: 'Drop the off-tank for a 3rd healer (1T/3H/6D) and stack Fire Resistance auras, totems, and protection potions.' },
          { symptom: 'Explosions inside the raid stack', fix: 'Mark of Chaos was dispelled inside the group instead of waiting for the player to move out to the wall.' },
          { symptom: 'Boss hits 8:30 berserk under 10%', fix: 'Hold major potions/trinkets for the 20% Burn Phase and ignore adds once Umbrinoth crosses 20% HP.' }
        ]
      }
    ],
    lockedWing: {
      id: 'sec-locked-inner-sanctum-vord-anaar-prison',
      title: 'Unlock Checklist: Vord\'anaar Prison (Bosses 6–8) & Secret Boss Umbrinoth (#9)',
      bosses: ['6. Ravus & Darlissa', '7. Del\'lynar Songwood', '8. Sonya Darkhallow', '9. Umbrinoth (Secret · Unnerfed)'],
      steps: [
        '**Brooch of the Wardens (Unlocks Bosses 6–8):** Have one player loot all **5 Corrupted Shards** from Bosses 1–5 and combine them into the **Corrupted Gemstone** (*Secret of the Barrow Deeps* with Thera Duskwhisper in Winterspring).',
        'Reach **Honored** with **The Watchers** (turn in **Unsullied Owl Statuettes** for rep), buy **Intricate Filigree** (~190–200g) from **Nelanna Keeneye** (`/way 52.8 40.4`), and forge **Brooch of the Wardens** with **2 Arcanite Bars** + **1 Greater Eternal Essence**.',
        '**Secret 9th Boss — Umbrinoth:** Defeat **Sonya Darkhallow** (progressing *The Darkened Glaive* chain from *Sonya\'s Darkened Glaive*), **cast a Resurrection spell on Sonya\'s corpse**, and speak to her to open the green-lit passage down to **Umbrinoth** (drops iLvl 72–75 loot incl. *Armplates of Dominion*, *Umbrinoth\'s Heart*, and awards *Quel\'Shalla, the Perfect Darkness* via quest!).'
      ]
    },
    macroGroups: [
      {
        boss: 'Chillhowl',
        icon: '❄️',
        theme: 'frost',
        macros: [
          {
            id: 'rl-macro-chillhowl-pull',
            label: 'Pre-Pull Briefing (/rw)',
            code: '/rw CHILLHOWL: Spread 5+ yds ALWAYS! Tank along outer wall & rotate CW after every Furious Smash. Dodge Snowlder Toss (move 5+ yds). On Frigid Squall RUN OUT 20+ yds immediately—re-spread after Smash!'
          },
          {
            id: 'rl-macro-chillhowl-squall',
            label: 'Live Callout — Frigid Squall / Smash (/rw)',
            code: '/rw >>> FRIGID SQUALL! RUN OUT 20+ YARDS NOW — DODGE FURIOUS SMASH! Re-spread 5+ yds on clean floor! <<<'
          }
        ]
      },
      {
        boss: 'Khalith & Broodweaver Arrax',
        icon: '🕷️',
        theme: 'venom',
        macros: [
          {
            id: 'rl-macro-khalith-pull',
            label: 'Pre-Pull Briefing (/rw)',
            code: '/rw KHALITH & ARRAX (1T): Tank holds Arrax center. Keep Khalith PERMANENTLY SLOWED! Fixate target kites wide loops around Arrax—avoid ground webs. Back off before Fixate ends (1s recast). Break cocoons ASAP, DISPEL POISONS, kill both TOGETHER!'
          },
          {
            id: 'rl-macro-khalith-live',
            label: 'Live Callout — Fixate Swap & Cocoon (/rw)',
            code: '/rw >>> FIXATE ENDING! Melee step back from Khalith — refresh SLOWS — SWAP & BREAK ANY COCOON + DISPEL POISONS! <<<'
          }
        ]
      },
      {
        boss: 'Amethrax',
        icon: '💎',
        theme: 'arcane',
        macros: [
          {
            id: 'rl-macro-amethrax-pull',
            label: 'Pre-Pull Briefing (/rw)',
            code: '/rw AMETHRAX (2T): Cycle = 2x Geode > Crystal > 3x Breaker > Crystal. Active tank BACK TO WALL, raid BEHIND boss! Swap every Crystal Breaker (Tank A CDs on Hit 3). Move CLOCKWISE off every Unstable Amethyst!'
          },
          {
            id: 'rl-macro-amethrax-breaker',
            label: 'Live Callout — Crystal Breaker Swap (/rw)',
            code: '/rw >>> 3x CRYSTAL BREAKER! Raid stay BEHIND! Tank A -> B -> A (CDs on Hit 3) — instant taunts on threat wipe! <<<'
          },
          {
            id: 'rl-macro-amethrax-rotate',
            label: 'Live Callout — Crystal Spawn Rotate (/rw)',
            code: '/rw >>> UNSTABLE AMETHYST! Move CLOCKWISE along wall NOW — stay behind boss! <<<'
          }
        ]
      },
      {
        boss: 'Elder Tangleclaw',
        icon: '🌩️',
        theme: 'nature',
        macros: [
          {
            id: 'rl-macro-tangleclaw-pull',
            label: 'Pre-Pull Briefing (/rw)',
            code: '/rw TANGLECLAW: Spread 5+ yds (Chain Lightning). SINGLE-TARGET ONLY on totems (AoE misses!). PRIO: Healer/Melee Bubble > FIRE > WIND > Ranged Bubble > WATER > EARTH > Boss. Save ALL CDs for 30% Totemic Resurgence!'
          },
          {
            id: 'rl-macro-tangleclaw-30',
            label: 'Live Callout — 30% Totemic Resurgence (/rw)',
            code: '/rw >>> 30% TOTEMIC RESURGENCE! POP ALL CDs! SINGLE-TARGET PRIO: Healer Bubble > FIRE > WIND > WATER > EARTH! <<<'
          }
        ]
      },
      {
        boss: 'Well of Sorrow',
        icon: '🌊',
        theme: 'abyss',
        macros: [
          {
            id: 'rl-macro-well-pull',
            label: 'Pre-Pull Briefing (/rw)',
            code: '/rw WELL OF SORROW (1T/7D · 4:00 ENRAGE): Tank NEVER leaves melee! Spread 8+ yds! Power Overwhelming = FREE spells + Haste—ride high stacks & step into green Tear puddles when healers call. Kill Tears spread out! Frost Res up!'
          },
          {
            id: 'rl-macro-well-tears',
            label: 'Live Callout — Corrupted Tears & Reset (/rw)',
            code: '/rw >>> CORRUPTED TEARS UP! Tank grab + pop CD for Hydraulic Press. Kill Tears SPREAD OUT — high-stack carriers clear in green puddles before Merciless Flood! <<<'
          }
        ]
      },
      {
        boss: 'Vord\'anaar Prison (Ravus, Del\'lynar & Sonya)',
        icon: '⛓️',
        theme: 'arcane',
        macros: [
          {
            id: 'rl-macro-ravus-pull',
            label: 'Ravus & Darlissa — Pre-Pull Briefing (/rw)',
            code: '/rw RAVUS & DARLISSA (2T): SHARED HP! Split bosses into opposite back corners; raid stacks on one. INSTANT CC (root/stun/slow/fear) on Primal Attraction charms so they NEVER reach bosses (7 stacks = enrage)! Run Out With a Bang pools to edges!'
          },
          {
            id: 'rl-macro-dellynar-pull',
            label: 'Del\'lynar Songwood — Pre-Pull Briefing (/rw)',
            code: '/rw DEL\'LYNAR SONGWOOD: Tank in a FIXED spot! Split into TWO 4-player soak groups alternating Arcane Orb charges as Arcane Vulnerability fades. Keep clear of Arcane Images, move out of teleport mana pools, spread for runes, and pre-top for Time Stop!'
          },
          {
            id: 'rl-macro-sonya-pull',
            label: 'Sonya Darkhallow — Pre-Pull Briefing (/rw)',
            code: '/rw SONYA DARKHALLOW (2T): Tanks BACK TO WALL & swap EVERY Forceful Kick! Spread 13+ yds (Fan of Knives). Dark Phases (75/50/25%): STACK on marker & dodge traps. 20% Avatar of Vengeance (99% DR): INSTANT SWAP, stun/disarm & BURN!'
          }
        ]
      },
      {
        boss: 'Umbrinoth (Secret 9th Boss)',
        icon: '🔥',
        theme: 'frost',
        macros: [
          {
            id: 'rl-macro-umbrinoth-pull',
            label: 'Umbrinoth — Pre-Pull Briefing (/rw)',
            code: '/rw UMBRINOTH (SECRET · 8:30 BERSERK): Unnerfed check (1T/3H/6D)! Fire Res for Rain of Chaos. Mark of Doom = Druid/Mage DECURSE; Mark of Chaos = Priest/Pala DISPEL at wall. Adds: 80% Imps, 60% Felguard, 40% Felhunters -> 20% PURE BURN!'
          },
          {
            id: 'rl-macro-umbrinoth-burn',
            label: 'Umbrinoth — 20% Burn Phase (/rw)',
            code: '/rw >>> UMBRINOTH 20% BURN PHASE! IGNORE ALL MECHANICS/ADDS — POP EVERY COOLDOWN & BURN BOSS BEFORE 8:30 BERSERK! <<<'
          }
        ]
      }
    ],
    dpsMacroGroups: [
      {
        boss: 'Khalith & Arrax — Slow & Dispel Utility',
        icon: '🕷️',
        theme: 'venom',
        macros: [
          {
            id: 'dps-macro-khalith-focus-slow',
            label: 'Focus Slow (Keep Tunneling Arrax)',
            note: 'Target Khalith pre-pull and type /focus. Swap Hamstring for Frostbolt(Rank 1), Concussive Shot, or Frost Shock.',
            code: '#showtooltip Hamstring\n/cast [@focus,harm,nodead][] Hamstring'
          },
          {
            id: 'dps-macro-khalith-snap-slow',
            label: 'No-Focus Target-Snap Slow (Snaps Back to Arrax)',
            note: 'Switches to Khalith, applies slow, and instantly returns to your previous target.',
            code: '#showtooltip Hamstring\n/targetexact Khalith the Dreadspinner\n/cast Hamstring\n/targetlasttarget'
          },
          {
            id: 'dps-macro-hybrid-dispel',
            label: 'Hybrid DPS Mouseover Poison Dispel (Ruinous Blight)',
            note: 'Hover any raid frame to cleanse without untargeting the boss. Swap Cleanse for Abolish Poison or Cure Poison.',
            code: '#showtooltip Cleanse\n/cast [@mouseover,help,nodead][@player] Cleanse'
          }
        ]
      },
      {
        boss: 'Priority Swaps — Tangleclaw, Tears & Multi-DoT',
        icon: '🌩️',
        theme: 'nature',
        macros: [
          {
            id: 'dps-macro-mouseover-nuke',
            label: 'Mouseover Single-Target / Multi-DoT',
            note: 'Hover any totem, Crushing Waters bubble, Corrupted Tear, or 2nd spider nameplate; falls back to current target. Swap Shadow Bolt for any ST spell or DoT.',
            code: '#showtooltip\n/cast [@mouseover,harm,nodead][] Shadow Bolt'
          },
          {
            id: 'dps-macro-pet-swap',
            label: 'Hunter & Warlock Pet Instant Swap',
            note: 'Sends your pet onto your mouseover (totem, bubble, cocoon, or Tear), or your current target.',
            code: '/petattack [@mouseover,harm,nodead][]'
          },
          {
            id: 'dps-macro-tangleclaw-prio',
            label: 'Elder Tangleclaw Priority Targeter (Test Once on Pull)',
            note: 'Highest priority sits at the bottom. If Blizzard flags boss totems as non-/target-able on your pull, use the Mouseover macro above instead.',
            code: '/cleartarget [dead][noexists]\n/targetexact Earth Totem\n/targetexact Water Totem\n/targetexact Wind Totem\n/targetexact Fire Totem\n/targetexact Crushing Waters\n/startattack'
          }
        ]
      },
      {
        boss: 'Melee & Burst Windows — All 5 Bosses',
        icon: '⚔️',
        theme: 'abyss',
        macros: [
          {
            id: 'dps-macro-melee-startattack',
            label: 'Melee Zero-Downtime Auto-Attack Builder',
            note: 'Forces instant white swings when swapping onto totems, cocoons, or Tears while low on Rage/Energy. Swap Sinister Strike for your main builder (skip on stealth openers/CC).',
            code: '#showtooltip Sinister Strike\n/startattack\n/cast Sinister Strike'
          },
          {
            id: 'dps-macro-burst-sync',
            label: 'Burst Burn Sync (Well of Sorrow & Tangleclaw 30%)',
            note: 'Fires both trinket slots (13 & 14) plus off-GCD racials/CDs together. Swap Blood Fury / Death Wish for your class off-GCD CDs.',
            code: '#showtooltip\n/use 13\n/use 14\n/cast Blood Fury\n/cast Death Wish'
          }
        ]
      },
      {
        boss: 'Survival & Panic Escapes',
        icon: '🛡️',
        theme: 'frost',
        macros: [
          {
            id: 'dps-macro-stopcast-panic',
            label: 'Instant Cancel-Cast Panic Heal / Escape',
            note: 'Cancels active casts immediately for Furious Smash or Merciless Flood. Mages can make a /stopcasting + /cast Blink or Ice Block version.',
            code: '#showtooltip Major Healing Potion\n/stopcasting\n/use Healthstone\n/use Major Healing Potion'
          }
        ]
      }
    ],
    tankMacroGroups: [
      {
        boss: 'Boss Taunt-Swaps — Amethrax & Chillhowl',
        icon: '💎',
        theme: 'arcane',
        macros: [
          {
            id: 'tank-macro-taunt-callout',
            label: 'Instant Taunt-Swap + Callout (Crystal Breaker & Rime Slam)',
            note: 'Taunts mouseover or target right after Amethrax threat wipe and announces in /s. Swap Taunt for Growl (Druid) or Hand of Reckoning (Paladin).',
            code: '#showtooltip Taunt\n/cast [@mouseover,harm,nodead][] Taunt\n/s TAUNTED %t!'
          },
          {
            id: 'tank-macro-emergency-wall',
            label: 'Emergency Defensive + Panic Pot (Breaker #3 / Pierce / Press)',
            note: 'Pops Healthstone + Potion + major defensive in one press for Amethrax Hit #3, Dreadful Pierce, or Hydraulic Press. Swap Shield Wall for Last Stand, Barkskin, or Divine Protection.',
            code: '#showtooltip Shield Wall\n/use Healthstone\n/use Major Healing Potion\n/cast Shield Wall'
          }
        ]
      },
      {
        boss: 'Add Pickup & Threat — Tears, Rumblers & All Bosses',
        icon: '🛡️',
        theme: 'abyss',
        macros: [
          {
            id: 'tank-macro-mouseover-taunt',
            label: 'Mouseover Loose-Add Snap Taunt (Corrupted Tears & Rumblers)',
            note: 'Grabs loose Corrupted Tears or Raging Rumblers off healers without dropping main boss target. Swap Taunt for Growl or Hand of Reckoning.',
            code: '#showtooltip Taunt\n/cast [@mouseover,harm,nodead][] Taunt\n/startattack [@mouseover,harm,nodead][]'
          },
          {
            id: 'tank-macro-startattack-threat',
            label: 'Zero-Downtime Tank Threat Starter (All 5 Bosses)',
            note: 'Ensures instant white swings on target swaps. Swap Shield Slam for Mangle, Maul, Hammer of the Righteous, or Revenge.',
            code: '#showtooltip Shield Slam\n/startattack\n/cast Shield Slam'
          },
          {
            id: 'tank-macro-cotank-assist',
            label: 'Co-Tank Focus Assist',
            note: 'Press once while targeting your co-tank pre-pull to set Focus; press mid-fight to instantly target whatever they are holding.',
            code: '/focus [help,nodead]\n/assist [@focus,exists,nodead]'
          }
        ]
      }
    ],
    healerMacroGroups: [
      {
        boss: 'Mouseover Healing & Dispels — All 5 Bosses',
        icon: '💚',
        theme: 'venom',
        macros: [
          {
            id: 'healer-macro-mouseover-heal',
            label: 'Mouseover Direct Heal (Fast Tank & Raid Spot-Heals)',
            note: 'Hover any raid frame to heal without clicking targets. Swap Flash Heal for Flash of Light, Healing Touch, Regrowth, Lesser Healing Wave, or Greater Heal.',
            code: '#showtooltip Flash Heal\n/cast [@mouseover,help,nodead][help,nodead][@player] Flash Heal'
          },
          {
            id: 'healer-macro-mouseover-cleanse',
            label: 'Mouseover Poison Cleanse (Khalith Ruinous Blight)',
            note: 'Rapidly cleanses Ruinous Blight (60% of raid damage) across raid frames. Swap Cleanse for Abolish Poison or Cure Poison.',
            code: '#showtooltip Cleanse\n/cast [@mouseover,help,nodead][help,nodead][@player] Cleanse'
          },
          {
            id: 'healer-macro-targettarget-tank',
            label: 'Active-Tank Auto-Heal (Amethrax & Chillhowl Swaps)',
            note: 'Keep the boss targeted to watch cast bars—automatically heals whichever tank currently holds aggro after every Crystal Breaker or Rime Slam swap.',
            code: '#showtooltip Greater Heal\n/cast [@targettarget,help,nodead][help,nodead][@player] Greater Heal'
          }
        ]
      },
      {
        boss: 'Emergencies & Trapped Healer Callout',
        icon: '🚨',
        theme: 'frost',
        macros: [
          {
            id: 'healer-macro-stopcast-ns',
            label: 'Cancel-Cast Instant Save (Nature\'s Swiftness / Panic Shield)',
            note: 'Cancels slow casts for an instant tank rescue. Shamans swap Healing Touch for Healing Wave; Priests/Paladins swap for /stopcasting + Power Word: Shield or Lay on Hands.',
            code: '#showtooltip Nature\'s Swiftness\n/stopcasting\n/cast Nature\'s Swiftness\n/cast [@mouseover,help,nodead][help,nodead][@player] Healing Touch'
          },
          {
            id: 'healer-macro-trapped-callout',
            label: 'Trapped Healer Alert (Tangleclaw Bubble & Khalith Cocoon)',
            note: 'One-tap alert when caught in Crushing Waters or Coiled Gallows so DPS hard-swap immediately and your co-healer pops cooldowns.',
            code: '/y HEALER TRAPPED! BREAK MY BUBBLE / WEB NOW!\n/ra HEALER TRAPPED — BREAK ME OUT ASAP!'
          }
        ]
      }
    ]
  };

  // Searchable markdown & TOC headings fallback (keeps Quick Jump TOC pills, search.js, and modal intact)
  const contentMarkdown = [
    '### Raid-Wide Overview & Prep',
    'The Barrow Deeps is WoW Forever\'s 10-player level 60 raid beneath Mount Hyjal (opened December 9, 2026; updated for Patch 1.60.1 post-Dec 10 hotfixes). Entrances: Winterspring (/way 49.8 47.1; Watchers Quartermaster Nelanna Keeneye at /way 52.8 40.4), Mount Hyjal (/way 70.0 62.0), and Blackmaw Hold portal. Bring 1 Main Tank + 1 Off-Tank with DPS off-spec, 2 Healers, 6 DPS, Poison Dispels, reliable Slows, and optional Frost Resistance. World buffs fall off on zone-in. All 5 open bosses can be pulled in any order.',
    '### 1. Chillhowl',
    'Frost Yeti (2/5, 2T/2H/6D). Spread 5+ yards at all times for Stalagmite Upheaval and Snowlder Toss. Tank along the outer wall and rotate clockwise after every Furious Smash snowdrift puddle. Run 20+ yards away during Blizzard + Frigid Squall before Furious Smash lands. Taunt-swap around Bitter Cold stacks from Rime Slam.',
    '### 2. Khalith the Dreadspinner & Broodweaver Arrax',
    'Dual Spider Boss (2/5, 1T/2H/7D). Tank Broodweaver Arrax centrally; permanently slow and kite Khalith around Arrax during Fixate while avoiding Binding Webs. Back off right before Fixate ends (1-second recast). Hard-swap to break Coiled Gallows cocoons, cleanse Ruinous Blight poison DoTs aggressively, use tank defensives on Dreadful Pierce, and kill both spiders together (or Arrax first) to avoid Berserk/Enrage.',
    '### 3. Amethrax',
    'Amethyst Giant (3/5, 2T/2H/6D). Fixed cycle: 2x Geode Pulse -> Amethyst Attunement -> 3x Crystal Breaker -> Amethyst Expulsion. Active tank puts back against the outer wall, raid behind boss. Swap tanks on every Crystal Breaker (threat wipe + Jagged Wounds +50% dmg; Tank A pops defensives on Hit 3). Heal through Geode Pulse 5s Arcane DoT. Rotate clockwise away from Unstable Amethyst crystals.',
    '### 4. Elder Tangleclaw',
    'Furbolg Shaman (3/5, 1-2T/2H/6-7D). Spread 5+ yards for Chain Lightning. Totems only take single-target damage (AoE misses). Strict priority: Crushing Waters (Healer/Melee) > Fire Totem (Flame Nova / Kindling Flame) > Wind Totem (Furious Assault) > Crushing Waters (Ranged) > Water Totem > Earth Totem (Raging Rumblers die with totem) > Boss. Save all cooldowns for 30% Totemic Resurgence (all 4 totems spawn at once).',
    '### 5. Well of Sorrow',
    'Water Elemental (3/5 post-Dec 16 extended timer, 1T/2H/7D). Tank must never leave melee range (prevents Violent Swell wipe). Spread 8+ yards for Power Overwhelming (free spells + 3% Haste per stack, 8-yd pulsing splash). Ride high stacks for DPS, and kill Corrupted Tears slightly spread out on reachable floor so carriers can step in green puddles to reset stacks. Pre-top for Merciless Flood and spot-heal instant Hydraulic Press (Frost Resistance helps).',
    '### 6. Ravus and Darlissa',
    'Vord\'anaar Prison (3/5, 2T/2H/6D). Shared health pool (Eternal Bondage). Tank bosses in opposite back corners while raid stacks on one. Immediately CC (root/stun/slow/fear) Primal Attraction charmed teammates so they never reach Darlissa (7 stacks = enrage). Run Out With a Bang shadow pools to the perimeter.',
    '### 7. Del\'lynar Songwood',
    'Vord\'anaar Prison (4/5, 1-2T/2H/6-7D). Tank in a fixed spot. Split into two alternating 4-player soak groups for Arcane Orb charges around Arcane Vulnerability. Avoid Arcane Images, move off trailing teleport mana pools, spread for runes, and pre-top for Time Stop.',
    '### 8. Sonya Darkhallow',
    'Vord\'anaar Prison Final Boss (4/5, 2T/2H/6D). Tanks keep back to wall and swap every Forceful Kick armor strip. Spread 13+ yards for Fan of Knives. Stack tightly on designated marker during 75/50/25% Dark Phases and move together off invisible shadow traps. At 20%, hard-swap, stun/disarm, and burn Avatar of Vengeance (grants Sonya 99% DR). Resurrect Sonya\'s corpse post-kill to open Umbrinoth!',
    '### 9. Umbrinoth (Secret 9th Boss)',
    'Hidden Pit Lord unlocked by resurrecting Sonya Darkhallow (5/5, explicitly EXCLUDED from Dec 16 raid nerfs; strict 8:30 berserk, ~5,500 raid DPS, common 1T/3H/6D comp). Stack Fire Resistance for Rain of Chaos; Druids/Mages decurse Mark of Doom; Priests/Paladins dispel Mark of Chaos at the wall. Clear 80% Fel Imps, 60% Enraged Felguard, and 40% Felhunters, then ignore mechanics and pure-burn at 20%. Drops iLvl 72-75 gear (Armplates of Dominion, Umbrinoth\'s Heart) and Quel\'Shalla quest reward.',
    '### Unlock Checklist: Vord\'anaar Prison & Secret Boss Umbrinoth',
    'Bosses 6-8 (Ravus and Darlissa, Del\'lynar Songwood, Sonya Darkhallow) unlock with Brooch of the Wardens (Honored Watchers + 5 Corrupted Shards + Intricate Filigree + 2 Arcanite Bars + 1 Greater Eternal Essence). Cast any resurrection spell on Sonya Darkhallow\'s corpse to reveal Secret Boss #9 Umbrinoth.',
    '### Raid Leader Callout Macros',
    'Copy-and-paste /rw Raid Warning pre-pull briefings and live mid-fight callout macros for Chillhowl, Khalith & Broodweaver Arrax, Amethrax, Elder Tangleclaw, Well of Sorrow, Ravus & Darlissa, Del\'lynar Songwood, Sonya Darkhallow, and Umbrinoth.',
    '### DPS Utility & Target-Swap Macros',
    'In-game working WoW Forever DPS macros: Khalith @focus and /targetexact slows, @mouseover single-target swaps for Elder Tangleclaw totems and Corrupted Tears, hybrid mouseover poison dispels, melee /startattack, trinket + CD burst sync, pet swap, and /stopcasting panic heal.',
    '### Tank Utility & Taunt-Swap Macros',
    'In-game working WoW Forever tank macros: instant mouseover taunt-swap callout for Amethrax Crystal Breaker and Chillhowl Rime Slam, emergency defensive + potion sync, loose Corrupted Tear and Rumbler mouseover taunt, /startattack threat starter, and co-tank focus assist.',
    '### Healer Utility & Cleanse Macros',
    'In-game working WoW Forever healer macros: mouseover direct heals and Ruinous Blight poison cleanses, @targettarget automatic active-tank heal across Amethrax and Chillhowl swaps, /stopcasting instant emergency saves, and trapped healer Crushing Waters / Coiled Gallows callout.'
  ].join('\n\n');

  const GUIDE_ENTRY = {
    id: 'guide-barrow-deeps-boss-guide',
    pinned: 0,
    pinLabel: '10-Man Raid',
    raid: true,
    structuredRaidKey: 'barrow-deeps',
    title: 'The Barrow Deeps (10-Man) Boss Guide: All 8 Bosses + Secret Boss Umbrinoth & Macros',
    category: 'Dungeons & Raids',
    source: 'Blizzard Dec 16–18 Hotfixes · Method.gg · Wowhead · Timesaver Logs (Dec 25, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_frost_iceshock.jpg',
    summary: 'Complete color-coded 10-player boss guide for all 8 Barrow Deeps bosses PLUS hidden 9th boss Umbrinoth (post-Dec 16 nerfs): Vord\'anaar Prison tactics, Tank/Healer/Melee/Ranged duties, wipe diagnostics, Umbrinoth unlock steps, and fold-out copy-paste /rw macros.',
    content: contentMarkdown
  };

  window.WOW_BARROW_DEEPS_GUIDE_DATA = DATA;
  window.WOW_BARROW_DEEPS_GUIDE_ENTRY = GUIDE_ENTRY;

  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = [
      GUIDE_ENTRY,
      ...(window.WOW_TOOLS_DATA.guides || []).filter(g => g.id !== GUIDE_ENTRY.id)
    ];
  }
})();
