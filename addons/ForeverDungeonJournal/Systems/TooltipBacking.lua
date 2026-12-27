-- The journal shows item tooltips in the game's own GameTooltip (so Pawn and
-- other tooltip addons work there). The default tooltip is slightly see-through,
-- which lets journal text and portraits show through it. While a tooltip is
-- opened from the journal, give it (and its comparison tooltips) a solid
-- dark backing; everywhere else it stays exactly as the game draws it.
local FDJ = _G.ForeverDungeonJournal_NS
if not FDJ then return end

local function OwnedByJournal(tooltip)
    if not tooltip or not tooltip.GetOwner then return false end
    local ok, owner = pcall(tooltip.GetOwner, tooltip)
    if not ok then return false end
    local journal, favourites = _G.ForeverDungeonJournalFrame, _G.ForeverDungeonJournalFavourites
    for _ = 1, 20 do
        if not owner or type(owner) ~= "table" or not owner.GetParent then return false end
        if owner == journal or owner == favourites then return true end
        owner = owner:GetParent()
    end
    return false
end

local tipState = setmetatable({}, { __mode = "k" })

local function GetTipState(tip)
    local s = tipState[tip]
    if not s then
        s = {}
        tipState[tip] = s
    end
    return s
end

local function Backing(tip)
    local state = GetTipState(tip)
    if not state.backing then
        local bg = tip:CreateTexture(nil, "BACKGROUND", nil, -8)
        bg:SetPoint("TOPLEFT", 3, -3)
        bg:SetPoint("BOTTOMRIGHT", -3, 3)
        bg:SetColorTexture(0.03, 0.03, 0.04, 1)
        bg:Hide()
        state.backing = bg
    end
    return state.backing
end

local function Update(tip)
    if not tip or not tip.CreateTexture then return end
    local fromJournal = OwnedByJournal(tip)
    -- Comparison tooltips belong to the main tooltip: follow its state.
    if not fromJournal and tip ~= GameTooltip and GameTooltip and GameTooltip:IsShown() then
        local mainState = tipState[GameTooltip]
        fromJournal = mainState and mainState.backing and mainState.backing:IsShown() or false
    end
    local state = tipState[tip]
    if fromJournal then Backing(tip):Show()
    elseif state and state.backing then state.backing:Hide() end
end

local function Hook(tip)
    if not tip or not tip.HookScript then return end
    local state = GetTipState(tip)
    if state.backingHooked then return end
    state.backingHooked = true
    pcall(tip.HookScript, tip, "OnShow", function(self) pcall(Update, self) end)
    pcall(tip.HookScript, tip, "OnSizeChanged", function(self) pcall(Update, self) end)
    pcall(tip.HookScript, tip, "OnHide", function(self)
        local st = tipState[self]
        if st and st.backing then st.backing:Hide() end
    end)
end

-- The game's own item comparison (ShoppingTooltip1/2) can pop up on its own
-- (for example with "always compare items" on). In the journal, comparison is
-- shown only while Shift is held, by the journal's own comparison tooltips,
-- so the game's are kept hidden while the item tooltip comes from the journal.
local function JournalOwnsMain()
    return GameTooltip and GameTooltip:IsShown() and OwnedByJournal(GameTooltip)
end

local function HideGameCompare()
    for _, name in ipairs({ "ShoppingTooltip1", "ShoppingTooltip2" }) do
        local tip = _G[name]
        if tip and tip:IsShown() then tip:Hide() end
    end
end

local function HookCompare()
    for _, name in ipairs({ "ShoppingTooltip1", "ShoppingTooltip2" }) do
        local tip = _G[name]
        if tip and tip.HookScript then
            local state = GetTipState(tip)
            if not state.compareHooked then
                state.compareHooked = true
                pcall(tip.HookScript, tip, "OnShow", function(self)
                    if JournalOwnsMain() then self:Hide() end
                end)
            end
        end
    end
    if GameTooltip and GameTooltip.HookScript then
        local state = GetTipState(GameTooltip)
        if not state.compareHooked then
            state.compareHooked = true
            pcall(GameTooltip.HookScript, GameTooltip, "OnUpdate", function(self)
                local st = tipState[self]
                if st and st.backing and st.backing:IsShown() then HideGameCompare() end
            end)
        end
    end
end

local f = CreateFrame("Frame")
f:RegisterEvent("PLAYER_LOGIN")
f:SetScript("OnEvent", function()
    for _, name in ipairs({ "GameTooltip", "ShoppingTooltip1", "ShoppingTooltip2" }) do
        Hook(_G[name])
    end
    pcall(HookCompare)
end)

-- The journal calls this right after filling its item tooltip, in case the
-- tooltip was already visible (OnShow does not fire again).
function FDJ.RefreshTooltipBacking()
    for _, name in ipairs({ "GameTooltip", "ShoppingTooltip1", "ShoppingTooltip2" }) do
        local tip = _G[name]
        if tip and tip:IsShown() then pcall(Update, tip) end
    end
end
