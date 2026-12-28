/**
 * World of Warcraft: Forever — Onyxia's Lair (40-Player) Structured Raid Guide Data
 * Pure data layer for the color-coded 40-man Onyxia's Lair guide (3 Phases + Dec 16 -33% Boss / -30% Add Nerfs)
 * plus copy-ready Raid Leader /rw, Tank, Healer, and DPS macros (all verified <= 255 characters).
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const DATA = {
    key: 'onyxia-lair',
    eyebrow: '🐉 40-PLAYER ENDGAME RAID',
    entrancesTitle: '🗺️ Onyxia\'s Lair Access & Attunement',
    title: 'Onyxia\'s Lair (40-Player) — Complete 3-Phase Role Guide & Macros',
    asOf: 'December 27, 2026 · Build 1.60.1.71619 (Post-Dec 16 Nerfs: -33% Boss HP · -30% Guards & Whelps)',
    statusNote: 'Onyxia\'s Lair (40-player) is LIVE with a 12-minute Enrage (extended Dec 10), Dec 14 Loot Overhaul (19 items buffed to iLvl 68–72 + 6 new Forever drops), and Dec 16 sweeping nerfs (-33% Onyxia HP, -30% Onyxian Lair Guard & Whelp HP). Every raider must carry the Drakefire Amulet.',
    quickFacts: [
      { label: 'Raid Size', value: '40 Players · Level 60', tone: 'gold' },
      { label: 'Dec 16 Tuning', value: '-33% Boss HP · -30% Adds', tone: 'emerald' },
      { label: 'Tier 1 Tokens', value: 'Tier 1 Helm Tokens (All Classes)', tone: 'sky' },
      { label: 'Attunement', value: 'Drakefire Amulet (In Bags)', tone: 'violet' }
    ],
    entrances: [
      { zone: 'Dustwallow Marsh', coords: '/way 52.8 76.2', note: 'Wyrmbog Cavern entrance — every player must carry Drakefire Amulet (does not need to be equipped)' },
      { zone: 'Tier 1 Helm Turn-In', coords: 'Loren Ravenlock (NPC #268155)', note: 'Redeem Harbinger / Sentinel / Warden Tier 1 Helm tokens' },
      { zone: 'Head of Onyxia Quest', coords: 'Stormwind / Orgrimmar', note: 'Rewards Onyxia Tooth Pendant, Dragonslayer\'s Signet, or Onyxia Blood Talisman' }
    ],
    prepChecklist: [
      {
        title: 'Recommended 40-Man Comp',
        tone: 'sky',
        text: 'Bring **2–3 Tanks** (1 Main Tank + 1–2 Off-Tanks for East/West whelp caves), **7–9 Healers**, and **28–30 DPS** with strong ranged burst to push Phase 2 (65% → 40%) fast after the Dec 16 **-33% HP** nerf.'
      },
      {
        title: 'Fear Counters Are Mandatory (P3)',
        tone: 'emerald',
        text: 'Assign **Priest Fear Ward** on the Main Tank, **Shaman Tremor Totems** in tank & melee groups, and **Warrior Berserker Rage** timed for *Bellowing Roar* so Onyxia never turns onto the raid during lava eruptions.'
      },
      {
        title: 'Fire Resistance & Classic Flasks',
        tone: 'amber',
        text: '**Main Tank:** 150–200 unbuffed Fire Res (250+ buffed with FR Aura/Totem). **Raid:** 60–100 buffed FR + **Greater Fire Protection Potions** pre-popped before Phase 2. *Note:* Hyjal Flasks do not work in Dustwallow Marsh — use Classic flasks (*Titans / Distilled Wisdom / Supreme Power*).'
      },
      {
        title: 'Dec 14–16 Overhauls (LIVE)',
        tone: 'violet',
        text: '**Dec 16 Nerfs:** Onyxia HP **-33%**, **Onyxian Lair Guards & Whelps HP -30%** (faster P2 push + safer cave clears!). **Dec 14 Loot Overhaul:** 19 drops upgraded to **iLvl 68–72** including *Matron\'s Call*, *Regent\'s Veil*, *Black Court Bindings*, *Sash of the Broodmother*, *Grips of Influence*, and *Bracers of Royal Authority*.'
      }
    ],
    recommendedOrder: [
      { num: 1, name: 'Phase 1: Ground (100–65%)', anchor: 'sec-1-onyxia-p1', diff: '2/5', comp: '1 MT · Wall Anchor', theme: 'frost' },
      { num: 2, name: 'Phase 2: Air & Whelps (65–40%)', anchor: 'sec-2-onyxia-p2', diff: '4/5', comp: 'Ranged Burn · 2 Caves', theme: 'arcane' },
      { num: 3, name: 'Phase 3: Ground & Fear (40–0%)', anchor: 'sec-3-onyxia-p3', diff: '3/5', comp: 'Fear Ward · Tremor', theme: 'abyss' }
    ],
    bosses: [
      {
        id: 'sec-1-onyxia-p1',
        order: 1,
        name: 'Phase 1: On the Ground (100% → 65%)',
        subtitle: 'North Wall Anchor · Wing Buffet Threat Drop · Zero Front/Tail Clips',
        theme: 'frost',
        icon: '🔥',
        difficulty: '2 / 5',
        comp: '1 Main Tank · Raid on Flanks',
        killTime: '1 – 2 mins',
        shard: 'No World Buffs · Clean Transition at 65%',
        damageProfile: 'Flame Breath (Frontal Cone) · Tail Sweep (Rear Knockback) · Wing Buffet (Threat Drop) · Cleave',
        overall: [
          '**Pin Onyxia North Facing the Back Wall:** Main Tank pulls Onyxia to the far north end facing straight into the wall; the entire raid splits cleanly on her **left and right flanks**.',
          '**Respect Wing Buffet Threat Drops:** *Wing Buffet* knocks the tank back and drops threat — hold big burst cooldowns for 3–5 seconds on pull so Onyxia never spins and *Flame Breaths* the raid.',
          '**Zero Tail Sweep Knockbacks:** Never cross behind her tail — *Tail Sweep* punts players straight into the East/West whelp egg pits, triggering an instant wipe wave.'
        ],
        roles: {
          tank: [
            'Establish clean threat against the far north wall facing straight away from the raid.',
            'Re-anchor immediately after every *Wing Buffet* knockback so her nose stays glued to the north wall.'
          ],
          healer: [
            'Keep the Main Tank topped through *Flame Breath* + melee swings and pre-shield before *Wing Buffet*.',
            'Stand on the flanks well clear of both her head and tail.'
          ],
          melee: [
            'Attack strictly between front and hind legs (mid-flank) — never creep past her shoulders (*Cleave*) or behind her tail (*Tail Sweep*).',
            'Watch threat after *Wing Buffet* and save burst cooldowns if nearing 65% lift-off.'
          ],
          ranged: [
            'Stand along the left/right mid-room walls and start spreading 10+ yards apart as she approaches **65% HP**.'
          ]
        },
        wipes: [
          { symptom: 'Raid wiped by Flame Breath at 95%', fix: 'DPS pulled aggro before MT anchored north or right after Wing Buffet threat drop.' },
          { symptom: 'Early whelp wave floods the room in P1', fix: 'Someone clipped behind Onyxia and got punted into the egg pit by Tail Sweep.' }
        ]
      },
      {
        id: 'sec-2-onyxia-p2',
        order: 2,
        name: 'Phase 2: Airborne, Deep Breath & Whelps (65% → 40%)',
        subtitle: 'Dec 16: -33% Boss HP & -30% Whelp HP · Spread 10yds · Dodge Deep Breath',
        theme: 'arcane',
        icon: '💨',
        difficulty: '4 / 5',
        comp: 'Ranged Burn Boss · Melee/OTs on Whelps',
        killTime: '1.5 – 3 mins',
        shard: 'Push 65% → 40% Before Second Deep Breath',
        damageProfile: 'Deep Breath (Lethal Center Sweep) · Fireball Splash + Threat Reset · East/West Onyxian Whelps (-30% HP)',
        overall: [
          '**Spread 10+ Yards Across the Floor:** *Fireball* splashes nearby teammates and resets threat — loose 10-yard spacing prevents chain deaths.',
          '**DODGE DEEP BREATH IMMEDIATELY:** When Onyxia emotes *"takes in a deep breath..."*, she flies to one edge and scorches the entire middle — **sprint perpendicular to the side walls** immediately!',
          '**Fast Whelp Control (-30% HP Dec 16):** Assign 1 Off-Tank + Melee/AoE squad to the East cave and 1 to the West cave. With the Dec 16 **-30% Whelp HP** and **-33% Onyxia HP** nerfs, strong ranged DPS can push her down to 40% in a single air cycle.'
        ],
        roles: {
          tank: [
            'Off-Tanks pick up East & West whelp waves cleanly at cave mouths so whelps never touch healers.',
            'Main Tank builds passive threat / prepares north-center pickup spot as Onyxia nears **42–40% HP**.'
          ],
          healer: [
            'Pop **Greater Fire Protection Potions**, spread 10+ yds, spot-heal *Fireball* targets, and dodge *Deep Breath* first before casting.'
          ],
          melee: [
            'Split into assigned East/West whelp squads to erase whelps (-30% HP Dec 16) while throwing ranged/bleeds onto Onyxia whenever she dips low.',
            'Stay clear of the center lane on *Deep Breath* emotes.'
          ],
          ranged: [
            'You carry Phase 2 — spread 10+ yds, pop cooldowns (Arcane/Fire Mages post-Dec 22 buffs shine here!), burn Onyxia from 65% to 40%, and move cleanly to the side walls on *Deep Breath*.'
          ]
        },
        wipes: [
          { symptom: 'Half the raid dies to Deep Breath', fix: 'Watch boss facing + emote and run perpendicular to the side walls immediately instead of finishing casts.' },
          { symptom: 'Healers overrun by whelps', fix: 'Assign dedicated East and West cave Off-Tanks + AoE melee/Mages.' }
        ]
      },
      {
        id: 'sec-3-onyxia-p3',
        order: 3,
        name: 'Phase 3: Landing, Bellowing Roar & Lava Cracks (40% → 0%)',
        subtitle: '5s Threat Hold · Fear Ward + Tremor Totem · Avoid Floor Eruptions',
        theme: 'abyss',
        icon: '🌋',
        difficulty: '3 / 5',
        comp: 'MT Fear Ward · Melee Tremor Totems',
        killTime: '2 – 3 mins',
        shard: 'Drops Tier 1 Helm Tokens + 6 New Forever Epics',
        damageProfile: 'Bellowing Roar (Raid Fear) · Lava Floor Eruptions · Flame Breath · Residual Whelps',
        overall: [
          '**Hold DPS for 5 Seconds on Landing:** Fireballs in Phase 2 scramble the threat table — let the Main Tank cleanly re-establish aggro and spin Onyxia back toward the north wall before resuming full DPS.',
          '**Counter Every Bellowing Roar:** Feared players run straight into erupting floor lava cracks. Keep **Fear Ward** on the Main Tank, **Tremor Totems** down in tank/melee groups, and Warriors ready with **Berserker Rage**.',
          '**Keep 1 Off-Tank on Stray Whelps:** Smaller whelp waves keep trickling out during Phase 3 — clean them up smoothly while executing Onyxia to 0%.'
        ],
        roles: {
          tank: [
            'Taunt/Snap Onyxia immediately on touchdown and turn her straight back into the north wall.',
            'Pre-use *Berserker Rage* or verify *Fear Ward* is active before every *Bellowing Roar*.'
          ],
          healer: [
            'Keep **Fear Ward** on cooldown on the Main Tank; position tank healers cleanly so fears never break line-of-sight.',
            'Top players clipped by floor lava cracks immediately after *Bellowing Roar*.'
          ],
          melee: [
            'Wait 5 seconds on landing for threat settle, keep *Tremor Totems* refreshed, avoid lava cracks, and execute cleanly from her flanks.'
          ],
          ranged: [
            'Hold DPS 5 seconds on landing, watch lava floor cracks, clear any stray whelps, and burn Onyxia cleanly before the 12-minute Enrage.'
          ]
        },
        wipes: [
          { symptom: 'Onyxia lands and Flame Breaths the raid', fix: 'DPS hit her during landing before MT rebuilt threat after P2 Fireball resets.' },
          { symptom: 'MT feared into raid / lava wipe', fix: 'Maintain Fear Ward + Tremor Totem + Berserker Rage rotation on every Bellowing Roar.' }
        ]
      }
    ],
    macroGroups: [
      {
        boss: 'Onyxia\'s Lair (40-Man) — Raid Leader /rw',
        icon: '🐉',
        theme: 'abyss',
        macros: [
          {
            id: 'ony-rl-p1',
            label: 'Phase 1 — Pull & Positioning (/rw)',
            code: '/rw ONYXIA P1 (100-65%): MT pins NORTH facing wall! Raid split LEFT/RIGHT flanks — NEVER stand in front (Breath) or behind tail (Whelp Pit)! Hold burst 5s after Wing Buffet!'
          },
          {
            id: 'ony-rl-p2',
            label: 'Phase 2 — Lift-Off & Deep Breath (/rw)',
            code: '/rw PHASE 2 (65-40%)! Pop GFPP! Ranged SPREAD 10yds & burn boss (-33% HP)! Melee/OTs split East/West whelp caves (-30% HP)! RUN TO SIDE WALLS ON DEEP BREATH!'
          },
          {
            id: 'ony-rl-p3',
            label: 'Phase 3 — Landing & Bellowing Roar (/rw)',
            code: '/rw PHASE 3 LANDING (40-0%)! HOLD DPS 5s for MT threat! Priests Fear Ward MT — Shamans drop Tremor Totems — Dodge floor lava cracks — Finish her!'
          }
        ]
      }
    ],
    tankMacroGroups: [
      {
        boss: 'Onyxia Tank Anti-Fear & Snap Macros',
        icon: '🛡️',
        theme: 'frost',
        macros: [
          {
            id: 'ony-tank-fear',
            label: 'Warrior — Berserker Rage Anti-Fear + Stance Return',
            code: '#showtooltip Berserker Rage\n/cast Berserker Stance\n/cast Berserker Rage\n/cast Defensive Stance'
          }
        ]
      }
    ],
    healerMacroGroups: [
      {
        boss: 'Onyxia Healer Fear Ward & Emergency Macros',
        icon: '💚',
        theme: 'nature',
        macros: [
          {
            id: 'ony-heal-fw',
            label: 'Priest — Mouseover / Focus Fear Ward',
            code: '#showtooltip Fear Ward\n/cast [@mouseover,help,nodead][@focus,help,nodead][] Fear Ward'
          }
        ]
      }
    ],
    dpsMacroGroups: [
      {
        boss: 'Onyxia DPS Whelp & Boss Target Macros',
        icon: '⚔️',
        theme: 'arcane',
        macros: [
          {
            id: 'ony-dps-whelp',
            label: 'Snap Nearest Onyxian Whelp',
            code: '/targetexact Onyxian Whelp\n/startattack'
          }
        ]
      }
    ]
  };

  window.WOW_ONYXIA_LAIR_GUIDE_DATA = DATA;
})();
