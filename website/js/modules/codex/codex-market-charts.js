/**
 * World of Warcraft: Forever - Pure SVG Market Chart Library
 * Zero-dependency accessible inline SVG graphs for the Item Inspector Modal,
 * Market Pulse Dashboard, and Item Database inline trend sparklines.
 *
 * Exposed as window.WOW_MARKET_CHARTS. Relies on window.WOW_MARKET_TOOLS.
 */
(function () {
  'use strict';

  function T() { return window.WOW_MARKET_TOOLS; }

  /**
   * Compact inline trend sparkline for table rows (colored emerald up / rose down / gold flat).
   */
  function miniSparklineSvg(entry, w = 66, h = 20) {
    const t = T();
    if (!t || !entry) return '';
    const pts = t.historyPoints(entry);
    if (pts.length < 3) return '';
    const vals = pts.map((p) => p.price);
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const span = hi - lo || 1;
    const pad = 2.5;
    const x = (i) => pad + (i * (w - pad * 2)) / Math.max(1, vals.length - 1);
    const y = (v) => pad + (h - pad * 2) * (1 - (v - lo) / span);

    const delta = t.pctChange(entry);
    const stroke = delta >= 0.08 ? '#4ade80' : (delta <= -0.08 ? '#f472b6' : '#facc15');
    const med = entry.ma || entry.med14 || 0;
    const medLine = med >= lo && med <= hi
      ? `<line x1="0" x2="${w}" y1="${y(med).toFixed(1)}" y2="${y(med).toFixed(1)}" stroke="#64748b" stroke-opacity="0.45" stroke-dasharray="2 2"/>`
      : '';

    const d = vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    const lastX = x(vals.length - 1).toFixed(1);
    const lastY = y(vals[vals.length - 1]).toFixed(1);

    return `<svg class="mkt-mini-spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Price history trend (${pts.length} scans)">
      ${medLine}
      <path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${lastX}" cy="${lastY}" r="2.1" fill="${stroke}"/>
    </svg>`;
  }

  /**
   * Full labeled price history area + line chart with real gold Y-axis, scan dates X-axis,
   * median dashed reference line, low-quartile buy-zone shading, and hover <title> per point.
   * Supports optional `opts.days` (e.g. 14 or 30) to zoom into recent trading range.
   */
  function priceHistoryChartSvg(entry, opts = {}) {
    const t = T();
    if (!t || !entry) return '';
    const allPts = t.historyPoints(entry);
    if (allPts.length < 2) {
      return '<div class="mkt-chart-empty">Not enough historical scans yet to plot a price curve (needs at least 2 scan days).</div>';
    }

    const windowDays = Number(opts.days) > 0 ? Math.round(Number(opts.days)) : 0;
    let pts = allPts;
    let isSliced = false;
    if (windowDays > 0 && allPts.length > 2) {
      const lastDay = allPts[allPts.length - 1].day;
      const sliced = lastDay > 0
        ? allPts.filter((p) => p.day >= lastDay - windowDays + 1)
        : allPts.slice(-windowDays);
      if (sliced.length >= 2 && sliced.length < allPts.length) {
        pts = sliced;
        isSliced = true;
      }
    }

    const w = opts.width || 620;
    const h = opts.height || 210;
    const padL = 56;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const vals = pts.map((p) => p.price);
    const sortedVals = [...vals].sort((a, b) => a - b);
    const midIdx = Math.floor(sortedVals.length / 2);
    const windowMed = sortedVals.length % 2 !== 0
      ? sortedVals[midIdx]
      : Math.round((sortedVals[midIdx - 1] + sortedVals[midIdx]) / 2);
    const med = isSliced ? windowMed : (entry.ma || entry.med14 || windowMed);
    const typLow = isSliced
      ? (sortedVals.length >= 5 ? sortedVals[Math.floor((sortedVals.length - 1) * 0.25)] : 0)
      : t.typicalLow(entry);
    const medLabel = isSliced ? `${windowDays}d Med` : 'Median';
    const minVal = Math.min(...vals, med > 0 ? med : Infinity);
    const maxVal = Math.max(...vals, med);
    const padVal = Math.max(1, (maxVal - minVal) * 0.12 || maxVal * 0.15);
    const yLo = Math.max(0, minVal - padVal);
    const yHi = maxVal + padVal;
    const ySpan = yHi - yLo || 1;

    const dayMin = pts[0].day;
    const dayMax = pts[pts.length - 1].day;
    const daySpan = Math.max(1, dayMax - dayMin);

    const xFor = (p, i) => (daySpan > 0 && pts[0].day > 0
      ? padL + ((p.day - dayMin) / daySpan) * plotW
      : padL + (i / Math.max(1, pts.length - 1)) * plotW);
    const yFor = (v) => padT + plotH * (1 - (v - yLo) / ySpan);

    // 4 horizontal gridlines
    const gridHtml = [];
    for (let g = 0; g <= 3; g++) {
      const val = yLo + (ySpan * g) / 3;
      const yy = yFor(val).toFixed(1);
      gridHtml.push(`
        <line x1="${padL}" x2="${w - padR}" y1="${yy}" y2="${yy}" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
        <text x="${padL - 8}" y="${Number(yy) + 3.5}" text-anchor="end" fill="#94a3b8" font-size="10.5" font-variant-numeric="tabular-nums">${t.esc(t.formatGoldShort(val))}</text>
      `);
    }

    // Buy zone shading (below typicalLow)
    let buyZoneHtml = '';
    if (typLow > yLo && typLow < yHi) {
      const bzY = yFor(typLow);
      const bzH = Math.max(0, padT + plotH - bzY);
      buyZoneHtml = `
        <rect x="${padL}" y="${bzY.toFixed(1)}" width="${plotW}" height="${bzH.toFixed(1)}" fill="rgba(74,222,128,0.08)"/>
        <line x1="${padL}" x2="${w - padR}" y1="${bzY.toFixed(1)}" y2="${bzY.toFixed(1)}" stroke="rgba(74,222,128,0.45)" stroke-dasharray="3 3"/>
        <text x="${w - padR - 4}" y="${(bzY - 4).toFixed(1)}" text-anchor="end" fill="#4ade80" font-size="9.5" font-weight="600">Buy zone ≤ ${t.esc(t.formatGoldShort(typLow))}</text>
      `;
    }

    // Median reference line
    let medHtml = '';
    if (med > 0 && med >= yLo && med <= yHi) {
      const my = yFor(med).toFixed(1);
      medHtml = `
        <line x1="${padL}" x2="${w - padR}" y1="${my}" y2="${my}" stroke="#facc15" stroke-opacity="0.55" stroke-dasharray="5 4"/>
        <text x="${padL + 6}" y="${(Number(my) - 4).toFixed(1)}" fill="#facc15" font-size="9.5" font-weight="600">${t.esc(medLabel)} ${t.esc(t.formatGoldShort(med))}</text>
      `;
    }

    // Line & area path
    const coords = pts.map((p, i) => ({ x: xFor(p, i), y: yFor(p.price), p }));
    const lineD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join('');
    const baseY = (padT + plotH).toFixed(1);
    const areaD = `${lineD} L${coords[coords.length - 1].x.toFixed(1)},${baseY} L${coords[0].x.toFixed(1)},${baseY} Z`;
    const gradId = `mkt-grad-${Math.abs(Number(opts.id || 1))}`;

    // X-axis date ticks (up to 5 evenly spaced points)
    const tickCount = Math.min(5, coords.length);
    const tickIdxs = new Set([0, coords.length - 1]);
    for (let k = 1; k < tickCount - 1; k++) {
      tickIdxs.add(Math.round((k * (coords.length - 1)) / (tickCount - 1)));
    }
    const xTicksHtml = [...tickIdxs].sort((a, b) => a - b).map((idx) => {
      const c = coords[idx];
      const anchor = idx === 0 ? 'start' : (idx === coords.length - 1 ? 'end' : 'middle');
      return `<text x="${c.x.toFixed(1)}" y="${h - 8}" text-anchor="${anchor}" fill="#94a3b8" font-size="10.5">${t.esc(c.p.dateStr)}</text>`;
    }).join('');

    // Data points with native SVG hover tooltips
    const minP = Math.min(...vals);
    const maxP = Math.max(...vals);
    const dotsHtml = coords.map((c, i) => {
      const isLast = i === coords.length - 1;
      const isExt = c.p.price === minP || c.p.price === maxP;
      const r = isLast ? 4.2 : (isExt ? 3.4 : 2.6);
      const fill = isLast ? '#38bdf8' : (c.p.price === minP ? '#4ade80' : (c.p.price === maxP ? '#f87171' : '#facc15'));
      return `<g class="mkt-chart-dot">
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="9" fill="transparent"><title>${t.esc(c.p.dateStr)}: ${t.esc(t.formatCopper(c.p.price))}</title></circle>
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="#0b1220" stroke-width="1.2"><title>${t.esc(c.p.dateStr)}: ${t.esc(t.formatCopper(c.p.price))}</title></circle>
      </g>`;
    }).join('');

    return `<svg class="mkt-svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Price history chart from ${t.esc(pts[0].dateStr)} to ${t.esc(pts[pts.length - 1].dateStr)}">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridHtml.join('')}
      ${buyZoneHtml}
      ${medHtml}
      <path d="${areaD}" fill="url(#${gradId})"/>
      <path d="${lineD}" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsHtml}
      ${xTicksHtml}
    </svg>`;
  }

  /**
   * Horizontal Order-Book Depth chart from `entry.ld` ([p1, q1, p2, q2, ...]).
   * Shows units at each price wall and cumulative cost to buy out / reset through that tier.
   */
  function orderBookChartSvg(entry) {
    const t = T();
    if (!t || !entry) return '';
    const ld = Array.isArray(entry.ld) && entry.ld.length >= 2
      ? entry.ld
      : (t.isListed(entry) ? [entry.minBuyout, entry.mq || entry.qty || 1] : []);
    if (ld.length < 2) {
      return '<div class="mkt-chart-empty">No live order-book tiers available for this item.</div>';
    }

    const tiers = [];
    let cumQty = 0;
    let cumCost = 0;
    let maxQty = 0;
    for (let i = 0; i < ld.length - 1; i += 2) {
      const p = ld[i];
      const q = ld[i + 1];
      if (!(p > 0) || !(q > 0)) continue;
      cumQty += q;
      cumCost += p * q;
      if (q > maxQty) maxQty = q;
      tiers.push({ price: p, qty: q, cumQty, cumCost });
    }
    if (tiers.length === 0) return '';

    // Show exact copper whenever truncated gold+silver strings would collide across tiers
    const seenLabels = new Set();
    let needsExactCopper = false;
    for (const tr of tiers) {
      const lbl = t.formatCopper(tr.price);
      if (seenLabels.has(lbl)) { needsExactCopper = true; break; }
      seenLabels.add(lbl);
    }
    const fmtTier = (p) => t.formatCopper(p, needsExactCopper ? { exact: true } : {});

    const snipe = t.snipeInfo(entry);
    const rowsHtml = tiers.map((tr, idx) => {
      const pct = Math.max(6, Math.round((tr.qty / (maxQty || 1)) * 100));
      const isSnipeTier = idx === 0 && snipe;
      const barColor = isSnipeTier ? '#4ade80' : (idx === 0 ? '#38bdf8' : '#f59e0b');
      const priceLabel = fmtTier(tr.price);
      return `
        <div class="mkt-ob-row">
          <div class="mkt-ob-price" style="color:${isSnipeTier ? '#4ade80' : '#facc15'};">
            ${t.esc(priceLabel)}${isSnipeTier ? ' <span class="mkt-ob-tag">SNIPE</span>' : ''}
          </div>
          <div class="mkt-ob-bar-wrap" title="${tr.qty.toLocaleString()} units @ ${t.esc(priceLabel)} · Cumulative cost through Tier ${idx + 1}: ${t.esc(t.formatCopper(tr.cumCost))}">
            <div class="mkt-ob-bar" style="width:${pct}%;background:${barColor};"></div>
            <span class="mkt-ob-qty">${tr.qty.toLocaleString()}×</span>
          </div>
          <div class="mkt-ob-cum" title="Total gold to buy out tiers 1–${idx + 1} (${tr.cumQty.toLocaleString()} units)">
            Σ ${t.esc(t.formatGoldShort(tr.cumCost))}
          </div>
        </div>`;
    }).join('');

    const totalListed = entry.qty || cumQty;
    const shownNote = totalListed > cumQty
      ? `<div class="mkt-ob-foot">Showing top ${tiers.length} cheapest tiers (${cumQty.toLocaleString()} of ${totalListed.toLocaleString()} total listed units${entry.l ? ` across ${entry.l} auctions` : ''}).</div>`
      : `<div class="mkt-ob-foot">${cumQty.toLocaleString()} listed units${entry.l ? ` across ${entry.l} auctions` : ''}. Σ = cumulative buyout cost to clear up to that price wall.</div>`;

    return `<div class="mkt-ob-chart">${rowsHtml}${shownNote}</div>`;
  }

  /**
   * 7-bar Sun–Sat weekday price profile highlighting cheapest buy day & peak sell day.
   */
  function dayOfWeekChartSvg(profile, opts = {}) {
    const t = T();
    if (!t || !profile || !Array.isArray(profile.byDay)) return '';
    const w = opts.width || 300;
    const h = opts.height || 120;
    const padT = 18;
    const padB = 22;
    const padX = 10;
    const plotH = h - padT - padB;
    const activeAvgs = profile.byDay.filter((d) => d.avg > 0).map((d) => d.avg);
    if (activeAvgs.length === 0) return '';

    const hi = Math.max(...activeAvgs);
    const lo = Math.min(...activeAvgs);
    const baseLo = Math.max(0, lo - (hi - lo) * 0.45);
    const span = hi - baseLo || 1;
    const colW = (w - padX * 2) / 7;

    const bars = profile.byDay.map((d, i) => {
      const cx = padX + i * colW + colW / 2;
      const bw = Math.max(14, colW - 10);
      const bx = cx - bw / 2;
      if (!(d.avg > 0)) {
        return `
          <rect x="${bx.toFixed(1)}" y="${(padT + plotH - 4).toFixed(1)}" width="${bw.toFixed(1)}" height="4" rx="2" fill="rgba(148,163,184,0.18)"/>
          <text x="${cx.toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="#64748b" font-size="10">${d.label}</text>`;
      }
      const bh = Math.max(8, ((d.avg - baseLo) / span) * plotH);
      const by = padT + plotH - bh;
      const isBuy = d.dow === profile.bestBuyDow;
      const isSell = d.dow === profile.bestSellDow;
      const fill = isBuy ? '#4ade80' : (isSell ? '#f59e0b' : '#38bdf8');
      return `
        <g>
          <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}" fill-opacity="${isBuy || isSell ? '0.9' : '0.55'}">
            <title>${d.label}: median ${t.esc(t.formatCopper(d.avg))} (${d.count} scan${d.count === 1 ? '' : 's'})</title>
          </rect>
          <text x="${cx.toFixed(1)}" y="${(by - 4).toFixed(1)}" text-anchor="middle" fill="${isBuy ? '#4ade80' : (isSell ? '#fbbf24' : '#94a3b8')}" font-size="9" font-weight="${isBuy || isSell ? '700' : '400'}">${t.esc(t.formatGoldShort(d.avg))}</text>
          <text x="${cx.toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="${isBuy ? '#4ade80' : (isSell ? '#fbbf24' : '#cbd5e1')}" font-size="10" font-weight="${isBuy || isSell ? '700' : '500'}">${d.label}</text>
        </g>`;
    }).join('');

    return `<svg class="mkt-svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Typical median price by day of week: cheapest ${profile.bestBuyDay}, highest ${profile.bestSellDay}">${bars}</svg>`;
  }

  /**
   * Line chart for Raid Night Basket / Server Economy Index over scan days.
   * `points` = [{ day, dateStr, value }]
   */
  function multiSeriesBasketChartSvg(points, opts = {}) {
    const t = T();
    if (!t || !Array.isArray(points) || points.length < 2) {
      return '<div class="mkt-chart-empty">Not enough historical scan points to chart this basket yet.</div>';
    }
    const w = opts.width || 680;
    const h = opts.height || 195;
    const padL = 56;
    const padR = 16;
    const padT = 16;
    const padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const accent = opts.color || '#f59e0b';

    const vals = points.map((p) => p.value);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const avgV = vals.reduce((s, v) => s + v, 0) / vals.length;
    const padV = Math.max(1, (maxV - minV) * 0.14 || maxV * 0.12);
    const yLo = Math.max(0, minV - padV);
    const yHi = maxV + padV;
    const ySpan = yHi - yLo || 1;
    const dayMin = points[0].day;
    const daySpan = Math.max(1, points[points.length - 1].day - dayMin);

    const xFor = (p) => padL + ((p.day - dayMin) / daySpan) * plotW;
    const yFor = (v) => padT + plotH * (1 - (v - yLo) / ySpan);

    const grid = [];
    for (let g = 0; g <= 3; g++) {
      const v = yLo + (ySpan * g) / 3;
      const yy = yFor(v).toFixed(1);
      grid.push(`
        <line x1="${padL}" x2="${w - padR}" y1="${yy}" y2="${yy}" stroke="rgba(148,163,184,0.14)"/>
        <text x="${padL - 8}" y="${Number(yy) + 3.5}" text-anchor="end" fill="#94a3b8" font-size="10.5">${t.esc(t.formatGoldShort(v))}</text>
      `);
    }

    const coords = points.map((p) => ({ x: xFor(p), y: yFor(p.value), p }));
    const lineD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join('');
    const baseY = (padT + plotH).toFixed(1);
    const areaD = `${lineD} L${coords[coords.length - 1].x.toFixed(1)},${baseY} L${coords[0].x.toFixed(1)},${baseY} Z`;
    const avgY = yFor(avgV).toFixed(1);
    const gradId = `mkt-basket-grad-${String(opts.key || 'idx').replace(/[^a-z0-9]/gi, '')}`;

    const tickCount = Math.min(6, coords.length);
    const tickIdxs = new Set([0, coords.length - 1]);
    for (let k = 1; k < tickCount - 1; k++) {
      tickIdxs.add(Math.round((k * (coords.length - 1)) / (tickCount - 1)));
    }
    const xTicks = [...tickIdxs].sort((a, b) => a - b).map((idx) => {
      const c = coords[idx];
      const anchor = idx === 0 ? 'start' : (idx === coords.length - 1 ? 'end' : 'middle');
      return `<text x="${c.x.toFixed(1)}" y="${h - 7}" text-anchor="${anchor}" fill="#94a3b8" font-size="10.5">${t.esc(c.p.dateStr)}</text>`;
    }).join('');

    const dots = coords.map((c, i) => {
      const isLast = i === coords.length - 1;
      return `<g>
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="9" fill="transparent"><title>${t.esc(c.p.dateStr)}: ${t.esc(t.formatCopper(c.p.value))}</title></circle>
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${isLast ? 4 : 2.5}" fill="${accent}" stroke="#0b1220" stroke-width="1.2"><title>${t.esc(c.p.dateStr)}: ${t.esc(t.formatCopper(c.p.value))}</title></circle>
      </g>`;
    }).join('');

    return `<svg class="mkt-svg-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t.esc(opts.label || 'Basket cost trend')}">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${grid.join('')}
      <line x1="${padL}" x2="${w - padR}" y1="${avgY}" y2="${avgY}" stroke="#94a3b8" stroke-opacity="0.45" stroke-dasharray="4 4"/>
      <text x="${padL + 6}" y="${(Number(avgY) - 4).toFixed(1)}" fill="#cbd5e1" font-size="9.5">Avg ${t.esc(t.formatGoldShort(avgV))}</text>
      <path d="${areaD}" fill="url(#${gradId})"/>
      <path d="${lineD}" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
      ${xTicks}
    </svg>`;
  }

  window.WOW_MARKET_CHARTS = {
    miniSparklineSvg,
    priceHistoryChartSvg,
    orderBookChartSvg,
    dayOfWeekChartSvg,
    multiSeriesBasketChartSvg
  };
})();
