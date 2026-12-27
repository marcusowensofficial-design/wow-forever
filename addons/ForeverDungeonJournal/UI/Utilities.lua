-- Forever runs the modern (12.x) API, where these legacy globals no longer exist.
-- Fall back to their C_ namespace equivalents so the code paths below still work.
local GetItemInfo = GetItemInfo or (C_Item and C_Item.GetItemInfo)
local GetItemQualityColor = GetItemQualityColor or (C_Item and C_Item.GetItemQualityColor)
local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS

local function L(key, ...)
    if FDJ and FDJ.L then return FDJ.L(key, ...) end
    return key
end

-- ============================================================
-- BACKDROP & PARCHMENT HELPERS
-- ============================================================

function FDJ.SetBackdrop(f, bg, border, edge, inset)
    if not f or not f.SetBackdrop then return end
    f:SetBackdrop({
        bgFile = bg,
        edgeFile = border,
        tile = true,
        tileSize = 16,
        edgeSize = edge or 12,
        insets = {
            left = inset or 3,
            right = inset or 3,
            top = inset or 3,
            bottom = inset or 3,
        },
    })
end

function FDJ.AddClassicParchment(frameObj, alpha, r, g, b)
    if not frameObj then return end
    local tex = frameObj:CreateTexture(nil, "BACKGROUND", nil, -2)
    tex:SetPoint("TOPLEFT", 3, -3)
    tex:SetPoint("BOTTOMRIGHT", -3, 3)
    tex:SetTexture("Interface\\QuestFrame\\QuestBG")
    tex:SetTexCoord(0, 1, 0, 1)
    tex:SetVertexColor(r or 1, g or 0.96, b or 0.84)
    tex:SetAlpha(alpha or 0.16)
    return tex
end

function FDJ.IsDescendantOf(child, ancestor)
    if not child or not ancestor then return false end
    if child == ancestor then return true end
    local current = child.GetParent and child:GetParent()
    while current do
        if current == ancestor then return true end
        current = current.GetParent and current:GetParent()
    end
    return false
end

-- ============================================================
-- ITEM QUERIES & QUALITY RESOLUTION
-- ============================================================

function FDJ.ItemInfo(id)
    if not id then return end
    if C_Item and C_Item.GetItemInfo then
        local name, link, quality, iLevel, reqLevel, class, subclass, maxStack, equipSlot, texture, vendorPrice, classID, subclassID, bindType, expacID, setID, isCrafting = C_Item.GetItemInfo(id)
        if name then
            return name, link, quality, iLevel, reqLevel, class, subclass, maxStack, equipSlot, texture, vendorPrice, classID, subclassID, bindType, expacID, setID, isCrafting
        end
    end
    if GetItemInfo then
        return GetItemInfo(id)
    end
end

function FDJ.SafeSendChatMessage(msg, channel)
    if type(msg) ~= "string" or msg == "" then return false end
    local locked = (C_ChatInfo and C_ChatInfo.InChatMessagingLockdown and C_ChatInfo.InChatMessagingLockdown())
        or (InCombatLockdown and InCombatLockdown())
    if channel and not locked then
        local sender = (C_ChatInfo and C_ChatInfo.SendChatMessage) or _G.SendChatMessage
        if type(sender) == "function" then
            local ok = pcall(sender, msg, channel)
            if ok then return true end
        end
    end
    local fallback = "|cffffd100[Forever DJ]|r " .. msg
    if DEFAULT_CHAT_FRAME and DEFAULT_CHAT_FRAME.AddMessage then
        DEFAULT_CHAT_FRAME:AddMessage(fallback)
    else
        print(fallback)
    end
    return false
end

function FDJ.InsertChatLink(link)
    if not link or link == "" then return false end

    -- 1. Modern retail/12.0 ChatFrameUtil
    if ChatFrameUtil and ChatFrameUtil.InsertLink then
        if not C_ChatInfo or not C_ChatInfo.InChatMessagingLockdown or not C_ChatInfo.InChatMessagingLockdown() then
            local ok, inserted = pcall(ChatFrameUtil.InsertLink, link)
            if ok and inserted then
                return true
            end
        end
    end

    -- 2. Classic/legacy ChatEdit_InsertLink
    if ChatEdit_InsertLink then
        local ok, inserted = pcall(ChatEdit_InsertLink, link)
        if ok and inserted then
            return true
        end
    end

    -- 3. If an active edit box is open, insert directly
    local activeEditBox = (ChatEdit_GetActiveWindow and ChatEdit_GetActiveWindow()) or (ChatFrameEditBox and ChatFrameEditBox:IsVisible() and ChatFrameEditBox)
    if activeEditBox and activeEditBox.Insert then
        local ok = pcall(activeEditBox.Insert, activeEditBox, link)
        if ok then return true end
    end

    -- 4. If no chat window had focus/was open, open chat with the link pre-filled
    if ChatFrame_OpenChat then
        local ok = pcall(ChatFrame_OpenChat, link)
        if ok then return true end
    end

    -- 5. Fallback: Selected chat frame editbox
    if SELECTED_CHAT_FRAME and SELECTED_CHAT_FRAME.editBox then
        pcall(function()
            SELECTED_CHAT_FRAME.editBox:Show()
            SELECTED_CHAT_FRAME.editBox:Insert(link)
        end)
        return true
    end

    return false
end

function FDJ.ItemIcon(id)
    if not id then return "Interface\\Icons\\INV_Misc_QuestionMark" end
    if C_Item and C_Item.GetItemInfoInstant then
        local _, _, _, _, icon = C_Item.GetItemInfoInstant(id)
        if icon then return icon end
    end

    if C_Item and C_Item.GetItemIconByID then
        local icon = C_Item.GetItemIconByID(id)
        if icon then return icon end
    end

    return "Interface\\Icons\\INV_Misc_QuestionMark"
end

function FDJ.QualityColor(q)
    local quality = q or 3
    if GetItemQualityColor then
        local r, g, b = GetItemQualityColor(quality)
        if r then return r, g, b end
    end
    if C_Item and C_Item.GetItemQualityColor then
        local r, g, b = C_Item.GetItemQualityColor(quality)
        if r then return r, g, b end
    end
    local fallback = ITEM_QUALITY_COLORS and ITEM_QUALITY_COLORS[quality]
    if fallback and fallback.r then
        return fallback.r, fallback.g, fallback.b
    end
    return 0, 0.44, 0.87
end

function FDJ.ItemLinkColor(link)
    if type(link) ~= "string" then return nil end
    local hex = link:match("|cff(%x%x%x%x%x%x)")
    if not hex then return nil end
    local r = tonumber(hex:sub(1, 2), 16)
    local g = tonumber(hex:sub(3, 4), 16)
    local b = tonumber(hex:sub(5, 6), 16)
    if not r or not g or not b then return nil end
    return r / 255, g / 255, b / 255
end

function FDJ.GetAuthoritativeItemLink(itemID, fallbackName, fallbackQuality)
    if not itemID then return nil end
    itemID = tonumber(itemID)
    if not itemID then return nil end

    local _, liveLink
    if FDJ.ItemInfo then _, liveLink = FDJ.ItemInfo(itemID) end
    if liveLink and liveLink ~= "" and liveLink:find("|Hitem:") then
        return liveLink
    end

    if C_Item and C_Item.RequestLoadItemDataByID then
        pcall(C_Item.RequestLoadItemDataByID, itemID)
    end

    return nil
end

function FDJ.HandleModifiedItemClick(link, itemID, fallbackName, fallbackQuality)
    -- Normalize arguments: allow itemID to be passed in first argument if numeric
    if not itemID and type(link) == "number" then
        itemID = link
        link = nil
    elseif not itemID and type(link) == "string" and link:match("^%d+$") then
        itemID = tonumber(link)
        link = nil
    end
    if not itemID and type(link) == "string" then
        local idMatch = link:match("item:(%d+)")
        if idMatch then
            itemID = tonumber(idMatch)
        end
    end

    -- 1. Check modifiers: Shift-Click (chat link) vs Ctrl-Click (dress up)
    local isChatLink = (IsModifiedClick and IsModifiedClick("CHATLINK")) or (IsShiftKeyDown and IsShiftKeyDown())
    local isDressUp = (IsModifiedClick and IsModifiedClick("DRESSUP")) or (IsControlKeyDown and IsControlKeyDown())
    if not isChatLink and not isDressUp then
        return false
    end

    local function DressUp(itemLink)
        if not itemLink then return false end
        if DressUpItemLink then
            return pcall(DressUpItemLink, itemLink)
        elseif DressUpLink then
            return pcall(DressUpLink, itemLink)
        end
        return false
    end

    local function RouteLink(itemLink)
        if not itemLink or itemLink == "" then return false end
        if isChatLink then
            return FDJ.InsertChatLink(itemLink)
        elseif isDressUp then
            return DressUp(itemLink)
        end
        return false
    end

    -- If link is already authoritative (from client cache), handle immediately
    if link and link ~= "" and link:find("|Hitem:") then
        RouteLink(link)
        return true
    end

    -- If not cached yet, query cache once more in case it just arrived
    if itemID then
        local _, cachedLink
        if FDJ.ItemInfo then _, cachedLink = FDJ.ItemInfo(itemID) end
        if cachedLink and cachedLink ~= "" and cachedLink:find("|Hitem:") then
            RouteLink(cachedLink)
            return true
        end

        -- Asynchronous load via ItemMixin (standard across modern WoW & Forever)
        if Item and Item.CreateFromItemID then
            local itemObj = Item:CreateFromItemID(itemID)
            if itemObj and not itemObj:IsItemEmpty() then
                itemObj:ContinueOnItemLoad(function()
                    local loadedLink = itemObj:GetItemLink()
                    if not loadedLink or loadedLink == "" then
                        local _, cLink = FDJ.ItemInfo(itemID)
                        loadedLink = cLink
                    end
                    if loadedLink and loadedLink ~= "" and loadedLink:find("|Hitem:") then
                        RouteLink(loadedLink)
                    end
                end)
                return true
            end
        end

        -- Fallback: RequestLoadItemDataByID with small frame-delayed retry
        if C_Item and C_Item.RequestLoadItemDataByID then
            pcall(C_Item.RequestLoadItemDataByID, itemID)
        end
        if C_Timer and C_Timer.After then
            C_Timer.After(0.15, function()
                local _, loadedLink = FDJ.ItemInfo(itemID)
                if loadedLink and loadedLink ~= "" and loadedLink:find("|Hitem:") then
                    RouteLink(loadedLink)
                end
            end)
        end
        return true
    end

    return false
end

function FDJ.ExtractRGB(color)
    if not color then return nil end
    if type(color) == "table" then
        if type(color.GetRGB) == "function" then
            local ok, r, g, b = pcall(color.GetRGB, color)
            if ok and type(r) == "number" and type(g) == "number" and type(b) == "number" then
                return r, g, b
            end
        end
        if type(color.r) == "number" and type(color.g) == "number" and type(color.b) == "number" then
            return color.r, color.g, color.b
        end
    end
    return nil
end

FDJ.itemTooltipQualityCache = FDJ.itemTooltipQualityCache or {}

local function IsUnresolvedTooltipText(text)
    if type(text) ~= "string" or text == "" then return true end
    if FDJ.IsSecret and FDJ.IsSecret(text) then return true end
    if RETRIEVING_ITEM_INFO and text == RETRIEVING_ITEM_INFO then return true end
    if text == "Retrieving item information" then return true end
    return false
end

function FDJ.GetTooltipRenderedItemColor(itemID)
    if not itemID then return nil end

    local cached = FDJ.itemTooltipQualityCache[itemID]
    if cached then return cached[1], cached[2], cached[3] end

    -- Never read or cache red "Retrieving item information" colors for uncached items.
    if C_Item and type(C_Item.IsItemDataCachedByID) == "function" then
        local okC, isCached = pcall(C_Item.IsItemDataCachedByID, itemID)
        if okC and isCached == false then
            if type(C_Item.RequestLoadItemDataByID) == "function" then
                pcall(C_Item.RequestLoadItemDataByID, itemID)
            end
            return nil
        end
    end

    -- Best source: the same tooltip-data pipeline WoW uses to draw the item.
    if C_TooltipInfo and type(C_TooltipInfo.GetItemByID) == "function" then
        local ok, data = pcall(C_TooltipInfo.GetItemByID, itemID)
        if ok and type(data) == "table" and type(data.lines) == "table" and data.lines[1] then
            local line = data.lines[1]
            if not IsUnresolvedTooltipText(line.leftText) then
                local r, g, b = FDJ.ExtractRGB(line.leftColor or line.color)
                if r then
                    FDJ.itemTooltipQualityCache[itemID] = {r, g, b}
                    return r, g, b
                end
            end
        end
    end

    -- Fallback for Forever builds where C_TooltipInfo does not expose colors:
    if CreateFrame and UIParent then
        if not FDJ.qualityScanTooltip then
            FDJ.qualityScanTooltip = CreateFrame(
                "GameTooltip",
                "ForeverDungeonJournalQualityScanTooltip",
                UIParent,
                "GameTooltipTemplate"
            )
        end

        FDJ.qualityScanTooltip:Hide()
        FDJ.qualityScanTooltip:SetOwner(UIParent, "ANCHOR_NONE")
        if FDJ.qualityScanTooltip.ClearLines then FDJ.qualityScanTooltip:ClearLines() end

        local ok = pcall(FDJ.qualityScanTooltip.SetHyperlink, FDJ.qualityScanTooltip, "item:" .. tostring(itemID))
        if ok then
            local line = _G["ForeverDungeonJournalQualityScanTooltipTextLeft1"]
            local lineText = line and line.GetText and line:GetText()
            if line and line.GetTextColor and not IsUnresolvedTooltipText(lineText) then
                local r, g, b = line:GetTextColor()
                FDJ.qualityScanTooltip:Hide()
                if type(r) == "number" and type(g) == "number" and type(b) == "number" then
                    FDJ.itemTooltipQualityCache[itemID] = {r, g, b}
                    return r, g, b
                end
            end
        end
        FDJ.qualityScanTooltip:Hide()
    end

    if C_Item and type(C_Item.RequestLoadItemDataByID) == "function" then
        pcall(C_Item.RequestLoadItemDataByID, itemID)
    end
    return nil
end

function FDJ.GetAuthoritativeItemQuality(itemID, link, apiQuality, fallbackQuality)
    local tr, tg, tb = FDJ.GetTooltipRenderedItemColor(itemID)
    if tr then return tr, tg, tb end

    if itemID == 918 then return 1.00, 1.00, 1.00 end
    if itemID == 932 then return 0.12, 1.00, 0.00 end
    if itemID == 280567 then return 1.00, 1.00, 1.00 end
    if itemID == 6446 then return 0.12, 1.00, 0.00 end

    if type(apiQuality) == "number" then
        return FDJ.QualityColor(apiQuality)
    end

    if C_Item and type(C_Item.GetItemQualityByID) == "function" then
        local ok, value = pcall(C_Item.GetItemQualityByID, itemID)
        if ok and type(value) == "number" then
            return FDJ.QualityColor(value)
        end
    end

    local lr, lg, lb = FDJ.ItemLinkColor(link)
    if lr then return lr, lg, lb end

    return FDJ.QualityColor(fallbackQuality or 1)
end

-- ============================================================
-- DUNGEON & ZONE IDENTIFIERS
-- ============================================================

function FDJ.NormalizeDungeonName(name)
    if type(name) ~= "string" then return nil end

    local n = name:lower()
    if n:find("ragefire chasm", 1, true) then return "Ragefire Chasm" end
    if n:find("hall of thanes", 1, true) then return "Hall of Thanes" end
    if n:find("deadmines", 1, true) then return "The Deadmines" end
    if n:find("wailing caverns", 1, true) then return "Wailing Caverns" end
    if n:find("shadowfang keep", 1, true) or n:find("shadowfang", 1, true) then return "Shadowfang Keep" end
    if n:find("ruins of lordaeron", 1, true) then return "Ruins of Lordaeron" end
    if n:find("blackfathom deeps", 1, true) or n:find("blackfathom depths", 1, true) then return "Blackfathom Deeps" end
    if n:find("stockade", 1, true) then return "The Stockade" end
    if n:find("excavation site", 1, true) and n:find("wetlands", 1, true) then return "Excavation Site: Wetlands" end
    if n:find("city of dalaran", 1, true) then return "City of Dalaran" end
    if n:find("gnomeregan", 1, true) then return "Gnomeregan" end
    if n:find("razorfen kraul", 1, true) then return "Razorfen Kraul" end
    if n:find("scarlet monastery", 1, true) and n:find("graveyard", 1, true) then return "Scarlet Monastery: Graveyard" end
    if n:find("drowned city", 1, true) then return "The Drowned City" end
end

function FDJ.CurrentDungeon()
    if type(IsInInstance) == "function" then
        local inInstance = IsInInstance()
        if not inInstance then return nil end
    end

    local instanceName = GetInstanceInfo and GetInstanceInfo()
    local n = FDJ.NormalizeDungeonName(instanceName)
    if n then return n end

    local zone = GetRealZoneText and GetRealZoneText()
    n = FDJ.NormalizeDungeonName(zone)
    if n then return n end

    local subZone = GetSubZoneText and GetSubZoneText()
    if type(instanceName) == "string" and instanceName:lower():find("scarlet monastery", 1, true)
        and type(subZone) == "string" and subZone:lower():find("graveyard", 1, true)
    then
        return "Scarlet Monastery: Graveyard"
    end

    return FDJ.NormalizeDungeonName(subZone)
end

function FDJ.QuestMatchesFaction(quest, faction)
    if not quest then return false end
    return quest.faction == "Both"
        or quest.faction == "Neutral"
        or quest.faction == faction
end

function FDJ.StartsInsideDungeon(pickupText)
    if type(pickupText) ~= "string" then return false end
    local text = string.lower(pickupText)
    return text:find("inside ", 1, true) ~= nil
end

function FDJ.StartItemDropsIn(quest, dungeonName)
    local item = type(quest) == "table" and quest.startItem
    local id = type(item) == "table" and item[1]
    local dungeon = id and dungeonName and FDJ.DB and FDJ.DB[dungeonName]
    if type(dungeon) ~= "table" then return false end
    for _, boss in ipairs(dungeon.bosses or {}) do
        for _, loot in ipairs(type(boss) == "table" and boss.loot or {}) do
            if type(loot) == "table" and loot[1] == id then return true end
        end
    end
    return false
end

function FDJ.ChainStartsInside(quest, dungeonName, pendingOnly)
    local chains = FDJ.QUEST_PREREQ_CHAINS or {}
    local detailsMap = FDJ.QUEST_PREREQ_DETAILS or {}
    local chain = type(quest) == "table" and quest.id and chains[quest.id]
    if type(chain) ~= "table" or #chain == 0 then return nil end
    for _, step in ipairs(chain) do
        if type(step) == "table" and step.id ~= quest.id and not (pendingOnly and step.id
            and not step.itemStep and ((FDJ.QuestTurnedIn and FDJ.QuestTurnedIn(step.id))
                or (step.acceptOnly and FDJ.IsQuestInLog and FDJ.IsQuestInLog(step.id)))) then
            local details = (step.id and detailsMap[step.id]) or {}
            return details.startsInDungeon == true or FDJ.StartsInsideDungeon(details.pickup)
                or FDJ.StartItemDropsIn(details, dungeonName)
        end
    end
    return nil
end

function FDJ.SetRowDungeonIcon(button, show, offsetX)
    local icon = button.dungeonStartIcon
    if not show then
        if icon then icon:Hide() end
        return
    end
    if not icon then
        icon = CreateFrame("Frame", nil, button)
        button.dungeonStartIcon = icon
        icon:SetSize(26, 26)
        icon:SetFrameLevel(button:GetFrameLevel() + 6)
        icon:EnableMouse(true)
        icon.tex = icon:CreateTexture(nil, "OVERLAY")
        icon.tex:SetAllPoints()
        local ok = icon.tex.SetAtlas and pcall(icon.tex.SetAtlas, icon.tex, "Dungeon", false)
        if not ok then
            icon.tex:SetTexture("Interface\\Icons\\INV_Misc_Rune_01")
            icon.tex:SetTexCoord(0.08, 0.92, 0.08, 0.92)
        end
        icon:SetScript("OnEnter", function(self)
            GameTooltip:SetOwner(self, "ANCHOR_RIGHT")
            GameTooltip:SetText(L("IN_DUNGEON"))
            GameTooltip:Show()
        end)
        icon:SetScript("OnLeave", function() GameTooltip:Hide() end)
    end
    icon:ClearAllPoints()
    icon:SetPoint("LEFT", button.meta, "LEFT", offsetX, 0)
    icon:Show()
end

-- ============================================================
-- NUMBERS & SECRET VALUES
-- ============================================================

function FDJ.IsSecret(v)
    if type(issecretvalue) == "function" and issecretvalue(v) then return true end
    if type(canaccessvalue) == "function" and not canaccessvalue(v) then return true end
    return false
end

function FDJ.FormatNumber(value)
    if type(value) ~= "number" then return nil end

    if type(BreakUpLargeNumbers) == "function" then
        local ok, formatted = pcall(BreakUpLargeNumbers, value)
        if ok and type(formatted) == "string" then
            return formatted
        end
    end

    local s = tostring(math.floor(value + 0.5))
    local formatted = s
    while true do
        local changed
        formatted, changed = formatted:gsub("^(%-?%d+)(%d%d%d)", "%1,%2")
        if changed == 0 then break end
    end
    return formatted
end

-- ============================================================
-- SCROLLBAR HELPERS
-- ============================================================

function FDJ.GetScrollBar(scrollFrame)
    if not scrollFrame then return nil end
    if scrollFrame.ScrollBar then return scrollFrame.ScrollBar end

    local name = scrollFrame.GetName and scrollFrame:GetName()
    if name then
        return _G[name .. "ScrollBar"]
    end
end

function FDJ.SetFrameShownSafe(obj, shown)
    if obj and obj.SetShown then
        obj:SetShown(shown)
    elseif obj then
        if shown and obj.Show then
            obj:Show()
        elseif not shown and obj.Hide then
            obj:Hide()
        end
    end
end

function FDJ.UpdateScrollBarVisibility(scrollFrame, contentHeight)
    if not scrollFrame then return end

    local viewportHeight = scrollFrame:GetHeight() or 0
    local needsScroll = viewportHeight > 0 and contentHeight > viewportHeight + 4
    local scrollBar = FDJ.GetScrollBar(scrollFrame)

    FDJ.SetFrameShownSafe(scrollBar, needsScroll)

    if scrollBar then
        FDJ.SetFrameShownSafe(scrollBar.ScrollUpButton, needsScroll)
        FDJ.SetFrameShownSafe(scrollBar.ScrollDownButton, needsScroll)
        FDJ.SetFrameShownSafe(scrollBar.ThumbTexture, needsScroll)
    end

    local name = scrollFrame.GetName and scrollFrame:GetName()
    if name then
        FDJ.SetFrameShownSafe(_G[name .. "ScrollBar"], needsScroll)
        FDJ.SetFrameShownSafe(_G[name .. "ScrollBarScrollUpButton"], needsScroll)
        FDJ.SetFrameShownSafe(_G[name .. "ScrollBarScrollDownButton"], needsScroll)
        FDJ.SetFrameShownSafe(_G[name .. "ScrollBarThumbTexture"], needsScroll)
    end
end

-- ============================================================
-- SOUNDS
-- ============================================================

function FDJ.PlayJournalPaperSound()
    if PlaySound then
        PlaySound((SOUNDKIT and SOUNDKIT.IG_ABILITY_PAGE_TURN) or 836)
    end
end

function FDJ.PlayJournalOptionSound()
    if PlaySound then
        PlaySound((SOUNDKIT and SOUNDKIT.IG_MAINMENU_OPTION) or 852)
    end
end

-- ============================================================
-- LANGUAGE DEFINITIONS
-- ============================================================

FDJ.LANGUAGE_CHOICES = {
    { code = "en", locale = "enUS", label = "English" },
    { code = "de", locale = "deDE", label = "Deutsch" },
    { code = "fr", locale = "frFR", label = "Français" },
    { code = "es", locale = "esES", label = "Español" },
    { code = "ru", locale = "ruRU", label = "Русский" },
    { code = "it", locale = "itIT", label = "Italiano" },
    { code = "pt", locale = "ptBR", label = "Português" },
    { code = "ko", locale = "koKR", label = "한국어" },
    { code = "zh", locale = "zhCN", label = "简体中文" },
    { code = "tw", locale = "zhTW", label = "繁體中文" },
}

function FDJ.LanguageDisplayName(locale)
    for _, choice in ipairs(FDJ.LANGUAGE_CHOICES) do
        if choice.locale == locale then return choice.label end
    end
    return locale or "English"
end

function FDJ.GetLanguageIndex(locale)
    for idx, choice in ipairs(FDJ.LANGUAGE_CHOICES) do
        if choice.locale == locale then return idx end
    end
    return 1
end

-- ============================================================
-- CLASS & FACTION HELPERS
-- ============================================================

function FDJ.GetPlayerClassToken()
    if type(UnitClass) == "function" then
        local _, token = UnitClass("player")
        if token and token ~= "" then return string.upper(token) end
    end
    return "WARRIOR"
end

FDJ.CLASS_DISPLAY_INFO = {
    WARRIOR = { name = "Warrior", r = 0.78, g = 0.61, b = 0.43 },
    PALADIN = { name = "Paladin", r = 0.96, g = 0.55, b = 0.73 },
    HUNTER  = { name = "Hunter",  r = 0.67, g = 0.83, b = 0.45 },
    ROGUE   = { name = "Rogue",   r = 1.00, g = 0.96, b = 0.41 },
    PRIEST  = { name = "Priest",  r = 1.00, g = 1.00, b = 1.00 },
    SHAMAN  = { name = "Shaman",  r = 0.00, g = 0.44, b = 0.87 },
    MAGE    = { name = "Mage",    r = 0.41, g = 0.80, b = 0.94 },
    WARLOCK = { name = "Warlock", r = 0.58, g = 0.51, b = 0.79 },
    DRUID   = { name = "Druid",   r = 1.00, g = 0.49, b = 0.04 },
}

function FDJ.GetClassDisplay(token)
    if not token or token == "ALL" then
        local locAll = (L and L("ALL_CLASSES"))
        if not locAll or locAll == "ALL_CLASSES" then locAll = "All Classes" end
        return locAll, 1.0, 0.82, 0.27
    end
    local info = FDJ.CLASS_DISPLAY_INFO[token]
    if info then
        local locName = info.name
        if RAID_CLASS_COLORS and RAID_CLASS_COLORS[token] then
            local c = RAID_CLASS_COLORS[token]
            return locName, c.r, c.g, c.b
        end
        return locName, info.r, info.g, info.b
    end
    return token, 0.95, 0.85, 0.65
end

function FDJ.FactionColor(faction)
    if faction == "Alliance" then
        return "|cff5b8ff9"
    elseif faction == "Horde" then
        return "|cffff5a4f"
    end
    return "|cffffd34e"
end

FDJ.ALLIANCE_ICON = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Alliance.tga"
FDJ.HORDE_ICON = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\Horde.tga"

function FDJ.FactionLabel(faction)
    local alliance = "|T" .. FDJ.ALLIANCE_ICON .. ":24:24:0:0|t"
    local horde = "|T" .. FDJ.HORDE_ICON .. ":24:24:0:0|t"

    if faction == "Both" or faction == "Neutral" then
        return alliance .. " " .. horde
    elseif faction == "Alliance" then
        return alliance
    elseif faction == "Horde" then
        return horde
    end
    return ""
end

-- ============================================================
-- BOSS LOOKUP & LEVEL HELPERS
-- ============================================================

function FDJ.BossNpcID(boss)
    if not boss then return nil end
    if type(boss.npcID) == "number" and boss.npcID > 0 then
        return boss.npcID
    end
    if type(boss.portraitNpcID) == "number" and boss.portraitNpcID > 0 then
        return boss.portraitNpcID
    end
    if type(boss.creatureID) == "number" and boss.creatureID > 0 then
        return boss.creatureID
    end
    return nil
end

function FDJ.BossLevelText(dungeonName, boss)
    local byDungeon = FDJ.BOSS_LEVELS and FDJ.BOSS_LEVELS[dungeonName]
    if not byDungeon or not boss then return nil end
    return byDungeon[boss.name]
end

function FDJ.FitBossLevelText(fontString, text)
    if not fontString or not text then return end

    if not fontString.fdjBaseFontPath then
        local fontPath, fontSize, fontFlags = fontString:GetFont()
        fontString.fdjBaseFontPath = fontPath
        fontString.fdjBaseFontSize = fontSize
        fontString.fdjBaseFontFlags = fontFlags or ""
    end

    local fontPath = fontString.fdjBaseFontPath
    local baseSize = fontString.fdjBaseFontSize or 10
    local flags = fontString.fdjBaseFontFlags or ""
    if not fontPath then return end

    if tostring(text):find("%-") then
        fontString:SetFont(fontPath, math.max(7, math.floor(baseSize * 0.67 + 0.5)), flags)
    else
        fontString:SetFont(fontPath, baseSize, flags)
    end
end

function FDJ.ApplyQuestFont(fontString, preferred, fallback)
    if not fontString then return end
    local fontObject = _G[preferred]
    if not fontObject and fallback then
        fontObject = _G[fallback]
    end
    if fontObject and fontString.SetFontObject then
        fontString:SetFontObject(fontObject)
    end
end

function FDJ.ApplyRewardSummaryFont(fontString)
    if not fontString then return end
    local fontObject = _G.GameFontNormalSmall or _G.GameFontNormal
    if fontObject and fontString.SetFontObject then
        fontString:SetFontObject(fontObject)
    end
end

