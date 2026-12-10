local ADDON_NAME, FDJ = ...
FDJ = FDJ or _G.ForeverDungeonJournal_NS
if not FDJ then return end

-- ============================================================
-- TARNISHED UNDERMINE REALS BROWSER UI & CARD BADGE
-- Retail-style journal overlay matching Wishlist / Loot Explorer
-- ============================================================

local function L(key, ...)
    if FDJ and FDJ.L then return FDJ.L(key, ...) end
    return key
end

local function ItemIcon(id)
    if C_Item and type(C_Item.GetItemInfoInstant) == "function" then
        local _, _, _, _, icon = C_Item.GetItemInfoInstant(id)
        if icon then return icon end
    end
    if C_Item and type(C_Item.GetItemIconByID) == "function" then
        local icon = C_Item.GetItemIconByID(id)
        if icon then return icon end
    end
    return "Interface\\Icons\\INV_Misc_QuestionMark"
end

local function QualityRGB(itemID, fallbackQuality)
    if FDJ.GetAuthoritativeItemQuality then
        local ok, r, g, b = pcall(FDJ.GetAuthoritativeItemQuality, itemID, nil, fallbackQuality, fallbackQuality)
        if ok and r then return r, g, b end
    end
    if C_Item and type(C_Item.GetItemQualityColor) == "function" then
        local ok, r, g, b = pcall(C_Item.GetItemQualityColor, fallbackQuality or 4)
        if ok and r then return r, g, b end
    end
    return 0.64, 0.21, 0.93
end

local function PlayerClassToken()
    if type(UnitClass) ~= "function" then return nil end
    local _, cls = UnitClass("player")
    return type(cls) == "string" and cls or nil
end

local function IsForPlayerClass(entry)
    local classes = entry and entry[4]
    if type(classes) ~= "table" then return true end
    local cls = PlayerClassToken()
    if not cls then return true end
    return classes[cls] == true
end

local function OpenVendorWaypoint()
    local v = FDJ.UNDERMINE_REAL_VENDOR
    if not v then return end
    if FDJ.ShowWorldMapMarker then
        pcall(FDJ.ShowWorldMapMarker, v)
    end
    if C_Map and C_Map.SetUserWaypoint and UiMapPoint and UiMapPoint.CreateFromCoordinates then
        pcall(function()
            local pt = UiMapPoint.CreateFromCoordinates(v.mapID, v.x, v.y)
            C_Map.SetUserWaypoint(pt)
            if C_SuperTrack and C_SuperTrack.SetSuperTrackedUserWaypoint then
                C_SuperTrack.SetSuperTrackedUserWaypoint(true)
            end
        end)
    end
    if _G.TomTom and _G.TomTom.AddWaypoint then
        pcall(_G.TomTom.AddWaypoint, _G.TomTom, v.mapID, v.x, v.y, { title = v.label, persistent = false, crazy = true })
    end
end

-- Floating Damaged Undermine Supply Crate contents popover
local cratePopup
local function ToggleCratePopup(anchorRow)
    if cratePopup and cratePopup:IsShown() and cratePopup.anchorRow == anchorRow then
        cratePopup:Hide()
        return
    end
    if not cratePopup then
        local p = CreateFrame("Frame", "ForeverDungeonJournalCratePopup", UIParent, "BackdropTemplate")
        cratePopup = p
        p:SetFrameStrata("FULLSCREEN_DIALOG")
        p:SetToplevel(true)
        p:SetClampedToScreen(true)
        p:EnableMouse(true)
        FDJ.SetBackdrop(p, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 12, 4)
        p:SetBackdropColor(0.08, 0.065, 0.045, 0.98)
        p:SetBackdropBorderColor(0.85, 0.66, 0.24, 1)

        p.title = p:CreateFontString(nil, "OVERLAY", "GameFontNormal")
        p.title:SetPoint("TOPLEFT", 12, -10)
        p.title:SetTextColor(1.0, 0.84, 0.25)
        p.title:SetText("Damaged Undermine Supply Crate")

        p.sub = p:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
        p.sub:SetPoint("TOPLEFT", p.title, "BOTTOMLEFT", 0, -2)
        p.sub:SetTextColor(0.75, 0.70, 0.60)
        p.sub:SetText("Possible contents (5 Reals):")

        local closeBtn = CreateFrame("Button", nil, p, "UIPanelCloseButton")
        closeBtn:SetPoint("TOPRIGHT", -2, -2)
        closeBtn:SetScale(0.85)
        closeBtn:SetScript("OnClick", function() p:Hide() end)

        local contents = FDJ.UNDERMINE_CRATE_CONTENTS or {}
        local rowH = 22
        for i, c in ipairs(contents) do
            local r = CreateFrame("Button", nil, p)
            r:SetSize(256, rowH)
            r:SetPoint("TOPLEFT", 10, -44 - (i - 1) * rowH)
            r.itemID = c[1]

            local ic = r:CreateTexture(nil, "ARTWORK")
            ic:SetSize(18, 18)
            ic:SetPoint("LEFT", 2, 0)
            ic:SetTexture(ItemIcon(c[1]))
            ic:SetTexCoord(0.08, 0.92, 0.08, 0.92)

            local nm = r:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
            nm:SetPoint("LEFT", ic, "RIGHT", 6, 0)
            nm:SetWidth(155)
            nm:SetJustifyH("LEFT")
            local cr, cg, cb = QualityRGB(c[1], c[3])
            nm:SetText(c[2])
            nm:SetTextColor(cr, cg, cb)

            local qtyText = (c[4] == c[5]) and ("x" .. c[4]) or ("x" .. c[4] .. "-" .. c[5])
            local pct = r:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
            pct:SetPoint("RIGHT", -4, 0)
            pct:SetJustifyH("RIGHT")
            pct:SetTextColor(0.88, 0.80, 0.56)
            pct:SetText(string.format("%s  (%.1f%%)", qtyText, c[6]))

            r:SetScript("OnEnter", function(self)
                if FDJ.ShowItemTooltip then
                    FDJ.ShowItemTooltip(self, self.itemID, c[2])
                else
                    GameTooltip:SetOwner(self, "ANCHOR_RIGHT")
                    GameTooltip:SetItemByID(self.itemID)
                    GameTooltip:Show()
                end
            end)
            r:SetScript("OnLeave", function()
                if FDJ.HideItemTooltip then FDJ.HideItemTooltip() else GameTooltip:Hide() end
            end)
        end

        p:SetSize(280, 54 + #contents * rowH)
        p:SetScript("OnUpdate", function(self)
            if not (self.anchorRow and self.anchorRow:IsVisible()) then
                self:Hide()
            end
        end)
    end

    cratePopup.anchorRow = anchorRow
    cratePopup:ClearAllPoints()
    cratePopup:SetPoint("TOPLEFT", anchorRow, "TOPRIGHT", 8, 20)
    cratePopup:Show()
end

function FDJ.UpdateHomeRealsButton()
    local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
    local btn = frame and frame.homeRealsButton
    if not btn or not btn.text then return end
    local icon = FDJ.GetRealIcon and FDJ.GetRealIcon() or "Interface\\Icons\\INV_Misc_Coin_02"
    local qty = FDJ.GetPlayerRealCount and FDJ.GetPlayerRealCount() or 0
    local label = qty > 0 and ("Reals: " .. tostring(qty)) or "Reals"
    btn.text:SetText("|T" .. tostring(icon) .. ":13:13:0:0:64:64:4:60:4:60|t " .. label)
    local w = math.max(82, math.ceil((btn.text:GetStringWidth() or 60) + 20))
    btn:SetWidth(w)
end

-- Daily Real count pill on bottom-right of eligible endgame dungeon cards
function FDJ.ApplyRealCardBadge(card, dungeonName)
    if not card then return end
    local show = FDJ.IsRealTrackingEnabled and FDJ.IsRealTrackingEnabled()
        and FDJ.IsRealDungeon and FDJ.IsRealDungeon(dungeonName)
    local n, total = 0, 0
    if show and FDJ.GetRealDungeonProgress then
        n, total = FDJ.GetRealDungeonProgress(dungeonName)
    end
    if not show or total == 0 then
        if card.realsBadgeText then card.realsBadgeText:Hide() end
        return
    end
    if not card.realsBadgeText then
        local fs = card:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
        fs:SetPoint("BOTTOMRIGHT", card, "BOTTOMRIGHT", -12, 10)
        fs:SetJustifyH("RIGHT")
        fs:SetShadowColor(0, 0, 0, 1)
        fs:SetShadowOffset(1, -1)
        card.realsBadgeText = fs
    end
    local icon = FDJ.GetRealIcon and FDJ.GetRealIcon() or "Interface\\Icons\\INV_Misc_Coin_02"
    local color = (n >= total) and "|cff44ee66" or "|cffffd866"
    card.realsBadgeText:SetText(
        "|T" .. tostring(icon) .. ":13:13:0:0:64:64:4:60:4:60|t "
        .. color .. tostring(n) .. "/" .. tostring(total) .. "|r"
    )
    card.realsBadgeText:Show()
end

function FDJ.RefreshUndermineRealsPanel()
    local frame = FDJ.frame or _G["ForeverDungeonJournalFrame"]
    local panel = frame and frame.homeRealsPanel
    if not panel or not panel.scrollContent then return end

    local qty, cap = FDJ.GetPlayerRealCount and FDJ.GetPlayerRealCount() or 0, FDJ.UNDERMINE_REAL_CAP or 165
    local icon = FDJ.GetRealIcon and FDJ.GetRealIcon() or "Interface\\Icons\\INV_Misc_Coin_02"
    if panel.balanceText then
        panel.balanceText:SetText(
            "|T" .. tostring(icon) .. ":16:16:0:0:64:64:4:60:4:60|t "
            .. "|cffffd200" .. tostring(qty) .. "|r / " .. tostring(cap)
        )
    end

    local onlyMine = not (ForeverDungeonJournalDB and ForeverDungeonJournalDB.realsShowAll)
    if panel.classToggle then
        panel.classToggle.text:SetText(onlyMine and "|cff44ee66[x]|r My Class Only" or "|cffaaaaaa[ ]|r My Class Only")
    end
    local trackOn = FDJ.IsRealTrackingEnabled and FDJ.IsRealTrackingEnabled()
    if panel.trackToggle then
        panel.trackToggle.text:SetText(trackOn and "|cff44ee66[x]|r Track Daily Reals" or "|cffaaaaaa[ ]|r Track Daily Reals")
    end

    local rewards = {}
    for _, entry in ipairs(FDJ.UNDERMINE_REAL_REWARDS or {}) do
        if (not onlyMine) or IsForPlayerClass(entry) then
            rewards[#rewards + 1] = entry
        end
    end

    panel.rows = panel.rows or {}
    local availW = math.max(660, (panel.scroll:GetWidth() or 720) - 24)
    local gapX, gapY = 10, 6
    local colW = math.floor((availW - gapX) / 2)
    local rowH = 48

    for i, entry in ipairs(rewards) do
        local itemID, cost, fallbackName, _, _, fallbackQual = entry[1], entry[2], entry[3], entry[4], entry[5], entry[6]
        local isCrate = entry.isCrate
        if C_Item and C_Item.RequestLoadItemDataByID then
            pcall(C_Item.RequestLoadItemDataByID, itemID)
        end
        local row = panel.rows[i]
        if not row then
            row = CreateFrame("Button", nil, panel.scrollContent, "BackdropTemplate")
            row:SetHeight(rowH)
            FDJ.SetBackdrop(row, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 10, 3)
            row:SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD")

            row.icon = row:CreateTexture(nil, "ARTWORK")
            row.icon:SetSize(34, 34)
            row.icon:SetPoint("LEFT", 8, 0)
            row.icon:SetTexCoord(0.08, 0.92, 0.08, 0.92)

            row.costText = row:CreateFontString(nil, "OVERLAY", "GameFontHighlight")
            row.costText:SetPoint("RIGHT", -32, 0)
            row.costText:SetJustifyH("RIGHT")

            row.starBtn = CreateFrame("Button", nil, row)
            row.starBtn:SetSize(20, 20)
            row.starBtn:SetPoint("RIGHT", -8, 0)
            row.starBtn.icon = row.starBtn:CreateTexture(nil, "ARTWORK")
            row.starBtn.icon:SetAllPoints()
            row.starBtn:SetScript("OnClick", function(self)
                local pRow = self:GetParent()
                if pRow and pRow.itemID and FDJ.ToggleWishlist then
                    FDJ.PlayJournalOptionSound()
                    FDJ.ToggleWishlist(pRow.itemID, pRow.itemName, "Tarnished Undermine Real", "Pix Xizzix")
                    FDJ.RefreshUndermineRealsPanel()
                    if FDJ.UpdateHomeWishlistButton then FDJ.UpdateHomeWishlistButton() end
                end
            end)

            row.name = row:CreateFontString(nil, "OVERLAY", "GameFontNormal")
            row.name:SetPoint("TOPLEFT", row.icon, "TOPRIGHT", 8, -2)
            row.name:SetPoint("RIGHT", row.costText, "LEFT", -6, 0)
            row.name:SetJustifyH("LEFT")

            row.sub = row:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
            row.sub:SetPoint("TOPLEFT", row.name, "BOTTOMLEFT", 0, -2)
            row.sub:SetPoint("RIGHT", row.costText, "LEFT", -6, 0)
            row.sub:SetJustifyH("LEFT")
            row.sub:SetTextColor(0.70, 0.65, 0.56)

            row:SetScript("OnEnter", function(self)
                self:SetBackdropBorderColor(1.0, 0.82, 0.25, 1)
                if FDJ.ShowItemTooltip then
                    FDJ.ShowItemTooltip(self, self.itemID, self.itemName)
                else
                    GameTooltip:SetOwner(self, "ANCHOR_RIGHT")
                    GameTooltip:SetItemByID(self.itemID)
                    GameTooltip:Show()
                end
            end)
            row:SetScript("OnLeave", function(self)
                self:SetBackdropBorderColor(0.42, 0.34, 0.22, 0.9)
                if FDJ.HideItemTooltip then FDJ.HideItemTooltip() else GameTooltip:Hide() end
            end)
            row:SetScript("OnClick", function(self)
                if IsShiftKeyDown() and self.itemID and C_Item and C_Item.GetItemInfo then
                    local _, link = C_Item.GetItemInfo(self.itemID)
                    if link and ChatEdit_InsertLink then
                        ChatEdit_InsertLink(link)
                        return
                    end
                end
                if self.isCrate then
                    FDJ.PlayJournalOptionSound()
                    ToggleCratePopup(self)
                end
            end)

            panel.rows[i] = row
        end

        local col = (i - 1) % 2
        local rIdx = math.floor((i - 1) / 2)
        row:SetWidth(colW)
        row:ClearAllPoints()
        row:SetPoint("TOPLEFT", panel.scrollContent, "TOPLEFT", col * (colW + gapX), -rIdx * (rowH + gapY))
        row:SetBackdropColor(0.11, 0.09, 0.065, 0.95)
        row:SetBackdropBorderColor(0.42, 0.34, 0.22, 0.9)

        local liveName, _, liveQuality = nil, nil, nil
        if C_Item and C_Item.GetItemInfo then
            local okI, n1, _, q1 = pcall(C_Item.GetItemInfo, itemID)
            if okI then liveName, liveQuality = n1, q1 end
        end
        local displayName = liveName or fallbackName
        local q = liveQuality or fallbackQual or (isCrate and 2 or 3)
        local r, g, b = QualityRGB(itemID, q)

        row.itemID = itemID
        row.itemName = displayName
        row.isCrate = isCrate and true or false
        row.icon:SetTexture(ItemIcon(itemID))
        row.name:SetText(displayName)
        row.name:SetTextColor(r, g, b)

        if isCrate then
            row.sub:SetText("|cff44ddffClick to preview crate drops|r")
        else
            local canAfford = qty >= cost
            row.sub:SetText(canAfford and "|cff44ee66Affordable|r" or ("Need " .. tostring(cost - qty) .. " more"))
        end

        local costColor = (qty >= cost) and "|cffffd200" or "|cffcc8866"
        row.costText:SetText(costColor .. tostring(cost) .. "|r |T" .. tostring(icon) .. ":13:13:0:0:64:64:4:60:4:60|t")

        local isWish = FDJ.IsWishlisted and FDJ.IsWishlisted(itemID)
        if isWish then
            row.starBtn.icon:SetTexture("Interface\\AddOns\\ForeverDungeonJournal\\Media\\Star_Gold.tga")
            row.starBtn.icon:SetVertexColor(1.0, 0.82, 0.0, 1.0)
        else
            row.starBtn.icon:SetTexture("Interface\\AddOns\\ForeverDungeonJournal\\Media\\Star_Empty.tga")
            row.starBtn.icon:SetVertexColor(0.45, 0.40, 0.30, 0.55)
        end

        row:Show()
    end

    for i = #rewards + 1, #panel.rows do
        panel.rows[i]:Hide()
    end

    local numRows = math.max(1, math.ceil(#rewards / 2))
    local contentH = numRows * (rowH + gapY)
    panel.scrollContent:SetWidth(availW)
    panel.scrollContent:SetHeight(contentH)
    if FDJ.UpdateScrollBarVisibility then
        FDJ.UpdateScrollBarVisibility(panel.scroll, contentH)
    end
end

function FDJ.CreateUndermineRealsUI(frame, home, anchorButton)
    if not frame or not home then return end

    -- Compact Reals button on Home header row 2, left of [Dungeons] [Raids]
    local btn = CreateFrame("Button", nil, home, "BackdropTemplate")
    frame.homeRealsButton = btn
    btn:SetSize(88, 24)
    if anchorButton then
        btn:SetPoint("RIGHT", anchorButton, "LEFT", -8, 0)
    else
        btn:SetPoint("TOPRIGHT", home, "TOPRIGHT", -206, -43)
    end
    FDJ.SetBackdrop(btn, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 10, 3)
    btn:SetBackdropColor(0.12, 0.095, 0.055, 0.95)
    btn:SetBackdropBorderColor(0.65, 0.48, 0.22, 1)
    btn:SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD")

    btn.text = btn:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    btn.text:SetPoint("CENTER", 0, 0)
    btn.text:SetTextColor(1.0, 0.84, 0.28)
    FDJ.UpdateHomeRealsButton()

    btn:SetScript("OnEnter", function(self)
        local qty, cap = FDJ.GetPlayerRealCount and FDJ.GetPlayerRealCount() or 0, FDJ.UNDERMINE_REAL_CAP or 165
        GameTooltip:SetOwner(self, "ANCHOR_TOP")
        GameTooltip:SetText("Tarnished Undermine Reals", 1.0, 0.82, 0.25)
        GameTooltip:AddLine("Drops once daily from level 55+ dungeon bosses (starting at Sunken Temple / BRD).", 0.9, 0.9, 0.9, true)
        GameTooltip:AddLine("Owned: |cffffd200" .. tostring(qty) .. "|r / " .. tostring(cap) .. "  •  Redeem at Pix Xizzix in Booty Bay.", 0.78, 0.74, 0.64, true)
        GameTooltip:AddLine("|cff00ff00Click to browse vendor rewards & Supply Crate drops.|r", 0.2, 1.0, 0.4)
        GameTooltip:Show()
    end)
    btn:SetScript("OnLeave", function() GameTooltip:Hide() end)

    -- Overlay Panel matching Wishlist / Loot Explorer styling
    local panel = CreateFrame("Frame", "ForeverDungeonJournalRealsPanel", home, "BackdropTemplate")
    frame.homeRealsPanel = panel
    panel:SetPoint("TOPLEFT", home, "TOPLEFT", 12, -12)
    panel:SetPoint("BOTTOMRIGHT", home, "BOTTOMRIGHT", -12, 12)
    panel:SetFrameLevel((home:GetFrameLevel() or 1) + 25)
    panel:EnableMouse(true)
    FDJ.SetBackdrop(panel, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 14, 4)
    panel:SetBackdropColor(0.09, 0.075, 0.055, 0.98)
    panel:SetBackdropBorderColor(0.72, 0.55, 0.24, 1)
    panel:Hide()

    local title = panel:CreateFontString(nil, "OVERLAY", "GameFontNormalLarge")
    title:SetPoint("TOPLEFT", 16, -14)
    title:SetTextColor(1.0, 0.82, 0.24)
    title:SetText("Tarnished Undermine Reals")

    local sub = panel:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    sub:SetPoint("TOPLEFT", title, "BOTTOMLEFT", 0, -4)
    sub:SetTextColor(0.76, 0.71, 0.62)
    sub:SetText("Drops once daily from high-level dungeon bosses. Redeemed at Pix Xizzix in Booty Bay.")

    local balanceText = panel:CreateFontString(nil, "OVERLAY", "GameFontHighlightLarge")
    balanceText:SetPoint("TOPRIGHT", -44, -14)
    balanceText:SetJustifyH("RIGHT")
    panel.balanceText = balanceText

    local closeBtn = CreateFrame("Button", nil, panel, "UIPanelCloseButton")
    closeBtn:SetPoint("TOPRIGHT", -4, -4)
    closeBtn:SetScript("OnClick", function()
        FDJ.PlayJournalOptionSound()
        panel:Hide()
    end)

    -- Toolbar: My Class Only, Track Daily Reals, Vendor Map/Waypoint
    local classToggle = CreateFrame("Button", nil, panel, "BackdropTemplate")
    classToggle:SetSize(134, 24)
    classToggle:SetPoint("TOPLEFT", sub, "BOTTOMLEFT", 0, -10)
    FDJ.SetBackdrop(classToggle, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 8, 2)
    classToggle:SetBackdropColor(0.13, 0.105, 0.07, 0.95)
    classToggle:SetBackdropBorderColor(0.50, 0.40, 0.24, 1)
    classToggle:SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD")
    classToggle.text = classToggle:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    classToggle.text:SetPoint("CENTER", 0, 0)
    classToggle:SetScript("OnClick", function()
        FDJ.PlayJournalOptionSound()
        ForeverDungeonJournalDB = ForeverDungeonJournalDB or {}
        ForeverDungeonJournalDB.realsShowAll = not ForeverDungeonJournalDB.realsShowAll
        FDJ.RefreshUndermineRealsPanel()
    end)
    panel.classToggle = classToggle

    local trackToggle = CreateFrame("Button", nil, panel, "BackdropTemplate")
    trackToggle:SetSize(148, 24)
    trackToggle:SetPoint("LEFT", classToggle, "RIGHT", 8, 0)
    FDJ.SetBackdrop(trackToggle, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 8, 2)
    trackToggle:SetBackdropColor(0.13, 0.105, 0.07, 0.95)
    trackToggle:SetBackdropBorderColor(0.50, 0.40, 0.24, 1)
    trackToggle:SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD")
    trackToggle.text = trackToggle:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    trackToggle.text:SetPoint("CENTER", 0, 0)
    trackToggle:SetScript("OnClick", function()
        FDJ.PlayJournalOptionSound()
        FDJ.SetRealTrackingEnabled(not FDJ.IsRealTrackingEnabled())
        FDJ.RefreshUndermineRealsPanel()
        if FDJ.RefreshHomeDungeonCards then FDJ.RefreshHomeDungeonCards() end
    end)
    panel.trackToggle = trackToggle

    local vendorBtn = CreateFrame("Button", nil, panel, "BackdropTemplate")
    vendorBtn:SetSize(172, 24)
    vendorBtn:SetPoint("LEFT", trackToggle, "RIGHT", 8, 0)
    FDJ.SetBackdrop(vendorBtn, "Interface\\Buttons\\WHITE8X8", "Interface\\Tooltips\\UI-Tooltip-Border", 8, 2)
    vendorBtn:SetBackdropColor(0.16, 0.12, 0.06, 0.95)
    vendorBtn:SetBackdropBorderColor(0.75, 0.56, 0.22, 1)
    vendorBtn:SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD")
    vendorBtn.text = vendorBtn:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    vendorBtn.text:SetPoint("CENTER", 0, 0)
    vendorBtn.text:SetTextColor(1.0, 0.84, 0.28)
    vendorBtn.text:SetText("Pix Xizzix (Booty Bay Map)")
    vendorBtn:SetScript("OnClick", function()
        FDJ.PlayJournalOptionSound()
        OpenVendorWaypoint()
    end)

    -- Scrollable reward grid
    local scroll = CreateFrame("ScrollFrame", "ForeverDungeonJournalRealsScroll", panel, "UIPanelScrollFrameTemplate")
    scroll:SetPoint("TOPLEFT", 14, -88)
    scroll:SetPoint("BOTTOMRIGHT", -32, 14)
    local content = CreateFrame("Frame", nil, scroll)
    content:SetSize(700, 400)
    scroll:SetScrollChild(content)
    panel.scroll = scroll
    panel.scrollContent = content

    panel:SetScript("OnHide", function()
        if cratePopup then cratePopup:Hide() end
    end)
    panel:SetScript("OnSizeChanged", function(self)
        if self:IsShown() then FDJ.RefreshUndermineRealsPanel() end
    end)

    btn:SetScript("OnClick", function()
        FDJ.PlayJournalOptionSound()
        if panel:IsShown() then
            panel:Hide()
        else
            if frame.homeWishlistPanel then frame.homeWishlistPanel:Hide() end
            if frame.homeLootExplorerPanel then frame.homeLootExplorerPanel:Hide() end
            FDJ.RefreshUndermineRealsPanel()
            panel:Show()
        end
    end)
end
