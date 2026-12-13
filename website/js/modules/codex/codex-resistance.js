/**
 * World of Warcraft: Forever — Codex World Bosses & Interactive Raid Resistance Gear Lookup
 * Mounted as the 4th view inside Codex → Tier 1 Raids (codex-raids.js).
 */
(function () {
  'use strict';

  const Q_COLORS = { 2: '#1eff00', 3: '#0070dd', 4: '#a335ee', 5: '#ff8000' };

  const state = {
    school: 'all', // 'all' | 'fire' | 'nature' | 'frost' | 'shadow' | 'arcane'
    armor: 'all',
    search: ''
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function iconUrl(icon) {
    const clean = String(icon || 'inv_misc_orb_05').replace(/\.(jpg|png|webp)$/i, '');
    return `https://wow.zamimg.com/images/wow/icons/medium/${clean}.jpg`;
  }

  function renderHtml() {
    const resData = window.WOW_RESISTANCE_GEAR_DATA;
    const bosses = window.WOW_WORLD_BOSSES_DATA || [];
    if (!resData) {
      return '<div style="padding:1.25rem;color:#94a3b8;">Resistance gear dataset not loaded.</div>';
    }

    const schools = resData.schools || [];
    const activeSchoolObj = schools.find(s => s.id === state.school) || null;
    const q = state.search.trim().toLowerCase();

    const filteredItems = (resData.items || []).filter(it => {
      if (state.school !== 'all' && it.school !== state.school) return false;
      if (state.armor !== 'all') {
        const a = (it.armor || '').toLowerCase();
        if (state.armor === 'accessory' && a !== 'all') return false;
        if (state.armor !== 'accessory' && a !== state.armor && a !== 'all') return false;
      }
      if (q && !(`${it.name} ${it.slot} ${it.source} ${it.bonus}`.toLowerCase().includes(q))) return false;
      return true;
    }).sort((a, b) => b.value - a.value || b.ilvl - a.ilvl);

    const schoolMap = new Map(schools.map(s => [s.id, s]));

    return `
      <div style="display:flex;flex-direction:column;gap:1.15rem;">
        <!-- School Filter Ribbon -->
        <div style="background:#0f172a;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:1rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <div>
              <h4 style="margin:0;color:#f8fafc;font-size:1.05rem;">🛡️ Interactive Raid Resistance Gear Lookup</h4>
              <p style="margin:0.18rem 0 0;font-size:0.8rem;color:#94a3b8;">Filter verified Forever item-DB resistance gear, protection potions &amp; enchants for Onyxia, Barrow Deeps, Hyjal Summit &amp; World Bosses.</p>
            </div>
            <a href="#guides/guide-world-bosses-resistance-prep" style="padding:0.38rem 0.72rem;border-radius:6px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.35);color:#fde68a;text-decoration:none;font-size:0.78rem;font-weight:700;">Full Resistance Guide →</a>
          </div>

          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.8rem;">
            <button type="button" class="res-school-btn" data-school="all"
              style="padding:0.4rem 0.8rem;border-radius:7px;cursor:pointer;font-size:0.8rem;font-weight:700;border:1px solid ${state.school === 'all' ? '#fbbf24' : 'rgba(255,255,255,0.12)'};background:${state.school === 'all' ? 'rgba(251,191,36,0.18)' : 'rgba(15,23,42,0.85)'};color:${state.school === 'all' ? '#fde68a' : '#cbd5e1'};">
              All 5 Schools (${(resData.items || []).length})
            </button>
            ${schools.map(sc => {
              const cnt = (resData.items || []).filter(i => i.school === sc.id).length;
              const act = state.school === sc.id;
              return `
                <button type="button" class="res-school-btn" data-school="${esc(sc.id)}"
                  style="padding:0.4rem 0.8rem;border-radius:7px;cursor:pointer;font-size:0.8rem;font-weight:700;border:1px solid ${act ? sc.color : 'rgba(255,255,255,0.12)'};background:${act ? sc.color + '29' : 'rgba(15,23,42,0.85)'};color:${act ? '#fff' : '#cbd5e1'};">
                  ${sc.icon} ${esc(sc.name)} (${cnt})
                </button>
              `;
            }).join('')}
          </div>

          ${activeSchoolObj ? `
            <div style="background:rgba(2,6,23,0.65);border:1px solid ${activeSchoolObj.color}55;border-radius:8px;padding:0.8rem 0.95rem;margin-bottom:0.85rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.75rem;">
              <div>
                <div style="font-size:0.72rem;font-weight:800;color:${activeSchoolObj.color};text-transform:uppercase;margin-bottom:0.2rem;">${activeSchoolObj.icon} Target Encounters</div>
                <div style="font-size:0.82rem;color:#f8fafc;font-weight:600;margin-bottom:0.25rem;">${esc(activeSchoolObj.raidUse)}</div>
                <div style="font-size:0.78rem;color:#cbd5e1;line-height:1.45;">${esc(activeSchoolObj.targetNote)}</div>
              </div>
              <div>
                <div style="font-size:0.72rem;font-weight:800;color:#7dd3fc;text-transform:uppercase;margin-bottom:0.2rem;">🧪 Protection Potion &amp; Aura</div>
                <div style="display:flex;align-items:center;gap:0.45rem;margin-bottom:0.3rem;">
                  <img src="${iconUrl(activeSchoolObj.potion.icon)}" alt="" width="22" height="22" style="border-radius:4px;border:1px solid ${activeSchoolObj.color};">
                  <a href="https://www.wowhead.com/forever/item=${activeSchoolObj.potion.id}" target="_blank" rel="noopener noreferrer" style="color:#fde68a;font-weight:700;font-size:0.82rem;text-decoration:none;">${esc(activeSchoolObj.potion.name)} ↗</a>
                </div>
                <div style="font-size:0.76rem;color:#94a3b8;line-height:1.4;">${esc(activeSchoolObj.potion.note)}</div>
                <div style="font-size:0.75rem;color:#86efac;margin-top:0.25rem;"><strong>Buffs:</strong> ${esc(activeSchoolObj.auraBuff)}</div>
              </div>
              <div>
                <div style="font-size:0.72rem;font-weight:800;color:#c084fc;text-transform:uppercase;margin-bottom:0.2rem;">✨ Top Resistance Enchants</div>
                <ul style="margin:0;padding-left:1rem;font-size:0.76rem;color:#cbd5e1;line-height:1.45;">
                  ${activeSchoolObj.enchants.map(e => `<li>${esc(e)}</li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}

          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;margin-bottom:0.85rem;">
            <input type="search" id="codex-res-search" aria-label="Search resistance gear by item or source"
              placeholder="Search resistance item, slot, or source (e.g. Dark Iron, Maraudon, Cloak)..." value="${esc(state.search)}"
              style="flex:1;min-width:220px;padding:0.48rem 0.72rem;border-radius:7px;background:#020617;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.84rem;">
            <select id="codex-res-armor" aria-label="Filter resistance gear by armor type"
              style="padding:0.48rem 0.72rem;border-radius:7px;background:#020617;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.83rem;">
              <option value="all" ${state.armor === 'all' ? 'selected' : ''}>All Armor &amp; Accessories</option>
              <option value="accessory" ${state.armor === 'accessory' ? 'selected' : ''}>Accessories Only (Neck/Back/Ring/Trinket)</option>
              <option value="cloth" ${state.armor === 'cloth' ? 'selected' : ''}>Cloth + Accessories</option>
              <option value="leather" ${state.armor === 'leather' ? 'selected' : ''}>Leather + Accessories</option>
              <option value="mail" ${state.armor === 'mail' ? 'selected' : ''}>Mail + Accessories</option>
              <option value="plate" ${state.armor === 'plate' ? 'selected' : ''}>Plate + Accessories</option>
              <option value="shield" ${state.armor === 'shield' ? 'selected' : ''}>Shields</option>
            </select>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:0.5rem;">
            ${filteredItems.length ? filteredItems.map(it => {
              const sc = schoolMap.get(it.school) || { icon: '🛡️', color: '#94a3b8', name: it.school };
              const qCol = Q_COLORS[it.quality] || '#0070dd';
              return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.5rem 0.65rem;border-radius:7px;background:rgba(2,6,23,0.7);border:1px solid rgba(255,255,255,0.07);">
                  <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                    <img src="${iconUrl(it.icon)}" alt="" width="28" height="28" loading="lazy" style="border-radius:5px;border:1px solid ${qCol};flex-shrink:0;">
                    <div style="min-width:0;">
                      <a href="https://www.wowhead.com/forever/item=${it.id}" target="_blank" rel="noopener noreferrer" style="color:${qCol};font-weight:700;font-size:0.85rem;text-decoration:none;">${esc(it.name)} ↗</a>
                      <div style="font-size:0.73rem;color:#cbd5e1;margin-top:0.08rem;">${esc(it.bonus)}</div>
                      <div style="font-size:0.7rem;color:#94a3b8;">${esc(it.slot)} (${esc(it.armor)}) · ${esc(it.source)}</div>
                    </div>
                  </div>
                  <span style="flex-shrink:0;padding:0.22rem 0.5rem;border-radius:6px;background:${sc.color}22;border:1px solid ${sc.color}66;color:${sc.color};font-weight:800;font-size:0.8rem;white-space:nowrap;">
                    ${sc.icon} +${it.value}
                  </span>
                </div>
              `;
            }).join('') : '<div style="padding:1rem;color:#94a3b8;font-size:0.84rem;">No matching resistance items for this filter.</div>'}
          </div>
        </div>

        <!-- World Bosses Section -->
        <div style="background:#0f172a;border:1px solid rgba(168,85,247,0.28);border-radius:10px;padding:1rem;">
          <h4 style="margin:0 0 0.25rem;color:#e9d5ff;font-size:1.08rem;">🐉 Outdoor World Bosses — Mechanics &amp; Resistance Checks</h4>
          <p style="margin:0 0 0.85rem;font-size:0.8rem;color:#94a3b8;">Classic &amp; Forever outdoor world boss tactical cards (The Tainted Scar, Azshara, and Nightmare Grove portals).</p>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:0.85rem;">
            ${bosses.map(wb => {
              const sc = schoolMap.get(wb.school) || { icon: '🐉', color: '#a855f7' };
              return `
                <div style="background:rgba(2,6,23,0.75);border:1px solid ${sc.color}44;border-radius:9px;padding:0.9rem;display:flex;flex-direction:column;gap:0.55rem;">
                  <div style="display:flex;align-items:center;gap:0.6rem;">
                    <img src="${iconUrl(wb.icon)}" alt="" width="36" height="36" loading="lazy" style="border-radius:6px;border:1px solid ${sc.color};">
                    <div>
                      <div style="font-weight:800;color:#f8fafc;font-size:0.96rem;">${esc(wb.name)}</div>
                      <div style="font-size:0.74rem;color:${sc.color};font-weight:700;">${esc(wb.title)} · ${esc(wb.raidSize)}</div>
                    </div>
                  </div>
                  <div style="font-size:0.76rem;color:#cbd5e1;line-height:1.45;">
                    <div><strong style="color:#fde68a;">📍 Zone:</strong> ${esc(wb.zone)}</div>
                    <div><strong style="color:#86efac;">🛡️ Resistance:</strong> ${esc(wb.resRecommended)}</div>
                    <div style="color:#94a3b8;font-size:0.72rem;margin-top:0.15rem;">${esc(wb.status)}</div>
                  </div>
                  <ul style="margin:0;padding-left:1.05rem;font-size:0.77rem;color:#cbd5e1;line-height:1.45;display:flex;flex-direction:column;gap:0.25rem;">
                    ${(wb.keyMechanics || []).map(m => `<li>${esc(m)}</li>`).join('')}
                  </ul>
                  <div style="margin-top:auto;padding:0.45rem 0.6rem;border-radius:6px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.22);font-size:0.75rem;color:#bae6fd;">
                    <strong>💡 Tip:</strong> ${esc(wb.tips)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents(mount, rerender) {
    mount.querySelectorAll('.res-school-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.school = btn.dataset.school || 'all';
        rerender();
      });
    });
    const searchEl = document.getElementById('codex-res-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        rerender();
        const next = document.getElementById('codex-res-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    const armorEl = document.getElementById('codex-res-armor');
    if (armorEl) {
      armorEl.addEventListener('change', (e) => {
        state.armor = e.target.value;
        rerender();
      });
    }
  }

  window.WOW_CODEX_RESISTANCE = {
    renderHtml,
    bindEvents
  };
})();
