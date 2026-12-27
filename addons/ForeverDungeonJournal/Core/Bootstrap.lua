local ADDON_NAME, FDJ = ...

-- Shared namespace for the addon. Each file receives the same addon table.
if type(FDJ) ~= "table" then
    FDJ = _G.ForeverDungeonJournal_NS or {}
end
_G.ForeverDungeonJournal_NS = FDJ

FDJ.ADDON_NAME = ADDON_NAME
FDJ.Constants = FDJ.Constants or {}
FDJ.Constants.ALBA_FAIRMOON_LOCATION = "Alba Fairmoon, Sentinel Hill inn, Westfall"
FDJ.WISHLIST_STAR_TEXTURE = "|TInterface\\AddOns\\ForeverDungeonJournal\\Media\\Star_Gold.tga:13:13:0:-1|t "
FDJ.DUNGEON_MAPS = FDJ.DUNGEON_MAPS or {}
FDJ.questDataRequests = FDJ.questDataRequests or {}

ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}

-- ============================================================
-- DEFENSIVE SAVEDVARIABLES DEFAULTS & SCHEMA MIGRATION
-- ============================================================
local function MergeDefaults(src, dest)
    if type(src) ~= "table" then return {} end
    if type(dest) ~= "table" then dest = {} end
    for k, v in pairs(src) do
        if type(v) == "table" then
            dest[k] = MergeDefaults(v, dest[k])
        elseif dest[k] == nil then
            dest[k] = v
        end
    end
    return dest
end
FDJ.MergeDefaults = MergeDefaults

function FDJ.MigrateDatabase()
    if type(ForeverDungeonJournalDB) ~= "table" then
        ForeverDungeonJournalDB = {}
    end

    local defaults = {
        lastDungeon = "Ragefire Chasm",
        lastBoss = 1,
        lastQuest = 1,
        lastMode = "bosses",
        questFaction = "Alliance",
        showItemTooltips = true,
        showComparisonTooltips = true,
        language = "auto",
        minimapAngle = 225,
        minimapHidden = false,
        minimap = { hide = false, minimapPos = 225 },
        wishlists = {},
        scale = 1.0,
        defeatedBosses = {},
        activeInstanceMapID = nil,
        seenNotices = { ["lv30-data-v1"] = true },
        displayIDs = {},
        portraitTexturesByNpcID = {},
        hiddenDungeons = {},
        itemSourceStrip = true,
        autoHideOutleveled = false,
        autoHideQuestsDone = false,
        learnedItemIDs = {},
    }

    MergeDefaults(defaults, ForeverDungeonJournalDB)

    -- Prune deprecated learning tables from past beta versions
    ForeverDungeonJournalDB.learnedNpcIDs = nil
    ForeverDungeonJournalDB.portraitFileIDs = nil

    if ForeverDungeonJournalDB.portraitCacheVersion ~= 2 then
        ForeverDungeonJournalDB.displayIDs = {}
        ForeverDungeonJournalDB.portraitCacheVersion = 2
    end

    FDJ.displayIDCache = ForeverDungeonJournalDB.displayIDs
    FDJ.portraitTexturesByNpcID = ForeverDungeonJournalDB.portraitTexturesByNpcID
end

FDJ.MigrateDatabase()

-- Native WoW keybinding entry (Options > Keybindings > AddOns).

local bindingLocale = GetLocale and GetLocale() or "enUS"

local bindingHeaders = {
    deDE = "Forever Dungeonjournal",
    frFR = "Forever Journal des donjons",
    esES = "Forever Diario de mazmorras",
    esMX = "Forever Diario de mazmorras",
    itIT = "Forever Diario delle spedizioni",
    ptBR = "Forever Diário de masmorras",
    ruRU = "Forever Журнал подземелий",
    koKR = "Forever 던전 도감",
    zhCN = "Forever 地下城手册",
    zhTW = "Forever 地城手冊",
}
BINDING_HEADER_FOREVERDUNGEONJOURNAL = bindingHeaders[bindingLocale] or "Forever Dungeon Journal"

local bindingNames = {
    deDE = "Dungeonjournal öffnen/schließen",
    frFR = "Ouvrir/Fermer le journal des donjons",
    esES = "Abrir/Cerrar el diario de mazmorras",
    esMX = "Abrir/Cerrar el diario de mazmorras",
    itIT = "Apri/Chiudi il diario delle spedizioni",
    ptBR = "Abrir/Fechar o diário de masmorras",
    ruRU = "Открыть/Закрыть журнал подземелий",
    koKR = "던전 도감 열기/닫기",
    zhCN = "打开/关闭地下城手册",
    zhTW = "開啟/關閉地城手冊",
}
BINDING_NAME_FOREVERDUNGEONJOURNAL_TOGGLE = bindingNames[bindingLocale] or "Open/Close Dungeon Journal"

local openItemBindingNames = {
    deDE = "Dungeonjournal für Gegenstand unter Maus öffnen",
    frFR = "Ouvrir le journal pour l'objet sous la souris",
    esES = "Abrir el diario para el objeto bajo el ratón",
    esMX = "Abrir el diario para el objeto bajo el ratón",
    itIT = "Apri il diario per l'oggetto sotto il cursore",
    ptBR = "Abrir o diário para o item sob o cursor",
    ruRU = "Открыть журнал для предмета под курсором",
    koKR = "마우스 오버 아이템을 던전 도감에서 열기",
    zhCN = "在地下城手册中打开鼠标悬停的物品",
    zhTW = "在地下城手冊中打開滑鼠懸停的物品",
}
BINDING_NAME_FOREVERDUNGEONJOURNAL_OPENITEM = openItemBindingNames[bindingLocale] or "Open hovered item in Dungeon Journal"

-- Security diagnostics: catch and report any Blizzard UI protected action blocks
FDJ.securityAlerts = FDJ.securityAlerts or {}
local securityWatcher = CreateFrame("Frame")
securityWatcher:RegisterEvent("ADDON_ACTION_FORBIDDEN")
securityWatcher:RegisterEvent("ADDON_ACTION_BLOCKED")
securityWatcher:RegisterEvent("PLAYER_ENTERING_WORLD")
securityWatcher:SetScript("OnEvent", function(self, event, addon, action)
    if event == "ADDON_ACTION_FORBIDDEN" or event == "ADDON_ACTION_BLOCKED" then
        if addon == ADDON_NAME or addon == "ForeverDungeonJournal" or addon == "Forever_Dungeon_Journal" then
            local alert = {
                event = tostring(event),
                addon = tostring(addon),
                action = tostring(action or "Unknown"),
            }
            table.insert(FDJ.securityAlerts, alert)
            ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}
            ForeverDungeonJournalDB.lastSecurityAlert = alert
            local msg = string.format("|cffff2020[FDJ Security Alert]|r Event: |cffffff00%s|r | Blocked Action: |cff00ffff%s|r", alert.event, alert.action)
            if DEFAULT_CHAT_FRAME and DEFAULT_CHAT_FRAME.AddMessage then
                DEFAULT_CHAT_FRAME:AddMessage(msg)
            else
                print(msg)
            end
        end
    elseif event == "PLAYER_ENTERING_WORLD" then
        if #FDJ.securityAlerts > 0 and DEFAULT_CHAT_FRAME and DEFAULT_CHAT_FRAME.AddMessage then
            for _, alert in ipairs(FDJ.securityAlerts) do
                DEFAULT_CHAT_FRAME:AddMessage(string.format("|cffff2020[FDJ Security Alert on Load]|r %s: |cffffff00%s|r", alert.event, alert.action))
            end
        end
    end
end)

-- ============================================================
-- LIVE DEFEAT TRACKER (In-Memory Session State)
-- ============================================================
FDJ.defeatedBosses = {}
FDJ.bossByNpcID = {}
FDJ.bossByName = {}

function FDJ.BuildBossLookups()
    local allInstances = (FDJ.GetAllInstanceOrder and FDJ.GetAllInstanceOrder()) or FDJ.ORDER or {}
    if not FDJ.DB or #allInstances == 0 then return end
    for _, dungeonName in ipairs(allInstances) do
        local dung = FDJ.DB[dungeonName]
        if dung and dung.bosses then
            for bIdx, boss in ipairs(dung.bosses) do
                if boss.npcID then
                    FDJ.bossByNpcID[boss.npcID] = {
                        dungeon = dungeonName,
                        bossIndex = bIdx,
                        name = boss.name,
                    }
                end
                if boss.name then
                    FDJ.bossByName[boss.name:lower()] = {
                        dungeon = dungeonName,
                        bossIndex = bIdx,
                        name = boss.name,
                    }
                end
                if boss.aliases then
                    for _, alias in ipairs(boss.aliases) do
                        FDJ.bossByName[alias:lower()] = {
                            dungeon = dungeonName,
                            bossIndex = bIdx,
                            name = boss.name,
                        }
                    end
                end
                if boss.killWith then
                    for _, companion in ipairs(boss.killWith) do
                        local compName, compNpcID
                        if type(companion) == "table" then
                            compName = companion[1] or companion.name
                            compNpcID = companion[2] or companion.npcID
                        elseif type(companion) == "number" then
                            compNpcID = companion
                        elseif type(companion) == "string" then
                            compName = companion
                        end
                        if compNpcID and not FDJ.bossByNpcID[compNpcID] then
                            FDJ.bossByNpcID[compNpcID] = {
                                dungeon = dungeonName,
                                bossIndex = bIdx,
                                name = boss.name,
                            }
                        end
                        if compName and compName ~= "" and not FDJ.bossByName[compName:lower()] then
                            FDJ.bossByName[compName:lower()] = {
                                dungeon = dungeonName,
                                bossIndex = bIdx,
                                name = boss.name,
                            }
                        end
                    end
                end
            end
        end
    end
end

function FDJ.IsBossDefeated(dungeonName, bossIndex)
    if not dungeonName or not bossIndex then return false end
    local byDung = (ForeverDungeonJournalDB and ForeverDungeonJournalDB.defeatedBosses and ForeverDungeonJournalDB.defeatedBosses[dungeonName])
        or (FDJ.defeatedBosses and FDJ.defeatedBosses[dungeonName])
    return (byDung and byDung[bossIndex]) == true
end

function FDJ.SetBossDefeated(dungeonName, bossIndex, isDefeated)
    if not dungeonName or not bossIndex then return end
    if ForeverDungeonJournalDB then
        ForeverDungeonJournalDB.defeatedBosses = ForeverDungeonJournalDB.defeatedBosses or {}
        ForeverDungeonJournalDB.defeatedBosses[dungeonName] = ForeverDungeonJournalDB.defeatedBosses[dungeonName] or {}
        ForeverDungeonJournalDB.defeatedBosses[dungeonName][bossIndex] = isDefeated and true or nil
    end
    FDJ.defeatedBosses = FDJ.defeatedBosses or {}
    FDJ.defeatedBosses[dungeonName] = FDJ.defeatedBosses[dungeonName] or {}
    FDJ.defeatedBosses[dungeonName][bossIndex] = isDefeated and true or nil
end

function FDJ.ResetDefeatedBosses(dungeonName)
    if dungeonName then
        if ForeverDungeonJournalDB and ForeverDungeonJournalDB.defeatedBosses then
            ForeverDungeonJournalDB.defeatedBosses[dungeonName] = nil
        end
        if FDJ.defeatedBosses then
            FDJ.defeatedBosses[dungeonName] = nil
        end
    else
        if ForeverDungeonJournalDB then
            ForeverDungeonJournalDB.defeatedBosses = {}
        end
        FDJ.defeatedBosses = {}
    end
end

-- ============================================================
-- LOOT WISHLIST & CHASE ITEM TRACKER (Per-Character DB)
-- ============================================================
function FDJ.GetMakeshiftRealmName()
    if C_GameRules and C_GameRules.IsGameRuleActive then
        if C_GameRules.IsGameRuleActive(Enum.GameRule.HardcoreRuleset) then
            return "Hardcore"
        elseif C_GameRules.IsGameRuleActive(Enum.GameRule.PvPRuleset) then
            return "PvP"
        elseif C_GameRules.IsGameRuleActive(Enum.GameRule.RPRuleset) then
            return "RP"
        end
    end
    local realm = GetRealmName and GetRealmName()
    return (realm and realm ~= "") and realm or "PvE"
end

function FDJ.GetCharKey()
    local name = UnitName and UnitName("player")
    if name and name ~= "" then
        name = Ambiguate and Ambiguate(name, "none") or name
    else
        name = "Default"
    end
    return name .. " - " .. FDJ.GetMakeshiftRealmName()
end

function FDJ.IsWishlisted(itemID)
    if not itemID then return false end
    itemID = tonumber(itemID)
    local charKey = FDJ.GetCharKey()
    ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}
    ForeverDungeonJournalDB.wishlists = ForeverDungeonJournalDB.wishlists or {}
    local charWishlist = ForeverDungeonJournalDB.wishlists[charKey]
    return (charWishlist and charWishlist[itemID]) == true
end

function FDJ.ToggleWishlist(itemID)
    if not itemID then return false end
    itemID = tonumber(itemID)
    local charKey = FDJ.GetCharKey()
    ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}
    ForeverDungeonJournalDB.wishlists = ForeverDungeonJournalDB.wishlists or {}
    ForeverDungeonJournalDB.wishlists[charKey] = ForeverDungeonJournalDB.wishlists[charKey] or {}
    local charWishlist = ForeverDungeonJournalDB.wishlists[charKey]
    if charWishlist[itemID] then
        charWishlist[itemID] = nil
        return false
    else
        charWishlist[itemID] = true
        return true
    end
end

function FDJ.GetWishlistItems()
    local charKey = FDJ.GetCharKey()
    ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}
    ForeverDungeonJournalDB.wishlists = ForeverDungeonJournalDB.wishlists or {}
    local charWishlist = ForeverDungeonJournalDB.wishlists[charKey] or {}
    local results = {}
    local allInstances = (FDJ.GetAllInstanceOrder and FDJ.GetAllInstanceOrder()) or FDJ.ORDER or {}
    if not FDJ.DB or #allInstances == 0 then return results end

    for _, dungeonName in ipairs(allInstances) do
        local dung = FDJ.DB[dungeonName]
        if dung and dung.bosses then
            for bIdx, boss in ipairs(dung.bosses) do
                if boss.loot then
                    for _, item in ipairs(boss.loot) do
                        local itemID = tonumber(item[1])
                        if itemID and charWishlist[itemID] then
                            local rawSlot = item[3]
                            local rawQuality = item[4]
                            if type(rawSlot) == "number" and type(rawQuality) == "string" then
                                rawSlot, rawQuality = rawQuality, rawSlot
                            end
                            results[#results + 1] = {
                                itemID = itemID,
                                name = item[2],
                                slot = rawSlot,
                                quality = rawQuality,
                                dungeon = dungeonName,
                                boss = boss.name,
                                bossIndex = bIdx,
                            }
                        end
                    end
                end
            end
        end
    end

    for _, rw in ipairs(FDJ.UNDERMINE_REAL_REWARDS or {}) do
        local itemID = tonumber(rw[1])
        if itemID and charWishlist[itemID] then
            results[#results + 1] = {
                itemID = itemID,
                name = rw[3],
                slot = rw[5],
                quality = rw[6] or 3,
                dungeon = "Tarnished Undermine Real",
                boss = "Pix Xizzix (" .. tostring(rw[2] or 0) .. " Reals)",
                isRealVendor = true,
            }
        end
    end
    return results
end

-- ============================================================
-- GLOBAL ITEM LOOKUP & TOOLTIP PROVIDER
-- ============================================================
FDJ.ItemLookup = {}

function FDJ.BuildItemLookup()
    local allInstances = (FDJ.GetAllInstanceOrder and FDJ.GetAllInstanceOrder()) or FDJ.ORDER or {}
    if not FDJ.DB or #allInstances == 0 then return end
    FDJ.ItemLookup = {}
    for _, dungeonName in ipairs(allInstances) do
        local dung = FDJ.DB[dungeonName]
        if dung then
            if dung.bosses then
                for bIdx, boss in ipairs(dung.bosses) do
                    if boss.loot then
                        for _, item in ipairs(boss.loot) do
                            local itemID = tonumber(item[1])
                            if itemID and itemID > 0 then
                                local rawSlot = item[3]
                                local rawQuality = item[4]
                                if type(rawSlot) == "number" and type(rawQuality) == "string" then
                                    rawSlot, rawQuality = rawQuality, rawSlot
                                end
                                FDJ.ItemLookup[itemID] = {
                                    itemID = itemID,
                                    name = item[2],
                                    slot = rawSlot,
                                    quality = rawQuality,
                                    dungeon = dungeonName,
                                    boss = boss.name,
                                    bossIndex = bIdx,
                                    trash = boss.trash or false,
                                }
                            end
                        end
                    end
                end
            end
            if dung.quests then
                for _, q in ipairs(dung.quests) do
                    if q.rewardItems then
                        for _, r in ipairs(q.rewardItems) do
                            local itemID = tonumber(r[1])
                            if itemID and itemID > 0 and not FDJ.ItemLookup[itemID] then
                                FDJ.ItemLookup[itemID] = {
                                    itemID = itemID,
                                    name = r[2],
                                    slot = "Quest Reward",
                                    quality = r[3] or 3,
                                    dungeon = dungeonName,
                                    boss = "Quest: " .. (q.name or "Dungeon Quest"),
                                    isQuest = true,
                                }
                            end
                        end
                    end
                end
            end
        end
    end

    for _, rw in ipairs(FDJ.UNDERMINE_REAL_REWARDS or {}) do
        local itemID = tonumber(rw[1])
        if itemID and itemID > 0 and not FDJ.ItemLookup[itemID] then
            FDJ.ItemLookup[itemID] = {
                itemID = itemID,
                name = rw[3],
                slot = rw[5],
                quality = rw[6] or 3,
                dungeon = "Tarnished Undermine Real",
                boss = "Pix Xizzix (" .. tostring(rw[2] or 0) .. " Reals)",
                isRealVendor = true,
            }
        end
    end
end

local tooltipHooked = false
function FDJ.InitTooltipHooks()
    if tooltipHooked then return end
    tooltipHooked = true

    local function IsSecretValue(v)
        if FDJ.IsSecret then return FDJ.IsSecret(v) end
        if type(issecretvalue) == "function" and issecretvalue(v) then return true end
        if type(canaccessvalue) == "function" and not canaccessvalue(v) then return true end
        return false
    end

    local function AddFDJTooltipInfo(tooltip, data)
        if not tooltip or (tooltip.IsForbidden and tooltip:IsForbidden()) then return end
        local db = ForeverDungeonJournalDB
        if db and db.showItemTooltips == false then return end

        local itemID = data and data.id
        if IsSecretValue(itemID) then itemID = nil end
        if type(itemID) ~= "number" then itemID = tonumber(itemID) end
        if not itemID and tooltip.GetItem then
            local ok, _, link = pcall(tooltip.GetItem, tooltip)
            if ok and type(link) == "string" and not IsSecretValue(link) then
                itemID = tonumber(link:match("item:(%d+)"))
            end
        end
        if not itemID or itemID <= 0 then return end

        local info = FDJ.ItemLookup and FDJ.ItemLookup[itemID]
        local isWish = FDJ.IsWishlisted and FDJ.IsWishlisted(itemID)
        local itemSourceActive = FDJ.ItemSourceReady and (not db or db.itemSourceStrip ~= false)

        if info and not itemSourceActive then
            local sourceText
            if info.isQuest then
                sourceText = string.format("|cffd8a83cForever DJ:|r |cffffd100%s|r (|cffffffff%s|r)", info.dungeon, info.boss)
            elseif info.trash then
                sourceText = string.format("|cffd8a83cForever DJ:|r |cffffd100%s|r (|cffaaaaaaTrash Drop|r)", info.dungeon)
            else
                sourceText = string.format("|cffd8a83cForever DJ:|r |cffffd100%s|r - |cffffffff%s|r", info.dungeon, info.boss)
            end
            tooltip:AddLine(sourceText)
        end

        if isWish then
            tooltip:AddLine("|cffffd100★ On Forever Wishlist|r", 1, 0.82, 0.25)
        end
    end

    if TooltipDataProcessor and TooltipDataProcessor.AddTooltipPostCall then
        TooltipDataProcessor.AddTooltipPostCall(Enum.TooltipDataType.Item, AddFDJTooltipInfo)
    else
        if GameTooltip then
            GameTooltip:HookScript("OnTooltipSetItem", function(self) AddFDJTooltipInfo(self) end)
        end
        if ItemRefTooltip then
            ItemRefTooltip:HookScript("OnTooltipSetItem", function(self) AddFDJTooltipInfo(self) end)
        end
    end
end



-- ============================================================
-- One-time notice. Shown once after the first login/reload with this
-- version installed; pressing OK stores a flag in SavedVariables so it never
-- appears again. Bump NOTICE_ID to show a new message in a later update.
-- ============================================================
local NOTICE_ID = "lv30-data-v1"

local function ShowUpdateNotice(force)
    local db = ForeverDungeonJournalDB
    if type(db) ~= "table" then return end
    db.seenNotices = db.seenNotices or {}
    if db.seenNotices[NOTICE_ID] and not force then return end
    if _G.ForeverDungeonJournalNotice then
        _G.ForeverDungeonJournalNotice:Show()
        return
    end

    local L = FDJ.L or function(key) return key end

    local f = CreateFrame("Frame", "ForeverDungeonJournalNotice", UIParent, BackdropTemplateMixin and "BackdropTemplate" or nil)
    f:SetSize(380, 170)
    f:SetPoint("CENTER", UIParent, "CENTER", 0, 120)
    f:SetFrameStrata("DIALOG")
    f:SetToplevel(true)
    f:EnableMouse(true)
    f:SetMovable(true)
    f:RegisterForDrag("LeftButton")
    f:SetScript("OnDragStart", f.StartMoving)
    f:SetScript("OnDragStop", f.StopMovingOrSizing)
    if f.SetBackdrop then
        f:SetBackdrop({
            bgFile = "Interface\\DialogFrame\\UI-DialogBox-Background",
            edgeFile = "Interface\\DialogFrame\\UI-DialogBox-Border",
            tile = true, tileSize = 32, edgeSize = 32,
            insets = { left = 11, right = 12, top = 12, bottom = 11 },
        })
    end

    -- Title row: "Dungeon Journal" with the journal's icon.
    local icon = f:CreateTexture(nil, "ARTWORK")
    icon:SetTexture("Interface\\Icons\\INV_Misc_Book_09")
    icon:SetSize(30, 30)
    icon:SetTexCoord(0.08, 0.92, 0.08, 0.92)

    local title = f:CreateFontString(nil, "ARTWORK", "GameFontNormalLarge")
    title:SetText(L("DUNGEON_JOURNAL"))

    -- Centre icon + title together.
    local titleWidth = (title:GetStringWidth() or 150) + 30 + 8
    icon:SetPoint("TOPLEFT", f, "TOP", -titleWidth / 2, -22)
    title:SetPoint("LEFT", icon, "RIGHT", 8, 0)

    local body = f:CreateFontString(nil, "ARTWORK", "GameFontHighlight")
    body:SetPoint("TOPLEFT", f, "TOPLEFT", 26, -64)
    body:SetPoint("TOPRIGHT", f, "TOPRIGHT", -26, -64)
    body:SetJustifyH("CENTER")
    body:SetJustifyV("TOP")
    if body.SetWordWrap then body:SetWordWrap(true) end
    body:SetText(L("NOTICE_LV30_DATA"))

    local ok = CreateFrame("Button", nil, f, "UIPanelButtonTemplate")
    ok:SetSize(110, 24)
    ok:SetPoint("BOTTOM", f, "BOTTOM", 0, 20)
    ok:SetText(OKAY or "OK")
    ok:SetScript("OnClick", function()
        db.seenNotices[NOTICE_ID] = true
        f:Hide()
    end)

    -- Grow the box if a translation needs more lines.
    local needed = 64 + (body:GetStringHeight() or 40) + 60
    if needed > f:GetHeight() then f:SetHeight(needed) end

    if PlaySound and SOUNDKIT and SOUNDKIT.IG_MAINMENU_OPEN then
        pcall(PlaySound, SOUNDKIT.IG_MAINMENU_OPEN)
    end
    f:Show()
end

FDJ.ShowUpdateNotice = ShowUpdateNotice

local noticeEvents = CreateFrame("Frame")
noticeEvents:RegisterEvent("PLAYER_ENTERING_WORLD")
noticeEvents:SetScript("OnEvent", function(self)
    self:UnregisterEvent("PLAYER_ENTERING_WORLD")
    -- Small delay so it appears after the loading screen and other addons.
    if C_Timer and C_Timer.After then
        C_Timer.After(3, ShowUpdateNotice)
    else
        ShowUpdateNotice()
    end
end)
