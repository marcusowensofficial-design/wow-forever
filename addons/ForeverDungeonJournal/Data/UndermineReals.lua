local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS
if not FDJ then return end

-- ============================================================
-- TARNISHED UNDERMINE REAL DATA & DAILY TRACKER
-- Synced from DungeonJournal 3.0.5 (WoW Forever endgame badge currency)
-- ============================================================

local REAL_ITEM = 226404
local REAL_CURRENCY = 3469
local REAL_CAP = 165
local CRATE_ID = 272151

FDJ.UNDERMINE_REAL_ITEM = REAL_ITEM
FDJ.UNDERMINE_REAL_CURRENCY = REAL_CURRENCY
FDJ.UNDERMINE_REAL_CAP = REAL_CAP
FDJ.UNDERMINE_CRATE_ID = CRATE_ID

FDJ.UNDERMINE_REAL_VENDOR = {
    mapID = 1434,
    x = 0.285,
    y = 0.758,
    label = "Pix Xizzix — Booty Bay",
    detail = "Tarnished Undermine Real vendor on the docks in Booty Bay, Stranglethorn Vale",
    targetName = "Pix Xizzix",
    display = 121329,
    npc = 227853,
    markerType = "location",
}

-- { itemID, cost, name, classMap, slot, quality, isCrate = true? }
FDJ.UNDERMINE_REAL_REWARDS = {
    { 272151, 5,   "Damaged Undermine Supply Crate", nil,                                           "Container",     2, isCrate = true },
    { 272393, 100, "Magician's Cord",                { PRIEST = true, MAGE = true, WARLOCK = true }, "Waist, Cloth",  4 },
    { 272394, 100, "Penitent's Cinch",               { PRIEST = true },                              "Waist, Cloth",  4 },
    { 272395, 100, "Assassin's Waistguard",          { ROGUE = true },                               "Waist, Leather",4 },
    { 272398, 100, "Caretaker's Cord",               { DRUID = true },                               "Waist, Leather",4 },
    { 272401, 100, "Elunite Cord",                   { DRUID = true },                               "Waist, Leather",4 },
    { 272396, 100, "Shifter's Belt",                 { DRUID = true },                               "Waist, Leather",4 },
    { 272402, 100, "Prophet's Waistcord",            { SHAMAN = true },                              "Waist, Mail",   4 },
    { 272397, 100, "Ranger's Belt",                  { HUNTER = true },                              "Waist, Mail",   4 },
    { 272399, 100, "Stormseeker's Girdle",           { SHAMAN = true },                              "Waist, Mail",   4 },
    { 272410, 100, "Windseeker's Belt",              { SHAMAN = true },                              "Waist, Mail",   4 },
    { 272405, 100, "Redeemer's Waistcord",           { PALADIN = true },                             "Waist, Plate",  4 },
    { 272403, 100, "Valiant's Waistguard",           { WARRIOR = true },                             "Waist, Plate",  4 },
    { 272404, 100, "Vindicator's Belt",              { PALADIN = true },                             "Waist, Plate",  4 },
    { 272406, 75,  "Channeler's Ring",               nil,                                            "Finger",        3 },
    { 272407, 75,  "Blessed Band of Light",          nil,                                            "Finger",        3 },
    { 272408, 75,  "Cutthroat's Signet",             nil,                                            "Finger",        3 },
    { 272409, 75,  "Ring of Awareness",              nil,                                            "Finger",        3 },
    { 272411, 75,  "Arcanoweave Cloak",              nil,                                            "Back",          3 },
    { 272413, 75,  "Drape of Recovery",              nil,                                            "Back",          3 },
    { 272414, 75,  "Howler's Furs",                  nil,                                            "Back",          3 },
    { 272415, 75,  "Stalwart Cloak",                 nil,                                            "Back",          3 },
    { 272427, 50,  "Howling Idol",                   { DRUID = true },                               "Relic, Idol",   3 },
    { 272428, 50,  "Enraged Idol",                   { DRUID = true },                               "Relic, Idol",   3 },
    { 272429, 50,  "Idol of Synthesis",              { DRUID = true },                               "Relic, Idol",   3 },
    { 272430, 50,  "Swarming Idol",                  { DRUID = true },                               "Relic, Idol",   3 },
    { 272431, 50,  "Tidal Totem",                    { SHAMAN = true },                              "Relic, Totem",  3 },
    { 272432, 50,  "Totem of the Maelstrom",         { SHAMAN = true },                              "Relic, Totem",  3 },
    { 272433, 50,  "Burning Totem",                  { SHAMAN = true },                              "Relic, Totem",  3 },
    { 272434, 50,  "Sentinel's Libram",              { PALADIN = true },                             "Relic, Libram", 3 },
    { 272435, 50,  "Libram of Law",                  { PALADIN = true },                             "Relic, Libram", 3 },
    { 272436, 50,  "Libram of Economy",              { PALADIN = true },                             "Relic, Libram", 3 },
    { 272437, 125, "Adaptive Combat Assistant",      nil,                                            "Trinket",       3 },
    { 272438, 125, "Weakness Analyzer",              nil,                                            "Trinket",       3 },
    { 272439, 125, "Serenity Field",                 nil,                                            "Trinket",       3 },
    { 272440, 125, "Defender's Grip Stabilizer",     nil,                                            "Trinket",       3 },
}

-- Damaged Undermine Supply Crate (item 272151): { itemID, name, quality, minQty, maxQty, pct }
-- Updated for Dec 11 crate overhaul (+Dark Rune & Death Lotus; clutter removed)
FDJ.UNDERMINE_CRATE_CONTENTS = {
    { 13465,  "Mountain Silversage",     1, 2, 5, 10.9 },
    { 13466,  "Plaguebloom",             1, 2, 5, 10.5 },
    { 8846,   "Gromsblood",              1, 2, 5, 10.2 },
    { 13467,  "Icecap",                  1, 2, 5, 8.8 },
    { 10620,  "Thorium Ore",             1, 2, 5, 8.2 },
    { 13463,  "Dreamfoil",               1, 2, 5, 7.2 },
    { 12820,  "Winterfall Firewater",    1, 2, 3, 6.7 },
    { 14344,  "Large Brilliant Shard",   3, 1, 3, 6.4 },
    { 13468,  "Black Lotus",             2, 1, 1, 6.2 },
    { 7078,   "Essence of Fire",         2, 1, 1, 5.6 },
    { 16203,  "Greater Eternal Essence", 2, 2, 3, 4.1 },
    { 12363,  "Arcane Crystal",          2, 1, 1, 3.8 },
    { 7082,   "Essence of Air",          2, 1, 1, 3.7 },
    { 7080,   "Essence of Water",        2, 1, 1, 3.6 },
    { 12811,  "Righteous Orb",           2, 1, 1, 2.1 },
    { 20520,  "Dark Rune",               1, 1, 2, 0 },
    { 248822, "Death Lotus",             2, 1, 1, 0 },
}

-- Dungeons whose bosses drop Tarnished Undermine Reals (once per boss per day)
local REAL_DUNGEONS = {
    ["Sunken Temple"] = true,
    ["Blackrock Depths"] = true,
    ["Lower Blackrock Spire"] = true,
    ["Upper Blackrock Spire"] = true,
    ["Dire Maul: East"] = true,
    ["Dire Maul: West"] = true,
    ["Dire Maul: North"] = true,
    ["Blackmaw Hold"] = true,
    ["Stratholme: Living"] = true,
    ["Stratholme: Undead"] = true,
    ["Scholomance"] = true,
    ["Shaper's Terrace"] = true,
}

-- Bosses in Real-eligible dungeons that do NOT drop a Real
local NO_REAL_BOSSES = {
    ["Lower Blackrock Spire"] = { ["Quartermaster Zigris"] = true },
    ["Upper Blackrock Spire"] = { ["Solakar Flamewreath"] = true, ["Goraluk Anvilcrack"] = true, ["Gyth"] = true },
    ["Dire Maul: North"] = {
        ["Guard Mol'dar"] = true, ["Stomper Kreeg"] = true, ["Guard Fengus"] = true,
        ["Guard Slip'kik"] = true, ["Captain Kromcrush"] = true, ["Cho'Rush the Observer"] = true,
    },
    ["Shaper's Terrace"] = { ["Cinder"] = true, ["Bolt"] = true, ["Snowtalon"] = true, ["Vitrix"] = true },
    ["Stratholme: Undead"] = { ["Black Guard Swordsmith"] = true },
    ["Sunken Temple"] = {
        ["Gasher"] = true, ["Hukku"] = true, ["Loro"] = true,
        ["Mijan"] = true, ["Zolo"] = true, ["Zul'Lor"] = true,
    },
    ["Blackrock Depths"] = {
        ["High Interrogator Gerstahn"] = true, ["Lord Roccor"] = true, ["Houndmaster Grebmar"] = true,
        ["Gorosh the Dervish"] = true, ["Grizzle"] = true, ["Eviscerator"] = true,
        ["Ok'thor the Breaker"] = true, ["Anub'shiah"] = true, ["Hedrum the Creeper"] = true,
        ["Pyromancer Loregrain"] = true, ["Warder Stilgiss"] = true, ["Ribbly Screwspigot"] = true,
        ["Plugger Spazzring"] = true, ["Princess Moira Bronzebeard"] = true,
    },
}

local SHARED_REAL_GROUP = {
    ["Sunken Temple"] = {
        ["Jammal'an the Prophet"] = "Jammal'an & Ogom",
        ["Ogom the Wretched"] = "Jammal'an & Ogom",
    },
}

local function CanAccess(v)
    if v == nil then return false end
    if type(canaccessvalue) == "function" and not canaccessvalue(v) then return false end
    if type(issecretvalue) == "function" and issecretvalue(v) then return false end
    return true
end

function FDJ.GetRealIcon()
    if C_CurrencyInfo and type(C_CurrencyInfo.GetCurrencyInfo) == "function" then
        local ok, info = pcall(C_CurrencyInfo.GetCurrencyInfo, REAL_CURRENCY)
        if ok and type(info) == "table" and info.iconFileID then
            return info.iconFileID
        end
    end
    if C_Item and type(C_Item.GetItemIconByID) == "function" then
        local ok, icon = pcall(C_Item.GetItemIconByID, REAL_ITEM)
        if ok and icon then return icon end
    end
    return "Interface\\Icons\\INV_Misc_Coin_02"
end

function FDJ.GetPlayerRealCount()
    if C_CurrencyInfo and type(C_CurrencyInfo.GetCurrencyInfo) == "function" then
        local ok, info = pcall(C_CurrencyInfo.GetCurrencyInfo, REAL_CURRENCY)
        if ok and type(info) == "table" and CanAccess(info.quantity) and type(info.quantity) == "number" then
            return info.quantity, (CanAccess(info.maxQuantity) and type(info.maxQuantity) == "number" and info.maxQuantity > 0) and info.maxQuantity or REAL_CAP
        end
    end
    if C_Item and type(C_Item.GetItemCount) == "function" then
        local ok, cnt = pcall(C_Item.GetItemCount, REAL_ITEM, true)
        if ok and CanAccess(cnt) and type(cnt) == "number" then
            return cnt, REAL_CAP
        end
    end
    return 0, REAL_CAP
end

function FDJ.IsRealDungeon(dungeonName)
    return REAL_DUNGEONS[dungeonName] == true
end

function FDJ.IsRealTrackingEnabled()
    if type(ForeverDungeonJournalDB) ~= "table" then return true end
    if ForeverDungeonJournalDB.trackReals == nil then return true end
    return ForeverDungeonJournalDB.trackReals == true
end

function FDJ.SetRealTrackingEnabled(on)
    ForeverDungeonJournalDB = type(ForeverDungeonJournalDB) == "table" and ForeverDungeonJournalDB or {}
    ForeverDungeonJournalDB.trackReals = on and true or false
end

local function Now()
    return (GetServerTime and GetServerTime()) or time()
end

function FDJ.GetRealDayStart()
    local now, left = Now(), nil
    if C_DateAndTime and type(C_DateAndTime.GetSecondsUntilDailyReset) == "function" then
        local ok, v = pcall(C_DateAndTime.GetSecondsUntilDailyReset)
        if ok and CanAccess(v) then left = tonumber(v) end
    end
    if not left and type(GetQuestResetTime) == "function" then
        local ok, v = pcall(GetQuestResetTime)
        if ok and CanAccess(v) then left = tonumber(v) end
    end
    if not left or left <= 0 or left > 86400 then
        return now - (now % 86400)
    end
    return now + left - 86400
end

local entriesCache = {}

function FDJ.GetRealEntries(dungeonName)
    if entriesCache[dungeonName] then return entriesCache[dungeonName] end
    local d = FDJ.DB and FDJ.DB[dungeonName]
    local list, groups = {}, {}
    local okF, faction = pcall(UnitFactionGroup or function() return nil end, "player")
    if not okF then faction = nil end
    local skip = NO_REAL_BOSSES[dungeonName] or {}
    local together = SHARED_REAL_GROUP[dungeonName] or {}
    for _, b in ipairs((type(d) == "table" and d.bosses) or {}) do
        if type(b) == "table" and type(b.name) == "string" and not skip[b.name]
            and not b.trash and not b.recipeTab and not b.rare and not b.optional
            and not b.childOf and not b.children and not b.trackerHidden
            and not (type(b.factionOnly) == "string" and faction and b.factionOnly ~= faction) then
            local gkey = (type(b.fightGroup) == "string" and b.fightGroup) or together[b.name]
            if gkey then
                local g = groups[gkey]
                if not g then
                    g = { key = gkey, members = {} }
                    groups[gkey] = g
                    list[#list + 1] = g
                end
                g.members[#g.members + 1] = b.name
            else
                list[#list + 1] = { key = b.name, members = { b.name } }
            end
        end
    end
    entriesCache[dungeonName] = list
    return list
end

local function GetCharRealStore(dungeonName, create)
    local c = ForeverDungeonJournalCharacterDB
    if type(c) ~= "table" then
        if not create then return nil end
        ForeverDungeonJournalCharacterDB = {}
        c = ForeverDungeonJournalCharacterDB
    end
    if type(c.realLoot) ~= "table" then
        if not create then return nil end
        c.realLoot = {}
    end
    local t = c.realLoot[dungeonName]
    if type(t) ~= "table" and create then
        t = {}
        c.realLoot[dungeonName] = t
    end
    return type(t) == "table" and t or nil
end

function FDJ.RecordRealBossLooted(dungeonName, bossName)
    if type(dungeonName) ~= "string" or type(bossName) ~= "string" then return end
    local store = GetCharRealStore(dungeonName, true)
    if store then
        store[bossName] = Now()
    end
end

function FDJ.GetRealDungeonProgress(dungeonName)
    if not FDJ.IsRealDungeon(dungeonName) then return 0, 0 end
    local list = FDJ.GetRealEntries(dungeonName)
    local since = FDJ.GetRealDayStart()
    local store = GetCharRealStore(dungeonName, false)
    local count = 0
    if store then
        for _, entry in ipairs(list) do
            for _, member in ipairs(entry.members) do
                if (tonumber(store[member]) or 0) >= since then
                    count = count + 1
                    break
                end
            end
        end
    end
    return count, #list
end

-- Secret-safe live Real boss loot detector (matches ENCOUNTER_END + recent currency/loot gain)
do
    local lastBossKill = { dungeon = nil, boss = nil, at = 0 }
    local watcher = CreateFrame("Frame")
    watcher:RegisterEvent("ENCOUNTER_END")
    watcher:RegisterEvent("CHAT_MSG_CURRENCY")
    watcher:RegisterEvent("CHAT_MSG_LOOT")
    watcher:RegisterEvent("CURRENCY_DISPLAY_UPDATE")

    local function MatchDungeonBossByName(encounterName)
        if not CanAccess(encounterName) or type(encounterName) ~= "string" then return nil, nil end
        local okI, instName = pcall(GetInstanceInfo)
        if not okI or not CanAccess(instName) or type(instName) ~= "string" then return nil, nil end
        local lowerEnc = string.lower(encounterName)
        for dungeonName in pairs(REAL_DUNGEONS) do
            if string.find(string.lower(dungeonName), string.lower(instName), 1, true)
                or string.find(string.lower(instName), string.lower(dungeonName:gsub(":.*$", "")), 1, true) then
                local d = FDJ.DB and FDJ.DB[dungeonName]
                for _, b in ipairs((d and d.bosses) or {}) do
                    if type(b) == "table" and type(b.name) == "string" then
                        if string.lower(b.name) == lowerEnc then
                            return dungeonName, b.name
                        end
                        for _, alias in ipairs(b.aliases or {}) do
                            if string.lower(alias) == lowerEnc then
                                return dungeonName, b.name
                            end
                        end
                    end
                end
            end
        end
        return nil, nil
    end

    watcher:SetScript("OnEvent", function(_, event, arg1, arg2, arg3, arg4, arg5)
        if event == "ENCOUNTER_END" then
            local encName, success = arg2, arg5
            if CanAccess(success) and success == 1 and CanAccess(encName) then
                local dung, boss = MatchDungeonBossByName(encName)
                if dung and boss then
                    lastBossKill.dungeon = dung
                    lastBossKill.boss = boss
                    lastBossKill.at = Now()
                end
            end
        elseif event == "CHAT_MSG_CURRENCY" or event == "CHAT_MSG_LOOT" then
            if not CanAccess(arg1) or type(arg1) ~= "string" then return end
            local isRealMsg = arg1:find("currency:" .. REAL_CURRENCY, 1, true)
                or arg1:find("item:" .. REAL_ITEM, 1, true)
                or arg1:find("Tarnished Undermine Real", 1, true)
            if isRealMsg then
                if lastBossKill.dungeon and lastBossKill.boss and (Now() - lastBossKill.at) <= 120 then
                    FDJ.RecordRealBossLooted(lastBossKill.dungeon, lastBossKill.boss)
                end
                if FDJ.UpdateHomeRealsButton then pcall(FDJ.UpdateHomeRealsButton) end
                if FDJ.RefreshHomeDungeonCards then pcall(FDJ.RefreshHomeDungeonCards) end
                local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
                if frame and frame.homeRealsPanel and frame.homeRealsPanel:IsShown() and FDJ.RefreshUndermineRealsPanel then
                    pcall(FDJ.RefreshUndermineRealsPanel)
                end
            end
        elseif event == "CURRENCY_DISPLAY_UPDATE" then
            if CanAccess(arg1) and (arg1 == nil or arg1 == REAL_CURRENCY) then
                if FDJ.UpdateHomeRealsButton then pcall(FDJ.UpdateHomeRealsButton) end
                local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
                if frame and frame.homeRealsPanel and frame.homeRealsPanel:IsShown() and FDJ.RefreshUndermineRealsPanel then
                    pcall(FDJ.RefreshUndermineRealsPanel)
                end
            end
        end
    end)
end
