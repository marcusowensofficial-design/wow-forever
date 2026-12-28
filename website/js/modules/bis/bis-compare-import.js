/**
 * World of Warcraft: Forever — BiS Character Import (/fj export), Item A-vs-B Comparator & Cap Solver
 * Pure UI helper mounted inside the BiS tab alongside Live Equipped Stat Totals.
 */
(function () {
  'use strict';

  const esc = window.escapeHtml || (s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const uiState = {
    openPanel: null, // 'compare' | 'import' | 'caps' | null
    compareSlot: 'mainHand',
    compareAltIdx: 1,
    weaponSkill: 305,
    talentHit: 0,
    isDualWield: false
  };

  function quickParseStats(item) {
    const out = { str: 0, agi: 0, sta: 0, int: 0, spi: 0, ap: 0, sp: 0, heal: 0, hit: 0, crit: 0, haste: 0, exp: 0, def: 0, armor: 0, res: 0 };
    if (!item) return out;
    const text = [...(item.lines || []), item.stats || ''].join(' | ');
    const sum = (rx, mult = 1) => {
      let total = 0;
      for (const m of text.matchAll(rx)) total += (parseFloat(m[1]) || 0) * mult;
      return total;
    };
    out.str = sum(/\+(\d+)\s+Str(?:ength)?\b/gi);
    out.agi = sum(/\+(\d+)\s+Agi(?:lity)?\b/gi);
    out.sta = sum(/\+(\d+)\s+Sta(?:mina)?\b/gi);
    out.int = sum(/\+(\d+)\s+Int(?:ellect)?\b/gi);
    out.spi = sum(/\+(\d+)\s+Spi(?:rit)?\b/gi);
    out.ap = sum(/\+(\d+)\s+(?:Attack Power|AP)\b/gi) + sum(/attack power by (\d+)/gi);
    out.sp = sum(/\+(\d+)\s+(?:Spell Power|SP)\b/gi) + sum(/magical spells and effects by up to (\d+)/gi);
    out.heal = sum(/\+(\d+)\s+Heal(?:ing)?\b/gi) + sum(/healing done by (?:spells and effects by )?up to (\d+)/gi);
    out.hit = sum(/chance to hit(?: with spells)? by ([\d.]+)%/gi) || sum(/\+([\d.]+)%\s*(?:Spell )?Hit/gi);
    out.crit = sum(/critical strike(?: with spells)? by ([\d.]+)%/gi) || sum(/\+([\d.]+)%\s*(?:Spell )?Crit/gi);
    out.haste = sum(/(?:speed|haste) by ([\d.]+)%/gi);
    out.exp = sum(/Dodged or Parried by ([\d.]+)%/gi) || sum(/\+([\d.]+)%\s*Exp/gi);
    out.def = sum(/Defense \+(\d+)/gi);
    out.armor = sum(/(?:^|\|\s*)(\d+)\s+Armor/gi);
    out.res = sum(/\+(\d+)\s+(?:Fire|Nature|Frost|Shadow|Arcane)\s+Resistance/gi);
    return out;
  }

  function renderCompareImportPanel(spec, totals) {
    const slots = (spec?.slots || []).filter(s => Array.isArray(s.items) && s.items.length > 0);
    const activeSlot = slots.find(s => s.slotId === uiState.compareSlot) || slots[0];
    if (activeSlot) uiState.compareSlot = activeSlot.slotId;

    const itemA = activeSlot?.items?.[0] || null;
    const itemB = activeSlot?.items?.[Math.min(uiState.compareAltIdx, (activeSlot?.items?.length || 1) - 1)] || itemA;
    const stA = quickParseStats(itemA);
    const stB = quickParseStats(itemB);
    const statLabels = [
      ['str', 'Strength'], ['agi', 'Agility'], ['sta', 'Stamina'], ['int', 'Intellect'], ['spi', 'Spirit'],
      ['ap', 'Attack Power'], ['sp', 'Spell Power'], ['heal', 'Healing'], ['hit', 'Hit %'],
      ['crit', 'Crit %'], ['haste', 'Haste %'], ['exp', 'Expertise %'], ['def', 'Defense'], ['armor', 'Armor'], ['res', 'Resist']
    ];
    const diffRows = statLabels
      .map(([k, lbl]) => ({ lbl, a: stA[k], b: stB[k], d: +(stB[k] - stA[k]).toFixed(1) }))
      .filter(r => r.a !== 0 || r.b !== 0);

    // Cap Solver math (Classic+ Level 63 raid boss)
    const skillDelta = Math.max(0, uiState.weaponSkill - 300);
    const baseYellowCap = skillDelta >= 5 ? 6 : 8;
    const effectiveMeleeHit = (totals?.hit || 0) + uiState.talentHit;
    const effectiveSpellHit = (totals?.spellHit || 0) + (totals?.hit || 0) + uiState.talentHit;
    const meleeDelta = +(effectiveMeleeHit - baseYellowCap).toFixed(1);
    const spellDelta = +(effectiveSpellHit - 16).toFixed(1);
    const tankDefTotal = 300 + (totals?.def || 0);
    const dodgeParryMiss = +(5 + (totals?.dodge || 0) + (totals?.parry || 0) + ((totals?.def || 0) * 0.12)).toFixed(1);

    return `
      <div class="bis-stats-card" id="bis-phase3-toolkit" style="margin-top:0.75rem;border-color:rgba(56,189,248,0.32);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">
          <h4 style="margin:0;font-size:0.9rem;color:#7dd3fc;">🔬 Theorycraft Toolkit</h4>
          <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
            <button type="button" data-bis-tool="compare" style="padding:0.22rem 0.5rem;border-radius:5px;font-size:0.72rem;font-weight:700;cursor:pointer;border:1px solid ${uiState.openPanel === 'compare' ? '#38bdf8' : 'rgba(255,255,255,0.14)'};background:${uiState.openPanel === 'compare' ? 'rgba(56,189,248,0.2)' : 'rgba(15,23,42,0.75)'};color:#e2e8f0;">⚖️ Compare</button>
            <button type="button" data-bis-tool="caps" style="padding:0.22rem 0.5rem;border-radius:5px;font-size:0.72rem;font-weight:700;cursor:pointer;border:1px solid ${uiState.openPanel === 'caps' ? '#fbbf24' : 'rgba(255,255,255,0.14)'};background:${uiState.openPanel === 'caps' ? 'rgba(251,191,36,0.2)' : 'rgba(15,23,42,0.75)'};color:#e2e8f0;">🎯 Cap Solver</button>
            <button type="button" data-bis-tool="import" style="padding:0.22rem 0.5rem;border-radius:5px;font-size:0.72rem;font-weight:700;cursor:pointer;border:1px solid ${uiState.openPanel === 'import' ? '#34d399' : 'rgba(255,255,255,0.14)'};background:${uiState.openPanel === 'import' ? 'rgba(52,211,153,0.2)' : 'rgba(15,23,42,0.75)'};color:#e2e8f0;">📥 /fj Import</button>
          </div>
        </div>

        ${uiState.openPanel === 'compare' && activeSlot ? `
          <div style="margin-top:0.65rem;padding-top:0.6rem;border-top:1px solid rgba(255,255,255,0.08);">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;margin-bottom:0.55rem;">
              <select id="bis-cmp-slot" aria-label="Slot to compare" style="padding:0.32rem;border-radius:5px;background:#090d16;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;font-size:0.75rem;">
                ${slots.map(s => `<option value="${esc(s.slotId)}" ${s.slotId === uiState.compareSlot ? 'selected' : ''}>${esc(s.slotName || s.slotId)}</option>`).join('')}
              </select>
              <select id="bis-cmp-alt" aria-label="Alternative item to compare" style="padding:0.32rem;border-radius:5px;background:#090d16;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;font-size:0.75rem;">
                ${(activeSlot.items || []).map((it, idx) => `<option value="${idx}" ${idx === uiState.compareAltIdx ? 'selected' : ''}>#${idx + 1} ${esc(it.name)}</option>`).join('')}
              </select>
            </div>
            <div style="font-size:0.72rem;color:#94a3b8;margin-bottom:0.4rem;">
              BiS (#1): <strong style="color:#fde68a;">${esc(itemA?.name || '—')}</strong> vs <strong style="color:#7dd3fc;">${esc(itemB?.name || '—')}</strong>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.28rem;">
              ${diffRows.map(r => `
                <div style="display:flex;justify-content:space-between;padding:0.2rem 0.4rem;border-radius:4px;background:rgba(9,13,22,0.7);font-size:0.72rem;">
                  <span style="color:#cbd5e1;">${esc(r.lbl)}</span>
                  <strong style="color:${r.d > 0 ? '#34d399' : (r.d < 0 ? '#f87171' : '#94a3b8')};">${r.d > 0 ? '+' : ''}${r.d}</strong>
                </div>
              `).join('') || '<span style="font-size:0.72rem;color:#64748b;">Select a different alternative item to view stat deltas.</span>'}
            </div>
          </div>
        ` : ''}

        ${uiState.openPanel === 'caps' ? `
          <div style="margin-top:0.65rem;padding-top:0.6rem;border-top:1px solid rgba(255,255,255,0.08);font-size:0.75rem;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem;margin-bottom:0.55rem;">
              <label style="color:#cbd5e1;">Weapon Skill
                <select id="bis-cap-skill" style="width:100%;margin-top:0.2rem;padding:0.28rem;border-radius:5px;background:#090d16;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;">
                  <option value="300" ${uiState.weaponSkill === 300 ? 'selected' : ''}>300 (8% Yellow Cap)</option>
                  <option value="305" ${uiState.weaponSkill === 305 ? 'selected' : ''}>305 (6% Yellow Cap)</option>
                  <option value="308" ${uiState.weaponSkill === 308 ? 'selected' : ''}>308 (6% + Max Glancing)</option>
                </select>
              </label>
              <label style="color:#cbd5e1;">Talent Hit %
                <input type="number" id="bis-cap-talhit" min="0" max="10" step="1" value="${uiState.talentHit}" style="width:100%;margin-top:0.2rem;padding:0.28rem;border-radius:5px;background:#090d16;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.35rem;">
              <div style="padding:0.35rem 0.5rem;border-radius:5px;background:rgba(9,13,22,0.75);">
                <div style="color:#94a3b8;font-size:0.68rem;">Melee Yellow Hit (${baseYellowCap}%)</div>
                <strong style="color:${meleeDelta >= 0 ? '#34d399' : '#fbbf24'};">${effectiveMeleeHit.toFixed(1)}% (${meleeDelta >= 0 ? '+' : ''}${meleeDelta}%)</strong>
              </div>
              <div style="padding:0.35rem 0.5rem;border-radius:5px;background:rgba(9,13,22,0.75);">
                <div style="color:#94a3b8;font-size:0.68rem;">Spell Hit vs Boss (16%)</div>
                <strong style="color:${spellDelta >= 0 ? '#34d399' : '#38bdf8'};">${effectiveSpellHit.toFixed(1)}% (${spellDelta >= 0 ? '+' : ''}${spellDelta}%)</strong>
              </div>
              <div style="padding:0.35rem 0.5rem;border-radius:5px;background:rgba(9,13,22,0.75);">
                <div style="color:#94a3b8;font-size:0.68rem;">Tank Uncrittable (440 Def)</div>
                <strong style="color:${tankDefTotal >= 440 ? '#34d399' : '#fbbf24'};">${tankDefTotal} / 440</strong>
              </div>
              <div style="padding:0.35rem 0.5rem;border-radius:5px;background:rgba(9,13,22,0.75);">
                <div style="color:#94a3b8;font-size:0.68rem;">Avoidance + Base Miss</div>
                <strong style="color:#c084fc;">${dodgeParryMiss}% (+Shield Block)</strong>
              </div>
            </div>
          </div>
        ` : ''}

        ${uiState.openPanel === 'import' ? `
          <div style="margin-top:0.65rem;padding-top:0.6rem;border-top:1px solid rgba(255,255,255,0.08);">
            <p style="margin:0 0 0.4rem;font-size:0.74rem;color:#94a3b8;">Paste a <code>/fj export</code> JSON string or <code>slot=Item Name</code> lines (e.g. <code>head=Helm of Valor</code>) to load your character's equipped gear:</p>
            <textarea id="bis-import-textarea" rows="3" aria-label="Character gear export string" placeholder='{"head":"Helm of Valor","neck":"Onyxia Tooth Pendant"} or head=Helm of Valor' style="width:100%;padding:0.4rem;border-radius:6px;background:#090d16;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;font-size:0.74rem;font-family:monospace;"></textarea>
            <div style="display:flex;gap:0.4rem;margin-top:0.4rem;">
              <button type="button" id="bis-import-apply-btn" class="btn-primary" style="padding:0.3rem 0.7rem;font-size:0.75rem;cursor:pointer;">✓ Apply Gear</button>
              <button type="button" id="bis-import-reset-btn" class="btn-secondary" style="padding:0.3rem 0.7rem;font-size:0.75rem;cursor:pointer;">↺ Reset Custom</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindCompareImportEvents(container, spec) {
    const root = container?.querySelector('#bis-phase3-toolkit');
    if (!root) return;
    root.querySelectorAll('[data-bis-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.bisTool;
        uiState.openPanel = uiState.openPanel === next ? null : next;
        if (typeof window.renderCurrentBiSView === 'function') window.renderCurrentBiSView();
      });
    });
    root.querySelector('#bis-cmp-slot')?.addEventListener('change', (e) => {
      uiState.compareSlot = e.target.value;
      uiState.compareAltIdx = 1;
      if (typeof window.renderCurrentBiSView === 'function') window.renderCurrentBiSView();
    });
    root.querySelector('#bis-cmp-alt')?.addEventListener('change', (e) => {
      uiState.compareAltIdx = Number(e.target.value) || 0;
      if (typeof window.renderCurrentBiSView === 'function') window.renderCurrentBiSView();
    });
    root.querySelector('#bis-cap-skill')?.addEventListener('change', (e) => {
      uiState.weaponSkill = Number(e.target.value) || 305;
      if (typeof window.renderCurrentBiSView === 'function') window.renderCurrentBiSView();
    });
    root.querySelector('#bis-cap-talhit')?.addEventListener('change', (e) => {
      uiState.talentHit = Math.max(0, Math.min(10, Number(e.target.value) || 0));
      if (typeof window.renderCurrentBiSView === 'function') window.renderCurrentBiSView();
    });
    root.querySelector('#bis-import-apply-btn')?.addEventListener('click', () => {
      const raw = (root.querySelector('#bis-import-textarea')?.value || '').trim();
      if (!raw || !spec) return;
      let parsed = {};
      try {
        parsed = JSON.parse(raw);
      } catch {
        for (const line of raw.split(/[\n;]+/)) {
          const [k, v] = line.split('=').map(x => x && x.trim());
          if (k && v) parsed[k] = v;
        }
      }
      let applied = 0;
      for (const [slotId, itemVal] of Object.entries(parsed)) {
        const sl = (spec.slots || []).find(s => s.slotId === slotId);
        const match = sl?.items?.find(i => String(i.tipId) === String(itemVal) || i.name?.toLowerCase() === String(itemVal).toLowerCase());
        if (match && typeof window.equipBiSItem === 'function') {
          window.equipBiSItem(slotId, match.name);
          applied++;
        }
      }
      if (window.showToast) {
        window.showToast(applied > 0 ? `Imported ${applied} equipped slot(s) onto paper-doll!` : 'No matching slot items found in this spec.', applied > 0 ? 'success' : 'info');
      }
    });
    root.querySelector('#bis-import-reset-btn')?.addEventListener('click', () => {
      if (typeof window.resetCustomBiS === 'function') window.resetCustomBiS();
    });
  }

  window.WOW_BIS_TOOLKIT = {
    renderCompareImportPanel,
    bindCompareImportEvents
  };
})();
