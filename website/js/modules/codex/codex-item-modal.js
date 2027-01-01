/**
 * World of Warcraft: Forever - Native <dialog> Item Inspector & Market Deep-Dive Modal
 * Opens on item click from Item DB, Market Pulse, Craft Profit, or Disenchant Flips.
 * Displays: labeled price history chart, order-book depth & reset cost, weekday buy/sell
 * timing, full item stats & drop/vendor sources, "Used In Crafts" / "Craft vs Buy",
 * and Disenchant EV breakdown.
 *
 * Exposed as window.openCodexItemModal(itemId, fallbackName).
 */
(function () {
  'use strict';

  const Q_COLORS = { 0: '#9d9d9d', 1: '#f8fafc', 2: '#1eff00', 3: '#0070dd', 4: '#a335ee', 5: '#ff8000' };
  const BIND_MAP = { 0: '', 1: 'BoP', 2: 'BoE', 3: 'BoU', 4: 'Quest', 5: 'Quest' };
  const AH_CUT = 0.05;

  let rowLookup = null;
  let vendorPriceCache = null;
  let recipeIndexCache = null;
  let gatheringIndexCache = null;
  let currentItemId = 0;

  const GATHERING_ALIASES = {
    'copper ore': ['Copper Vein'],
    'rough stone': ['Copper Vein'],
    'tin ore': ['Tin Vein'],
    'coarse stone': ['Tin Vein'],
    'silver ore': ['Silver Vein', 'Ooze Covered Silver Vein'],
    'iron ore': ['Iron Deposit'],
    'heavy stone': ['Iron Deposit'],
    'gold ore': ['Gold Vein', 'Ooze Covered Gold Vein'],
    'mithril ore': ['Mithril Deposit', 'Ooze Covered Mithril Deposit'],
    'solid stone': ['Mithril Deposit', 'Ooze Covered Mithril Deposit'],
    'truesilver ore': ['Truesilver Deposit', 'Ooze Covered Truesilver Deposit'],
    'dark iron ore': ['Dark Iron Deposit'],
    'thorium ore': ['Small Thorium Vein', 'Rich Thorium Vein', 'Ooze Covered Rich Thorium Vein'],
    'dense stone': ['Small Thorium Vein', 'Rich Thorium Vein', 'Ooze Covered Rich Thorium Vein'],
    'arcane crystal': ['Rich Thorium Vein', 'Ooze Covered Rich Thorium Vein'],
    swiftthistle: ['Briarthorn', 'Mageroyal'],
    wildvine: ['Purple Lotus']
  };

  function T() { return window.WOW_MARKET_TOOLS; }
  function C() { return window.WOW_MARKET_CHARTS; }

  function ensureRowLookup() {
    const db = window.WOW_ITEM_DATABASE;
    if (!db?.rows) return null;
    if (rowLookup && rowLookup.src === db) return rowLookup;
    const byId = new Map();
    for (let i = 0; i < db.rows.length; i++) {
      byId.set(Number(db.rows[i][0]), { idx: i, row: db.rows[i] });
    }
    rowLookup = { src: db, byId, meta: db.meta || {} };
    return rowLookup;
  }

  function getVendorPrices() {
    if (T()?.unlimitedVendorPrices) return T().unlimitedVendorPrices();
    if (vendorPriceCache && vendorPriceCache.src === window.WOW_VENDORS_DATA) return vendorPriceCache.map;
    const map = {};
    const vendors = window.WOW_VENDORS_DATA?.vendors || {};
    for (const v of Object.values(vendors)) {
      for (const [id, s] of Object.entries(v.sells || {})) {
        if (s.c || s.lim || !(s.p > 0)) continue;
        const unit = s.p / (s.n || 1);
        if (map[id] == null || unit < map[id]) map[id] = unit;
      }
    }
    vendorPriceCache = { src: window.WOW_VENDORS_DATA, map };
    return map;
  }

  function getVendorsSelling(itemId) {
    const out = [];
    const vendors = window.WOW_VENDORS_DATA?.vendors || {};
    const key = String(itemId);
    for (const v of Object.values(vendors)) {
      const s = v?.sells?.[key];
      if (!s) continue;
      out.push({
        name: v.n || 'Vendor',
        zone: v.z || '',
        price: s.p || 0,
        stack: s.n || 1,
        lim: s.lim || 0,
        currency: s.c || ''
      });
    }
    out.sort((a, b) => (a.price || 1e9) - (b.price || 1e9));
    return out.slice(0, 6);
  }

  function ensureGatheringIndex() {
    const atlas = window.WOW_GATHERING_ZONES_DATA;
    if (!atlas?.zones) return null;
    if (gatheringIndexCache && gatheringIndexCache.src === atlas) return gatheringIndexCache;
    const byNode = new Map();
    for (const z of Object.values(atlas.zones)) {
      for (const n of z.nodes || []) {
        if (!n?.name || !(n.count > 0)) continue;
        const key = n.name.toLowerCase();
        if (!byNode.has(key)) byNode.set(key, { nodeName: n.name, kind: n.kind || 'herb', skill: Number(n.skill) || 1, zones: [] });
        byNode.get(key).zones.push({ slug: z.slug, name: z.name, count: n.count });
      }
    }
    gatheringIndexCache = { src: atlas, byNode };
    return gatheringIndexCache;
  }

  function getGatheringZones(itemName) {
    if (!itemName) return null;
    const idx = ensureGatheringIndex();
    if (!idx) return null;
    const lower = String(itemName).toLowerCase().trim();
    const targetNames = GATHERING_ALIASES[lower] || [itemName];
    const zoneTotals = new Map();
    const matchedNodes = [];
    let kind = 'herb';
    let minSkill = Infinity;

    for (const nodeName of targetNames) {
      const rec = idx.byNode.get(nodeName.toLowerCase());
      if (!rec) continue;
      matchedNodes.push(rec.nodeName);
      kind = rec.kind;
      if (rec.skill < minSkill) minSkill = rec.skill;
      for (const z of rec.zones) {
        const cur = zoneTotals.get(z.slug);
        if (cur) cur.count += z.count;
        else zoneTotals.set(z.slug, { slug: z.slug, name: z.name, count: z.count });
      }
    }
    if (zoneTotals.size === 0) return null;
    const zones = [...zoneTotals.values()].sort((a, b) => b.count - a.count).slice(0, 6);
    return {
      kind,
      skill: isFinite(minSkill) ? minSkill : 1,
      nodeNames: matchedNodes,
      totalZones: zoneTotals.size,
      zones
    };
  }

  function ensureRecipeIndex() {
    const profs = window.WOW_PROFESSIONS_DATA;
    if (!profs) return null;
    if (recipeIndexCache && recipeIndexCache.src === profs) return recipeIndexCache;
    const craftedBy = new Map(); // crafted itemId -> recipe[]
    const usedIn = new Map();    // reagent itemId -> recipe[]
    const db = ensureRowLookup();

    for (const [slug, prof] of Object.entries(profs)) {
      for (const rec of prof?.recipes || []) {
        if (!rec || rec.isCamp || !Array.isArray(rec.reagents) || rec.reagents.length === 0) continue;
        const entry = { ...rec, slug, profName: prof.name || slug };
        const id = Number(rec.id);
        const dbRow = db?.byId.get(id)?.row;
        const dbName = dbRow ? String(dbRow[1]).toLowerCase().trim() : '';
        if (id > 0 && (!dbName || dbName === String(rec.name || '').toLowerCase().trim())) {
          if (!craftedBy.has(id)) craftedBy.set(id, []);
          craftedBy.get(id).push(entry);
        }
        for (const rg of rec.reagents) {
          const rid = Number(rg.id);
          if (!(rid > 0)) continue;
          if (!usedIn.has(rid)) usedIn.set(rid, []);
          usedIn.get(rid).push({ recipe: entry, count: Number(rg.count) || 1 });
        }
      }
    }
    recipeIndexCache = { src: profs, craftedBy, usedIn };
    return recipeIndexCache;
  }

  function priceRecipe(rec) {
    const t = T();
    const vPrices = getVendorPrices();
    let cost = 0;
    let missing = false;
    const parts = [];
    for (const rg of rec.reagents || []) {
      const bc = t.bulkCost(rg.id, rg.count || 1, vPrices[rg.id] ?? null);
      if (!isFinite(bc.total)) {
        missing = true;
        parts.push({ ...rg, total: 0, src: '?' });
      } else {
        cost += bc.total;
        parts.push({ ...rg, total: bc.total, unit: bc.avgUnit, src: bc.source });
      }
    }
    const craftedEntry = t.price(rec.id);
    const dbRow = ensureRowLookup()?.byId.get(Number(rec.id))?.row;
    const bop = dbRow ? [1, 4, 5].includes(Number(dbRow[8])) : false;
    const ahSell = !bop && craftedEntry?.minBuyout > 0 ? t.safeSellPrice(craftedEntry) : 0;
    const vendorSell = Number(dbRow?.[9]) || 0;
    const makes = Math.max(1, Number(rec.createCount) || 1);
    const net = Math.max(ahSell * (1 - AH_CUT), vendorSell) * makes;
    return {
      cost,
      missing,
      parts,
      ahSell,
      makes,
      net,
      profit: !missing && net > 0 ? net - cost : null
    };
  }

  function renderCraftingSection(itemId, marketEntry) {
    const t = T();
    const idx = ensureRecipeIndex();
    if (!idx) {
      return `<div class="mkt-card" id="mkt-inspector-craft-card">
        <h2 class="mkt-card-title"><span>⚒️ Crafting &amp; Reagent Uses</span></h2>
        <div style="color:#94a3b8;font-size:0.8rem;">Loading profession recipes...</div>
      </div>`;
    }

    const crafted = idx.craftedBy.get(itemId) || [];
    const uses = idx.usedIn.get(itemId) || [];
    if (crafted.length === 0 && uses.length === 0) return '';

    let html = '<div class="mkt-card" id="mkt-inspector-craft-card"><h2 class="mkt-card-title"><span>⚒️ Crafting &amp; Reagent Economy</span></h2>';

    // 1. Crafted By (Craft vs Buy)
    if (crafted.length > 0) {
      const rec = crafted[0];
      const p = priceRecipe(rec);
      const buyCost = t.isListed(marketEntry) ? marketEntry.minBuyout * p.makes : 0;
      let verdictHtml = '';
      if (!p.missing && buyCost > 0) {
        const diff = buyCost - p.cost;
        verdictHtml = diff > 0
          ? `<div style="margin:0.4rem 0;padding:0.45rem 0.65rem;border-radius:7px;background:rgba(74,222,128,0.12);border:1px solid rgba(74,222,128,0.35);color:#4ade80;font-size:0.8rem;font-weight:700;">✓ Craft vs. Buy: Crafting saves ${t.esc(t.formatCopper(diff))} vs buying ${p.makes > 1 ? `${p.makes}× ` : ''}on the AH (${t.esc(t.formatCopper(p.cost))} craft vs ${t.esc(t.formatCopper(buyCost))} AH)</div>`
          : `<div style="margin:0.4rem 0;padding:0.45rem 0.65rem;border-radius:7px;background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.32);color:#fbbf24;font-size:0.8rem;font-weight:700;">🛒 Craft vs. Buy: Cheaper to buy on AH by ${t.esc(t.formatCopper(Math.abs(diff)))} (${t.esc(t.formatCopper(buyCost))} AH vs ${t.esc(t.formatCopper(p.cost))} craft)</div>`;
      }
      const matsList = p.parts.map((pt) => `
        <span style="display:inline-flex;align-items:center;gap:0.25rem;padding:0.15rem 0.45rem;border-radius:6px;background:rgba(2,6,23,0.55);border:1px solid rgba(148,163,184,0.18);font-size:0.75rem;">
          <span>${pt.count}× ${t.esc(pt.name)}</span>
          <strong style="color:${pt.src === 'Vendor' ? '#7dd3fc' : '#facc15'};">${pt.total > 0 ? t.esc(t.formatCopper(pt.total)) : '?'}</strong>
          <span style="color:#64748b;font-size:0.68rem;">(${t.esc(pt.src)})</span>
        </span>`).join('');

      html += `
        <div style="margin-bottom:${uses.length ? '0.85rem' : '0'};">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
            <span style="font-size:0.8rem;color:#cbd5e1;"><strong>Crafted by:</strong> ${t.esc(rec.profName)} (${rec.learn || 1})${p.makes > 1 ? ` · makes ${p.makes}×` : ''}</span>
            <button type="button" class="mkt-mini-btn" data-insp-add-reagents="${rec.slug}:${rec.id}">🛒 Add reagents to list</button>
          </div>
          ${verdictHtml}
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.45rem;">${matsList}</div>
        </div>`;
    }

    // 2. Used In Profitable Crafts
    if (uses.length > 0) {
      const scored = uses.map(({ recipe, count }) => {
        const pr = priceRecipe(recipe);
        return { recipe, count, ...pr };
      }).sort((a, b) => (b.profit ?? -1e12) - (a.profit ?? -1e12));

      const top = scored.slice(0, 8);
      html += `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.4rem;">
            <span style="font-size:0.78rem;color:#cbd5e1;"><strong>Used as reagent in ${uses.length} recipe${uses.length === 1 ? '' : 's'}</strong> (top by live craft profit)</span>
            <button type="button" class="mkt-mini-btn" data-insp-open-craft="${t.esc(ensureRowLookup()?.byId.get(itemId)?.row?.[1] || marketEntry?.name || '')}">Open in Craft Finder →</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.3rem;">
            ${top.map((u) => {
              const pCol = u.profit == null ? '#64748b' : (u.profit > 0 ? '#4ade80' : '#f87171');
              const pTxt = u.profit == null ? '—' : t.formatCopper(u.profit, { sign: true });
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding:0.35rem 0.55rem;border-radius:6px;background:rgba(2,6,23,0.45);font-size:0.78rem;">
                  <div style="min-width:0;">
                    <button type="button" class="mkt-row-item-btn" data-insp-jump-id="${u.recipe.id}" style="color:${Q_COLORS[Math.min(u.recipe.quality || 1, 5)]};">${t.esc(u.recipe.name)}</button>
                    <span style="color:#64748b;margin-left:0.35rem;font-size:0.72rem;">${t.esc(u.recipe.profName)} ${u.recipe.learn || 1} · uses ${u.count}×</span>
                  </div>
                  <div style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;">
                    <strong style="color:${pCol};">${t.esc(pTxt)}</strong>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`;
    }

    html += '</div>';
    return html;
  }

  function renderDisenchantSection(row, marketEntry) {
    const t = T();
    if (!row) return '';
    const q = Number(row[2]);
    const ilvl = Number(row[3]);
    if (q < 2 || q > 4) return '';
    const meta = ensureRowLookup()?.meta || {};
    const cat = (meta.cats && meta.cats[row[5]]) || '';
    const isWeapon = cat.startsWith('weapons');
    if (!isWeapon && !cat.startsWith('armor') && cat !== 'jewelry' && cat !== 'offhand') return '';
    const de = t.disenchantValue(q, ilvl, isWeapon);
    if (!de) return '';

    const diff = t.isListed(marketEntry) ? de.ev - marketEntry.minBuyout : null;
    const partsHtml = de.parts.map((p) => {
      const pct = p.chance >= 0.995 ? '100%' : `${Math.round(p.chance * 1000) / 10}%`;
      const cnt = p.min === p.max ? `${p.min}×` : `${p.min}–${p.max}×`;
      return `<span style="padding:0.15rem 0.45rem;border-radius:6px;background:rgba(2,6,23,0.55);border:1px solid rgba(168,85,247,0.28);font-size:0.75rem;color:#e2e8f0;">${pct} ${cnt} ${t.esc(p.name)} <strong style="color:#facc15;">${t.esc(t.formatCopper(p.unit))}</strong></span>`;
    }).join('');

    return `
      <div class="mkt-card">
        <h2 class="mkt-card-title">
          <span>✨ Disenchant Expected Value (Enchanting ${de.skill})</span>
          <span style="color:#c084fc;font-size:0.88rem;">${t.esc(t.formatCopper(de.ev))}</span>
        </h2>
        ${diff != null ? `<div style="font-size:0.78rem;margin-bottom:0.45rem;color:${diff > 0 ? '#4ade80' : '#94a3b8'};font-weight:${diff > 0 ? '700' : '500'};">${diff > 0 ? `✓ Profitable DE flip: +${t.esc(t.formatCopper(diff))} EV vs current AH buyout` : `Below current AH buyout by ${t.esc(t.formatCopper(Math.abs(diff)))}`}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">${partsHtml}</div>
      </div>`;
  }

  function buildModalHtml(itemId, fallbackName) {
    const t = T();
    const ch = C();
    const db = ensureRowLookup();
    const found = db?.byId.get(itemId);
    const row = found?.row || null;
    const meta = db?.meta || {};
    const e = t.price(itemId);

    const name = row ? row[1] : (e?.name || fallbackName || `Item #${itemId}`);
    const q = row ? Math.min(row[2], 5) : 1;
    const ilvl = row ? row[3] : 0;
    const req = row ? row[4] : 0;
    const kind = row && meta.kinds ? (meta.kinds[row[6]] || 'Item') : 'Item';
    const iconName = row && row[7] >= 0 && meta.icons?.[row[7]] ? meta.icons[row[7]] : 'inv_misc_questionmark';
    const bind = row ? (BIND_MAP[row[8]] || '') : '';
    const sell = row ? (row[9] || 0) : 0;
    const isNew = row ? (row[10] & 1) !== 0 : false;
    const stats = row ? (row[14] || '') : '';
    const consumableTip = window.WOW_CONSUMABLE_TOOLTIPS?.[String(itemId)] || '';
    const sList = row ? (row[13] || []) : [];

    const listed = t.isListed(e);
    const watched = t.watchlist.has(itemId);
    const snipe = t.snipeInfo(e);
    const deal = t.isDeal(e);
    const vol = t.volatility(e);
    const dow = t.dayOfWeekProfile(e);
    const liq = t.liquidityInfo(e);
    const supply = t.daysOfSupply(e);
    const delta = t.pctChange(e);
    const pts = t.historyPoints(e);
    const baseMed = e ? (e.ma || e.med14 || 0) : 0;
    const setInfo = window.WOW_GEAR_SETS_ITEM_MAP?.[itemId];
    const gathering = getGatheringZones(name);
    const exactFloor = !!(e && e.s > e.minBuyout && t.formatCopper(e.minBuyout) === t.formatCopper(e.s));
    const age = t.scanAge();
    const altMkt = !e ? t.findAlternateMarketItem?.(itemId, name) : null;

    // Drop & Vendor sources
    const drops = [];
    if (sList.length > 0 && meta.src) {
      const seen = new Set();
      for (const k of sList) {
        const pair = meta.src[k];
        if (!pair) continue;
        const instName = (meta.inst && meta.inst[pair[0]]) || pair[0];
        const key = `${pair[0]}:${pair[1]}`;
        if (!seen.has(key)) {
          seen.add(key);
          drops.push({ slug: pair[0], boss: pair[1], inst: instName });
        }
      }
    }
    const vendors = getVendorsSelling(itemId);

    const iconUrl = /^https?:\/\//i.test(iconName)
      ? iconName
      : `https://wow.zamimg.com/images/wow/icons/large/${iconName}.jpg`;

    const banners = [];
    if (snipe) {
      banners.push(`<div style="padding:0.5rem 0.7rem;border-radius:8px;background:rgba(74,222,128,0.14);border:1px solid rgba(74,222,128,0.42);color:#4ade80;font-size:0.8rem;font-weight:700;">⚡ Instant Snipe Alert: ${snipe.qty}× listed at ${t.esc(t.formatCopper(snipe.buyout))} vs next tier ${t.esc(t.formatCopper(snipe.secondBuyout))} (−${Math.round(snipe.pctOff * 100)}%, est. +${t.esc(t.formatCopper(snipe.unitProfit))}/ea after 5% cut)</div>`);
    }
    if (deal) {
      banners.push(`<div style="padding:0.5rem 0.7rem;border-radius:8px;background:rgba(244,114,182,0.13);border:1px solid rgba(244,114,182,0.42);color:#f472b6;font-size:0.8rem;font-weight:700;">🏷 Historical Deal: Listed ${Math.round(t.discount(e) * 100)}% below its usual low (${t.esc(t.formatCopper(t.typicalLow(e)))})</div>`);
    }
    if (listed && sell > 0 && e.minBuyout < sell) {
      banners.push(`<div style="padding:0.5rem 0.7rem;border-radius:8px;background:rgba(249,115,22,0.14);border:1px solid rgba(249,115,22,0.45);color:#fb923c;font-size:0.8rem;font-weight:700;">🔥 Vendor Arbitrage Flip: Buy at ${t.esc(t.formatCopper(e.minBuyout))} and vendor for ${t.esc(t.formatCopper(sell))} (+${t.esc(t.formatCopper(sell - e.minBuyout))}/ea instant profit)</div>`);
    }

    const marketSection = e ? `
      <div class="mkt-stat-strip">
        <div class="mkt-stat-box">
          <div class="mkt-stat-label">${listed ? 'Live AH Buyout' : 'Last Known Buyout'}</div>
          <div class="mkt-stat-val" style="color:#facc15;">${t.esc(t.formatCopper(e.minBuyout, exactFloor ? { exact: true } : {}))}</div>
          <div style="font-size:0.7rem;color:#94a3b8;">${listed ? `${(e.mq || e.qty || 1).toLocaleString()} at min · ${e.qty.toLocaleString()} total` : 'Not in latest scan'}</div>
        </div>
        <div class="mkt-stat-box">
          <div class="mkt-stat-label">Next Price Tier</div>
          <div class="mkt-stat-val" style="color:#e2e8f0;">${e.s ? t.esc(t.formatCopper(e.s, exactFloor ? { exact: true } : {})) : '—'}</div>
          <div style="font-size:0.7rem;color:#94a3b8;">${e.l ? `${e.l} separate auctions` : liq.label}</div>
        </div>
        <div class="mkt-stat-box">
          <div class="mkt-stat-label">Historical Median</div>
          <div class="mkt-stat-val" style="color:#cbd5e1;">${t.esc(t.formatCopper(baseMed))}</div>
          <div style="font-size:0.7rem;color:${delta >= 0.08 ? '#4ade80' : (delta <= -0.08 ? '#f472b6' : '#94a3b8')};font-weight:700;">${t.esc(t.formatSignedPct(delta))} vs med (${pts.length} scans)</div>
        </div>
        <div class="mkt-stat-box">
          <div class="mkt-stat-label">Observed Range</div>
          <div class="mkt-stat-val" style="font-size:0.84rem;color:#cbd5e1;">${vol ? `${t.esc(t.formatGoldShort(vol.low))} – ${t.esc(t.formatGoldShort(vol.high))}` : '—'}</div>
          <div style="font-size:0.7rem;color:${liq.color};font-weight:600;">${t.esc(liq.label)}${vol ? ` · ${Math.round(vol.swingPct * 100)}% swing` : ''}</div>
        </div>
        ${e.spd > 0 ? `
        <div class="mkt-stat-box">
          <div class="mkt-stat-label">Sales Velocity (TSM)</div>
          <div class="mkt-stat-val" style="color:#4ade80;">${e.spd >= 100 ? Math.round(e.spd) : e.spd}/day</div>
          <div style="font-size:0.7rem;color:#94a3b8;">${e.sr > 0 ? `${e.sr}% sell-through` : 'Region average'}${supply ? ` · <span style="color:${supply.color};font-weight:600;">${t.esc(supply.label)}</span>` : ''}</div>
        </div>` : ''}
      </div>

      <div class="mkt-inspector-grid">
        <div class="mkt-card">
          <h2 class="mkt-card-title">
            <span id="mkt-insp-hist-label">📈 Price History (${pts.length} Scan Days)</span>
            <span style="display:inline-flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
              ${pts.length > 14 ? `
                <span class="mkt-range-group" role="group" aria-label="Price history timeframe">
                  <button type="button" class="mkt-range-btn" data-insp-range="14" aria-pressed="false">14D</button>
                  ${pts.length > 30 ? '<button type="button" class="mkt-range-btn" data-insp-range="30" aria-pressed="false">30D</button>' : ''}
                  <button type="button" class="mkt-range-btn" data-insp-range="0" aria-pressed="true">All</button>
                </span>
              ` : ''}
              ${t.sellHintChip(e)}
            </span>
          </h2>
          <div id="mkt-insp-hist-svg">${ch ? ch.priceHistoryChartSvg(e, { id: itemId }) : ''}</div>
          ${t.sellHint(e) ? `<div style="margin-top:0.45rem;font-size:0.76rem;color:#cbd5e1;">💡 ${t.esc(t.sellHint(e).why)}</div>` : ''}
        </div>
        <div class="mkt-card">
          <h2 class="mkt-card-title">
            <span>📊 Order-Book Depth &amp; Reset Cost</span>
            <span style="color:#94a3b8;font-size:0.7rem;font-weight:600;">Top tiers</span>
          </h2>
          ${ch ? ch.orderBookChartSvg(e) : ''}
        </div>
      </div>

      ${dow ? `
        <div class="mkt-card">
          <h2 class="mkt-card-title">
            <span>📅 Weekly Buy / Sell Pattern (Median)</span>
            <span style="font-size:0.74rem;font-weight:700;color:#4ade80;">Buy ${dow.bestBuyDay} (${t.esc(t.formatGoldShort(dow.bestBuyAvg))}) · Sell ${dow.bestSellDay} (${t.esc(t.formatGoldShort(dow.bestSellAvg))}) · +${Math.round(dow.spreadPct * 100)}% spread</span>
          </h2>
          ${ch ? ch.dayOfWeekChartSvg(dow, { width: 520, height: 112 }) : ''}
        </div>
      ` : ''}
    ` : `
      <div class="mkt-card">
        <h2 class="mkt-card-title"><span>💰 Auction House Data</span></h2>
        <div style="color:#94a3b8;font-size:0.82rem;">No live AH listings recorded for this item${bind === 'BoP' ? ' (Bind on Pickup)' : ''}.${sell > 0 ? ` Vendor sell value: <strong style="color:#facc15;">${t.esc(t.formatCopper(sell))}</strong>.` : ''}</div>
        ${altMkt ? `
          <div style="margin-top:0.55rem;padding:0.55rem 0.7rem;border-radius:8px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.38);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <span style="font-size:0.8rem;color:#e0f2fe;">
              💡 <strong>Live AH version found:</strong> ${t.esc(altMkt.entry.name || name)} (#${altMkt.id}) — <strong style="color:#facc15;">${t.esc(t.formatCopper(altMkt.entry.minBuyout))}</strong>${altMkt.listed ? ` · ${altMkt.entry.qty.toLocaleString()} listed` : ' (recent scan)'}
            </span>
            <button type="button" class="mkt-mini-btn" data-insp-jump-id="${altMkt.id}">Open Live AH Data →</button>
          </div>
        ` : ''}
      </div>
    `;

    const sourcesHtml = (drops.length > 0 || vendors.length > 0 || stats || gathering) ? `
      <div class="mkt-card">
        <h2 class="mkt-card-title"><span>📦 Item Details &amp; Acquisition</span></h2>
        ${stats ? `<div style="color:#38bdf8;font-size:0.82rem;margin-bottom:0.45rem;">${t.esc(stats)}</div>` : ''}
        ${sell > 0 ? `<div style="color:#94a3b8;font-size:0.78rem;margin-bottom:0.4rem;">Vendor Sell Price: <strong style="color:#f8fafc;">${t.esc(t.formatCopper(sell))}</strong></div>` : ''}
        ${gathering ? `
          <div style="margin-top:0.35rem;">
            <div style="font-size:0.72rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.28rem;">
              Where to Farm (${gathering.kind === 'herb' ? 'Herbalism' : 'Mining'} ${gathering.skill} · Top ${gathering.zones.length}${gathering.totalZones > gathering.zones.length ? ` of ${gathering.totalZones}` : ''} Zones — click to open map)
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
              ${gathering.zones.map((z) => `<button type="button" class="mkt-mini-btn" data-insp-gather-zone="${t.esc(z.slug)}" data-insp-gather-nodes="${t.esc(gathering.nodeNames.join('|'))}" data-insp-gather-label="${t.esc(name)}">${gathering.kind === 'herb' ? '🌿' : '⛏️'} ${t.esc(z.name)} (${z.count})</button>`).join('')}
            </div>
          </div>` : ''}
        ${drops.length > 0 ? `
          <div style="margin-top:0.45rem;">
            <div style="font-size:0.72rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.25rem;">Boss &amp; Dungeon Drops</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
              ${drops.map((d) => `<button type="button" class="mkt-mini-btn" data-insp-dungeon="${t.esc(d.slug)}">🏰 ${t.esc(d.boss)} (${t.esc(d.inst)})</button>`).join('')}
            </div>
          </div>` : ''}
        ${vendors.length > 0 ? `
          <div style="margin-top:0.45rem;">
            <div style="font-size:0.72rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.25rem;">Sold by Vendors</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
              ${vendors.map((v) => `<span style="padding:0.15rem 0.45rem;border-radius:6px;background:rgba(2,6,23,0.55);border:1px solid rgba(56,189,248,0.25);font-size:0.74rem;color:#cbd5e1;">🏪 ${t.esc(v.name)}${v.zone ? ` (${t.esc(v.zone)})` : ''}${v.price > 0 ? ` — <strong style="color:#7dd3fc;">${t.esc(t.formatCopper(v.price))}${v.stack > 1 ? ` / ${v.stack}` : ''}</strong>` : ''}${v.lim > 0 ? ` <span style="color:#fbbf24;font-size:0.68rem;">(lim ${v.lim})</span>` : ''}</span>`).join('')}
            </div>
          </div>` : ''}
      </div>
    ` : '';

    const footerHtml = (e && (age || t.attributionHtml())) ? `
      <div class="mkt-dialog-footer">
        <span>${age ? `Latest AH scan: <strong>${t.esc(age.dateStr)}</strong> (${t.esc(age.ago)})` : 'Live AH market snapshot'}</span>
        ${t.attributionHtml()}
      </div>
    ` : '';

    return `
      <div class="mkt-dialog-header">
        <div style="display:flex;align-items:flex-start;gap:0.75rem;min-width:0;">
          <img src="${t.esc(iconUrl)}" alt="" width="44" height="44"
               style="border-radius:8px;border:2px solid ${Q_COLORS[q]};background:#0f172a;flex-shrink:0;"
               onerror="this.src='https://wow.zamimg.com/images/wow/icons/large/inv_misc_questionmark.jpg'">
          <div style="min-width:0;">
            <h1 id="codex-item-inspector-title" class="mkt-dialog-title" style="color:${Q_COLORS[q]};">${t.esc(name)}</h1>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;margin-top:0.22rem;font-size:0.76rem;color:#94a3b8;">
              <span>${t.esc(kind)}</span>
              ${ilvl ? `<span>· <strong style="color:#facc15;">iLvl ${ilvl}</strong></span>` : ''}
              ${req ? `<span>· Req ${req}</span>` : ''}
              ${bind ? `<span>· <strong>${t.esc(bind)}</strong></span>` : ''}
              <span>· #${itemId}</span>
              ${isNew ? '<span style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:0.04rem 0.36rem;border-radius:4px;font-size:0.66rem;font-weight:800;">✦ NEW IN FOREVER</span>' : ''}
              ${setInfo ? `<button type="button" class="mkt-mini-btn" data-insp-set="${setInfo.setId}">🛡️ Set: ${t.esc(setInfo.setName)}</button>` : ''}
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-top:0.5rem;">
              ${e ? `<button type="button" id="mkt-insp-watch" class="mkt-preset-btn ${watched ? 'active' : ''}">${watched ? '★ Watching' : '☆ Watch Price'}</button>` : ''}
              <div style="display:inline-flex;align-items:center;gap:0.25rem;">
                <input type="number" id="mkt-insp-qty" min="1" max="999" value="1" aria-label="Quantity to add to shopping list" style="width:54px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.22rem 0.35rem;font-size:0.78rem;text-align:center;">
                <button type="button" id="mkt-insp-shop" class="mkt-preset-btn">🛒 Add to List</button>
              </div>
              <a href="https://www.wowhead.com/forever/item=${itemId}" target="_blank" rel="noopener noreferrer" class="mkt-preset-btn" style="text-decoration:none;">Wowhead Forever ↗</a>
              <a href="${t.esc(t.umbralItemUrl(itemId))}" target="_blank" rel="noopener noreferrer" class="mkt-preset-btn" style="text-decoration:none;">Umbral Market ↗</a>
            </div>
          </div>
        </div>
        <button type="button" class="mkt-dialog-close" id="mkt-insp-close" autofocus aria-label="Close item inspector">✕</button>
      </div>
      <div class="mkt-dialog-body">
        ${consumableTip ? `<div class="mkt-consumable-effect">🧪 ${t.esc(consumableTip)}</div>` : ''}
        ${banners.join('')}
        ${marketSection}
        ${renderCraftingSection(itemId, e)}
        ${renderDisenchantSection(row, e)}
        ${sourcesHtml}
        ${footerHtml}
      </div>
    `;
  }

  function ensureDialog() {
    let dialog = document.getElementById('codex-item-inspector');
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.id = 'codex-item-inspector';
    dialog.className = 'mkt-dialog';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'codex-item-inspector-title');
    document.body.appendChild(dialog);

    // Light-dismiss fallback for browsers without native <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (ev) => {
        const r = dialog.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (ev) => { pressedOutside = outside(ev); });
      dialog.addEventListener('pointerup', (ev) => {
        if (pressedOutside && outside(ev)) dialog.close();
        pressedOutside = false;
      });
    }

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    dialog.addEventListener('click', (ev) => {
      const t = T();
      if (ev.target.closest('#mkt-insp-close')) {
        dialog.close();
        return;
      }
      const watchBtn = ev.target.closest('#mkt-insp-watch');
      if (watchBtn && t && currentItemId) {
        const on = t.watchlist.toggle(currentItemId);
        watchBtn.textContent = on ? '★ Watching' : '☆ Watch Price';
        watchBtn.classList.toggle('active', on);
        return;
      }
      const shopBtn = ev.target.closest('#mkt-insp-shop');
      if (shopBtn && t && currentItemId) {
        const qty = Math.max(1, Number(dialog.querySelector('#mkt-insp-qty')?.value) || 1);
        const found = ensureRowLookup()?.byId.get(currentItemId)?.row;
        const e = t.price(currentItemId);
        t.shopping.add(currentItemId, qty, 0, found ? found[1] : (e?.name || ''));
        shopBtn.textContent = `✓ Added ${qty}×`;
        shopBtn.classList.add('active');
        return;
      }
      const addRegBtn = ev.target.closest('[data-insp-add-reagents]');
      if (addRegBtn && t) {
        const [slug, idStr] = addRegBtn.dataset.inspAddReagents.split(':');
        const rec = (window.WOW_PROFESSIONS_DATA?.[slug]?.recipes || []).find((r) => String(r.id) === idStr);
        if (rec) {
          const vPrices = getVendorPrices();
          for (const rg of rec.reagents || []) {
            const bc = t.bulkCost(rg.id, rg.count || 1, vPrices[rg.id] ?? null);
            if (bc.source !== 'Vendor') t.shopping.add(rg.id, rg.count || 1, 0, rg.name);
          }
          addRegBtn.textContent = '✓ Reagents added';
          addRegBtn.classList.add('added');
          addRegBtn.disabled = true;
        }
        return;
      }
      const jumpBtn = ev.target.closest('[data-insp-jump-id]');
      if (jumpBtn) {
        window.openCodexItemModal(Number(jumpBtn.dataset.inspJumpId));
        return;
      }
      const craftBtn = ev.target.closest('[data-insp-open-craft]');
      if (craftBtn) {
        const query = craftBtn.dataset.inspOpenCraft || '';
        dialog.close();
        if (typeof window.renderCraftProfitFinder === 'function') {
          window.renderCraftProfitFinder({ q: query });
        }
        return;
      }
      const rangeBtn = ev.target.closest('[data-insp-range]');
      if (rangeBtn && t && currentItemId) {
        const days = Number(rangeBtn.dataset.inspRange) || 0;
        const entry = t.price(currentItemId);
        const ch = C();
        const svgWrap = dialog.querySelector('#mkt-insp-hist-svg');
        const lblEl = dialog.querySelector('#mkt-insp-hist-label');
        if (entry && ch && svgWrap) {
          svgWrap.innerHTML = ch.priceHistoryChartSvg(entry, { id: currentItemId, days });
          dialog.querySelectorAll('[data-insp-range]').forEach((b) => {
            b.setAttribute('aria-pressed', b === rangeBtn ? 'true' : 'false');
          });
          if (lblEl) {
            const totalPts = t.historyPoints(entry).length;
            lblEl.textContent = days > 0 ? `📈 Price History (${days}D)` : `📈 Price History (${totalPts} Scan Days)`;
          }
        }
        return;
      }
      const gatherBtn = ev.target.closest('[data-insp-gather-zone]');
      if (gatherBtn && typeof window.openAtlasZoneMap === 'function') {
        const slug = gatherBtn.dataset.inspGatherZone;
        const nodes = (gatherBtn.dataset.inspGatherNodes || '').split('|').filter(Boolean);
        const label = gatherBtn.dataset.inspGatherLabel || '';
        dialog.close();
        window.openAtlasZoneMap(slug, { nodes: true, nodeFilter: nodes, nodeFilterLabel: label });
        return;
      }
      const dgBtn = ev.target.closest('[data-insp-dungeon]');
      if (dgBtn && typeof window.openDungeonLootModal === 'function') {
        dialog.close();
        window.openDungeonLootModal(dgBtn.dataset.inspDungeon);
        return;
      }
      const setBtn = ev.target.closest('[data-insp-set]');
      if (setBtn && typeof window.openGearSetModal === 'function') {
        dialog.close();
        window.openGearSetModal(Number(setBtn.dataset.inspSet));
      }
    });

    return dialog;
  }

  window.openCodexItemModal = function (itemId, fallbackName = '') {
    const id = Number(itemId);
    if (!(id > 0) || !T()) return;
    currentItemId = id;
    window.hideCodexItemTooltip?.();

    const dialog = ensureDialog();
    dialog.innerHTML = buildModalHtml(id, fallbackName);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('#mkt-insp-close')?.focus();

    // Lazy-load professions bundle if missing so "Used In Crafts" & "Craft vs Buy" populate live
    if (!window.WOW_PROFESSIONS_DATA && window.WOW_DATA_LOADER?.ensure) {
      window.WOW_DATA_LOADER.ensure('professions').then(() => {
        if (dialog.open && currentItemId === id) {
          const placeholder = dialog.querySelector('#mkt-inspector-craft-card');
          const fresh = renderCraftingSection(id, T().price(id));
          if (placeholder) {
            if (fresh) placeholder.outerHTML = fresh;
            else placeholder.remove();
          }
        }
      }).catch(() => {
        const placeholder = dialog.querySelector('#mkt-inspector-craft-card');
        if (placeholder) placeholder.remove();
      });
    }
  };
})();
