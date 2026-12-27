--[[
    ForeverLiquid - AH Sales Tracker & Tab 5 Module
    - Tracks live Auction House sales anywhere in the world (dungeons, open world, etc.)
    - Remembers posted prices via C_AuctionHouse.PostItem / PostCommodity hooks + OWNED_AUCTIONS_UPDATED snapshots
    - Auto-reconciles exact payouts & buyer names when opening the mailbox (GetInboxInvoiceInfo)
    - Completely isolated from Session Gold / Gold per hr analytics
    - Renders Tab 5 ("AH Sales") inside ForeverLiquidDashboard + subtle neon sale toast
--]]

local ADDON_NAME, FL = ...
if not FL or not FL.session then return end

local MAX_SESSION_SALES = 200
local MAX_TRACKED_LISTINGS = 500
local LISTING_TTL_SECONDS = 72 * 3600
local PENDING_POST_TTL = 15

local pendingPosts = {}
local lastEventSoldAt = {}
local reconciledMailKeys = {}
local hooksInstalled = false

local function Say(msg)
    local hex = (FL.GetActiveTheme and FL:GetActiveTheme().accent.hex) or "|cff00ff7f"
    print(string.format("%s[ForeverLiquid]|r %s", hex, msg))
end

local function IsSecret(val)
    if val == nil then return false end
    if canaccessvalue and not canaccessvalue(val) then return true end
    if issecretvalue and issecretvalue(val) then return true end
    return FL.IsSecretValue and FL.IsSecretValue(val) or false
end

local function NormalizeName(raw)
    if not raw or type(raw) ~= "string" or IsSecret(raw) then return "", "" end
    local clean = raw:gsub("|c%x%x%x%x%x%x%x%x", ""):gsub("|cn[^|]+|", ""):gsub("|r", ""):gsub("[%[%]]", "")
    clean = clean:match("^%s*(.-)%s*$") or clean
    local base = clean
    if FL.ExtractBaseItemName then
        base = FL.ExtractBaseItemName(clean)
    end
    return clean:lower(), (base or clean):lower()
end

local function GetCharKey()
    local name = UnitName("player")
    if not name or IsSecret(name) then return nil, nil end
    name = Ambiguate(name, "none")
    local realm = (FL.GetMakeshiftRealmName and FL.GetMakeshiftRealmName()) or "PvE"
    return realm, name
end

local function GetListingsStore()
    local realm, player = GetCharKey()
    if not realm or not player or not ForeverLiquidDB then return nil end
    ForeverLiquidDB.ahListings = ForeverLiquidDB.ahListings or {}
    ForeverLiquidDB.ahListings[realm] = ForeverLiquidDB.ahListings[realm] or {}
    ForeverLiquidDB.ahListings[realm][player] = ForeverLiquidDB.ahListings[realm][player] or {}
    return ForeverLiquidDB.ahListings[realm][player]
end

local function PruneListings(store)
    if not store then return end
    local cutoff = time() - LISTING_TTL_SECONDS
    for i = #store, 1, -1 do
        local entry = store[i]
        if not entry or (entry.postedAt and entry.postedAt < cutoff) then
            table.remove(store, i)
        end
    end
    while #store > MAX_TRACKED_LISTINGS do
        table.remove(store, 1)
    end
end

local function CalcNetPrice(gross)
    gross = tonumber(gross) or 0
    if gross <= 0 then return 0 end
    return math.floor(gross * 0.95 + 0.5)
end

function FL:RecalculateAHSalesTotals()
    local s = self.session
    if not s then return end
    s.ahSales = s.ahSales or {}
    local gross, net = 0, 0
    for _, sale in ipairs(s.ahSales) do
        gross = gross + (tonumber(sale.grossPrice) or 0)
        net = net + (tonumber(sale.netPrice) or 0)
    end
    s.ahSalesCount = #s.ahSales
    s.ahSalesGross = gross
    s.ahSalesNet = net
end

function FL:ClearAHSales()
    local s = self.session
    if not s then return end
    s.ahSales = {}
    s.ahSalesCount = 0
    s.ahSalesGross = 0
    s.ahSalesNet = 0
    reconciledMailKeys = {}
    if self.UpdateDashboard then self:UpdateDashboard() end
end

function FL:RemoveAHSale(index)
    local s = self.session
    if not s or not s.ahSales or not s.ahSales[index] then return end
    table.remove(s.ahSales, index)
    self:RecalculateAHSalesTotals()
    if self.UpdateDashboard then self:UpdateDashboard() end
end

-------------------------------------------------------------------------------
-- 1. Active Listings Capture (Post Hooks + Owned Auctions Snapshot)
-------------------------------------------------------------------------------
local function ExtractItemLocationInfo(itemLocation)
    if not itemLocation or not C_Item then return nil end
    local okExists, exists = pcall(C_Item.DoesItemExist, itemLocation)
    if not okExists or not exists then return nil end

    local _, itemID = pcall(C_Item.GetItemID, itemLocation)
    local _, itemLink = pcall(C_Item.GetItemLink, itemLocation)
    local _, itemName = pcall(C_Item.GetItemName, itemLocation)
    local _, itemIcon = pcall(C_Item.GetItemIcon, itemLocation)
    local _, itemQuality = pcall(C_Item.GetItemQuality, itemLocation)

    if (not itemName or itemName == "") and itemLink then
        itemName = itemLink:match("%[(.-)%]")
    end
    if (not itemName or itemName == "") and itemID and C_Item.GetItemInfo then
        itemName = C_Item.GetItemInfo(itemID)
    end
    if not itemIcon and itemID and C_Item.GetItemIconByID then
        itemIcon = C_Item.GetItemIconByID(itemID)
    end

    return {
        itemID = itemID,
        itemLink = itemLink,
        name = itemName or "Unknown Item",
        icon = itemIcon,
        quality = itemQuality or 1,
    }
end

local function QueuePendingPost(info, quantity, unitPrice, totalPrice, bid, buyout, isCommodity)
    if not info or not info.name then return end
    local normName, baseName = NormalizeName(info.name)
    local now = GetTime()
    -- Drop stale pending posts that never got an AUCTION_HOUSE_AUCTION_CREATED event
    for i = #pendingPosts, 1, -1 do
        if (now - (pendingPosts[i].queuedAt or 0)) > PENDING_POST_TTL then
            table.remove(pendingPosts, i)
        end
    end
    table.insert(pendingPosts, {
        itemID = info.itemID,
        itemLink = info.itemLink,
        name = info.name,
        normName = normName,
        baseName = baseName,
        icon = info.icon,
        quality = info.quality or 1,
        quantity = tonumber(quantity) or 1,
        unitPrice = tonumber(unitPrice) or 0,
        totalPrice = tonumber(totalPrice) or 0,
        bid = tonumber(bid) or 0,
        buyout = tonumber(buyout) or 0,
        isCommodity = isCommodity and true or false,
        postedAt = time(),
        queuedAt = now,
    })
end

local function InstallPostHooks()
    if hooksInstalled or not C_AuctionHouse then return end
    hooksInstalled = true

    if type(C_AuctionHouse.PostItem) == "function" then
        hooksecurefunc(C_AuctionHouse, "PostItem", function(item, _duration, quantity, bid, buyout)
            local info = ExtractItemLocationInfo(item)
            if not info then return end
            local qty = tonumber(quantity) or 1
            local total = (tonumber(buyout) and tonumber(buyout) > 0) and tonumber(buyout) or (tonumber(bid) or 0)
            local unit = qty > 0 and math.floor(total / qty + 0.5) or total
            QueuePendingPost(info, qty, unit, total, bid, buyout, false)
        end)
    end

    if type(C_AuctionHouse.PostCommodity) == "function" then
        hooksecurefunc(C_AuctionHouse, "PostCommodity", function(item, _duration, quantity, unitPrice)
            local info = ExtractItemLocationInfo(item)
            if not info then return end
            local qty = tonumber(quantity) or 1
            local unit = tonumber(unitPrice) or 0
            QueuePendingPost(info, qty, unit, unit * qty, 0, unit, true)
        end)
    end
end

local function OnAuctionCreated(auctionID)
    if not auctionID or IsSecret(auctionID) then return end
    local store = GetListingsStore()
    if not store then return end

    local now = GetTime()
    local post
    while #pendingPosts > 0 do
        local candidate = table.remove(pendingPosts, 1)
        if (now - (candidate.queuedAt or 0)) <= PENDING_POST_TTL then
            post = candidate
            break
        end
    end
    if not post then return end

    post.auctionID = auctionID
    post.queuedAt = nil

    -- Update existing record if auctionID already present
    for i, existing in ipairs(store) do
        if existing.auctionID == auctionID then
            store[i] = post
            return
        end
    end
    table.insert(store, post)
    PruneListings(store)
    if FL.UpdateDashboard then FL:UpdateDashboard() end
end

local function RemoveListingByID(auctionID)
    if not auctionID or IsSecret(auctionID) then return end
    local store = GetListingsStore()
    if not store then return end
    for i = #store, 1, -1 do
        if store[i].auctionID == auctionID then
            table.remove(store, i)
            break
        end
    end
end

local function SyncOwnedAuctions()
    if not C_AuctionHouse or type(C_AuctionHouse.GetOwnedAuctions) ~= "function" then return end
    local ok, ownedList = pcall(C_AuctionHouse.GetOwnedAuctions)
    if not ok or type(ownedList) ~= "table" then return end

    local store = GetListingsStore()
    if not store then return end

    local byID = {}
    for _, existing in ipairs(store) do
        if existing.auctionID then
            byID[existing.auctionID] = existing
        end
    end

    local activeStatus = (Enum and Enum.AuctionStatus and Enum.AuctionStatus.Active) or 0
    local now = time()
    local rebuilt = {}
    local seenIDs = {}

    for _, owned in ipairs(ownedList) do
        if owned and owned.status == activeStatus and owned.auctionID then
            seenIDs[owned.auctionID] = true
            local prev = byID[owned.auctionID]
            local itemKey = owned.itemKey
            local itemID = itemKey and itemKey.itemID or (prev and prev.itemID)
            local keyInfo = (itemKey and C_AuctionHouse.GetItemKeyInfo) and C_AuctionHouse.GetItemKeyInfo(itemKey) or nil

            local itemLink = owned.itemLink or (prev and prev.itemLink)
            local itemName = (keyInfo and keyInfo.itemName) or (prev and prev.name)
            local icon = (keyInfo and keyInfo.iconFileID) or (prev and prev.icon)
            local quality = (keyInfo and keyInfo.quality) or (prev and prev.quality) or 1
            local isCommodity = (keyInfo and keyInfo.isCommodity) or (prev and prev.isCommodity) or false

            if (not itemName or itemName == "") and itemLink then
                itemName = itemLink:match("%[(.-)%]")
            end
            if (not itemName or not icon) and itemID and C_Item and C_Item.GetItemInfo then
                local gName, gLink, gQual, _, _, _, _, _, _, gIcon = C_Item.GetItemInfo(itemID)
                itemName = itemName or gName
                itemLink = itemLink or gLink
                quality = gQual or quality
                icon = icon or gIcon
            end
            if not icon and itemID and C_Item and C_Item.GetItemIconByID then
                icon = C_Item.GetItemIconByID(itemID)
            end

            local qty = tonumber(owned.quantity) or 1
            local buyout = tonumber(owned.buyoutAmount) or 0
            local bid = tonumber(owned.bidAmount) or 0
            local unitPrice, totalPrice
            if isCommodity then
                unitPrice = buyout > 0 and buyout or (prev and prev.unitPrice or 0)
                totalPrice = unitPrice * qty
            else
                totalPrice = buyout > 0 and buyout or (bid > 0 and bid or (prev and prev.totalPrice or 0))
                unitPrice = qty > 0 and math.floor(totalPrice / qty + 0.5) or totalPrice
            end

            local normName, baseName = NormalizeName(itemName or "")
            table.insert(rebuilt, {
                auctionID = owned.auctionID,
                itemID = itemID,
                itemLink = itemLink,
                name = itemName or ("Item #" .. tostring(itemID or "?")),
                normName = normName,
                baseName = baseName,
                icon = icon,
                quality = quality,
                quantity = qty,
                unitPrice = unitPrice,
                totalPrice = totalPrice,
                bid = bid,
                buyout = buyout,
                isCommodity = isCommodity,
                postedAt = (prev and prev.postedAt) or now,
            })
        end
    end

    -- Keep freshly posted listings (<15s) that might not yet be in the snapshot
    for _, existing in ipairs(store) do
        if existing.auctionID and not seenIDs[existing.auctionID] and (now - (existing.postedAt or 0)) < 15 then
            table.insert(rebuilt, existing)
        end
    end

    local realm, player = GetCharKey()
    if realm and player and ForeverLiquidDB and ForeverLiquidDB.ahListings and ForeverLiquidDB.ahListings[realm] then
        ForeverLiquidDB.ahListings[realm][player] = rebuilt
        PruneListings(rebuilt)
    end
    if FL.UpdateDashboard then FL:UpdateDashboard() end
end

-------------------------------------------------------------------------------
-- 2. Live Sale Detection & Matching
-------------------------------------------------------------------------------
local function FindAndConsumeListing(auctionID, normName, baseName)
    local store = GetListingsStore()
    if not store or #store == 0 then return nil end

    -- 1. Exact auctionID match
    if auctionID then
        for i, listing in ipairs(store) do
            if listing.auctionID == auctionID then
                if not listing.isCommodity then
                    table.remove(store, i)
                end
                return listing
            end
        end
    end

    -- 2. FIFO exact normalized name match
    if normName and normName ~= "" then
        for i, listing in ipairs(store) do
            if listing.normName == normName then
                if not listing.isCommodity then
                    table.remove(store, i)
                end
                return listing
            end
        end
    end

    -- 3. FIFO base name match (handles suffix display differences)
    if baseName and baseName ~= "" then
        for i, listing in ipairs(store) do
            if listing.baseName == baseName then
                if not listing.isCommodity then
                    table.remove(store, i)
                end
                return listing
            end
        end
    end

    return nil
end

local function RecordAuctionSale(rawItemName, auctionID, sourceTag)
    if not rawItemName or type(rawItemName) ~= "string" or IsSecret(rawItemName) then return end
    local cleanName = rawItemName:gsub("|c%x%x%x%x%x%x%x%x", ""):gsub("|cn[^|]+|", ""):gsub("|r", ""):gsub("[%[%]]", "")
    cleanName = cleanName:match("^%s*(.-)%s*$") or cleanName
    if cleanName == "" then return end

    local normName, baseName = NormalizeName(cleanName)
    local nowGt = GetTime()

    -- Deduplicate if both AUCTION_HOUSE_SHOW_FORMATTED_NOTIFICATION and CHAT_MSG_SYSTEM fire for the same sale
    if sourceTag == "EVENT" then
        lastEventSoldAt[normName] = nowGt
    elseif sourceTag == "CHAT" then
        local lastAt = lastEventSoldAt[normName]
        if lastAt and (nowGt - lastAt) < 0.75 then
            return
        end
    end

    local listing = FindAndConsumeListing(auctionID, normName, baseName)

    local itemID, itemLink, icon, quality, quantity
    local grossPrice, unitPrice = 0, 0
    local isCommodity = false
    local priceSource = "UNKNOWN"

    if listing then
        itemID = listing.itemID
        itemLink = listing.itemLink
        icon = listing.icon
        quality = listing.quality or 1
        quantity = listing.quantity or 1
        unitPrice = listing.unitPrice or 0
        grossPrice = listing.totalPrice or 0
        isCommodity = listing.isCommodity and true or false
        priceSource = grossPrice > 0 and "LISTED" or "UNKNOWN"
    else
        quantity = 1
        quality = 1
        if C_Item and C_Item.GetItemInfo then
            local gName, gLink, gQual, _, _, _, _, _, _, gIcon = C_Item.GetItemInfo(cleanName)
            if gLink then
                itemLink = gLink
                quality = gQual or 1
                icon = gIcon
                itemID = tonumber(gLink:match("item:(%d+)"))
            elseif gName then
                quality = gQual or 1
                icon = gIcon
            end
        end
        if itemID and FL.GetMarketItemPrice then
            local mNet, _, _, _, _, mRaw = FL:GetMarketItemPrice(itemID, itemLink)
            local est = mRaw or mNet
            if est and est > 0 then
                grossPrice = est
                unitPrice = est
                priceSource = "EST"
            end
        end
    end

    local saleEntry = {
        id = tostring(time()) .. "_" .. tostring(math.random(1000, 9999)),
        auctionID = auctionID,
        itemID = itemID,
        itemLink = itemLink,
        name = (listing and listing.name) or cleanName,
        normName = normName,
        baseName = baseName,
        icon = icon or 133784,
        quality = quality or 1,
        quantity = quantity or 1,
        unitPrice = unitPrice,
        grossPrice = grossPrice,
        netPrice = CalcNetPrice(grossPrice),
        isCommodity = isCommodity,
        priceSource = priceSource, -- "LISTED", "MAIL", "EST", "UNKNOWN"
        confirmed = false,
        buyer = nil,
        soldAt = time(),
    }

    FL.session.ahSales = FL.session.ahSales or {}
    table.insert(FL.session.ahSales, 1, saleEntry)
    while #FL.session.ahSales > MAX_SESSION_SALES do
        table.remove(FL.session.ahSales)
    end

    FL:RecalculateAHSalesTotals()

    if FL.SpawnAHSaleToast then
        FL:SpawnAHSaleToast(saleEntry)
    end
    if FL.UpdateDashboard then
        FL:UpdateDashboard()
    end
end

-------------------------------------------------------------------------------
-- 3. Mailbox Auto-Reconciliation (Exact Payout & Buyer Confirmation)
-------------------------------------------------------------------------------
local function ReconcileFromMailbox()
    if not GetInboxNumItems or not GetInboxInvoiceInfo then return end
    local sales = FL.session and FL.session.ahSales
    if not sales or #sales == 0 then return end

    local numMail = GetInboxNumItems() or 0
    if numMail <= 0 then return end

    local now = time()
    local updatedAny = false
    for i = 1, numMail do
        local invoiceType, itemName, playerName, bid, buyout, deposit, consignment, _moneyDelay, _etaHour, _etaMin, count = GetInboxInvoiceInfo(i)
        if not IsSecret(invoiceType)
            and (invoiceType == "seller" or invoiceType == "seller_temp_invoice")
            and itemName and not IsSecret(itemName)
            and not IsSecret(playerName)
            and not IsSecret(bid)
            and not IsSecret(buyout)
            and not IsSecret(deposit)
            and not IsSecret(consignment)
            and not IsSecret(count)
        then
            local gross = (bid and bid > 0) and bid or (buyout or 0)
            local cut = consignment or 0
            local net = math.max(0, gross - cut)
            local qty = (count and count > 0) and count or 1
            local daysLeft = GetInboxHeaderInfo and select(7, GetInboxHeaderInfo(i)) or 0
            if IsSecret(daysLeft) or type(daysLeft) ~= "number" then daysLeft = 0 end
            local expiryBucket = math.floor((now + daysLeft * 86400) / 3600)
            local mailKey = string.format("%s|%s|%s|%d|%d|%d", tostring(invoiceType), itemName, tostring(playerName or ""), qty, gross, expiryBucket)

            if not reconciledMailKeys[mailKey] then
                local normName, baseName = NormalizeName(itemName)
                -- Match oldest unconfirmed session sale for this item
                local target
                for sIdx = #sales, 1, -1 do
                    local s = sales[sIdx]
                    if not s.confirmed and (s.normName == normName or (baseName ~= "" and s.baseName == baseName)) then
                        target = s
                        break
                    end
                end
                if target then
                    reconciledMailKeys[mailKey] = true
                    target.grossPrice = gross
                    target.netPrice = net
                    target.quantity = qty
                    target.unitPrice = qty > 0 and math.floor(gross / qty + 0.5) or gross
                    target.buyer = playerName
                    target.deposit = deposit
                    target.consignment = cut
                    target.priceSource = "MAIL"
                    target.confirmed = true
                    updatedAny = true
                end
            end
        end
    end

    if updatedAny then
        FL:RecalculateAHSalesTotals()
        if FL.UpdateDashboard then FL:UpdateDashboard() end
    end
end

-------------------------------------------------------------------------------
-- 4. Tab 5 UI: "AH Sales" Dashboard View
-------------------------------------------------------------------------------
function FL:BuildAHSalesTab(ahFrame)
    if not ahFrame or ahFrame.built then return end
    ahFrame.built = true

    local theme = self:GetActiveTheme()
    local BACKDROP_PIXEL = FL.BACKDROP_PIXEL or "Interface\\Buttons\\WHITE8X8"
    local FONT_MAIN = FL.FONT_MAIN
    local FONT_HEADER = FL.FONT_HEADER or FONT_MAIN

    -- Summary Card (Top)
    local summaryCard = CreateFrame("Frame", nil, ahFrame, "BackdropTemplate")
    summaryCard:SetPoint("TOPLEFT", ahFrame, "TOPLEFT", 0, 0)
    summaryCard:SetPoint("TOPRIGHT", ahFrame, "TOPRIGHT", 0, 0)
    summaryCard:SetHeight(48)

    local sumBg = summaryCard:CreateTexture(nil, "BACKGROUND")
    sumBg:SetAllPoints(true)
    sumBg:SetTexture(BACKDROP_PIXEL)
    sumBg:SetVertexColor(theme.cardBg.r, theme.cardBg.g, theme.cardBg.b, 0.92)
    summaryCard.bg = sumBg
    FL.CreatePixelBorder(summaryCard, theme.cardBorder)
    ahFrame.summaryCard = summaryCard

    local sumHeader = summaryCard:CreateFontString(nil, "OVERLAY")
    sumHeader:SetFont(FONT_HEADER, 11, "OUTLINE")
    sumHeader:SetPoint("TOPLEFT", summaryCard, "TOPLEFT", 8, -6)
    sumHeader:SetText(theme.accent.hex .. "AH SALES THIS SESSION|r")
    ahFrame.sumHeader = sumHeader

    local sumSub = summaryCard:CreateFontString(nil, "OVERLAY")
    sumSub:SetFont(FONT_MAIN, 9, "OUTLINE")
    sumSub:SetPoint("BOTTOMLEFT", summaryCard, "BOTTOMLEFT", 8, 7)
    sumSub:SetTextColor(0.65, 0.75, 0.70)
    ahFrame.sumSub = sumSub

    local sumTotal = summaryCard:CreateFontString(nil, "OVERLAY")
    sumTotal:SetFont(FONT_HEADER, 13, "OUTLINE")
    sumTotal:SetPoint("TOPRIGHT", summaryCard, "TOPRIGHT", -54, -6)
    sumTotal:SetJustifyH("RIGHT")
    ahFrame.sumTotal = sumTotal

    local sumGross = summaryCard:CreateFontString(nil, "OVERLAY")
    sumGross:SetFont(FONT_MAIN, 8.5, "OUTLINE")
    sumGross:SetPoint("BOTTOMRIGHT", summaryCard, "BOTTOMRIGHT", -54, 7)
    sumGross:SetJustifyH("RIGHT")
    sumGross:SetTextColor(0.60, 0.70, 0.65)
    ahFrame.sumGross = sumGross

    local clearBtn = CreateFrame("Button", nil, summaryCard)
    clearBtn:SetSize(42, 20)
    clearBtn:SetPoint("RIGHT", summaryCard, "RIGHT", -6, 0)
    local clearBg = clearBtn:CreateTexture(nil, "BACKGROUND")
    clearBg:SetAllPoints(true)
    clearBg:SetTexture(BACKDROP_PIXEL)
    clearBg:SetVertexColor(0.08, 0.03, 0.04, 0.9)
    clearBtn.bg = clearBg
    FL.CreatePixelBorder(clearBtn, { r = 0.75, g = 0.20, b = 0.25, a = 0.7 })
    local clearTxt = clearBtn:CreateFontString(nil, "OVERLAY")
    clearTxt:SetFont(FONT_MAIN, 8.5, "OUTLINE")
    clearTxt:SetPoint("CENTER", clearBtn, "CENTER", 0, 0)
    clearTxt:SetText("|cffff6677Clear|r")
    clearBtn:SetScript("OnClick", function()
        FL:ClearAHSales()
        PlaySound(SOUNDKIT.U_CHAT_SCROLL_BUTTON)
    end)
    clearBtn:SetScript("OnEnter", function(self)
        self.bg:SetVertexColor(0.22, 0.05, 0.08, 0.95)
        GameTooltip:SetOwner(self, "ANCHOR_TOP")
        GameTooltip:AddLine("Clear AH Sales List", 1, 0.4, 0.5)
        GameTooltip:AddLine("Clears only this AH Sales tab. Your active AH listings & main session stats stay intact.", 0.7, 0.7, 0.7, true)
        GameTooltip:Show()
    end)
    clearBtn:SetScript("OnLeave", function(self)
        self.bg:SetVertexColor(0.08, 0.03, 0.04, 0.9)
        GameTooltip:Hide()
    end)
    ahFrame.clearBtn = clearBtn

    -- Scrollable Sales Feed
    local scroll = CreateFrame("ScrollFrame", "ForeverLiquidAHSalesScroll", ahFrame, "UIPanelScrollFrameTemplate")
    scroll:SetPoint("TOPLEFT", ahFrame, "TOPLEFT", 0, -54)
    scroll:SetPoint("BOTTOMRIGHT", ahFrame, "BOTTOMRIGHT", -16, 20)
    if FL.SkinNeonScrollbar then FL.SkinNeonScrollbar(scroll, theme) end
    if FL.EnableScrollFrameMouseWheel then FL.EnableScrollFrameMouseWheel(scroll) end
    ahFrame.scroll = scroll

    local content = CreateFrame("Frame", nil, scroll)
    content:SetSize(395, 220)
    scroll:SetScrollChild(content)
    ahFrame.content = content
    ahFrame.rows = {}

    local emptyText = content:CreateFontString(nil, "OVERLAY")
    emptyText:SetFont(FONT_MAIN, 10, "")
    emptyText:SetPoint("TOP", content, "TOP", 0, -32)
    emptyText:SetWidth(365)
    emptyText:SetJustifyH("CENTER")
    emptyText:SetWordWrap(true)
    emptyText:SetTextColor(0.60, 0.70, 0.65)
    ahFrame.emptyText = emptyText

    local footerText = ahFrame:CreateFontString(nil, "OVERLAY")
    footerText:SetFont(FONT_MAIN, 8.5, "OUTLINE")
    footerText:SetPoint("BOTTOMLEFT", ahFrame, "BOTTOMLEFT", 2, 3)
    footerText:SetPoint("BOTTOMRIGHT", ahFrame, "BOTTOMRIGHT", -2, 3)
    footerText:SetJustifyH("LEFT")
    footerText:SetTextColor(0.50, 0.60, 0.55)
    footerText:SetText("Separate from Session Gold  •  Shift-Click to link  •  Alt+Right-Click row to remove")
    ahFrame.footerText = footerText
end

function FL:UpdateAHSalesTab(ahFrame)
    if not ahFrame then return end
    if not ahFrame.built then
        self:BuildAHSalesTab(ahFrame)
    end

    local theme = self:GetActiveTheme()
    local profile = ForeverLiquidDB and ForeverLiquidDB.profile
    local deduct = not profile or profile.ahDeductCut ~= false
    local BACKDROP_PIXEL = FL.BACKDROP_PIXEL or "Interface\\Buttons\\WHITE8X8"
    local FONT_MAIN = FL.FONT_MAIN
    local GetQualityColor = FL.GetQualityColor

    if ahFrame.summaryCard then
        ahFrame.summaryCard.bg:SetVertexColor(theme.cardBg.r, theme.cardBg.g, theme.cardBg.b, 0.92)
        if ahFrame.summaryCard.SetBorderColor then
            ahFrame.summaryCard:SetBorderColor(theme.cardBorder.r, theme.cardBorder.g, theme.cardBorder.b, theme.cardBorder.a or 0.45)
        end
    end
    if FL.SkinNeonScrollbar and ahFrame.scroll then
        FL.SkinNeonScrollbar(ahFrame.scroll, theme)
    end

    self:RecalculateAHSalesTotals()
    local sales = self.session.ahSales or {}
    local store = GetListingsStore() or {}
    local count = #sales
    local primaryTotal = deduct and (self.session.ahSalesNet or 0) or (self.session.ahSalesGross or 0)

    ahFrame.sumHeader:SetText(theme.accent.hex .. "AH SALES THIS SESSION|r")
    ahFrame.sumSub:SetText(string.format("|cffffffff%d|r Sold   •   |cffffffff%d|r Active Tracked", count, #store))
    ahFrame.sumTotal:SetText(primaryTotal > 0 and ("|cff00ff7f+" .. FL.FormatMoney(primaryTotal, true) .. "|r") or FL.FormatMoney(0, true))

    if deduct then
        ahFrame.sumGross:SetText(string.format("Net (-5%% cut)  •  Gross: %s", FL.FormatMoney(self.session.ahSalesGross or 0, true)))
    else
        ahFrame.sumGross:SetText(string.format("Gross  •  Net (-5%%): %s", FL.FormatMoney(self.session.ahSalesNet or 0, true)))
    end

    if count == 0 then
        ahFrame.emptyText:SetText(string.format(
            "No AH sales recorded this session yet.\n\nItems you post are remembered automatically — visit your AH |cffffffffAuctions|r tab once to snapshot existing listings.\n\nTry %s/fl ahsales test|r to preview.",
            theme.accent.hex
        ))
        ahFrame.emptyText:Show()
    else
        ahFrame.emptyText:Hide()
    end

    local ROW_H = 26
    ahFrame.content:SetHeight(math.max(180, count * ROW_H + 6))

    local maxRows = math.max(count, #ahFrame.rows)
    for i = 1, maxRows do
        local sale = sales[i]
        local row = ahFrame.rows[i]
        if sale then
            if not row then
                row = CreateFrame("Button", nil, ahFrame.content)
                row:SetSize(392, ROW_H - 2)
                row:SetPoint("TOPLEFT", ahFrame.content, "TOPLEFT", 2, -((i - 1) * ROW_H))

                local rBg = row:CreateTexture(nil, "BACKGROUND")
                rBg:SetAllPoints(true)
                rBg:SetTexture(BACKDROP_PIXEL)
                rBg:SetVertexColor(0.03, 0.05, 0.04, 0.72)
                row.bg = rBg

                local iconFrame = CreateFrame("Frame", nil, row)
                iconFrame:SetSize(20, 20)
                iconFrame:SetPoint("LEFT", row, "LEFT", 3, 0)
                FL.CreatePixelBorder(iconFrame, { r = 0.6, g = 0.6, b = 0.6, a = 0.85 })
                row.iconFrame = iconFrame

                local icon = iconFrame:CreateTexture(nil, "ARTWORK")
                icon:SetPoint("TOPLEFT", iconFrame, "TOPLEFT", 1, -1)
                icon:SetPoint("BOTTOMRIGHT", iconFrame, "BOTTOMRIGHT", -1, 1)
                icon:SetTexCoord(0.08, 0.92, 0.08, 0.92)
                row.icon = icon

                local iconCount = iconFrame:CreateFontString(nil, "OVERLAY")
                iconCount:SetFont(FONT_MAIN, 8, "OUTLINE")
                iconCount:SetPoint("BOTTOMRIGHT", iconFrame, "BOTTOMRIGHT", -1, 1)
                iconCount:SetTextColor(1, 1, 1)
                row.iconCount = iconCount

                local timeText = row:CreateFontString(nil, "OVERLAY")
                timeText:SetFont(FONT_MAIN, 8.5, "OUTLINE")
                timeText:SetPoint("LEFT", iconFrame, "RIGHT", 6, 0)
                timeText:SetWidth(34)
                timeText:SetJustifyH("LEFT")
                timeText:SetTextColor(0.50, 0.60, 0.55)
                row.timeText = timeText

                local valText = row:CreateFontString(nil, "OVERLAY")
                valText:SetFont(FONT_MAIN, 9, "OUTLINE")
                valText:SetPoint("RIGHT", row, "RIGHT", -4, 0)
                valText:SetJustifyH("RIGHT")
                row.valText = valText

                local nameText = row:CreateFontString(nil, "OVERLAY")
                nameText:SetFont(FONT_MAIN, 9.5, "OUTLINE")
                nameText:SetPoint("LEFT", timeText, "RIGHT", 4, 0)
                nameText:SetPoint("RIGHT", row, "RIGHT", -104, 0)
                nameText:SetJustifyH("LEFT")
                nameText:SetWordWrap(false)
                row.nameText = nameText

                ahFrame.rows[i] = row
            end

            row.icon:SetTexture(sale.icon or 133784)
            local qColor = GetQualityColor and GetQualityColor(sale.quality) or { r = 1, g = 1, b = 1, hex = "|cffffffff" }
            if row.iconFrame and row.iconFrame.SetBorderColor then
                row.iconFrame:SetBorderColor(qColor.r, qColor.g, qColor.b, 0.85)
            end

            if sale.quantity and sale.quantity > 1 then
                row.iconCount:SetText(tostring(sale.quantity))
                row.iconCount:Show()
            else
                row.iconCount:Hide()
            end

            row.timeText:SetText(date("%H:%M", sale.soldAt or time()))

            local qtyStr = (sale.quantity and sale.quantity > 1) and string.format(" |cffffffffx%d|r", sale.quantity) or ""
            row.nameText:SetText(string.format("%s%s|r%s", qColor.hex, sale.name or "Item", qtyStr))

            local dispVal = deduct and (sale.netPrice or 0) or (sale.grossPrice or 0)
            local badge = ""
            if sale.confirmed then
                badge = " |cff00ff7f[✓]|r"
            elseif sale.priceSource == "EST" then
                badge = " |cff00ccff[EST]|r"
            elseif sale.isCommodity then
                badge = " |cffffd700[STK]|r"
            end

            if dispVal > 0 then
                row.valText:SetText(FL.FormatMoney(dispVal, true) .. badge)
            else
                row.valText:SetText("|cff808080—|r")
            end

            row:RegisterForClicks("LeftButtonUp", "RightButtonUp")
            row:EnableMouseWheel(true)
            row:SetScript("OnMouseWheel", function(_self, delta)
                if ahFrame.scroll and ahFrame.scroll:GetScript("OnMouseWheel") then
                    ahFrame.scroll:GetScript("OnMouseWheel")(ahFrame.scroll, delta)
                end
            end)
            row:SetScript("OnClick", function(_self, button)
                if button == "RightButton" and (IsAltKeyDown() or IsControlKeyDown()) then
                    FL:RemoveAHSale(i)
                    PlaySound(SOUNDKIT.IG_MAINMENU_CLOSE)
                    return
                end
                if (IsModifiedClick and IsModifiedClick("CHATLINK")) or IsShiftKeyDown() then
                    if sale.itemLink and ChatEdit_InsertLink then
                        ChatEdit_InsertLink(sale.itemLink)
                    end
                elseif (IsModifiedClick and IsModifiedClick("DRESSUP")) or IsControlKeyDown() then
                    if sale.itemLink and DressUpItemLink then
                        DressUpItemLink(sale.itemLink)
                    end
                end
            end)
            row:SetScript("OnEnter", function(self)
                if self.bg then self.bg:SetVertexColor(0.06, 0.12, 0.08, 0.92) end
                GameTooltip:SetOwner(self, "ANCHOR_RIGHT")
                local shown = false
                if sale.itemLink and sale.itemLink:find("|Hitem:") then
                    shown = pcall(GameTooltip.SetHyperlink, GameTooltip, sale.itemLink)
                end
                if not shown and sale.itemID then
                    shown = pcall(GameTooltip.SetHyperlink, GameTooltip, "item:" .. tostring(sale.itemID))
                end
                if not shown then
                    GameTooltip:SetText(sale.name or "Auction Item", qColor.r, qColor.g, qColor.b)
                end

                GameTooltip:AddLine(" ")
                GameTooltip:AddDoubleLine("Sold At:", date("%b %d, %H:%M:%S", sale.soldAt or time()), 0.7, 0.7, 0.7, 1, 1, 1)
                if sale.quantity and sale.quantity > 1 then
                    GameTooltip:AddDoubleLine("Quantity:", tostring(sale.quantity), 0.7, 0.7, 0.7, 1, 1, 1)
                end
                if (sale.grossPrice or 0) > 0 then
                    GameTooltip:AddDoubleLine("Gross Sale:", FL.FormatMoney(sale.grossPrice, false), 0.7, 0.7, 0.7, 1, 1, 1)
                    GameTooltip:AddDoubleLine("Net Payout (-5% AH cut):", FL.FormatMoney(sale.netPrice, false), 0.7, 0.7, 0.7, 0, 1, 0.5)
                    if (sale.quantity or 1) > 1 and (sale.unitPrice or 0) > 0 then
                        GameTooltip:AddDoubleLine("Unit Price:", FL.FormatMoney(sale.unitPrice, true), 0.7, 0.7, 0.7, 0.9, 0.9, 0.9)
                    end
                else
                    GameTooltip:AddLine("|cff999999Price unknown (listed before AH snapshot). Open mailbox to confirm.|r", 1, 1, 1, true)
                end

                local srcLabel = "Recorded when posted"
                if sale.confirmed then
                    srcLabel = "|cff00ff7fConfirmed from Mailbox|r"
                elseif sale.priceSource == "EST" then
                    srcLabel = "|cff00ccffEstimated via ForeverMarket|r"
                elseif sale.isCommodity then
                    srcLabel = "|cffffd700Listed Commodity Stack (exact qty confirms at mail)|r"
                elseif sale.priceSource == "UNKNOWN" then
                    srcLabel = "|cff888888Not in active listings ledger|r"
                end
                GameTooltip:AddDoubleLine("Price Source:", srcLabel, 0.7, 0.7, 0.7, 1, 1, 1)
                if sale.buyer and sale.buyer ~= "" then
                    GameTooltip:AddDoubleLine("Buyer:", sale.buyer, 0.7, 0.7, 0.7, 1, 0.85, 0.2)
                end
                GameTooltip:AddLine(" ")
                GameTooltip:AddLine("|cff607065Alt + Right-Click to remove entry|r")
                GameTooltip:Show()
            end)
            row:SetScript("OnLeave", function(self)
                if self.bg then self.bg:SetVertexColor(0.03, 0.05, 0.04, 0.72) end
                GameTooltip:Hide()
            end)
            row:Show()
        elseif row then
            row:Hide()
        end
    end
end

function FL:SimulateAHSale()
    local demo = {
        id = "sim_" .. tostring(time()) .. "_" .. tostring(math.random(100, 999)),
        itemID = 14047,
        itemLink = "|cffffffff|Hitem:14047::::::::60:::::::|h[Runecloth]|h|r",
        name = "Runecloth",
        normName = "runecloth",
        baseName = "runecloth",
        icon = 132903,
        quality = 1,
        quantity = 20,
        unitPrice = 1500,
        grossPrice = 30000,
        netPrice = CalcNetPrice(30000),
        isCommodity = false,
        priceSource = "LISTED",
        confirmed = false,
        soldAt = time(),
    }
    FL.session.ahSales = FL.session.ahSales or {}
    table.insert(FL.session.ahSales, 1, demo)
    self:RecalculateAHSalesTotals()
    if self.SpawnAHSaleToast then self:SpawnAHSaleToast(demo) end
    if self.UpdateDashboard then self:UpdateDashboard() end
    Say("Simulated AH sale added (Runecloth x20 for " .. FL.FormatMoney(demo.netPrice, true) .. " net). Check Tab 5 (AH Sales)!")
end

-------------------------------------------------------------------------------
-- 5. Slash Command Extension (/fl ahsales)
-------------------------------------------------------------------------------
local prevSlash = SlashCmdList and SlashCmdList["FOREVERLIQUID"]
if SlashCmdList then
    SlashCmdList["FOREVERLIQUID"] = function(msg)
        local m = (msg or ""):match("^%s*(.-)%s*$") or ""
        local cmd, arg = m:match("^(%S+)%s*(.*)$")
        cmd = cmd and cmd:lower() or ""
        arg = arg and arg:lower() or ""

        if cmd == "ahsales" or cmd == "ah" then
            if arg == "test" or arg == "sim" then
                FL:SimulateAHSale()
            elseif arg == "clear" or arg == "reset" then
                FL:ClearAHSales()
                Say("Session AH Sales cleared.")
            elseif arg == "toast" then
                local p = ForeverLiquidDB and ForeverLiquidDB.profile
                if p then
                    p.showAHSaleToasts = (p.showAHSaleToasts == false)
                    Say("AH Sale Toasts: " .. (p.showAHSaleToasts and "|cff00ff7fENABLED|r" or "|cffff3366DISABLED|r") .. ".")
                end
            else
                if not FL.Dashboard then FL:CreateDashboard() end
                if FL.Dashboard and not FL.Dashboard:IsShown() then
                    FL:ToggleDashboard()
                end
                FL:SetDashboardTab(5)
            end
        elseif prevSlash then
            prevSlash(msg)
            if cmd == "help" then
                local a = FL:GetActiveTheme().accent.hex
                print(string.format("  %s/fl ahsales [test|clear|toast]|r  -  Open AH Sales tab, test toast, or clear list", a))
            end
        end
    end
end

-------------------------------------------------------------------------------
-- 6. Event Dispatcher
-------------------------------------------------------------------------------
local soldChatPattern
do
    local tmpl = ERR_AUCTION_SOLD_S or "A buyer has been found for your auction of %s."
    local escaped = tmpl:gsub("([%(%)%.%%%+%-%*%?%[%]%^%$])", "%%%1")
    soldChatPattern = "^" .. escaped:gsub("%%%%s", "(.+)") .. "$"
end

local ahEventFrame = CreateFrame("Frame")
local function SafeReg(ev)
    pcall(ahEventFrame.RegisterEvent, ahEventFrame, ev)
end

SafeReg("PLAYER_LOGIN")
SafeReg("AUCTION_HOUSE_SHOW")
SafeReg("AUCTION_HOUSE_AUCTION_CREATED")
SafeReg("AUCTION_HOUSE_POST_ERROR")
SafeReg("AUCTION_CANCELED")
SafeReg("AUCTION_HOUSE_AUCTIONS_EXPIRED")
SafeReg("OWNED_AUCTIONS_UPDATED")
SafeReg("AUCTION_HOUSE_SHOW_FORMATTED_NOTIFICATION")
SafeReg("CHAT_MSG_SYSTEM")
SafeReg("MAIL_INBOX_UPDATE")

ahEventFrame:SetScript("OnEvent", function(_self, event, ...)
    if event == "PLAYER_LOGIN" then
        InstallPostHooks()
        FL:RecalculateAHSalesTotals()
    elseif event == "AUCTION_HOUSE_SHOW" then
        InstallPostHooks()
    elseif event == "AUCTION_HOUSE_AUCTION_CREATED" then
        local auctionID = ...
        OnAuctionCreated(auctionID)
    elseif event == "AUCTION_HOUSE_POST_ERROR" then
        if #pendingPosts > 0 then
            table.remove(pendingPosts, 1)
        end
    elseif event == "AUCTION_CANCELED" or event == "AUCTION_HOUSE_AUCTIONS_EXPIRED" then
        local auctionID = ...
        RemoveListingByID(auctionID)
    elseif event == "OWNED_AUCTIONS_UPDATED" then
        SyncOwnedAuctions()
    elseif event == "AUCTION_HOUSE_SHOW_FORMATTED_NOTIFICATION" then
        local notification, text, auctionID = ...
        local soldEnum = (Enum and Enum.AuctionHouseNotification and Enum.AuctionHouseNotification.AuctionSold) or 4
        if notification == soldEnum and text then
            RecordAuctionSale(text, auctionID, "EVENT")
        end
    elseif event == "CHAT_MSG_SYSTEM" then
        local msg = ...
        if msg and type(msg) == "string" and not IsSecret(msg) then
            local soldItem = msg:match(soldChatPattern)
            if soldItem then
                RecordAuctionSale(soldItem, nil, "CHAT")
            end
        end
    elseif event == "MAIL_INBOX_UPDATE" then
        ReconcileFromMailbox()
    end
end)
