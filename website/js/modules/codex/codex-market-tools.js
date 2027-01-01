/**
 * World of Warcraft: Forever - Shared Market Helpers
 * Pure helpers over WOW_MARKET_SCAN_DATA used by the Item Database, Craft Profit Finder,
 * Disenchant Flips, guides and gathering views: scan freshness, deals, sell timing,
 * sparklines, plus the per-viewer watchlist and shopping list (browser localStorage).
 *
 * Exposed as window.WOW_MARKET_TOOLS. Fires a `wowf-market-change` event on window whenever
 * the watchlist or shopping list changes, so pills and panels can refresh.
 */
(function () {
  'use strict';

  const STALE_DAYS = 3;
  const DEAL_RATIO = 0.6;          // listed at or under 60% of the usual low price
  const DEAL_MIN_MEDIAN = 2000;    // ignore junk worth under 20s
  const SNIPE_RATIO = 0.78;        // Tier 1 <= 78% of Tier 2 (capped at 110% baseline)
  const SNIPE_MIN_PROFIT = 2500;   // at least 25s net unit profit after 5% AH cut
  const HINT_BAND = 0.15;          // ±15% around the usual price counts as normal
  const WATCH_KEY = 'wowf.market.watchlist';
  const SHOP_KEY = 'wowf.market.shopping';
  const SHOP_PREFIX = 'FMSL1:';
  const DOW_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function market() { return window.WOW_MARKET_SCAN_DATA || null; }
  function prices() { return market()?.prices || {}; }
  function price(id) { return prices()[id] || null; }

  function formatEpochDay(day) {
    const dt = new Date(day * 86400 * 1000);
    return `${MONTHS_SHORT[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
  }

  function formatGoldShort(copper) {
    const c = Math.abs(Math.round(Number(copper) || 0));
    const sign = copper < 0 ? '-' : '';
    if (c >= 1000000) return `${sign}${(c / 10000).toFixed(0)}g`;
    if (c >= 100000) return `${sign}${(c / 10000).toFixed(1)}g`;
    if (c >= 10000) return `${sign}${(c / 10000).toFixed(c % 10000 === 0 ? 0 : 1)}g`;
    if (c >= 100) return `${sign}${Math.round(c / 100)}s`;
    return `${sign}${c}c`;
  }

  function formatSignedPct(ratio) {
    const pct = Math.round((Number(ratio) || 0) * 100);
    if (pct === 0) return '0%';
    return `${pct > 0 ? '+' : ''}${pct}%`;
  }

  function formatCopper(copper, opts = {}) {
    const raw = Math.round(Number(copper) || 0);
    if (raw === 0 && !opts.zero) return '—';
    const neg = raw < 0;
    const c = Math.abs(raw);
    const g = Math.floor(c / 10000);
    const s = Math.floor((c % 10000) / 100);
    const k = c % 100;
    let out;
    if (g > 0) {
      if (opts.exact && k > 0) out = `${g.toLocaleString('en-US')}g ${s}s ${k}c`;
      else out = `${g.toLocaleString('en-US')}g${s > 0 ? ` ${s}s` : ''}`;
    } else if (s > 0) out = `${s}s${k > 0 ? ` ${k}c` : ''}`;
    else out = `${k}c`;
    return (neg ? '-' : opts.sign && raw > 0 ? '+' : '') + out;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  /** { days, stale, dateStr } for the active scan, or null when no market data is loaded. */
  function scanAge() {
    const t = market()?.lastScanTime;
    if (!t) return null;
    const days = Math.max(0, Math.floor((Date.now() / 1000 - t) / 86400));
    return {
      days,
      stale: days >= STALE_DAYS,
      dateStr: new Date(t * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      ago: days === 0 ? 'today' : `${days} day${days === 1 ? '' : 's'} ago`
    };
  }

  /** True when the item was on the AH in the latest scan (old records linger in the data). */
  function isListed(entry) {
    const t = market()?.lastScanTime || 0;
    return !!entry && entry.minBuyout > 0 && entry.lastSeen >= t - 86400;
  }

  /** The price you can count on selling at: the lower of lowest buyout and 14-day median. */
  function safeSellPrice(entry) {
    if (!entry || !(entry.minBuyout > 0)) return 0;
    return Math.min(entry.minBuyout, entry.med14 || entry.minBuyout);
  }

  /**
   * Reconstructs chronological observed price points [{ day, dateStr, dow, price }] from
   * `entry.ht` + `market.historyDays` (full archive series) or falls back to `entry.h`.
   */
  function historyPoints(entry) {
    if (!entry) return [];
    const m = market();
    const scanDay = Math.floor((m?.lastScanTime || entry.lastSeen || 0) / 86400);
    const out = [];
    if (Array.isArray(entry.ht) && entry.ht.length > 0 && Array.isArray(m?.historyDays) && m.historyDays.length >= entry.ht.length) {
      const base = entry.ma || entry.med14 || entry.minBuyout || 0;
      if (base > 0) {
        const offset = m.historyDays.length - entry.ht.length;
        for (let i = 0; i < entry.ht.length; i++) {
          const pct = entry.ht[i];
          if (!(pct > 0)) continue;
          const day = m.historyDays[offset + i];
          const dt = new Date(day * 86400 * 1000);
          out.push({
            day,
            dateStr: `${MONTHS_SHORT[dt.getUTCMonth()]} ${dt.getUTCDate()}`,
            dow: dt.getUTCDay(),
            price: Math.max(1, Math.round((pct / 100) * base))
          });
        }
        if (out.length > 0) return out;
      }
    }
    if (Array.isArray(entry.h) && entry.h.length > 0 && entry.med14 > 0) {
      const startDay = scanDay > 0 ? scanDay - entry.h.length + 1 : 0;
      for (let i = 0; i < entry.h.length; i++) {
        const pct = entry.h[i];
        if (!(pct > 0)) continue;
        const day = startDay + i;
        const dt = new Date(day * 86400 * 1000);
        out.push({
          day,
          dateStr: day > 0 ? `${MONTHS_SHORT[dt.getUTCMonth()]} ${dt.getUTCDate()}` : `D-${entry.h.length - 1 - i}`,
          dow: day > 0 ? dt.getUTCDay() : -1,
          price: Math.max(1, Math.round((pct / 100) * entry.med14))
        });
      }
    }
    return out;
  }

  /**
   * Trimmed mean baseline over observed history (drops highest & lowest 1 when >= 4 points,
   * matching ForeverMarket/Valuation.lua). Falls back to med14 or minBuyout.
   */
  function baselinePrice(entry) {
    if (!entry) return 0;
    const pts = historyPoints(entry).map((p) => p.price);
    if (pts.length >= 4) {
      pts.sort((a, b) => a - b);
      const trimmed = pts.slice(1, -1);
      return Math.round(trimmed.reduce((s, v) => s + v, 0) / trimmed.length);
    }
    return entry.ma || entry.med14 || entry.minBuyout || 0;
  }

  /**
   * What the item usually goes for at the low end: the lower quartile of the daily lowest
   * prices before today. A median can be inflated by one overpriced auction sitting unsold
   * for days; the low quartile isn't. Needs 5+ prior days of history, else 0 (unknown).
   */
  function typicalLow(entry) {
    if (!entry || !(entry.med14 > 0)) return 0;
    // Prefer full observed scan series (ht) when available; fall back to calendar window (h).
    const useHt = Array.isArray(entry.ht) && entry.ht.length >= 6 && (entry.ma || entry.med14) > 0;
    const rawArr = useHt ? entry.ht : (entry.h || []);
    const base = useHt ? (entry.ma || entry.med14) : entry.med14;
    const prior = rawArr.slice(0, -1).filter((v) => v > 0);
    if (prior.length < 5) return 0;
    prior.sort((a, b) => a - b);
    return Math.round((prior[Math.floor((prior.length - 1) * 0.25)] / 100) * base);
  }

  function isDeal(entry) {
    if (!isListed(entry) || entry.v) return false;
    const ref = typicalLow(entry);
    return ref >= DEAL_MIN_MEDIAN && entry.minBuyout <= ref * DEAL_RATIO;
  }

  /** 0.42 = listed 42% under its usual low price. */
  function discount(entry) {
    const ref = typicalLow(entry);
    if (!ref || !(entry.minBuyout > 0)) return 0;
    return 1 - entry.minBuyout / ref;
  }

  /**
   * Order-book snipe detection (mirrors ForeverMarket/Deals.lua):
   * Tier 1 buyout is >= 22% under Tier 2 (`secondBuyout`), capped at 110% of historical baseline,
   * netting at least 25s unit profit after the 5% AH cut. Skips random-suffix variants (`v`).
   */
  function snipeInfo(entry) {
    if (!isListed(entry) || entry.v) return null;
    const second = entry.s || 0;
    if (!(second > entry.minBuyout)) return null;
    const pts = historyPoints(entry);
    const base = baselinePrice(entry);
    let ref = second;
    if (base > 0 && pts.length >= 2) {
      ref = Math.min(ref, Math.floor(base * 1.1));
    }
    if (entry.minBuyout > ref * SNIPE_RATIO) return null;
    const unitProfit = Math.floor(ref * 0.95) - entry.minBuyout;
    if (unitProfit < SNIPE_MIN_PROFIT) return null;
    const qty = entry.mq || Math.min(entry.qty || 1, 1);
    const pctOff = 1 - entry.minBuyout / ref;
    return {
      buyout: entry.minBuyout,
      secondBuyout: second,
      ref,
      unitProfit,
      qty,
      totalProfit: unitProfit * Math.min(qty, 20),
      pctOff
    };
  }

  function isSnipe(entry) {
    return !!snipeInfo(entry);
  }

  /** % difference of current minBuyout vs historical baseline (+0.25 = +25% above baseline). */
  function pctChange(entry) {
    if (!entry || !(entry.minBuyout > 0)) return 0;
    const base = entry.ma || entry.med14 || 0;
    if (!(base > 0)) return 0;
    return (entry.minBuyout - base) / base;
  }

  /** Recent direction of the daily history: +0.2 = the last few days ran 20% above earlier days. */
  function trend(entry) {
    const pts = historyPoints(entry).map((p) => p.price);
    if (pts.length < 4) return 0;
    const half = Math.floor(pts.length / 2);
    const avg = (a) => a.reduce((s, v) => s + v, 0) / a.length;
    const early = avg(pts.slice(0, half));
    const recent = avg(pts.slice(-Math.min(3, pts.length - half)));
    return early > 0 ? recent / early - 1 : 0;
  }

  /** Price volatility summary { cv, low, high, swingPct, rangePos } across observed history. */
  function volatility(entry) {
    const pts = historyPoints(entry).map((p) => p.price);
    if (pts.length < 5) return null;
    const sorted = [...pts].sort((a, b) => a - b);
    // Trim extreme single-point 1c or 9999g outliers when >= 8 points
    const core = sorted.length >= 8 ? sorted.slice(1, -1) : sorted;
    const mean = core.reduce((s, v) => s + v, 0) / core.length;
    if (!(mean > 0)) return null;
    const variance = core.reduce((s, v) => s + (v - mean) * (v - mean), 0) / core.length;
    const cv = Math.sqrt(variance) / mean;
    const low = core[0];
    const high = core[core.length - 1];
    const swingPct = low > 0 ? (high - low) / low : 0;
    const cur = entry.minBuyout || mean;
    const rangePos = high > low ? Math.max(0, Math.min(1, (cur - low) / (high - low))) : 0.5;
    return { cv, low, high, mean: Math.round(mean), swingPct, rangePos };
  }

  /**
   * Day-of-week pattern across observed scan days (requires >= 7 points across >= 4 weekdays).
   * Uses per-weekday medians so single launch-week spikes do not skew buy/sell targets.
   * Returns { bestBuyDay, bestSellDay, bestBuyAvg, bestSellAvg, spreadPct, byDay }.
   */
  function dayOfWeekProfile(entry) {
    const pts = historyPoints(entry).filter((p) => p.dow >= 0);
    if (pts.length < 7) return null;
    const buckets = Array.from({ length: 7 }, () => []);
    for (const p of pts) buckets[p.dow].push(p.price);
    const calcMedian = (arr) => {
      if (!arr.length) return 0;
      const s = [...arr].sort((a, b) => a - b);
      const mid = Math.floor(s.length / 2);
      return s.length % 2 !== 0 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
    };
    const byDay = buckets.map((arr, dow) => ({
      dow,
      label: DOW_SHORT[dow],
      count: arr.length,
      avg: calcMedian(arr)
    }));
    const active = byDay.filter((d) => d.count > 0);
    if (active.length < 4) return null;
    let bestBuy = active[0];
    let bestSell = active[0];
    for (const d of active) {
      if (d.avg < bestBuy.avg) bestBuy = d;
      if (d.avg > bestSell.avg) bestSell = d;
    }
    const spreadPct = bestBuy.avg > 0 ? (bestSell.avg - bestBuy.avg) / bestBuy.avg : 0;
    return {
      bestBuyDay: bestBuy.label,
      bestBuyDow: bestBuy.dow,
      bestBuyAvg: bestBuy.avg,
      bestSellDay: bestSell.label,
      bestSellDow: bestSell.dow,
      bestSellAvg: bestSell.avg,
      spreadPct,
      byDay
    };
  }

  /**
   * Estimates how many days of active AH supply are currently listed (`qty / soldPerDay`).
   * Returns null when unlisted or TSM velocity is unavailable.
   */
  function daysOfSupply(entry) {
    if (!isListed(entry) || !(entry.qty > 0) || !(entry.spd > 0)) return null;
    const days = entry.qty / entry.spd;
    const fmt = days < 0.1 ? '<0.1d' : (days < 10 ? `${days.toFixed(1)}d` : `${Math.round(days)}d`);
    if (days < 1) return { days, label: `${fmt} supply (tight)`, color: '#fbbf24' };
    if (days <= 5) return { days, label: `${fmt} supply listed`, color: '#4ade80' };
    return { days, label: `${fmt} supply (plentiful)`, color: '#94a3b8' };
  }

  const altMarketIndex = { src: null, map: new Map() };

  function ensureAltMarketIndex() {
    const m = market();
    if (!m) return null;
    if (altMarketIndex.src === m) return altMarketIndex.map;
    const map = new Map();
    for (const [idStr, p] of Object.entries(m.prices || {})) {
      if (!p?.name || !(p.minBuyout > 0)) continue;
      const key = String(p.name).toLowerCase().trim();
      const id = Number(idStr);
      const listed = isListed(p);
      const prev = map.get(key);
      if (!prev
        || (listed && !prev.listed)
        || (listed === prev.listed && (p.qty || 0) > (prev.entry.qty || 0))) {
        map.set(key, { id, entry: p, listed });
      }
    }
    altMarketIndex.src = m;
    altMarketIndex.map = map;
    return map;
  }

  /**
   * Finds another item ID with the exact same name that has AH market data (used to redirect
   * Blizzard's unpriced beta/starter clone IDs to their real tradeable AH counterparts).
   */
  function findAlternateMarketItem(itemId, name) {
    if (!name) return null;
    const map = ensureAltMarketIndex();
    if (!map) return null;
    const hit = map.get(String(name).toLowerCase().trim());
    if (!hit || hit.id === Number(itemId)) return null;
    return hit;
  }

  /**
   * True for Blizzard's high-ID (260000+) Req<=1 beta/starter/test item clones that have
   * no AH data, no boss drops, no gear set, and duplicate an active AH item by exact name.
   */
  function isUnpricedClone(row) {
    if (!row) return false;
    const id = Number(row[0]);
    if (id < 260000 || (row[4] || 0) > 1) return false;
    if (price(id)?.minBuyout > 0) return false;
    if (Array.isArray(row[13]) && row[13].length > 0) return false;
    if (window.WOW_GEAR_SETS_ITEM_MAP?.[id]) return false;
    return !!findAlternateMarketItem(id, row[1]);
  }

  /**
   * Relevance/activity score for Item DB default sort and Universal Search.
   * Keeps live AH & real droppable items ahead of unpriced internal/beta/template entries.
   */
  function itemSortScore(row, queryLower = '') {
    const id = Number(row[0]);
    const nameLower = String(row[1] || '').toLowerCase().trim();
    const p = price(id);
    const listed = isListed(p);
    const hasMkt = !!(p && p.minBuyout > 0);
    const isNew = (row[10] & 1) !== 0;
    const hasDrop = Array.isArray(row[13]) && row[13].length > 0;
    const hasSet = !!(window.WOW_GEAR_SETS_ITEM_MAP?.[id]);
    const qtyScore = Math.min(9999, p?.qty || 0);
    const qual = Number(row[2]) || 0;
    const ilvl = Number(row[3]) || 0;

    if (queryLower) {
      let tier;
      if (String(id) === queryLower) {
        tier = 60;
      } else if (nameLower === queryLower) {
        if (listed) tier = 50;
        else if (hasMkt) tier = 45;
        else if (hasDrop || hasSet) tier = 35;
        else tier = findAlternateMarketItem(id, row[1]) ? 8 : 24;
      } else if (nameLower.startsWith(queryLower)) {
        if (listed) tier = 32;
        else if (hasMkt) tier = 28;
        else if (hasDrop || hasSet) tier = 20;
        else tier = findAlternateMarketItem(id, row[1]) ? 6 : 14;
      } else if (listed) {
        tier = 18;
      } else if (hasMkt) {
        tier = 15;
      } else if (hasDrop || hasSet) {
        tier = 12;
      } else {
        tier = findAlternateMarketItem(id, row[1]) ? 2 : 5;
      }
      return tier * 1e9 + (isNew ? 5e7 : 0) + qtyScore * 1e3 + qual * 100 + ilvl;
    }

    let bucket = 0;
    if (isNew && (listed || hasDrop || hasSet)) bucket = 4;
    else if (isNew && hasMkt) bucket = 3;
    else if (!isNew && (listed || hasDrop || hasSet)) bucket = 2;
    else if (isNew) bucket = 1;
    return bucket * 1e9 + (listed ? 1e8 : 0) + qual * 1e6 + ilvl * 1e4 + qtyScore;
  }

  /** Liquidity classification based on TSM sales velocity, separate listings, qty, and scan history. */
  function liquidityInfo(entry) {
    if (!entry) return { tier: 'none', label: 'No data', color: '#64748b' };
    const listed = isListed(entry);
    const listings = entry.l || (listed ? 1 : 0);
    const qty = listed ? (entry.qty || 0) : 0;
    const pts = historyPoints(entry).length;
    const spd = entry.spd || 0;
    if (!listed) return { tier: 'absent', label: 'Not listed', color: '#64748b' };
    if (spd >= 10 || ((listings >= 15 || qty >= 100) && pts >= 5)) return { tier: 'high', label: spd >= 10 ? `Fast (${spd >= 100 ? Math.round(spd) : spd}/d)` : 'High liquidity', color: '#4ade80' };
    if (spd >= 1 || ((listings >= 5 || qty >= 15) && pts >= 3)) return { tier: 'medium', label: spd >= 1 ? `Active (${spd}/d)` : 'Active', color: '#38bdf8' };
    return { tier: 'thin', label: spd > 0 ? `Slow (${spd}/d)` : 'Thin supply', color: '#fbbf24' };
  }

  /** Compact TSM sales velocity string, e.g. "97.6/day · 87% sold". */
  function formatVelocity(entry) {
    if (!entry || !(entry.spd > 0)) return '';
    const spdStr = entry.spd >= 100 ? `${Math.round(entry.spd)}/d` : `${entry.spd}/d`;
    return entry.sr > 0 ? `${spdStr} · ${entry.sr}% sold` : spdStr;
  }

  function umbralItemUrl(id) {
    return `https://umbralmarket.com/forever/item/${encodeURIComponent(String(id))}`;
  }

  /** Visible credit link required by Umbral Market API terms whenever Umbral prices are shown. */
  function attributionHtml() {
    const attr = market()?.attribution;
    if (!attr?.url) return '';
    return `<a href="${esc(attr.url)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:0.25rem;padding:0.2rem 0.55rem;border-radius:999px;background:rgba(148,163,184,0.12);border:1px solid rgba(148,163,184,0.3);color:#cbd5e1;font-size:0.72rem;font-weight:600;text-decoration:none;">📊 ${esc(attr.credit || 'Data by Umbral Market')} ↗</a>`;
  }

  /**
   * Order-book bulk costing (mirrors ForeverMarket/Valuation.lua GetBulkCost):
   * Walks saved `entry.ld` ladder tiers to price `qty` units accurately, preferring
   * unlimited vendor supply when `vendorUnitPrice` beats an AH tier.
   */
  function bulkCost(id, qty, vendorUnitPrice = null) {
    const need = Math.max(1, Math.round(Number(qty) || 1));
    const e = price(id);
    const vend = vendorUnitPrice != null && vendorUnitPrice > 0 ? vendorUnitPrice : null;
    if (!isListed(e)) {
      if (vend != null) return { total: vend * need, avgUnit: vend, hasFullSupply: true, source: 'Vendor', tiersUsed: 0 };
      if (e && e.minBuyout > 0) {
        const p = Math.max(e.minBuyout, e.med14 || 0);
        return { total: p * need, avgUnit: p, hasFullSupply: false, source: 'AH', tiersUsed: 0 };
      }
      return { total: Infinity, avgUnit: Infinity, hasFullSupply: false, source: '?', tiersUsed: 0 };
    }

    let rem = need;
    let total = 0;
    let usedAH = false;
    let usedVendor = false;
    let tiersUsed = 0;
    const ladder = Array.isArray(e.ld) && e.ld.length >= 2 ? e.ld : null;

    if (ladder) {
      for (let i = 0; i < ladder.length - 1 && rem > 0; i += 2) {
        const tierP = ladder[i];
        const tierQ = ladder[i + 1];
        if (!(tierP > 0) || !(tierQ > 0)) continue;
        if (vend != null && vend <= tierP) {
          total += vend * rem;
          usedVendor = true;
          rem = 0;
          break;
        }
        const take = Math.min(rem, tierQ);
        total += tierP * take;
        rem -= take;
        usedAH = true;
        tiersUsed++;
      }
    } else {
      const avail = e.mq || e.qty || 1;
      if (vend != null && vend <= e.minBuyout) {
        total += vend * rem;
        usedVendor = true;
        rem = 0;
      } else {
        const take = Math.min(rem, avail);
        total += e.minBuyout * take;
        rem -= take;
        usedAH = true;
        tiersUsed = 1;
      }
    }

    let hasFullSupply = rem === 0;
    if (rem > 0) {
      if (vend != null) {
        total += vend * rem;
        usedVendor = true;
        hasFullSupply = true;
      } else {
        // Estimate remaining beyond top-6 ladder tiers using last known tier / scan median / med14
        const lastTierP = ladder ? ladder[ladder.length - 2] : e.minBuyout;
        const estP = Math.max(lastTierP || 0, e.m || 0, e.med14 || 0, e.minBuyout);
        total += estP * rem;
        usedAH = true;
        // Full supply only if total AH qty covers the requested batch
        hasFullSupply = (e.qty || 0) >= need;
      }
    }

    const source = usedAH && usedVendor ? 'Mixed' : (usedVendor ? 'Vendor' : 'AH');
    return { total, avgUnit: total / need, hasFullSupply, source, tiersUsed };
  }

  const unlimVendorCache = { src: null, map: {} };

  /**
   * Cheapest per-unit gold price for UNLIMITED-stock vendor items only (excludes currency-only
   * `s.c` and limited-stock `s.lim` vendors like Darkmoon Faire's Lhara so 1-stock herbs/mats
   * never create phantom crafting profits).
   */
  function unlimitedVendorPrices() {
    const src = window.WOW_VENDORS_DATA;
    if (!src?.vendors) return {};
    if (unlimVendorCache.src === src) return unlimVendorCache.map;
    const map = {};
    for (const v of Object.values(src.vendors)) {
      for (const [id, s] of Object.entries(v.sells || {})) {
        if (s.c || s.lim || !(s.p > 0)) continue;
        const unit = s.p / (s.n || 1);
        if (map[id] == null || unit < map[id]) map[id] = unit;
      }
    }
    unlimVendorCache.src = src;
    unlimVendorCache.map = map;
    return map;
  }

  /**
   * Should a seller list now or wait? { key: 'sell'|'hold'|'normal', label, why }.
   * Compares the current lowest buyout to the 14-day median, and notes the recent trend.
   */
  function sellHint(entry) {
    if (!entry || !(entry.med14 > 0)) return null;
    if (!isListed(entry)) {
      return { key: 'sell', label: 'Sell now', why: 'Nobody is selling it right now, so you set the price' };
    }
    // Compare with the usual low price when there's enough history; the median otherwise.
    const low = typicalLow(entry);
    const ref = low || entry.med14;
    const refTxt = low ? 'its usual price' : 'its 14-day median';
    const ratio = entry.minBuyout / ref;
    const t = trend(entry);
    const trendTxt = Math.abs(t) >= 0.1 ? `, and prices have been ${t > 0 ? 'rising' : 'falling'} lately` : '';
    if (ratio >= 1 + HINT_BAND) {
      return { key: 'sell', label: 'Sell now', why: `Price is ${Math.round((ratio - 1) * 100)}% above ${refTxt}${trendTxt}` };
    }
    if (ratio <= 1 - HINT_BAND) {
      return { key: 'hold', label: 'Hold', why: `Price is ${Math.round((1 - ratio) * 100)}% below ${refTxt}${trendTxt}` };
    }
    return { key: 'normal', label: 'Normal', why: `Price is close to ${refTxt}${trendTxt}` };
  }

  const HINT_COLORS = { sell: '#4ade80', hold: '#fbbf24', normal: '#94a3b8' };

  function sellHintChip(entry) {
    const hint = sellHint(entry);
    if (!hint) return '';
    const c = HINT_COLORS[hint.key];
    return `<span title="${esc(hint.why)}" style="display:inline-block;padding:0.02rem 0.36rem;border-radius:999px;border:1px solid ${c}55;background:${c}1f;color:${c};font-size:0.66rem;font-weight:700;white-space:nowrap;">${esc(hint.label)}</span>`;
  }

  /**
   * Inline SVG sparkline of the daily history (prefers full observed `ht` series, falls back to `h`).
   * A dashed line marks the baseline median. Uses currentColor so it follows surrounding text color.
   */
  function sparklineSvg(entry, w = 140, hgt = 30) {
    const src = Array.isArray(entry?.ht) && entry.ht.filter((v) => v > 0).length >= 3 ? entry.ht : entry?.h;
    if (!Array.isArray(src) || src.filter((v) => v > 0).length < 3) return '';
    const vals = src.filter((v) => v > 0);
    const lo = Math.min(100, ...vals);
    const hi = Math.max(100, ...vals);
    const span = hi - lo || 1;
    const pad = 3;
    const x = (i) => pad + (i * (w - pad * 2)) / Math.max(1, src.length - 1);
    const y = (v) => pad + (hgt - pad * 2) * (1 - (v - lo) / span);
    let d = '';
    let pen = false;
    const dots = [];
    src.forEach((v, i) => {
      if (v > 0) {
        d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
        pen = true;
        dots.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="1.6"/>`);
      }
    });
    const medY = y(100).toFixed(1);
    return `<svg width="${w}" height="${hgt}" viewBox="0 0 ${w} ${hgt}" role="img" aria-label="Daily lowest price across ${vals.length} scans" style="display:block;color:inherit;">
      <line x1="0" x2="${w}" y1="${medY}" y2="${medY}" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3 3"/>
      <path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <g fill="currentColor">${dots.join('')}</g>
    </svg>`;
  }

  // ---- Live price badges (guides, gathering nodes) ----
  /** Small HTML price label: current lowest buyout, or the median if nobody is selling now. */
  function livePriceHtml(id) {
    const e = price(id);
    if (!e || !(e.minBuyout > 0)) return '';
    const listed = isListed(e);
    const amount = listed ? e.minBuyout : e.med14;
    const deal = isDeal(e) ? ' <span style="color:#f472b6;">🏷 deal</span>' : '';
    const title = listed
      ? `Lowest AH buyout now (${e.qty} listed). 14-day median ${formatCopper(e.med14)}.`
      : `Not listed in the latest scan. 14-day median ${formatCopper(e.med14)}.`;
    return `<span title="${esc(title)}">${listed ? '' : '~'}${esc(formatCopper(amount))}</span>${deal}`;
  }

  /** Item id for a live-price element: data-live-price-id, or an item name in data-live-price-name. */
  function livePriceIdFor(el) {
    const id = el.getAttribute('data-live-price-id');
    if (id) return id;
    const name = (el.getAttribute('data-live-price-name') || '').toLowerCase().trim();
    const m = market();
    if (!m) return '';
    if (nameIndex.src !== m) {
      nameIndex.src = m;
      nameIndex.map = new Map();
      for (const [pid, p] of Object.entries(m.prices || {})) {
        if (p?.name) nameIndex.map.set(p.name.toLowerCase().trim(), pid);
      }
    }
    return nameIndex.map.get(name) || '';
  }
  const nameIndex = { src: null, map: new Map() };

  /**
   * Fills every [data-live-price-id] / [data-live-price-name] element under `root` with its live
   * price. Loads only the market data bundle if it isn't there yet. Elements with no price stay
   * hidden.
   */
  function fillLivePrices(root) {
    if (!root) return;
    const els = root.querySelectorAll('[data-live-price-id], [data-live-price-name]');
    if (els.length === 0) return;
    const fill = () => {
      els.forEach((el) => {
        const html = livePriceHtml(livePriceIdFor(el));
        el.innerHTML = html;
        el.hidden = !html;
      });
    };
    if (market()) { fill(); return; }
    els.forEach((el) => { el.hidden = true; });
    window.WOW_DATA_LOADER?.ensure('market').then(fill).catch(() => { /* badges just stay hidden */ });
  }

  // ---- Disenchanting (WOW_DISENCHANT_YIELDS, js/data/disenchant-yields-data.js) ----
  function disenchantBracket(quality, ilvl) {
    const list = window.WOW_DISENCHANT_YIELDS?.brackets || [];
    return list.find((b) => b.q === Number(quality) && ilvl >= b.min && ilvl <= b.max) || null;
  }

  /**
   * Expected AH value of disenchanting one item: Σ chance × average count × safe sell price
   * of each material, minus the 5% AH cut. Returns null when the item can't be disenchanted
   * or a material has no price.
   */
  function disenchantValue(quality, ilvl, isWeapon) {
    const b = disenchantBracket(quality, ilvl);
    if (!b) return null;
    const parts = [];
    let ev = 0;
    for (const [id, chance, min, max] of isWeapon ? b.weapon : b.armor) {
      const e = price(id);
      const unit = safeSellPrice(e);
      const avg = (min + max) / 2;
      if (!unit && chance >= 0.05) return null; // a main material is unpriced: can't value it
      const value = chance * avg * unit * 0.95;
      ev += value;
      parts.push({ id, name: e?.name || `Item ${id}`, chance, min, max, unit, value });
    }
    return { ev, skill: b.skill, parts, bracket: b };
  }

  // ---- Per-viewer storage (best effort: private windows may block it) ----
  function readJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v == null ? fallback : v;
    } catch {
      return fallback;
    }
  }
  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not persisted */ }
    window.dispatchEvent(new CustomEvent('wowf-market-change', { detail: { key } }));
  }

  /** Watchlist: { id: targetCopper }. A "hit" is a listed item at or under its target. */
  const watchlist = {
    all() { return readJson(WATCH_KEY, {}); },
    has(id) { return Object.prototype.hasOwnProperty.call(this.all(), id); },
    target(id) { return this.all()[id] || 0; },
    add(id, target) {
      const all = this.all();
      const e = price(id);
      all[id] = Math.max(1, Math.round(target || (e ? safeSellPrice(e) * 0.85 : 0)));
      writeJson(WATCH_KEY, all);
    },
    setTarget(id, target) {
      const all = this.all();
      if (!(id in all)) return;
      all[id] = Math.max(1, Math.round(target) || 1);
      writeJson(WATCH_KEY, all);
    },
    remove(id) {
      const all = this.all();
      delete all[id];
      writeJson(WATCH_KEY, all);
    },
    toggle(id) { if (this.has(id)) this.remove(id); else this.add(id); return this.has(id); },
    ids() { return Object.keys(this.all()).map(Number); },
    isHit(id) {
      const e = price(id);
      const t = this.target(id);
      return !!t && isListed(e) && e.minBuyout <= t;
    },
    hits() { return this.ids().filter((id) => this.isHit(id)); }
  };

  /** Shopping list: [{ id, name, qty, maxEach }], exported as FMSL1:id,qty,maxEach;... */
  const shopping = {
    all() {
      const list = readJson(SHOP_KEY, []);
      return Array.isArray(list) ? list : [];
    },
    add(id, qty = 1, maxEach = 0, name = '') {
      const list = this.all();
      const e = price(id);
      const cur = list.find((x) => x.id === Number(id));
      const max = Math.round(maxEach || (e ? Math.max(e.minBuyout, e.med14 || 0) : 0));
      if (cur) {
        cur.qty += Math.max(1, Math.round(qty));
        cur.maxEach = Math.max(cur.maxEach || 0, max);
      } else {
        list.push({ id: Number(id), name: name || e?.name || `Item ${id}`, qty: Math.max(1, Math.round(qty)), maxEach: max });
      }
      writeJson(SHOP_KEY, list);
    },
    update(id, patch) {
      const list = this.all();
      const cur = list.find((x) => x.id === Number(id));
      if (!cur) return;
      Object.assign(cur, patch);
      cur.qty = Math.max(1, Math.round(cur.qty) || 1);
      cur.maxEach = Math.max(0, Math.round(cur.maxEach) || 0);
      writeJson(SHOP_KEY, list);
    },
    remove(id) { writeJson(SHOP_KEY, this.all().filter((x) => x.id !== Number(id))); },
    clear() { writeJson(SHOP_KEY, []); },
    count() { return this.all().length; },
    /** Estimated cost at current lowest buyouts (falls back to max price when not listed). */
    total() {
      return this.all().reduce((s, x) => {
        const e = price(x.id);
        return s + x.qty * (isListed(e) ? e.minBuyout : x.maxEach || 0);
      }, 0);
    },
    exportString() {
      return SHOP_PREFIX + this.all().map((x) => `${x.id},${x.qty},${x.maxEach || 0}`).join(';');
    }
  };

  window.WOW_MARKET_TOOLS = {
    STALE_DAYS,
    SHOP_PREFIX,
    market,
    prices,
    price,
    formatCopper,
    formatGoldShort,
    formatSignedPct,
    formatEpochDay,
    esc,
    scanAge,
    isListed,
    safeSellPrice,
    historyPoints,
    baselinePrice,
    typicalLow,
    isDeal,
    discount,
    snipeInfo,
    isSnipe,
    pctChange,
    trend,
    volatility,
    dayOfWeekProfile,
    daysOfSupply,
    findAlternateMarketItem,
    isUnpricedClone,
    itemSortScore,
    liquidityInfo,
    formatVelocity,
    umbralItemUrl,
    attributionHtml,
    bulkCost,
    unlimitedVendorPrices,
    sellHint,
    sellHintChip,
    sparklineSvg,
    disenchantBracket,
    disenchantValue,
    livePriceHtml,
    fillLivePrices,
    watchlist,
    shopping
  };
})();
