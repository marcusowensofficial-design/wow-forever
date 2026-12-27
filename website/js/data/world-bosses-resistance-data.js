/**
 * World of Warcraft: Forever — World Bosses & Raid Resistance Gear Lookup Data
 * Pure Data Layer powering:
 *   1. Codex → Tier 1 Raids → World Bosses & Resistance Gear interactive view
 *   2. Guides → World Bosses & Raid Resistance Prep Field Manual
 *
 * Every item ID below is verified against js/data/item-database-data.js (WOW_ITEM_DATABASE).
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const WORLD_BOSSES = [
    {
      id: 'wb-lord-kazzak',
      name: 'Lord Kazzak',
      title: 'Doom Lord of the Tainted Scar',
      zone: 'Blasted Lands (The Tainted Scar · /way 32.0 48.0)',
      raidSize: '40 Players (Open World)',
      status: 'Classic World Boss · Tracked in Forever Instance/Zone Tables (The Tainted Scar)',
      school: 'shadow',
      resRecommended: 'Shadow Resistance Aura/Protection + Greater Shadow Protection Potions',
      icon: 'spell_shadow_summoninfernal',
      keyMechanics: [
        '3-Minute Supreme Mode Hard Enrage: After 3:00, Kazzak spams Shadow Bolt Volley every second for massive raid-wide wipe damage—treat as a strict DPS race.',
        'Capture Soul (DO NOT DIE!): Every player or pet death heals Kazzak for 70,000 HP. Dismiss hunter/warlock pets if they risk dying and keep fragile players topped!',
        'Mark of Kazzak (Curse — Instant Decurse!): Drains 250 mana/sec; if target hits 0 mana, they explode for 4,000 Shadow damage to the raid. Mages & Druids must decurse instantly; melee without mana are immune.',
        'Twisted Reflection (Magic — Instant Dispel!): Heals Kazzak for 25,000 HP every time the debuffed player takes damage—Priests/Paladins/Shamans dispel immediately!'
      ],
      tips: 'Pull clean with zero low-level griefers nearby (their deaths trigger Capture Soul heals). Run dedicated Mage/Druid decursers and Priest/Paladin magic dispellers.'
    },
    {
      id: 'wb-azuregos',
      name: 'Azuregos',
      title: 'Blue Dragonflight Guardian of Azshara',
      zone: 'Azshara (Southern Bay & Ruins · /way 53.0 80.0)',
      raidSize: '25–40 Players (Open World)',
      status: 'Classic World Boss · Classic+ Outdoor Progression Reference',
      school: 'arcane',
      resRecommended: 'Frost & Arcane Resistance · Greater Arcane / Frost Protection Potions',
      icon: 'inv_misc_head_dragon_blue',
      keyMechanics: [
        'Reflection Shield (10s Spell Reflect): Periodically reflects ALL magical spells back at casters—stop casting immediately (use /stopcasting) when the blue shield bubble appears!',
        'Manastorm & Frost Breath: Heavy frontal Frost Breath (face away from raid) plus pulsing Manastorm AoE zones that drain mana and deal Arcane damage—move out immediately.',
        'Mass Teleport + Threat Wipe: Teleports nearby players on top of him and wipes aggro—tanks must stay spread slightly outside teleport threshold or taunt-snap immediately, while healers hold burst heals until threat stabilizes.',
        'Mark of Frost (15-Min Corpse-Run Debuff): Dying to Azuregos applies Mark of Frost; returning to combat before it fades freezes you solid for 15 seconds.'
      ],
      tips: 'Keep ranged & healers at max 36–40 yard range to avoid Mass Teleport threat resets and Manastorm splashes.'
    },
    {
      id: 'wb-dragons-of-nightmare',
      name: 'Dragons of Nightmare (Emeriss · Lethon · Taerar · Ysondre)',
      title: 'Emerald Dream Portal Guardians',
      zone: 'Duskwood (Twilight Grove) · Ashenvale (Bough Shadow) · Feralas (Dream Bough) · Hinterlands (Seradane)',
      raidSize: '40 Players (Open World)',
      status: 'Nightmare Grove Tracked in Forever Instance Tables · Nature Resistance Check',
      school: 'nature',
      resRecommended: '150–200+ Nature Resistance (Unbuffed + Aspect/Totem) · Greater Nature Protection Potions',
      icon: 'inv_misc_head_dragon_green',
      keyMechanics: [
        'Shared Dragon Mechanics: Noxious Breath (stacking 30s Nature DoT — taunt-swap at 3–4 stacks!), Tail Sweep knockback, and Seeping Fog sleep clouds (move away from moving green clouds).',
        'Emeriss (Hardest): Volatile Infection (AoE Nature disease — cleanse fast) + Corruption of the Earth at 75%/50%/25% (100% max HP Nature DoT over 10s — requires high NR + raid heal CDs).',
        'Lethon: Shadow Bolt Whirls alternating left/right + Draw Spirit at 75%/50%/25% (slow/kill approaching Shades before they heal Lethon!).',
        'Taerar & Ysondre: Taerar splits into 3 Shades at 75%/50%/25% (banish/tank shades + Fear Ward/Tremor); Ysondre spawns Demented Druid Spirits (AoE cleave/control while spreading for Lightning Wave).'
      ],
      tips: 'Every piece of Nature Resistance you build for Hyjal Summit (Bandalar, Ancient of Decay, Nythus, The Wild King) directly doubles as Dragons of Nightmare prep!'
    }
  ];

  const RESISTANCE_SCHOOLS = [
    {
      id: 'fire',
      name: 'Fire Resistance',
      icon: '🔥',
      color: '#f97316',
      raidUse: "The Barrow Deeps (Secret Boss #9 Umbrinoth) · Onyxia's Lair (40m)",
      targetNote: 'Umbrinoth (Unnerfed Dec 16): Fire Res Aura/Totem + GFPP & Tank FR pieces cut relentless Rain of Chaos & Infernal Slash spikes. Onyxia Tanks: 150–200+ FR buffed (Onyxia Scale Cloak + Drakefire Amulet + Dark Iron/Enchants).',
      auraBuff: 'Fire Resistance Aura / Totem (+60 FR) · Mark of the Wild (+20/+27 All Res)',
      potion: { id: 13457, name: 'Greater Fire Protection Potion', icon: 'inv_potion_24', note: 'Absorbs 1,950–3,250 Fire dmg (pre-pot 2 min before pull!)' },
      enchants: [
        'Head / Legs: Lesser Arcanum of Resilience (+20 FR, Burning Steppes Libram)',
        'Cloak: Enchant Cloak - Greater Fire Resistance (+15 FR) or Superior Resistance (+5 All Res)',
        'Shoulder: Chromatic Mantle of the Dawn (+5 All Res, Argent Dawn Exalted)'
      ]
    },
    {
      id: 'nature',
      name: 'Nature Resistance',
      icon: '🌿',
      color: '#22c55e',
      raidUse: 'Hyjal Summit (Bandalar · Ancient of Decay · Nythus · The Wild King) · Dragons of Nightmare',
      targetNote: 'Hyjal Summit Raiders: Aspect of the Wild / Nature Resistance Totem (+60 NR) + 2–3 swap pieces + Greater Nature Protection Potions dramatically cut Rootbound Agony, Mycosis & Dreamfall spikes.',
      auraBuff: 'Nature Resistance Totem / Aspect of the Wild (+60 NR) · Mark of the Wild (+20/+27 All Res)',
      potion: { id: 13458, name: 'Greater Nature Protection Potion', icon: 'inv_potion_22', note: 'Absorbs 1,950–3,250 Nature dmg (huge on Nythus & Wild King!)' },
      enchants: [
        'Cloak: Enchant Cloak - Greater Nature Resistance (+15 NR) or +5 All Res',
        'Head / Legs: Savage Guard (+10 NR) / Chromatic Mantle of the Dawn (+5 All Res)',
        'Trinket Swap: Heart of Noxxion (+10 NR + poison cleanse) is farmable solo/duo in Maraudon!'
      ]
    },
    {
      id: 'frost',
      name: 'Frost Resistance',
      icon: '❄️',
      color: '#38bdf8',
      raidUse: 'The Barrow Deeps (Chillhowl & Well of Sorrow) · Hyjal Summit (Anara Chillwind post-Dec 11)',
      targetNote: 'Barrow Deeps Tank & Anara Raiders: Frost Resistance Aura/Totem (+60 FrR) + optional 40–80 FrR softens Hydraulic Press, Merciless Flood, and Dec 11 resistable Starfall/Singularity.',
      auraBuff: 'Frost Resistance Aura / Totem (+60 FrR) · Mark of the Wild (+20/+27 All Res)',
      potion: { id: 13456, name: 'Greater Frost Protection Potion', icon: 'inv_potion_20', note: 'Absorbs 1,950–3,250 Frost dmg (lifesaver on Well of Sorrow & Anara!)' },
      enchants: [
        'Cloak: Enchant Cloak - Resistance (+5 All Res) / Icy Cloak (+11 FrR)',
        'Finger: Frigid Ring (+10–15 FrR, cheap AH/craft swap)',
        'Shoulder: Chromatic Mantle of the Dawn (+5 All Res)'
      ]
    },
    {
      id: 'shadow',
      name: 'Shadow Resistance',
      icon: '🟣',
      color: '#a855f7',
      raidUse: 'Hyjal Summit (Kathris the Haunted) · The Barrow Deeps (Vord\'anaar) · Lord Kazzak',
      targetNote: 'Priest Shadow Protection (+60 SR) + Shadow Resistance Aura covers most encounters; stack extra SR pieces + Greater Shadow Protection Potion for Kazzak & heavy Shadow tank-busters.',
      auraBuff: 'Shadow Protection (+60 SR) / Shadow Resistance Aura (+60 SR) · Mark of the Wild',
      potion: { id: 13459, name: 'Greater Shadow Protection Potion', icon: 'inv_potion_23', note: 'Absorbs 1,950–3,250 Shadow dmg (mandatory for Kazzak & Kathris progression)' },
      enchants: [
        'Cloak: Enchant Cloak - Shadow Resistance (+10 SR) or +5 All Res',
        'Trinket: Demon\'s Blood (+10 SR, Blasted Lands quest reward)',
        'Shield: Skullflame Shield (+10 FR / +10 SR + life-steal proc)'
      ]
    },
    {
      id: 'arcane',
      name: 'Arcane Resistance',
      icon: '✨',
      color: '#e879f9',
      raidUse: 'The Barrow Deeps (Amethrax Geode Pulse) · Hyjal Summit (Anara Chillwind) · Azuregos',
      targetNote: 'Dec 11 Round 2 hotfix made Anara Chillwind\'s Singularity, Starfall & Lunar Venting resistable—Mark of the Wild + Greater Arcane Protection Potion + All-Res swaps shine!',
      auraBuff: 'Mark of the Wild (+20/+27 All Res) · Mage Armor (+15 All Res) · Enchanted Lute (+6 All Res)',
      potion: { id: 13461, name: 'Greater Arcane Protection Potion', icon: 'inv_potion_83', note: 'Absorbs 1,950–3,250 Arcane dmg (huge for Amethrax, Anara 2:25 Singularity & Azuregos)' },
      enchants: [
        'Cloak: Enchant Cloak - Resistance (+5 All Res)',
        'Chest: Polychromatic Visionwrap (+20 All Resistances — UBRS Solakar Flamewreath)',
        'Shoulder: Chromatic Mantle of the Dawn (+5 All Res)'
      ]
    }
  ];

  // 100% verified against WOW_ITEM_DATABASE (js/data/item-database-data.js)
  const RESISTANCE_ITEMS = [
    // FIRE RESISTANCE
    { id: 16309, name: 'Drakefire Amulet', slot: 'Neck', armor: 'All', quality: 3, ilvl: 63, icon: 'inv_jewelry_talisman_11', school: 'fire', value: 15, bonus: '+10 Sta · Onyxia Attunement', source: 'Quest: Onyxia Attunement (UBRS Drakkisath)' },
    { id: 15138, name: 'Onyxia Scale Cloak', slot: 'Back', armor: 'All', quality: 3, ilvl: 60, icon: 'inv_misc_cape_05', school: 'fire', value: 16, bonus: '+7 Sta · Shadow Flame Protection', source: 'Leatherworking (Scale of Onyxia)' },
    { id: 12905, name: 'Wildfire Cape', slot: 'Back', armor: 'All', quality: 3, ilvl: 61, icon: 'inv_chest_cloth_16', school: 'fire', value: 20, bonus: '+5 Sta · Top Pre-Raid FR Cloak', source: 'Pyroguard Emberseer (UBRS)' },
    { id: 11811, name: 'Smoking Heart of the Mountain', slot: 'Trinket', armor: 'All', quality: 3, ilvl: 55, icon: 'inv_misc_gem_bloodstone_01', school: 'fire', value: 7, bonus: '+150 Armor · +7 All Resistances', source: 'Enchanting (BoP)' },
    { id: 2802,  name: 'Blazing Emblem', slot: 'Trinket', armor: 'All', quality: 3, ilvl: 43, icon: 'inv_jewelry_talisman_01', school: 'fire', value: 15, bonus: 'Use: +50 FR for 15 sec', source: 'World Drop (AH)' },
    { id: 11766, name: 'Flameweave Cuffs', slot: 'Wrist', armor: 'Cloth', quality: 3, ilvl: 57, icon: 'inv_bracer_05', school: 'fire', value: 10, bonus: 'Random Enchant (+FR variants up to +20)', source: 'Lord Incendius (BRD)' },
    { id: 16979, name: 'Flarecore Gloves', slot: 'Hands', armor: 'Cloth', quality: 4, ilvl: 62, icon: 'inv_gauntlets_26', school: 'fire', value: 25, bonus: '+14 Sta · +10 Int', source: 'Tailoring (Thorium Brotherhood)' },
    { id: 16980, name: 'Flarecore Mantle', slot: 'Shoulder', armor: 'Cloth', quality: 4, ilvl: 61, icon: 'inv_shoulder_23', school: 'fire', value: 24, bonus: '+10 Sta · +7 Int', source: 'Tailoring (Thorium Brotherhood)' },
    { id: 16983, name: 'Molten Helm', slot: 'Head', armor: 'Leather', quality: 4, ilvl: 60, icon: 'inv_helmet_08', school: 'fire', value: 29, bonus: '+16 Sta · +1% Dodge', source: 'Leatherworking (Thorium Brotherhood)' },
    { id: 16982, name: 'Corehound Boots', slot: 'Feet', armor: 'Leather', quality: 4, ilvl: 59, icon: 'inv_boots_07', school: 'fire', value: 24, bonus: '+13 Agi · +10 Sta', source: 'Leatherworking (Thorium Brotherhood)' },
    { id: 15053, name: 'Volcanic Breastplate', slot: 'Chest', armor: 'Leather', quality: 2, ilvl: 57, icon: 'inv_chest_leather_07', school: 'fire', value: 20, bonus: 'Budget Craftable Leather FR', source: 'Leatherworking (BoE)' },
    { id: 15054, name: 'Volcanic Leggings', slot: 'Legs', armor: 'Leather', quality: 2, ilvl: 54, icon: 'inv_pants_06', school: 'fire', value: 20, bonus: 'Budget Craftable Leather FR', source: 'Leatherworking (BoE)' },
    { id: 15055, name: 'Volcanic Shoulders', slot: 'Shoulder', armor: 'Leather', quality: 2, ilvl: 61, icon: 'inv_shoulder_13', school: 'fire', value: 18, bonus: 'Budget Craftable Leather FR', source: 'Leatherworking (BoE)' },
    { id: 15141, name: 'Onyxia Scale Breastplate', slot: 'Chest', armor: 'Mail', quality: 4, ilvl: 62, icon: 'inv_chest_plate06', school: 'fire', value: 16, bonus: '+12 Sta · +1% Crit', source: 'Leatherworking (Scale of Onyxia)' },
    { id: 19148, name: 'Dark Iron Helm', slot: 'Head', armor: 'Plate', quality: 4, ilvl: 66, icon: 'inv_helmet_22', school: 'fire', value: 35, bonus: '+20 Sta · Premier Tank FR Helm', source: 'Blacksmithing (Thorium Brotherhood)' },
    { id: 19164, name: 'Dark Iron Gauntlets', slot: 'Hands', armor: 'Plate', quality: 4, ilvl: 70, icon: 'inv_gauntlets_22', school: 'fire', value: 28, bonus: '+16 Sta · +7 Defense', source: 'Blacksmithing (Thorium Brotherhood)' },
    { id: 17013, name: 'Dark Iron Leggings', slot: 'Legs', armor: 'Plate', quality: 4, ilvl: 60, icon: 'inv_pants_04', school: 'fire', value: 30, bonus: '+14 Sta · Tank FR Legs', source: 'Blacksmithing (Thorium Brotherhood)' },
    { id: 17014, name: 'Dark Iron Bracers', slot: 'Wrist', armor: 'Plate', quality: 4, ilvl: 59, icon: 'inv_bracer_07', school: 'fire', value: 18, bonus: '+7 Sta · Tank FR Wrists', source: 'Blacksmithing (Thorium Brotherhood)' },
    { id: 11604, name: 'Dark Iron Plate', slot: 'Chest', armor: 'Plate', quality: 3, ilvl: 59, icon: 'inv_chest_plate08', school: 'fire', value: 19, bonus: '+12 Sta · Pre-Raid Tank FR', source: 'Blacksmithing (BRD Plans)' },
    { id: 11605, name: 'Dark Iron Shoulders', slot: 'Shoulder', armor: 'Plate', quality: 2, ilvl: 58, icon: 'inv_shoulder_09', school: 'fire', value: 10, bonus: '+10 Sta · Easy Craftable FR', source: 'Blacksmithing (BoE)' },
    { id: 1168,  name: 'Skullflame Shield', slot: 'Off-Hand', armor: 'Shield', quality: 4, ilvl: 59, icon: 'inv_shield_01', school: 'fire', value: 10, bonus: '+10 Fire & +10 Shadow Res · Life-Steal Proc', source: 'World Drop (BoE)' },

    // NATURE RESISTANCE
    { id: 17744, name: 'Heart of Noxxion', slot: 'Trinket', armor: 'All', quality: 3, ilvl: 51, icon: 'inv_misc_gem_pearl_06', school: 'nature', value: 10, bonus: 'Use: Dispels 1 Poison effect (5m CD)', source: 'Noxxion (Maraudon — Fast Farm!)' },
    { id: 17739, name: "Grovekeeper's Drape", slot: 'Back', armor: 'All', quality: 3, ilvl: 52, icon: 'inv_misc_cape_17', school: 'nature', value: 10, bonus: '+10 Sta · Easy Pre-Hyjal NR Cloak', source: 'Celebras the Cursed (Maraudon)' },
    { id: 18469, name: "Royal Seal of Eldre'Thalas", slot: 'Trinket', armor: 'All', quality: 3, ilvl: 62, icon: 'inv_jewelry_talisman_10', school: 'nature', value: 15, bonus: 'Class Book Trinket (+15 NR / +Fire variants)', source: 'Dire Maul Library Class Book Quest' },
    { id: 17750, name: 'Chloromesh Girdle', slot: 'Waist', armor: 'Cloth', quality: 3, ilvl: 51, icon: 'inv_belt_25', school: 'nature', value: 20, bonus: '+7 Sta · Best Pre-Raid Cloth NR Belt', source: 'Razorlash (Maraudon)' },
    { id: 12462, name: 'Embrace of the Wind Serpent', slot: 'Chest', armor: 'Cloth', quality: 4, ilvl: 55, icon: 'inv_chest_cloth_42', school: 'nature', value: 10, bonus: '+15 Sta · +17 Int · +17 Spi', source: 'Shade of Eranikus / Sunken Temple' },
    { id: 13213, name: "Smolderweb's Eye", slot: 'Trinket', armor: 'All', quality: 3, ilvl: 59, icon: 'inv_misc_orb_03', school: 'nature', value: 5, bonus: 'Solid starter NR swap', source: 'Mother Smolderweb (LBRS)' },
    { id: 17749, name: 'Phytoskin Spaulders', slot: 'Shoulder', armor: 'Leather', quality: 3, ilvl: 51, icon: 'inv_shoulder_06', school: 'nature', value: 10, bonus: '+10 Agi · +10 Sta', source: 'Razorlash (Maraudon)' },
    { id: 17745, name: 'Noxious Shooter', slot: 'Ranged', armor: 'All', quality: 3, ilvl: 51, icon: 'inv_wand_04', school: 'nature', value: 10, bonus: 'Wand / Ranged Nature Res Stat Stick', source: 'Noxxion (Maraudon)' },
    { id: 12609, name: 'Polychromatic Visionwrap', slot: 'Chest', armor: 'Cloth', quality: 3, ilvl: 61, icon: 'inv_chest_cloth_17', school: 'nature', value: 20, bonus: '+20 ALL Resistances (Fire/Nat/Fr/Sh/Arc!)', source: 'Solakar Flamewreath (UBRS)' },

    // FROST RESISTANCE
    { id: 4327,  name: 'Icy Cloak', slot: 'Back', armor: 'All', quality: 3, ilvl: 40, icon: 'inv_misc_cape_04', school: 'frost', value: 11, bonus: '+11 Frost & +11 Arcane Res', source: 'Tailoring (BoE)' },
    { id: 18679, name: 'Frigid Ring', slot: 'Finger', armor: 'All', quality: 2, ilvl: 62, icon: 'inv_jewelry_ring_29', school: 'frost', value: 15, bonus: 'Easy Frost Res Swap for Barrow Deeps & Anara', source: 'Winterspring / World Drop' },
    { id: 12797, name: 'Frostguard', slot: 'Weapon', armor: '1H Sword', quality: 3, ilvl: 63, icon: 'inv_sword_11', school: 'frost', value: 10, bonus: 'Chance on hit: Chills target', source: 'Blacksmithing (Master Swordsmith)' },
    { id: 12952, name: "Gyth's Skull", slot: 'Head', armor: 'Plate', quality: 3, ilvl: 60, icon: 'inv_helmet_23', school: 'frost', value: 15, bonus: '+15 Random Resistance (Frost/Fire/Nature/Shadow/Arcane)', source: 'Gyth (UBRS)' },
    { id: 21995, name: 'Boots of Heroism', slot: 'Feet', armor: 'Plate', quality: 3, ilvl: 60, icon: 'inv_boots_plate_03', school: 'frost', value: 8, bonus: '+8 All Resistances · Tier 0.5 Upgrade', source: 'Dungeon Set 2 (T0.5) Quest Chain' },
    { id: 21996, name: 'Bracers of Heroism', slot: 'Wrist', armor: 'Plate', quality: 3, ilvl: 60, icon: 'inv_bracer_18', school: 'frost', value: 8, bonus: '+8 All Resistances · Tier 0.5 Upgrade', source: 'Dungeon Set 2 (T0.5) Quest Chain' },

    // SHADOW RESISTANCE
    { id: 10779, name: "Demon's Blood", slot: 'Trinket', armor: 'All', quality: 2, ilvl: 60, icon: 'spell_shadow_lifedrain', school: 'shadow', value: 10, bonus: '+3 Defense · Shadow Thorns', source: 'Quest: You Are Rakh\'likh, Demon (Blasted Lands)' },
    { id: 17061, name: "Juno's Shadow", slot: 'Back', armor: 'All', quality: 3, ilvl: 58, icon: 'inv_misc_cape_20', school: 'shadow', value: 15, bonus: 'Clean Pre-Raid Shadow Resistance Cloak', source: 'Lord Alexei Barov (Scholomance)' },
    { id: 15822, name: 'Shadowskin Spaulders', slot: 'Shoulder', armor: 'Leather', quality: 2, ilvl: 55, icon: 'inv_shoulder_24', school: 'shadow', value: 15, bonus: 'Easy Leather Shadow Res', source: 'Leatherworking / Drop' },
    { id: 1168,  name: 'Skullflame Shield', slot: 'Off-Hand', armor: 'Shield', quality: 4, ilvl: 59, icon: 'inv_shield_01', school: 'shadow', value: 10, bonus: '+10 Shadow & +10 Fire Res · Life-Steal Proc', source: 'World Drop (BoE)' },
    { id: 14106, name: 'Felcloth Robe', slot: 'Chest', armor: 'Cloth', quality: 2, ilvl: 61, icon: 'inv_chest_cloth_09', school: 'shadow', value: 10, bonus: '+36 Shadow Spell Damage', source: 'Tailoring (BoE)' },
    { id: 14111, name: 'Felcloth Hood', slot: 'Head', armor: 'Cloth', quality: 2, ilvl: 58, icon: 'inv_helmet_34', school: 'shadow', value: 10, bonus: '+30 Shadow Spell Damage', source: 'Tailoring (BoE)' },

    // ARCANE RESISTANCE
    { id: 12609, name: 'Polychromatic Visionwrap', slot: 'Chest', armor: 'Cloth', quality: 3, ilvl: 61, icon: 'inv_chest_cloth_17', school: 'arcane', value: 20, bonus: '+20 Arcane & +20 All Resistances', source: 'Solakar Flamewreath (UBRS)' },
    { id: 4327,  name: 'Icy Cloak', slot: 'Back', armor: 'All', quality: 3, ilvl: 40, icon: 'inv_misc_cape_04', school: 'arcane', value: 11, bonus: '+11 Arcane & +11 Frost Res', source: 'Tailoring (BoE)' },
    { id: 22005, name: 'Darkmantle Cap', slot: 'Head', armor: 'Leather', quality: 4, ilvl: 60, icon: 'inv_helmet_41', school: 'arcane', value: 8, bonus: '+8 All Resistances · Tier 0.5 Upgrade', source: 'Dungeon Set 2 (T0.5) Quest Chain' },
    { id: 14616, name: 'Bloodmail Boots', slot: 'Feet', armor: 'Mail', quality: 3, ilvl: 61, icon: 'inv_boots_01', school: 'arcane', value: 5, bonus: '+5 All Resistances · +10 Def', source: 'Instructor Malicia (Scholomance)' },
    { id: 11811, name: 'Smoking Heart of the Mountain', slot: 'Trinket', armor: 'All', quality: 3, ilvl: 55, icon: 'inv_misc_gem_bloodstone_01', school: 'arcane', value: 7, bonus: '+7 All Resistances · +150 Armor', source: 'Enchanting (BoP)' }
  ];

  window.WOW_WORLD_BOSSES_DATA = WORLD_BOSSES;
  window.WOW_RESISTANCE_GEAR_DATA = {
    schools: RESISTANCE_SCHOOLS,
    items: RESISTANCE_ITEMS
  };

  // Also register a Field Manual guide so Guides search & Dungeons & Raids sub-tab surface it directly
  const GUIDE_ENTRY = {
    id: 'guide-world-bosses-resistance-prep',
    pinned: 8,
    pinLabel: 'Resistance Prep',
    raid: true,
    category: 'Dungeons & Raids',
    title: 'World Bosses & Raid Resistance Prep: Fire, Nature, Frost, Shadow & Arcane Gear Guide',
    source: 'item-database-data.js · Tier 1 Live Tuning (Build 1.60.1.71619 · Post-Dec 16 Nerfs & Umbrinoth) · Classic World Boss Compendium',
    icon: 'https://render.worldofwarcraft.com/us/icons/56/inv_potion_22.jpg',
    summary: 'Complete Raid Resistance gearing & World Boss playbook: Fire Res (Secret Boss Umbrinoth & Onyxia), Nature Res (Hyjal Summit & Nightmare Dragons), Frost/Arcane Res (Well of Sorrow & Anara Chillwind), Shadow Res (Kathris & Kazzak), plus interactive Codex Resistance Lookup.',
    content: `### Overview: Why Resistance Gear Matters in WoW Forever

Because **World Buffs are disabled inside raids**, survival and healer mana efficiency are king in Tier 1 progression—especially for **Secret Boss #9 Umbrinoth** (explicitly excluded from the **December 16** raid nerfs, where *Rain of Chaos* punishes raids without Fire Resistance) and **Anara Chillwind** (whose *Singularity*, *Starfall*, and *Lunar Venting* became resistable in Dec 11 tuning)!

💡 **Interactive Tool:** Open the **[Tier 1 Raids → 🛡️ World Bosses & Resistance Gear](#codex/raids)** explorer to filter verified Fire, Nature, Frost, Shadow, and Arcane pieces by slot and armor type, or check your live 5-school totals on the **[BiS Paper-Doll](#bis)**!

---

### Tier 1 Raid Resistance Matrix (Build 1.60.1.71619)

| School | Primary Encounters | Aura / Totem (+60) | Key Protection Potion | Target Prep |
|---|---|---|---|---|
| **🔥 Fire** | **The Barrow Deeps** (*Secret Boss #9 Umbrinoth* — unnerfed Dec 16!) · **Onyxia's Lair** (40m) | Fire Resistance Aura / Totem | [Greater Fire Protection Potion](https://www.wowhead.com/forever/item=13457) | Umbrinoth: FR Aura/Totem + GFPP + Tank FR swaps for *Rain of Chaos* & *Infernal Slash*. Onyxia Tanks: 150–200+ FR buffed ([Drakefire Amulet](https://www.wowhead.com/forever/item=16309), [Onyxia Scale Cloak](https://www.wowhead.com/forever/item=15138), [Dark Iron Helm](https://www.wowhead.com/forever/item=19148) / [Dark Iron Leggings](https://www.wowhead.com/forever/item=17013)) |
| **🌿 Nature** | **Hyjal Summit** (*Bandalar*, *Ancient of Decay*, *Nythus*, *The Wild King*) · **Dragons of Nightmare** | Nature Resistance Totem / Aspect of the Wild | [Greater Nature Protection Potion](https://www.wowhead.com/forever/item=13458) | Raid Aura/Totem mandatory; Maraudon farmable [Heart of Noxxion](https://www.wowhead.com/forever/item=17744), [Grovekeeper's Drape](https://www.wowhead.com/forever/item=17739), [Chloromesh Girdle](https://www.wowhead.com/forever/item=17750) + GNPP |
| **❄️ Frost** | **The Barrow Deeps** (*Chillhowl*, *Well of Sorrow*) · **Hyjal Summit** (*Anara Chillwind*) | Frost Resistance Aura / Totem | [Greater Frost Protection Potion](https://www.wowhead.com/forever/item=13456) | Tanks & squishy DPS: Aura/Totem + [Icy Cloak](https://www.wowhead.com/forever/item=4327) / [Frigid Ring](https://www.wowhead.com/forever/item=18679) + GFrPP softens *Hydraulic Press* & *Starfall* |
| **🟣 Shadow** | **Hyjal Summit** (*Kathris*) · **Barrow Deeps** (*Vord'anaar*) · **Lord Kazzak** | Shadow Protection / Shadow Resistance Aura | [Greater Shadow Protection Potion](https://www.wowhead.com/forever/item=13459) | Priest Shadow Protection + [Juno's Shadow](https://www.wowhead.com/forever/item=17061) / [Demon's Blood](https://www.wowhead.com/forever/item=10779) + GSPP |
| **✨ Arcane** | **The Barrow Deeps** (*Amethrax*) · **Hyjal Summit** (*Anara Chillwind*) · **Azuregos** | Mark of the Wild · Mage Armor · Enchanted Lute | [Greater Arcane Protection Potion](https://www.wowhead.com/forever/item=13461) | Pre-pot GAPP for *Anara*'s 2:25 *Singularity* & *Amethrax* *Geode Pulse*; [Polychromatic Visionwrap](https://www.wowhead.com/forever/item=12609) gives +20 All Res! |

---

### Outdoor World Bosses Tactical Summary

#### 1. Lord Kazzak (The Tainted Scar, Blasted Lands)
- **Strict 3:00 Enrage (Supreme Mode):** Massive DPS race—after 3 minutes Kazzak spams Shadow Bolt Volley every second.
- **Zero Deaths Allowed (Capture Soul):** Every player or pet death heals Kazzak for **70,000 HP**. Dismiss squishy pets and keep griefers away.
- **Instant Dispels:** Decurse *Mark of Kazzak* (explodes for 4k Shadow at 0 mana) and dispel *Twisted Reflection* (heals Kazzak 25k per hit) immediately!

#### 2. Azuregos (Azshara Southern Coast)
- **Stop Casting on Reflection Shield:** 10-second blue shield reflects all spells back onto casters—bind \`/stopcasting\`.
- **Mass Teleport & Threat Reset:** Ranged & healers hold 36–40 yard max range to avoid teleport + aggro wipes; face *Frost Breath* away and step out of *Manastorm*.

#### 3. Dragons of Nightmare (Emeriss · Lethon · Taerar · Ysondre)
- **Shared Core:** Taunt-swap every 3–4 *Noxious Breath* stacks, avoid tail sweeps & moving *Seeping Fog* sleep clouds, and bring **150+ Nature Resistance** (doubles as Hyjal Summit prep!).
- **Emeriss** (*Corruption of the Earth* at 75/50/25%), **Lethon** (kill approaching Shades), **Taerar** (tank/banish 3 Shades + Fear Ward), **Ysondre** (cleave Druid Spirits + spread for Lightning).

📦 Use our **[Barrow Deeps Boss Guide](#guides/guide-barrow-deeps-boss-guide)**, **[Hyjal Summit 13-Boss Guide](#guides/guide-hyjal-summit-boss-guide)**, and **[Buffs & Stacking Rules](#guides/guide-world-buffs-stacking-rules)** alongside this resistance kit.`
  };

  if (window.WOW_TOOLS_DATA) {
    window.WOW_TOOLS_DATA.guides = (window.WOW_TOOLS_DATA.guides || [])
      .filter(g => g.id !== GUIDE_ENTRY.id)
      .concat([GUIDE_ENTRY]);
  }
})();
