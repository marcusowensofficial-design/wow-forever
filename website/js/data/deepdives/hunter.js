/**
 * World of Warcraft: Forever - Hunter Class Deep Dive Dataset
 * Primary Source: Sodapoppin video "Hunter Gets Some Big Changes in WoW Forever" (beta) — talent values re-checked against live build 1.60.1.71037 and hotfixes through Nov 22, 2026
 */

if (typeof window !== 'undefined' && window.WOW_FOREVER_DATA) {
  if (!window.WOW_FOREVER_DATA.classDeepDives) window.WOW_FOREVER_DATA.classDeepDives = {};
  window.WOW_FOREVER_DATA.classDeepDives.hunter = {
  "id": "hunter",
  "name": "Hunter",
  "icon": "🏹",
  "color": "#ABD473",
  "role": "Ranged / Melee DPS",
  "specs": "Survival (Melee/Traps) • Marksmanship (Ranged/Lone Wolf) • Beast Mastery (Pets/Hawks)",
  "hasData": true,
  "videoTitle": "Sodapoppin: Hunter Gets Some Big Changes in WoW Forever",
  "videoUrl": "https://www.youtube.com/watch?v=9RdIJQQpggM&t=449s",
  "sourceAttribution": "Sodapoppin video \"Hunter Gets Some Big Changes in WoW Forever\" (beta) — talent values re-checked against live build 1.60.1.71037 and hotfixes through Nov 22, 2026",
  "coreRules": [
    {
      "title": "Pet Ability Retention Fixed",
      "status": "verified",
      "statusLabel": "Beta Change (Oct 2026)",
      "badge": "Pet Mechanics Fix",
      "desc": "Resolved the critical bug where tamed pets spontaneously forgot trained abilities (Bite, Claw, Dash, Growl) upon zoning into instanced dungeons or being dismissed."
    },
    {
      "title": "Aggressive Pet Stance Restored",
      "status": "verified",
      "statusLabel": "Beta Change (Oct 2026)",
      "badge": "Pet UI Restoration",
      "desc": "Aggressive Stance has been officially restored to the Hunter pet action bar and spellbook, giving pet commanders full tactical autonomy in outdoor combat."
    },
    {
      "title": "In-Combat Freezing Trap",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Major QoL",
      "desc": "Hunters can now drop Freezing Trap directly while in combat. The cumbersome macro requirement of Feign Death -> Drop Combat -> Place Trap is completely eliminated, dramatically smoothing PvP and dungeon crowd control."
    },
    {
      "title": "8-Yard Dead Zone Retained",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Classic Pillar",
      "desc": "The classic 8-yard dead zone (where neither ranged shots nor melee attacks can occur without adjusting distance) is retained to preserve classic spacing tactics and PvP counterplay."
    },
    {
      "title": "Disengage as Threat Reduction",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Classic Mechanic",
      "desc": "Disengage remains a melee threat-reduction tool rather than modern retail's backward acrobatics leap. Hunters must manage positioning rather than relying on an instant escape button."
    },
    {
      "title": "Ammunition & Quivers Still Required",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Authenticity",
      "desc": "Physical ammunition (arrows and bullets) and quivers/ammo pouches remain in full effect. Heavy quivers and arrow counts were clearly visible in the inventory during the demo, retaining Hunter RPG flavor."
    },
    {
      "title": "Dual Active Trap Limit (Fire & Ice) & AP Scaling",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Balance Rule",
      "desc": "Hunters may now have 1 active Fire Trap (Immolation, Explosive) and 1 active Ice Trap (Freezing, Frost) simultaneously (was 1 trap among all types). Additionally, Fire traps now scale dynamically with Attack Power."
    },
    {
      "title": "Direct Pet Movement Command",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Micro Control",
      "desc": "Hunters can directly command pets to move to a designated target location on the ground, allowing precise pre-pull placement, line-of-sight baiting, and trap routing."
    },
    {
      "title": "Dedicated Reagent Bag Slot",
      "status": "verified",
      "statusLabel": "Reported in Beta",
      "badge": "Inventory QoL",
      "desc": "An additional dedicated reagent bag slot is visible in the character inventory, freeing up general container space for adventuring gear and ammunition."
    },
    {
      "title": "Aimed Shot Baseline in WoW Forever",
      "status": "exclusive",
      "statusLabel": "✦ Forever Exclusive",
      "badge": "Baseline Rework",
      "desc": "Aimed Shot is granted as a baseline hunter ability rather than locking up talent points, while the Marksmanship tree provides deep damage multipliers and cast enhancements."
    },
    {
      "title": "Native Cooldown Manager: Hunter Essentials",
      "status": "verified",
      "statusLabel": "Reported in Beta (Oct 8)",
      "badge": "Native UI & Edit Mode",
      "desc": "Expanded in Beta Build 1.60.1.70425 directly in default HUD Edit Mode. Rotational Spells Tracked: Aimed Shot (6s), Arcane Shot (6s), Multi-Shot (10s), Strider Kick (8s melee strike), Mongoose Bite (5s dodge proc), and Concussive Shot (12s). Major Defensives & Bursts: Bestial Wrath (2m), Rapid Fire (3m), Deterrence (5m), Feign Death (30s), Intimidation (1m), Scatter Shot (30s), and shared Trap cooldowns (30s). Active Procs & Buffs: Lock and Load procs, Pet Frenzy stacks (1–5), Improved Aspect of the Hawk haste buff, and Aspect state monitoring."
    }
  ],
  "survival": {
    "title": "Survival: The Melee & Trap Vanguard",
    "tagline": "A fully realized melee brawler specializing in traps, parry counter-attacks, bleeds, and dual-wielding",
    "talents": [
      {
        "name": "Strider Kick",
        "type": "New Melee Active Ability",
        "cast": "Instant",
        "cd": "8 sec Cooldown",
        "cost": "Low Mana",
        "status": "verified",
        "desc": "A brand new rotational melee strike dealing 100% weapon damage on an 8-second cooldown (shares a cooldown with Aimed Shot and Multi-Shot since the Dec 4 hotfix). Fills a major gap in the Melee Hunter's active button rotation."
      },
      {
        "name": "Lacerating Strikes",
        "type": "Talent Enhancement",
        "cast": "Passive",
        "status": "verified",
        "desc": "Your Mongoose Bite also causes the target to Bleed for damage equal to 40% of the damage done by Mongoose Bite over 21 sec"
      },
      {
        "name": "Counterattack",
        "type": "Reactive Melee Strike",
        "cast": "Instant",
        "cd": "5 sec Cooldown",
        "status": "verified",
        "desc": "Becomes available immediately after parrying a melee attack. Deals full weapon damage and immobilizes the target for 5 seconds."
      },
      {
        "name": "Deflection",
        "type": "Defensive Passive",
        "cast": "Passive (5 Ranks)",
        "status": "verified",
        "desc": "Increases your Parry chance by 5%. (at 5/5; rank 1: 1%)"
      },
      {
        "name": "Deterrence",
        "type": "Defensive Cooldown",
        "cast": "Instant",
        "cd": "5 min Cooldown",
        "duration": "10 sec Duration",
        "status": "verified",
        "desc": "When activated, increases your Dodge and Parry chance by 25% for 10 seconds. Essential emergency survival button against melee burst."
      },
      {
        "name": "Improved Wing Clip",
        "type": "Utility Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "Gives your Wing Clip ability a 20% chance to immobilize the target for 5 sec. (at 3/3)"
      },
      {
        "name": "Clever Traps",
        "type": "Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "Increases the duration of Freezing and Frost trap effects by 30% and the damage of Immolation and Explosive trap effects by 30%. (at 2/2)"
      },
      {
        "name": "Predator's Edge",
        "type": "Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "Increases your melee ability critical strike damage by 30% and your Off Hand weapon damage by 50%. (at 5/5)"
      },
    ]
  },
  "marksmanship": {
    "title": "Marksmanship: Precision Sniper & Lone Wolf",
    "tagline": "Devastating ranged burst from maximum distance, featuring pet-free Lone Wolf playstyles and high-impact shots",
    "talents": [
      {
        "name": "Lone Wolf",
        "type": "Playstyle Keystone",
        "cast": "Passive",
        "status": "verified",
        "desc": "Increases all attack damage by 15% (adjusted from 20% in the Dec 4 hotfix) whenever the Hunter has no active pet. Enables a dedicated pet-free sniper fantasy without losing combat throughput."
      },
      {
        "name": "Sniper Shot",
        "type": "Capstone Ranged Shot",
        "cast": "4.0 sec Cast",
        "cd": "15 sec Cooldown",
        "range": "35–41 Yards",
        "status": "verified",
        "desc": "A devastating high-caliber shot providing massive ranged bonus damage (+320/+450/+590) and extending the range of your next 3 shots by 10 yards. Punishing 4-second cast time rewarded with catastrophic burst."
      },
      {
        "name": "Scatter Shot",
        "type": "Ranged Disorient",
        "cast": "Instant",
        "cd": "30 sec Cooldown",
        "range": "15 Yards",
        "duration": "4 sec Disorient",
        "status": "verified",
        "desc": "Short-range shot that deals 50% weapon damage and disorients the target for 4 seconds. Any damage taken breaks the effect."
      },
      {
        "name": "Improved Stings",
        "type": "Talent Cluster",
        "cast": "Passive",
        "status": "verified",
        "desc": "Increases the damage of your Serpent Sting ability by 20%, reduces the cooldown of your Viper Sting ability by 6 sec, and increases the duration of your Scorpid Sting ability by 45 sec. (at 3/3)"
      },
      {
        "name": "Rapid Recuperation",
        "type": "Regeneration Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "Afflicting a target with Serpent Sting allows 50% of your Mana Regeneration to continue while casting for 15 sec, increased to 100% when Rapid Killing is consumed. (at 2/2)"
      },
      {
        "name": "Barrage",
        "type": "Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "Increases the damage done by your Multi-Shot, Aimed Shot, and Volley abilities by 15%. (at 3/3)"
      }
    ]
  },
  "beastMastery": {
    "title": "Beast Mastery: Beast Commander",
    "tagline": "Unleash untamed wildlife, dual hawks, enraged predators, and lethal haste procs",
    "talents": [
      {
        "name": "Summon Hawk",
        "type": "Active Companion Spell",
        "cast": "Instant",
        "duration": "18 sec Duration",
        "cd": "Shares Cooldown with Arcane Shot",
        "status": "verified",
        "desc": "Calls down a loyal hawk to relentlessly attack your current target for 18 seconds. Up to two hawks can be active simultaneously, sharing a cooldown with Arcane Shot."
      },
      {
        "name": "Deadly Aspects",
        "type": "Aspect Enhancement",
        "cast": "Passive Proc",
        "status": "verified",
        "desc": "While Aspect of the Hawk is active, Auto Shot has a 10% chance of increasing ranged attack speed by 30% for 12 sec. While Aspect of the Beast is active, all melee auto attacks have a 10% chance of increasing melee attack speed by 30% for 12 sec. (at 5/5)"
      },
      {
        "name": "Deadly Aspects",
        "type": "Aspect Enhancement",
        "cast": "Passive Proc",
        "status": "verified",
        "desc": "While Aspect of the Hawk is active, Auto Shot has a 10% chance of increasing ranged attack speed by 30% for 12 sec. While Aspect of the Beast is active, all melee auto attacks have a 10% chance of increasing melee attack speed by 30% for 12 sec. (at 5/5)"
      },
      {
        "name": "Bestial Wrath",
        "type": "Signature Cooldown",
        "cast": "Instant",
        "cd": "2 min Cooldown",
        "duration": "18 sec Duration",
        "status": "verified",
        "desc": "Send your pet into a rage causing 50% additional damage for 18 sec. While enraged, the beast does not feel pity or remorse or fear and it cannot be stopped unless killed."
      },
      {
        "name": "Intimidation",
        "type": "Control Cooldown",
        "cast": "Instant",
        "cd": "1 min Cooldown",
        "status": "verified",
        "desc": "Command your pet to Stun the target for 3 sec on its next successful attack, which also gains 100% increased critical strike chance. Generates high threat."
      },
      {
        "name": "Entrapment",
        "type": "Talent",
        "cast": "Passive",
        "status": "verified",
        "desc": "When your traps are triggered, all affected targets are Entrapped, preventing them from moving for 5 sec. (at 5/5)"
      },
    ]
  },
  "meleeToolkit": [
    {
      "name": "Aspect of the Beast",
      "status": "verified",
      "desc": "Makes the Hunter untrackable on the minimap and adds a flat +50 melee attack power bonus, serving as the default stance for melee combat."
    },
    {
      "name": "Raptor Strike",
      "status": "verified",
      "desc": "Operates on a 6-second cooldown (queue-on-next-melee), delivering strong physical damage with your main-hand weapon."
    },
    {
      "name": "Mend Pet",
      "status": "verified",
      "desc": "Requires channeling and heals the pet for a fixed amount per tick rather than modern percentage-based scaling."
    }
  ],
  "racialSynergies": {
    "taurenDemo": {
      "title": "Sodapoppin's Tauren Hands-On Demo Findings",
      "subtitle": "Forensic testing of Tauren racials in the BlizzCon 2026 early access demo",
      "items": [
        {
          "name": "Plains Running Speed Ramp",
          "status": "verified",
          "statusLabel": "Reported in Beta",
          "desc": "Plains Running grants 2% movement speed per stack while continually moving outdoors, up to a maximum increase of 60%. Mounted movement speed bonus removed. Requires moving a minimum distance per second to maintain; stutter-stepping no longer maintains the effect."
        },
        {
          "name": "Plains Running vs. Aspect of the Cheetah",
          "status": "demo",
          "statusLabel": "🎙️ Sodapoppin Demo Finding",
          "desc": "The test confirmed Plains Running does NOT stack with Aspect of the Cheetah. Displayed movement speed remained strictly capped at the expected maximum increase."
        },
        {
          "name": "Anti-Exploit: Displacement Verification",
          "status": "verified",
          "statusLabel": "Reported in Beta",
          "desc": "Autorunning into walls does not generate stacks, and a minimum displacement per second is enforced to prevent micro-stutter exploits."
        },
        {
          "name": "War Stomp",
          "status": "verified",
          "statusLabel": "Reported in Beta",
          "desc": "Instant AoE stun that affects up to 5 enemies for 2 seconds with an 8-yard radius on a reduced 90-second cooldown (was 2 minutes)."
        },
        {
          "name": "Tauren Endurance",
          "status": "verified",
          "statusLabel": "Reported in Beta",
          "desc": "Grants +5% total Health (critical damage and hit chance modifiers removed)."
        },
        {
          "name": "Tauren Cultivation",
          "status": "verified",
          "statusLabel": "Reported in Beta",
          "desc": "Cooldown reduced to 15 minutes (was 60 minutes). Allows gathering duplicate herb resources from cultivated nodes; picking wild herb nodes still requires Herbalism."
        }
      ]
    },
    "newRaces": [
      {
        "race": "Human Hunter",
        "faction": "Alliance",
        "badge": "✦ New in Forever",
        "desc": "Royal gamekeepers and marksmen of Elwynn Forest and Westfall. Gains Perception (stealth detection), The Human Spirit (+10% Spirit for mana regen), Ruthless (+1% Crit), and Diplomacy (+10% reputation)."
      },
      {
        "race": "The Skyborne Hunter",
        "faction": "Both Factions",
        "badge": "✦ New Playable Race",
        "desc": "Wind-guided archers and cloud-falcon tamers from Zephras Isle. Gains Walk on Air (glide), Read Leyline (+50% regen; +100% when Attuned), Wind Blessed (+2% Haste across melee/ranged/spells), and Elemental Insight (+5% damage to Elementals)."
      }
    ]
  },
  "forensicMatrix": [
    {
      "feature": "In-Combat Freezing Trap",
      "category": "Core Mechanics",
      "details": "Can drop Freezing Trap while in combat; no Feign Death required",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Demo & Beta Build 1.15.8"
    },
    {
      "feature": "8-Yard Dead Zone",
      "category": "Core Mechanics",
      "details": "Dead zone retained between 5 and 8 yards",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Hands-On Demo"
    },
    {
      "feature": "Strider Kick",
      "category": "Survival (Melee)",
      "details": "Instant melee attack, 100% weapon damage, 8s cooldown (shares CD with Aimed Shot & Multi-Shot)",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Demo & Talent Tree Datamining"
    },
    {
      "feature": "Lacerating Strikes",
      "category": "Survival (Melee)",
      "details": "21-second bleed equal to 40% of Mongoose Bite damage",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Hands-On Demo"
    },
    {
      "feature": "Melee Dual-Wield / Crit",
      "category": "Survival (Melee)",
      "details": "+30% melee crit damage, +50% off-hand weapon damage",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Hands-On Demo"
    },
    {
      "feature": "Lone Wolf",
      "category": "Marksmanship",
      "details": "+15% all attack damage when no active pet is summoned (adjusted from 20% on Dec 4)",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Demo & Icy-Veins Talent Calculator"
    },
    {
      "feature": "Sniper Shot",
      "category": "Marksmanship",
      "details": "4.0s cast, 15s cooldown high-impact burst shot",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Hands-On Demo"
    },
    {
      "feature": "Summon Hawk",
      "category": "Beast Mastery",
      "details": "Summons hawk for 18s (max 2), shares cooldown with Arcane Shot",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Hands-On Demo"
    },
    {
      "feature": "Plains Running Speed Ramp",
      "category": "Tauren Racials",
      "details": "2% speed per stack up to 60% with displacement check; mounted speed removed",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Beta Patch Build 1.60.1.70425"
    },
    {
      "feature": "Dual Active Trap Limit (Fire & Ice)",
      "category": "Core Mechanics",
      "details": "1 Fire Trap + 1 Ice Trap active simultaneously; Fire traps scale with AP",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Beta Patch Build 1.60.1.70425"
    },
    {
      "feature": "Auto Shot Stand-Still Rule",
      "category": "Core Mechanics",
      "details": "Requires standing still for 0.5s before shooting; continues while casting Aimed Shot",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Beta Patch Build 1.60.1.70425"
    },
    {
      "feature": "Tauren Herb Duplication",
      "category": "Tauren Racials",
      "details": "Cultivation 15m CD; picking wild herb nodes still requires Herbalism",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Beta Patch Build 1.60.1.70425"
    },
    {
      "feature": "Aimed Shot Baseline",
      "category": "WoW Forever Rework",
      "details": "Aimed Shot is baseline for all Hunters in WoW Forever",
      "status": "✦ WoW Forever Exclusive",
      "statusType": "exclusive",
      "source": "Blizzard Systems Dispatch & Beta Build"
    },
    {
      "feature": "Dedicated Reagent Bag",
      "category": "Inventory Systems",
      "details": "Extra 6th bag slot purely for reagents and tradeskill items",
      "status": "Verified Live (1.60.1)",
      "statusType": "verified",
      "source": "Sodapoppin Demo & Blizzard QoL Notes"
    }
  ],
  "subTabs": [
    {
      "id": "overview",
      "label": "Full Dossier",
      "icon": "📑"
    },
    {
      "id": "core",
      "label": "Core Rules & QoL",
      "icon": "📜"
    },
    {
      "id": "betaBuilds",
      "label": "Level 20 & 30 Builds",
      "icon": "⚡"
    },
    {
      "id": "survival",
      "label": "Survival Melee",
      "icon": "⚔️"
    },
    {
      "id": "marksmanship",
      "label": "Marksmanship Sniper",
      "icon": "🏹"
    },
    {
      "id": "beastmastery",
      "label": "Beast Mastery",
      "icon": "🐾"
    },
    {
      "id": "pets",
      "label": "Pet Stable & 520 Beasts",
      "icon": "🐾"
    },
    {
      "id": "petchanges",
      "label": "What Changed for Pets",
      "icon": "⚡"
    },
    {
      "id": "tauren",
      "label": "Tauren Testing & Races",
      "icon": "🐂"
    },
    {
      "id": "matrix",
      "label": "Verification Matrix",
      "icon": "🔬"
    }
  ],
  "betaBuilds": {
    "season": "Season 1 · Live (Build 1.60.1.71619)",
    "levelCap": 30,
    "talentPointsTotal": 21,
    "legacyPointsNotice": "Legacy Milestones allow up to +5 additional points at Level 30 (26 total points).",
    "level20": {
      "levelCap": 20,
      "talentPointsTotal": 11,
      "legacyPointsNotice": "Legacy Milestones allow up to +2 to +5 additional points at Level 20.",
      "specs": [
        {
          "specId": "survival",
          "name": "Survival (Melee Vanguard)",
          "icon": "⚔️",
          "role": "Melee DPS & Trapper",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/--500501",
          "tagline": "High-sustain melee brawler exploiting Strider Kick, Mongoose Bite bleed stacking, and in-combat traps.",
          "statPriority": "Agility > Melee Attack Power > Stamina > Hit",
          "bestWeapon": "Two-Handed Axe/Mace or Dual-Wield (Smite's Mighty Hammer / Cruel Barb)",
          "talents": [
            { "name": "Improved Tracking", "points": "5/5", "tree": "Survival (Tier 1)", "desc": "While tracking Beasts, Demons, Dragonkin, Elementals, Giants, Humanoids, or Undead, all damage you deal to the tracked creature type is increased by 5%." },
            { "name": "Savage Strikes", "points": "5/5", "tree": "Survival (Tier 2)", "desc": "Increases the critical strike chance of all your melee abilities by 4%. (at 2/2; rank 1: 2%)" },
            { "name": "Deflection", "points": "1/5", "tree": "Survival (Tier 2)", "desc": "Increases parry chance by 1%, setting up Mongoose Bite and Counterattack procs." }
          ],
          "legacyNotes": "Use bonus points from the Legacy Talented perk to max 5/5 Deflection and unlock Counterattack (5-sec root & physical burst).",
          "rotation": [
            { "label": "Opener", "desc": "Drop Freezing Trap in-combat directly beneath target -> Wing Clip to establish melee supremacy." },
            { "label": "Core Melee Loop", "desc": "Raptor Strike on cooldown -> Strider Kick (instant 100% weapon dmg) -> Mongoose Bite immediately on parry." },
            { "label": "Bleed Upkeep", "desc": "Mongoose Bite applies a 21-second bleed equal to 40% damage dealt; maintain bleed on elites." },
            { "label": "AoE Engagements", "desc": "Explosive Trap into Immolation Trap weave while cleaving with Carve/Raptor." }
          ],
          "bisGear": [
            { "slot": "Two-Hand Weapon", "item": "Smite's Mighty Hammer", "source": "Deadmines (Mr. Smite)", "stats": "+11 Strength, 19.8 DPS" },
            { "slot": "Main Hand (Dual-Wield)", "item": "Cruel Barb", "source": "Deadmines (Edwin VanCleef)", "stats": "+12 Attack Power, 18.2 DPS" },
            { "slot": "Off Hand", "item": "Wingblade", "source": "Wailing Caverns (Leaders Quest)", "stats": "+5 Agi, +2 Sta, 14.1 DPS" },
            { "slot": "Chest", "item": "Mutant Scale Breastplate", "source": "Wailing Caverns (Deviate Faerie)", "stats": "+9 Agility, +4 Stamina" },
            { "slot": "Ranged", "item": "Venomstrike", "source": "Wailing Caverns (Lord Cobrahn)", "stats": "12.3 DPS, Chance on Hit: 31-45 Poison" }
          ],
          "campingPerk": {
            "name": "Fish Bowl (Fishing camp object)",
            "desc": "Craft a Fish Bowl."
          },
          "classQuestNote": "Level 20 Hunter unlocks Aspect of the Cheetah and Dual-Wielding trainer quest, enabling double 1-handed weapons."
        },
        {
          "specId": "marksmanship",
          "name": "Marksmanship (Sniper)",
          "icon": "🏹",
          "role": "Ranged Physical DPS",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/-505001",
          "tagline": "Devastating single-target ranged burst opening with baseline Aimed Shot and tight auto-shot clipping.",
          "statPriority": "Agility > Ranged AP > Intellect > Stamina",
          "bestWeapon": "Bow or Gun (Venomstrike / Dwarven Blunderbuss)",
          "talents": [
            { "name": "Efficiency", "points": "5/5", "tree": "Marksmanship (Tier 1)", "desc": "Reduces the Mana cost of your Shots, Stings, and melee abilities by 15%." },
            { "name": "Lethal Attacks", "points": "5/5", "tree": "Marksmanship (Tier 2)", "desc": "Increases your critical strike chance with all attacks by 5%. (at 5/5)" },
          ],
          "legacyNotes": "Extra points from the Legacy Talented perk unlock 5/5 Improved Arcane Shot and Mortal Shots (+30% ranged crit damage).",
          "rotation": [
            { "label": "Opener", "desc": "Hunter's Mark -> baseline Aimed Shot cast from 35 yards -> Serpent Sting." },
            { "label": "Rotational Cycle", "desc": "Auto Shot swing timer clipping -> Arcane Shot -> Multi-Shot on cooldown." },
            { "label": "Dead-Zone Management", "desc": "Concussive Shot to snare approaching enemies; drop Frost Trap if breached." }
          ],
          "bisGear": [
            { "slot": "Ranged Weapon", "item": "Venomstrike", "source": "Wailing Caverns (Lord Cobrahn)", "stats": "12.3 DPS, Nature Proc" },
            { "slot": "Ranged (Alt)", "item": "Dwarven Mountaineer Blunderbuss", "source": "Hall of Thanes (Ironforge)", "stats": "+4 Agility, 13.0 DPS" },
            { "slot": "Gloves", "item": "Cobrahn's Grasp", "source": "Wailing Caverns (Lord Cobrahn)", "stats": "+6 Agility, +3 Stamina" },
            { "slot": "Legs", "item": "Chausses of Westfall", "source": "Deadmines (Defias Quest)", "stats": "+11 Agility, +5 Stamina" }
          ],
          "campingPerk": {
            "name": "Camp Chair (Skinning camp object)",
            "desc": "Craft a Camp Chair."
          },
          "classQuestNote": "Level 20 Hunter unlocks Tranquilizing Shot preview and upgraded Heavy Quivers (+12% Ranged Attack Speed)."
        },
        {
          "specId": "beastmastery",
          "name": "Beast Mastery (Pet Commander)",
          "icon": "🐾",
          "role": "Ranged DPS / Solo Tanking",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/500501",
          "tagline": "Unbreakable solo survivability through hardened pets with direct ground-placement command.",
          "statPriority": "Agility > Stamina > Spirit",
          "bestWeapon": "Bow / Polearm with Pet Support Stats",
          "talents": [
            { "name": "Endurance Training", "points": "5/5", "tree": "Beast Mastery (Tier 1)", "desc": "Increases the Health and Armor of your pets by 15%." },
            { "name": "Thick Hide", "points": "5/5", "tree": "Beast Mastery (Tier 2)", "desc": "Increases the armor rating of your pets by 30%, holding dungeon trash effortlessly." },
            { "name": "Bestial Swiftness", "points": "1/1", "tree": "Beast Mastery (Tier 3)", "desc": "Increases outdoor movement speed of your pets by 30%." }
          ],
          "legacyNotes": "Extra points from the Legacy Talented perk push towards Unleashed Fury (+20% pet damage) and Ferocity (+15% pet crit).",
          "rotation": [
            { "label": "Pull", "desc": "Direct pet ground-click command into pack -> Hunter's Mark -> Growl." },
            { "label": "Sustained DPS", "desc": "Auto Shot -> Serpent Sting -> keep Mend Pet rolling to sustain pet tanking." }
          ],
          "bisGear": [
            { "slot": "Chest", "item": "Armor of the Fang (3-Piece)", "source": "Wailing Caverns (Fang Bosses)", "stats": "+20 Attack Power bonus" },
            { "slot": "Boots", "item": "Footpads of the Fang", "source": "Wailing Caverns (Lord Pythas)", "stats": "+4 Agi, +4 Sta, +4 Int" }
          ],
          "campingPerk": {
            "name": "Fish Bowl (Fishing camp object)",
            "desc": "Craft a Fish Bowl."
          },
          "classQuestNote": "Level 20 Beast Mastery quest unlocks Summon Hawk (aerial scout & blind utility) and Call Pet slot 2."
        }
      ]
    },
    "level30": {
      "levelCap": 30,
      "talentPointsTotal": 21,
      "legacyPointsNotice": "Legacy Milestones allow up to +5 additional points at Level 30 (26 total points).",
      "specs": [
        {
          "specId": "survival",
          "name": "Survival (Melee Counterattack & Bleed Vanguard)",
          "icon": "⚔️",
          "role": "Melee Agility DPS & Combat Trapper",
          "buildUrl": "/talents/hunter?b=--0550032311010221&l=30&tl=5",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/--0550032311010221",
          "tagline": "Unprecedented melee dominance with Counterattack (5s root on parry), +4% melee ability crit (Savage Strikes), Mongoose Bite rolling bleeds, and in-combat Freezing Trap drops.",
          "statPriority": "Agility > Melee Attack Power > Stamina > Melee Hit",
          "bestWeapon": "Corpsemaker (RFK) / Strike of the Hydra (BFD) / Outlaw Sabre + Cruel Barb",
          "talents": [
            { "name": "Deflection", "points": "5/5", "tree": "Survival (Tier 1)", "desc": "Increases your Parry chance by 5%, setting up Counterattack and reactive strikes." },
            { "name": "Entrapment", "points": "5/5", "tree": "Survival (Tier 2)", "desc": "When your traps are triggered, all affected targets are Entrapped, preventing them from moving for 5 sec." },
            { "name": "Improved Wing Clip", "points": "3/3", "tree": "Survival (Tier 2)", "desc": "Gives your Wing Clip ability a 20% chance to immobilize the target for 5 sec." },
            { "name": "Clever Traps", "points": "2/2", "tree": "Survival (Tier 3)", "desc": "Increases the duration of Freezing and Frost Traps by 30% and trap damage by 30%." },
            { "name": "Surefooted", "points": "3/3", "tree": "Survival (Tier 3)", "desc": "Increases your hit chance by 3% and reduces the duration of movement impairing effects on you by 30%." },
            { "name": "Deterrence", "points": "1/1", "tree": "Survival (Tier 3 Keystone)", "desc": "When activated, increases your Dodge and Parry chance by 25% for 10 sec." },
            { "name": "Counterattack", "points": "1/1", "tree": "Survival (Tier 4 Keystone)", "desc": "A strike that becomes active after parrying an attack. Deals physical damage and immobilizes for 5 sec." },
            { "name": "Strider Kick", "points": "1/1", "tree": "Survival (Tier 5 Keystone)", "desc": "Instant rotational melee strike dealing 100% weapon damage on an 8s cooldown." }
          ],
          "legacyNotes": "Extra points from the Legacy Talented perk unlock Survivalist (+10% total health) and Killer Instinct (+3% all crit chance).",
          "rotation": [
            { "label": "Trap Opener", "desc": "Drop Freezing Trap in-combat directly beneath target -> Wing Clip to lock them into melee range." },
            { "label": "Parry & Counter", "desc": "On parry proc, immediately fire Counterattack to immobilize target for 5 sec." },
            { "label": "Mongoose Bleed Stack", "desc": "Mongoose Bite applies a 21-second bleed equal to 40% damage dealt; weave Strider Kick on cooldown." },
            { "label": "Raptor Strike Cleave", "desc": "Queue Raptor Strike on next swing with +20% crit chance from Savage Strikes." }
          ],
          "bisGear": [
            { "slot": "Two-Hand Weapon", "item": "Corpsemaker", "source": "Razorfen Kraul (Overlord Ramtusk)", "stats": "+15 Str, +8 Sta, 28.9 DPS 2H Axe" },
            { "slot": "Legs", "item": "Triprunner Dungarees", "source": "Gnomeregan Quest", "stats": "+18 Agility, +2 Strength" },
            { "slot": "Chest", "item": "Excavator's Tunic", "source": "Excavation Site: Wetlands", "stats": "+12 Agi, +8 Sta" },
            { "slot": "Shoulders", "item": "Forest Tracker Shoulders", "source": "Blackfathom Deeps", "stats": "+8 Agi, +6 Sta" }
          ],
          "campingPerk": {
            "name": "Fish Bowl (Fishing camp object)",
            "desc": "Craft a Fish Bowl."
          },
          "classQuestNote": "Level 30 Hunter trains heavy mail armor at trainer and unlocks upgraded Aspect of the Cheetah."
        },
        {
          "specId": "marksmanship",
          "name": "Marksmanship (Scatter Shot & 41-Yard Sniper)",
          "icon": "🏹",
          "role": "Ranged Physical DPS & Kiting Specialist",
          "buildUrl": "/talents/hunter?b=-0053052011513-&l=30&tl=5",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/-0053052011513-",
          "tagline": "Unrivaled 41-yard sniping with Hawk Eye, 30% bonus Mortal Shots crit damage, baseline Aimed Shot, and Scatter Shot instant disorient.",
          "statPriority": "Agility > Ranged AP > Ranged Hit > Intellect",
          "bestWeapon": "Master Hunter's Bow (BFD) / Venomstrike / Excavator's Boomstick",
          "talents": [
            { "name": "Efficiency", "points": "5/5", "tree": "Marksmanship (Tier 1)", "desc": "Reduces the Mana cost of your Shots, Stings, and melee abilities by 15%." },
            { "name": "Lethal Attacks", "points": "5/5", "tree": "Marksmanship (Tier 1)", "desc": "Increases your critical strike chance with all attacks by 5%. (at 5/5)" },
            { "name": "Careful Aim", "points": "1/5", "tree": "Marksmanship (Tier 2)", "desc": "Increases your Attack Power by 20% of your Intellect." },
            { "name": "Hawk Eye", "points": "3/3", "tree": "Marksmanship (Tier 3)", "desc": "Increases the range of your ranged weapons by 6 yards." },
            { "name": "Mortal Shots", "points": "5/5", "tree": "Marksmanship (Tier 4)", "desc": "Increases the critical strike damage bonus of your ranged weapon abilities by 30%." },
            { "name": "Scatter Shot", "points": "1/1", "tree": "Marksmanship (Tier 3 Keystone)", "desc": "A short-range shot that deals 50% weapon damage and disorients the target for 4 sec on an instant cast (30s cooldown)." },
            { "name": "Barrage", "points": "1/3", "tree": "Marksmanship (Tier 4)", "desc": "Increases the damage done by your Multi-Shot, Aimed Shot, and Volley abilities by 5%." }
          ],
          "legacyNotes": "Extra points from the Legacy Talented perk unlock Trueshot Aura (+15 Ranged Attack Power at Rank 1, scaling up to 90 at max rank after the Dec 4 hotfix) and 3/3 Barrage (5/10/15%).",
          "rotation": [
            { "label": "41-Yard Opener", "desc": "Hunter's Mark -> Cast Aimed Shot from maximum 41-yard range -> Serpent Sting." },
            { "label": "Auto-Shot Weaving", "desc": "Clip Auto Shot swing timer with Multi-Shot and Arcane Shot; Mortal Shots adds +30% critical damage." },
            { "label": "Dead-Zone Reset", "desc": "If enemy rushes your 8-yard dead zone, fire instant Scatter Shot, take 5 steps back, and resumed ranged bombardment." }
          ],
          "bisGear": [
            { "slot": "Ranged Weapon", "item": "Master Hunter's Bow", "source": "Blackfathom Deeps Quest", "stats": "+8 Agi, 19.4 DPS Bow" },
            { "slot": "One-Hand (Stat Stick)", "item": "Outlaw Sabre", "source": "Blackfathom Deeps Quest", "stats": "+10 Agility, 21.8 DPS" },
            { "slot": "Off-Hand (Stat Stick)", "item": "Thief's Blade", "source": "Deadmines", "stats": "+6 Agility" },
            { "slot": "Legs", "item": "Triprunner Dungarees", "source": "Gnomeregan Quest", "stats": "+18 Agility, +2 Strength" }
          ],
          "campingPerk": {
            "name": "Camp Chair (Skinning camp object)",
            "desc": "Craft a Camp Chair."
          },
          "classQuestNote": "Level 30 Hunter unlocks upgraded Rapid Fire ranks and Concussive Shot rank 2."
        },
        {
          "specId": "beastmastery",
          "name": "Beast Mastery (Intimidation & Frenzy Commander)",
          "icon": "🐾",
          "role": "Pet DPS & Stun Lock Commander",
          "buildUrl": "/talents/hunter?b=05230015050212--&l=30&tl=5",
          "wowheadCalcUrl": "https://www.wowhead.com/forever/talent-calc/hunter/05230015050212--",
          "tagline": "Unbreakable pet agro with restored Aggressive stance, Intimidation 3-second hard stun, +20% Unleashed Fury pet damage, and Summon Hawk aerial scouting.",
          "statPriority": "Agility > Stamina > Pet Attack Power > Intellect",
          "bestWeapon": "Master Hunter's Bow / Venomstrike",
          "talents": [
            { "name": "Endurance Training", "points": "5/5", "tree": "Beast Mastery (Tier 1)", "desc": "Increases the Health and Armor of your pets by 15%." },
            { "name": "Thick Hide", "points": "3/3", "tree": "Beast Mastery (Tier 2)", "desc": "Increases the armor rating of your pets by 30%." },
            { "name": "Improved Revive Pet", "points": "2/2", "tree": "Beast Mastery (Tier 2)", "desc": "Revive Pet takes 6 sec less to cast and consumes 40% less mana." },
            { "name": "Unleashed Fury", "points": "5/5", "tree": "Beast Mastery (Tier 3)", "desc": "Increases the damage done by your pets and hawks by 15%." },
            { "name": "Ferocity", "points": "5/5", "tree": "Beast Mastery (Tier 4)", "desc": "Increases the critical strike chance of your pets and hawks by 10%." },
            { "name": "Intimidation", "points": "1/1", "tree": "Beast Mastery (Tier 5 Keystone)", "desc": "Command your pet to intimidate the target on the next melee attack, stunning them for 3 sec on a 1-minute cooldown." }
          ],
          "legacyNotes": "Extra points from the Legacy Talented perk unlock Bestial Wrath (+50% pet damage and crowd-control immunity) and Frenzy (+30% pet attack speed).",
          "rotation": [
            { "label": "Pet Assault", "desc": "Send pet in on restored Aggressive mode -> Hunter's Mark -> Cast Intimidation on elite casters for 3s stun." },
            { "label": "Hawk Scout Weave", "desc": "Summon Hawk blinds secondary targets while pet tears through primary mob with +20% Unleashed Fury damage." },
            { "label": "Sustain & Mend", "desc": "Keep Mend Pet ticking; pet ability retention fix guarantees Growl and Bite never drop off." }
          ],
          "bisGear": [
            { "slot": "Ranged Weapon", "item": "Master Hunter's Bow", "source": "Blackfathom Deeps", "stats": "+8 Agi, 19.4 DPS" },
            { "slot": "Chest", "item": "Armor of the Fang (3-Piece)", "source": "Wailing Caverns", "stats": "+20 Attack Power bonus" },
            { "slot": "Belt", "item": "Belt of the Fang", "source": "Wailing Caverns (Lord Cobrahn)", "stats": "+3 Agi, +3 Sta, +2 Int" }
          ],
          "campingPerk": {
            "name": "Fish Bowl (Fishing camp object)",
            "desc": "Craft a Fish Bowl."
          },
          "classQuestNote": "Level 30 Hunter trains mail armor and Beast Lore rank 2."
        }
      ]
    },
    "specs": []
  },
  "petChanges": {
    "betaCapNotice": "Read from the beta client and set against Classic’s. Each ability is shown at the rank a pet can have at level 30, the beta’s cap.",
    "foxFamily": {
      "name": "Fox",
      "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_aspectofthefox.jpg",
      "diet": ["Meat"],
      "baseline": "Bite, Dash, Trickster's Dance",
      "ability": {
        "name": "Trickster's Dance",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_aspectofthefox.jpg",
        "desc": "Increases your pet's chance to Dodge by 50% and decreases the time between your pet's attacks by 30% for 12 sec.",
        "cost": "10 Focus",
        "cd": "3 min cooldown"
      }
    },
    "renamedFamily": {
      "classicName": "Owl",
      "foreverName": "Bird of Prey",
      "desc": "Same beasts, a new name, and an ability to go with it: Mine! (Weapon Disarm)."
    },
    "newAbilities": [
      {
        "family": "Bat",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_vehicle_sonicshockwave.jpg",
        "name": "Sonic Blast",
        "rank": "Rank 2",
        "desc": "Emits a piercing shriek, inflicting 84 Nature damage and increasing the casting time of all spells by 30% for 20 sec.",
        "cost": "80 Focus",
        "cd": "30 sec cooldown"
      },
      {
        "family": "Bear",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/inv_misc_monsterclaw_03.jpg",
        "name": "Swipe",
        "rank": "Rank 2",
        "desc": "Swipe 3 nearby enemies, inflicting 8 to 10 damage.",
        "cost": "20 Focus",
        "cd": "5 sec cooldown"
      },
      {
        "family": "Bird of Prey",
        "familyNote": "Owl in Classic",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/spell_nature_natureswrath.jpg",
        "name": "Mine!",
        "rank": "Rank 3",
        "desc": "Grabs an enemy's weapon with its talons, causing 44 damage and disarming them for 3 sec.",
        "cost": "20 Focus",
        "cd": "1 min cooldown"
      },
      {
        "family": "Crab",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_crab.jpg",
        "name": "Pinch",
        "rank": "Rank 2",
        "desc": "Pinches an enemy's legs for 32 to 36 damage and reduces movement speed by 50% for 9 sec.",
        "cost": "50 Focus",
        "cd": "30 sec cooldown"
      },
      {
        "family": "Crocolisk",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_crocolisk.jpg",
        "name": "Dismember",
        "rank": "Rank 2",
        "desc": "Viciously bites enemy appendages for 54 damage and reduces the effectiveness of any healing by 25% for 6 sec.",
        "cost": "35 Focus",
        "cd": "6 sec cooldown"
      },
      {
        "family": "Fox",
        "familyNote": "New Family",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_aspectofthefox.jpg",
        "name": "Trickster's Dance",
        "rank": "Rank 1",
        "desc": "Increases your pet's chance to Dodge by 50% and decreases the time between your pet's attacks by 30% for 12 sec.",
        "cost": "10 Focus",
        "cd": "3 min cooldown"
      },
      {
        "family": "Hyena",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_hyena.jpg",
        "name": "Tendon Rip",
        "rank": "Rank 2",
        "desc": "Tears at an enemy's legs for 21 damage over 9 sec and reduces movement speed by 50% for 9 sec.",
        "cost": "25 Focus",
        "cd": "30 sec cooldown"
      },
      {
        "family": "Raptor",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_raptor.jpg",
        "name": "Savage Rend",
        "rank": "Rank 2",
        "desc": "Slash an enemy with razor talons, causing the target to Bleed for 54 damage over 18 sec.",
        "cost": "50 Focus",
        "cd": "1 min cooldown"
      },
      {
        "family": "Spider",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/spell_nature_web.jpg",
        "name": "Web",
        "rank": "Rank 2",
        "desc": "Entangles an enemy in a corrosive web, immobilizing them and dealing 20 Nature damage over 4 sec.",
        "cost": "20 Focus",
        "cd": "40 sec cooldown"
      },
      {
        "family": "Tallstrider",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/spell_nature_sleep.jpg",
        "name": "Dust Cloud",
        "rank": "Rank 2",
        "desc": "Your tallstrider kicks up an abrasive cloud of dust, reducing the target's Armor by 175 for 30 sec.",
        "cost": "10 Focus",
        "cd": "Instant"
      }
    ],
    "dashExpansion": {
      "newFamilies": ["Bear", "Crab", "Crocolisk", "Gorilla", "Raptor", "Scorpid", "Spider", "Turtle"],
      "classicFamilies": ["Boar", "Cat", "Hyena", "Tallstrider", "Wolf"],
      "levelLearned": "Rank 1 learned at Level 30",
      "cost": "20 Focus, 30 sec cooldown (+40% movement speed for 15 sec)"
    },
    "removedAbilities": [
      { "family": "Bat", "ability": "Screech" },
      { "family": "Bird of Prey", "ability": "Screech" },
      { "family": "Raptor", "ability": "Cobra Reflexes" }
    ],
    "changedAbilities": [
      {
        "family": "Boar",
        "ability": "Charge",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_boar.jpg",
        "classic": "Charges an enemy, immobilizes it for 1 sec, and adds 60 melee attack power to the boar's next attack.",
        "forever": "Charges an enemy, immobilizes it for 1 sec, and adds 66 melee attack power to the boar's next attack.",
        "delta": "+6 Melee Attack Power buff (+10% increase)"
      },
      {
        "family": "Carrion Bird",
        "ability": "Demoralizing Screech",
        "rank": "Rank 1",
        "classicName": "Screech in Classic",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_vulture.jpg",
        "classic": "Blasts a single enemy for 7 to 9 damage and lowers the melee attack power of all enemies in melee range by 25. Effect lasts 4 sec.",
        "forever": "Blasts a single enemy for 7 to 9 damage and lowers the melee attack power of all enemies in melee range by 63 for 30 sec.",
        "delta": "Massive duration boost: 4 sec → 30 sec! Debuff increased: -25 AP → -63 AP"
      },
      {
        "family": "Gorilla",
        "ability": "Thunderstomp",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_gorilla.jpg",
        "classic": "Shakes the ground with thundering force, doing 70 to 80 Nature damage to all enemies within 8 yards.",
        "forever": "Shakes the ground with thundering force, doing 53 to 61 Nature damage to all enemies within 8 yards.",
        "delta": "Rebalanced AoE damage curve + New Rank 4 added at Level 60 (122–142 Nature damage, 8 yds) which Classic never had!"
      },
      {
        "family": "Scorpid",
        "ability": "Scorpid Poison",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_poisonsting.jpg",
        "classic": "Inflicts 10 Nature damage over 10 sec. Effect can stack up to 5 times on a single target.",
        "forever": "Inflicts 5 Nature damage over 10 sec. Effect can stack up to 5 times on a single target.",
        "delta": "Base tick adjusted (5 vs 10 Nature dmg) while maintaining the 5-stack debuff protection"
      },
      {
        "family": "Turtle",
        "ability": "Shell Shield",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_turtle.jpg",
        "classic": "Reduces all damage your pet takes by 50%, but increases the time between your pet's attacks by 43%. Lasts 12 sec.",
        "forever": "Reduces all damage your pet takes by 50% and increases the time between your pet's attacks by 60%, but deals more damage with each attack. Lasts 12 sec.",
        "delta": "Swing interval penalty increased from +43% to +60%, but offset by heavier individual hit damage"
      },
      {
        "family": "Wind Serpent",
        "ability": "Lightning Breath",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/spell_nature_lightning.jpg",
        "classic": "Breathes lightning, instantly dealing 11 to 14 Nature damage to a single target.",
        "forever": "Breathes lightning, instantly dealing 8 to 10 Nature damage to a single target.",
        "delta": "Early-level burst smoothed (8–10 vs 11–14 Nature dmg) to normalize caster pet leveling pace"
      },
      {
        "family": "Wolf",
        "ability": "Furious Howl",
        "rank": "Rank 1",
        "icon": "https://wow.zamimg.com/images/wow/icons/medium/ability_hunter_pet_wolf.jpg",
        "classic": "Party members within 15 yards receive an extra 9 to 11 damage to their next Physical attack. Lasts 10 sec.",
        "forever": "The wolf howls, increasing the melee attack power of all party members within 15 yards by 13. Lasts 1 min.",
        "delta": "Transformed from a single-hit physical proc into a persistent 1-minute party AP aura (+13 AP)"
      }
    ],
    "universalMechanics": [
      {
        "title": "Stats from the Hunter",
        "icon": "🛡️",
        "badge": "Stat Inheritance",
        "desc": "Your pet gains 2 health for each point of your Stamina, 30% of your Armor, 10% of your highest attack power, and all of your critical strike chance (racial bonuses included)."
      },
      {
        "title": "Continuous Focus Regen",
        "icon": "⚡",
        "badge": "2x Faster Regen",
        "desc": "Focus returns smoothly without pause at 10 Focus per second — approximately twice as fast as Classic Era's 2-second tick cadence."
      },
      {
        "title": "Slower Happiness Decay",
        "icon": "🥩",
        "badge": "QoL Preservation",
        "desc": "Pet happiness drops significantly more slowly than in Classic Era, making feeding far less punishing during long dungeon crawls."
      },
      {
        "title": "External Buff Restriction",
        "icon": "🚫",
        "badge": "Raid Mechanics",
        "desc": "Your pet no longer receives buffs from other players or raid members, even those it could inherit in Classic Era (e.g. paladin blessings)."
      },
      {
        "title": "100-Yard Leash Distance",
        "icon": "📏",
        "badge": "Range Limit",
        "desc": "Your pet is automatically dismissed if it moves more than approximately 100 yards away from the Hunter."
      }
    ],
    "trainingGuide": {
      "steps": [
        { "num": 1, "title": "Tame a Beast with the Ability", "desc": "Consult the Beast Directory below to find wild creatures that know the specific ability rank you want to learn." },
        { "num": 2, "title": "Fight until Learned", "desc": "Keep the tamed beast in combat until you receive the yellow learning notification in your chat log (no rank number appears in the alert)." },
        { "num": 3, "title": "Teach Your Main Pet", "desc": "Summon your main bonded pet and open your Beast Training spellbook to teach it the newly acquired ability using training points." }
      ],
      "loyaltyNote": "Your pet must gain a loyalty level before higher rank abilities can be taught. Beta players report loyalty progresses very slowly.",
      "tameRules": "You can tame beasts up to 2 levels above your character level. Beast Lore (which reveals a beast's stats and known abilities before taming) is learned at Level 24.",
      "betaBugAlert": "⚠️ Known issue (first reported in beta): Pets tamed from the Skyborne territory (such as Vuldren foxes or cranes) have been reported spontaneously losing abilities after being dismissed or relogging. It is a bug, not intended design; check the latest hotfix notes before relying on it.",
      "attackSpeedInfo": "All pets in WoW Forever have a normalized 2.0s base attack speed, modified by innate Faster Attack I–VII or Slower Attack passives matching Classic Era values (e.g. Broken Tooth 1.0s, Savannah Cub 1.2s, Ravage 1.3s, Mystmane 1.6s). Because individual hits are currently not penalized for fast swings in beta, faster-swinging pets deal higher sustained DPS."
    }
  }
};
if (typeof window !== 'undefined' && window.WOW_FOREVER_DATA && window.WOW_FOREVER_DATA.classDeepDives && window.WOW_FOREVER_DATA.classDeepDives.hunter) {
  window.WOW_FOREVER_DATA.classDeepDives.hunter.betaBuilds.specs = window.WOW_FOREVER_DATA.classDeepDives.hunter.betaBuilds.level30.specs;
}
}
