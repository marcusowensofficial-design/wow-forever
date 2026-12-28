/**
 * World of Warcraft: Forever — Dedicated PvP Hub Module
 * Renders Honor 3.0 RP & Weekly Cap Calculator, Rank 7–14 Gear Browser,
 * World PvP Hotspots, and Class PvP Matchup & 12.0-Safe Macro Library.
 */
(function () {
  'use strict';

  const esc = window.escapeHtml || (s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const calcState = {
    currentRank: 4,
    targetRank: 14,
    weeklyRp: 2500,
    currentHonor: 5000,
    selectedClass: 'warrior',
    gearTier: 'all'
  };

  function renderPvPHub() {
    const mount = document.getElementById('pvp-hub-enhanced-mount');
    const hub = window.WOW_PVP_HUB_DATA;
    const ranks = window.WOW_ATLAS_DATA?.pvp?.ranks || [];
    if (!mount || !hub) return;

    const curObj = ranks.find(r => r.rank === calcState.currentRank) || { rpTotal: 0 };
    const tgtObj = ranks.find(r => r.rank === calcState.targetRank) || { rpTotal: 24750, earliestWeek: 10 };
    const curRp = curObj.rpTotal || 0;
    const tgtRp = tgtObj.rpTotal || 24750;
    const neededRp = Math.max(0, tgtRp - curRp);
    const weeksNeeded = neededRp === 0 ? 0 : Math.ceil(neededRp / Math.max(250, calcState.weeklyRp));
    const honorHeadroom = Math.max(0, hub.honorCap - calcState.currentHonor);

    const gearRows = hub.rankGear.filter(g => calcState.gearTier === 'all' || g.tier === calcState.gearTier);
    const clsData = hub.classMacros[calcState.selectedClass] || hub.classMacros.warrior;

    mount.innerHTML = `
      <!-- 1. Honor 3.0 Calculator -->
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.72));border:1px solid rgba(56,189,248,0.32);border-radius:12px;padding:1.15rem;margin:1.25rem 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
          <div>
            <h4 style="margin:0;color:#7dd3fc;font-size:1.1rem;">🧮 Honor 3.0 Rank &amp; Weekly Cap Calculator</h4>
            <p style="margin:0.2rem 0 0;font-size:0.8rem;color:#94a3b8;">Zero weekly decay · 24,750 cumulative RP for Rank 14 · 25,000 Honor currency cap.</p>
          </div>
          <span style="padding:0.25rem 0.65rem;border-radius:999px;background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.35);color:#6ee7b7;font-size:0.75rem;font-weight:700;">
            ${weeksNeeded === 0 ? '✓ Target Rank Reached' : `Est. ${weeksNeeded} Week${weeksNeeded === 1 ? '' : 's'} to Rank ${calcState.targetRank}`}
          </span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:0.75rem;margin-bottom:0.9rem;">
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.78rem;color:#cbd5e1;">
            <span>Current Rank (1–13)</span>
            <select id="pvp-calc-cur-rank" style="padding:0.4rem;border-radius:6px;background:#090d16;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;">
              ${ranks.filter(r => r.rank < 14).map(r => `<option value="${r.rank}" ${r.rank === calcState.currentRank ? 'selected' : ''}>Rank ${r.rank} (${(r.rpTotal || 0).toLocaleString()} RP)</option>`).join('')}
            </select>
          </label>
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.78rem;color:#cbd5e1;">
            <span>Target Rank (2–14)</span>
            <select id="pvp-calc-tgt-rank" style="padding:0.4rem;border-radius:6px;background:#090d16;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;">
              ${ranks.filter(r => r.rank >= 2).map(r => `<option value="${r.rank}" ${r.rank === calcState.targetRank ? 'selected' : ''}>Rank ${r.rank} — ${esc(r.titleA)} / ${esc(r.titleH)}</option>`).join('')}
            </select>
          </label>
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.78rem;color:#cbd5e1;">
            <span>Weekly RP Pace (${calcState.weeklyRp.toLocaleString()} RP/wk)</span>
            <input type="range" id="pvp-calc-weekly-rp" min="500" max="3000" step="250" value="${calcState.weeklyRp}">
          </label>
          <label style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.78rem;color:#cbd5e1;">
            <span>Current Honor Points (Cap 25,000)</span>
            <input type="number" id="pvp-calc-honor" min="0" max="25000" step="500" value="${calcState.currentHonor}" style="padding:0.38rem;border-radius:6px;background:#090d16;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;">
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.6rem;">
          <div style="background:rgba(9,13,22,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.6rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Remaining RP</div>
            <div style="font-size:1.1rem;font-weight:800;color:#fde68a;">${neededRp.toLocaleString()} RP</div>
          </div>
          <div style="background:rgba(9,13,22,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.6rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Weeks at Pace</div>
            <div style="font-size:1.1rem;font-weight:800;color:#34d399;">${weeksNeeded} Weeks</div>
          </div>
          <div style="background:rgba(9,13,22,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.6rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Honor Cap Headroom</div>
            <div style="font-size:1.1rem;font-weight:800;color:${honorHeadroom < 3000 ? '#f87171' : '#38bdf8'};">${honorHeadroom.toLocaleString()} left</div>
          </div>
          <div style="background:rgba(9,13,22,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.6rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Weekly Decay</div>
            <div style="font-size:1.1rem;font-weight:800;color:#6ee7b7;">0% (Abolished)</div>
          </div>
        </div>
      </div>

      <!-- 2. Rank 7-14 Gear Catalog -->
      <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(245,158,11,0.25);border-radius:12px;padding:1.15rem;margin-bottom:1.25rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.8rem;">
          <h4 style="margin:0;color:#fde68a;font-size:1.05rem;">🛡️ Rank 7–14 PvP Gear &amp; Honor Rewards</h4>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${['all', 'Rare Set', 'Epic Mount', 'Epic Set', 'Epic Weapons'].map(t => `
              <button type="button" data-pvp-gear-tier="${t}"
                style="padding:0.25rem 0.6rem;border-radius:6px;font-size:0.75rem;font-weight:700;cursor:pointer;border:1px solid ${calcState.gearTier === t ? '#facc15' : 'rgba(255,255,255,0.12)'};background:${calcState.gearTier === t ? 'rgba(250,204,21,0.18)' : 'rgba(9,13,22,0.7)'};color:${calcState.gearTier === t ? '#fde047' : '#94a3b8'};">
                ${t === 'all' ? 'All Tiers' : t}
              </button>
            `).join('')}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.65rem;">
          ${gearRows.map(g => `
            <div style="background:rgba(9,13,22,0.75);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.75rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <span class="pvp-rank-pill">Rank ${g.rank}</span>
                <span style="font-size:0.74rem;color:#38bdf8;font-weight:700;">${esc(g.cost)}</span>
              </div>
              <strong style="display:block;color:#f8fafc;font-size:0.88rem;margin-top:0.35rem;">${esc(g.name)}</strong>
              <div style="font-size:0.75rem;color:#fbbf24;margin-top:0.15rem;">Slots: ${esc(g.slots)}</div>
              <p style="margin:0.3rem 0 0;font-size:0.76rem;color:#94a3b8;line-height:1.4;">${esc(g.notes)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 3. Class PvP Matchups & 12.0-Safe Macro Library -->
      <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(168,85,247,0.28);border-radius:12px;padding:1.15rem;margin-bottom:1.25rem;">
        <h4 style="margin:0 0 0.6rem;color:#d8b4fe;font-size:1.05rem;">⚔️ Class PvP Specs, Matchups &amp; 12.0-Safe Macro Library</h4>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.85rem;">
          ${Object.keys(hub.classMacros).map(cls => `
            <button type="button" data-pvp-class="${cls}"
              style="padding:0.28rem 0.65rem;border-radius:6px;font-size:0.76rem;font-weight:700;text-transform:capitalize;cursor:pointer;border:1px solid ${calcState.selectedClass === cls ? '#c084fc' : 'rgba(255,255,255,0.12)'};background:${calcState.selectedClass === cls ? 'rgba(168,85,247,0.22)' : 'rgba(9,13,22,0.7)'};color:${calcState.selectedClass === cls ? '#e9d5ff' : '#94a3b8'};">
              ${cls}
            </button>
          `).join('')}
        </div>
        <div style="background:rgba(9,13,22,0.75);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.85rem;">
          <div style="font-size:0.9rem;font-weight:800;color:#fde68a;">${esc(clsData.spec)}</div>
          <p style="margin:0.3rem 0 0.75rem;font-size:0.8rem;color:#cbd5e1;line-height:1.45;">${esc(clsData.matchups)}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.65rem;">
            ${clsData.macros.map((m, idx) => `
              <div style="background:rgba(15,23,42,0.9);border:1px solid rgba(255,255,255,0.1);border-radius:7px;padding:0.65rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
                  <strong style="font-size:0.78rem;color:#7dd3fc;">${esc(m.name)}</strong>
                  <button type="button" class="btn-copy-macro" data-pvp-macro-idx="${idx}" style="font-size:0.72rem;cursor:pointer;">📋 Copy</button>
                </div>
                <pre style="margin:0;font-size:0.72rem;color:#e2e8f0;white-space:pre-wrap;font-family:monospace;line-height:1.35;">${esc(m.code)}</pre>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 4. World PvP Hotspots -->
      <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(248,113,113,0.25);border-radius:12px;padding:1rem;margin-bottom:1.25rem;">
        <h4 style="margin:0 0 0.55rem;color:#fca5a5;font-size:1rem;">🔥 World PvP Chokepoints &amp; Megarealm Hotspots</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0.55rem;">
          ${hub.worldPvpHotspots.map(h => `
            <div style="background:rgba(9,13,22,0.75);border:1px solid rgba(255,255,255,0.07);border-radius:7px;padding:0.6rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#f8fafc;font-size:0.82rem;">${esc(h.zone)}</strong>
                <span style="font-size:0.7rem;color:#fca5a5;">Lv ${esc(h.level)}</span>
              </div>
              <p style="margin:0.25rem 0 0;font-size:0.75rem;color:#94a3b8;line-height:1.35;">${esc(h.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    mount.querySelector('#pvp-calc-cur-rank')?.addEventListener('change', (e) => {
      calcState.currentRank = Number(e.target.value);
      if (calcState.targetRank <= calcState.currentRank) calcState.targetRank = Math.min(14, calcState.currentRank + 1);
      renderPvPHub();
    });
    mount.querySelector('#pvp-calc-tgt-rank')?.addEventListener('change', (e) => {
      calcState.targetRank = Number(e.target.value);
      renderPvPHub();
    });
    mount.querySelector('#pvp-calc-weekly-rp')?.addEventListener('input', (e) => {
      calcState.weeklyRp = Number(e.target.value);
      renderPvPHub();
    });
    mount.querySelector('#pvp-calc-honor')?.addEventListener('change', (e) => {
      calcState.currentHonor = Math.max(0, Math.min(25000, Number(e.target.value) || 0));
      renderPvPHub();
    });
    mount.querySelectorAll('[data-pvp-gear-tier]').forEach(btn => {
      btn.addEventListener('click', () => {
        calcState.gearTier = btn.dataset.pvpGearTier;
        renderPvPHub();
      });
    });
    mount.querySelectorAll('[data-pvp-class]').forEach(btn => {
      btn.addEventListener('click', () => {
        calcState.selectedClass = btn.dataset.pvpClass;
        renderPvPHub();
      });
    });
    mount.querySelectorAll('[data-pvp-macro-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = clsData.macros[Number(btn.dataset.pvpMacroIdx)];
        if (!m) return;
        if (window.copyMacroToClipboard) window.copyMacroToClipboard(m.code, btn);
        else if (navigator.clipboard) navigator.clipboard.writeText(m.code);
      });
    });
  }

  window.renderPvPHubEnhanced = renderPvPHub;
})();
