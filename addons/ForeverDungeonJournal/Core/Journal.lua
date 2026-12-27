-- Forever runs the modern (12.x) API, where these legacy globals no longer exist.
-- Fall back to their C_ namespace equivalents so the code paths below still work.
local GetAddOnMetadata = GetAddOnMetadata or (C_AddOns and C_AddOns.GetAddOnMetadata)
local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS
_G.ForeverDungeonJournal_NS = FDJ

local function L(key, ...)
    if FDJ and FDJ.L then return FDJ.L(key, ...) end
    return key
end

-- ============================================================
-- DUNGEON NAME NORMALIZATION & CURRENT LOCATION DETECTOR
-- ============================================================

local function IsSecret(v)
    if FDJ and FDJ.IsSecret then return FDJ.IsSecret(v) end
    if type(issecretvalue) == "function" and issecretvalue(v) then return true end
    if type(canaccessvalue) == "function" and not canaccessvalue(v) then return true end
    return false
end

function FDJ.NormalizeDungeonName(name)
    if type(name) ~= "string" or IsSecret(name) then return nil end

    local n = name:lower()
    if n:find("ragefire chasm", 1, true) then
        return "Ragefire Chasm"
    end
    if n:find("hall of thanes", 1, true) then
        return "Hall of Thanes"
    end
    if n:find("deadmines", 1, true) then
        return "The Deadmines"
    end
    if n:find("wailing caverns", 1, true) then
        return "Wailing Caverns"
    end
    if n:find("shadowfang keep", 1, true) or n:find("shadowfang", 1, true) then
        return "Shadowfang Keep"
    end
    if n:find("ruins of lordaeron", 1, true) then
        return "Ruins of Lordaeron"
    end
    if n:find("blackfathom deeps", 1, true) or n:find("blackfathom depths", 1, true) then
        return "Blackfathom Deeps"
    end
    if n:find("stockade", 1, true) then
        return "The Stockade"
    end
    if n:find("excavation site", 1, true) and n:find("wetlands", 1, true) then
        return "Excavation Site: Wetlands"
    end
    if n:find("city of dalaran", 1, true) then
        return "City of Dalaran"
    end
    if n:find("gnomeregan", 1, true) then
        return "Gnomeregan"
    end
    if n:find("razorfen kraul", 1, true) then
        return "Razorfen Kraul"
    end
    if n:find("scarlet monastery", 1, true) and n:find("graveyard", 1, true) then
        return "Scarlet Monastery: Graveyard"
    end
    if n:find("scarlet monastery", 1, true) and n:find("library", 1, true) then
        return "Scarlet Monastery: Library"
    end
    if n:find("scarlet monastery", 1, true) and n:find("armory", 1, true) then
        return "Scarlet Monastery: Armory"
    end
    if n:find("scarlet monastery", 1, true) and n:find("cathedral", 1, true) then
        return "Scarlet Monastery: Cathedral"
    end
    if n:find("razorfen downs", 1, true) then
        return "Razorfen Downs"
    end
    if n:find("uldaman", 1, true) then
        return "Uldaman"
    end
    if n:find("zul'farrak", 1, true) or n:find("zulfarrak", 1, true) then
        return "Zul'Farrak"
    end
    if n:find("sunken temple", 1, true) or n:find("atal'hakkar", 1, true) then
        return "Sunken Temple"
    end
    if n:find("scholomance", 1, true) then
        return "Scholomance"
    end
    if n:find("maraudon", 1, true) then
        return "Maraudon"
    end
    if n:find("blackrock depths", 1, true) or n:find("shadowforge city", 1, true) or n:find("detention block", 1, true) then
        return "Blackrock Depths"
    end
    if n:find("lower blackrock spire", 1, true) or n == "lbrs" then
        return "Lower Blackrock Spire"
    end
    if n:find("upper blackrock spire", 1, true) or n == "ubrs" then
        return "Upper Blackrock Spire"
    end
    if n:find("drowned city", 1, true) then
        return "The Drowned City"
    end
    if n:find("krol'dok", 1, true) or n:find("kroldok", 1, true) then
        return "Krol'dok Stronghold"
    end
    if n:find("alcaz", 1, true) then
        return "Alcaz Prison"
    end
    if n:find("blackmaw", 1, true) then
        return "Blackmaw Hold"
    end
    if n:find("shaper's terrace", 1, true) or n:find("shapers terrace", 1, true) then
        return "Shaper's Terrace"
    end
    if n:find("barrow deeps", 1, true) then
        return "Barrow Deeps"
    end
    if n:find("hyjal summit", 1, true) or n:find("mount hyjal", 1, true) then
        return "Hyjal Summit"
    end
    if n:find("onyxia", 1, true) then
        return "Onyxia's Lair"
    end
    if FDJ.WingFromText then
        local wing = FDJ.WingFromText(n)
        if wing then return wing end
    end
    return nil
end

FDJ.INSTANCE_ID_TO_DUNGEON = {
    [389] = "Ragefire Chasm", [36] = "The Deadmines", [43] = "Wailing Caverns", [33] = "Shadowfang Keep",
    [34] = "The Stockade", [48] = "Blackfathom Deeps", [90] = "Gnomeregan", [47] = "Razorfen Kraul",
    [189] = "Scarlet Monastery", [2999] = "Ruins of Lordaeron", [2959] = "City of Dalaran",
    [2998] = "Excavation Site: Wetlands", [3065] = "Hall of Thanes", [129] = "Razorfen Downs",
    [70] = "Uldaman", [209] = "Zul'Farrak", [109] = "Sunken Temple", [289] = "Scholomance",
    [349] = "Maraudon", [230] = "Blackrock Depths", [229] = "Blackrock Spire",
    [329] = "Stratholme", [429] = "Dire Maul", [249] = "Onyxia's Lair",
}
FDJ.SCARLET_WING_MAPS = {
    [302] = "Scarlet Monastery: Graveyard", [303] = "Scarlet Monastery: Library",
    [304] = "Scarlet Monastery: Armory", [305] = "Scarlet Monastery: Cathedral",
}

local MULTI_WING_PARENTS = {
    ["Scarlet Monastery"] = true,
    ["Blackrock Spire"] = "Lower Blackrock Spire",
    ["Stratholme"] = "Stratholme: Living",
    ["Dire Maul"] = "Dire Maul: East",
}

function FDJ.CurrentDungeon()
    if type(IsInInstance) == "function" then
        local inInstance = IsInInstance()
        if not inInstance then return nil end
    end

    if GetInstanceInfo then
        local instanceID = select(8, GetInstanceInfo())
        if not IsSecret(instanceID) then
            local byID = FDJ.INSTANCE_ID_TO_DUNGEON[tonumber(instanceID) or -1]
            if byID then
                if MULTI_WING_PARENTS[byID] then
                    if byID ~= "Scarlet Monastery" and FDJ.WingFromText then
                        local sz = GetSubZoneText and GetSubZoneText()
                        local wing = not IsSecret(sz) and FDJ.WingFromText(sz)
                        if wing and FDJ.DB and FDJ.DB[wing] then return wing end
                        local rz = GetRealZoneText and GetRealZoneText()
                        wing = not IsSecret(rz) and FDJ.WingFromText(rz)
                        if wing and FDJ.DB and FDJ.DB[wing] then return wing end
                        if FDJ.DB and FDJ.DB[MULTI_WING_PARENTS[byID]] then
                            return MULTI_WING_PARENTS[byID]
                        end
                    end
                elseif FDJ.DB and FDJ.DB[byID] then
                    return byID
                end
            end
        end
    end

    if FDJ.InScarletMonastery and FDJ.ResolveScarletWing then
        local okIn, inScarlet = pcall(FDJ.InScarletMonastery)
        if okIn and inScarlet then
            local okWing, wing = pcall(FDJ.ResolveScarletWing)
            if okWing and wing and FDJ.DB and FDJ.DB[wing] then return wing end
        end
    end

    local instanceName = GetInstanceInfo and GetInstanceInfo()
    local n = FDJ.NormalizeDungeonName(instanceName)
    if n then return n end
    if type(instanceName) == "string" and not IsSecret(instanceName) and instanceName ~= "" then
        local wanted = instanceName:lower()
        for _, content in pairs(FDJ.ContentLocales or {}) do
            for internal, entry in pairs(content.dungeons or {}) do
                if FDJ.DB and FDJ.DB[internal] and type(entry.name) == "string" and entry.name:lower() == wanted then
                    return internal
                end
            end
        end
    end

    local zone = GetRealZoneText and GetRealZoneText()
    n = FDJ.NormalizeDungeonName(zone)
    if n then return n end

    local subZone = GetSubZoneText and GetSubZoneText()
    if type(instanceName) == "string" and not IsSecret(instanceName) and instanceName:lower():find("scarlet monastery", 1, true) then
        if FDJ.CurrentScarletWing then
            local wing = FDJ.CurrentScarletWing()
            if wing then return wing end
        end
        if type(subZone) == "string" and not IsSecret(subZone) then
            local sz = subZone:lower()
            if sz:find("library", 1, true) then return "Scarlet Monastery: Library" end
            if sz:find("graveyard", 1, true) then return "Scarlet Monastery: Graveyard" end
            if sz:find("armory", 1, true) then return "Scarlet Monastery: Armory" end
            if sz:find("cathedral", 1, true) then return "Scarlet Monastery: Cathedral" end
        end
    end

    return FDJ.NormalizeDungeonName(subZone)
end

-- ============================================================
-- WINDOW VISIBILITY & CONTROLS
-- ============================================================

function FDJ.ToggleJournal()
    local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
    if not frame then
        if FDJ.CreateMainFrame then
            FDJ.CreateMainFrame()
            frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        end
    end
    if not frame then return end

    if frame:IsShown() then
        frame:Hide()
    else
        frame:Show()
    end
end

_G.ForeverDungeonJournal_Toggle = function()
    if FDJ.ToggleJournal then
        FDJ.ToggleJournal()
    end
end
FDJ.ShowJournal = FDJ.ToggleJournal

-- ============================================================
-- QUEST REFRESH SCHEDULER
-- ============================================================

FDJ.questRefreshPending = false
FDJ.questRefreshWorker = FDJ.questRefreshWorker or CreateFrame("Frame")
FDJ.questRefreshWorker:Hide()

function FDJ.ScheduleQuestRefresh()
    if FDJ.questRefreshPending then return end
    FDJ.questRefreshPending = true
    FDJ.questRefreshWorker:SetScript("OnUpdate", function(self)
        self:SetScript("OnUpdate", nil)
        self:Hide()
        FDJ.questRefreshPending = false
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame and frame:IsShown() then
            if frame.currentView == "home" then
                if FDJ.RefreshHomeDungeonCards then FDJ.RefreshHomeDungeonCards() end
            elseif FDJ.selectedMode == "quests" then
                if FDJ.RefreshQuestList then FDJ.RefreshQuestList() end
                if FDJ.RefreshQuestDetail then FDJ.RefreshQuestDetail() end
            end
        end
    end)
    FDJ.questRefreshWorker:Show()
end

function FDJ.RefreshLootNow()
    local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
    if FDJ.selectedDungeon and FDJ.DB and FDJ.DB[FDJ.selectedDungeon] and frame and frame.lootContent and FDJ.RefreshLoot then
        pcall(FDJ.RefreshLoot)
    end
end

function FDJ.RefreshRPGPage()
    local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
    if not frame or not frame:IsShown() or frame.currentView == "home" then return end
    if not FDJ.selectedDungeon or not FDJ.DB or not FDJ.DB[FDJ.selectedDungeon] then return end
    if FDJ.IsDungeonLocked and FDJ.IsDungeonLocked(FDJ.selectedDungeon) then return end
    if FDJ.UpdateModeTabs then FDJ.UpdateModeTabs() end
    if FDJ.selectedMode == "quests" then
        if FDJ.RefreshQuestList then FDJ.RefreshQuestList() end
        if FDJ.RefreshQuestDetail then FDJ.RefreshQuestDetail() end
    else
        if FDJ.RefreshBossList then FDJ.RefreshBossList() end
        if FDJ.RefreshLoot then FDJ.RefreshLoot() end
    end
end

-- ============================================================
-- SLASH COMMANDS
-- ============================================================

SLASH_FOREVERDUNGEONJOURNAL1 = "/fj"
SLASH_FOREVERDUNGEONJOURNAL2 = "/fdj"
SLASH_FOREVERDUNGEONJOURNAL3 = "/dj"

SlashCmdList.FOREVERDUNGEONJOURNAL = function(msg)
    msg = strtrim(msg or ""):lower()

    if msg == "options" or msg == "settings" or msg == "config" or msg == "opt" then
        if FDJ.ToggleSettingsPanel then
            FDJ.ToggleSettingsPanel()
        end
        return
    end

    if msg == "newids" then
        if FDJ.PrintLearnedItemIDs then
            FDJ.PrintLearnedItemIDs()
        end
        return
    end

    if msg == "itemtip" or msg == "tooltip" then
        local enabled = FDJ.ToggleItemSourceStrip and FDJ.ToggleItemSourceStrip()
        print("|cffd8a83cForever Dungeon Journal|r Item source line: " .. (enabled and "|cff00ff00ON|r" or "|cffff0000OFF|r"))
        return
    end

    if msg == "devnotice" then
        if FDJ.ShowUpdateNotice then FDJ.ShowUpdateNotice(true) end
        return
    end

    if msg == "lang" or msg == "language" then
        local active = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
        local saved = (ForeverDungeonJournalDB and ForeverDungeonJournalDB.language) or "auto"
        local display = saved == "auto" and L("LANGUAGE_AUTO", active) or active
        print("|cffd8a83cForever Dungeon Journal|r " .. L("LANGUAGE_CURRENT", display))
        print("|cffd8a83cForever Dungeon Journal|r " .. L("LANGUAGE_HELP"))
        return
    end

    local langArg = msg:match("^lang%s+(%S+)$") or msg:match("^language%s+(%S+)$")
    if langArg then
        local active, saved
        if FDJ.SetLanguage then active, saved = FDJ.SetLanguage(langArg) end
        if FDJ.ApplyLocalization then FDJ.ApplyLocalization() end
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame then
            local wasRouteOpen = frame.routePanel and frame.routePanel:IsShown()
            if frame.currentView == "home" then
                if FDJ.RefreshHomeDungeonCards then FDJ.RefreshHomeDungeonCards() end
            else
                if FDJ.RefreshAll then FDJ.RefreshAll() end
                if wasRouteOpen and FDJ.ShowRouteGuide then
                    FDJ.ShowRouteGuide()
                end
            end
            if FDJ.ApplyLocaleFontTree then FDJ.ApplyLocaleFontTree(frame) end
        end
        local display = saved == "auto" and L("LANGUAGE_AUTO", active) or active
        print("|cffd8a83cForever Dungeon Journal|r " .. L("LANGUAGE_SET", display))
        return
    end

    if msg == "minimap" then
        if FDJ.ShowMinimapButton then FDJ.ShowMinimapButton() end
        return
    end

    if msg == "rescan" then
        if FDJ.ScanEncounterJournal then FDJ.ScanEncounterJournal() end
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame and frame:IsShown() and FDJ.RefreshAll then
            FDJ.RefreshAll()
        end
        print("|cffd8a83cForever Dungeon Journal|r encounter data refreshed. Boss portraits refreshed from all Encounter Journal tiers.")
        return
    end

    if msg == "portraitids" then
        print("|cffd8a83cForever Dungeon Journal|r resolved boss display IDs:")
        local allInstances = (FDJ.GetAllInstanceOrder and FDJ.GetAllInstanceOrder()) or FDJ.ORDER or {}
        for _, dungeonName in ipairs(allInstances) do
            local dung = FDJ.DB and FDJ.DB[dungeonName]
            for _, boss in ipairs(dung and dung.bosses or {}) do
                local npcID = FDJ.BossNpcID and FDJ.BossNpcID(boss)
                if npcID then
                    print(boss.name .. " NPC " .. npcID .. " -> " .. tostring((FDJ.displayIDCache and FDJ.displayIDCache[npcID]) or (FDJ.STATIC_DISPLAY_IDS and FDJ.STATIC_DISPLAY_IDS[npcID]) or "journal/fallback"))
                end
            end
        end
        return
    end

    if msg:match("^wing") then
        local wing = FDJ.ScarletWingFromWord and FDJ.ScarletWingFromWord(msg:match("^wing%s+(%S+)") or "")
        if wing and FDJ.SetScarletWing and FDJ.SetScarletWing(wing) then
            print("|cffd8a83cForever Dungeon Journal|r " .. wing)
        else
            print("|cffd8a83cForever Dungeon Journal|r /fj wing graveyard  |  /fj wing library")
        end
        return
    end

    if msg == "where" then
        local ok, text = pcall(FDJ.DescribeLocation)
        print("|cffd8a83cForever Dungeon Journal|r " .. (ok and text or "location check failed"))
        return
    end

    if msg == "worldmap" then
        local on = FDJ.ToggleWorldMapOverlay and FDJ.ToggleWorldMapOverlay()
        print("|cffd8a83cForever Dungeon Journal|r " .. (FDJ.L and FDJ.L("WM_DUNGEON_MAP") or "Dungeon Map") .. " (M): " .. (on and "ON" or "OFF"))
        return
    end

    if msg == "fav" or msg == "favourites" or msg == "favorites" then
        local frame = FDJ.frame or _G.ForeverDungeonJournalFrame or (FDJ.CreateMainFrame and FDJ.CreateMainFrame())
        frame = frame or FDJ.frame or _G.ForeverDungeonJournalFrame
        if frame and FDJ.ToggleFavouritesWindow then FDJ.ToggleFavouritesWindow(frame) end
        return
    end

    if msg == "filter" or msg == "lootfilter" then
        local frame = FDJ.frame or _G.ForeverDungeonJournalFrame or (FDJ.CreateMainFrame and FDJ.CreateMainFrame())
        frame = frame or FDJ.frame or _G.ForeverDungeonJournalFrame
        if frame and FDJ.ToggleLootFilterWindow then FDJ.ToggleLootFilterWindow(frame) end
        return
    end

    if msg == "bug" or msg == "bugreport" then
        local frame = FDJ.frame or _G.ForeverDungeonJournalFrame or (FDJ.CreateMainFrame and FDJ.CreateMainFrame())
        frame = frame or FDJ.frame or _G.ForeverDungeonJournalFrame
        if frame and FDJ.ToggleBugReportWindow then FDJ.ToggleBugReportWindow(frame) end
        return
    end

    if msg:match("^import") then
        local rawIds = msg:match("^import%s+(.+)$")
        if FDJ.ImportWishlist then
            FDJ.ImportWishlist(rawIds)
        else
            print("|cffd8a83cForever Dungeon Journal|r Wishlist import engine not initialized.")
        end
        return
    end

    if msg == "help" then
        print("|cffd8a83cForever Dungeon Journal commands:|r")
        print("  |cffffffff/fj|r, |cffffffff/fdj|r, or |cffffffff/dj|r - Toggle journal window")
        print("  |cffffffff/fj options|r - Open settings & keybind panel")
        print("  |cffffffff/fj import <ids>|r - Import BiS wishlist from website (e.g. |cff00ff00/fj import 270227,2281|r)")
        print("  |cffffffff/fj <dungeon>|r - Jump directly to dungeon (e.g. |cff00ff00rfc|r, |cff00ff00dm|r, |cff00ff00wc|r, |cff00ff00sfk|r, |cff00ff00bfd|r, |cff00ff00stocks|r, |cff00ff00gnomer|r, |cff00ff00rfk|r, |cff00ff00smgy|r, |cff00ff00smlib|r, |cff00ff00dalaran|r, |cff00ff00excavation|r)")
        print("  |cffffffff/fj wp [dungeon]|r - Set entrance waypoint & map pin (e.g. |cff00ff00/fj wp dm|r)")
        print("  |cffffffff/fj wing <graveyard|library|armory|cathedral>|r - Select Scarlet Monastery wing")
        print("  |cffffffff/fj worldmap|r - Toggle dungeon overlay on World Map")
        print("  |cffffffff/fj fav|r - Toggle favourite items window")
        print("  |cffffffff/fj filter|r - Toggle class/spec loot filter")
        print("  |cffffffff/fj bug|r - Open bug report form")
        print("  |cffffffff/fj prep|r - Toggle dungeon preparation & checklist panel")
        print("  |cffffffff/fj wl|r - Toggle wishlist panel")
        print("  |cffffffff/fj loot|r - Toggle loot explorer")
        print("  |cffffffff/fj minimap|r - Show/reset minimap button")
        print("  |cffffffff/fj lang <locale>|r - Set language (e.g. |cff00ff00de|r, |cff00ff00fr|r, |cff00ff00es|r, |cff00ff00ru|r, |cff00ff00auto|r)")
        print("  |cffffffff/fj scale <val>|r - Set window scale (0.7 - 1.5, or reset)")
        print("  |cffffffff/fj rescan|r - Rescan Encounter Journal portraits")
        return
    end

    if msg == "scale" or msg:sub(1, 6) == "scale " then
        local scaleStr = msg:sub(6):match("^%s*(.-)%s*$")
        if scaleStr == "" or scaleStr == "reset" then
            if FDJ.SetScale then FDJ.SetScale(1.0) end
            print("|cffd8a83c[Forever DJ]|r Window scale reset to 100%.")
        else
            local s = tonumber(scaleStr)
            if s and s >= 0.6 and s <= 1.6 then
                if FDJ.SetScale then FDJ.SetScale(s) end
                print(string.format("|cffd8a83c[Forever DJ]|r Window scale set to %d%%.", math.floor(s * 100 + 0.5)))
            else
                print("|cffd8a83c[Forever DJ]|r Usage: /fj scale <0.7 - 1.5> (e.g. /fj scale 1.1 or /fj scale reset)")
            end
        end
        return
    end

    if msg == "prep" or msg == "checklist" or msg == "preparation" then
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if not frame and FDJ.CreateMainFrame then
            FDJ.CreateMainFrame()
            frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        end
        if frame then
            frame:Show()
            if FDJ.ToggleDungeonPrep then FDJ.ToggleDungeonPrep() end
        end
        return
    end

    if msg == "wl" or msg == "wishlist" then
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if not frame and FDJ.CreateMainFrame then
            FDJ.CreateMainFrame()
            frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        end
        if frame then
            frame:Show()
            if frame.homeWishlistPanel and frame.homeWishlistPanel:IsShown() then
                frame.homeWishlistPanel:Hide()
            else
                if frame.homeLootExplorerPanel then frame.homeLootExplorerPanel:Hide() end
                if FDJ.RefreshWishlistPanel then FDJ.RefreshWishlistPanel() end
                if frame.homeWishlistPanel then frame.homeWishlistPanel:Show() end
            end
        end
        return
    end

    if msg == "loot" or msg == "explorer" or msg == "lootexplorer" then
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if not frame and FDJ.CreateMainFrame then
            FDJ.CreateMainFrame()
            frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        end
        if frame then
            frame:Show()
            if frame.homeLootExplorerPanel and frame.homeLootExplorerPanel:IsShown() then
                frame.homeLootExplorerPanel:Hide()
            else
                if frame.homeWishlistPanel then frame.homeWishlistPanel:Hide() end
                if frame.homeLootExplorerPanel then frame.homeLootExplorerPanel:Show() end
                if FDJ.RefreshLootExplorerPanel then FDJ.RefreshLootExplorerPanel(true) end
            end
        end
        return
    end

    local function ResolveQuickDungeonAlias(q)
        if not q or q == "" then return nil end
        if q == "rfc" or q == "ragefire" or q == "ragefirechasm" then return "Ragefire Chasm"
        elseif q == "hall" or q == "hot" or q == "thanes" then return "Hall of Thanes"
        elseif q == "dm" or q == "vc" or q == "deadmines" then return "The Deadmines"
        elseif q == "ruins" or q == "rol" or q == "lordaeron" then return "Ruins of Lordaeron"
        elseif q == "wc" or q == "wailing" or q == "wailingcaverns" then return "Wailing Caverns"
        elseif q == "sfk" or q == "shadowfang" or q == "shadowfangkeep" then return "Shadowfang Keep"
        elseif q == "bfd" or q == "blackfathom" or q == "blackfathomdeeps" or q == "blackfathomdepths" then return "Blackfathom Deeps"
        elseif q == "stocks" or q == "stockade" or q == "thestockade" then return "The Stockade"
        elseif q == "gnome" or q == "gnomer" or q == "gnomeregan" then return "Gnomeregan"
        elseif q == "rfk" or q == "razorfen" or q == "razorfenkraul" then return "Razorfen Kraul"
        elseif q == "sm" or q == "smgy" or q == "graveyard" or q == "smgraveyard" then return "Scarlet Monastery: Graveyard"
        elseif q == "smlib" or q == "library" or q == "smlibrary" then return "Scarlet Monastery: Library"
        elseif q == "smarm" or q == "armory" or q == "smarmory" then return "Scarlet Monastery: Armory"
        elseif q == "smcath" or q == "cathedral" or q == "smcathedral" then return "Scarlet Monastery: Cathedral"
        elseif q == "excavation" or q == "wetlands" or q == "excavationsite" then return "Excavation Site: Wetlands"
        elseif q == "dalaran" or q == "cityofdalaran" then return "City of Dalaran"
        elseif q == "rfd" or q == "razorfendowns" or q == "downs" then return "Razorfen Downs"
        elseif q == "ulda" or q == "uldaman" then return "Uldaman"
        elseif q == "zf" or q == "zulfarrak" or q == "zul'farrak" then return "Zul'Farrak"
        elseif q == "mara" or q == "maraudon" then return "Maraudon"
        elseif q == "st" or q == "sunkentemple" or q == "atalhakkar" then return "Sunken Temple"
        elseif q == "brd" or q == "blackrockdepths" then return "Blackrock Depths"
        elseif q == "lbrs" or q == "lowerblackrockspire" then return "Lower Blackrock Spire"
        elseif q == "ubrs" or q == "upperblackrockspire" then return "Upper Blackrock Spire"
        elseif q == "dme" or q == "diremauleast" then return "Dire Maul: East"
        elseif q == "dmw" or q == "diremaulwest" then return "Dire Maul: West"
        elseif q == "dmn" or q == "dmt" or q == "diremaulnorth" or q == "tribute" then return "Dire Maul: North"
        elseif q == "strat" or q == "stratlive" or q == "stratholmeliving" then return "Stratholme: Living"
        elseif q == "stratud" or q == "stratdead" or q == "stratholmeundead" then return "Stratholme: Undead"
        elseif q == "scholo" or q == "scholomance" then return "Scholomance"
        elseif q == "drowned" or q == "drownedcity" then return "The Drowned City"
        elseif q == "kroldok" or q == "krol'dok" then return "Krol'dok Stronghold"
        elseif q == "alcaz" or q == "alcazprison" then return "Alcaz Prison"
        elseif q == "blackmaw" or q == "blackmawhold" then return "Blackmaw Hold"
        elseif q == "shapers" or q == "shapersterrace" then return "Shaper's Terrace"
        elseif q == "bd" or q == "barrow" or q == "barrowdeeps" then return "Barrow Deeps"
        elseif q == "hs" or q == "hyjal" or q == "hyjalsummit" then return "Hyjal Summit"
        elseif q == "ony" or q == "onyxia" or q == "onyxiaslair" then return "Onyxia's Lair"
        end
        return FDJ.NormalizeDungeonName and FDJ.NormalizeDungeonName(q) or nil
    end

    local wpTarget = msg:match("^wp%s*(.*)$") or msg:match("^waypoint%s*(.*)$")
    if wpTarget then
        wpTarget = strtrim(wpTarget)
        local targetDungeon = ResolveQuickDungeonAlias(wpTarget)
        if not targetDungeon then
            targetDungeon = FDJ.selectedDungeon or (ForeverDungeonJournalDB and ForeverDungeonJournalDB.lastDungeon) or FDJ.CurrentDungeon()
        end
        if targetDungeon and FDJ.SetDungeonWaypoint then
            FDJ.SetDungeonWaypoint(targetDungeon)
        end
        return
    end

    local quickDungeon = ResolveQuickDungeonAlias(msg)

    if quickDungeon then
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if not frame and FDJ.CreateMainFrame then
            FDJ.CreateMainFrame()
            frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        end
        if frame then frame:Show() end
        if FDJ.SelectDungeon then FDJ.SelectDungeon(quickDungeon) end
        return
    end

    FDJ.ToggleJournal()
end

-- ============================================================
-- ENTRANCE WAYPOINTS
-- ============================================================

function FDJ.SetDungeonWaypoint(dungeonName)
    if type(dungeonName) ~= "string" or dungeonName == "" then
        print("|cffd8a83cForever Dungeon Journal|r No dungeon specified for waypoint.")
        return false
    end

    local dung = FDJ.DB and FDJ.DB[dungeonName]
    local entrance = dung and dung.entrance
    local displayName = (FDJ.LocalizeDungeonName and FDJ.LocalizeDungeonName(dungeonName)) or dungeonName
    if type(entrance) ~= "table" or not entrance.mapID or not entrance.x or not entrance.y then
        print("|cffd8a83cForever Dungeon Journal|r Entrance coordinates are not available for " .. tostring(displayName) .. ".")
        return false
    end

    local mapID = tonumber(entrance.mapID)
    local x = tonumber(entrance.x)
    local y = tonumber(entrance.y)
    if not mapID or not x or not y then
        print("|cffd8a83cForever Dungeon Journal|r Entrance coordinates are not available for " .. tostring(displayName) .. ".")
        return false
    end

    local title = entrance.label or (displayName .. " Entrance")
    local setAny = false

    if C_Map and C_Map.SetUserWaypoint and UiMapPoint and UiMapPoint.CreateFromCoordinates then
        local okPoint, mapPoint = pcall(UiMapPoint.CreateFromCoordinates, mapID, x, y)
        if okPoint and mapPoint then
            local okSet = pcall(C_Map.SetUserWaypoint, mapPoint)
            if okSet then
                setAny = true
                if C_SuperTrack and C_SuperTrack.SetSuperTrackedUserWaypoint then
                    pcall(C_SuperTrack.SetSuperTrackedUserWaypoint, true)
                end
            end
        end
    end

    if _G.TomTom and type(_G.TomTom.AddWaypoint) == "function" then
        local okTomTom = pcall(_G.TomTom.AddWaypoint, _G.TomTom, mapID, x, y, {
            title = title,
            persistent = false,
            minimap = true,
            world = true,
        })
        if okTomTom then setAny = true end
    end

    if setAny then
        print(string.format("|cffd8a83cForever Dungeon Journal|r Waypoint set for |cffffd100%s|r (%.1f, %.1f).", displayName, x * 100, y * 100))
    else
        print("|cffd8a83cForever Dungeon Journal|r Could not set waypoint for " .. tostring(displayName) .. " on this client.")
    end
    return setAny
end

-- ============================================================
-- LIFECYCLE & EVENT DISPATCHER
-- ============================================================

FDJ.events = FDJ.events or CreateFrame("Frame")
FDJ.events:RegisterEvent("PLAYER_LOGIN")
FDJ.events:RegisterEvent("PLAYER_LEAVING_WORLD")
FDJ.events:RegisterEvent("PLAYER_ENTERING_WORLD")
FDJ.events:RegisterEvent("ZONE_CHANGED_NEW_AREA")
FDJ.events:RegisterEvent("QUEST_LOG_UPDATE")
FDJ.events:RegisterEvent("QUEST_TURNED_IN")
FDJ.events:RegisterEvent("QUEST_ACCEPTED")
FDJ.events:RegisterEvent("QUEST_REMOVED")
FDJ.events:RegisterEvent("QUEST_DATA_LOAD_RESULT")
FDJ.events:RegisterEvent("PLAYER_LEVEL_UP")
FDJ.events:RegisterEvent("GET_ITEM_INFO_RECEIVED")
FDJ.events:RegisterEvent("BOSS_KILL")
FDJ.events:RegisterEvent("BAG_UPDATE_DELAYED")
FDJ.events:RegisterEvent("GROUP_ROSTER_UPDATE")

if not issecretvalue and C_EventUtils and C_EventUtils.IsEventValid and C_EventUtils.IsEventValid("COMBAT_LOG_EVENT_UNFILTERED") then
    FDJ.events:RegisterEvent("COMBAT_LOG_EVENT_UNFILTERED")
end
pcall(FDJ.events.RegisterEvent, FDJ.events, "ENCOUNTER_END")
pcall(FDJ.events.RegisterEvent, FDJ.events, "CHAT_MSG_SYSTEM")
FDJ.events:RegisterEvent("CHAT_MSG_LOOT")

FDJ.events:SetScript("OnEvent", function(_, event, arg1, arg2, arg3, arg4, arg5, ...)
    local questID, success = arg1, arg2

    if event == "PLAYER_LOGIN" then
        if not ForeverDungeonJournalDB then ForeverDungeonJournalDB = {} end
        if not ForeverDungeonJournalCharacterDB then ForeverDungeonJournalCharacterDB = {} end
        if not ForeverDungeonJournalCharacterDB.favouriteItems then ForeverDungeonJournalCharacterDB.favouriteItems = {} end
        if FDJ.MigrateDatabase then FDJ.MigrateDatabase() end

        if UnitFactionGroup then
            local playerFaction = UnitFactionGroup("player")
            if playerFaction == "Horde" or playerFaction == "Alliance" then
                if ForeverDungeonJournalDB.lastPlayerFaction ~= playerFaction then
                    ForeverDungeonJournalDB.lastPlayerFaction = playerFaction
                    ForeverDungeonJournalDB.preferredFaction = playerFaction
                    ForeverDungeonJournalDB.questFaction = playerFaction
                    FDJ.selectedQuestFaction = playerFaction
                else
                    FDJ.selectedQuestFaction = ForeverDungeonJournalDB.preferredFaction or ForeverDungeonJournalDB.questFaction or playerFaction
                end
            end
        end
        if not FDJ.selectedQuestFaction then
            FDJ.selectedQuestFaction = ForeverDungeonJournalDB.questFaction or "Alliance"
        end

        if FDJ.BuildBossLookups then FDJ.BuildBossLookups() end
        if FDJ.BuildItemLookup then FDJ.BuildItemLookup() end
        if FDJ.InitTooltipHooks then FDJ.InitTooltipHooks() end
        if FDJ.ScanEncounterJournal then FDJ.ScanEncounterJournal() end
        if FDJ.CreateItemTooltip then FDJ.CreateItemTooltip() end
        if FDJ.CreateMainFrame then FDJ.CreateMainFrame() end
        if FDJ.CreateMinimap then FDJ.CreateMinimap() end

        if FDJ.RefreshAll then FDJ.RefreshAll() end

        local addonVersion
        if C_AddOns and C_AddOns.GetAddOnMetadata then
            addonVersion = C_AddOns.GetAddOnMetadata("ForeverDungeonJournal", "Version")
        elseif GetAddOnMetadata then
            addonVersion = GetAddOnMetadata("ForeverDungeonJournal", "Version")
        end
        addonVersion = (addonVersion and tostring(addonVersion)) or "1.9.4"
        print("|cffd8a83cForever Dungeon Journal|r |cffffffffv" .. addonVersion .. "|r loaded. Type |cffffffff/fj|r.")
        return
    end

    if event == "PLAYER_LEAVING_WORLD" then
        return
    end

    if event == "QUEST_DATA_LOAD_RESULT" then
        if questID and not IsSecret(questID) and FDJ.questDataRequests and FDJ.questDataRequests[questID] then
            FDJ.questDataRequests[questID] = (not IsSecret(success) and success == false)
                and { state = "failed", retryAt = (GetTime and GetTime() or 0) + 30 }
                or { state = "loaded" }
            FDJ.ScheduleQuestRefresh()
        end
        return
    end

    if event == "GET_ITEM_INFO_RECEIVED" then
        if FDJ.itemTooltipQualityCache and questID and not IsSecret(questID) then
            FDJ.itemTooltipQualityCache[questID] = nil
        end
        if FDJ.itemStatsSummaryCache and questID and not IsSecret(questID) then
            FDJ.itemStatsSummaryCache[questID] = nil
        end
        if FDJ.itemTooltip and FDJ.itemTooltip:IsShown() and questID and not IsSecret(questID) and FDJ.ShowItemTooltip then
            local owner = FDJ.itemTooltip.GetOwner and FDJ.itemTooltip:GetOwner()
            if owner and owner.item and tonumber(owner.item[1]) == tonumber(questID) then
                pcall(FDJ.ShowItemTooltip, owner)
            end
        end
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame and frame:IsShown() then
            if frame.homeRealsPanel and frame.homeRealsPanel:IsShown() then
                if FDJ.ScheduleUndermineRealsRefresh then
                    FDJ.ScheduleUndermineRealsRefresh()
                elseif FDJ.RefreshUndermineRealsPanel then
                    FDJ.RefreshUndermineRealsPanel()
                end
            end
            if frame.homeWishlistPanel and frame.homeWishlistPanel:IsShown() and FDJ.RefreshWishlistPanel then
                FDJ.RefreshWishlistPanel()
            end
            if frame.homeLootExplorerPanel and frame.homeLootExplorerPanel:IsShown() then
                if FDJ.ScheduleLootExplorerRefresh then
                    FDJ.ScheduleLootExplorerRefresh()
                elseif FDJ.RefreshLootExplorerPanel then
                    FDJ.RefreshLootExplorerPanel(true)
                end
            end
            if frame.prepPanel and frame.prepPanel:IsShown() and FDJ.RefreshDungeonPrep then
                FDJ.RefreshDungeonPrep()
            end
            if FDJ.selectedMode == "bosses" then
                if FDJ.RefreshLoot then FDJ.RefreshLoot() end
            elseif FDJ.selectedMode == "quests" then
                if FDJ.RefreshQuestDetail then FDJ.RefreshQuestDetail() end
                if FDJ.ApplyLocaleFontTree then FDJ.ApplyLocaleFontTree(frame) end
            end
        end
        return
    end

    if event == "BAG_UPDATE_DELAYED" or event == "GROUP_ROSTER_UPDATE" then
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame and frame:IsShown() and frame.prepPanel and frame.prepPanel:IsShown() and FDJ.RefreshDungeonPrep then
            FDJ.RefreshDungeonPrep()
        end
        return
    end

    if event == "QUEST_LOG_UPDATE"
        or event == "QUEST_TURNED_IN"
        or event == "QUEST_ACCEPTED"
        or event == "QUEST_REMOVED"
        or event == "PLAYER_LEVEL_UP"
    then
        FDJ.ScheduleQuestRefresh()
        return
    end

    if event == "PLAYER_ENTERING_WORLD" then
        local inInstance, instanceType
        if IsInInstance then inInstance, instanceType = IsInInstance() end
        local currentMapID = C_Map and C_Map.GetBestMapForUnit and C_Map.GetBestMapForUnit("player")
        if not inInstance or instanceType == "none" then
            if FDJ.ResetDefeatedBosses then FDJ.ResetDefeatedBosses() end
            FDJ.lastInstanceMapID = nil
            if ForeverDungeonJournalDB then
                ForeverDungeonJournalDB.activeInstanceMapID = nil
            end
        else
            local savedMapID = ForeverDungeonJournalDB and ForeverDungeonJournalDB.activeInstanceMapID
            if savedMapID and currentMapID and savedMapID ~= currentMapID then
                if FDJ.ResetDefeatedBosses then FDJ.ResetDefeatedBosses() end
            end
            FDJ.lastInstanceMapID = currentMapID
            if ForeverDungeonJournalDB then
                ForeverDungeonJournalDB.activeInstanceMapID = currentMapID
            end
        end

        local current = FDJ.CurrentDungeon()
        if current and FDJ.DB and FDJ.DB[current] then
            FDJ.selectedDungeon = current
            if ForeverDungeonJournalDB then ForeverDungeonJournalDB.lastDungeon = current end
            if FDJ.selectedBoss and #FDJ.DB[current].bosses and FDJ.selectedBoss > #FDJ.DB[current].bosses then
                FDJ.selectedBoss = 1
                if ForeverDungeonJournalDB then ForeverDungeonJournalDB.lastBoss = 1 end
            end
        end

        if C_Timer and type(C_Timer.After) == "function" then
            C_Timer.After(2.25, function()
                local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
                if frame and frame:IsShown() and FDJ.RefreshAll then
                    FDJ.RefreshAll()
                end
            end)
        end
        return
    end

    if event == "CHAT_MSG_SYSTEM" then
        local msg = arg1
        if type(msg) == "string" and not IsSecret(msg) then
            local msgLower = msg:lower()
            if msgLower:find("has been reset") or msgLower:find("instance reset") or (INSTANCE_RESET_SUCCESS and msgLower:find(INSTANCE_RESET_SUCCESS:lower())) then
                if FDJ.ResetDefeatedBosses then FDJ.ResetDefeatedBosses() end
                local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
                if frame and frame:IsShown() then
                    if FDJ.selectedMode == "bosses" and FDJ.RefreshBossList then
                        FDJ.RefreshBossList()
                    elseif (FDJ.selectedMode == "map" or FDJ.selectedMode == "dungeon_map") and frame.dungeonMapPanel and frame.dungeonMapPanel:IsShown() and FDJ.DUNGEON_MAPS and FDJ.DUNGEON_MAPS[FDJ.selectedDungeon] then
                        FDJ.RenderCustomDungeonMap(FDJ.DUNGEON_MAPS[FDJ.selectedDungeon], frame.dungeonMapFloor)
                    end
                end
            end
        end
        return
    end

    if event == "BOSS_KILL" or event == "ENCOUNTER_END" then
        local encounterID, encounterName = arg1, arg2
        if event == "ENCOUNTER_END" and (IsSecret(arg5) or arg5 ~= 1) then
            return
        end
        local matched = false
        if type(encounterName) == "string" and not IsSecret(encounterName) and FDJ.bossByName and FDJ.bossByName[encounterName:lower()] then
            local info = FDJ.bossByName[encounterName:lower()]
            if FDJ.SetBossDefeated then FDJ.SetBossDefeated(info.dungeon, info.bossIndex, true) end
            matched = true
        end
        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if matched and frame and frame:IsShown() then
            if FDJ.selectedMode == "bosses" then
                if FDJ.RefreshBossList then FDJ.RefreshBossList() end
            elseif FDJ.selectedMode == "map" or FDJ.selectedMode == "dungeon_map" then
                if frame.dungeonMapPanel and frame.dungeonMapPanel:IsShown() and FDJ.DUNGEON_MAPS and FDJ.DUNGEON_MAPS[FDJ.selectedDungeon] then
                    FDJ.RenderCustomDungeonMap(FDJ.DUNGEON_MAPS[FDJ.selectedDungeon], frame.dungeonMapFloor)
                end
            end
        end
        return
    end

    if event == "COMBAT_LOG_EVENT_UNFILTERED" then
        if CombatLogGetCurrentEventInfo then
            local _, subevent, _, _, _, _, _, destGUID, destName = CombatLogGetCurrentEventInfo()
            if not IsSecret(subevent) and subevent == "UNIT_DIED" and destGUID and not IsSecret(destGUID) then
                local guidType, _, _, _, _, guidNpc = strsplit("-", destGUID)
                local npcID = (guidType == "Creature" or guidType == "Vehicle") and tonumber(guidNpc) or nil
                local matched = false
                if npcID and FDJ.bossByNpcID and FDJ.bossByNpcID[npcID] then
                    local info = FDJ.bossByNpcID[npcID]
                    if FDJ.SetBossDefeated then FDJ.SetBossDefeated(info.dungeon, info.bossIndex, true) end
                    matched = true
                elseif type(destName) == "string" and not IsSecret(destName) and FDJ.bossByName and FDJ.bossByName[destName:lower()] then
                    local info = FDJ.bossByName[destName:lower()]
                    if FDJ.SetBossDefeated then FDJ.SetBossDefeated(info.dungeon, info.bossIndex, true) end
                    matched = true
                end
                local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
                if matched and frame and frame:IsShown() then
                    if FDJ.selectedMode == "bosses" then
                        if FDJ.RefreshBossList then FDJ.RefreshBossList() end
                    elseif FDJ.selectedMode == "map" or FDJ.selectedMode == "dungeon_map" then
                        if frame.dungeonMapPanel and frame.dungeonMapPanel:IsShown() and FDJ.DUNGEON_MAPS and FDJ.DUNGEON_MAPS[FDJ.selectedDungeon] then
                            FDJ.RenderCustomDungeonMap(FDJ.DUNGEON_MAPS[FDJ.selectedDungeon], frame.dungeonMapFloor)
                        end
                    end
                end
            end
        end
        return
    end

    if event == "CHAT_MSG_LOOT" then
        local message = arg1
        if message and type(message) == "string" and not IsSecret(message) then
            local itemIDStr = message:match("item:(%d+)")
            local itemID = tonumber(itemIDStr)
            if itemID and FDJ.IsWishlisted and FDJ.IsWishlisted(itemID) then
                local itemLink = message:match("(|c%x+|Hitem:%d+.-|h%[.-%]|h|r)")
                local linkToDisplay = itemLink or ("item:" .. itemID)
                local alertMsg = "|cffd8a83c[Forever DJ]|r |cff00ff00★ " .. (L("WISHLIST_DROP") or "Wishlist item acquired:") .. " |r" .. linkToDisplay .. " !"
                if DEFAULT_CHAT_FRAME and DEFAULT_CHAT_FRAME.AddMessage then
                    DEFAULT_CHAT_FRAME:AddMessage(alertMsg)
                else
                    print(alertMsg)
                end
                if SOUNDKIT and SOUNDKIT.RAID_WARNING and PlaySound then
                    PlaySound(SOUNDKIT.RAID_WARNING, "Master")
                elseif PlaySound then
                    pcall(PlaySound, 8959)
                end
            end
        end
        return
    end

    local current = FDJ.CurrentDungeon()
    if current and FDJ.DB and FDJ.DB[current] then
        FDJ.selectedDungeon = current
        if ForeverDungeonJournalDB then ForeverDungeonJournalDB.lastDungeon = current end

        if FDJ.selectedBoss and #FDJ.DB[current].bosses and FDJ.selectedBoss > #FDJ.DB[current].bosses then
            FDJ.selectedBoss = 1
            if ForeverDungeonJournalDB then ForeverDungeonJournalDB.lastBoss = 1 end
        end

        local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
        if frame and frame:IsShown() and FDJ.RefreshAll then
            FDJ.RefreshAll()
        end
    end
end)

