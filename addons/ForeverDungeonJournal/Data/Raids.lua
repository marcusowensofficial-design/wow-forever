local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS
if not FDJ then return end

-- ============================================================
-- RAID DEFINITIONS (WoW Forever — synced from DungeonJournal 3.0.5)
-- Barrow Deeps (10), Hyjal Summit (20), Onyxia's Lair (40)
-- ============================================================

local SKULL = "Interface\\TargetingFrame\\UI-TargetingFrame-Skull"

local RAIDS = {
    {
        key = "BARROW",
        page = "Barrow Deeps",
        size = 10,
        location = "Mount Hyjal",
        description = "Ancient subterranean barrow dens beneath Mount Hyjal, including Vord'anaar Prison and Secret Boss #9 Umbrinoth.",
        art = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\BarrowDeepsHome",
        bosses = {
            "Chillhowl", "Khalith the Dreadspinner", "Amethrax", "Ravus and Darlissa",
            "Elder Tangleclaw", "Well of Sorrow", "Del'lynar Songwood", "Sonya Darkhallow",
            "Umbrinoth",
        },
    },
    {
        key = "HYJAL",
        page = "Hyjal Summit",
        size = 20,
        location = "Mount Hyjal",
        description = "The sacred peaks of Mount Hyjal surrounding Nordrassil, besieged by emerald corruption and ancient guardians of the forest.",
        art = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\HyjalSummitHome",
        bosses = {
            "Bandalar", "Time-Lost Battalion", "Old Gloomlurker", "Kathris the Haunted", "Elder Minderel",
            "Council of Thorns", "The Wild King", "Ancient of Decay", "Sylvestris Dusksong",
            "Gharalis the Abyssal", "Anara Chillwind", "Tracker Stillwind", "Nythus the Dreambound",
        },
    },
    {
        key = "ONYXIA",
        page = "Onyxia's Lair",
        size = 40,
        location = "Dustwallow Marsh",
        description = "The fiery cavern deep within Wyrmbog where Onyxia, Broodmother of the Black Dragonflight, holds court over her whelps and warders.",
        art = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\OnyxiasLairHome",
        bosses = { "Onyxia" },
    },
}

FDJ.RAIDS = RAIDS
FDJ.RAID_ORDER = {}
for i, raid in ipairs(RAIDS) do
    FDJ.RAID_ORDER[i] = raid.page
end

function FDJ.GetAllInstanceOrder()
    local list = {}
    for _, name in ipairs(FDJ.ORDER or {}) do
        list[#list + 1] = name
    end
    for _, name in ipairs(FDJ.RAID_ORDER or {}) do
        list[#list + 1] = name
    end
    return list
end

local RAID_NAMES = {
    enUS = { HYJAL = "Hyjal Summit", BARROW = "Barrow Deeps", ONYXIA = "Onyxia's Lair" },
    deDE = { HYJAL = "Hyjalgipfel", BARROW = "Tiefengrabhügel", ONYXIA = "Onyxias Hort" },
    frFR = { HYJAL = "Sommet d'Hyjal", BARROW = "Profondeurs des Saisons", ONYXIA = "Repaire d'Onyxia" },
    esES = { HYJAL = "Cima Hyjal", BARROW = "Cavernas del Túmulo", ONYXIA = "Guarida de Onyxia" },
    itIT = { HYJAL = "Vetta di Hyjal", BARROW = "Barrow Deeps", ONYXIA = "Covo di Onyxia" },
    ptBR = { HYJAL = "Pico Hyjal", BARROW = "Profundezas Tumulares", ONYXIA = "Covil da Onyxia" },
    ruRU = { HYJAL = "Гора Хиджал", BARROW = "Обитель", ONYXIA = "Логово Ониксии" },
    koKR = { HYJAL = "하이잘 정상", BARROW = "지하굴", ONYXIA = "오닉시아의 둥지" },
    zhCN = { HYJAL = "海加尔峰", BARROW = "深穴", ONYXIA = "奥妮克希亚的巢穴" },
    zhTW = { HYJAL = "海加爾峰", BARROW = "深穴", ONYXIA = "奧妮克希亞的巢穴" },
}

local RAID_BOSS_LOCALES = {
    deDE = {
        HYJAL = { "Bandalar", "Zeitverlorenes Bataillon", "Alter Finsterlauerer", "Kathris die Verwunschene", "Ältester Minderel",
            "Rat der Dornen", "Der Wildniskönig", "Urtum des Verfalls", "Sylvestris Dusksong", "Gharalis der Abgründige",
            "Anara Chillwind", "Fährtenleser Stillwind", "Nythus der Traumgebundene" },
        BARROW = { "Frostheuler", "Khalith die Schreckensspinnerin", "Amethrax", "Ravus und Darlissa", "Ältester Tangleclaw",
            "Brunnen des Kummers", "Del'lynar Sangholz", "Sonya Darkhallow", "Umbrinoth" },
        ONYXIA = { "Onyxia" },
    },
    frFR = {
        HYJAL = { "Bandalar", "Bataillon perdu dans le temps", "Vieux Sombrerôdeur", "Kathris la Hantée", "Ancien Minderel",
            "Conseil des Épines", "Le roi sauvage", "Ancien de la putréfaction", "Sylvestris Chandelaube", "Gharalis l’Abyssal",
            "Anara Noroît", "Pisteur Mortebrise", "Nythus le Ligerêve" },
        BARROW = { "Froidhurle", "Khalith la Tisseffroi", "Améthrax", "Ravus et Darlissa", "Ancien Griffe-nouée",
            "Puits du chagrin", "Del’lynar Chantebois", "Sonya Sanctombre", "Umbrinoth" },
        ONYXIA = { "Onyxia" },
    },
    esES = {
        HYJAL = { "Bandalar", "Batallón Tiempo Perdido", "Viejo Acechapenumbras", "Kathris el Embrujado", "Anciano Minderel",
            "Consejo de las Espinas", "El Rey Salvaje", "Anciano de la Descomposición", "Sylvestris Cantocaso", "Gharalis el Abisal",
            "Anara Viento Gélido", "Rastreador Ventoleve", "Nythus el Vinculasueño" },
        BARROW = { "Aullido Gélido", "Khalith la Tejepavor", "Amethrax", "Ravus y Darlissa", "Anciano Garranudo",
            "Pozo de las Penas", "Del'lynar Melomadera", "Sonya Sombrasanto", "Umbrinoth" },
        ONYXIA = { "Onyxia" },
    },
    ptBR = {
        HYJAL = { "Bandalar", "Batalhão Perdido no Tempo", "Velho Espreitreva", "Kathris, a Assombrada", "Minderel Ancião",
            "Concílio dos Espinhos", "O Rei Selvagem", "Anciente da Decomposição", "Sylvestris Melipoente", "Gharalis, o Abissal",
            "Anara Ventogelante", "Rastreador Brisacalma", "Nythus, o Atado aos Sonhos" },
        BARROW = { "Bradofrio", "Khalitha, a Girateia", "Amethrax", "Ravus e Darlissa", "Ancião Garrosca",
            "Poço dos Lamentos", "Del'lynar Cantadeira", "Sonya Santumbra", "Umbrinoth" },
        ONYXIA = { "Onyxia" },
    },
    ruRU = {
        HYJAL = { "Бандалар", "Затерянный во времени батальон", "Древний Мраколов", "Катрис Одержимая", "Старейшина Миндерель",
            "Совет Шипов", "Дикий король", "Древо Увядания", "Сильвестрис Песнь Сумерек", "Гаралис Бездонный",
            "Анара Леденящий Ветер", "Следопыт Тихий Ветер", "Нитус Связанный Сном" },
        BARROW = { "Хладовой", "Халит Ужасная Прядильщица", "Аметракс", "Равус и Дарлисса", "Старейшина Спутанный Коготь",
            "Колодец Скорби", "Дел'линар Песнь Древа", "Соня Темная Полость", "Умбринот" },
        ONYXIA = { "Ониксия" },
    },
    koKR = {
        HYJAL = { "반달라르", "시간을 잃어버린 대대", "늙은 어둠추적자", "사로잡힌 카트리스", "장로 민데렐",
            "가시 의회", "야생의 왕", "부패의 고대정령", "실베스트리스 더스크송", "심연의 가랄리스",
            "아나라 칠윈드", "추적자 스틸윈드", "꿈결속의 니투스" },
        BARROW = { "서리울음", "공포거미 칼리스", "아메트락스", "라부스와 달릿사", "장로 탱글클로",
            "슬픔의 우물", "델리나르 송우드", "소냐 다크할로우", "움브리노스" },
        ONYXIA = { "오닉시아" },
    },
    zhCN = {
        HYJAL = { "班达拉尔", "迷时军团", "老幽暗潜伏者", "被缠绕的卡丝丽丝", "长老明德雷尔",
            "荆棘议会", "荒野之王", "腐朽古树", "希尔维斯特里斯·暮歌", "深渊之加拉里斯",
            "阿娜拉·寒风", "追踪者静风", "梦缚者尼萨斯" },
        BARROW = { "寒嚎", "恐惧织网者卡莉丝", "阿梅斯拉克斯", "拉乌斯与达丽萨", "长老纠爪",
            "悲伤之井", "德尔莉娜·歌林", "索尼娅·暗窟", "乌姆布里诺斯" },
        ONYXIA = { "奥妮克希亚" },
    },
    zhTW = {
        HYJAL = { "班達拉爾", "迷時軍團", "老幽暗潛伏者", "被纏繞的卡絲麗絲", "長老明德雷爾",
            "荊棘議會", "荒野之王", "腐朽古樹", "希爾維斯特里斯·暮歌", "深淵之加拉里斯",
            "阿娜拉·寒風", "追蹤者靜風", "夢縛者尼薩斯" },
        BARROW = { "寒嚎", "恐懼織網者卡莉絲", "阿梅斯拉克斯", "拉烏斯與達麗薩", "長老糾爪",
            "悲傷之井", "德爾莉娜·歌林", "索尼婭·暗窟", "烏姆布里諾斯" },
        ONYXIA = { "奧妮克希亞" },
    },
}

-- Register raid UI strings in FDJ.Locales
do
    local uiStrings = {
        enUS = { RAIDS = "Raids", BROWSE_RAIDS = "Browse Raids", RAID_SIZE = "%d-Player Raid", RAID_BOSSES_COUNT = "%d Bosses" },
        deDE = { RAIDS = "Schlachtzüge", BROWSE_RAIDS = "Schlachtzüge durchsuchen", RAID_SIZE = "%d Spieler", RAID_BOSSES_COUNT = "%d Bosse" },
        frFR = { RAIDS = "Raids", BROWSE_RAIDS = "Parcourir les raids", RAID_SIZE = "%d joueurs", RAID_BOSSES_COUNT = "%d boss" },
        esES = { RAIDS = "Bandas", BROWSE_RAIDS = "Explorar bandas", RAID_SIZE = "%d jugadores", RAID_BOSSES_COUNT = "%d jefes" },
        itIT = { RAIDS = "Incursioni", BROWSE_RAIDS = "Esplora incursioni", RAID_SIZE = "%d giocatori", RAID_BOSSES_COUNT = "%d boss" },
        ptBR = { RAIDS = "Raides", BROWSE_RAIDS = "Explorar raides", RAID_SIZE = "%d jogadores", RAID_BOSSES_COUNT = "%d chefes" },
        ruRU = { RAIDS = "Рейды", BROWSE_RAIDS = "Обзор рейдов", RAID_SIZE = "%d игроков", RAID_BOSSES_COUNT = "%d боссов" },
        koKR = { RAIDS = "공격대", BROWSE_RAIDS = "공격대 둘러보기", RAID_SIZE = "%d인", RAID_BOSSES_COUNT = "우두머리 %d" },
        zhCN = { RAIDS = "团队副本", BROWSE_RAIDS = "浏览团队副本", RAID_SIZE = "%d人团队", RAID_BOSSES_COUNT = "%d个首领" },
        zhTW = { RAIDS = "團隊副本", BROWSE_RAIDS = "瀏覽團隊副本", RAID_SIZE = "%d人團隊", RAID_BOSSES_COUNT = "%d名首領" },
    }
    uiStrings.esMX = uiStrings.esES
    for locale, entries in pairs(uiStrings) do
        local t = FDJ.Locales and FDJ.Locales[locale]
        if type(t) == "table" then
            for k, v in pairs(entries) do
                if t[k] == nil then t[k] = v end
            end
        end
    end
end

-- Register raid & boss translations into FDJ.ContentLocales
do
    local cl = FDJ.ContentLocales
    if type(cl) == "table" then
        for lang, map in pairs(RAID_NAMES) do
            if lang ~= "enUS" and type(cl[lang]) == "table" then
                cl[lang].dungeons = cl[lang].dungeons or {}
                for _, raid in ipairs(RAIDS) do
                    if map[raid.key] then
                        cl[lang].dungeons[raid.page] = cl[lang].dungeons[raid.page] or {}
                        cl[lang].dungeons[raid.page].name = cl[lang].dungeons[raid.page].name or map[raid.key]
                    end
                end
            end
        end
        for lang, byRaid in pairs(RAID_BOSS_LOCALES) do
            if type(cl[lang]) == "table" then
                cl[lang].bosses = cl[lang].bosses or {}
                for _, raid in ipairs(RAIDS) do
                    local translated = byRaid[raid.key]
                    if translated then
                        for i, enName in ipairs(raid.bosses) do
                            if translated[i] and cl[lang].bosses[enName] == nil then
                                cl[lang].bosses[enName] = translated[i]
                            end
                        end
                    end
                end
            end
        end
    end
end

function FDJ.RaidName(raid)
    local key = type(raid) == "table" and raid.key or raid
    local lang = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
    if lang == "esMX" then lang = "esES" end
    local t = RAID_NAMES[lang] or RAID_NAMES.enUS
    return (t and t[key]) or (RAID_NAMES.enUS[key]) or (type(raid) == "table" and raid.page) or tostring(key)
end

local ENTRANCES = {
    HYJAL  = { mapID = 2482, x = 0.850, y = 0.330, label = "Hyjal Summit Entrance", detail = "20-Player Raid — Mount Hyjal", markerType = "dungeon", raid = true },
    BARROW = { mapID = 2482, x = 0.700, y = 0.620, label = "Barrow Deeps Entrance", detail = "10-Player Raid — Mount Hyjal", markerType = "dungeon", raid = true },
    ONYXIA = { mapID = 1445, x = 0.526, y = 0.768, label = "Onyxia's Lair Entrance", detail = "40-Player Raid — Wyrmbog, Dustwallow Marsh", markerType = "dungeon", raid = true },
}

local LOOT = {
    ["Chillhowl"] = {
        {278555, "Deepscar Knucklebreaker", "One-Hand, Mace", 4},
        {278666, "Crystalstring Hornbow", "Ranged, Bow", 4},
        {18204, "Eskhandar's Pelt", "Back", 4},
        {278615, "Crown of the Hollow Queen", "Head, Cloth", 4},
        {278607, "Auroral Epaulets", "Shoulder, Leather", 4},
        {278616, "Winterhide Cinch", "Waist, Leather", 4},
        {278611, "Legguards of Bitter Cold", "Legs, Mail", 4},
        {278656, "Snowrunners", "Feet, Mail", 4},
        {278657, "Deepwell Armguards", "Wrist, Plate", 4},
        {279493, "Chillhowl's Dominion", "Hands, Plate", 4},
        {277172, "Corrupted Chillhowl Shard", "Quest Item", 3},
    },
    ["Khalith the Dreadspinner"] = {
        {278664, "Gallowsbough", "Two-Hand, Staff", 4},
        {278939, "The Hanging Thread", "Trinket", 4},
        {278659, "Webwoven Sash", "Waist, Cloth", 4},
        {278934, "Dreadspun Legwraps", "Legs, Cloth", 4},
        {278660, "Twin Fang Mantle", "Shoulder, Leather", 4},
        {278935, "Scarletfang Vest", "Chest, Leather", 4},
        {278936, "Mask of the Dreadmother", "Head, Leather", 4},
        {278942, "Gravesilk Mantle", "Shoulder, Mail", 4},
        {278938, "Venomclasp Gauntlets", "Hands, Plate", 4},
        {279496, "Broodweaver's Sabatons", "Feet, Plate", 4},
        {277174, "Corrupted Dreadspinner Shard", "Quest Item", 3},
    },
    ["Amethrax"] = {
        {278614, "Strataspike", "Two-Hand, Polearm", 4},
        {278658, "Crystalline Rampart", "Off Hand, Shield", 4},
        {278921, "Ring of Violet Diamonds", "Finger", 4},
        {278662, "Garb of Endless Gleam", "Chest, Cloth", 4},
        {278663, "Cabochon-Stitched Leggings", "Legs, Leather", 4},
        {278914, "Crystalheart Skullcap", "Head, Mail", 4},
        {279494, "Vambraces of Echoing Stone", "Wrist, Mail", 4},
        {278918, "Gemcutter's Grips", "Hands, Mail", 4},
        {278919, "Pulsewalker Boots", "Feet, Mail", 4},
        {278920, "Talusguard Legplates", "Legs, Plate", 4},
        {277179, "Corrupted Amethrax Shard", "Quest Item", 3},
    },
    ["Elder Tangleclaw"] = {
        {278669, "Blackmaw Chopper", "Two-Hand, Axe", 4},
        {278668, "The Tangleclaw", "Main Hand, Fist Weapon", 4},
        {278963, "Totem of Elders", "Relic, Totem", 4},
        {278962, "Omenfur Pelt", "Back", 4},
        {278947, "Hands of the Ancestors", "Hands, Leather", 4},
        {278958, "Greatbear Legguards", "Legs, Leather", 4},
        {278959, "Skyhowl Spaulder", "Shoulder, Mail", 4},
        {279497, "Warbelt of the Wildlord", "Waist, Mail", 4},
        {278960, "Crown of the Blackmaw", "Head, Plate", 4},
        {278961, "Earthshaker Sabatons", "Feet, Plate", 4},
        {277175, "Corrupted Tangleclaw Shard", "Quest Item", 3},
    },
    ["Well of Sorrow"] = {
        {278661, "Hexcalibur", "Two-Hand, Sword", 4},
        {278667, "Sorrow's Reflection", "Ranged, Wand", 4},
        {278933, "Riptide Pendant", "Neck", 4},
        {278927, "Purified Loop", "Finger", 4},
        {278928, "Manaflow Bracers", "Wrist, Cloth", 4},
        {279495, "Leggings of Overwhelming Power", "Legs, Cloth", 4},
        {278929, "Moonmist Mask", "Head, Leather", 4},
        {278930, "Stillwater Striders", "Feet, Leather", 4},
        {278931, "Breastplate of the Drowned Moon", "Chest, Mail", 4},
        {278932, "Undertow Legplates", "Legs, Plate", 4},
        {277178, "Corrupted Sorrowful Shard", "Quest Item", 3},
    },
    ["Sonya Darkhallow"] = {
        {286300, "Sonya Darkhallow's Gold Coin", "Miscellaneous", 3},
    },
    ["Umbrinoth"] = {
        {278685, "Armplates of Dominion", "Wrist, Plate", 4},
        {278913, "Umbrinoth's Heart", "Neck", 4},
        {286298, "Umbrinoth's Gold Coin", "Miscellaneous", 3},
    },
    ["Bandalar"] = {
        {278202, "Dreampiercer", "Two-Hand, Polearm", 4},
        {278209, "Bandalar's Grasp", "One-Hand, Fist Weapon", 4},
        {18202, "Eskhandar's Left Claw", "Off Hand, Fist Weapon", 4},
        {278208, "Seed of Eternity", "Trinket", 4},
        {278519, "Votive Ring", "Finger", 4},
        {278215, "Drape of the Black Thorn", "Back", 4},
        {278210, "Moonwake Bands", "Wrist, Cloth", 4},
        {278203, "Moonwoven Leggings", "Legs, Cloth", 4},
        {278212, "Mantle of the Greatstag", "Shoulder, Leather", 4},
        {278509, "Vest of the Lightless Sky", "Chest, Leather", 4},
        {278204, "Wildkeeper's Cord", "Waist, Leather", 4},
        {278211, "Grovewalker Treads", "Feet, Leather", 4},
        {278206, "Dreamcaller's Visage", "Head, Mail", 4},
        {278213, "Stormroot Bindings", "Wrist, Mail", 4},
        {278205, "Longwatch Handguards", "Hands, Mail", 4},
        {278496, "Starbreaker Gauntlets", "Hands, Mail", 4},
        {278207, "Ironoak Breastplate", "Chest, Plate", 4},
        {278513, "Belt of Fallen Kingdoms", "Waist, Plate", 4},
        {278214, "Rootbreaker Boots", "Feet, Plate", 4},
    },
    ["Time-Lost Battalion"] = {
        {278218, "Rumination", "One-Hand, Sword", 4},
        {278260, "Wraithfang Knives", "Thrown", 4},
        {278269, "Basaltus' Seal", "Finger", 4},
        {278498, "Astraea's Promise", "Finger", 4},
        {278259, "Phantom Commander Cloak", "Back", 4},
        {278539, "Astral Veil", "Back", 4},
        {278263, "Spritewing Mantle", "Shoulder, Cloth", 4},
        {278520, "Moonscribe Trousers", "Legs, Cloth", 4},
        {278254, "Footwraps of the Fallen Watch", "Feet, Cloth", 4},
        {278255, "Echoesworn Brigandine", "Chest, Leather", 4},
        {278264, "Vaelorian's Clutches", "Hands, Leather", 4},
        {278257, "Spiritbound Wristguards", "Wrist, Mail", 4},
        {278256, "Belt of Endless Marches", "Waist, Mail", 4},
        {279489, "Starcaller Cord", "Waist, Mail", 4},
        {278266, "Legionstriders", "Feet, Mail", 4},
        {278258, "Greathelm of the Colossus", "Head, Plate", 4},
        {278526, "Pauldrons of Zin-Azshari", "Shoulder, Plate", 4},
        {278268, "Girdle of Living Granite", "Waist, Plate", 4},
        {278267, "Legguards of the Last Stand", "Legs, Plate", 4},
    },
    ["Old Gloomlurker"] = {
        {278227, "Dreadmire Hatchet", "One-Hand, Axe", 4},
        {278226, "Wand of Forgotten Wails", "Ranged, Wand", 4},
        {278419, "Old Gloomlurker Eye", "Trinket", 4},
        {278426, "Gloomrunner's Ring", "Finger", 4},
        {278514, "Shroud of Bygone Thrones", "Back", 4},
        {278420, "Robe of Unseen Whispers", "Chest, Cloth", 4},
        {278508, "Last Seer's Handwraps", "Hands, Cloth", 4},
        {278413, "Mirewoven Mitts", "Hands, Cloth", 4},
        {278421, "Spaulders of Lost Paths", "Shoulder, Leather", 4},
        {278414, "Miststalker Leggings", "Legs, Leather", 4},
        {278503, "Boots of Hidden Tracks", "Feet, Leather", 4},
        {278417, "Helm of the Murkwatch", "Head, Mail", 4},
        {278422, "Gloomhide Chestguard", "Chest, Mail", 4},
        {278510, "Thunderwake Handguards", "Hands, Mail", 4},
        {278416, "Belt of Faded Steps", "Waist, Mail", 4},
        {278425, "Patient Terror Pauldrons", "Shoulder, Plate", 4},
        {278418, "Suffocating Gauntlets", "Hands, Plate", 4},
        {278424, "Girdle of the Drowned", "Waist, Plate", 4},
    },
    ["Kathris the Haunted"] = {
        {278229, "Soulrip Staff", "Two-Hand, Staff", 4},
        {278453, "Whisperchain Amulet", "Neck", 4},
        {278449, "Tunic of the Restless", "Chest, Leather", 4},
        {278450, "Phantomspeaker Mask", "Head, Mail", 4},
        {278445, "Vambraces of Bound Spirit", "Wrist, Plate", 4},
        {278474, "Legplates of Mourning", "Legs, Plate", 4},
        {278505, "Shackles of Lost Sisters", "Wrist, Cloth", 4},
        {278463, "Shriekstep Slippers", "Feet, Cloth", 4},
        {279030, "Corrupted Pauldrons of the Harbinger", "Shoulder", 4},
        {279029, "Corrupted Pauldrons of the Sentinel", "Shoulder", 4},
        {279028, "Corrupted Pauldrons of the Warden", "Shoulder", 4},
    },
    ["Elder Minderel"] = {
        {278222, "Beastbreaker", "One-Hand, Mace", 4},
        {278317, "Shroud of Vitality", "Back", 4},
        {278318, "Headdress of Enduring Faith", "Head, Cloth", 4},
        {278312, "Frozen Shoulderpads", "Shoulder, Cloth", 4},
        {278541, "Vest of Unshackled Beasts", "Chest, Cloth", 4},
        {278501, "Blackthorne Boots", "Feet, Cloth", 4},
        {278313, "Cowl of Winter's Grace", "Head, Leather", 4},
        {278542, "Dreamsap Wristguards", "Wrist, Leather", 4},
        {278319, "Leggings of the White Summit", "Legs, Leather", 4},
        {278480, "Foreststalker Treads", "Feet, Leather", 4},
        {278314, "Chain of the Dark Elder", "Chest, Mail", 4},
        {278544, "Wildfang Chainmail", "Chest, Mail", 4},
        {278321, "Snowdrift Bindings", "Wrist, Mail", 4},
        {278320, "Waistband of Ala'ro", "Waist, Mail", 4},
        {278315, "Helm of the Unbreakable", "Head, Plate", 4},
        {278322, "Bearclaw Bracers", "Wrist, Plate", 4},
        {278316, "Froststride Sabatons", "Feet, Plate", 4},
    },
    ["Council of Thorns"] = {
        {278454, "Astralthorn Dagger", "Main Hand, Dagger", 4},
        {278447, "Sacred Glade Talwar", "One-Hand, Sword", 4},
        {278506, "Ring of Root and Star", "Finger", 4},
        {278407, "Gloves of Flourishing Grace", "Hands, Cloth", 4},
        {278455, "Footwraps of Serenity", "Feet, Cloth", 4},
        {278457, "Starsong Circlet", "Head, Leather", 4},
        {278408, "Chaps of Faded Reverie", "Legs, Leather", 4},
        {279488, "Nightsaber Leggings", "Legs, Leather", 4},
        {278409, "Ashleaf Treads", "Feet, Leather", 4},
        {278456, "Rootbinder's Boots", "Feet, Leather", 4},
        {278443, "Leggings of Ancient Council", "Legs, Mail", 4},
        {279490, "Vanguard Greathelm", "Head, Plate", 4},
    },
    ["The Wild King"] = {
        {278477, "Sorlandris, Branch of a Thousand Shapes", "Two-Hand, Staff", 4},
        {278427, "Worldspine Maul", "Two-Hand, Mace", 4},
        {278487, "Wild God's Favor", "Trinket", 4},
        {291869, "Wild God's Blessing", "Trinket", 4},
        {280213, "Darkened Apotheosis Signet", "Finger", 4},
        {278488, "Thaloruun, Crown of the Wild King", "Head, Leather", 4},
        {279482, "Mantle of Malignant Ascension", "Shoulder, Leather", 4},
        {278481, "Final Bloom Spaulders", "Shoulder, Mail", 4},
        {279026, "Corrupted Chestguard of the Harbinger", "Chest", 4},
        {279025, "Corrupted Chestguard of the Sentinel", "Chest", 4},
        {279024, "Corrupted Chestguard of the Warden", "Chest", 4},
    },
    ["Ancient of Decay"] = {
        {278217, "Wyr'raendor, the Rotcleaver", "Two-Hand, Axe", 4},
        {278216, "Bulwark of Lost Seasons", "Off Hand, Shield", 4},
        {278271, "Seed of Unreason", "Neck", 4},
        {278270, "Decayer's Drape", "Back", 4},
        {278247, "Hood of Twisted Renewal", "Head, Cloth", 4},
        {279484, "Shawl of the Seventh Vision", "Head, Cloth", 4},
        {278236, "Robe of Withered Boughs", "Chest, Cloth", 4},
        {278237, "Mask of Festering Madness", "Head, Leather", 4},
        {278250, "Sporebloom Bracers", "Wrist, Leather", 4},
        {279485, "Gloves of Unbound Thought", "Hands, Leather", 4},
        {278497, "Cord of Ancient Burden", "Waist, Leather", 4},
        {278248, "Leggings of Forgotten Duty", "Legs, Leather", 4},
        {278251, "Blightbark Hauberk", "Chest, Mail", 4},
        {278511, "Kaldorei Resistance Leggings", "Legs, Mail", 4},
        {278238, "Thornrot Treads", "Feet, Mail", 4},
        {279486, "Dynastic Breastplate", "Chest, Plate", 4},
        {278239, "Grips of Fading Life", "Hands, Plate", 4},
        {278240, "Rootbound Girdle", "Waist, Plate", 4},
        {278253, "Fallen Grove Sabatons", "Feet, Plate", 4},
    },
    ["Sylvestris Dusksong"] = {
        {18203, "Eskhandar's Right Claw", "Main Hand, Fist Weapon", 4},
        {278220, "Stormwraith's Talon", "One-Hand, Fist Weapon", 4},
        {278219, "Featherstorm Longbow", "Ranged, Bow", 4},
        {278278, "Libram of the Wild Sky", "Relic, Libram", 4},
        {278546, "Shockseed Amulet", "Neck", 4},
        {278298, "Skywarden Pendant", "Neck", 4},
        {278547, "Nighthunt Signet", "Finger", 4},
        {278280, "Tempestwing Circlet", "Head, Cloth", 4},
        {278272, "Belt of Restorative Gales", "Waist, Cloth", 4},
        {278273, "Roostkeeper's Visage", "Head, Leather", 4},
        {278294, "Dusksong Dungarees", "Legs, Leather", 4},
        {278274, "Summitrider Footpads", "Feet, Leather", 4},
        {278275, "Cuirass of the Broken Oath", "Chest, Mail", 4},
        {278295, "Girdle of Soothing Winds", "Waist, Mail", 4},
        {278297, "Thundercrest Pauldrons", "Shoulder, Plate", 4},
        {278296, "Aerieguard Breastplate", "Chest, Plate", 4},
        {278277, "Huntmaster's Gauntlets", "Hands, Plate", 4},
        {278537, "Great-Horn Gauntlets", "Hands, Plate", 4},
    },
    ["Gharalis the Abyssal"] = {
        {278228, "Halberd of Regret", "Two-Hand, Polearm", 4},
        {280206, "Abysswalker Greathammer", "Two-Hand, Mace", 4},
        {278504, "Gharalis' Nightmare", "Neck", 4},
        {278433, "Loop of Lingering Echoes", "Finger", 4},
        {278441, "Dreamless Sky Epaulets", "Shoulder, Cloth", 4},
        {278434, "Specterskin Bracers", "Wrist, Cloth", 4},
        {278428, "Cincture of Possession", "Waist, Cloth", 4},
        {279491, "Stagspeaker Sash", "Waist, Cloth", 4},
        {278442, "Sunken Spaulders", "Shoulder, Leather", 4},
        {278435, "Bands of the Abyss", "Wrist, Leather", 4},
        {278430, "Rothide Handguards", "Hands, Leather", 4},
        {278431, "Pauldrons of the Hollow God", "Shoulder, Mail", 4},
        {278438, "Soulwake Gauntlets", "Hands, Mail", 4},
        {278436, "Leggings of Borrowed Flesh", "Legs, Mail", 4},
        {279492, "Boots of Gentle Rain", "Feet, Mail", 4},
        {278432, "Helm of the Empty Vessel", "Head, Plate", 4},
        {278545, "Dawnbloom Bracers", "Wrist, Plate", 4},
        {278439, "Monolith Sabatons", "Feet, Plate", 4},
        {278440, "Totem of The Undergrove", "Relic, Totem", 4},
    },
    ["Anara Chillwind"] = {
        {278221, "Eventide Blade", "Main Hand, Sword", 4},
        {278305, "Wand of Pale Light", "Ranged, Wand", 4},
        {278304, "Prism of Duality", "Trinket", 4},
        {278311, "Ring of Last Light", "Finger", 4},
        {278538, "Oath of Elune", "Neck", 4},
        {279487, "Shoulders of the First Priestess", "Shoulder, Cloth", 4},
        {278299, "Robe of Veiled Stars", "Chest, Cloth", 4},
        {278306, "Moonstep Slippers", "Feet, Cloth", 4},
        {278307, "Starshaper Vestments", "Chest, Leather", 4},
        {278300, "Astral Bindings", "Wrist, Leather", 4},
        {278308, "Moonsplitter Cord", "Waist, Leather", 4},
        {278302, "Crown of the Crescent Hunt", "Head, Mail", 4},
        {278524, "Moon Guard Warhelm", "Head, Mail", 4},
        {278309, "Starfall Leggings", "Legs, Mail", 4},
        {278301, "Phasewalkers", "Feet, Mail", 4},
        {278310, "Gauntlets of Lunar Resolve", "Hands, Plate", 4},
        {278303, "Shattering Star Girdle", "Waist, Plate", 4},
        {278500, "Convergence Plate", "Chest, Plate", 4},
    },
    ["Tracker Stillwind"] = {
        {278224, "Yjn'raathma, Sword of the Still Wind", "One-Hand, Sword", 4},
        {278412, "Cloak of the Unerring", "Back", 4},
        {278389, "Wildweave Pants", "Legs, Cloth", 4},
        {278502, "Stillwind's Bindings", "Wrist, Leather", 4},
        {278390, "Godhunter Grips", "Hands, Leather", 4},
        {278410, "Spaulders of the King's Hunt", "Shoulder, Mail", 4},
        {278451, "Crown of Vigilance", "Head, Plate", 4},
        {278411, "Legplates of Predatory Instinct", "Legs, Plate", 4},
        {279042, "Corrupted Boots of the Harbinger", "Feet", 4},
        {279041, "Corrupted Boots of the Sentinel", "Feet", 4},
        {279040, "Corrupted Boots of the Warden", "Feet", 4},
        {16665, "Tome of Tranquilizing Shot", "Book", 2},
    },
    ["Nythus the Dreambound"] = {
        {278461, "Secare'alas, Edge of Shattering Skies", "One-Hand, Dagger", 4},
        {278405, "Despair's End", "Held In Off-hand", 4},
        {278475, "Gorget of Remorse", "Neck", 4},
        {278395, "Band of the Bound Wyrm", "Finger", 4},
        {278429, "Dreambound Husk", "Chest, Leather", 4},
        {278464, "Gloves of Bitter Service", "Hands, Leather", 4},
        {278473, "Sky-Shorn Bracers", "Wrist, Mail", 4},
        {278394, "Drake Root Pauldrons", "Shoulder, Plate", 4},
    },
    ["Onyxia"] = {
        {228166, "Key to the Kingdom", "Two-Hand, Staff", 4},
        {17075, "Vis'kag the Bloodletter", "One-Hand, Sword", 4},
        {17068, "Deathbringer", "One-Hand, Axe", 4},
        {278551, "Matron's Call", "Main Hand, Mace", 4},
        {228162, "Deceit", "Main Hand, Dagger", 4},
        {228165, "Dragonslayer's Javelin", "Thrown", 4},
        {17067, "Ancient Cornerstone Grimoire", "Held In Off-hand", 4},
        {17064, "Shard of the Scale", "Trinket", 4},
        {18813, "Ring of Binding", "Finger", 4},
        {18205, "Eskhandar's Collar", "Neck", 4},
        {17078, "Sapphiron Drape", "Back", 4},
        {278550, "Regent's Veil", "Back", 4},
        {279047, "Black Court Bindings", "Wrist, Cloth", 4},
        {278548, "Sash of the Broodmother", "Waist, Cloth", 4},
        {278552, "Grips of Influence", "Hands, Leather", 4},
        {278549, "Bracers of Royal Authority", "Wrist, Plate", 4},
        {278553, "Prestor's Stride", "Legs, Mail", 4},
        {279032, "Corrupted Helm of the Sentinel", "Head", 4},
        {279033, "Corrupted Helm of the Harbinger", "Head", 4},
        {279031, "Corrupted Helm of the Warden", "Head", 4},
        {18423, "Head of Onyxia", "Quest Item", 4, byFaction = { Alliance = 18423, Horde = 18422 }},
        {17966, "Onyxia Hide Backpack", "Bag", 2},
        {18705, "Mature Black Dragon Sinew", "Quest Item", 4},
    },
}

-- Resolve faction-specific item IDs (e.g. Alliance vs Horde Head of Onyxia) on login
do
    local function ResolveFactionItems()
        local ok, side = pcall(UnitFactionGroup, "player")
        if not ok or (side ~= "Alliance" and side ~= "Horde") then return end
        for _, list in pairs(LOOT) do
            for _, item in ipairs(list) do
                if type(item.byFaction) == "table" and item.byFaction[side] then
                    item[1] = item.byFaction[side]
                end
            end
        end
    end
    ResolveFactionItems()
    if type(CreateFrame) == "function" then
        local f = CreateFrame("Frame")
        f:RegisterEvent("PLAYER_LOGIN")
        f:SetScript("OnEvent", ResolveFactionItems)
    end
end

local RAID_NPCS = {
    ["Well of Sorrow"] = 272679,
    ["Sonya Darkhallow"] = 278397,
    ["Anara Chillwind"] = 249787,
    ["Nythus the Dreambound"] = 250078,
    ["Ancient of Decay"] = 250076,
    ["Sylvestris Dusksong"] = 257638,
    ["Bandalar"] = 249790,
    ["Old Gloomlurker"] = 250070,
    ["Gharalis the Abyssal"] = 250075,
    ["Kathris the Haunted"] = 250077,
    ["Elder Minderel"] = 253861,
    ["Tracker Stillwind"] = 250074,
    ["The Wild King"] = 256409,
    ["Time-Lost Battalion"] = 250081,
    ["Onyxia"] = 10184,
    ["Chillhowl"] = 259867,
    ["Khalith the Dreadspinner"] = 259902,
    ["Elder Tangleclaw"] = 259904,
    ["Ravus and Darlissa"] = 259905,
    ["Amethrax"] = 259907,
    ["Del'lynar Songwood"] = 259911,
}

local RAID_QUESTS = {
    ["Hyjal Summit"] = {
        {
            id = -97401,
            learnTitle = "The Gods of the Summit",
            name = "The Gods of the Summit",
            level = 60,
            requires = 60,
            faction = "Both",
            startsInDungeon = true,
            pickup = "Jereman, inside Hyjal Summit",
            objective = "Fully explore the Verdant Labyrinth, the Undergrove, and the Southern Peaks areas of Hyjal Summit.",
            rewardSummary = "",
        },
    },
}

local RAID_TRASH = {
    ["Barrow Deeps"] = {
        {278992, "Barrow Bastion", "Off Hand, Shield", 4},
        {279512, "Ring of Feral Hunger", "Finger", 4},
        {279511, "Rootsilk Cuffs", "Wrist, Cloth", 4},
        {18291, "Schematic: Force Reactive Disk", "Recipe, Engineering", 3},
        {275985, "Unsullied Owl Statuette", "Quest Item", 3},
        {279302, "Pattern: Outlaw's Collar", "Recipe, Leatherworking", 4},
        {279304, "Pattern: Eternity Pauldrons", "Recipe, Leatherworking", 4},
        {279321, "Schematic: SAF-T Ultra Precision Scope", "Recipe, Engineering", 4},
    },
    ["Hyjal Summit"] = {
        {279513, "Dream's Divide", "Main Hand, Dagger", 4},
        {279518, "Nordrassil's Ward", "Finger", 4},
        {279514, "Springtide Sash", "Waist, Leather", 4},
        {279515, "Howling Peak Helm", "Head, Mail", 4},
        {279516, "Overgrowth Leggings", "Legs, Mail", 4},
        {279517, "Frost Giant Belt", "Waist, Plate", 4},
    },
}

FDJ.DB = FDJ.DB or {}
for _, raid in ipairs(RAIDS) do
    if FDJ.DB[raid.page] == nil then
        local bosses = {}
        for i, bossName in ipairs(raid.bosses) do
            bosses[i] = {
                name = bossName,
                npcID = RAID_NPCS[bossName],
                aliases = { bossName },
                customIcon = (not RAID_NPCS[bossName]) and SKULL or nil,
                loot = LOOT[bossName] or {},
            }
        end
        if RAID_TRASH[raid.page] then
            bosses[#bosses + 1] = {
                name = "Trash Drops",
                trash = true,
                loot = RAID_TRASH[raid.page],
            }
        end
        FDJ.DB[raid.page] = {
            raidPage = true,
            raidKey = raid.key,
            raidSize = raid.size,
            level = "60",
            location = raid.location or "",
            description = raid.description or "",
            icon = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\RaidSkullIcon",
            bosses = bosses,
            quests = RAID_QUESTS[raid.page] or {},
            entrance = ENTRANCES[raid.key],
        }
    end
end
