/**
 * World of Warcraft: Forever — The Barrow Deeps (10-Player) Raid Boss Guide Data
 * Pure data layer for the color-coded 10-man Barrow Deeps guide (all 5 open bosses as of Dec 11, 2026)
 * plus copy-ready Raid Leader /rw callout macros (all verified <= 255 characters).
 *
 * Sources (verified Dec 11, 2026 — Patch 1.60.1 post-Dec 10 hotfixes):
 *  - Wowhead Forever: Barrow Deeps Overview, Rewards & Dec 10 Hotfix Notes
 *  - Method.gg: WoW Forever Barrow Deeps Boss Guides (Dec 10–11, 2026)
 *  - Timesaver.gg: Patch 1.60.1 Raid Log Damage Shares & Wipe Diagnostics
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const DATA = {
    key: 'barrow-deeps',
    title: 'The Barrow Deeps (10-Player) — Complete Boss & Role Guide',
    asOf: 'December 14, 2026 · Patch 1.60.1 (Post-Dec 10–11 Tuning + Dec 14 Raid Loot Overhaul)',
    statusNote: '5 of 8 bosses are currently open and can be killed in any order. The final 3 bosses inside Vord\'anaar Prison remain sealed behind The Watchers reputation gate (Brooch of the Wardens).',
    quickFacts: [
      { label: 'Raid Size', value: '10 Players · Level 60', tone: 'gold' },
      { label: 'Open Bosses', value: '5 / 8 Available Now', tone: 'emerald' },
      { label: 'Attunement', value: 'None for First 5 Bosses', tone: 'sky' },
      { label: 'Weekly Reset', value: 'NA Tue 07:00 PST · EU Wed 04:00 GMT', tone: 'violet' }
    ],
    entrances: [
      { zone: 'Winterspring', coords: '/way 49.8 47.1', note: 'Watchers Quartermaster Nelanna Keeneye is nearby at /way 52.8 40.4' },
      { zone: 'Mount Hyjal', coords: '/way 70.0 62.0', note: 'Direct mountain entrance inside Hyjal' },
      { zone: 'Blackmaw Hold', coords: 'Portal behind final boss', note: 'Shortcut directly from a Blackmaw Hold clear' }
    ],
    prepChecklist: [
      {
        title: 'Flexible 10-Man Comp',
        tone: 'sky',
        text: 'Bring **1 Main Tank + 1 Off-Tank with a DPS off-spec + 2 Healers + 6 DPS**. Use **2 Tanks** on Chillhowl & Amethrax, and drop to **1 Tank / 7 DPS** on Khalith, Tangleclaw, and especially **Well of Sorrow** (4:00 hard enrage).'
      },
      {
        title: 'Mandatory Utility',
        tone: 'emerald',
        text: '**Poison Dispels** (Paladin / Druid / Shaman) are essential for Khalith\'s *Ruinous Blight* (60% of raid damage) & spider trash. **Reliable Slows** (Hamstring, Crippling Poison, Frostbolt) are required to kite Khalith.'
      },
      {
        title: 'No World Buffs · Bring Frost Res',
        tone: 'amber',
        text: '**World Buffs fall off** on zone-in—bring standard consumables (all stat elixirs now last **1 hr** as of Dec 11) & Hyjal flasks instead. Frost Resistance Aura/Totem + optional Tank FR pieces soften Well of Sorrow\'s *Hydraulic Press* & *Merciless Flood*.'
      },
      {
        title: 'Dec 10–11 Tuning & Dec 14 Loot Overhaul (LIVE)',
        tone: 'violet',
        text: 'All enemy melee damage **-25%**, boss nerfs across Chillhowl, Khalith, Amethrax, Tangleclaw & Well of Sorrow, plus the two portal-camp mobs outside Winterspring removed Dec 11. **Dec 14 Loot Overhaul NOW LIVE:** 42 Barrow Deeps drops upgraded — armor up to **iLvl 68**, weapons & shields to **iLvl 70** (e.g. *Hexcalibur* 67.1 DPS / 3.40s +13 Holy SP, *Strataspike* 67.1 DPS, *Blackmaw Chopper* 67.1 DPS, *Gallowsbough* +184 Heal / +61 SP / +1.5% Crit) with broad Hit/Crit/Expertise/SP stat buffs!'
      }
    ],
    recommendedOrder: [
      { num: 1, name: 'Chillhowl', anchor: 'sec-1-chillhowl', diff: '2/5', comp: '2T · 2H · 6D', theme: 'frost' },
      { num: 2, name: 'Khalith & Arrax', anchor: 'sec-2-khalith-the-dreadspinner-broodweaver-arrax', diff: '2/5', comp: '1T · 2H · 7D', theme: 'venom' },
      { num: 3, name: 'Amethrax', anchor: 'sec-3-amethrax', diff: '3/5', comp: '2T · 2H · 6D', theme: 'arcane' },
      { num: 4, name: 'Elder Tangleclaw', anchor: 'sec-4-elder-tangleclaw', diff: '3/5', comp: '1–2T · 2H · 6–7D', theme: 'nature' },
      { num: 5, name: 'Well of Sorrow', anchor: 'sec-5-well-of-sorrow', diff: '4/5', comp: '1T · 2H · 7D', theme: 'abyss' }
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
          '**Strict Repeatable Cycle:** `2× Geode Pulse` → `Amethyst Attunement` → `3× Crystal Breaker` → `Amethyst Expulsion` → Repeat.',
          '**Tank Against the Wall, Raid Behind:** Active tank puts their **back to the outer wall** facing Amethrax away from the raid; everyone else stays strictly **behind or flanking** him.',
          '**Rotate Clockwise on Every Crystal:** Both *Amethyst Attunement* and *Amethyst Expulsion* spawn a ticking **Unstable Amethyst** crystal. Move boss and raid **clockwise** out of its damage radius immediately—killing him before the perimeter fills is the soft enrage.',
          '**Never Enter the Frontal Cone:** *Crystal Breaker* deals huge frontal cone damage, heavy knockback, and wipes threat—only the soaking tank may ever stand in front.'
        ],
        roles: {
          tank: [
            '**Back to the Wall:** Stay pinned against the outer wall so *Crystal Breaker* knockback never punts you across the room or spins the boss.',
            '**3× Crystal Breaker Swap:** Each hit wipes threat and applies **Jagged Wounds** (+50% Breaker dmg for 20s). Keep the off-tank slightly to the side (out of the cone!). **Hit 1:** Tank A soaks → Tank B instant-taunts. **Hit 2:** Tank B soaks → Tank A instant-taunts. **Hit 3:** Tank A soaks with *Jagged Wounds*—**pop major defensives/externals!**',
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
          { symptom: 'Boss hits 4:00 enrage above 5% HP', fix: 'Switch to 1 Tank / 7 DPS and have Power Overwhelming carriers hold higher stacks before clearing.' }
        ]
      }
    ],
    lockedWing: {
      id: 'sec-locked-inner-sanctum-vord-anaar-prison',
      title: 'Locked Inner Sanctum: Vord\'anaar Prison (Bosses 6–8)',
      bosses: ['Del\'lynar Songwood', 'Ravus and Darlissa', 'Sonya Darkhallow (Final Boss)'],
      steps: [
        'Loot all **5 Corrupted Shards** from the 5 open bosses above and combine them into the **Corrupted Gemstone** (starts *Secret of the Barrow Deeps* with Thera Duskwhisper in Winterspring).',
        'Reach **Honored** with **The Watchers** (turn in **Unsullied Owl Statuettes** found inside the raid for +1,500 rep each) and buy **Intricate Filigree** (200g) from Quartermaster **Nelanna Keeneye** (`/way 52.8 40.4` Winterspring).',
        'Bring **Intricate Filigree**, **2 Arcanite Bars**, and **1 Greater Eternal Essence** to Thera Duskwhisper to forge the **Brooch of the Wardens** key.'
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
    'Water Elemental (4/5, 1T/2H/7D, strict 4:00 hard enrage). Tank must never leave melee range (prevents Violent Swell wipe). Spread 8+ yards for Power Overwhelming (free spells + 3% Haste per stack, 8-yd pulsing splash). Ride high stacks for DPS to beat the 4:00 enrage, and kill Corrupted Tears slightly spread out on reachable floor so carriers can step in green puddles to reset stacks. Pre-top for Merciless Flood and spot-heal instant Hydraulic Press (Frost Resistance helps).',
    '### Locked Inner Sanctum: Vord\'anaar Prison',
    'Bosses 6-8 (Del\'lynar Songwood, Ravus and Darlissa, Sonya Darkhallow) are sealed behind the Brooch of the Wardens + Honored with The Watchers (combine 5 Corrupted Shards into Corrupted Gemstone, farm Unsullied Owl Statuettes for rep, buy Intricate Filigree from Nelanna Keeneye + 2 Arcanite Bars + 1 Greater Eternal Essence).',
    '### Raid Leader Callout Macros',
    'Copy-and-paste /rw Raid Warning pre-pull briefings and live mid-fight callout macros for Chillhowl, Khalith & Broodweaver Arrax, Amethrax, Elder Tangleclaw, and Well of Sorrow.',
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
    title: 'The Barrow Deeps (10-Man) Boss Guide: Roles, Tactics & Raid Lead Macros',
    category: 'Dungeons & Raids',
    source: 'Wowhead · Method.gg · Timesaver Logs (Dec 11, 2026)',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/spell_frost_iceshock.jpg',
    summary: 'Complete color-coded 10-player boss guide for all 5 currently open Barrow Deeps encounters (post-Dec 10 hotfixes): overall fight plans, Tank / Healer / Melee / Ranged breakdowns, wipe diagnostics, Vord\'anaar unlock steps, and fold-out copy-paste Raid Leader /rw macros.',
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
