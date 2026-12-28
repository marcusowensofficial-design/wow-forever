/**
 * World of Warcraft: Forever — Level 60 Masterclass Interactive Guide Widgets
 * Powers three data-driven interactive widgets embedded directly inside Masterclass guides:
 *  1. 'loot-contention'  -> 220-item x 28-spec Tier 1 Loot Contention, SR & Loot Council Matrix
 *  2. 'raid-budget'      -> Post-Deflation Weekly Raid Gold Burn Calculator + Powderfuse Ceilings
 *  3. 'boss-dispel-matrix' -> 23-Boss Dispel, Utility, Pet-Hazard & 1-Click /rw Macro Grid
 */
(function () {
  'use strict';

  const esc = s => (typeof window.escapeHtml === 'function'
    ? window.escapeHtml(String(s ?? ''))
    : String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const QUALITY_COLORS = { q5: '#ff8000', q4: '#a335ee', q3: '#0070dd', q2: '#1eff00', q1: '#ffffff' };

  function getIntel() {
    return window.WOW_ENDGAME_INTEL || null;
  }

  function getLiveConsumablePrice(name, fallback) {
    const byName = window.WOW_MARKET_SCAN_DATA?.byName;
    if (byName) {
      const hit = byName[name.toLowerCase()];
      if (hit && (hit.minBuyout || hit.med14)) {
        return (hit.minBuyout || hit.med14) / 10000;
      }
    }
    const bench = getIntel()?.consumableBenchmarks?.[name];
    if (bench) return bench.minGold || bench.medGold || fallback;
    return fallback;
  }

  function fmtGold(g) {
    if (!Number.isFinite(g)) return '—';
    if (g >= 1) return `${g.toFixed(2)}g`;
    return `${Math.round(g * 100)}s`;
  }

  // =========================================================================
  // 1. TIER 1 LOOT CONTENTION & SOFT-RESERVE MATRIX
  // =========================================================================
  function renderLootContentionShell() {
    const intel = getIntel();
    if (!intel) return '';
    const raids = ['All', 'Hyjal Summit (20m)', 'Barrow Deeps (10m)', "Onyxia's Lair (40m)", 'Undermine Reals', 'Crafted / Prof', 'Rep / PvP / DMF'];
    const specOpts = (intel.specs || []).map(s => `<option value="${esc(s.label)}">${esc(s.label)} (${esc(s.role)})</option>`).join('');

    return `
      <section class="mc-widget" data-mc-widget="loot-contention" aria-label="Tier 1 Loot Contention and Soft Reserve Matrix">
        <div class="mc-widget-head">
          <div>
            <span class="mc-widget-kicker">LIVE 28-SPEC CROSS-INDEX · BUILD ${esc(intel.build)}</span>
            <h3 class="mc-widget-title">Interactive Tier 1 Loot Contention &amp; Soft-Reserve Matrix</h3>
          </div>
          <div class="mc-widget-stats">
            <span class="mc-pill"><strong>${intel.totalSpecs}</strong> Specs Indexed</span>
            <span class="mc-pill"><strong>${intel.totalUniqueRaidBisItems}</strong> Raid BiS #1 Items</span>
          </div>
        </div>
        <div class="mc-controls">
          <label class="mc-field">
            <span>Filter by Your Spec</span>
            <select class="mc-select" data-mc-spec aria-label="Filter loot contention by specialization">
              <option value="">All 28 Specs (Guild / Loot Council View)</option>
              ${specOpts}
            </select>
          </label>
          <label class="mc-field">
            <span>Raid / Source</span>
            <select class="mc-select" data-mc-raid aria-label="Filter loot contention by raid or source">
              ${raids.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}
            </select>
          </label>
          <label class="mc-field">
            <span>Contention Tier</span>
            <select class="mc-select" data-mc-tier aria-label="Filter by contention tier">
              <option value="all">All Tiers</option>
              <option value="mega">Mega-Contested (6+ Specs — SR Trap)</option>
              <option value="high">High Contention (3–5 Specs)</option>
              <option value="smart">Smart SR / Free Loot (1–2 Specs)</option>
              <option value="norng">Zero RNG (Crafted &amp; Undermine Reals)</option>
            </select>
          </label>
          <label class="mc-field mc-field-grow">
            <span>Search Item or Boss</span>
            <input type="search" class="mc-input" data-mc-search placeholder="e.g. Chillhowl, Wild King, Moonsplitter, Waist..." aria-label="Search Tier 1 BiS item or boss" />
          </label>
        </div>
        <div class="mc-summary-bar" data-mc-summary></div>
        <div class="mc-table-wrap">
          <table class="mc-table">
            <thead>
              <tr>
                <th>Item &amp; Slot</th>
                <th>Boss / Source</th>
                <th>Contention</th>
                <th>Specs Sharing BiS #1</th>
                <th>SR / Loot Council Verdict</th>
              </tr>
            </thead>
            <tbody data-mc-tbody></tbody>
          </table>
        </div>
      </section>
    `;
  }

  function bindLootContention(root) {
    const intel = getIntel();
    if (!intel) return;
    const specSel = root.querySelector('[data-mc-spec]');
    const raidSel = root.querySelector('[data-mc-raid]');
    const tierSel = root.querySelector('[data-mc-tier]');
    const searchInp = root.querySelector('[data-mc-search]');
    const tbody = root.querySelector('[data-mc-tbody]');
    const summaryEl = root.querySelector('[data-mc-summary]');

    const renderRows = () => {
      const spec = specSel?.value || '';
      const raid = raidSel?.value || 'All';
      const tier = tierSel?.value || 'all';
      const q = (searchInp?.value || '').trim().toLowerCase();

      const rows = (intel.lootMatrix || []).filter(item => {
        if (spec && !item.specs.includes(spec)) return false;
        if (raid !== 'All' && item.raid !== raid) return false;
        if (tier === 'mega' && item.count < 6) return false;
        if (tier === 'high' && (item.count < 3 || item.count > 5)) return false;
        if (tier === 'smart' && (item.count > 2 || item.isCraft || item.isReal)) return false;
        if (tier === 'norng' && !item.isCraft && !item.isReal) return false;
        if (q) {
          const hay = `${item.name} ${item.slot} ${item.source} ${item.raid} ${item.specs.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const uncontested = rows.filter(r => r.count <= 2 && !r.isCraft && !r.isReal).length;
      const mega = rows.filter(r => r.count >= 6).length;
      const zeroRng = rows.filter(r => r.isCraft || r.isReal).length;

      if (summaryEl) {
        summaryEl.innerHTML = `
          <span>Showing <strong>${rows.length}</strong> BiS #1 items${spec ? ` for <strong>${esc(spec)}</strong>` : ''}</span>
          <span class="mc-badge mc-badge-green">✓ ${uncontested} Smart SR (1–2 specs)</span>
          <span class="mc-badge mc-badge-red">🔥 ${mega} Mega-Contested (6+)</span>
          <span class="mc-badge mc-badge-blue">⚒️ ${zeroRng} Zero-RNG Craft/Real</span>
        `;
      }

      const slice = rows.slice(0, 80);
      tbody.innerHTML = slice.length
        ? slice.map(it => {
          const color = QUALITY_COLORS[it.q] || '#a335ee';
          const badgeCls = it.isCraft || it.isReal ? 'mc-badge-blue'
            : it.count >= 6 ? 'mc-badge-red'
            : it.count >= 3 ? 'mc-badge-gold' : 'mc-badge-green';
          const specsHtml = it.specs.map(s => `<span class="mc-spec-chip ${s === spec ? 'is-match' : ''}">${esc(s)}</span>`).join('');
          return `
            <tr>
              <td>
                <a href="https://www.wowhead.com/forever/item=${it.id}" target="_blank" rel="noopener noreferrer" style="color:${color};font-weight:700;text-decoration:none;">${esc(it.name)}</a>
                <div class="mc-sub">${esc(it.slot)}</div>
              </td>
              <td>
                <div style="font-weight:600;color:#e2e8f0;">${esc(it.raid)}</div>
                <div class="mc-sub">${esc(it.source)}</div>
              </td>
              <td><span class="mc-badge ${badgeCls}">${it.count} ${it.count === 1 ? 'spec' : 'specs'}</span></td>
              <td><div class="mc-spec-list">${specsHtml}</div></td>
              <td class="mc-verdict">${esc(it.srAdvice)}</td>
            </tr>
          `;
        }).join('') + (rows.length > 80 ? `<tr><td colspan="5" class="mc-more">Showing top 80 of ${rows.length} matches — narrow by Spec, Raid, or Search to inspect specific slots.</td></tr>` : '')
        : `<tr><td colspan="5" class="mc-more">No Tier 1 BiS items match this filter combination.</td></tr>`;
    };

    [specSel, raidSel, tierSel].forEach(el => el && el.addEventListener('change', renderRows));
    if (searchInp) searchInp.addEventListener('input', renderRows);
    renderRows();
  }

  // =========================================================================
  // 2. POST-DEFLATION RAID BUDGET CALCULATOR + MISTER GRAPHED CEILINGS
  // =========================================================================
  const ROLE_LOADOUTS = {
    tank: {
      label: 'Tank (Warrior / Paladin / Bear)',
      farmName: 'ZF Boss Route / Strat Live Orb Tanking',
      farmGph: 65,
      budget: [
        { name: 'Elixir of Fortitude', qtyPerHr: 1, fb: 0.19 },
        { name: 'Elixir of the Mongoose', qtyPerHr: 1, fb: 0.34 },
        { name: 'Greater Stoneshield Potion', qtyPerHr: 3, fb: 0.35 },
        { name: 'Dense Sharpening Stone', qtyPerHr: 2, fb: 0.07 },
        { name: 'Smoked Desert Dumplings', qtyPerHr: 2, fb: 0.17 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 0.5, fb: 1.16 }
      ],
      parse: [
        { name: 'Flask of the Titans', qtyPerHr: 0.5, fb: 15.96 },
        { name: 'Elixir of the Mongoose', qtyPerHr: 1.5, fb: 0.34 },
        { name: 'Greater Stoneshield Potion', qtyPerHr: 6, fb: 0.35 },
        { name: 'Elemental Sharpening Stone', qtyPerHr: 2, fb: 2.95 },
        { name: 'Winterfall Firewater', qtyPerHr: 3, fb: 1.00 },
        { name: 'Greater Fire Protection Potion', qtyPerHr: 1.5, fb: 0.67 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 1.5, fb: 1.16 }
      ]
    },
    melee: {
      label: 'Melee DPS (Warrior / Rogue / Ret / Enh / Cat)',
      farmName: 'BRD Pickpocket/Boss or ZF Solo Farm',
      farmGph: 60,
      budget: [
        { name: 'Elixir of the Mongoose', qtyPerHr: 1, fb: 0.34 },
        { name: 'Dense Sharpening Stone', qtyPerHr: 4, fb: 0.07 },
        { name: 'Grilled Squid', qtyPerHr: 4, fb: 0.03 },
        { name: 'Major Healing Potion', qtyPerHr: 1, fb: 0.25 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 0.5, fb: 1.16 }
      ],
      parse: [
        { name: 'Flask of the Titans', qtyPerHr: 0.5, fb: 15.96 },
        { name: 'Elixir of the Mongoose', qtyPerHr: 1.5, fb: 0.34 },
        { name: 'Elemental Sharpening Stone', qtyPerHr: 2, fb: 2.95 },
        { name: 'Winterfall Firewater', qtyPerHr: 3, fb: 1.00 },
        { name: 'Mighty Rage Potion', qtyPerHr: 4, fb: 0.80 },
        { name: 'Grilled Squid', qtyPerHr: 4, fb: 0.03 },
        { name: 'Greater Fire Protection Potion', qtyPerHr: 1.5, fb: 0.67 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 1.5, fb: 1.16 }
      ]
    },
    hunter: {
      label: 'Hunter (BM / MM / Survival)',
      farmName: 'Dire Maul: North Solo Tribute Runs',
      farmGph: 90,
      budget: [
        { name: 'Elixir of the Mongoose', qtyPerHr: 1, fb: 0.34 },
        { name: 'Grilled Squid', qtyPerHr: 4, fb: 0.03 },
        { name: 'Major Mana Potion', qtyPerHr: 2, fb: 0.87 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 0.5, fb: 1.16 }
      ],
      parse: [
        { name: 'Flask of Distilled Wisdom', qtyPerHr: 0.5, fb: 16.85 },
        { name: 'Elixir of the Mongoose', qtyPerHr: 1.5, fb: 0.34 },
        { name: 'Major Mana Potion', qtyPerHr: 5, fb: 0.87 },
        { name: 'Dark Rune', qtyPerHr: 2, fb: 1.50 },
        { name: 'Grilled Squid', qtyPerHr: 4, fb: 0.03 },
        { name: 'Greater Fire Protection Potion', qtyPerHr: 1.5, fb: 0.67 }
      ]
    },
    caster: {
      label: 'Caster DPS (Mage / Warlock / Shadow / Ele / Balance)',
      farmName: 'Dire Maul: East Lashers + Rich Thorium',
      farmGph: 75,
      budget: [
        { name: 'Greater Arcane Elixir', qtyPerHr: 1, fb: 0.88 },
        { name: 'Elixir of Shadow Power', qtyPerHr: 1, fb: 0.53 },
        { name: 'Runn Tum Tuber Surprise', qtyPerHr: 4, fb: 0.10 },
        { name: 'Major Mana Potion', qtyPerHr: 2, fb: 0.87 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 0.5, fb: 1.16 }
      ],
      parse: [
        { name: 'Flask of Supreme Power', qtyPerHr: 0.5, fb: 15.98 },
        { name: 'Greater Arcane Elixir', qtyPerHr: 1.5, fb: 0.88 },
        { name: 'Elixir of Shadow Power', qtyPerHr: 1.5, fb: 0.53 },
        { name: 'Major Mana Potion', qtyPerHr: 5, fb: 0.87 },
        { name: 'Dark Rune', qtyPerHr: 3, fb: 1.50 },
        { name: 'Runn Tum Tuber Surprise', qtyPerHr: 4, fb: 0.10 },
        { name: 'Greater Fire Protection Potion', qtyPerHr: 1.5, fb: 0.67 }
      ]
    },
    healer: {
      label: 'Healer (Priest / Paladin / Shaman / Druid)',
      farmName: 'Disenchant Arbitrage + Herbalism / Dual-Spec Farm',
      farmGph: 60,
      budget: [
        { name: 'Nightfin Soup', qtyPerHr: 4, fb: 0.01 },
        { name: 'Major Mana Potion', qtyPerHr: 3, fb: 0.87 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 0.5, fb: 1.16 }
      ],
      parse: [
        { name: 'Flask of Distilled Wisdom', qtyPerHr: 0.5, fb: 16.85 },
        { name: 'Nightfin Soup', qtyPerHr: 4, fb: 0.01 },
        { name: 'Major Mana Potion', qtyPerHr: 6, fb: 0.87 },
        { name: 'Dark Rune', qtyPerHr: 4, fb: 1.50 },
        { name: 'Greater Fire Protection Potion', qtyPerHr: 1.5, fb: 0.67 },
        { name: 'Greater Nature Protection Potion', qtyPerHr: 1.5, fb: 1.16 }
      ]
    }
  };

  function renderRaidBudgetShell() {
    const intel = getIntel();
    const ceilings = (intel?.graphedCeilings || []).slice(0, 10);
    return `
      <section class="mc-widget" data-mc-widget="raid-budget" aria-label="Weekly Raid Gold Burn Calculator">
        <div class="mc-widget-head">
          <div>
            <span class="mc-widget-kicker">LIVE DEC 27 AH BENCHMARKS · POWDERFUSE CEILINGS</span>
            <h3 class="mc-widget-title">Interactive Weekly Raid Gold Burn &amp; Farm Payback Calculator</h3>
          </div>
          <div class="mc-toggle-group" role="group" aria-label="Consumable tier mode">
            <button type="button" class="mc-toggle-btn active" data-mc-mode="budget">🪙 Budget Farm Night</button>
            <button type="button" class="mc-toggle-btn" data-mc-mode="parse">🔥 Full Umbrinoth / Parse</button>
          </div>
        </div>
        <div class="mc-controls">
          <label class="mc-field mc-field-grow">
            <span>Select Your Raid Role</span>
            <select class="mc-select" data-mc-role aria-label="Select raid role">
              ${Object.entries(ROLE_LOADOUTS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
            </select>
          </label>
          <label class="mc-field">
            <span>Raid Hours / Week (<strong data-mc-hrs-val>4</strong>h)</span>
            <input type="range" min="2" max="12" step="1" value="4" data-mc-hrs aria-label="Raid hours per week" />
          </label>
        </div>
        <div class="mc-kpi-grid" data-mc-kpis></div>
        <div class="mc-table-wrap">
          <table class="mc-table">
            <thead>
              <tr><th>Consumable</th><th>Qty / Week</th><th>Live AH Unit</th><th>Weekly Total</th></tr>
            </thead>
            <tbody data-mc-budget-body></tbody>
          </table>
        </div>
        <details class="mc-details">
          <summary>⚖️ Inspect Mister Graphed's Powderfuse Port Hard Vendor Ceilings (Riverglades 78.2, 51.9)</summary>
          <div class="mc-table-wrap" style="margin-top:0.6rem;">
            <table class="mc-table">
              <thead><tr><th>Reagent / Item</th><th>Mister Graphed Ceiling</th><th>Live AH Min</th><th>Status</th></tr></thead>
              <tbody>
                ${ceilings.map(c => {
                  const pct = c.ahMinGold != null && c.ceilingGold > 0 ? Math.round((c.ahMinGold / c.ceilingGold) * 100) : null;
                  const status = c.ahMinGold == null ? 'Vendor-Only Direct Buy'
                    : pct >= 85 ? '⚠️ Near Ceiling — Buy from Graphed if AH spikes!'
                    : pct >= 40 ? '📈 Watchlist (' + pct + '% of ceiling)'
                    : '✓ Safe AH Buy (' + pct + '% of ceiling)';
                  return `<tr><td><strong>${esc(c.name)}</strong></td><td>${fmtGold(c.ceilingGold)}</td><td>${c.ahMinGold != null ? fmtGold(c.ahMinGold) : 'Vendor Only'}</td><td class="mc-sub">${status}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    `;
  }

  function bindRaidBudget(root) {
    let mode = 'budget';
    const roleSel = root.querySelector('[data-mc-role]');
    const hrsInp = root.querySelector('[data-mc-hrs]');
    const hrsVal = root.querySelector('[data-mc-hrs-val]');
    const kpis = root.querySelector('[data-mc-kpis]');
    const tbody = root.querySelector('[data-mc-budget-body]');

    const render = () => {
      const roleKey = roleSel?.value || 'melee';
      const hrs = Number(hrsInp?.value || 4);
      if (hrsVal) hrsVal.textContent = String(hrs);
      const cfg = ROLE_LOADOUTS[roleKey] || ROLE_LOADOUTS.melee;
      const list = cfg[mode] || cfg.budget;
      const otherList = cfg[mode === 'budget' ? 'parse' : 'budget'];

      let total = 0;
      const rowsHtml = list.map(item => {
        const unit = getLiveConsumablePrice(item.name, item.fb);
        const qty = Math.max(1, Math.ceil(item.qtyPerHr * hrs));
        const sub = unit * qty;
        total += sub;
        return `<tr><td><strong>${esc(item.name)}</strong></td><td>${qty}x</td><td>${fmtGold(unit)}</td><td><strong>${fmtGold(sub)}</strong></td></tr>`;
      }).join('');

      let otherTotal = 0;
      otherList.forEach(item => {
        otherTotal += getLiveConsumablePrice(item.name, item.fb) * Math.max(1, Math.ceil(item.qtyPerHr * hrs));
      });

      const farmMins = Math.max(5, Math.round((total / cfg.farmGph) * 60));
      const savings = Math.max(0, otherTotal - total);

      if (kpis) {
        kpis.innerHTML = `
          <div class="mc-kpi"><span class="mc-kpi-label">Weekly Burn (${hrs}h)</span><strong class="mc-kpi-val">${fmtGold(total)}</strong><span class="mc-sub">${fmtGold(total / hrs)} / hr</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">Farm Payback Time</span><strong class="mc-kpi-val">${farmMins} min</strong><span class="mc-sub">${esc(cfg.farmName)} (~${cfg.farmGph}g/h)</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">${mode === 'budget' ? 'Saved vs. Full Parse' : 'Extra Cost vs. Budget'}</span><strong class="mc-kpi-val">${fmtGold(mode === 'budget' ? savings : Math.max(0, total - otherTotal))}</strong><span class="mc-sub">${mode === 'budget' ? '85% output, fraction of gold' : 'Worth it on Umbrinoth & Wild King'}</span></div>
        `;
      }
      if (tbody) tbody.innerHTML = rowsHtml;
    };

    root.querySelectorAll('[data-mc-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-mc-mode') || 'budget';
        root.querySelectorAll('[data-mc-mode]').forEach(b => b.classList.toggle('active', b === btn));
        render();
      });
    });
    if (roleSel) roleSel.addEventListener('change', render);
    if (hrsInp) hrsInp.addEventListener('input', render);
    render();
  }

  // =========================================================================
  // 3. 23-BOSS DISPEL, UTILITY & /RW MACRO GRID
  // =========================================================================
  function renderBossDispelShell() {
    const intel = getIntel();
    if (!intel) return '';
    const tags = ['All', 'Magic', 'Curse', 'Disease', 'Poison', 'Fear/Tremor', 'Interrupt', 'Pet-Hazard', 'Dec 16-18 Hotfix'];
    return `
      <section class="mc-widget" data-mc-widget="boss-dispel-matrix" aria-label="23-Boss Dispel and Utility Matrix">
        <div class="mc-widget-head">
          <div>
            <span class="mc-widget-kicker">ALL 23 TIER 1 ENCOUNTERS · COPY-PASTE /RW MACROS</span>
            <h3 class="mc-widget-title">Interactive 23-Boss Dispel, Utility &amp; Wipe-Prevention Grid</h3>
          </div>
          <select class="mc-select" data-mc-boss-raid aria-label="Filter bosses by raid" style="max-width:210px;">
            <option value="All">All 23 Tier 1 Bosses</option>
            <option value="Barrow Deeps (10m)">Barrow Deeps (9 Bosses)</option>
            <option value="Hyjal Summit (20m)">Hyjal Summit (13 Bosses)</option>
            <option value="Onyxia's Lair (40m)">Onyxia's Lair (40m)</option>
          </select>
        </div>
        <div class="mc-pill-row" data-mc-tag-pills>
          ${tags.map((t, i) => `<button type="button" class="mc-filter-pill ${i === 0 ? 'active' : ''}" data-mc-tag="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        <div class="mc-table-wrap">
          <table class="mc-table">
            <thead>
              <tr><th>Boss &amp; Wing</th><th>Dispel / Utility Duty</th><th>Critical RL Note</th><th>/rw Call</th></tr>
            </thead>
            <tbody data-mc-boss-body></tbody>
          </table>
        </div>
      </section>
    `;
  }

  function bindBossDispel(root) {
    const intel = getIntel();
    if (!intel) return;
    let activeTag = 'All';
    const raidSel = root.querySelector('[data-mc-boss-raid]');
    const tbody = root.querySelector('[data-mc-boss-body]');

    const render = () => {
      const raid = raidSel?.value || 'All';
      const bosses = (intel.bossDispelMatrix || []).filter(b => {
        if (raid !== 'All' && b.raid !== raid) return false;
        if (activeTag !== 'All' && !b.tags.includes(activeTag)) return false;
        return true;
      });

      tbody.innerHTML = bosses.length
        ? bosses.map((b, idx) => `
          <tr>
            <td>
              <strong>${esc(b.name)}</strong>
              <div class="mc-sub">${esc(b.raid)} · ${esc(b.wing)}</div>
              <div class="mc-spec-list" style="margin-top:0.25rem;">
                ${b.tags.map(t => `<span class="mc-badge ${t === 'Pet-Hazard' ? 'mc-badge-red' : t === 'Dec 16-18 Hotfix' ? 'mc-badge-gold' : 'mc-badge-blue'}">${esc(t)}</span>`).join('')}
              </div>
            </td>
            <td>${esc(b.dispel)}</td>
            <td class="mc-verdict">${esc(b.keyNote)}</td>
            <td>
              <button type="button" class="mc-copy-btn" data-mc-copy-idx="${idx}" title="Copy /rw macro to clipboard">📋 Copy /rw</button>
            </td>
          </tr>
        `).join('')
        : `<tr><td colspan="4" class="mc-more">No bosses match this filter.</td></tr>`;

      tbody.querySelectorAll('[data-mc-copy-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const b = bosses[Number(btn.getAttribute('data-mc-copy-idx'))];
          if (!b?.rw) return;
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(b.rw).catch(() => {});
          }
          btn.textContent = '✓ Copied!';
          setTimeout(() => { btn.textContent = '📋 Copy /rw'; }, 1400);
        });
      });
    };

    root.querySelectorAll('[data-mc-tag]').forEach(pill => {
      pill.addEventListener('click', () => {
        activeTag = pill.getAttribute('data-mc-tag') || 'All';
        root.querySelectorAll('[data-mc-tag]').forEach(p => p.classList.toggle('active', p === pill));
        render();
      });
    });
    if (raidSel) raidSel.addEventListener('change', render);
    render();
  }

  // =========================================================================
  // 4. "AM I READY FOR HYJAL & UMBRINOTH?" THROUGHPUT & PARSE DIAGNOSTIC
  // =========================================================================
  const PARSE_KILLERS = {
    Tank: [
      'Pulling without Hit/Expertise — missed opening Shield Slam/Bloodthirst/Maul forces DPS to threat-cap.',
      'Not tracking boss Parry-Haste or letting melee stand in front of Amethrax / Umbrinoth.',
      'Running pure mitigation gear on farm bosses where threat is the real raid DPS bottleneck.',
      'Skipping Skill-20 Camp Object buffs (Sharpening Wheel / Enchanted Lute) in 10m split raids.',
      'Missing 5-second threat stabilization call on Onyxia P3 landing and Old Gloomlurker swaps.'
    ],
    Healer: [
      'Spamming max-rank heals on 4–8 minute un-world-buffed fights instead of binding a downranked bread-and-butter rank.',
      'Holding Major Mana Potion & Dark Rune until 10% mana instead of popping your first potion at 70% mana on cooldown.',
      'Dispelling Hunter/Warlock pets on Umbrinoth (detonates the raid!) or dispelling Disease in melee on Ancient of Decay.',
      'Skipping Pix Xizzix Serenity Field / Libram of Economy & Mana Well camp buff in 10-mans.',
      'Not pre-casting into predictable tank bursts (Amethrax Jagged Wounds, Umbrinoth Infernal Slash, Wild King Dreamfall).'
    ],
    DPS: [
      'Importing 2019 Classic World-Buffed crit stacking instead of capping Hit (9% melee/ranged, 16% minus talents for casters) & Expertise.',
      'Skipping Skill-20 Camp Object buffs when your 10m split lacks a Druid, Paladin, or Shaman.',
      'Ripping threat in the first 2 globals without Blessing of Salvation — dying at 92% costs 100% of your parse.',
      'Forgetting Elixir of Demonslaying + saving burst CDs for Umbrinoth 20% Chaos Burn (8:30 hard berserk needs ~850–950+ DPS per DPS).',
      'Holding 2–3 minute cooldowns too long instead of fitting an extra cast on 5–8 minute Tier 1 encounters.'
    ]
  };

  function renderParseDiagnosticShell() {
    const intel = getIntel();
    const specs = intel?.specs || [];
    return `
      <section class="mc-widget" data-mc-widget="parse-diagnostic" aria-label="Hyjal and Umbrinoth Throughput Readiness Self-Diagnostic">
        <div class="mc-widget-head">
          <div>
            <span class="mc-widget-kicker">UMBRINOTH 5,500 RAID DPS WALL · SELF-DIAGNOSTIC</span>
            <h3 class="mc-widget-title">Am I Ready for Barrow Deeps, Hyjal Summit &amp; Umbrinoth?</h3>
          </div>
          <span class="mc-badge mc-badge-gold">Build 1.60.1.71619 Benchmarks</span>
        </div>
        <div class="mc-controls">
          <label class="mc-field mc-field-grow">
            <span>Your Spec</span>
            <select class="mc-select" data-pd-spec aria-label="Select spec for readiness check">
              ${specs.map(s => `<option value="${esc(s.label)}" data-role="${esc(s.role)}">${esc(s.label)} (${esc(s.role)})</option>`).join('')}
            </select>
          </label>
          <label class="mc-field">
            <span>Your Single-Target Boss Output (<strong data-pd-val>780</strong> <span data-pd-unit>DPS</span>)</span>
            <input type="range" min="250" max="1400" step="25" value="780" data-pd-dps aria-label="Single target boss DPS or HPS" />
          </label>
        </div>
        <div class="mc-pill-row" data-pd-checks>
          <label class="mc-filter-pill"><input type="checkbox" data-pd-chk="hit" checked /> Hit / Expertise / Def Capped</label>
          <label class="mc-filter-pill"><input type="checkbox" data-pd-chk="camp" checked /> Skill-20 Camp Buffs Active</label>
          <label class="mc-filter-pill"><input type="checkbox" data-pd-chk="cons" /> Full Raid Elixirs / Mana Pots</label>
          <label class="mc-filter-pill"><input type="checkbox" data-pd-chk="demon" /> Demonslaying / Dark Rune Burn</label>
          <label class="mc-filter-pill"><input type="checkbox" data-pd-chk="pet" checked /> Pet-Safe Dispel &amp; Threat Discipline</label>
        </div>
        <div class="mc-kpi-grid" data-pd-kpis></div>
        <div class="wd-card" style="margin-top:0.5rem;">
          <h4 data-pd-killers-title>🎯 Top 5 Parse Killers to Fix First</h4>
          <ul class="cd-diff-list" data-pd-killers></ul>
        </div>
      </section>
    `;
  }

  function bindParseDiagnostic(root) {
    const specSel = root.querySelector('[data-pd-spec]');
    const dpsInp = root.querySelector('[data-pd-dps]');
    const valEl = root.querySelector('[data-pd-val]');
    const unitEl = root.querySelector('[data-pd-unit]');
    const kpis = root.querySelector('[data-pd-kpis]');
    const killersEl = root.querySelector('[data-pd-killers]');
    const killersTitle = root.querySelector('[data-pd-killers-title]');

    const render = () => {
      const opt = specSel?.selectedOptions?.[0];
      const rawRole = opt?.getAttribute('data-role') || 'DPS';
      const roleBucket = /Tank/i.test(rawRole) ? 'Tank' : /Heal/i.test(rawRole) ? 'Healer' : 'DPS';
      const val = Number(dpsInp?.value || 780);
      if (valEl) valEl.textContent = String(val);
      if (unitEl) unitEl.textContent = roleBucket === 'Healer' ? 'HPS' : 'DPS';

      const checks = [...root.querySelectorAll('[data-pd-chk]')];
      const checkedCount = checks.filter(c => c.checked).length;

      // Target thresholds for Barrow W1 / Hyjal 20m / Umbrinoth 8:30 (5,500 raid DPS across 6 DPS + tank = ~850+ per DPS)
      const targets = roleBucket === 'Tank' ? [350, 475, 575]
        : roleBucket === 'Healer' ? [400, 575, 725]
        : [525, 725, 900];

      const effective = val + (checkedCount >= 4 ? 75 : checkedCount <= 2 ? -75 : 0);
      const tier = effective >= targets[2] && checkedCount >= 4 ? 'UMBRINOTH READY (S)'
        : effective >= targets[1] && checkedCount >= 3 ? 'HYJAL 13/13 READY (A)'
        : effective >= targets[0] ? 'BARROW WING 1 + ONYXIA (B)'
        : 'NEEDS PRE-BIS / SKIP UPGRADES (C)';

      const gap = Math.max(0, targets[2] - effective);
      if (kpis) {
        kpis.innerHTML = `
          <div class="mc-kpi"><span class="mc-kpi-label">Tier 1 Readiness Grade</span><strong class="mc-kpi-val" style="font-size:1.05rem;">${esc(tier)}</strong><span class="mc-sub">${checkedCount}/5 Forever execution checks passed</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">Umbrinoth 8:30 Benchmark</span><strong class="mc-kpi-val">${targets[2]}+ ${roleBucket === 'Healer' ? 'HPS' : 'DPS'}</strong><span class="mc-sub">${gap === 0 ? '✓ Clears 5,500 Raid DPS share cleanly!' : `Need ~+${gap} ${roleBucket === 'Healer' ? 'HPS' : 'DPS'} (or full consumes/caps)`}</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">Hyjal Summit 20m Target</span><strong class="mc-kpi-val">${targets[1]}+ ${roleBucket === 'Healer' ? 'HPS' : 'DPS'}</strong><span class="mc-sub">Post-Dec-16 nerf comfortable clear</span></div>
        `;
      }
      if (killersTitle) killersTitle.textContent = `🎯 Top 5 ${roleBucket} Parse Killers in WoW Forever 1.60.1`;
      if (killersEl) {
        killersEl.innerHTML = (PARSE_KILLERS[roleBucket] || PARSE_KILLERS.DPS).map(k => `<li>${esc(k)}</li>`).join('');
      }
    };

    if (specSel) specSel.addEventListener('change', render);
    if (dpsInp) dpsInp.addEventListener('input', render);
    root.querySelectorAll('[data-pd-chk]').forEach(c => c.addEventListener('change', render));
    render();
  }

  window.renderEndgameMasterclassWidget = function (widgetKey) {
    if (widgetKey === 'loot-contention') return renderLootContentionShell();
    if (widgetKey === 'raid-budget') return renderRaidBudgetShell();
    if (widgetKey === 'boss-dispel-matrix') return renderBossDispelShell();
    if (widgetKey === 'parse-diagnostic') return renderParseDiagnosticShell();
    if (widgetKey === 'hardcore-planner' && typeof window.renderHardcorePlannerMarkup === 'function') {
      return window.renderHardcorePlannerMarkup();
    }
    return '';
  };

  window.bindEndgameMasterclassWidget = function (widgetKey, mountElem) {
    if (!mountElem || !widgetKey) return;
    if (widgetKey === 'hardcore-planner' && typeof window.bindHardcorePlanner === 'function') {
      window.bindHardcorePlanner(mountElem);
      return;
    }
    const root = mountElem.querySelector(`[data-mc-widget="${widgetKey}"]`);
    if (!root) return;
    if (widgetKey === 'loot-contention') bindLootContention(root);
    else if (widgetKey === 'raid-budget') bindRaidBudget(root);
    else if (widgetKey === 'boss-dispel-matrix') bindBossDispel(root);
    else if (widgetKey === 'parse-diagnostic') bindParseDiagnostic(root);
  };
})();
