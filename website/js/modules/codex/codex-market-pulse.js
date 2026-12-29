/**
 * World of Warcraft: Forever - Market Pulse & Economy Intelligence Dashboard
 * Turns multi-week AH scan history + order-book ladders into actionable economy views:
 *   - KPI Overview Strip (realm freshness, supply value, snipes, deals, vendor flips)
 *   - Raid Night Basket & Server Economy Trend Graph (Melee, Caster, Healer, Tank, Core Mats)
 *   - Category Price Index Cards (click any segment to jump to filtered Item DB)
 *   - Actionable Market Movers Tabs (Instant Snipes, Biggest Dips, Biggest Gainers,
 *     Most Volatile Swings, Weekly Buy/Sell Timing)
 *
 * Exposed as window.renderMarketPulse() and window.buildMarketPulseStripHtml().
 */
(function () {
  'use strict';

  const Q_COLORS = { 0: '#9d9d9d', 1: '#f8fafc', 2: '#1eff00', 3: '#0070dd', 4: '#a335ee', 5: '#ff8000' };

  // Curated WoW Forever endgame baskets (all item IDs verified active on PvE AH)
  const BASKETS = {
    melee: {
      label: '⚔️ Melee Raid Night',
      color: '#f59e0b',
      desc: '2h Hyjal / Barrow Deeps melee consumable pack (1 Flask, 4 Elixirs, 4 Firewater, 2 Stones, 4 Food, 5 Burst Pots)',
      items: [
        { id: 274274, name: 'Flask of Natural Aggression', qty: 1 },
        { id: 13452, name: 'Elixir of the Mongoose', qty: 2 },
        { id: 250351, name: 'Elixir of the Grizzly', qty: 2 },
        { id: 246948, name: 'Distilled Firewater', qty: 4 },
        { id: 18262, name: 'Elemental Sharpening Stone', qty: 2 },
        { id: 250070, name: 'Bear Bruscitti', qty: 4 },
        { id: 250943, name: 'Major Frenzy Potion', qty: 5 }
      ]
    },
    caster: {
      label: '🔮 Caster Raid Night',
      color: '#a855f7',
      desc: '2h caster raid pack (1 Flask, 4 Elixirs, 8 Mana Pots, 5 Spellblasting Pots, 4 Dark Runes, 4 Food)',
      items: [
        { id: 13512, name: 'Flask of Supreme Power', qty: 1 },
        { id: 13454, name: 'Greater Arcane Elixir', qty: 2 },
        { id: 250337, name: 'Elixir of the Owl', qty: 2 },
        { id: 13444, name: 'Major Mana Potion', qty: 8 },
        { id: 250937, name: 'Major Spellblasting Potion', qty: 5 },
        { id: 20520, name: 'Dark Rune', qty: 4 },
        { id: 13931, name: 'Nightfin Soup', qty: 4 }
      ]
    },
    healer: {
      label: '💚 Healer Raid Night',
      color: '#4ade80',
      desc: '2h healer raid pack (1 Flask, 4 Elixirs, 10 Mana Pots, 5 Dark Runes, 4 Sage\'s Tea)',
      items: [
        { id: 13511, name: 'Flask of Distilled Wisdom', qty: 1 },
        { id: 250333, name: "Greater Cleric's Elixir", qty: 2 },
        { id: 250341, name: 'Greater Mageblood Elixir', qty: 2 },
        { id: 13444, name: 'Major Mana Potion', qty: 10 },
        { id: 20520, name: 'Dark Rune', qty: 5 },
        { id: 249870, name: "Sage's Tea", qty: 4 }
      ]
    },
    tank: {
      label: '🛡️ Tank Raid Night',
      color: '#38bdf8',
      desc: '2h tank raid pack (1 Titans Flask, 4 Elixirs, 6 Stoneshields, 5 Healing Pots, 4 Turtle Stew)',
      items: [
        { id: 13510, name: 'Flask of the Titans', qty: 1 },
        { id: 250329, name: 'Elixir of the Phalanx', qty: 2 },
        { id: 13453, name: 'Elixir of Brute Force', qty: 2 },
        { id: 13455, name: 'Greater Stoneshield Potion', qty: 6 },
        { id: 13446, name: 'Major Healing Potion', qty: 5 },
        { id: 250068, name: 'Savory Turtle Stew', qty: 4 }
      ]
    },
    mats: {
      label: '💎 Core Mats Index',
      color: '#f472b6',
      desc: 'Server inflation index: 1 Black Lotus, 10 Dreamfoil, 1 Arcanite Bar, 1 Arcane Crystal, 2 LBS, 2 GEE, 10 Illusion Dust, 1 Nexus Crystal',
      items: [
        { id: 13468, name: 'Black Lotus', qty: 1 },
        { id: 13463, name: 'Dreamfoil', qty: 10 },
        { id: 12360, name: 'Arcanite Bar', qty: 1 },
        { id: 12363, name: 'Arcane Crystal', qty: 1 },
        { id: 14344, name: 'Large Brilliant Shard', qty: 2 },
        { id: 16203, name: 'Greater Eternal Essence', qty: 2 },
        { id: 16204, name: 'Illusion Dust', qty: 10 },
        { id: 20725, name: 'Nexus Crystal', qty: 1 }
      ]
    }
  };

  let activeBasket = 'melee';
  let activeTab = 'snipes';
  let pulseCache = null; // invalidated whenever lastScanTime or activeRealm changes

  function T() { return window.WOW_MARKET_TOOLS; }
  function C() { return window.WOW_MARKET_CHARTS; }

  function medianNum(arr) {
    if (!arr.length) return 0;
    const s = [...arr].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  /** Builds a historical time series [{ day, dateStr, value }] for one basket across historyDays. */
  function computeBasketSeries(basketKey) {
    const t = T();
    const def = BASKETS[basketKey];
    const m = t.market();
    if (!def || !m) return { points: [], breakdown: [], nowTotal: 0, avgTotal: 0, deltaPct: 0 };

    const itemMaps = def.items.map((it) => {
      const e = t.price(it.id);
      const pts = t.historyPoints(e);
      const byDay = new Map(pts.map((p) => [p.day, p.price]));
      const nowPrice = e ? (t.isListed(e) ? e.minBuyout : (e.med14 || e.minBuyout || 0)) : 0;
      const medPrice = e ? (e.ma || e.med14 || nowPrice) : 0;
      return { ...it, entry: e, byDay, nowPrice, medPrice };
    });

    const days = Array.isArray(m.historyDays) && m.historyDays.length >= 2
      ? m.historyDays
      : [...new Set(itemMaps.flatMap((x) => [...x.byDay.keys()]))].sort((a, b) => a - b);

    const lastKnown = new Map();
    const points = [];
    for (const d of days) {
      let sum = 0;
      let covered = 0;
      for (const it of itemMaps) {
        const p = it.byDay.get(d);
        if (p > 0) lastKnown.set(it.id, p);
        const use = p > 0 ? p : (lastKnown.get(it.id) || 0);
        if (use > 0) {
          sum += use * it.qty;
          covered++;
        }
      }
      // Require at least 60% of the basket to have price data on that day
      if (covered >= Math.ceil(itemMaps.length * 0.6)) {
        points.push({ day: d, dateStr: t.formatEpochDay(d), value: Math.round(sum) });
      }
    }

    const nowTotal = itemMaps.reduce((s, it) => s + it.nowPrice * it.qty, 0);
    const avgTotal = points.length
      ? Math.round(points.reduce((s, p) => s + p.value, 0) / points.length)
      : itemMaps.reduce((s, it) => s + it.medPrice * it.qty, 0);
    const deltaPct = avgTotal > 0 ? (nowTotal - avgTotal) / avgTotal : 0;
    const minPt = points.length ? points.reduce((a, b) => (b.value < a.value ? b : a), points[0]) : null;
    const maxPt = points.length ? points.reduce((a, b) => (b.value > a.value ? b : a), points[0]) : null;

    return { points, breakdown: itemMaps, nowTotal, avgTotal, deltaPct, minPt, maxPt };
  }

  /** Precomputes Movers, Snipes, Dips, Gainers, Volatility, Weekday Timing, and Category Indices. */
  function computePulse() {
    const t = T();
    const m = t?.market();
    const db = window.WOW_ITEM_DATABASE;
    if (!t || !m?.prices) return null;

    const sig = `${m.activeRealm || ''}:${m.lastScanTime || 0}:${Object.keys(m.prices).length}`;
    if (pulseCache && pulseCache.sig === sig) return pulseCache;

    const dbById = new Map();
    const cats = db?.meta?.cats || [];
    const kinds = db?.meta?.kinds || [];
    const icons = db?.meta?.icons || [];
    if (db?.rows) {
      for (const r of db.rows) dbById.set(Number(r[0]), r);
    }

    const snipes = [];
    const dips = [];
    const gainers = [];
    const volatile = [];
    const timing = [];
    let listedCount = 0;
    let dealsCount = 0;
    let totalUnits = 0;

    // Economy segment buckets
    const segments = [
      { key: 'consumables', label: '🧪 Flasks & Elixirs', filter: { preset: 'consumables' }, deltas: [], count: 0 },
      { key: 'herbs', label: '🌿 Herbs', filter: { cat: 'trade:herb', onlyAH: true }, deltas: [], count: 0 },
      { key: 'metals', label: '⛏️ Ores & Bars', filter: { cat: 'trade:metal', onlyAH: true }, deltas: [], count: 0 },
      { key: 'enchanting', label: '✨ Enchanting Mats', filter: { cat: 'trade:enchanting', onlyAH: true }, deltas: [], count: 0 },
      { key: 'cloth_leather', label: '🧵 Cloth & Leather', filter: { cat: 'trade:cloth', onlyAH: true }, deltas: [], count: 0 },
      { key: 'boe_epics', label: '💎 Lv 50–60 BoE Epics', filter: { preset: 'boe60' }, deltas: [], count: 0 },
      { key: 'forever_boe', label: '✦ New in Forever BoEs', filter: { preset: 'new_boe' }, deltas: [], count: 0 },
      { key: 'recipes', label: '📜 Recipes & Plans', filter: { cat: 'recipe', onlyAH: true }, deltas: [], count: 0 }
    ];
    const segByKey = Object.fromEntries(segments.map((s) => [s.key, s]));

    for (const [idStr, e] of Object.entries(m.prices)) {
      if (!e || !t.isListed(e)) continue;
      listedCount++;
      totalUnits += e.qty || 1;
      const id = Number(idStr);
      const row = dbById.get(id);
      const name = row ? row[1] : (e.name || `Item #${id}`);
      const q = row ? Math.min(row[2], 5) : 1;
      const icon = row && row[7] >= 0 ? icons[row[7]] : '';
      const cat = row ? (cats[row[5]] || '') : '';
      const kind = row ? (kinds[row[6]] || '') : '';
      const isNew = row ? (row[10] & 1) !== 0 : false;
      const bind = row ? Number(row[8]) : 0;
      const req = row ? Number(row[4]) : 0;

      if (t.isDeal(e)) dealsCount++;

      const base = e.ma || e.med14 || 0;
      const delta = t.pctChange(e);
      const liq = t.liquidityInfo(e);
      const ptsCount = t.historyPoints(e).length;

      // Feed category indices (active items with >= 3 scans & >= 5s baseline so copper noise doesn't dominate)
      if (ptsCount >= 3 && base >= 500 && !e.v) {
        const pushSeg = (k) => {
          const s = segByKey[k];
          if (s) { s.count++; s.deltas.push(Math.max(-0.9, Math.min(3, delta))); }
        };
        if (cat.startsWith('consumable')) pushSeg('consumables');
        if (cat === 'trade:herb' || /herb/i.test(kind)) pushSeg('herbs');
        if (cat === 'trade:metal' || /metal|stone/i.test(kind)) pushSeg('metals');
        if (cat === 'trade:enchanting' || /enchanting/i.test(kind)) pushSeg('enchanting');
        if (cat === 'trade:cloth' || cat === 'trade:leather') pushSeg('cloth_leather');
        if (bind === 2 && q >= 4 && req >= 50) pushSeg('boe_epics');
        if (isNew && bind === 2) pushSeg('forever_boe');
        if (cat.startsWith('recipe')) pushSeg('recipes');
      }

      const itemObj = { id, name, q, icon, cat, kind, e, base, delta, liq, ptsCount };

      // 1. Instant Snipes
      const sn = t.snipeInfo(e);
      if (sn) snipes.push({ ...itemObj, snipe: sn });

      // Skip random-suffix variants and low-value / illiquid noise for Movers
      const isLiquid = liq.tier === 'high' || (liq.tier === 'medium' && (e.qty >= 4 || (e.l || 0) >= 3));
      if (!e.v && isLiquid && base >= 2000 && ptsCount >= 5) {
        // 2. Biggest Dips (at least 18% below historical median)
        if (delta <= -0.18) {
          dips.push({ ...itemObj, savings: base - e.minBuyout });
        }
        // 3. Biggest Gainers (at least 22% above historical median, cap extreme 1-seller spikes)
        if (delta >= 0.22 && delta <= 6.0 && (e.l || 2) >= 2) {
          gainers.push({ ...itemObj, premium: e.minBuyout - base });
        }
        // 4. Most Volatile (high swing % across trimmed history)
        const vol = t.volatility(e);
        if (vol && vol.swingPct >= 0.4 && vol.swingPct <= 10.0) {
          volatile.push({ ...itemObj, vol });
        }
        // 5. Weekly Timing (clear weekday spread >= 15%)
        const dow = t.dayOfWeekProfile(e);
        if (dow && dow.spreadPct >= 0.15 && dow.spreadPct <= 5.0) {
          timing.push({ ...itemObj, dow });
        }
      }
    }

    snipes.sort((a, b) => b.snipe.totalProfit - a.snipe.totalProfit || b.snipe.unitProfit - a.snipe.unitProfit);
    dips.sort((a, b) => a.delta - b.delta);
    gainers.sort((a, b) => b.delta - a.delta);
    volatile.sort((a, b) => b.vol.swingPct - a.vol.swingPct);
    timing.sort((a, b) => b.dow.spreadPct - a.dow.spreadPct);

    const categoryStats = segments.map((s) => ({
      ...s,
      medDelta: medianNum(s.deltas)
    }));

    const baskets = {};
    for (const k of Object.keys(BASKETS)) baskets[k] = computeBasketSeries(k);

    pulseCache = {
      sig,
      listedCount,
      dealsCount,
      totalUnits,
      flipsCount: (m.vendorFlips || []).length,
      historyDaysCount: (m.historyDays || []).length,
      snipes,
      dips,
      gainers,
      volatile,
      timing,
      categoryStats,
      baskets
    };
    return pulseCache;
  }

  function iconTag(icon, q, size = 28) {
    const t = T();
    const url = icon
      ? (/^https?:\/\//i.test(icon) ? icon : `https://wow.zamimg.com/images/wow/icons/medium/${icon}.jpg`)
      : 'https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg';
    return `<img src="${t.esc(url)}" alt="" width="${size}" height="${size}" loading="lazy" style="border-radius:5px;border:1.5px solid ${Q_COLORS[q] || '#94a3b8'};background:#0f172a;flex-shrink:0;" onerror="this.src='https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg'">`;
  }

  /** Compact 4-card Live Economy Pulse strip rendered at the top of the Item DB. */
  window.buildMarketPulseStripHtml = function () {
    const t = T();
    const p = computePulse();
    if (!t || !p) return '';

    const melee = p.baskets.melee;
    const topDip = p.dips[0];
    const topGain = p.gainers[0];
    const topSnipe = p.snipes[0];

    return `
      <div class="mkt-pulse-strip" aria-label="Live market highlights">
        <div class="mkt-pulse-strip-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:#f5d061;font-weight:700;">⚔️ Melee Raid Basket</span>
            <span style="font-size:0.72rem;font-weight:700;color:${melee.deltaPct <= 0 ? '#4ade80' : '#f87171'};">${t.esc(t.formatSignedPct(melee.deltaPct))} vs avg</span>
          </div>
          <div style="font-size:1.05rem;font-weight:800;color:#facc15;font-variant-numeric:tabular-nums;">${t.esc(t.formatCopper(melee.nowTotal))}</div>
          <div style="font-size:0.71rem;color:#94a3b8;">2h Hyjal pack · ${p.historyDaysCount}d scan series</div>
        </div>

        <div class="mkt-pulse-strip-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:#4ade80;font-weight:700;">⚡ Top Instant Snipe</span>
            <span style="font-size:0.72rem;color:#94a3b8;">${p.snipes.length} active</span>
          </div>
          ${topSnipe ? `
            <button type="button" class="mkt-row-item-btn" data-pulse-inspect="${topSnipe.id}" style="color:${Q_COLORS[topSnipe.q]};font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.esc(topSnipe.name)}</button>
            <div style="font-size:0.73rem;color:#cbd5e1;"><strong style="color:#facc15;">${t.esc(t.formatCopper(topSnipe.snipe.buyout))}</strong> → ${t.esc(t.formatCopper(topSnipe.snipe.secondBuyout))} <strong style="color:#4ade80;">(+${t.esc(t.formatCopper(topSnipe.snipe.unitProfit))}/ea)</strong></div>
          ` : '<div style="font-size:0.8rem;color:#64748b;">No active snipes in current scan</div>'}
        </div>

        <div class="mkt-pulse-strip-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:#f472b6;font-weight:700;">📉 Deepest Liquid Dip</span>
            <span style="font-size:0.72rem;color:#94a3b8;">${p.dips.length} dips</span>
          </div>
          ${topDip ? `
            <button type="button" class="mkt-row-item-btn" data-pulse-inspect="${topDip.id}" style="color:${Q_COLORS[topDip.q]};font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.esc(topDip.name)}</button>
            <div style="font-size:0.73rem;color:#cbd5e1;"><strong style="color:#facc15;">${t.esc(t.formatCopper(topDip.e.minBuyout))}</strong> <strong style="color:#f472b6;">(${t.esc(t.formatSignedPct(topDip.delta))})</strong> vs ${t.esc(t.formatGoldShort(topDip.base))}</div>
          ` : '<div style="font-size:0.8rem;color:#64748b;">No major dips right now</div>'}
        </div>

        <div class="mkt-pulse-strip-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:#38bdf8;font-weight:700;">🚀 Top Surge (Sell Now)</span>
            <button type="button" class="mkt-mini-btn" id="mkt-strip-open-pulse">Full Pulse →</button>
          </div>
          ${topGain ? `
            <button type="button" class="mkt-row-item-btn" data-pulse-inspect="${topGain.id}" style="color:${Q_COLORS[topGain.q]};font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.esc(topGain.name)}</button>
            <div style="font-size:0.73rem;color:#cbd5e1;"><strong style="color:#facc15;">${t.esc(t.formatCopper(topGain.e.minBuyout))}</strong> <strong style="color:#4ade80;">(${t.esc(t.formatSignedPct(topGain.delta))})</strong> vs ${t.esc(t.formatGoldShort(topGain.base))}</div>
          ` : '<div style="font-size:0.8rem;color:#64748b;">Market trading steady</div>'}
        </div>
      </div>`;
  };

  function renderMoverRows(pulse) {
    const t = T();
    const ch = C();
    const rows = pulse[activeTab] || [];
    if (rows.length === 0) {
      return `<tr><td colspan="5" style="padding:2rem;text-align:center;color:#94a3b8;">No items qualify in this category for the current scan.</td></tr>`;
    }

    return rows.slice(0, 40).map((it) => {
      const watched = t.watchlist.has(it.id);
      let col2;
      let col3;
      let col4;

      if (activeTab === 'snipes') {
        col2 = `<strong style="color:#facc15;">${t.esc(t.formatCopper(it.snipe.buyout))}</strong><div style="font-size:0.71rem;color:#94a3b8;">${it.snipe.qty}× at Tier 1</div>`;
        col3 = `<span style="color:#cbd5e1;">${t.esc(t.formatCopper(it.snipe.secondBuyout))}</span><div style="font-size:0.71rem;color:#64748b;">ref ${t.esc(t.formatCopper(it.snipe.ref))}</div>`;
        col4 = `<strong style="color:#4ade80;">+${t.esc(t.formatCopper(it.snipe.unitProfit))}/ea</strong><div style="font-size:0.71rem;color:#34d399;">−${Math.round(it.snipe.pctOff * 100)}% · Σ ${t.esc(t.formatCopper(it.snipe.totalProfit))}</div>`;
      } else if (activeTab === 'dips' || activeTab === 'gainers') {
        const up = activeTab === 'gainers';
        col2 = `<strong style="color:#facc15;">${t.esc(t.formatCopper(it.e.minBuyout))}</strong><div style="font-size:0.71rem;color:#94a3b8;">${it.e.qty.toLocaleString()} listed</div>`;
        col3 = `<span style="color:#cbd5e1;">${t.esc(t.formatCopper(it.base))}</span><div style="font-size:0.71rem;color:#64748b;">${it.ptsCount} scan days</div>`;
        col4 = `<strong style="color:${up ? '#4ade80' : '#f472b6'};">${t.esc(t.formatSignedPct(it.delta))}</strong><div>${ch ? ch.miniSparklineSvg(it.e, 72, 20) : ''}</div>`;
      } else if (activeTab === 'volatile') {
        const pos = Math.round(it.vol.rangePos * 100);
        const posLabel = pos <= 25 ? 'Near Low (Buy)' : (pos >= 75 ? 'Near High (Sell)' : 'Mid-Range');
        const posCol = pos <= 25 ? '#4ade80' : (pos >= 75 ? '#fbbf24' : '#94a3b8');
        col2 = `<strong style="color:#facc15;">${t.esc(t.formatCopper(it.e.minBuyout))}</strong><div style="font-size:0.71rem;color:${posCol};font-weight:700;">${posLabel}</div>`;
        col3 = `<span style="color:#cbd5e1;">${t.esc(t.formatGoldShort(it.vol.low))} – ${t.esc(t.formatGoldShort(it.vol.high))}</span><div style="height:5px;border-radius:999px;background:#1e293b;margin-top:4px;position:relative;"><span style="position:absolute;left:${pos}%;top:-2px;width:7px;height:9px;border-radius:2px;background:#38bdf8;transform:translateX(-50%);"></span></div>`;
        col4 = `<strong style="color:#38bdf8;">${Math.round(it.vol.swingPct * 100)}% swing</strong><div>${ch ? ch.miniSparklineSvg(it.e, 72, 20) : ''}</div>`;
      } else {
        col2 = `<strong style="color:#4ade80;">${it.dow.bestBuyDay}</strong><div style="font-size:0.71rem;color:#cbd5e1;">avg ${t.esc(t.formatCopper(it.dow.bestBuyAvg))}</div>`;
        col3 = `<strong style="color:#fbbf24;">${it.dow.bestSellDay}</strong><div style="font-size:0.71rem;color:#cbd5e1;">avg ${t.esc(t.formatCopper(it.dow.bestSellAvg))}</div>`;
        col4 = `<strong style="color:#38bdf8;">+${Math.round(it.dow.spreadPct * 100)}% cycle</strong><div style="font-size:0.71rem;color:#94a3b8;">Now: ${t.esc(t.formatCopper(it.e.minBuyout))}</div>`;
      }

      return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.06);font-size:0.83rem;">
          <td style="padding:0.5rem 0.65rem;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              ${iconTag(it.icon, it.q, 30)}
              <div style="min-width:0;">
                <button type="button" class="mkt-row-item-btn" data-pulse-inspect="${it.id}" style="color:${Q_COLORS[it.q]};">${t.esc(it.name)}</button>
                <a href="${t.esc(t.umbralItemUrl(it.id))}" target="_blank" rel="noopener noreferrer" title="View on Umbral Market" aria-label="View ${t.esc(it.name)} on Umbral Market" style="color:#64748b;font-size:0.68rem;text-decoration:none;margin-left:0.25rem;">UM↗</a>
                <div style="font-size:0.72rem;color:#94a3b8;">${t.esc(it.kind || 'Item')} · <span style="color:${it.liq.color};">${t.esc(it.liq.label)}</span>${it.e?.sr > 0 ? ` · ${it.e.sr}% sold` : ''}</div>
              </div>
            </div>
          </td>
          <td style="padding:0.5rem 0.55rem;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;">${col2}</td>
          <td style="padding:0.5rem 0.55rem;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;">${col3}</td>
          <td style="padding:0.5rem 0.55rem;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;">${col4}</td>
          <td style="padding:0.5rem 0.55rem;text-align:right;white-space:nowrap;">
            <button type="button" data-pulse-star="${it.id}" aria-label="${watched ? 'Stop watching' : 'Watch'} ${t.esc(it.name)}" style="background:none;border:none;cursor:pointer;font-size:0.95rem;color:${watched ? '#fbbf24' : '#64748b'};margin-right:0.25rem;">${watched ? '★' : '☆'}</button>
            <button type="button" class="mkt-mini-btn" data-pulse-shop="${it.id}" data-pulse-name="${t.esc(it.name)}">+ List</button>
          </td>
        </tr>`;
    }).join('');
  }

  function moverHeaders() {
    if (activeTab === 'snipes') return ['Item', 'Tier 1 Buyout', 'Tier 2 / Ref', 'Est. Profit', 'Actions'];
    if (activeTab === 'dips') return ['Item', 'Live Buyout', 'Hist. Median', 'Dip & Trend', 'Actions'];
    if (activeTab === 'gainers') return ['Item', 'Live Buyout', 'Hist. Median', 'Surge & Trend', 'Actions'];
    if (activeTab === 'volatile') return ['Item', 'Live Price', 'Observed Range', 'Swing & Trend', 'Actions'];
    return ['Item', 'Cheapest Day', 'Peak Sell Day', 'Weekly Cycle', 'Actions'];
  }

  function renderView(mount, pulse) {
    const t = T();
    const ch = C();
    const m = t.market();
    const age = t.scanAge();
    const bDef = BASKETS[activeBasket];
    const bData = pulse.baskets[activeBasket];
    const headers = moverHeaders();

    mount.innerHTML = `
      <div class="mkt-pulse-wrapper" style="display:flex;flex-direction:column;gap:1.15rem;">
        <div class="section-heading-bar" style="margin-bottom:0.1rem;">
          <div>
            <button type="button" id="mkt-pulse-back" style="background:none;border:none;color:#7dd3fc;font-size:0.82rem;font-weight:600;cursor:pointer;padding:0;margin-bottom:0.4rem;">← Back to Item Database</button>
            <h2><span>📈</span> WoW Forever Market Pulse &amp; Economy Tracker</h2>
            <p class="section-subtext">Multi-week Auction House trends, raid-night consumable inflation baskets, instant order-book snipes, and weekly buy/sell timing across <strong>${pulse.historyDaysCount} scan days</strong> on <strong>${t.esc(m.activeRealm || 'PvE_Horde')}</strong>.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.4rem;align-items:center;">
              ${age ? `<span style="padding:0.2rem 0.6rem;border-radius:999px;font-size:0.74rem;font-weight:600;background:${age.stale ? 'rgba(239,68,68,0.14)' : 'rgba(234,179,8,0.12)'};border:1px solid ${age.stale ? 'rgba(239,68,68,0.4)' : 'rgba(234,179,8,0.3)'};color:${age.stale ? '#fca5a5' : '#facc15'};">💰 Scanned ${t.esc(age.dateStr)} (${t.esc(age.ago)})</span>` : ''}
              <button type="button" id="mkt-pulse-lists" class="mkt-preset-btn">🛒 Lists (${t.shopping.count()}) / My Realm AH</button>
              <button type="button" id="mkt-pulse-craft" class="mkt-preset-btn">⚒️ Craft Profit Finder →</button>
              <button type="button" id="mkt-pulse-de" class="mkt-preset-btn">✨ Disenchant Flips →</button>
              ${t.attributionHtml()}
            </div>
          </div>
        </div>

        <!-- KPI Strip -->
        <div class="mkt-kpi-grid">
          <div class="mkt-kpi-tile">
            <div class="mkt-stat-label">Active Listed Items</div>
            <div class="mkt-stat-val" style="color:#f8fafc;">${pulse.listedCount.toLocaleString()}</div>
            <div style="font-size:0.71rem;color:#94a3b8;">${pulse.totalUnits.toLocaleString()} total units on AH</div>
          </div>
          <div class="mkt-kpi-tile">
            <div class="mkt-stat-label">Instant Snipes</div>
            <div class="mkt-stat-val" style="color:#4ade80;">${pulse.snipes.length.toLocaleString()}</div>
            <div style="font-size:0.71rem;color:#94a3b8;">Tier 1 ≥22% under Tier 2</div>
          </div>
          <div class="mkt-kpi-tile">
            <div class="mkt-stat-label">Historical Deals</div>
            <div class="mkt-stat-val" style="color:#f472b6;">${pulse.dealsCount.toLocaleString()}</div>
            <div style="font-size:0.71rem;color:#94a3b8;">≥40% under usual low</div>
          </div>
          <div class="mkt-kpi-tile">
            <div class="mkt-stat-label">Liquid Dips / Surges</div>
            <div class="mkt-stat-val" style="color:#38bdf8;">${pulse.dips.length} / ${pulse.gainers.length}</div>
            <div style="font-size:0.71rem;color:#94a3b8;">Active movers vs baseline</div>
          </div>
          <div class="mkt-kpi-tile">
            <div class="mkt-stat-label">Vendor Flips</div>
            <div class="mkt-stat-val" style="color:#fb923c;">${pulse.flipsCount}</div>
            <div style="font-size:0.71rem;color:#94a3b8;">Risk-free below vendor</div>
          </div>
        </div>

        <!-- Raid Night Basket & Economy Index Graph -->
        <div class="mkt-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.65rem;">
            <div>
              <h3 class="mkt-card-title" style="margin-bottom:0.2rem;"><span>🧺 Raid Night Cost &amp; Economy Index</span></h3>
              <div style="font-size:0.76rem;color:#94a3b8;">${t.esc(bDef.desc)}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:1.15rem;font-weight:800;color:#facc15;font-variant-numeric:tabular-nums;">${t.esc(t.formatCopper(bData.nowTotal))}</div>
              <div style="font-size:0.73rem;font-weight:700;color:${bData.deltaPct <= 0 ? '#4ade80' : '#f87171'};">
                ${t.esc(t.formatSignedPct(bData.deltaPct))} vs ${t.esc(t.formatCopper(bData.avgTotal))} avg
                ${bData.minPt ? ` · Low ${t.esc(t.formatGoldShort(bData.minPt.value))} (${bData.minPt.dateStr})` : ''}
              </div>
            </div>
          </div>

          <div class="mkt-tab-bar" style="margin-bottom:0.7rem;">
            ${Object.entries(BASKETS).map(([k, b]) => `<button type="button" class="mkt-tab-btn ${activeBasket === k ? 'active' : ''}" data-basket="${k}">${b.label}</button>`).join('')}
            <button type="button" id="mkt-basket-shop-all" class="mkt-mini-btn" style="margin-left:auto;padding:0.35rem 0.72rem;font-size:0.76rem;">🛒 Add Full Basket to List</button>
          </div>

          ${ch ? ch.multiSeriesBasketChartSvg(bData.points, { key: activeBasket, color: bDef.color, label: bDef.label }) : ''}

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.4rem;margin-top:0.7rem;">
            ${bData.breakdown.map((it) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;padding:0.35rem 0.55rem;border-radius:7px;background:rgba(2,6,23,0.48);font-size:0.76rem;">
                <button type="button" class="mkt-row-item-btn" data-pulse-inspect="${it.id}" style="color:#e2e8f0;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.qty}× ${t.esc(it.name)}</button>
                <span style="color:#facc15;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums;">${t.esc(t.formatCopper(it.nowPrice * it.qty))}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Category Price Index Cards -->
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
            <strong style="color:#f5d061;font-size:0.86rem;">🗂 Economy Segments (Median Δ% vs Baseline — click to filter Item DB)</strong>
          </div>
          <div class="mkt-cat-grid">
            ${pulse.categoryStats.map((seg) => {
              const col = seg.medDelta >= 0.04 ? '#4ade80' : (seg.medDelta <= -0.04 ? '#f472b6' : '#cbd5e1');
              return `
                <button type="button" class="mkt-cat-card" data-seg-key="${seg.key}">
                  <div style="font-size:0.78rem;font-weight:700;color:#e2e8f0;">${seg.label}</div>
                  <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:0.28rem;">
                    <strong style="font-size:1rem;color:${col};font-variant-numeric:tabular-nums;">${t.esc(t.formatSignedPct(seg.medDelta))}</strong>
                    <span style="font-size:0.71rem;color:#64748b;">${seg.count} items →</span>
                  </div>
                </button>`;
            }).join('')}
          </div>
        </div>

        <!-- Actionable Market Movers Table -->
        <div class="mkt-card" style="padding:0.9rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.7rem;">
            <div class="mkt-tab-bar" role="tablist" aria-label="Market mover categories">
              ${[
                ['snipes', `⚡ Snipes (${pulse.snipes.length})`],
                ['dips', `📉 Biggest Dips (${pulse.dips.length})`],
                ['gainers', `🚀 Biggest Gainers (${pulse.gainers.length})`],
                ['volatile', `🌊 Volatile Swings (${pulse.volatile.length})`],
                ['timing', `📅 Weekly Timing (${pulse.timing.length})`]
              ].map(([k, lbl]) => `<button type="button" role="tab" aria-selected="${activeTab === k}" class="mkt-tab-btn ${activeTab === k ? 'active' : ''}" data-mover-tab="${k}">${lbl}</button>`).join('')}
            </div>
            <span style="font-size:0.74rem;color:#94a3b8;">Click any item to inspect its full graph &amp; order book.</span>
          </div>

          <div class="mkt-table-region" tabindex="0" role="region" aria-label="Market movers table">
            <table style="width:100%;border-collapse:collapse;min-width:620px;">
              <thead>
                <tr style="border-bottom:2px solid var(--border-subtle);font-size:0.74rem;color:var(--text-gold,#f5d061);text-transform:uppercase;letter-spacing:0.05em;background:rgba(0,0,0,0.25);">
                  <th scope="col" style="padding:0.6rem 0.65rem;text-align:left;">${headers[0]}</th>
                  <th scope="col" style="padding:0.6rem 0.55rem;text-align:right;">${headers[1]}</th>
                  <th scope="col" style="padding:0.6rem 0.55rem;text-align:right;">${headers[2]}</th>
                  <th scope="col" style="padding:0.6rem 0.55rem;text-align:right;">${headers[3]}</th>
                  <th scope="col" style="padding:0.6rem 0.55rem;text-align:right;">${headers[4]}</th>
                </tr>
              </thead>
              <tbody id="mkt-pulse-tbody">${renderMoverRows(pulse)}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    mount.querySelector('#mkt-pulse-back')?.addEventListener('click', () => {
      window.renderCodexItemDatabase?.();
    });
    mount.querySelector('#mkt-pulse-lists')?.addEventListener('click', () => {
      window.openMarketPanel?.('shop');
    });
    mount.querySelector('#mkt-pulse-craft')?.addEventListener('click', () => {
      window.renderCraftProfitFinder?.();
    });
    mount.querySelector('#mkt-pulse-de')?.addEventListener('click', () => {
      window.renderDisenchantFlips?.();
    });
    mount.querySelectorAll('[data-basket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBasket = btn.dataset.basket;
        renderView(mount, pulse);
      });
    });
    mount.querySelector('#mkt-basket-shop-all')?.addEventListener('click', (ev) => {
      for (const it of bData.breakdown) {
        t.shopping.add(it.id, it.qty, 0, it.name);
      }
      ev.currentTarget.textContent = '✓ Basket added!';
      ev.currentTarget.classList.add('added');
      ev.currentTarget.disabled = true;
    });
    mount.querySelectorAll('[data-seg-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const seg = pulse.categoryStats.find((s) => s.key === btn.dataset.segKey);
        if (seg && typeof window.renderCodexItemDatabase === 'function') {
          window.renderCodexItemDatabase(seg.filter);
        }
      });
    });
    mount.querySelectorAll('[data-mover-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.moverTab;
        renderView(mount, pulse);
      });
    });
    mount.addEventListener('click', (ev) => {
      const insp = ev.target.closest('[data-pulse-inspect]');
      if (insp) {
        window.openCodexItemModal?.(Number(insp.dataset.pulseInspect));
        return;
      }
      const star = ev.target.closest('[data-pulse-star]');
      if (star) {
        const on = t.watchlist.toggle(Number(star.dataset.pulseStar));
        star.textContent = on ? '★' : '☆';
        star.style.color = on ? '#fbbf24' : '#64748b';
        return;
      }
      const shop = ev.target.closest('[data-pulse-shop]');
      if (shop) {
        t.shopping.add(Number(shop.dataset.pulseShop), 1, 0, shop.dataset.pulseName || '');
        shop.textContent = '✓ Added';
        shop.classList.add('added');
        shop.disabled = true;
      }
    });
  }

  window.renderMarketPulse = function (opts = {}) {
    if (opts.tab) activeTab = opts.tab;
    if (opts.basket && BASKETS[opts.basket]) activeBasket = opts.basket;
    const mount = document.getElementById('codex-database-mount');
    if (!mount) return;
    mount.innerHTML = '<div style="padding:3rem 1rem;text-align:center;color:#94a3b8;">📈 Crunching multi-week AH economy trends...</div>';
    const ready = window.WOW_DATA_LOADER ? window.WOW_DATA_LOADER.ensure('database') : Promise.resolve();
    ready.then(() => {
      const pulse = computePulse();
      if (!pulse) {
        mount.innerHTML = '<div style="padding:3rem 1rem;text-align:center;color:#fca5a5;">Market data is missing, so Market Pulse cannot be computed.</div>';
        return;
      }
      renderView(mount, pulse);
    }).catch((err) => {
      mount.innerHTML = `<div style="padding:3rem 1rem;text-align:center;color:#fca5a5;">Could not load market data: ${T()?.esc(err?.message || 'network error')}</div>`;
    });
  };
})();
