local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS

-- ============================================================
-- DUNGEON INTERIOR MAP DEFINITIONS
-- Single source of truth for all dungeon maps in Forever Dungeon Journal.
-- Synced with Upstream 1.7.0 + Custom Boss Pins & Numbered Atlas POIs.
-- ============================================================

FDJ.DUNGEON_MAPS = {
    -- Custom parchments shipped in Media (art sits in the top part of a
    -- 1024x1024 TGA). Classic dungeons use the client's own map tiles
    -- (Interface\WorldMap\<Name>\<Name><floor>_1..12, a 4x3 grid of 256px
    -- tiles whose visible part is 1002x668).
    -- entrance.angle: direction (degrees, 0 = right, 90 = up) from the
    -- entrance to where the arrow and its "Entrance" label sit.
    ["Hall of Thanes"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\HallOfThanesMap", texBottom = 683 / 1024 } },
        entrance = { floor = 1, x = 0.510, y = 0.944, angle = 0 },
        turnins = {
            { npc = "Ghostly Attendant", floor = 1, x = 0.510, y = 0.820 },
        },
        bosses = {
            { name = "Faldrim Anvilmar",   x = 0.509, y = 0.668 },
            { name = "Magmatus",           x = 0.748, y = 0.478 },
            { name = "Plunder",            x = 0.510, y = 0.515 },
            { name = "Durgen Dirgehammer", x = 0.509, y = 0.170 },
        },
    },
    ["Ruins of Lordaeron"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\RuinsOfLordaeronMap", texBottom = 683 / 1024 } },
        entrance = { floor = 1, x = 0.612, y = 0.214, angle = 180 },
        -- NPCs who take quests inside the dungeon (quest tracker's ? button):
        -- Captain Truman stands just inside, by the entrance.
        turnins = {
            { npc = "Captain Truman", x = 0.612, y = 0.272 },
        },
        -- Positions follow the published run order: Witherfang in the long
        -- hallway east of the entrance (King's Alley), The Baron in the
        -- indoor courtyard after it, then the U-shaped path, The Abandoned's
        -- statue event, Bjork in the foggy area below Market Street and
        -- Rath'mael on the purple rune in the south-west.
        bosses = {
            { name = "Witherfang",        x = 0.668, y = 0.360 },
            { name = "The Baron",         x = 0.615, y = 0.650 }, -- from the author's minimap screenshot (King's Alley, curved road)
            { name = "Viktor the Vile",   x = 0.437, y = 0.788 }, -- beside Lordaeron Graveyard (author's black dot, 6 Nov 2026)
            { name = "The Abandoned",     x = 0.395, y = 0.665 },
            { name = "Bjork",             x = 0.345, y = 0.220 },
            { name = "Rath'mael",         x = 0.520, y = 0.600 },
            { name = "Lordaeron Captain", x = 0.500, y = 0.300 },
        },
    },

    ["City of Dalaran"] = {
        -- Level 1 is the Underbelly (where the dungeon starts), Level 2 the city.
        floors = {
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\DalaranUnderbellyMap", texBottom = 1365 / 2048 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\DalaranCityMap", texBottom = 1365 / 2048 },
        },
        -- The dungeon starts at the portal at the end of the Underbelly pipe.
        entrance = { floor = 1, x = 0.190, y = 0.838, angle = 0 },
        transitions = {
            { floor = 1, to = 2, x = 0.778, y = 0.564 },
        },
        turnins = {
            { npc = "Rexxie Copperclutch", floor = 1, x = 0.220, y = 0.820 },
        },
        -- Only bosses whose spot is known are placed.
        bosses = {
            { name = "Atrexis the Grave Knight", floor = 1, x = 0.535, y = 0.505 },
            { name = "Lyn the Ignored",          floor = 1, x = 0.680, y = 0.177 },
            { name = "Mana Devourer",            floor = 2, x = 0.416, y = 0.730 },
            { name = "Fel Ancient",              floor = 2, x = 0.513, y = 0.549 },
            { name = "Unstable Sentinel",        floor = 2, x = 0.614, y = 0.413 },
            { name = "Arcanic Enigma",           floor = 2, x = 0.669, y = 0.503 },
            { name = "Arcane Anomaly",           floor = 2, x = 0.527, y = 0.843 },
            { name = "Shade of the Archmage",    floor = 2, x = 0.520, y = 0.240 },
        },
    },

    -- Boss positions: OMGmacros's numbered map on Discord (12 Nov 2026), via DungeonJournal 2.0.4.
    -- Atal'Byzal floor, swim spots/exits and Umbra/Braxton pins: DungeonJournal 2.0.12 (M's marked map).
    ["The Drowned City"] = {
        -- Two distinct published maps; Atal'Byzal is the underground level.
        floors = {
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\DrownedCityMap", texBottom = 683 / 1024, label = "The Drowned City" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\DrownedCityAtalByzalMap", texBottom = 683 / 1024, label = "Atal'Byzal" },
        },
        entrance = { floor = 1, x = 0.846, y = 0.521, angle = 0 }, -- the swirl in Sunken Hollow
        -- drownedpins (2.0.9, M 16 Nov 2026, his marked map): where to swim
        -- down to Atal'Byzal (his green dot).
        transitions = {
            { floor = 1, to = 2, x = 0.575, y = 0.599, tipKey = "MAP_SWIM_HERE" }, -- (M: the text on hover only)
            { floor = 1, to = 2, x = 0.590, y = 0.837, tipKey = "MAP_SWIM_HERE" }, -- the other way down, by Umbra (M's black dot): a swim too
            -- drownedexits (2.0.9, M 16 Nov 2026, his marked Atal'Byzal map): the two ways
            -- back up, at the corridor's ends
            { floor = 2, to = 1, x = 0.679, y = 0.113, labelKey = "MAP_SHARK_EXIT", color = { 1.00, 0.25, 0.20 } }, -- red: danger (M)
            { floor = 2, to = 1, x = 0.262, y = 0.792, labelKey = "MAP_SAFE_EXIT" },
        },
        bosses = {
            { name = "Zul'Alai",            floor = 1, x = 0.697, y = 0.572 },
            -- In the round flooded room east of Var'Taka (OMGmacros's update, same
            -- thread): reached by swimming, from the pool to the south or from
            -- the big basin; the 2nd boss for most groups.
            -- drownedpins (2.0.9, M 16 Nov 2026): on the Atal'Byzal page, in
            -- its round chamber (M said the second page; the spot on it is ours)
            { name = "Primeval Elemental",  floor = 2, x = 0.667, y = 0.550 },
            { name = "Umbra",               floor = 1, x = 0.545, y = 0.829 }, -- drownedpins: M's black dot
            { name = "\"Pyromancer\" Braxton", floor = 1, x = 0.495, y = 0.368 }, -- drownedpins: M's orange dot
            { name = "Var'Taka",            floor = 1, x = 0.514, y = 0.689 },
            { name = "Captain Dreadrise",   floor = 1, x = 0.546, y = 0.344 }, -- he paths around there
            { name = "Deathless Marrow",    floor = 1, x = 0.349, y = 0.536 },
            { name = "Min'loth the Serpent", floor = 1, x = 0.196, y = 0.539 },
            -- gillpatrol (2.1.7, M 26 Nov 2026, his map with a red loop round
            -- the courtyard in the middle: "add the Gill portrait. And it's
            -- gonna follow basically around the circle here ... if you hover
            -- the boss, it's gonna stop moving"): the rare goes round it.
            { name = "Gill",                floor = 1, x = 0.4463, y = 0.5131, walk = { 0.4463, 0.5131, 0.4461, 0.4842, 0.4484, 0.4525, 0.4643, 0.4325, 0.4819, 0.4188, 0.5021, 0.4192, 0.5191, 0.4194, 0.5353, 0.4194, 0.5523, 0.4190, 0.5701, 0.4243, 0.5865, 0.4379, 0.6000, 0.4582, 0.6061, 0.4854, 0.6086, 0.5130, 0.6091, 0.5406, 0.6078, 0.5690, 0.6045, 0.5995, 0.5916, 0.6233, 0.5733, 0.6369, 0.5529, 0.6369, 0.5355, 0.6367, 0.5191, 0.6343, 0.5029, 0.6310, 0.4848, 0.6279, 0.4678, 0.6158, 0.4551, 0.5946, 0.4475, 0.5685, 0.4463, 0.5404 } },
        },
    },
    -- Blackmaw Hold: Santiago Reyes' Forever dungeon maps, via DungeonJournal 2.0.12. No boss pins yet.
    ["Blackmaw Hold"] = {
        floors = {
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldGroveMap",          texBottom = 683 / 1024, label = "Blackmaw Grove" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldFesteringGrottoMap", texBottom = 683 / 1024, label = "Festering Grotto" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldGroveMap",          texBottom = 683 / 1024, label = "Blackmaw Grove" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldFallenGroveMap",    texBottom = 683 / 1024, label = "Depths of the Fallen Grove" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldEldersMap",         texBottom = 683 / 1024, label = "Depths of the Elders" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldBurrowMap",         texBottom = 683 / 1024, label = "Depths of the Burrow" },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BlackmawHoldForbiddenMagicMap", texBottom = 683 / 1024, label = "Depths of Forbidden Magic" },
        },

        entrance = { floor = 1, x = 0.18393, y = 0.74077, angle = 90 },
        transitions = {
            { floor = 1, to = 2, x = 0.71074, y = 0.32827 },
            { floor = 1, to = 4, x = 0.777935, y = 0.532236 },
            { floor = 2, to = 3, x = 0.57896, y = 0.79182 },
            { floor = 3, to = 4, x = 0.78726, y = 0.51294 },
            { floor = 4, to = 5, x = 0.31349, y = 0.29876 },
            { floor = 5, to = 6, x = 0.65479, y = 0.67531 },
            { floor = 6, to = 7, x = 0.65174, y = 0.32966 },
        },
        links = {
            { floor = 2, x = 0.79182, y = 0.61407, angle = 107 },
            { floor = 3, x = 0.49312, y = 0.33504, angle = 207 },
            { floor = 4, x = 0.32071, y = 0.90628, angle = 85 },
            { floor = 5, x = 0.84951, y = 0.30171, angle = 127 },
            { floor = 6, x = 0.36349, y = 0.76518, angle = 357 },
        },
        bosses = {
            { name = "Impaan the Imprisoner",  floor = 1, x = 0.424176, y = 0.700679 },
            { name = "Moontouched Wanderer",   floor = 1, x = 0.743205, y = 0.906292 },
            { name = "Bonesnout the Unbroken", floor = 1, x = 0.711854, y = 0.773841 },
            { name = "Withermaw",              floor = 2, x = 0.715173, y = 0.269456 },
            { name = "Tunnelweb Matriarch",    floor = 2, x = 0.661791, y = 0.262891 },
            { name = "Unbound Spirit",         floor = 4, x = 0.585684, y = 0.350858 },
            { name = "Elder Shaman Bloodmane", floor = 5, x = 0.447802, y = 0.363167 },
            { name = "Blackmaw Behemoth",      floor = 6, x = 0.558661, y = 0.347525 },
            { name = "Gortek the Apprentice",  floor = 6, x = 0.545349, y = 0.547442 },
            { name = "Varrox Bleakhoof",       floor = 7, x = 0.638101, y = 0.586847 },
        },
    },
    -- Upper Blackrock Spire: map and pins via DungeonJournal 2.0.11.
    -- via DungeonJournal 3.0.5 (6-floor clean maps + boss pins)
    ["Lower Blackrock Spire"] = {
        floors = {
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire1", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire2", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire3", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire4", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire5", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\LowerBlackrockSpire6", texRight = 1002 / 1024, texBottom = 668 / 1024 },
        },
        bosses = {
            { name = "Spirestone Butcher",       floor = 2, x = 0.499317, y = 0.582381 },
            { name = "Spirestone Battle Lord",   floor = 2, x = 0.356029, y = 0.576434 },
            { name = "Spirestone Lord Magus",    floor = 2, x = 0.378363, y = 0.632344 },
            { name = "Highlord Omokk",           floor = 2, x = 0.386629, y = 0.590617 },
            { name = "Shadow Hunter Vosh'gajin", floor = 3, x = 0.553575, y = 0.692944 },
            { name = "War Master Voone",         floor = 4, x = 0.524849, y = 0.545465 },
            { name = "Mor Grayhoof",             floor = 4, x = 0.525029, y = 0.600488 },
            { name = "Mother Smolderweb",        floor = 3, x = 0.621093, y = 0.741758 },
            { name = "Crystal Fang",             floor = 3, x = 0.665202, y = 0.712429 },
            { name = "Urok Doomhowl",            floor = 1, x = 0.454946, y = 0.557899 },
            { name = "Bannok Grimaxe",           floor = 3, x = 0.525357, y = 0.752035 },
            { name = "Burning Felguard",         floor = 1, x = 0.520053, y = 0.345374 },
            { name = "Quartermaster Zigris",     floor = 5, x = 0.539988, y = 0.844724 },
            { name = "Halycon",                  floor = 5, x = 0.379805, y = 0.840669 },
            { name = "Gizrul the Slavener",      floor = 5, x = 0.395112, y = 0.793057 },
            { name = "Ghok Bashguud",            floor = 6, x = 0.358221, y = 0.600039 },
            { name = "Overlord Wyrmthalak",      floor = 6, x = 0.575115, y = 0.600776 },
        },
    },
    ["Upper Blackrock Spire"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\UpperBlackrockSpireMap", texBottom = 683 / 1024,
            watermark = { x = 0.532076, y = 0.273166, size = 0.027, alpha = 0.14 } } },
        entrance = { floor = 1, x = 0.18657, y = 0.85541, angle = 0 },
        links = {
            { x = 0.10496, y = 0.60575, to = 2, angle = 90 },
            { x = 0.12589, y = 0.16042, to = 1, angle = 0 },
            { x = 0.12802, y = 0.50657, to = 4, angle = 270, color = { 0.30, 0.60, 1.00 } },
            { x = 0.34531, y = 0.58506, to = 3, angle = 45, color = { 0.30, 0.60, 1.00 } },
        },
        bosses = {
            { name = "Pyroguard Emberseer",     x = 0.131193, y = 0.289621 },
            { name = "Solakar Flamewreath",     x = 0.226704, y = 0.416644 },
            { name = "Jed Runewatcher",         x = 0.479862, y = 0.438287 },
            { name = "Goraluk Anvilcrack",      x = 0.430861, y = 0.438426 },
            { name = "Gyth",                    x = 0.615955, y = 0.394491 },
            { name = "Warchief Rend Blackhand", x = 0.615629, y = 0.433996 },
            { name = "The Beast",               x = 0.794356, y = 0.506141 },
            { name = "Lord Valthalak",          x = 0.765196, y = 0.661514 },
            { name = "General Drakkisath",      x = 0.459642, y = 0.730397 },
        },
    },
    -- Boss positions: falling/Ekiroth's numbered map on Discord (12 Nov 2026), via DungeonJournal 2.0.4.
    ["Krol'dok Stronghold"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\KroldokMap", texBottom = 683 / 1024 } },
        entrance = { floor = 1, x = 0.20523, y = 0.80755, angle = 180 },
        transitions = {
            { floor = 1, x = 0.567199, y = 0.349007, note = true, icon = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapGate", bossSize = 0.5, tipKey = "MAP_GATE", tipLineKey = "MAP_GATE_KROLDOK_KEY" },
        },
        bosses = {
            { name = "Slavecrusher Grox",          floor = 1, x = 0.259661, y = 0.769127 },
            { name = "Twilight Commander Zarmok",  floor = 1, x = 0.410507, y = 0.729288 },
            { name = "War Handler Ashka",          floor = 1, x = 0.621641, y = 0.527399 },
            { name = "Nar'gurk",                   floor = 1, x = 0.375316, y = 0.571385 },
            { name = "Bossman Toof",               floor = 1, x = 0.617241, y = 0.432417 },
            { name = "Overlord Mugg",              floor = 1, x = 0.684507, y = 0.204428 },
            { name = "Kroog",                      floor = 1, x = 0.506858, y = 0.386765 },
            { name = "Tunk",                       floor = 1, x = 0.691474, y = 0.493122, npcID = 259256, quest = { 94981, 94974 } },
            { name = "Zalfan Moonshadow",          floor = 1, x = 0.430974, y = 0.495575, npcID = 268423, quest = 96771 },
        },
    },
    ["Alcaz Prison"] = {

        floors = {
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\AlcazPrisonMap", texBottom = 683 / 1024 },
            { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\AlcazPrisonMap2", texBottom = 683 / 1024 },
        },
        entrance = { floor = 1, x = 0.35308, y = 0.16042, angle = 180, labelPos = "top" },
        transitions = {
            { floor = 1, to = 2, x = 0.33057, y = 0.55257, tipKey = "MAP_WREX_KEYRING" },
        },
        bosses = {
            { name = "Overseer Wrex",          floor = 1, x = 0.642512, y = 0.338681 },
            { name = "The Questioner",         floor = 1, x = 0.247116, y = 0.173262 },
            { name = "Tidemistress Ca'zass",   floor = 1, x = 0.355774, y = 0.714957 },
            { name = "Katerina the Cleaner",   floor = 2, x = 0.390484, y = 0.715281 },
            { name = "Blazeroar",              floor = 2, x = 0.661941, y = 0.714139 },
        },
    },
    ["Scholomance"] = {
        entrance = { floor = 1, x = 0.39091, y = 0.65205, angle = 0 },
        transitions = {
            { floor = 2, to = 3, x = 0.283422, y = 0.327688, tipKey = "MAP_JANDICE" },
            { floor = 2, to = 4, x = 0.399074, y = 0.881267, tipKey = "MAP_RAS_FROSTWHISPER" },
        },
        floors = {
            { uiMapID = 306, tiles = "Interface\\WorldMap\\ScholomanceOLD\\ScholomanceOLD1_" },
            { uiMapID = 307, tiles = "Interface\\WorldMap\\ScholomanceOLD\\ScholomanceOLD2_",
                grafts = { { floor = 3, scale = 0.85, from = { 0.6494, 0.4724 }, to = { 0.6467, 0.5399 }, crops = {
                    { 0.6494, 0.3597, 0.7949, 0.5772 }, { 0.7921, 0.3722, 0.9740, 0.5437 },
                    { 0.8424, 0.5521, 0.9292, 0.6023 }, { 0.6858, 0.5688, 0.7697, 0.8448 },
                    { 0.6634, 0.0920, 0.7781, 0.3680 }, { 0.7473, 0.0711, 0.8061, 0.1171 } } },
                    { floor = 3, scale = 0.85, from = { 0.6270, 0.6859 }, to = { 0.7552, 0.7160 }, crops = {
                    { 0.6270, 0.6859, 0.6774, 0.7403 } } },
                    { floor = 2, scale = 1, from = { 0.6352, 0.5198 }, to = { 0.6415, 0.5198 }, crops = {
                    { 0.6352, 0.5198, 0.6407, 0.5599 } } } },
                watermark = { x = 0.603724, y = 0.433243, size = 0.027, alpha = 0.14 } },
            { uiMapID = 308, tiles = "Interface\\WorldMap\\ScholomanceOLD\\ScholomanceOLD3_",
                grafts = { { floor = 2, scale = 1, from = { 0.645, 0.06 }, to = { 0.645, 0.06 }, crops = {
                    { 0.645, 0.06, 0.995, 0.44 }, { 0.662, 0.44, 0.995, 0.85 } } },
                    { floor = 3, scale = 1, from = { 0.423, 0.358 }, to = { 0.553, 0.318 }, crops = {
                    { 0.423, 0.358, 0.515, 0.418 } } },
                    { floor = 3, scale = 1, from = { 0.42, 0.458 }, to = { 0.575, 0.378 }, crops = {
                    { 0.42, 0.458, 0.49, 0.52 }, { 0.42, 0.52, 0.507, 0.748 } } },
                    { floor = 3, scale = 1, from = { 0.582, 0.683 }, to = { 0.622, 0.683 }, crops = {
                    { 0.582, 0.683, 0.622, 0.742 } } } } },
            { uiMapID = 309, tiles = "Interface\\WorldMap\\ScholomanceOLD\\ScholomanceOLD4_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Scholomance4_s1", x0 = 0.6493, y0 = 0.1155, x1 = 0.6932, y1 = 0.1933 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Scholomance4_s2", x0 = 0.7681, y0 = 0.2604, x1 = 0.8121, y1 = 0.3382 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Scholomance4_s3", x0 = 0.6505, y0 = 0.4453, x1 = 0.6944, y1 = 0.5231 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Scholomance4_s4", x0 = 0.3807, y0 = 0.7715, x1 = 0.4246, y1 = 0.8494 } } },
        },
        bosses = {
            { name = "Kirtonos the Herald",      floor = 2, x = 0.495287, y = 0.043744 },
            { name = "Marduk Blackpool",         floor = 2, x = 0.444101, y = 0.639847 },
            { name = "Vectus",                   floor = 2, x = 0.482528, y = 0.662531 },
            { name = "Jandice Barov",            floor = 3, x = 0.543035, y = 0.146426 },
            { name = "Rattlegore",               floor = 3, x = 0.313388, y = 0.646471 },
            { name = "Instructor Malicia",       floor = 2, x = 0.707922, y = 0.739276 },
            { name = "Doctor Theolen Krastinov", floor = 2, x = 0.851299, y = 0.531931 },
            { name = "Lorekeeper Polkelt",       floor = 2, x = 0.706996, y = 0.330375 },
            { name = "Ras Frostwhisper",         floor = 4, x = 0.406937, y = 0.884401 },
            { name = "The Ravenian",             floor = 4, x = 0.675541, y = 0.521205 },
            { name = "Lord Alexei Barov",        floor = 4, x = 0.844816, y = 0.308943 },
            { name = "Lady Illucia Barov",       floor = 4, x = 0.670937, y = 0.061587 },
            { name = "Darkmaster Gandling",      floor = 4, x = 0.682908, y = 0.302712 },
        },
    },
    ["Shaper's Terrace"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\ShapersTerraceMap", texBottom = 683 / 1024 } },
        -- shaperpins (2.1.2, M 21 Nov 2026): the swirl by the small pond in the
        -- south-west (his screenshot: "the entrance is on this whirlwind, not
        -- the other one" - not the one on the west edge); its label below it
        -- ("if you put it on top, you cover the map").
        entrance = { floor = 1, x = 0.238, y = 0.693, angle = 0, labelPos = "bottom" },
        -- shaperpins: where the bosses are, from Ed's numbered map on Discord
        -- (21 Nov 2026), listed in his order 1-10.
        bosses = {
            { name = "Titanosaur",            floor = 1, x = 0.083, y = 0.404 }, -- 1, the Path of the Shaper
            { name = "Cinder",                floor = 1, x = 0.138, y = 0.629 }, -- 2
            { name = "Vitrix",                floor = 1, x = 0.510, y = 0.300 }, -- 3, Regrowth Vestibule
            { name = "Izha'Rel and Tor'Rel",  floor = 1, x = 0.645, y = 0.387 }, -- 4
            { name = "Direhorn Matriarch",    floor = 1, x = 0.846, y = 0.602 }, -- 5, by Isiz's Pillar
            { name = "Thunderhoof",           floor = 1, x = 0.628, y = 0.736 }, -- 6
            { name = "Bolt",                  floor = 1, x = 0.426, y = 0.702 }, -- 7
            { name = "Venomridge",            floor = 1, x = 0.373, y = 0.624 }, -- 8
            { name = "Snowtalon",             floor = 1, x = 0.107, y = 0.140 }, -- 9, Tribunal of Ages
            { name = "Nanaya",                floor = 1, x = 0.734, y = 0.590 }, -- 10, Pillar of Assimilation
        },
    },

    ["Gnomeregan"] = {
        floors = {
            { uiMapID = 226, tiles = "Interface\\WorldMap\\Gnomeregan\\Gnomeregan1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan1_s1", x0 = 0.7595, y0 = 0.6452, x1 = 0.7934, y1 = 0.6961 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan1_s2", x0 = 0.3333, y0 = 0.5838, x1 = 0.3863, y1 = 0.6872 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan1_s3", x0 = 0.3932, y0 = 0.7035, x1 = 0.4482, y1 = 0.7680 } } },
            { uiMapID = 227, tiles = "Interface\\WorldMap\\Gnomeregan\\Gnomeregan2_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan2_s1", x0 = 0.7435, y0 = 0.4431, x1 = 0.7774, y1 = 0.4940 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan2_s2", x0 = 0.2275, y0 = 0.6587, x1 = 0.2615, y1 = 0.7096 } } },
            { uiMapID = 228, tiles = "Interface\\WorldMap\\Gnomeregan\\Gnomeregan3_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan3_s1", x0 = 0.4172, y0 = 0.8578, x1 = 0.4511, y1 = 0.9087 } } },
            { uiMapID = 229, tiles = "Interface\\WorldMap\\Gnomeregan\\Gnomeregan4_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Gnomeregan4_s1", x0 = 0.2984, y0 = 0.2740, x1 = 0.3323, y1 = 0.3249 } } },
        },
        entrance = { floor = 1, x = 0.64254, y = 0.27836, angle = 0 },

        transitions = {
            { floor = 1, to = 2, x = 0.54559, y = 0.40973, labelKey = "MAP_JUMP_LEVEL" },
            { floor = 1, to = 2, x = 0.48742, y = 0.87788 },
            { floor = 1, to = 2, x = 0.437684, y = 0.752272 },
            { floor = 2, to = 3, x = 0.433767, y = 0.847876 },
            { floor = 3, to = 4, x = 0.492923, y = 0.707544, tipKey = "MAP_ELEVATOR_LEVEL" },
            { floor = 3, to = 4, x = 0.224495, y = 0.521042 },
            { floor = 4, to = 3, x = 0.722166, y = 0.763714, tipKey = "MAP_ELEVATOR_LEVEL" },
        },
        bosses = {
            { name = "Grubbis",               floor = 1, x = 0.776448, y = 0.671127 },
            { name = "Viscous Fallout",       floor = 2, x = 0.760165, y = 0.469604 },
            { name = "Electrocutioner 6000",  floor = 2, x = 0.245374, y = 0.684458 },
            { name = "Crowd Pummeler 9-60",   floor = 3, x = 0.434635, y = 0.883718 },
            { name = "Mekgineer Thermaplugg", floor = 4, x = 0.315125, y = 0.299351 },
        },
    },
    ["Razorfen Kraul"] = {
        floors = { { uiMapID = 301, tiles = "Interface\\WorldMap\\RazorfenKraul\\RazorfenKraul1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\RazorfenKraul1_s1", x0 = 0.2036, y0 = 0.2874, x1 = 0.2375, y1 = 0.3383 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\RazorfenKraul1_s2", x0 = 0.5589, y0 = 0.2874, x1 = 0.5928, y1 = 0.3383 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\RazorfenKraul1_s3", x0 = 0.8593, y0 = 0.3937, x1 = 0.8932, y1 = 0.4446 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\RazorfenKraul1_s4", x0 = 0.7914, y0 = 0.4955, x1 = 0.8253, y1 = 0.5464 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\RazorfenKraul1_s5", x0 = 0.0649, y0 = 0.6602, x1 = 0.0988, y1 = 0.7111 } } } },
        entrance = { floor = 1, x = 0.714, y = 0.840, angle = 180 },
        turnins = {
            { npc = "Willix the Importer", floor = 1, x = 0.380, y = 0.840 },
        },
        -- Ladder notes (no level change): how to get across to Roogug.
        transitions = {
            { floor = 1, x = 0.606, y = 0.725, note = true, labelKey = "MAP_RFK_WALLJUMP" },
            { floor = 1, x = 0.626, y = 0.562, note = true, labelKey = "MAP_RFK_VINE" },
        },
        bosses = {
            -- Roogug: alcove across the vine, first left after the entrance.
            { name = "Roogug",                 x = 0.646, y = 0.430 },
            { name = "Aggem Thorncurse",       x = 0.808, y = 0.521 },
            { name = "Death Speaker Jargba",   x = 0.876, y = 0.419 },
            { name = "Earthcaller Halmgar",    x = 0.498, y = 0.473 }, -- author's green mark
            { name = "Overlord Ramtusk",       x = 0.576, y = 0.313 },
            { name = "Charlga Razorflank",     x = 0.221, y = 0.313 },
            { name = "Agathelos the Raging",  x = 0.082, y = 0.686 },
        },
    },
    -- Loksey from Wowhead (zone 796 floor 2). Arcanist Doan has no published coordinates yet.
    ["Scarlet Monastery: Library"] = {
        floors = { { uiMapID = 303, tiles = "Interface\\WorldMap\\ScarletMonastery\\ScarletMonastery2_" } },
        -- smlibentrance (2.1.7, M 26 Nov 2026: "Scarlet Monastery Library does
        -- not have our entrance. You should put the entrance on the whirlwind,
        -- and the entrance text should be below it. Below it to the left"):
        -- the swirl at the top left; its name under it, to the left, on the
        -- bare parchment beside the corridor.
        entrance = { floor = 1, x = 0.130, y = 0.245, angle = 180, labelPos = "bottomleft" },
        bosses = {
            { name = "Houndmaster Loksey", x = 0.302, y = 0.846 },
            { name = "Arcanist Doan",      x = 0.835, y = 0.740 },
        },
    },
    -- Boss spots from Wowhead's map data (the same map art and coordinates the
    -- client uses). Whitemane waits in the round room behind the altar.
    ["Scarlet Monastery: Armory"] = {
        floors = { { uiMapID = 304, tiles = "Interface\\WorldMap\\ScarletMonastery\\ScarletMonastery3_" } },
        entrance = { floor = 1, x = 0.610, y = 0.945, angle = 0 },
        bosses = {
            { name = "Herod", x = 0.785, y = 0.118 },
        },
    },
    ["Scarlet Monastery: Cathedral"] = {
        floors = { { uiMapID = 305, tiles = "Interface\\WorldMap\\ScarletMonastery\\ScarletMonastery4_" } },
        entrance = { floor = 1, x = 0.618, y = 0.915, angle = 0 },
        bosses = {
            { name = "High Inquisitor Fairbanks",  x = 0.555, y = 0.250 },
            { name = "Scarlet Commander Mograine", x = 0.490, y = 0.285 },
            { name = "High Inquisitor Whitemane",  x = 0.490, y = 0.165 },
        },
    },
    -- Spots taken from the same encounters on Wowhead's map of this instance
    -- (Tuten'kash by the gong, Mordresh at the Bone Pile, Glutton on the
    -- spiral path, Amnennar on top of the Spiral of Thorns).
    ["Razorfen Downs"] = {
        floors = { { uiMapID = 300, tiles = "Interface\\WorldMap\\RazorfenDowns\\RazorfenDowns1_" } },
        entrance = { floor = 1, x = 0.234, y = 0.185, angle = 90 },
        turnins = {
            { npc = "Belnistrasz", floor = 1, x = 0.479, y = 0.540 },
        },
        bosses = {
            { name = "Tuten'kash",               x = 0.589, y = 0.342 },
            { name = "Mordresh Fire Eye",        x = 0.860, y = 0.467 },
            { name = "Glutton",                  x = 0.345, y = 0.664 },
            { name = "Amnennar the Coldbringer", x = 0.455, y = 0.582 },
        },
    },
    -- Uldaman and Zul'Farrak: boss spots from Wowhead's map data (same map art
    -- and coordinates as the client).
    ["Blackrock Depths"] = {
        floors = {
            { uiMapID = 242, tiles = "Interface\\WorldMap\\BlackrockDepths\\BlackrockDepths1_" },
            { uiMapID = 243, tiles = "Interface\\WorldMap\\BlackrockDepths\\BlackrockDepths2_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackrockDepths2_s1", x0 = 0.3483, y0 = 0.6213, x1 = 0.3822, y1 = 0.6751 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackrockDepths2_s2", x0 = 0.4770, y0 = 0.6033, x1 = 0.5160, y1 = 0.6677 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackrockDepths2_s3", x0 = 0.7834, y0 = 0.0883, x1 = 0.8194, y1 = 0.1467 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackrockDepths2_s4", x0 = 0.8952, y0 = 0.0883, x1 = 0.9311, y1 = 0.1482 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackrockDepths2_s5", x0 = 0.5749, y0 = 0.6228, x1 = 0.6118, y1 = 0.6856 } } },
        },
        entrance = { floor = 1, x = 0.32966, y = 0.79421, angle = 180 },
        spreadPins = true,
        bosses = {
            { name = "High Interrogator Gerstahn", floor = 1, x = 0.474489, y = 0.922211 },
            { name = "Lord Roccor",                floor = 1, x = 0.556679, y = 0.670103 },
            { name = "Houndmaster Grebmar",        floor = 1, x = 0.535839, y = 0.573298 },
            { name = "Bael'Gar",                   floor = 1, x = 0.251195, y = 0.534686 },
            { name = "Lord Incendius",             floor = 1, x = 0.564628, y = 0.311503 },
            { name = "Fineous Darkvire",           floor = 1, x = 0.635228, y = 0.211189 },
            { name = "Gorosh the Dervish",         floor = 1, x = 0.517563, y = 0.620609, group = "ring" },
            { name = "Grizzle",                    floor = 1, x = 0.534702, y = 0.634904, group = "ring" },
            { name = "Eviscerator",                floor = 1, x = 0.534686, y = 0.665378, group = "ring" },
            { name = "Ok'thor the Breaker",        floor = 1, x = 0.517889, y = 0.680074, group = "ring" },
            { name = "Anub'shiah",                 floor = 1, x = 0.501122, y = 0.665202, group = "ring" },
            { name = "Hedrum the Creeper",         floor = 1, x = 0.500754, y = 0.635544, group = "ring" },
            { name = "Pyromancer Loregrain",       floor = 2, x = 0.549868, y = 0.948451 },
            { name = "Warder Stilgiss",            floor = 2, x = 0.602454, y = 0.659797 },
            { name = "Lord Incendius",             floor = 2, x = 0.564061, y = 0.602133 },
            { name = "Fineous Darkvire",           floor = 2, x = 0.613217, y = 0.514293 },
            { name = "General Angerforge",         floor = 2, x = 0.363401, y = 0.823973 },
            { name = "Golem Lord Argelmach",       floor = 2, x = 0.364932, y = 0.651735 },
            { name = "Hurley Blackbreath",         floor = 2, x = 0.470067, y = 0.596843 },
            { name = "Ribbly Screwspigot",         floor = 2, x = 0.483411, y = 0.587388 },
            { name = "Plugger Spazzring",          floor = 2, x = 0.500171, y = 0.611161 },
            { name = "Phalanx",                    floor = 2, x = 0.522278, y = 0.629437 },
            { name = "Ambassador Flamelash",       floor = 2, x = 0.538144, y = 0.485894 },
            { name = "The Seven",                  floor = 2, x = 0.538551, y = 0.247795 },
            { name = "Magmus",                     floor = 2, x = 0.796865, y = 0.118374 },
            { name = "Princess Moira Bronzebeard", floor = 2, x = 0.948608, y = 0.118561 },
            { name = "Emperor Dagran Thaurissan",  floor = 2, x = 0.898672, y = 0.118561 },
        },
        groups = {
            ring = { floor = 1, x = 0.514667, y = 0.638466, nameKey = "MAP_RING_OF_LAW" },
        },
    },
    ["Uldaman"] = {
        floors = {
            { uiMapID = 230, tiles = "Interface\\WorldMap\\Uldaman\\Uldaman1_" },
            { uiMapID = 231, tiles = "Interface\\WorldMap\\Uldaman\\Uldaman2_" },
        },
        entrance = { floor = 1, x = 0.679, y = 0.725, angle = 0 }, -- the swirl right of the Hall of the Keepers
        turnins = {
            { npc = "Remains of a Paladin", floor = 1, x = 0.533, y = 0.638 },
            { npc = "Baelog", floor = 1, x = 0.638, y = 0.948 },
            { npc = "Hammertoe Grez", floor = 1, x = 0.470, y = 0.580 },
            { npc = "The Discs of Norgannon", floor = 2, x = 0.501, y = 0.331 },
        },
        bosses = {
            { name = "The Lost Dwarves",     floor = 1, x = 0.584, y = 0.920 },
            { name = "Revelosh",             floor = 1, x = 0.534, y = 0.725 },
            { name = "Ironaya",              floor = 1, x = 0.372, y = 0.739 },
            { name = "Ancient Stone Keeper", floor = 1, x = 0.475, y = 0.440 },
            { name = "Galgann Firehammer",   floor = 1, x = 0.267, y = 0.327 },
            { name = "Grimlok",              floor = 1, x = 0.219, y = 0.256 },
            { name = "Obsidian Sentinel",    floor = 1, x = 0.287, y = 0.601 }, -- Echomok Cavern, by the back entrance (DungeonJournal 2.1.3)
            { name = "Archaedas",            floor = 2, x = 0.553, y = 0.504 },
        },
    },
    ["Zul'Farrak"] = {
        -- This client has no Zul'Farrak map, so the game's map art is bundled.
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\ZulFarrakMap", texBottom = 683 / 1024 } },
        entrance = { floor = 1, x = 0.552, y = 0.880, angle = 0 },
        bosses = {
            { name = "Antu'sul",              x = 0.646, y = 0.276 },
            { name = "Witch Doctor Zum'rah",  x = 0.442, y = 0.176 },
            { name = "Shadowpriest Sezz'ziz", x = 0.296, y = 0.174 },
            -- DungeonJournal 2.1.7 (zfpins: a player's marked map): Bly on the pyramid where
            -- Dustwraith was (Dustwraith off the map), Theka and Velratha added.
            { name = "Sergeant Bly",          x = 0.331, y = 0.158 },
            { name = "Theka the Martyr",      x = 0.528, y = 0.269 },
            { name = "Hydromancer Velratha",  x = 0.289, y = 0.366 },
            { name = "Gahz'rilla",            x = 0.312, y = 0.414 },
            { name = "Zerillis",              x = 0.548, y = 0.401 },
            { name = "Sandarr Dunereaver",    x = 0.524, y = 0.428 },
            { name = "Ruuzlu",                x = 0.432, y = 0.342 },
            { name = "Chief Ukorz Sandscalp", x = 0.422, y = 0.329 },
        },
    },
    ["Scarlet Monastery: Graveyard"] = {
        floors = { { uiMapID = 302, tiles = "Interface\\WorldMap\\ScarletMonastery\\ScarletMonastery1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\ScarletMonastery1_s1", x0 = 0.2285, y0 = 0.5404, x1 = 0.2625, y1 = 0.5913 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\ScarletMonastery1_s2", x0 = 0.7066, y0 = 0.5749, x1 = 0.7405, y1 = 0.6257 } } } },
        entrance = { floor = 1, x = 0.841, y = 0.831, angle = 180 },
        bosses = {
            { name = "Interrogator Vishas", x = 0.724, y = 0.600 },
            { name = "Bloodmage Thalnos",   x = 0.246, y = 0.566 },
        },
    },
    ["Excavation Site: Wetlands"] = {
        floors = { { texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\ExcavationSiteMap", texBottom = 683 / 1024 } },
        entrance = { floor = 1, x = 0.888, y = 0.258, angle = 180, labelPos = "top" }, -- the swirl at the right of the map
        -- insidequest: quest NPCs inside (Warcraft Tavern's screenshots):
        -- Ardin Grassman up on the wooden tower by the Relic Guardian (just
        -- beside its portrait), Daewyn Songblade's body in a tent at the Lost
        -- Dig Site, by the dig and the bones.
        turnins = {
            { npc = "Ardin Grassman", x = 0.262, y = 0.668 },
            { npc = "Daewyn Songblade", x = 0.074, y = 0.497 },
        },
        -- Boss spots as marked by Exehn on the map (2026-10-06).
        -- questmob: Highland Horror is not a boss but the quest's target
        -- (Horrors in the Highland): its portrait carries the game's quest
        -- badge (the yellow ! of a quest mob's target portrait). Where
        -- Exehn fought it (2026-11-09): the path north of the Lost Dig Site
        -- (Wowhead has no spot for it).
        bosses = {
            { name = "Saltspine",       x = 0.550, y = 0.361 },
            { name = "Shadetooth",      x = 0.305, y = 0.484 },
            { name = "Relic Guardian",  x = 0.324, y = 0.687 },
            { name = "Highland Horror", x = 0.082, y = 0.405, npcID = 260808, quest = 95646 },
        },
    },
    ["Ragefire Chasm"] = {
        floors = { { uiMapID = 213, tiles = "Interface\\WorldMap\\Ragefire\\Ragefire1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Ragefire1_s1", x0 = 0.5259, y0 = 0.2725, x1 = 0.5599, y1 = 0.3234 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Ragefire1_s2", x0 = 0.3752, y0 = 0.5584, x1 = 0.4092, y1 = 0.6093 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Ragefire1_s3", x0 = 0.6806, y0 = 0.6213, x1 = 0.7146, y1 = 0.6722 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Ragefire1_s4", x0 = 0.3253, y0 = 0.7904, x1 = 0.3593, y1 = 0.8413 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Ragefire1_1", x0 = 0.0150, y0 = 0.0120, x1 = 0.5948, y1 = 0.1497 } } } },
        entrance = { floor = 1, x = 0.610, y = 0.075, angle = 200 },
        bosses = {
            { name = "Oggleflint",             x = 0.561, y = 0.378 },
            { name = "Taragaman the Hungerer", x = 0.405, y = 0.570 },
            { name = "Jergosh the Invoker",    x = 0.340, y = 0.815 },
            { name = "Bazzalan",               x = 0.422, y = 0.842 },
        },
    },
    ["The Deadmines"] = {
        transitions = {
            { floor = 1, to = 2, x = 0.651423, y = 0.686215 },
        },
        floors = {
            { uiMapID = 291, tiles = "Interface\\WorldMap\\TheDeadmines\\TheDeadmines1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines1_s1", x0 = 0.3313, y0 = 0.5898, x1 = 0.3653, y1 = 0.6407 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines1_s2", x0 = 0.4671, y0 = 0.8323, x1 = 0.5230, y1 = 0.8982 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines1_1", x0 = 0.3194, y0 = 0.0150, x1 = 0.6996, y1 = 0.1347 } } },
            { uiMapID = 292, tiles = "Interface\\WorldMap\\TheDeadmines\\TheDeadmines2_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines2_s1", x0 = 0.1088, y0 = 0.7365, x1 = 0.1427, y1 = 0.7874 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines2_s2", x0 = 0.5908, y0 = 0.3428, x1 = 0.6248, y1 = 0.3937 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheDeadmines2_s3", x0 = 0.5650, y0 = 0.4160, x1 = 0.6168, y1 = 0.4840, alpha = 1.0 } } },
        },
        entrance = { floor = 1, x = 0.29555, y = 0.13524, angle = -15 },
        bosses = {
            { name = "Rhahk'Zor",         floor = 1, x = 0.365989, y = 0.610182 },
            { name = "Miner Johnson",     floor = 1, x = 0.523742, y = 0.502311 },
            { name = "Sneed's Shredder",  floor = 1, x = 0.475559, y = 0.865646 },
            { name = "Sneed",             floor = 1, x = 0.535716, y = 0.865869 },
            { name = "Gilnid",            floor = 2, x = 0.122334, y = 0.755835 },
            { name = "Mr. Smite",         floor = 2, x = 0.515981, y = 0.170755 },
            { name = "Captain Greenskin", floor = 2, x = 0.575205, y = 0.350486 },
            { name = "Edwin VanCleef",    floor = 2, x = 0.605984, y = 0.452755 },
            { name = "Cookie",            floor = 2, x = 0.665792, y = 0.430508 },
        },
    },
    ["Wailing Caverns"] = {
        -- The game's own map of Wailing Caverns is the one from patch 4.1,
        -- after Blizzard cut the eastern maze out of the dungeon. Forever has
        -- the whole original cave, so the journal shows its own copy of the
        -- full map from before that patch (Media\\Maps\\WailingCavernsFull,
        -- 1002x668 in a 1024x1024 texture). The west half is the same on both,
        -- so its pins did not move.
        floors = { { uiMapID = 279, tiles = "Interface\\WorldMap\\WailingCaverns\\WailingCaverns1_",
            texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\WailingCavernsFull", texRight = 1002 / 1024, texBottom = 668 / 1024 } },
        entrance = { floor = 1, x = 0.465, y = 0.590, angle = 200 },
        -- Route: Anacondra on the west side of the first big chamber, drop
        -- into the ravine west to Cobrahn, back through the river (Kresh),
        -- then into the eastern maze: Pythas up in the Winding Chasm, Skum by
        -- the pool in the far south-east, the Faerie Dragon's caves, and the
        -- rooms by the Crag of the Everliving where Serpentis stands right
        -- before Verdan. Mutanus appears at Naralex after the escort.
        -- Pythas and Skum sit on the full map's printed skulls in the east.
        bosses = {
            { name = "Lady Anacondra",        x = 0.310, y = 0.430 },
            { name = "Kresh",                 x = 0.385, y = 0.350 },
            { name = "Lord Cobrahn",          x = 0.155, y = 0.570 },
            { name = "Lord Pythas",           x = 0.856, y = 0.289 },
            { name = "Skum",                  x = 0.927, y = 0.792 },
            { name = "Deviate Faerie Dragon", x = 0.580, y = 0.600 },
            { name = "Lord Serpentis",        x = 0.615, y = 0.535 },
            { name = "Verdan the Everliving", x = 0.545, y = 0.460 },
            { name = "Mutanus the Devourer",  x = 0.345, y = 0.130 },
        },
    },
    ["Shadowfang Keep"] = {
        transitions = {
            { floor = 1, to = 2, x = 0.35823, y = 0.67531, dir = "up" },
            { floor = 2, to = 3, x = 0.43029, y = 0.35718, dir = "up" },
            { floor = 3, to = 4, x = 0.43259, y = 0.74484, dir = "up" },
        },
        floors = {
            { uiMapID = 310, tiles = "Interface\\WorldMap\\ShadowfangKeep\\ShadowfangKeep1_",
                texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\ShadowfangKeep1Fresh", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { uiMapID = 316, tiles = "Interface\\WorldMap\\ShadowfangKeep\\ShadowfangKeep7_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\ShadowfangKeep7_s1", x0 = 0.5539, y0 = 0.7859, x1 = 0.6228, y1 = 0.8937 } } },
            { uiMapID = 313, texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\ShadowfangKeep313Fresh", texRight = 1002 / 1024, texBottom = 668 / 1024 },
            { uiMapID = 315, tiles = "Interface\\WorldMap\\ShadowfangKeep\\ShadowfangKeep6_",
                texture = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Maps\\ShadowfangKeep6Fresh", texRight = 1002 / 1024, texBottom = 668 / 1024 },
        },
        entrance = { floor = 1, x = 0.70596, y = 0.60575, angle = 0 },
        turnins = {
            { npc = "Deathstalker Vincent", floor = 1, x = 0.55837, y = 0.62228 },
        },
        bosses = {
            { name = "Rethilgore",                 floor = 1, x = 0.670258, y = 0.715498 },
            { name = "Fel Steed / Shadow Charger", floor = 1, x = 0.322328, y = 0.595242 },
            { name = "Commander Springvale",       floor = 1, x = 0.279853, y = 0.600776 },
            { name = "Razorclaw the Butcher",      floor = 1, x = 0.327571, y = 0.447566 },
            { name = "Baron Silverlaine",          floor = 1, x = 0.162205, y = 0.807306 },
            { name = "Deathsworn Captain",         floor = 2, x = 0.630524, y = 0.525129 },
            { name = "Odo the Blindwatcher",       floor = 2, x = 0.583902, y = 0.828232 },
            { name = "Fenrus the Devourer",        floor = 3, x = 0.543309, y = 0.538213 },
            { name = "Arugal's Voidwalker",        floor = 3, x = 0.593391, y = 0.538662 },
            { name = "Wolf Master Nandos",         floor = 4, x = 0.590617, y = 0.533316 },
            { name = "Archmage Arugal",            floor = 4, x = 0.625313, y = 0.191509 },
        },
    },
    ["The Stockade"] = {
        floors = { { uiMapID = 225, tiles = "Interface\\WorldMap\\TheStockade\\TheStockade1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\TheStockade1_s1", x0 = 0.7685, y0 = 0.4311, x1 = 0.8024, y1 = 0.4820 } } } },
        entrance = { floor = 1, x = 0.500, y = 0.815, angle = 0 },
        bosses = {
            -- DungeonJournal 2.0.10/2.1.7 (stockpins): the rooms of a player's marked
            -- map, lined up on the two round rooms; Targorr walks several spots.
            { name = "Targorr the Dread",   x = 0.440, y = 0.445 },
            { name = "Kam Deepfury",        x = 0.692, y = 0.288 },
            { name = "Hamhock",             x = 0.780, y = 0.457 },
            { name = "Bazil Thredd",        x = 0.864, y = 0.527 },
            { name = "Dextren Ward",        x = 0.215, y = 0.261 },
            { name = "Bruegal Ironknuckle", x = 0.291, y = 0.444 },
        },
    },
    ["Blackfathom Deeps"] = {
        transitions = {
            { floor = 1, to = 2, x = 0.615, y = 0.700 },
            { floor = 2, to = 3, x = 0.470, y = 0.700, labelKey = "MAP_SWIM_LEVEL" },
        },
        floors = {
            { uiMapID = 221, tiles = "Interface\\WorldMap\\BlackFathomDeeps\\BlackFathomDeeps1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_s1", x0 = 0.0818, y0 = 0.3728, x1 = 0.1158, y1 = 0.4237 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_s2", x0 = 0.3114, y0 = 0.5793, x1 = 0.3453, y1 = 0.6302 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_s3", x0 = 0.5289, y0 = 0.5479, x1 = 0.5629, y1 = 0.5988 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_1", x0 = 0.2146, y0 = 0.0075, x1 = 0.4391, y1 = 0.1093 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_2", x0 = 0.4691, y0 = 0.0075, x1 = 0.8044, y1 = 0.1093 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps1_3", x0 = 0.4242, y0 = 0.0075, x1 = 0.4890, y1 = 0.0719 } } },
            { uiMapID = 222, tiles = "Interface\\WorldMap\\BlackFathomDeeps\\BlackFathomDeeps2_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps2_s1", x0 = 0.5090, y0 = 0.7934, x1 = 0.5429, y1 = 0.8443 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps2_s2", x0 = 0.8263, y0 = 0.8398, x1 = 0.8603, y1 = 0.8907 } } },
            { uiMapID = 223, tiles = "Interface\\WorldMap\\BlackFathomDeeps\\BlackFathomDeeps3_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\BlackFathomDeeps3_s1", x0 = 0.5569, y0 = 0.2799, x1 = 0.5908, y1 = 0.3308 } } },
        },
        entrance = { floor = 1, x = 0.455, y = 0.085, angle = -20 },
        turnins = {
            { npc = "Argent Guard Thaelrid", floor = 1, x = 0.208, y = 0.753 },
        },
        -- Quest objectives you click or loot on the spot (not kills / drops).
        -- Positions from Wowhead's spawn data for the same map.
        -- Switched off for now (shown later):
        -- objectives = {
        --     { floor = 1, x = 0.330, y = 0.413, questID = 971, quest = "Knowledge in the Deeps", textKey = "MAP_OBJ_BFD_CHEST" },
        --     { floor = 2, x = 0.414, y = 0.754, questID = 6921, quest = "Amongst the Ruins", textKey = "MAP_OBJ_BFD_FATHOM" },
        -- },
        bosses = {
            { name = "Ghamoo-ra",            floor = 1, x = 0.325, y = 0.605 },
            { name = "Lady Sarevess",        floor = 1, x = 0.110, y = 0.385 },
            { name = "Gelihast",             floor = 1, x = 0.540, y = 0.575 },
            { name = "Lorgus Jett",          floor = 2, x = 0.325, y = 0.700 },
            { name = "Baron Aquanis",        floor = 2, x = 0.420, y = 0.720, npcID = 12876 }, -- not a journal boss: portrait from its NPC ID
            { name = "Twilight Lord Kelris", floor = 2, x = 0.525, y = 0.810 },
            { name = "Aku'mai",              floor = 2, x = 0.855, y = 0.860 },
            { name = "Old Serra'kis",        floor = 3, x = 0.585, y = 0.290 },
        },
    },
    -- Maps added 1.6.5: client map art by UiMapID (floor order and boss spots
    -- from Wowhead's map data and the Classic spawn database, converted with
    -- the client's own UiMapAssignment regions).
    ["Dire Maul: North"] = {
        entrance = { floor = 1, x = 0.71762, y = 0.92426, angle = 0 },
        floors = { { uiMapID = 235, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\DireMaul1_s1", x0 = 0.5968, y0 = 0.6586, x1 = 0.6208, y1 = 0.7066 } } } },
        bosses = {
            { name = "Guard Mol'dar",          x = 0.695216, y = 0.760259 },
            { name = "Stomper Kreeg",          x = 0.622367, y = 0.647825 },
            { name = "Guard Fengus",           x = 0.494844, y = 0.780676 },
            { name = "Guard Slip'kik",         x = 0.266592, y = 0.571574 },
            { name = "Captain Kromcrush",      x = 0.318265, y = 0.506319 },
            { name = "Cho'Rush the Observer",  x = 0.300704, y = 0.290674 },
            { name = "King Gordok",            x = 0.319706, y = 0.229685 },
        },
    },
    ["Dire Maul: West"] = {
        entrance = { floor = 1, x = 0.935, y = 0.507, angle = 180, labelPos = "top" },
        turnins = {
            { npc = "Shen'dralar Ancient", floor = 1, x = 0.280, y = 0.420 },
        },
        floors = {
            { uiMapID = 236, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul2_" }, -- Capital Gardens
            { uiMapID = 237, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul3_" }, -- Court of the Highborne
            { uiMapID = 238, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul4_" }, -- Prison of Immol'thar
        },
        bosses = {
            { name = "Tendris Warpwood",   floor = 1, x = 0.336, y = 0.536 },
            { name = "Illyanna Ravenoak",  floor = 1, x = 0.203, y = 0.776 },
            { name = "Magister Kalendris", floor = 2, x = 0.338, y = 0.450 },
            { name = "Tsu'zee",            floor = 2, x = 0.322, y = 0.143 },
            { name = "Immol'thar",         floor = 3, x = 0.349, y = 0.575 },
            { name = "Prince Tortheldrin", floor = 3, x = 0.622, y = 0.231 },
        },
    },
    ["Dire Maul: East"] = {
        entrance = { floor = 1, x = 0.06941, y = 0.39323, angle = 0 },
        floors = {
            { uiMapID = 239, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul5_" },
            { uiMapID = 240, tiles = "Interface\\WorldMap\\DireMaul\\DireMaul6_" },
        },
        bosses = {
            { name = "Pusillin",              floor = 1, x = 0.761415, y = 0.445408 },
            { name = "Lethtendris",           floor = 1, x = 0.438635, y = 0.481692 },
            { name = "Zevrim Thornhoof",      floor = 2, x = 0.575703, y = 0.743943 },
            { name = "Hydrospawn",            floor = 2, x = 0.536453, y = 0.715281 },
            { name = "Alzzin the Wildshaper", floor = 2, x = 0.566153, y = 0.288821 },
        },
    },
    ["Maraudon"] = {

        entrance = { floor = 1, x = 0.61888, y = 0.28106, angle = 0 },
        entrances = {
            { floor = 1, x = 0.61888, y = 0.28106, angle = 0, labelKey = "MAP_ENTRANCE_ORANGE", color = { 1.00, 0.55, 0.10 } },
            { floor = 1, x = 0.76438, y = 0.65947, angle = 0, labelKey = "MAP_ENTRANCE_PURPLE", color = { 0.78, 0.45, 1.00 } },
        },
        turnins = {
            { npc = "Celebras the Redeemed", floor = 2, x = 0.24595, y = 0.14321 },
        },
        floors = {
            { uiMapID = 280, tiles = "Interface\\WorldMap\\Maraudon\\Maraudon1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Maraudon1_s1", x0 = 0.4740, y0 = 0.4565, x1 = 0.5460, y1 = 0.6093 } } },
            { uiMapID = 281, tiles = "Interface\\WorldMap\\Maraudon\\Maraudon2_" },
        },
        bosses = {
            { name = "Noxxion",               floor = 1, x = 0.362527, y = 0.098353 },
            { name = "Razorlash",             floor = 1, x = 0.166149, y = 0.344534 },
            { name = "Lord Vyletongue",       floor = 1, x = 0.378711, y = 0.704661 },
            { name = "Meshlok the Harvester", floor = 1, x = 0.246699, y = 0.874436 },
            { name = "Celebras the Cursed",   floor = 2, x = 0.245905, y = 0.143276 },
            { name = "Landslide",             floor = 2, x = 0.408574, y = 0.487338 },
            { name = "Tinkerer Gizlock",      floor = 2, x = 0.484591, y = 0.686332 },
            { name = "Rotgrip",               floor = 2, x = 0.413631, y = 0.817353 },
            { name = "Princess Theradras",    floor = 2, x = 0.258893, y = 0.788317 },
        },
    },
    ["Stratholme: Living"] = {
        entrance = { floor = 1, x = 0.67531, y = 0.87788, angle = 0 },
        floors = { { uiMapID = 317, tiles = "Interface\\WorldMap\\Stratholme\\Stratholme1_", patches = { { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Stratholme1_s1", x0 = 0.2664, y0 = 0.3832, x1 = 0.3154, y1 = 0.4506 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Stratholme1_s2", x0 = 0.2425, y0 = 0.7260, x1 = 0.2895, y1 = 0.7980 }, { tex = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\MapPatches\\Stratholme1_s3", x0 = 0.4740, y0 = 0.1467, x1 = 0.5170, y1 = 0.2186 } } } },
        bosses = {
            { name = "Skul",                   x = 0.574555, y = 0.652491 },
            { name = "Hearthsinger Forresten", x = 0.605811, y = 0.327688 },
            { name = "The Unforgiven",         x = 0.734656, y = 0.204513 },
            { name = "Timmy the Cruel",        x = 0.386629, y = 0.359388 },
            { name = "Ezra Grimm",             x = 0.558155, y = 0.684252 },
            { name = "Malor the Zealous",      x = 0.297561, y = 0.408768 },
            { name = "Crimson Hammersmith",    x = 0.127027, y = 0.483411 },
            { name = "Cannon Master Willey",   x = 0.042712, y = 0.510561 },
            { name = "Archivist Galford",      x = 0.272982, y = 0.750129 },
            { name = "Balnazzar",              x = 0.204262, y = 0.818903 },
        },
    },
    ["Stratholme: Undead"] = {
        entrance = { floor = 1, x = 0.65857, y = 0.90255, angle = 0 },
        floors = { { uiMapID = 318, tiles = "Interface\\WorldMap\\Stratholme\\Stratholme2_" } },
        bosses = {
            { name = "Magistrate Barthilas", x = 0.566364, y = 0.161533 },
            { name = "Stonespine",           x = 0.649789, y = 0.489622 },
            { name = "Nerub'enkan",          x = 0.572763, y = 0.461689 },
            { name = "Baroness Anastari",    x = 0.745571, y = 0.469158 },
            { name = "Maleki the Pallid",    x = 0.674264, y = 0.227796 },
            { name = "Ramstein the Gorger",  x = 0.456102, y = 0.198334 },
            { name = "Baron Rivendare",      x = 0.372307, y = 0.199161 },
        },
    },
    ["Sunken Temple"] = {
        turnins = {
            { npc = "Altar of Hakkar", floor = 1, x = 0.501, y = 0.358 },
            { npc = "Idol of Hakkar", floor = 1, x = 0.501, y = 0.477 },
            { npc = "Essence Font", floor = 1, x = 0.719, y = 0.803 },
        },
        floors = { { uiMapID = 220, tiles = "Interface\\WorldMap\\TheTempleOfAtalHakkar\\TheTempleOfAtalHakkar1_" } },
        bosses = {
            { name = "Avatar of Hakkar",       x = 0.243, y = 0.459 },
            { name = "Jammal'an the Prophet",  x = 0.760, y = 0.370 },
            { name = "Ogom the Wretched",      x = 0.780, y = 0.385 },
            -- The four dragonkin wait together on the same ledge.
            { name = "Dreamscythe",            x = 0.430, y = 0.865 },
            { name = "Weaver",                 x = 0.478, y = 0.830 },
            { name = "Morphaz",                x = 0.461, y = 0.845 },
            { name = "Hazzas",                 x = 0.448, y = 0.851 },
            { name = "Shade of Eranikus",      x = 0.686, y = 0.874 },
        },
    },
}

-- Curated numbered Atlas-style POIs for the Map Legend drawer
local DUNGEON_MAP_POIS = {
    ["Ragefire Chasm"] = {
        { floor = 1, x = 0.520, y = 0.250, label = "Maur Grimtotem (Corpse)", note = "Loot Maur's Satchel for 'Returning the Lost Satchel'." },
    },
    ["Wailing Caverns"] = {
        { floor = 1, x = 0.475, y = 0.575, label = "Disciple of Naralex", note = "Speak after defeating all four Fanglords to begin the awakening ritual." },
        { floor = 1, x = 0.335, y = 0.145, label = "Naralex's Chamber", note = "Protect the Disciple of Naralex from waves until Mutanus the Devourer spawns." },
    },
    ["The Deadmines"] = {
        { floor = 1, x = 0.595, y = 0.590, label = "Goblin Foundry Door", note = "Requires Defias Gunpowder from the Blastmaster room to blow open the Ironclad Cove gate." },
        { floor = 2, x = 0.340, y = 0.520, label = "Defias Cannon", note = "Load with Defias Gunpowder to breach the Ironclad Cove door." },
    },
    ["Shadowfang Keep"] = {
        { floor = 1, x = 0.650, y = 0.695, label = "Courtyard Prisoners", note = "Speak to Deathstalker Adamant / Sorcerer Ashcrombe after defeating Rethilgore to unlock the courtyard gate." },
        { floor = 3, x = 0.695, y = 0.315, label = "Black Tome", note = "On the table behind Archmage Arugal; used to craft the Tome of Dalaran." },
    },
    ["Blackfathom Deeps"] = {
        { floor = 1, x = 0.330, y = 0.413, label = "Lorgalis Manuscript", note = "Underwater chest inside the flooded cavern for 'Knowledge in the Deeps'." },
        { floor = 2, x = 0.414, y = 0.754, label = "Fathom Core", note = "Click to summon Baron Aquanis for 'Amongst the Ruins'." },
        { floor = 2, x = 0.535, y = 0.825, label = "Four Brazier Altars", note = "Light one brazier at a time after defeating Twilight Lord Kelris to open Aku'mai's gate." },
    },
    ["The Stockade"] = {
        { floor = 1, x = 0.500, y = 0.440, label = "Central Guard Post", note = "Control fleeing inmates with snare effects so adjacent cell blocks do not chain-pull." },
    },
    ["Gnomeregan"] = {
        { floor = 1, x = 0.750, y = 0.640, label = "Blastmaster Emi Shortfuse", note = "Escort event in the Hall of Gears that summons Grubbis." },
        { floor = 2, x = 0.340, y = 0.360, label = "The Clean Zone", note = "Safe hub with SparklingMatic 5200Grimes, quest givers, and Matrix Punchograph 3005-B." },
        { floor = 2, x = 0.510, y = 0.760, label = "Workshop Key Door", note = "Backdoor entrance unlocked with the Workshop Key dropped by Electrocutioner 6000." },
    },
    ["Razorfen Kraul"] = {
        { floor = 1, x = 0.255, y = 0.340, label = "Willix the Importer", note = "Escort quest NPC located near Charlga Razorflank's platform." },
        { floor = 1, x = 0.165, y = 0.620, label = "Heralath Fallowbrook", note = "Night Elf corpse on the southern path holding the Blueleaf Tuber routing crate." },
    },
    ["Scarlet Monastery: Library"] = {
        { floor = 1, x = 0.855, y = 0.745, label = "The Scarlet Key Chest", note = "Chest behind Arcanist Doan containing The Scarlet Key (unlocks Armory, Cathedral, and Stratholme Living)." },
    },
    ["Scarlet Monastery: Armory"] = {
        { floor = 1, x = 0.610, y = 0.910, label = "Locked Armory Door", note = "Requires The Scarlet Key from Arcanist Doan's chest in the Library." },
    },
    ["Scarlet Monastery: Cathedral"] = {
        { floor = 1, x = 0.618, y = 0.880, label = "Locked Cathedral Door", note = "Requires The Scarlet Key from Arcanist Doan's chest in the Library." },
        { floor = 1, x = 0.555, y = 0.235, label = "Hidden Torch Lever", note = "Pull the torch on the right wall of the chapel to reveal High Inquisitor Fairbanks." },
    },
    ["Excavation Site: Wetlands"] = {
        { floor = 1, x = 0.440, y = 0.420, label = "Flooded Dig Site", note = "Clear surrounding Dark Iron excavators before engaging Highland Horror." },
    },
    ["Hall of Thanes"] = {
        { floor = 1, x = 0.510, y = 0.340, label = "Great Forge Hall", note = "Clear Dark Iron Flameweavers before pulling Durgen Dirgehammer." },
    },
    ["Razorfen Downs"] = {
        { floor = 1, x = 0.575, y = 0.355, label = "Gong of Downs", note = "Strike the gong three times to summon spider waves and Tuten'kash." },
        { floor = 1, x = 0.620, y = 0.420, label = "Belnistrasz's Brazier", note = "Protect Belnistrasz while he channels to extinguish the Scourge idol." },
    },
    ["Uldaman"] = {
        { floor = 1, x = 0.395, y = 0.735, label = "Keystone Pedestal", note = "Combine the Shaft of Tsol and Gni'kiv Medallion to form the Staff of Prehistoria and awaken Ironaya." },
        { floor = 2, x = 0.555, y = 0.460, label = "The Discs of Norgannon", note = "Interactive lore console behind Archaedas." },
    },
    ["Zul'Farrak"] = {
        { floor = 1, x = 0.325, y = 0.425, label = "Gong of Zul'Farrak", note = "Requires the Sacred Mallet from the Hinterlands to summon Gahz'rilla." },
        { floor = 1, x = 0.305, y = 0.195, label = "Pyramid Stairs Event", note = "Free Sergeant Bly and his party at the top of the temple to trigger the troll wave siege." },
    },
    ["Maraudon"] = {
        { floor = 2, x = 0.260, y = 0.165, label = "Altar of Celebras", note = "Escort Celebras the Redeemed after his fight to forge the Scepter of Celebras (Earth Song Falls portal)." },
        { floor = 2, x = 0.350, y = 0.260, label = "Earth Song Falls Portal", note = "Teleport destination when using the Scepter of Celebras, skipping Orange and Purple wings." },
    },
    ["Sunken Temple"] = {
        { floor = 1, x = 0.260, y = 0.460, label = "Hall of Masks", note = "Use the Egg of Hakkar and extinguish the four Eternal Flames to summon the Avatar of Hakkar." },
        { floor = 1, x = 0.500, y = 0.600, label = "Six Serpent Statues", note = "Activate in order: South, North, Southwest, Southeast, Northwest, Northeast." },
    },
    ["Ruins of Lordaeron"] = {
        { floor = 1, x = 0.612, y = 0.272, label = "Captain Truman", note = "Turn-in officer stationed just inside the entrance." },
        { floor = 1, x = 0.410, y = 0.650, label = "Monument Courtyard", note = "Complete the statue gauntlet here to awaken The Abandoned." },
    },
    ["Blackrock Depths"] = {
        { floor = 1, x = 0.380, y = 0.660, label = "Shadowforge Lock", note = "Requires the Shadowforge Key (from Franclorn Forgewright's Monument) to open the shortcut to Upper City." },
        { floor = 2, x = 0.490, y = 0.675, label = "The Grim Guzzler", note = "Tavern hub with Plugger Spazzring, Hurley Blackbreath, Ribbly Screwspigot, and Phalanx." },
        { floor = 2, x = 0.720, y = 0.140, label = "The Lyceum", note = "Loot two Shadowforge Torches from Flamekeepers to light both braziers and open Magmus's gate." },
    },
    ["Dire Maul: East"] = {
        { floor = 1, x = 0.320, y = 0.560, label = "Pusillin Chase Start", note = "Speak to Pusillin at the entrance and follow him through the wing to loot the Crescent Key." },
    },
    ["Dire Maul: West"] = {
        { floor = 3, x = 0.350, y = 0.540, label = "Five Crystal Pylons", note = "Deactivate all five Arcane Pylons by defeating the surrounding elemental packs to break Immol'thar's barrier." },
    },
    ["Dire Maul: North"] = {
        { floor = 1, x = 0.285, y = 0.555, label = "Slip'kik's Frost Trap", note = "Use Frost Oil and a Thorium Widget on the broken trap during a Tribute run to freeze Guard Slip'kik." },
        { floor = 1, x = 0.330, y = 0.210, label = "Mizzle the Crafty & Tribute Chest", note = "Speak to Mizzle after defeating King Gordok with guards alive to claim Gor'tesh's Tribute Chest." },
    },
    ["Stratholme: Living"] = {
        { floor = 1, x = 0.350, y = 0.690, label = "Scarlet Bastion Gate", note = "Requires The Scarlet Key to enter the Scarlet Bastion toward Archivist Galford and Balnazzar." },
    },
    ["Stratholme: Undead"] = {
        { floor = 1, x = 0.660, y = 0.870, label = "Service Entrance Gate", note = "Unlocked with the Key to the City dropped by Magistrate Barthilas." },
        { floor = 1, x = 0.640, y = 0.360, label = "Three Slaughterhouse Ziggurats", note = "Defeat Baroness Anastari, Nerub'enkan, and Maleki the Pallid and clear all Acolytes inside each Ziggurat to open Slaughter Square." },
    },
    ["City of Dalaran"] = {
        { floor = 1, x = 0.665, y = 0.190, label = "Leyline Summoning Circle", note = "Use the Tome of Dalaran here in the Underbelly to summon Lyn the Ignored." },
        { floor = 2, x = 0.520, y = 0.270, label = "Violet Citadel Sanctum", note = "Final encounter platform for Shade of the Archmage." },
    },
}

for dungeonName, pois in pairs(DUNGEON_MAP_POIS) do
    if FDJ.DUNGEON_MAPS[dungeonName] then
        FDJ.DUNGEON_MAPS[dungeonName].pois = pois
    end
end

FDJ.RAGEFIRE_MAP = {
    uiMapID = 213,
    bosses = {
        { name = "Oggleflint", x = 0.885, y = 0.585 },
        { name = "Taragaman the Hungerer", x = 0.435, y = 0.515 },
        { name = "Jergosh the Invoker", x = 0.350, y = 0.825 },
        { name = "Bazzalan", x = 0.485, y = 0.885 },
    },
}
