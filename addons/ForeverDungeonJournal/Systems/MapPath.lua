-- Static animated dungeon walkthrough paths (Wailing Caverns, Blackrock Depths)
-- Adapted from DungeonJournal 3.0.5 (safe static map overlays only; no instance position tracking)
local FDJ = _G.ForeverDungeonJournal_NS
if not FDJ then return end

FDJ.MAP_PATHS = FDJ.MAP_PATHS or {}
for name, floors in pairs({

    ["Wailing Caverns"] = {
        [1] = {
            { boss = "Lady Anacondra", pts = { 0.465008, 0.590079, 0.467048, 0.562748, 0.461581, 0.536264, 0.457896, 0.526558, 0.450331, 0.519539, 0.429051, 0.516718, 0.352852, 0.518125, 0.351056, 0.515369, 0.351056, 0.494439, 0.352852, 0.486163, 0.380734, 0.447156, 0.380734, 0.419294, 0.378842, 0.412358, 0.363038, 0.395504, 0.338945, 0.394231, 0.330551, 0.401169, 0.310079, 0.430028 } },
            { boss = "Lord Cobrahn", pts = { 0.310079, 0.430028, 0.338034, 0.380267, 0.338034, 0.364932, 0.336127, 0.362154, 0.322284, 0.362154, 0.308349, 0.371994, 0.281372, 0.399763, 0.270296, 0.417836, 0.268359, 0.424833, 0.262891, 0.429051, 0.249833, 0.447156, 0.234901, 0.458215, 0.227556, 0.461038, 0.169991, 0.459642, 0.143026, 0.419294, 0.116129, 0.391437, 0.107722, 0.370518, 0.096659, 0.325973, 0.096659, 0.321736, 0.100386, 0.313424, 0.111464, 0.305024, 0.122692, 0.310693, 0.130951, 0.321736, 0.132833, 0.327315, 0.137471, 0.349604, 0.137471, 0.370518, 0.143026, 0.383091, 0.147631, 0.385878, 0.164337, 0.385878, 0.172709, 0.369144, 0.177311, 0.346882, 0.177311, 0.309249, 0.166257, 0.259187, 0.164337, 0.254904, 0.155115, 0.247983, 0.143026, 0.246561, 0.091999, 0.271617, 0.058514, 0.307807, 0.051174, 0.327315, 0.051174, 0.352453, 0.058514, 0.369144, 0.076169, 0.390066, 0.081722, 0.401169, 0.084529, 0.412358, 0.085464, 0.447156, 0.101266, 0.486163, 0.104926, 0.505684, 0.111464, 0.516718, 0.132833, 0.519539, 0.148698, 0.536264, 0.155057, 0.570045 } },
            { boss = "Kresh", pts = { 0.155057, 0.570045, 0.149566, 0.566975, 0.147631, 0.558594, 0.141129, 0.547442, 0.136557, 0.518125, 0.141129, 0.498692, 0.156988, 0.470856, 0.176489, 0.458215, 0.241495, 0.456853, 0.247097, 0.454011, 0.260073, 0.441548, 0.273918, 0.409529, 0.279503, 0.391437, 0.287842, 0.378842, 0.315707, 0.362154, 0.327893, 0.360777, 0.344534, 0.353846, 0.385023, 0.350062 } },
            { boss = "Lord Pythas", pts = { 0.385023, 0.350062, 0.420628, 0.355218, 0.448585, 0.371994, 0.494946, 0.419294, 0.514479, 0.442967, 0.519075, 0.468006, 0.519075, 0.493074, 0.524618, 0.522378, 0.524618, 0.564183, 0.529254, 0.575205, 0.535716, 0.583689, 0.558013, 0.591923, 0.570189, 0.593391, 0.639731, 0.593391, 0.662051, 0.603193, 0.675032, 0.614289, 0.693654, 0.615629, 0.696498, 0.614289, 0.702985, 0.601783, 0.702985, 0.585073, 0.695557, 0.541853, 0.684348, 0.527917, 0.663914, 0.508415, 0.656508, 0.493074, 0.652723, 0.480595, 0.648118, 0.447156, 0.648118, 0.434509, 0.651837, 0.419294, 0.666745, 0.384425, 0.673263, 0.377418, 0.689986, 0.377418, 0.696498, 0.378842, 0.703833, 0.387238, 0.727036, 0.385878, 0.738232, 0.370518, 0.746508, 0.346882, 0.773438, 0.305024, 0.792928, 0.303627, 0.806924, 0.323136, 0.812485, 0.325973, 0.831949, 0.325973, 0.848777, 0.312002, 0.856074, 0.289054 } },
            { boss = "Skum", pts = { 0.856074, 0.289054, 0.853364, 0.366304, 0.858982, 0.398304, 0.858982, 0.430404, 0.847792, 0.459642, 0.825479, 0.493074, 0.799408, 0.518125, 0.792928, 0.527917, 0.790247, 0.536264, 0.790247, 0.544607, 0.797653, 0.571094, 0.808769, 0.583689, 0.827367, 0.593391, 0.848777, 0.637915, 0.892327, 0.665792, 0.903456, 0.682526, 0.912729, 0.700679, 0.930496, 0.756392, 0.932293, 0.788317, 0.927048, 0.792067 } },
            { boss = "Lord Serpentis", pts = { 0.927048, 0.792067, 0.906292, 0.792543, 0.893281, 0.775881, 0.882148, 0.773045, 0.870948, 0.781368, 0.858982, 0.800844, 0.854227, 0.805028, 0.836611, 0.806421, 0.832934, 0.805028, 0.829282, 0.799408, 0.817126, 0.770292, 0.814333, 0.767467, 0.805959, 0.767467, 0.797653, 0.773045, 0.781859, 0.796769, 0.765196, 0.832934, 0.758619, 0.838477, 0.714058, 0.841211, 0.693654, 0.869171, 0.689077, 0.870543, 0.651837, 0.869171, 0.645384, 0.863518, 0.641641, 0.856569, 0.621272, 0.838477, 0.601783, 0.807817, 0.560877, 0.785523, 0.547856, 0.775881, 0.538551, 0.759162, 0.533933, 0.720112, 0.535716, 0.628193, 0.540483, 0.605811, 0.545012, 0.596163, 0.615089, 0.535091 } },
            { boss = "Verdan the Everliving", pts = { 0.615089, 0.535091, 0.599815, 0.505684, 0.593391, 0.495868, 0.588773, 0.494439, 0.569247, 0.474949, 0.563689, 0.474949, 0.558013, 0.479172, 0.554359, 0.476323, 0.545012, 0.460092 } },
            { spot = "escort", note = "wcEscort", pts = { 0.545012, 0.460092, 0.533639, 0.451586, 0.495777, 0.398117, 0.470117, 0.378132, 0.432316, 0.356449, 0.407808, 0.353165, 0.394538, 0.361463, 0.373311, 0.423295, 0.380099, 0.458215, 0.345553, 0.491675, 0.343396, 0.499966, 0.358831, 0.516662, 0.373311, 0.521645, 0.454696, 0.521645, 0.459057, 0.545012 } },
            { boss = "Mutanus the Devourer", pts = { 0.459057, 0.545012, 0.457944, 0.538314, 0.441222, 0.521645, 0.426793, 0.518344, 0.355552, 0.518344, 0.353386, 0.499966, 0.372217, 0.448251, 0.371119, 0.404819, 0.366618, 0.398117, 0.333216, 0.396515, 0.307643, 0.414813, 0.291016, 0.418206, 0.284349, 0.418206, 0.267668, 0.399868, 0.267668, 0.366445, 0.278703, 0.329748, 0.311039, 0.324725, 0.319939, 0.299762, 0.353386, 0.268022, 0.374409, 0.259773, 0.378904, 0.249606, 0.375541, 0.219695, 0.343396, 0.201347, 0.337775, 0.184635, 0.336609, 0.144593, 0.348834, 0.129545 } },
        },
    },

    ["Blackrock Depths"] = {
        [1] = {
            { boss = "High Interrogator Gerstahn", pts = { 0.336609, 0.780062, 0.367931, 0.777425, 0.394077, 0.754082, 0.435787, 0.761848, 0.447979, 0.785271, 0.477415, 0.923449 } },
            { boss = "Houndmaster Grebmar", pts = { 0.477415, 0.923449, 0.479172, 0.954704, 0.487838, 0.962502, 0.498333, 0.957304, 0.513979, 0.918269, 0.519127, 0.886922, 0.508791, 0.845275, 0.479172, 0.803547, 0.465234, 0.764494, 0.453127, 0.639358, 0.473978, 0.589799, 0.491351, 0.574195, 0.533036, 0.568986 } },
            { boss = "Lord Roccor", pts = { 0.533036, 0.568986, 0.548754, 0.587113, 0.562637, 0.626248, 0.566019, 0.657541, 0.562637, 0.670511 } },
            { group = "ring", pts = { 0.562637, 0.670511, 0.557406, 0.683659, 0.531366, 0.707063, 0.512254, 0.712349, 0.508791, 0.683659, 0.514667, 0.638466 } },
            { to = 2, pts = { 0.514667, 0.638466, 0.514667, 0.638466 } },
            { boss = "Bael'Gar", note = "brdBaelgar", done = { 4024 }, pts = { 0.415598, 0.666122, 0.394747, 0.674808, 0.363679, 0.660942, 0.342861, 0.626167, 0.301399, 0.601276, 0.249409, 0.533759 } },
            { to = 2, pts = { 0.249409, 0.533759, 0.301399, 0.601276, 0.342861, 0.626167, 0.363679, 0.660942, 0.394747, 0.674808, 0.415598, 0.666122 } },
        },
        [2] = {
            { teleport = true, note = "brdTeleport", done = { 82062 }, pts = { 0.452608, 0.917826, 0.442697, 0.915295, 0.445211, 0.901549, 0.472424, 0.897175, 0.477143, 0.879844, 0.495575, 0.857401, 0.518624, 0.858447, 0.534297, 0.876782, 0.538949, 0.898196, 0.563744, 0.897962, 0.568376, 0.885146, 0.569464, 0.843293, 0.563744, 0.782569, 0.556371, 0.777425 } },
            { boss = "Lord Incendius", pts = { 0.573579, 0.618409, 0.578785, 0.606402, 0.575205, 0.582558, 0.564417, 0.599667 } },
            { boss = "Fineous Darkvire", pts = { 0.564719, 0.596163, 0.612121, 0.516154 } },
            { boss = "Warder Stilgiss", pts = { 0.612121, 0.516154, 0.624481, 0.517563, 0.642134, 0.531281, 0.653531, 0.550333, 0.653531, 0.559902, 0.650391, 0.575681, 0.641773, 0.586613, 0.595759, 0.598954, 0.587927, 0.607889, 0.587927, 0.637915, 0.603426, 0.660481 } },
            { spot = "vault", note = "brdVault", done = { 4123 }, pts = { 0.603426, 0.660481, 0.609894, 0.673434, 0.608042, 0.679644 } },
            { boss = "Pyromancer Loregrain", note = "brdPyromancer", done = { 3802 }, pts = { 0.608042, 0.679644, 0.590617, 0.652281, 0.564719, 0.642038, 0.551001, 0.650227, 0.529617, 0.693968, 0.535091, 0.709031, 0.556953, 0.722096, 0.562097, 0.738232, 0.569888, 0.923449, 0.553174, 0.945114 } },
            { to = 1, pts = { 0.553174, 0.945114, 0.569247, 0.921113, 0.567554, 0.904071, 0.561829, 0.898987, 0.544817, 0.898987, 0.529984, 0.924525, 0.498053, 0.942438, 0.486163, 0.935681, 0.466703, 0.900631, 0.416003, 0.899718, 0.416644, 0.886126, 0.416882, 0.918629, 0.424176, 0.933372, 0.420286, 0.952865 } },
            { boss = "General Angerforge", pts = { 0.420286, 0.952865, 0.424176, 0.933372, 0.416882, 0.918629, 0.418206, 0.889219, 0.414725, 0.885403, 0.415626, 0.897707, 0.427465, 0.900405, 0.442557, 0.871761, 0.459877, 0.863518, 0.473041, 0.822566, 0.465372, 0.795826, 0.426192, 0.740444, 0.414725, 0.737099, 0.396456, 0.745219, 0.386467, 0.759602, 0.381019, 0.787672, 0.360929, 0.789094, 0.363679, 0.815038, 0.350062, 0.816396, 0.348652, 0.823973, 0.356889, 0.832164, 0.363208, 0.826667 } },
            { boss = "Golem Lord Argelmach", pts = { 0.363208, 0.826667, 0.355935, 0.830724, 0.345927, 0.823238, 0.348652, 0.815686, 0.362791, 0.816396, 0.365573, 0.654321 } },
            { boss = "Hurley Blackbreath", pts = { 0.365573, 0.654321, 0.365781, 0.689542, 0.378461, 0.696366, 0.460092, 0.659472, 0.481032, 0.632054, 0.478791, 0.604081, 0.470067, 0.596525 } },
            { boss = "Ribbly Screwspigot", pts = { 0.470067, 0.596525, 0.483364, 0.588347 } },
            { boss = "Plugger Spazzring", note = "brdPlugger", pts = { 0.483364, 0.588347, 0.478231, 0.606772, 0.492488, 0.660125, 0.509285, 0.664262, 0.525696, 0.647178, 0.523414, 0.640268, 0.509751, 0.636191, 0.499793, 0.614305 } },
            { boss = "Phalanx", pts = { 0.499793, 0.614305, 0.521572, 0.630031 } },
            { boss = "Ambassador Flamelash", pts = { 0.521572, 0.630031, 0.535716, 0.612318, 0.538551, 0.575416, 0.514313, 0.533036, 0.514313, 0.516527, 0.540333, 0.491946 } },
            { boss = "The Seven", pts = { 0.540333, 0.491946, 0.530816, 0.465726, 0.490929, 0.411974, 0.488682, 0.401661, 0.508079, 0.378633, 0.514863, 0.348728, 0.514863, 0.333325, 0.496671, 0.310216, 0.496086, 0.294875, 0.525507, 0.254737, 0.539246, 0.245374 } },
            { boss = "Magmus", pts = { 0.539246, 0.245374, 0.577357, 0.234264, 0.613468, 0.174486, 0.628442, 0.163741, 0.629103, 0.151992, 0.708164, 0.149818, 0.707448, 0.070731, 0.738803, 0.084618, 0.736684, 0.127355, 0.797919, 0.118823 } },
            { boss = "Emperor Dagran Thaurissan", pts = { 0.797919, 0.118823, 0.898751, 0.118697 } },
            { boss = "Princess Moira Bronzebeard", pts = { 0.898751, 0.118697, 0.947527, 0.116034 } },
        },
    },
}) do FDJ.MAP_PATHS[name] = floors end

local SPEED = 0.055
local PAUSE = 0.9
local THICK = 3
local COLOR = { 1.00, 0.82, 0.10 }

local PATH_UI = {
    show = { enUS = "Show path", deDE = "Pfad zeigen", frFR = "Afficher le chemin", esES = "Mostrar camino", itIT = "Mostra percorso",
        ptBR = "Mostrar caminho", ruRU = "Показать путь", koKR = "경로 보기", zhCN = "显示路线", zhTW = "顯示路線" },
    hide = { enUS = "Hide path", deDE = "Pfad ausblenden", frFR = "Masquer le chemin", esES = "Ocultar camino", itIT = "Nascondi percorso",
        ptBR = "Ocultar caminho", ruRU = "Скрыть путь", koKR = "경로 숨기기", zhCN = "隐藏路线", zhTW = "隱藏路線" },
    speed = { enUS = "Speed %.1fx", deDE = "Tempo %.1fx", frFR = "Vitesse %.1fx", esES = "Velocidad %.1fx", itIT = "Velocità %.1fx",
        ptBR = "Velocidade %.1fx", ruRU = "Скорость %.1fx", koKR = "속도 %.1fx", zhCN = "速度 %.1fx", zhTW = "速度 %.1fx" },

    pause = { enUS = "Pause", deDE = "Pause", frFR = "Pause", esES = "Pausa", itIT = "Pausa",
        ptBR = "Pausar", ruRU = "Пауза", koKR = "일시정지", zhCN = "暂停", zhTW = "暫停" },
    play = { enUS = "Play", deDE = "Weiter", frFR = "Lecture", esES = "Seguir", itIT = "Avvia",
        ptBR = "Seguir", ruRU = "Пуск", koKR = "재생", zhCN = "继续", zhTW = "繼續" },
    rewind = { enUS = "Rewind", deDE = "Zurückspulen", frFR = "Rembobiner", esES = "Rebobinar", itIT = "Riavvolgi",
        ptBR = "Retroceder", ruRU = "Перемотка назад", koKR = "되감기", zhCN = "倒退", zhTW = "倒退" },
    slower = { enUS = "Slower", deDE = "Langsamer", frFR = "Plus lent", esES = "Más lento", itIT = "Più lento",
        ptBR = "Mais devagar", ruRU = "Медленнее", koKR = "느리게", zhCN = "减速", zhTW = "減速" },
    faster = { enUS = "Faster", deDE = "Schneller", frFR = "Plus rapide", esES = "Más rápido", itIT = "Più veloce",
        ptBR = "Mais rápido", ruRU = "Быстрее", koKR = "빠르게", zhCN = "加速", zhTW = "加速" },
}
local function T(key)
    local lang = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
    if lang == "esMX" then lang = "esES" end
    local t = PATH_UI[key]
    return t[lang] or t.enUS
end

local function Fit(btn, min, a, b)
    local fs = btn.GetFontString and btn:GetFontString()
    if not (fs and fs.GetStringWidth) then return end
    local w = 0
    for _, text in ipairs({ a, b }) do
        btn:SetText(text)
        w = math.max(w, fs:GetStringWidth() or 0)
    end
    btn:SetWidth(math.max(min, math.ceil(w) + 20))
end

local Path = { lines = {}, shadows = {} }
FDJ.MapPath = Path
Path.CONTROLS_ROOM = 66

local function Legs()
    local frame = _G.ForeverDungeonJournalFrame
    local dungeon = ((FDJ.GetSelectedDungeon and FDJ.GetSelectedDungeon()) or FDJ.selectedDungeon)
    local byFloor = dungeon and FDJ.MAP_PATHS[dungeon]
    return byFloor and frame and byFloor[frame.dungeonMapFloor or 1] or nil, frame
end

local function Stretches(legs)
    local list, total = {}, 0
    for _, leg in ipairs(legs) do
        local n0 = #list
        local p = leg.pts
        for i = 1, #p - 3, 2 do
            local dx, dy = p[i + 2] - p[i], (p[i + 3] - p[i + 1]) * (668 / 1002)
            local len = math.sqrt(dx * dx + dy * dy)
            if len > 0 then
                list[#list + 1] = { p[i], p[i + 1], p[i + 2], p[i + 3], len }
                total = total + len
            end
        end
        if #list > n0 and list[#list] then list[#list].stop = leg end
    end
    return list, total
end

local function Line(pool, i, layer, r, g, b, thick)
    local line = pool[i]
    if not line then
        line = Path.frame:CreateLine(nil, "OVERLAY", nil, layer)
        line:SetColorTexture(r, g, b, 1)
        line:SetThickness(thick)
        pool[i] = line
    end
    return line
end

local function Put(l, holder, x0, y0, x1, y1)
    if l.fdjH ~= holder or l.fdjX0 ~= x0 or l.fdjY0 ~= y0 or l.fdjX1 ~= x1 or l.fdjY1 ~= y1 then
        l:SetStartPoint("TOPLEFT", holder, x0, y0)
        l:SetEndPoint("TOPLEFT", holder, x1, y1)
        l.fdjH, l.fdjX0, l.fdjY0, l.fdjX1, l.fdjY1 = holder, x0, y0, x1, y1
    end
    if not l.fdjOn then l:Show() l.fdjOn = true end
end
local function Off(l)
    if l.fdjOn ~= false then l:Hide() l.fdjOn = false end
end

local function Clear()
    for _, pool in ipairs({ Path.lines, Path.shadows }) do
        for _, line in ipairs(pool) do Off(line) end
    end
    if Path.head then Path.head:Hide() end
end

local KILLED_X = "Interface\\RaidFrame\\ReadyCheck-NotReady"
local DIM_MASK = "Interface\\CHARACTERFRAME\\TempPortraitAlphaMask"
local function MarkOne(m, dead)
    if dead and not m.fdjPathX then
        m.fdjPathDim = m:CreateTexture(nil, "OVERLAY", nil, -1)
        m.fdjPathDim:SetAllPoints(m)
        m.fdjPathDim:SetTexture(DIM_MASK)
        m.fdjPathDim:SetVertexColor(0, 0, 0, 0.55)
        m.fdjPathX = m:CreateTexture(nil, "OVERLAY", nil, 2)
        m.fdjPathX:SetTexture(KILLED_X)
        m.fdjPathX:SetPoint("CENTER")
    end
    if not m.fdjPathX then return end
    local size = math.floor((m:GetWidth() or 30) * 0.7)
    m.fdjPathX:SetSize(size, size)
    m.fdjPathDim:SetShown(dead)
    m.fdjPathX:SetShown(dead)
    if m.portrait and m.portrait.SetDesaturated then
        m.portrait:SetDesaturated(dead)

        if m.portrait.fdjPooled then m.portrait.fdjPooled:SetDesaturated(dead) end
    end
end
local function MarkKills()
    local frame = _G.ForeverDungeonJournalFrame
    if not frame then return end
    local names = {}
    for name in pairs(Path.on and Path.killed or {}) do
        names[name] = true
        if FDJ.LocalizeBossName then names[FDJ.LocalizeBossName(name) or name] = true end
    end
    for _, m in ipairs(type(frame.dungeonMapBossMarkers) == "table" and frame.dungeonMapBossMarkers or {}) do
        MarkOne(m, m.bossName ~= nil and names[m.bossName] == true)
    end

    local titles = {}
    local dungeon = ((FDJ.GetSelectedDungeon and FDJ.GetSelectedDungeon()) or FDJ.selectedDungeon)
    local data = dungeon and FDJ.DUNGEON_MAPS and FDJ.DUNGEON_MAPS[dungeon]
    for key in pairs(Path.on and Path.killedGroups or {}) do
        local grp = data and data.groups and data.groups[key]
        if grp then titles[(grp.nameKey and FDJ.L and FDJ.L(grp.nameKey)) or key] = true end
    end
    for _, g in ipairs(type(frame.dungeonMapGroups) == "table" and frame.dungeonMapGroups or {}) do
        MarkOne(g, g.title ~= nil and titles[g.title] == true)
    end
end
FDJ.MapPathMarkKills = MarkKills

local NOTE_OK = { enUS = "OK", deDE = "OK", frFR = "OK", esES = "Aceptar", itIT = "OK", ptBR = "OK",
    ruRU = "ОК", koKR = "확인", zhCN = "确定", zhTW = "確定" }
local PATH_NOTES = {
    brdTeleport = {
        quest = 82062, questName = "Ever After",
        enUS = "Jump down for %s. Then take the back door, which will lead you to Incendius.",
        deDE = "Spring hinunter für %s. Nimm dann die Hintertür, sie führt dich zu Incendius.",
        frFR = "Sautez en bas pour %s. Prenez ensuite la porte de derrière, qui vous mènera à Incendius.",
        esES = "Salta abajo para %s. Luego toma la puerta trasera, que te llevará a Incendius.",
        itIT = "Salta giù per %s. Poi prendi la porta sul retro, che ti porterà da Incendius.",
        ptBR = "Pule lá embaixo para %s. Depois pegue a porta dos fundos, que vai levar você até Incendius.",
        ruRU = "Спрыгните вниз за заданием %s. Затем пройдите через заднюю дверь, она приведёт вас к Опалителю.",
        koKR = "%s 퀘스트를 위해 아래로 뛰어내리세요. 그런 다음 뒷문으로 가세요. 인센디우스에게 이어집니다.",
        zhCN = "为了%s跳下去。然后走后门，它会带你到伊森迪奥斯那里。",
        zhTW = "為了%s跳下去。然後走後門，它會帶你到伊森迪奧斯那裡。",
    },

    brdVault = {
        enUS = "Open the vault with your 12 Relic Coffer Keys and loot the Heart of the Mountain.",
        deDE = "Öffne das Gewölbe mit deinen 12 Relic Coffer Keys und plündere das Heart of the Mountain.",
        frFR = "Ouvrez la chambre forte avec vos 12 Relic Coffer Keys et pillez le Heart of the Mountain.",
        esES = "Abre la cámara con tus 12 Relic Coffer Keys y saquea el Heart of the Mountain.",
        itIT = "Apri la camera blindata con le tue 12 Relic Coffer Key e prendi il Heart of the Mountain.",
        ptBR = "Abra o cofre com suas 12 Relic Coffer Keys e saqueie o Heart of the Mountain.",
        ruRU = "Откройте хранилище своими 12 ключами Relic Coffer Key и заберите Heart of the Mountain.",
        koKR = "Relic Coffer Key 12개로 금고를 열고 Heart of the Mountain을 획득하세요.",
        zhCN = "用你的12把Relic Coffer Key打开宝库，拾取Heart of the Mountain。",
        zhTW = "用你的12把Relic Coffer Key打開寶庫，拾取Heart of the Mountain。",
    },

    brdBaelgar = {
        enUS = "Use Altered Black Dragonflight Molt on his body.",
        deDE = "Benutze Altered Black Dragonflight Molt an seiner Leiche.",
        frFR = "Utilisez Altered Black Dragonflight Molt sur son corps.",
        esES = "Usa Altered Black Dragonflight Molt sobre su cuerpo.",
        itIT = "Usa Altered Black Dragonflight Molt sul suo corpo.",
        ptBR = "Use Altered Black Dragonflight Molt no corpo dele.",
        ruRU = "Используйте Altered Black Dragonflight Molt на его теле.",
        koKR = "그의 시체에 Altered Black Dragonflight Molt를 사용하세요.",
        zhCN = "对他的尸体使用Altered Black Dragonflight Molt。",
        zhTW = "對他的屍體使用Altered Black Dragonflight Molt。",
    },
    brdPyromancer = {
        quest = 3802, questName = "Dark Iron Legacy",
        enUS = "Turn in %s at the statue behind the boss.",
        deDE = "Gib %s an der Statue hinter dem Boss ab.",
        frFR = "Rendez %s à la statue derrière le boss.",
        esES = "Entrega %s en la estatua detrás del jefe.",
        itIT = "Consegna %s alla statua dietro il boss.",
        ptBR = "Entregue %s na estátua atrás do chefe.",
        ruRU = "Сдайте задание %s у статуи за боссом.",
        koKR = "우두머리 뒤에 있는 석상에서 %s 퀘스트를 완료하세요.",
        zhCN = "在首领身后的雕像处交付%s。",
        zhTW = "在首領身後的雕像處交付%s。",
    },

    brdPlugger = {
        before = true,
        enUS = "Buy 6 beers to give to the dwarf NPC before killing Plugger.",
        deDE = "Kauf 6 Biere für den Zwergen-NPC, bevor du Plugger tötest.",
        frFR = "Achetez 6 bières à donner au PNJ nain avant de tuer Plugger.",
        esES = "Compra 6 cervezas para dárselas al PNJ enano antes de matar a Plugger.",
        itIT = "Compra 6 birre da dare al PNG nano prima di uccidere Plugger.",
        ptBR = "Compre 6 cervejas para dar ao PNJ anão antes de matar Birra.",
        ruRU = "Купите 6 кружек пива для NPC-дворфа, прежде чем убивать Штоппора.",
        koKR = "플러거를 처치하기 전에 드워프 NPC에게 줄 맥주 6잔을 사세요.",
        zhCN = "在击杀普拉格之前，买6杯啤酒交给矮人NPC。",
        zhTW = "在擊殺普拉格之前，買6杯啤酒交給矮人NPC。",
    },

    wcEscort = {
        enUS = "Talk to the NPC to start the escort.",
        deDE = "Sprich mit dem NPC, um die Eskorte zu starten.",
        frFR = "Parlez au PNJ pour lancer l'escorte.",
        esES = "Habla con el PNJ para empezar la escolta.",
        itIT = "Parla con il PNG per iniziare la scorta.",
        ptBR = "Fale com o PNJ para começar a escolta.",
        ruRU = "Поговорите с NPC, чтобы начать сопровождение.",
        koKR = "NPC와 대화하여 호위를 시작하세요.",
        zhCN = "与NPC对话以开始护送。",
        zhTW = "與NPC對話以開始護送。",
    },
}
local function NoteText(note)
    local lang = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
    if lang == "esMX" then lang = "esES" end
    local text = note[lang] or note.enUS
    if note.quest then
        local name = note.questName
        if FDJ.LocalizeQuestField then
            local ok, v = pcall(FDJ.LocalizeQuestField, note.quest, "name", note.questName)
            if ok and type(v) == "string" and v ~= "" then name = v end
        end
        local icon = FDJ.QuestIconMarkup and FDJ.QuestIconMarkup(note.quest, 16) or ""
        text = string.format(text, icon .. "|cffffd100" .. name .. "|r")
    end
    return text
end
local function HideNote()
    Path.noteHold = nil
    if Path.note then Path.note:Hide() end
end
local function ShowNote(key)
    local note = PATH_NOTES[key]
    if not note then return end
    local p = Path.note
    if not p then
        p = CreateFrame("Button", nil, UIParent, "BackdropTemplate")
        p:SetFrameStrata("FULLSCREEN_DIALOG")
        p:SetClampedToScreen(true)
        p:RegisterForClicks("LeftButtonUp", "RightButtonUp")
        if p.SetBackdrop then
            p:SetBackdrop({ bgFile = "Interface\\Buttons\\WHITE8X8", edgeFile = "Interface\\Tooltips\\UI-Tooltip-Border",
                edgeSize = 12, insets = { left = 3, right = 3, top = 3, bottom = 3 } })
            p:SetBackdropColor(0, 0, 0, 0.92)
            p:SetBackdropBorderColor(0.6, 0.6, 0.6, 1)
        end

        p.text = p:CreateFontString(nil, "OVERLAY", "GameFontHighlightLarge")
        p.text:SetPoint("TOPLEFT", 14, -12)
        p.text:SetJustifyH("LEFT")
        if p.text.SetWordWrap then p.text:SetWordWrap(true) end
        p.text:SetTextColor(1, 1, 1)
        p.text:SetShadowColor(0, 0, 0, 1)
        p.text:SetShadowOffset(1, -1)
        p:SetScript("OnUpdate", function(self, elapsed)
            self.t = (self.t or 0) + elapsed

            if Path.head and not Path.head:IsVisible() then HideNote() return end
            self:SetAlpha(math.min(1, self.t / 0.3))
        end)
        p.ok = CreateFrame("Button", nil, p, "UIPanelButtonTemplate")
        if FDJ.OwnFonts then FDJ.OwnFonts(p.ok) end
        p.ok:SetSize(70, 22)
        p.ok:SetPoint("BOTTOMRIGHT", -10, 9)
        p.ok:SetScript("OnClick", HideNote)
        p:SetScript("OnEnter", function(self) self:SetBackdropBorderColor(1, 0.82, 0.35, 1) end)
        p:SetScript("OnLeave", function(self) self:SetBackdropBorderColor(0.6, 0.6, 0.6, 1) end)
        Path.note = p
    end
    p.text:SetWidth(400)
    p.text:SetText(NoteText(note))
    local h = p.text:GetStringHeight() or 20
    local w = math.min(400, p.text:GetStringWidth() or 400)
    p.text:SetWidth(w + 2)
    local lang = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
    p.ok:SetText(NOTE_OK[lang == "esMX" and "esES" or lang] or NOTE_OK.enUS)
    p:SetSize(w + 30, 12 + h + 8 + 22 + 9)
    p:ClearAllPoints()

    local head, journal = Path.head, _G.ForeverDungeonJournalFrame
    if head and head:IsShown() then
        local _, hy = head:GetCenter()
        local _, jy = journal and journal:GetCenter()
        if hy and jy and hy > jy then
            p:SetPoint("TOP", head, "BOTTOM", 0, -2)
        else
            p:SetPoint("BOTTOM", head, "TOP", 0, 2)
        end
    elseif journal and journal:IsShown() then
        p:SetPoint("BOTTOM", journal, "TOP", 0, 8)
    else
        p:SetPoint("TOP", UIParent, "TOP", 0, -100)
    end
    p.t = 0
    p:SetAlpha(0)
    p:Show()
end

local function Length(legs, i, j)
    local sub = {}
    for k = i, j do sub[#sub + 1] = legs[k] end
    local _, total = Stretches(sub)
    return total
end
local function BuildPlan(dungeon, floor)
    local byFloor = dungeon and FDJ.MAP_PATHS[dungeon]
    local plan = { stops = {}, ends = {}, quests = {}, total = 0 }
    if type(byFloor) ~= "table" then return plan end
    local played, g = {}, 0
    for _ = 1, 50 do
        local legs = floor and byFloor[floor]
        if type(legs) ~= "table" then break end
        local from = (played[floor] or 0) + 1
        if from > #legs then break end
        local last = #legs
        for i = from, #legs do
            if legs[i].to then last = i break end
        end
        local seg = { floor = floor, legs = legs, from = from, last = last, before = Length(legs, 1, from - 1), start = g }
        local acc = 0
        for i = from, last do
            acc = acc + Length(legs, i, i)
            plan.ends[#plan.ends + 1] = g + acc
            if legs[i].boss or legs[i].group then
                plan.stops[#plan.stops + 1] = { g = g + acc, boss = legs[i].boss, group = legs[i].group }
            end
            for _, id in ipairs(type(legs[i].done) == "table" and legs[i].done or {}) do
                plan.quests[#plan.quests + 1] = { id = id, g = g + acc }
            end
        end
        seg.len = acc
        g = g + acc
        plan[#plan + 1] = seg
        played[floor] = last
        floor = legs[last].to
    end
    plan.total = g
    return plan
end

local function GlobalAt()
    local seg = Path.plan and Path.plan[Path.seg or 0]
    if not seg then return 0 end
    return seg.start + math.max(0, math.min(seg.len, (Path.at or 0) - seg.before))
end

local PATH_QUEST_NAMES = { [82062] = "Ever After", [4123] = "The Heart of the Mountain", [3802] = "Dark Iron Legacy", [4024] = "A Taste of Flame" }

local function UpdateTracker(g)
    local t = Path.tracker
    if not t then return end
    local quests = Path.on and Path.plan and Path.plan.quests or {}
    t.rows = t.rows or {}
    local y, n = -20, 0
    for _, q in ipairs(quests) do
        if q.g <= (g or 0) + 1e-6 then
            n = n + 1
            local r = t.rows[n]
            if not r then
                r = CreateFrame("Frame", nil, t, "BackdropTemplate")
                if r.SetBackdrop then
                    r:SetBackdrop({ bgFile = "Interface\\Buttons\\WHITE8X8", edgeFile = "Interface\\Tooltips\\UI-Tooltip-Border",
                        edgeSize = 10, insets = { left = 2, right = 2, top = 2, bottom = 2 } })
                    r:SetBackdropColor(0.06, 0.13, 0.06, 0.88)
                    r:SetBackdropBorderColor(0.12, 1.00, 0.25, 0.90)
                end
                r.icon = r:CreateTexture(nil, "ARTWORK")
                r.icon:SetSize(18, 18)
                r.icon:SetPoint("TOPLEFT", 5, -5)
                r.text = r:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
                r.text:SetPoint("TOPLEFT", r.icon, "TOPRIGHT", 3, -3)
                r.text:SetJustifyH("LEFT")
                if r.text.SetWordWrap then r.text:SetWordWrap(true) end
                r.text:SetTextColor(0.30, 1.00, 0.36)
                r:SetScript("OnUpdate", function(self, elapsed)
                    if not self.fading then return end
                    self.fade = (self.fade or 0) + elapsed
                    local a = math.min(1, self.fade / 0.6)
                    self:SetAlpha(a)
                    if a >= 1 then self.fading = nil end
                end)
                t.rows[n] = r
            end
            local name = PATH_QUEST_NAMES[q.id] or ("Quest " .. q.id)
            if FDJ.LocalizeQuestField then
                local ok, v = pcall(FDJ.LocalizeQuestField, q.id, "name", PATH_QUEST_NAMES[q.id])
                if ok and type(v) == "string" and v ~= "" then name = v end
            end
            local rep = FDJ.IsRepeatableQuest and FDJ.REPEATABLE_QUEST_TEXTURE and FDJ.IsRepeatableQuest(q.id)
            r.icon:SetTexture(rep and FDJ.REPEATABLE_QUEST_TEXTURE or "Interface\\GossipFrame\\AvailableQuestIcon")
            r.text:SetWidth(t:GetWidth() - 32)
            r.text:SetText(name)
            r:ClearAllPoints()
            r:SetPoint("TOPLEFT", t, "TOPLEFT", 0, y)
            r:SetSize(t:GetWidth(), math.max(28, (r.text:GetStringHeight() or 12) + 16))
            if r.questID ~= q.id or not r:IsShown() then
                r.questID = q.id
                r.fade, r.fading = 0, true
                r:SetAlpha(0)
            end
            r:Show()
            y = y - r:GetHeight() - 4
        end
    end
    for i = n + 1, #t.rows do t.rows[i]:Hide() t.rows[i].questID = nil end
    if n == 0 then t:Hide() return end
    t:SetHeight(-y)
    if not t:IsShown() then
        if not t.fadeSet then
            t.fadeSet = true
            t:SetScript("OnUpdate", function(self, elapsed)
                if not self.fading then return end
                self.fade = (self.fade or 0) + elapsed
                local a = math.min(1, self.fade / 0.6)
                self:SetAlpha(a)
                if a >= 1 then self.fading = nil end
            end)
        end
        t.fade, t.fading = 0, true
        t:SetAlpha(0)
    end
    t:Show()
end

local function KillsUpTo(g)
    UpdateTracker(g)
    Path.killed, Path.killedGroups = {}, {}
    for _, stop in ipairs(Path.plan and Path.plan.stops or {}) do
        if stop.g <= g + 1e-6 then
            if stop.boss then Path.killed[stop.boss] = true end
            if stop.group then Path.killedGroups[stop.group] = true end
        end
    end
    MarkKills()
end
local function UpdateBar()
    local bar = Path.bar
    if not bar or Path.scrubbing then return end
    local total = Path.plan and Path.plan.total or 0
    Path.settingBar = true
    bar:SetValue(total > 0 and math.floor(GlobalAt() / total * 1000 + 0.5) or 0)
    Path.settingBar = nil
end

local function Stop()
    Path.on, Path.plan, Path.seg, Path.killed, Path.killedGroups = nil, nil, nil, nil, nil
    HideNote()
    Path.paused, Path.pendingKill, Path.reverse = nil, nil, nil
    if Path.ShowPlayState then Path.ShowPlayState() end
    if Path.backButton and Path.backButton.UnlockHighlight then Path.backButton:UnlockHighlight() end
    if Path.tracker then Path.tracker:Hide() end
    MarkKills()
    if Path.frame then Path.frame:SetScript("OnUpdate", nil) end
    Clear()
    if Path.button then Path.button:SetText(T("show")) end
    if Path.controls then Path.controls:Hide() end
    if Path.bar then Path.settingBar = true Path.bar:SetValue(0) Path.settingBar = nil end
end

local function Draw()
    local holder, list = Path.holder, Path.list
    local w, h = holder:GetWidth(), holder:GetHeight()
    local left = Path.at
    local hx, hy, ang
    for i, s in ipairs(list) do
        local line, shadow = Line(Path.lines, i, 6, COLOR[1], COLOR[2], COLOR[3], THICK), Line(Path.shadows, i, 5, 0, 0, 0, THICK + 2)

        if left <= 1e-9 then
            Off(line) Off(shadow)
        else
            local t = math.min(1, left / s[5])
            local ex, ey = s[1] + (s[3] - s[1]) * t, s[2] + (s[4] - s[2]) * t
            local x0, y0, x1, y1 = s[1] * w, -s[2] * h, ex * w, -ey * h
            Put(shadow, holder, x0, y0, x1, y1)
            Put(line, holder, x0, y0, x1, y1)
            hx, hy = ex, ey
            ang = math.atan2(-(s[4] - s[2]) * h, (s[3] - s[1]) * w)
        end
        left = left - s[5]
    end
    for i = #list + 1, #Path.lines do Off(Path.lines[i]) end
    for i = #list + 1, #Path.shadows do Off(Path.shadows[i]) end
    if hx and Path.head then
        Path.head:ClearAllPoints()
        Path.head:SetPoint("CENTER", holder, "TOPLEFT", hx * w, -hy * h)
        Path.head:SetRotation((ang or 0) - math.pi / 2)
        Path.head:Show()
    elseif Path.head then
        Path.head:Hide()
    end
end

local Enter

local function Crossed(from, to)
    for _, e in ipairs(Path.plan and Path.plan.ends or {}) do
        if e > to + 1e-6 and e <= from + 1e-6 then return true end
    end
    return false
end
local function Rewind(elapsed)
    local plan, seg = Path.plan, Path.plan and Path.plan[Path.seg or 0]
    if not seg then return end
    local g = GlobalAt()
    local to = math.max(0, g - SPEED * elapsed * (Path.speed or 1))
    if to < seg.start - 1e-9 and plan[Path.seg - 1] then
        Enter(Path.seg - 1, plan[Path.seg - 1].len)
        return
    end
    Path.at = seg.before + math.max(0, to - seg.start)
    Path.wait = 0
    if Crossed(g, to) then KillsUpTo(to) end
    if to <= 0 then
        Path.reverse, Path.paused = nil, true
        if Path.ShowPlayState then Path.ShowPlayState() end
        if Path.backButton and Path.backButton.UnlockHighlight then Path.backButton:UnlockHighlight() end
    end
    Draw()
end
local function Tick(_, elapsed)
    if not Path.on then return end
    if Path.reverse and not Path.paused then Rewind(elapsed) return end
    if Path.scrubbing or Path.noteHold or Path.paused then Draw() return end
    if Path.pendingKill then Path.pendingKill = nil KillsUpTo(GlobalAt()) end
    if Path.wait > 0 then
        Path.wait = Path.wait - elapsed * (Path.speed or 1)
    elseif Path.at < Path.total then
        local before = Path.at
        Path.at = math.min(Path.total, Path.at + SPEED * elapsed * (Path.speed or 1))

        local sum = 0
        for _, s in ipairs(Path.list) do
            sum = sum + s[5]
            if s.stop and before < sum and Path.at >= sum then
                Path.at, Path.wait = sum, PAUSE
                if type(s.stop) == "table" and s.stop.note then
                    Path.wait = 0
                    Path.noteHold = true
                    ShowNote(s.stop.note)
                end
                if type(s.stop) == "table" then
                    local n = s.stop.note and PATH_NOTES[s.stop.note]
                    if n and n.before then
                        KillsUpTo(GlobalAt() - 1e-4)
                        Path.pendingKill = true
                    else
                        KillsUpTo(GlobalAt())
                    end
                end
                break
            end
        end
    elseif Path.plan and Path.plan[(Path.seg or 0) + 1] then
        Enter(Path.seg + 1, 0)
        return
    end
    Draw()
    UpdateBar()
end

Enter = function(i, offset)
    local seg = Path.plan and Path.plan[i]
    if not seg then return false end
    local frame = _G.ForeverDungeonJournalFrame
    local dungeon = ((FDJ.GetSelectedDungeon and FDJ.GetSelectedDungeon()) or FDJ.selectedDungeon)
    local data = dungeon and FDJ.DUNGEON_MAPS and FDJ.DUNGEON_MAPS[dungeon]
    if not (frame and data and FDJ.RenderCustomDungeonMap) then Stop() return false end
    if (frame.dungeonMapFloor or 1) ~= seg.floor then
        Path.switching = true
        local ok = pcall(function()
            if FDJ.ResetDungeonMapView then FDJ.ResetDungeonMapView() end
            FDJ.RenderCustomDungeonMap(data, seg.floor)
        end)
        Path.switching = nil
        if not ok then Stop() return false end
    end
    local holder = frame.dungeonMapArtHolder
    if not holder or type(holder.CreateLine) ~= "function" then Stop() return false end
    if not Path.frame then
        Path.frame = CreateFrame("Frame", nil, holder)
        Path.head = Path.frame:CreateTexture(nil, "OVERLAY", nil, 7)
        Path.head:SetTexture("Interface\\Minimap\\MinimapArrow")
        Path.head:SetSize(30, 30)
        Path.head:SetVertexColor(1, 0.9, 0.3)
    end
    if Path.frame:GetParent() ~= holder then Path.frame:SetParent(holder) end
    Path.frame:SetAllPoints(holder)
    Path.frame:SetFrameLevel(holder:GetFrameLevel() + 13)
    Path.frame:Show()
    Clear()
    Path.holder = holder
    local upto = {}
    for k = 1, seg.last do upto[k] = seg.legs[k] end
    Path.list, Path.total = Stretches(upto)
    Path.seg, Path.legs = i, seg.legs
    Path.at = seg.before + math.max(0, math.min(seg.len, offset or 0))
    Path.wait, Path.on = 0, true
    if Path.button then Path.button:SetText(T("hide")) end
    if Path.controls then Path.controls:Show() end
    KillsUpTo(GlobalAt())
    Path.frame:SetScript("OnUpdate", Tick)
    Draw()
    UpdateBar()
    return true
end

local function Begin()
    local frame = _G.ForeverDungeonJournalFrame
    local dungeon = ((FDJ.GetSelectedDungeon and FDJ.GetSelectedDungeon()) or FDJ.selectedDungeon)
    if not frame then return false end

    local plan = BuildPlan(dungeon, 1)
    if #plan == 0 then plan = BuildPlan(dungeon, frame.dungeonMapFloor or 1) end
    if #plan == 0 then return false end
    Path.plan = plan
    Path.paused, Path.reverse = nil, nil
    if Path.ShowPlayState then Path.ShowPlayState() end
    if Path.backButton and Path.backButton.UnlockHighlight then Path.backButton:UnlockHighlight() end
    return Enter(1, 0)
end

local function Seek(g)
    HideNote()
    if not Path.on and not Begin() then return end
    local plan = Path.plan
    if not plan or #plan == 0 then return end
    g = math.max(0, math.min(plan.total, g))
    local target, offset = #plan, plan[#plan].len
    for i, seg in ipairs(plan) do
        if g <= seg.start + seg.len + 1e-9 then target, offset = i, g - seg.start break end
    end
    if target == Path.seg then
        local seg = plan[target]
        Path.at = seg.before + offset
        Path.wait = 0
        KillsUpTo(GlobalAt())
        Draw()
        UpdateBar()
    else
        Enter(target, offset)
    end
end
local function BackOne()
    if not Path.on then return end
    local g = GlobalAt()
    local to = 0
    for _, e in ipairs(Path.plan and Path.plan.ends or {}) do
        if e < g - 0.004 and e > to then to = e end
    end
    Seek(to)
end
FDJ.MapPathSeek, FDJ.MapPathBack, FDJ.MapPathAt = Seek, BackOne, GlobalAt

local function Button(panel)
    local b = Path.button
    if not b then
        b = CreateFrame("Button", nil, panel, "UIPanelButtonTemplate")
        if FDJ.OwnFonts then FDJ.OwnFonts(b) end
        b:SetSize(100, 22)
        Fit(b, 100, T("hide"), T("show"))
        b:SetScript("OnClick", function()
            if Path.on then Stop() return end
            Begin()
        end)
        Path.button = b

        local SPEEDS = { 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 15, 20 }
        local db = ForeverDungeonJournalDB
        local saved = tonumber(type(db) == "table" and db.pathSpeed) or 1
        Path.speed = SPEEDS[1]
        for _, v in ipairs(SPEEDS) do if v <= saved + 1e-6 then Path.speed = v end end

        local box = CreateFrame("Frame", nil, b)
        box:SetSize(100, 56)
        box:SetPoint("TOPLEFT", b, "BOTTOMLEFT", 0, -6)
        box:Hide()
        Path.controls = box
        local function Small(text, w)
            local btn = CreateFrame("Button", nil, box, "UIPanelButtonTemplate")
            if FDJ.OwnFonts then FDJ.OwnFonts(btn) end
            btn:SetSize(w, 18)
            btn:SetText(text)
            return btn
        end
        local function Tip(btn, key)
            btn:SetScript("OnEnter", function(self)
                GameTooltip:SetOwner(self, "ANCHOR_TOP")
                GameTooltip:SetText(T(type(key) == "function" and key() or key))
                GameTooltip:Show()
            end)
            btn:SetScript("OnLeave", function() GameTooltip:Hide() end)
        end
        local function SetSpeed(step)
            local at = 1
            for i, v in ipairs(SPEEDS) do if math.abs(v - (Path.speed or 1)) < 1e-6 then at = i end end
            at = math.max(1, math.min(#SPEEDS, at + step))
            Path.speed = SPEEDS[at]
            if type(ForeverDungeonJournalDB) == "table" then ForeverDungeonJournalDB.pathSpeed = Path.speed end
            if Path.speedText then Path.speedText:SetText(string.format(T("speed"), Path.speed)) end
        end
        Path.SetSpeed = SetSpeed

        local back = Small("<<", 48)

        back:SetScript("OnClick", function(self)
            if not Path.on then return end
            if Path.reverse and not Path.paused then
                Path.reverse, Path.paused = nil, true
                self:UnlockHighlight()
            else
                HideNote()
                Path.pendingKill = nil
                Path.reverse, Path.paused = true, nil
                self:LockHighlight()
            end
            Path.ShowPlayState()
        end)
        Tip(back, "rewind")
        Path.backButton = back
        local stop = Small("", 48)
        stop:SetPoint("LEFT", back, "RIGHT", 4, 0)
        stop.icon = stop:CreateTexture(nil, "OVERLAY")
        stop.icon:SetSize(14, 14)
        stop.icon:SetPoint("CENTER", 0, 0)
        stop.icon:SetVertexColor(1.00, 0.82, 0.27)
        local MEDIA = "Interface\\AddOns\\ForeverDungeonJournal\\Media\\"
        function Path.ShowPlayState()
            stop.icon:SetTexture(MEDIA .. (Path.paused and "PathPlay" or "PathPause"))
            if GameTooltip and GameTooltip.IsOwned and GameTooltip:IsOwned(stop) then
                GameTooltip:SetText(T(Path.paused and "play" or "pause"))
                GameTooltip:Show()
            end
        end
        stop:SetScript("OnClick", function(self)
            if not Path.on then return end
            if Path.paused then
                Path.paused, Path.reverse = nil, nil
            else
                Path.paused = true
            end
            if Path.backButton then Path.backButton:UnlockHighlight() end
            Path.ShowPlayState()
        end)
        stop:SetScript("OnMouseDown", function(self) self.icon:SetPoint("CENTER", 1, -1) end)
        stop:SetScript("OnMouseUp", function(self) self.icon:SetPoint("CENTER", 0, 0) end)
        Tip(stop, function() return Path.paused and "play" or "pause" end)
        Path.stopButton = stop
        Path.ShowPlayState()

        Path.speedText = box:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
        Path.speedText:SetPoint("TOPLEFT", box, "TOPLEFT", 2, 0)
        Path.speedText:SetText(string.format(T("speed"), Path.speed))
        local slower = Small("-", 48)
        slower:SetPoint("TOPLEFT", box, "TOPLEFT", 0, -14)
        back:SetPoint("TOPLEFT", slower, "BOTTOMLEFT", 0, -4)
        slower:SetScript("OnClick", function() SetSpeed(-1) end)
        Tip(slower, "slower")
        local faster = Small("+", 48)
        faster:SetPoint("LEFT", slower, "RIGHT", 4, 0)
        faster:SetScript("OnClick", function() SetSpeed(1) end)
        Tip(faster, "faster")
        Path.slowerButton, Path.fasterButton = slower, faster

        local t = CreateFrame("Frame", nil, b)
        t:SetWidth(108)
        t:SetPoint("TOPRIGHT", panel, "TOPRIGHT", -8, -12)
        t.title = t:CreateFontString(nil, "OVERLAY", "GameFontNormal")
        t.title:SetPoint("TOPLEFT", 0, 0)
        t.title:SetText(FDJ.L and FDJ.L("QUESTS") or "Quests")
        t:Hide()
        Path.tracker = t
    end

    Fit(b, 100, T("hide"), T("show"))
    b:SetText(Path.on and T("hide") or T("show"))
    if Path.ShowPlayState then Path.ShowPlayState() end
    if Path.controls then Path.controls:SetShown(Path.on and true or false) end
    if Path.speedText then Path.speedText:SetText(string.format(T("speed"), Path.speed or 1)) end
    return b
end

local render = FDJ.RenderCustomDungeonMap
if type(render) == "function" then
    FDJ.RenderCustomDungeonMap = function(data, floorIndex, ...)
        local a, b, c = render(data, floorIndex, ...)
        pcall(function()
            local legs, frame = Legs()
            local panel = frame and frame.dungeonMapPanel
            if not panel then return end
            if Path.on and not Path.switching and (not legs or Path.legs ~= legs) then Stop() end

            if Path.on and not Path.switching and FDJ.SmallMapShown and FDJ.SmallMapShown() then Stop() end
            Path.legs = legs
            local small = FDJ.SmallMapShown and FDJ.SmallMapShown()
            local top = (frame.dungeonMapArtHolder and frame.dungeonMapArtHolder:GetFrameLevel() or panel:GetFrameLevel()) + 40
            if legs and not small then
                local btn = Button(panel)
                btn:ClearAllPoints()
                local over = panel.fdjQuestToggle
                if over and over:IsShown() then
                    btn:SetPoint("BOTTOMLEFT", over, "TOPLEFT", 0, 4 + Path.CONTROLS_ROOM)
                else
                    btn:SetPoint("BOTTOMLEFT", panel, "BOTTOMLEFT", 10, 110 + Path.CONTROLS_ROOM)
                end
                btn:SetFrameLevel(top)

                Path.wantShown = true
                btn:SetShown(Path.on or (frame.dungeonMapZoom or 1) <= 1.001)
                if not Path.zoomWatch then
                    Path.zoomWatch = CreateFrame("Frame", nil, panel)
                    Path.zoomWatch:SetScript("OnUpdate", function(self, elapsed)
                        self.t = (self.t or 0) + elapsed
                        if self.t < 0.1 then return end
                        self.t = 0
                        local j = _G.ForeverDungeonJournalFrame
                        if not (Path.button and Path.wantShown and j) then return end
                        local show = Path.on or (j.dungeonMapZoom or 1) <= 1.001
                        show = show and true or false
                        if Path.button:IsShown() ~= show then Path.button:SetShown(show) end
                    end)
                end
            elseif Path.button then
                Path.wantShown = nil
                Path.button:Hide()
            end
            MarkKills()
        end)
        return a, b, c
    end
end

do
    local TEXT = {
        enUS = "You can now see a full BRD quest route",
        deDE = "Du kannst jetzt eine komplette BRD-Questroute sehen",
        frFR = "Vous pouvez maintenant voir l'itinéraire complet des quêtes de BRD",
        esES = "Ya puedes ver una ruta completa de misiones de BRD",
        itIT = "Ora puoi vedere un percorso completo delle missioni di BRD",
        ptBR = "Agora você pode ver uma rota completa de missões de BRD",
        ruRU = "Теперь вы можете увидеть полный маршрут заданий BRD",
        koKR = "이제 BRD 퀘스트 전체 경로를 볼 수 있습니다",
        zhCN = "你现在可以查看完整的BRD任务路线了",
        zhTW = "你現在可以查看完整的BRD任務路線了",
    }
    local note, ring
    local function Text()
        local lang = FDJ.GetLanguage and FDJ.GetLanguage() or "enUS"
        if lang == "esMX" then lang = "esES" end
        return TEXT[lang] or TEXT.enUS
    end
    local function OnBrdQuests(f)
        f = f or _G.ForeverDungeonJournalFrame
        return f and f:IsShown() and f.mapTab and f.mapTab:IsVisible() and f.questListScroll and f.questListScroll:IsVisible()
            and ((FDJ.GetSelectedDungeon and FDJ.GetSelectedDungeon()) or FDJ.selectedDungeon) == "Blackrock Depths" or false
    end
    local function Hide() if note and note:IsShown() then note:Hide() end end
    local function Show(f)
        local map = f and f.mapTab
        if not (map and map:IsVisible()) then return false end
        if not note then
            note = CreateFrame("Frame", nil, map:GetParent(), "BackdropTemplate")
            note:EnableMouse(true)
            note:SetClampedToScreen(true)
            note:SetBackdrop({ bgFile = "Interface\\Buttons\\WHITE8X8", edgeFile = "Interface\\Tooltips\\UI-Tooltip-Border",
                edgeSize = 12, insets = { left = 3, right = 3, top = 3, bottom = 3 } })
            note:SetBackdropColor(0, 0, 0, 1)
            note:SetBackdropBorderColor(0.6, 0.6, 0.6, 1)
            note.arrow = note:CreateTexture(nil, "OVERLAY")
            note.arrow:SetTexture("Interface\\AddOns\\ForeverDungeonJournal\\Media\\QuestPrevArrow")
            note.arrow:SetTexCoord(1, 0, 0, 1)
            note.arrow:SetSize(20, 20)
            note.arrow:SetPoint("RIGHT", -6, 0)
            note.text = note:CreateFontString(nil, "OVERLAY", "GameFontHighlight")
            note.text:SetTextColor(1, 1, 1)
            note.text:SetShadowColor(0, 0, 0, 1)
            note.text:SetShadowOffset(1, -1)
            note.text:SetPoint("LEFT", 10, 0)
            note.text:SetJustifyH("LEFT")
            if note.text.SetWordWrap then note.text:SetWordWrap(true) end
            note.ok = CreateFrame("Button", nil, note, "UIPanelButtonTemplate")
            if FDJ.OwnFonts then FDJ.OwnFonts(note.ok) end
            note.ok:SetSize(40, 18)
            note.ok:SetNormalFontObject("GameFontNormalSmall")
            note.ok:SetHighlightFontObject("GameFontHighlightSmall")
            note.ok:SetText(OKAY or "OK")
            note.ok:SetPoint("LEFT", note.text, "RIGHT", 8, 0)
            note.ok:SetScript("OnClick", function() note:Hide() end)
            note.glow = note:CreateTexture(nil, "BACKGROUND", nil, -8)
            note.glow:SetTexture("Interface\\AddOns\\ForeverDungeonJournal\\Media\\TickGlow")
            note.glow:SetBlendMode("ADD")
            note.glow:SetVertexColor(1, 0.78, 0.2)
            note.glow:SetPoint("TOPLEFT", -16, 14)
            note.glow:SetPoint("BOTTOMRIGHT", 16, -14)

            ring = CreateFrame("Frame", nil, map, "BackdropTemplate")
            ring:SetPoint("TOPLEFT", -3, 3)
            ring:SetPoint("BOTTOMRIGHT", 3, -3)
            ring:SetBackdrop({ edgeFile = "Interface\\Tooltips\\UI-Tooltip-Border", edgeSize = 12 })
            ring:EnableMouse(false)
            ring:Hide()
            note:SetScript("OnUpdate", function(self, elapsed)
                if not OnBrdQuests() then self:Hide() return end
                self.t = (self.t or 0) + elapsed
                local fl = 0.5 + 0.5 * math.sin(self.t * 6)
                self:SetBackdropBorderColor(0.6 + 0.4 * fl, 0.6 + 0.22 * fl, 0.6 - 0.6 * fl, 1)
                self.glow:SetAlpha(0.25 + 0.6 * fl)
                self.arrow:SetAlpha(0.55 + 0.45 * math.sin(self.t * 4))
                local k = 0.55 + 0.45 * fl
                ring:SetBackdropBorderColor(0.48 + 0.52 * k, 0.40 + 0.42 * k, 0.27 - 0.17 * k, 0.35 + 0.65 * fl)
            end)
            note:SetScript("OnHide", function() if ring then ring:Hide() end end)
            if f.HookScript then f:HookScript("OnHide", Hide) end
            if map.HookScript then map:HookScript("OnClick", Hide) end
            note:Hide()
        end
        note:SetFrameLevel((map:GetFrameLevel() or 1) + 20)
        ring:SetFrameLevel((map:GetFrameLevel() or 1) + 5)

        note.text:SetWidth(0)
        note.text:SetText(Text())
        local full = note.text:GetStringWidth() or 260
        local w = math.ceil(full * 0.56)
        note.text:SetWidth(w)
        local h = note.text:GetStringHeight() or 28
        note:SetSize(10 + w + 8 + 40 + 6 + 20 + 6, math.max(34, math.ceil(h) + 16))
        note.t = 0
        note:ClearAllPoints()
        note:SetPoint("RIGHT", map, "LEFT", -2, 0)
        ring:Show()
        note:Show()
        return true
    end

    local watch = CreateFrame("Frame")
    local acc = 0
    watch:SetScript("OnUpdate", function(_, elapsed)
        acc = acc + elapsed
        if acc < 0.25 then return end
        acc = 0
        if type(ForeverDungeonJournalDB) == "table" and ForeverDungeonJournalDB.brdRouteNoteSeen then
            watch:SetScript("OnUpdate", nil)
            return
        end
        local f = _G.ForeverDungeonJournalFrame
        if not (f and f:IsShown()) or (note and note:IsShown()) then return end
        if OnBrdQuests(f) and Show(f) then
            ForeverDungeonJournalDB = type(ForeverDungeonJournalDB) == "table" and ForeverDungeonJournalDB or {}
            ForeverDungeonJournalDB.brdRouteNoteSeen = true
        end
    end)

    function FDJ.ShowBrdRouteNote()
        local f = _G.ForeverDungeonJournalFrame
        if not (f and f:IsShown()) and FDJ.ToggleJournal then pcall(FDJ.ToggleJournal) end
        f = _G.ForeverDungeonJournalFrame
        if not f then return false end
        if FDJ.OpenBossPage then pcall(FDJ.OpenBossPage, "Blackrock Depths", 1) end
        if f.questsTab and f.questsTab:IsEnabled() then
            local click = f.questsTab:GetScript("OnClick")
            if click then pcall(click, f.questsTab) end
        end
        local ok, shown = pcall(Show, f)
        return ok and shown
    end
end
