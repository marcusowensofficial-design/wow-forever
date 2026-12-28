/**
 * World of Warcraft: Forever - Tarnished Undermine Real & Badge Hub
 * Interactive Pix Xizzix (Booty Bay) reward browser with class filtering,
 * live AH Expected Value calculator for Damaged Undermine Supply Crates,
 * and daily eligible 60-dungeon checklist.
 */
(function () {
  'use strict';

  const Q_COLORS = { 1: '#f8fafc', 2: '#1eff00', 3: '#0070dd', 4: '#a335ee' };
  const CLASSES = ['ALL', 'WARRIOR', 'PALADIN', 'HUNTER', 'ROGUE', 'PRIEST', 'SHAMAN', 'MAGE', 'WARLOCK', 'DRUID'];

  const state = {
    cls: 'ALL',
    slot: 'all',
    search: ''
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function formatGold(copper) {
    if (!copper || copper <= 0) return '<span style="color:#64748b;">—</span>';
    const g = Math.floor(copper / 10000);
    const s = Math.floor((copper % 10000) / 100);
    return g > 0
      ? `<span style="color:#facc15;font-weight:700;">${g}g</span> <span style="color:#cbd5e1;">${s}s</span>`
      : `<span style="color:#cbd5e1;">${s}s</span>`;
  }

  function getPrice(id) {
    const prices = window.WOW_MARKET_SCAN_DATA?.prices;
    if (!prices) return 0;
    const rec = prices[String(id)] || prices[id];
    return rec ? (rec.minBuyout || rec.med14 || 0) : 0;
  }

  function render() {
    const mount = document.getElementById('codex-reals-mount');
    if (!mount) return;
    const data = window.WOW_UNDERMINE_REALS_DATA;
    if (!data) {
      mount.innerHTML = '<div style="padding:1.5rem;color:#94a3b8;">Loading Tarnished Undermine Real dataset…</div>';
      if (window.WOW_DATA_LOADER) {
        window.WOW_DATA_LOADER.ensure('undermineReals').then(render).catch(() => {});
      }
      return;
    }

    if (!window.WOW_MARKET_SCAN_DATA && window.WOW_DATA_LOADER) {
      window.WOW_DATA_LOADER.ensure('market').then(render).catch(() => {});
    }

    const q = state.search.trim().toLowerCase();
    const filtered = data.rewards.filter(r => {
      if (state.cls !== 'ALL' && !r.classes.includes('ALL') && !r.classes.includes(state.cls)) return false;
      if (state.slot !== 'all' && !r.slot.toLowerCase().includes(state.slot)) return false;
      if (q && !(r.name.toLowerCase().includes(q) || r.slot.toLowerCase().includes(q) || (r.stats || '').toLowerCase().includes(q))) return false;
      return true;
    });

    // Compute Damaged Undermine Supply Crate EV (5 Reals per crate)
    let crateEvCopper = 0;
    const crateRows = data.crateContents.map(c => {
      const unit = getPrice(c.id);
      const avgQty = (c.minQty + c.maxQty) / 2;
      const contrib = unit * avgQty * (c.chancePct / 100);
      crateEvCopper += contrib;
      return { ...c, unit, contrib };
    });

    const v = data.meta.vendor;
    mount.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;color:#f8fafc;font-size:1.3rem;">🪙 Tarnished Undermine Real &amp; Badge Hub</h3>
          <p style="margin:0.2rem 0 0;font-size:0.84rem;color:#94a3b8;">
            Vendor: <strong style="color:#fde68a;">${esc(v.name)}</strong> (${esc(v.zone)} · <code style="color:#fbbf24;">/way ${esc(v.coords)}</code>) · Currency Cap: <strong>${data.meta.cap} Reals</strong> · 1 Real per eligible Lv60 dungeon boss per day.
          </p>
        </div>
        <a href="#guides/guide-undermine-reals-rep-priority" style="padding:0.42rem 0.8rem;border-radius:7px;background:rgba(245,158,11,0.16);border:1px solid rgba(245,158,11,0.38);color:#fde68a;text-decoration:none;font-size:0.8rem;font-weight:700;">
          📖 Endgame Rep &amp; Real Priority Guide →
        </a>
      </div>

      <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.85rem;">
        ${CLASSES.map(c => `
          <button type="button" class="reals-cls-btn" data-cls="${c}"
            style="padding:0.34rem 0.65rem;border-radius:6px;cursor:pointer;font-size:0.76rem;font-weight:700;border:1px solid ${state.cls === c ? '#f59e0b' : 'rgba(255,255,255,0.12)'};background:${state.cls === c ? 'rgba(245,158,11,0.2)' : 'rgba(15,23,42,0.85)'};color:${state.cls === c ? '#fde68a' : '#cbd5e1'};">
            ${c === 'ALL' ? 'All Classes' : c.charAt(0) + c.slice(1).toLowerCase()}
          </button>
        `).join('')}
      </div>

      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:1rem;">
        <input type="search" id="codex-reals-search" aria-label="Search Undermine Real rewards" placeholder="Search belt, ring, cloak, trinket, or relic..." value="${esc(state.search)}"
          style="flex:1;min-width:200px;padding:0.48rem 0.72rem;border-radius:7px;background:#0f172a;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.84rem;">
        <select id="codex-reals-slot" aria-label="Filter Undermine Real rewards by slot"
          style="padding:0.48rem 0.72rem;border-radius:7px;background:#0f172a;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.84rem;">
          <option value="all" ${state.slot === 'all' ? 'selected' : ''}>All Slots (${data.rewards.length})</option>
          <option value="waist" ${state.slot === 'waist' ? 'selected' : ''}>Waist (100 Reals · Epic)</option>
          <option value="trinket" ${state.slot === 'trinket' ? 'selected' : ''}>Trinket (125 Reals)</option>
          <option value="finger" ${state.slot === 'finger' ? 'selected' : ''}>Finger (75 Reals)</option>
          <option value="back" ${state.slot === 'back' ? 'selected' : ''}>Back (75 Reals)</option>
          <option value="relic" ${state.slot === 'relic' ? 'selected' : ''}>Relics: Idol/Totem/Libram (50 Reals)</option>
          <option value="container" ${state.slot === 'container' ? 'selected' : ''}>Supply Crate (5 Reals)</option>
        </select>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:0.55rem;margin-bottom:1.25rem;">
        ${filtered.map((r, idx) => {
          const qColor = Q_COLORS[r.quality] || '#0070dd';
          const cleanIcon = String(r.icon || 'inv_misc_orb_05').replace(/\.(jpg|png|webp)$/i, '');
          const iconSrc = `https://wow.zamimg.com/images/wow/icons/medium/${cleanIcon}.jpg`;
          return `
            <div class="codex-hover-item-card" data-real-idx="${idx}" tabindex="0"
                 style="background:#0f172a;border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.65rem 0.7rem;display:flex;justify-content:space-between;align-items:center;gap:0.6rem;cursor:pointer;transition:border-color 0.15s ease;">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;flex:1;">
                <img src="${iconSrc}" alt="" width="30" height="30" loading="lazy"
                     style="border-radius:5px;border:1.5px solid ${qColor};flex-shrink:0;background:#0b1120;">
                <div style="min-width:0;flex:1;">
                  <a href="https://www.wowhead.com/forever/item=${r.id}" target="_blank" rel="noopener noreferrer" style="color:${qColor};font-weight:700;font-size:0.86rem;text-decoration:none;">${esc(r.name)}</a>
                  <div style="font-size:0.72rem;color:#94a3b8;margin-top:0.1rem;">
                    ${esc(r.slot)} · iLvl ${r.ilvl} · ${r.classes.includes('ALL') ? 'All Classes' : r.classes.map(c => c.charAt(0) + c.slice(1).toLowerCase()).join(', ')}
                  </div>
                  ${r.stats ? `<div style="font-size:0.72rem;color:#86efac;margin-top:0.12rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(r.stats)}</div>` : ''}
                </div>
              </div>
              <span style="background:rgba(245,158,11,0.16);color:#fbbf24;border:1px solid rgba(245,158,11,0.38);padding:0.22rem 0.5rem;border-radius:6px;font-size:0.76rem;font-weight:800;white-space:nowrap;flex-shrink:0;">
                ${r.cost} Reals
              </span>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:grid;grid-template-columns:minmax(280px,1.2fr) minmax(240px,1fr);gap:1rem;">
        <div style="background:#0f172a;border:1px solid rgba(16,185,129,0.28);border-radius:10px;padding:1rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
            <h4 style="margin:0;color:#34d399;font-size:0.98rem;">📦 Damaged Undermine Supply Crate (5 Reals) — Live AH EV</h4>
            <span style="font-size:0.85rem;color:#cbd5e1;">Baseline EV: ${formatGold(crateEvCopper)} <span style="color:#64748b;font-size:0.74rem;">(${formatGold(crateEvCopper / 5)} / Real)</span></span>
          </div>
          <p style="margin:0 0 0.6rem;font-size:0.74rem;color:#a7f3d0;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.25);border-radius:6px;padding:0.4rem 0.6rem;line-height:1.4;">
            <strong>Dec 11 Hotfix Buff:</strong> Higher yields weighted toward raid herbs, boosted rare bonus chance, added <strong>Dark Rune</strong> &amp; <strong>Death Lotus</strong>, and removed Winter Squid, Stonescale Eel, Devilsaur Leather &amp; Huge Emerald. True EV is higher than pre-buff baseline rates below.
          </p>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0.35rem;font-size:0.75rem;">
            ${crateRows.map((c, cIdx) => `
              <div class="codex-hover-item-card" data-crate-idx="${cIdx}" style="display:flex;justify-content:space-between;padding:0.28rem 0.45rem;border-radius:5px;background:rgba(255,255,255,0.03);cursor:pointer;">
                <a href="https://www.wowhead.com/forever/item=${c.id}" target="_blank" rel="noopener noreferrer" style="color:${Q_COLORS[c.quality] || '#e2e8f0'};text-decoration:none;font-weight:600;">${esc(c.name)}</a>
                <span style="color:${c.isNewDec11 ? '#34d399' : '#94a3b8'};">${c.isNewDec11 ? 'New Dec 11' : `${c.minQty === c.maxQty ? c.minQty : `${c.minQty}–${c.maxQty}`}× · ${c.chancePct}%`}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="background:#0f172a;border:1px solid rgba(56,189,248,0.28);border-radius:10px;padding:1rem;">
          <h4 style="margin:0 0 0.55rem;color:#7dd3fc;font-size:0.98rem;">⚔️ Daily Eligible Dungeons (${data.eligibleDungeons.length})</h4>
          <p style="margin:0 0 0.6rem;font-size:0.78rem;color:#94a3b8;">Each main boss drops 1 Tarnished Undermine Real once per daily reset:</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
            ${data.eligibleDungeons.map(d => `<span style="padding:0.24rem 0.55rem;border-radius:5px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.25);color:#bae6fd;font-size:0.76rem;font-weight:600;">${esc(d)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-real-idx]').forEach(el => {
      const r = filtered[Number(el.dataset.realIdx)];
      if (!r || typeof window.showRichItemTooltip !== 'function') return;
      const tipPayload = {
        ...r,
        source: `${v.name} · ${v.zone} (${v.coords})`,
        costLabel: `${r.cost} Tarnished Undermine ${r.cost === 1 ? 'Real' : 'Reals'}`
      };
      el.addEventListener('mouseenter', e => window.showRichItemTooltip(e, tipPayload));
      el.addEventListener('mousemove', e => window.moveRichItemTooltip(e));
      el.addEventListener('mouseleave', () => window.hideRichItemTooltip());
      el.addEventListener('focus', e => window.showRichItemTooltip(e, tipPayload));
      el.addEventListener('blur', () => window.hideRichItemTooltip());
    });

    mount.querySelectorAll('[data-crate-idx]').forEach(el => {
      const c = crateRows[Number(el.dataset.crateIdx)];
      if (!c || typeof window.showRichItemTooltip !== 'function') return;
      const unitG = c.unit > 0 ? `${(c.unit / 10000).toFixed(2)}g live AH buyout` : 'AH scan loading';
      const tipPayload = {
        id: c.id,
        name: c.name,
        quality: c.quality || 2,
        ilvl: 60,
        icon: c.icon || 'inv_crate_03',
        slot: 'Crate Drop',
        stats: c.isNewDec11
          ? `Added in Dec 11 Hotfix · ${unitG}`
          : `Qty: ${c.minQty === c.maxQty ? c.minQty : `${c.minQty}–${c.maxQty}`} · Drop Chance: ${c.chancePct}% · ${unitG}`,
        source: 'Damaged Undermine Supply Crate (5 Reals)'
      };
      el.addEventListener('mouseenter', e => window.showRichItemTooltip(e, tipPayload));
      el.addEventListener('mousemove', e => window.moveRichItemTooltip(e));
      el.addEventListener('mouseleave', () => window.hideRichItemTooltip());
    });

    mount.querySelectorAll('.reals-cls-btn').forEach(btn => btn.addEventListener('click', () => { state.cls = btn.dataset.cls; render(); }));
    const searchEl = document.getElementById('codex-reals-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById('codex-reals-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    const slotEl = document.getElementById('codex-reals-slot');
    if (slotEl) slotEl.addEventListener('change', (e) => { state.slot = e.target.value; render(); });
  }

  window.initCodexReals = render;
})();
