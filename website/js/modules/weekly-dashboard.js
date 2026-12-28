/**
 * World of Warcraft: Forever — Multi-Character Weekly Lockout, Reals Cap,
 * Crafting Cooldowns & Unified 100% Completionist Score Dashboard.
 * Mounts inside #tab-tracker alongside the existing Guild & Raid Roster.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'wowf.weekly.dashboard.v1';
  const COMP_KEY = 'wowf.completionist.v1';
  const REALS_CAP = 165;

  const esc = s => (typeof window.escapeHtml === 'function'
    ? window.escapeHtml(String(s ?? ''))
    : String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const WEEKLY_TASKS = [
    { id: 'bd_w1', label: 'Barrow Deeps Wing 1 (5/5 · No Attunement)', tag: '10m Raid' },
    { id: 'bd_inner', label: 'Barrow Deeps Inner Prison (Bosses 6–8)', tag: '10m Raid' },
    { id: 'bd_umb', label: 'Umbrinoth — Secret 9th Boss', tag: '10m Secret' },
    { id: 'hyjal', label: 'Hyjal Summit (13/13)', tag: '20m Raid' },
    { id: 'onyxia', label: "Onyxia's Lair (40m)", tag: '40m Raid' },
    { id: 'pix_weekly', label: 'Pix Xizzix Weekly Satchel (10–100g)', tag: 'Weekly' }
  ];

  const COOLDOWNS = [
    { id: 'arcanite', label: 'Arcanite Transmute', hours: 48, icon: '⚗️' },
    { id: 'salt', label: 'Salt Shaker (Refined Deeprock)', hours: 72, icon: '🧂' },
    { id: 'mooncloth', label: 'Mooncloth Tailoring CD', hours: 96, icon: '🧵' }
  ];

  // Next Tuesday 15:00 UTC weekly reset key (YYYY-MM-DD of current lockout week's Tuesday)
  function getCurrentWeekKey() {
    const now = new Date();
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), now.getUTCHours()));
    const day = d.getUTCDay(); // 0=Sun..2=Tue
    let diff = (day - 2 + 7) % 7;
    if (diff === 0 && d.getUTCHours() < 15) diff = 7;
    d.setUTCDate(d.getUTCDate() - diff);
    return d.toISOString().slice(0, 10);
  }

  function loadState() {
    const weekKey = getCurrentWeekKey();
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (parsed && Array.isArray(parsed.chars) && parsed.chars.length) {
        if (parsed.weekKey !== weekKey) {
          parsed.weekKey = weekKey;
          parsed.chars.forEach(c => { c.checks = {}; });
        }
        return parsed;
      }
    } catch { /* fallback to default */ }

    let starterName = 'Main Character';
    let starterClass = 'Paladin';
    let starterFaction = 'Horde';
    try {
      const savedChar = JSON.parse(localStorage.getItem('wow_forever_character') || 'null');
      if (savedChar?.name) starterName = savedChar.name;
      if (savedChar?.className) starterClass = savedChar.className;
      if (savedChar?.faction) starterFaction = savedChar.faction;
    } catch { /* ignore */ }

    return {
      weekKey,
      activeId: 'char-1',
      chars: [{
        id: 'char-1',
        name: starterName,
        cls: starterClass,
        faction: starterFaction,
        reals: 45,
        checks: {},
        cds: {}
      }]
    };
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch { /* ignore */ }
  }

  function loadCompSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(COMP_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveCompSet(set) {
    try { localStorage.setItem(COMP_KEY, JSON.stringify([...set])); } catch { /* ignore */ }
  }

  function getActiveEventsHtml() {
    const events = window.WOW_EVENTS_DATA?.events || [];
    const fn = window.WOW_EVENT_SCHEDULE?.eventStatus;
    if (!events.length || typeof fn !== 'function') return '';
    const now = new Date();
    const live = [];
    for (const ev of events) {
      const st = fn(ev, now);
      if (st && (st.state === 'active' || st.state === 'upcoming')) {
        live.push({ name: ev.name, state: st.state, text: st.statusText || st.dateText || '' });
      }
    }
    if (!live.length) return '';
    return `
      <div class="wd-events-strip">
        <span class="wd-events-label">📅 Live Realm Calendar:</span>
        ${live.slice(0, 4).map(e => `
          <span class="mc-badge ${e.state === 'active' ? 'mc-badge-green' : 'mc-badge-gold'}">
            ${e.state === 'active' ? '● LIVE' : '◷ SOON'} ${esc(e.name)} · ${esc(e.text)}
          </span>
        `).join('')}
      </div>
    `;
  }

  function formatRemaining(ms) {
    if (ms <= 0) return 'READY';
    const hrs = Math.floor(ms / 3600000);
    const mins = Math.floor((ms % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  }

  function toArr(v) {
    return Array.isArray(v) ? v : [];
  }

  function buildCompletionistCatalog() {
    const books = toArr(window.WOW_LIBRARY_BOOKS_DATA?.books).map(b => ({
      key: `book:${b.itemId || b.name}`,
      cat: 'Library Books',
      name: b.name,
      zone: b.zone || 'Azeroth',
      hint: b.coords ? `Coords ${b.coords}` : 'Library Book'
    }));
    const rares = toArr(window.WOW_ATLAS_DATA?.rares).map(r => ({
      key: `rare:${r.name}`,
      cat: 'World Rares',
      name: r.name,
      zone: r.zone || 'Azeroth',
      hint: r.coords ? `Lv ${r.level || '?'} · ${r.coords}` : 'Rare Spawn'
    }));
    const secrets = toArr(window.WOW_SPECIAL_QUESTS_DATA).map(q => ({
      key: `secret:${q.key || q.title}`,
      cat: 'Secret Chains',
      name: q.title || q.name || q.key,
      zone: q.zone || 'World',
      hint: q.reward || 'Forever Secret Chain'
    }));
    const mounts = toArr(window.WOW_COLLECTIONS_DATA?.mounts).map(m => ({
      key: `mount:${m.name}`,
      cat: 'Mounts',
      name: m.name,
      zone: m.faction || 'Both',
      hint: m.source || 'Mount'
    }));
    const pets = toArr(window.WOW_COLLECTIONS_DATA?.vanityPets).map(p => ({
      key: `pet:${p.name}`,
      cat: 'Vanity Pets',
      name: p.name,
      zone: p.zone || 'World',
      hint: p.source || 'Companion Pet'
    }));
    const camp = toArr(window.WOW_CAMPING_MATRIX).map(c => ({
      key: `camp:${c.itemId || c.name}`,
      cat: 'Camp Objects',
      name: c.name,
      zone: c.profession || 'Professions',
      hint: `Skill ${c.skillReq || 20} Camp Feature`
    }));
    const legacy = toArr(window.WOW_ATLAS_DATA?.legacyChallenges?.categories).map(l => ({
      key: `legacy:${l.name}`,
      cat: 'Legacy Milestones',
      name: `${l.name} (${l.count || 0} challenges)`,
      zone: 'Account Legacy',
      hint: l.desc || 'Legacy Challenge Category'
    }));

    return {
      categories: [
        { name: 'Library Books', items: books, icon: '📚' },
        { name: 'World Rares', items: rares, icon: '💀' },
        { name: 'Secret Chains', items: secrets, icon: '🗝️' },
        { name: 'Camp Objects', items: camp, icon: '🏕️' },
        { name: 'Legacy Milestones', items: legacy, icon: '🏅' },
        { name: 'Mounts', items: mounts, icon: '🐎' },
        { name: 'Vanity Pets', items: pets, icon: '🐾' }
      ],
      all: [...books, ...rares, ...secrets, ...camp, ...legacy, ...mounts, ...pets]
    };
  }

  window.initWeeklyDashboard = function () {
    const mount = document.getElementById('weekly-dashboard-mount');
    if (!mount) return;

    let state = loadState();
    let compSet = loadCompSet();
    let activePane = 'weekly'; // 'weekly' | 'completionist'
    let compCategory = 'Library Books';
    let compZone = 'All';

    const render = () => {
      const activeChar = state.chars.find(c => c.id === state.activeId) || state.chars[0];
      const reals = Number(activeChar?.reals || 0);
      const realsPct = Math.min(100, Math.round((reals / REALS_CAP) * 100));
      const realsWarn = reals >= 140;

      const catalog = buildCompletionistCatalog();
      const totalItems = catalog.all.length;
      const doneCount = catalog.all.filter(it => compSet.has(it.key)).length;
      const totalPct = totalItems ? Math.round((doneCount / totalItems) * 100) : 0;

      const paneTabs = `
        <div class="wd-subnav" role="tablist" aria-label="Account Command Views">
          <button type="button" class="mc-toggle-btn ${activePane === 'weekly' ? 'active' : ''}" data-wd-pane="weekly">
            🗓️ Weekly Lockouts, Reals &amp; Cooldowns
          </button>
          <button type="button" class="mc-toggle-btn ${activePane === 'completionist' ? 'active' : ''}" data-wd-pane="completionist">
            🏆 100% Forever Completionist Score (${totalPct}%)
          </button>
        </div>
      `;

      let bodyHtml;
      if (activePane === 'weekly') {
        const doneWeekly = WEEKLY_TASKS.filter(t => activeChar.checks?.[t.id]).length;
        const nowMs = Date.now();
        bodyHtml = `
          ${getActiveEventsHtml()}
          <div class="wd-char-bar">
            <div class="wd-char-pills">
              ${state.chars.map(c => `
                <button type="button" class="mc-filter-pill ${c.id === activeChar.id ? 'active' : ''}" data-wd-char="${esc(c.id)}">
                  ${esc(c.name)} <span style="opacity:0.75;">(${esc(c.cls)})</span>
                </button>
              `).join('')}
            </div>
            <div class="wd-char-actions">
              <button type="button" class="mc-copy-btn" data-wd-add-char>+ Add Alt</button>
              ${state.chars.length > 1 ? '<button type="button" class="mc-copy-btn" data-wd-del-char title="Remove active character">Remove</button>' : ''}
              <button type="button" class="mc-copy-btn" data-wd-export>Export JSON</button>
            </div>
          </div>

          <div class="mc-kpi-grid" style="margin-top:0.75rem;">
            <div class="mc-kpi">
              <span class="mc-kpi-label">Lockout Week (${esc(state.weekKey)})</span>
              <strong class="mc-kpi-val">${doneWeekly} / ${WEEKLY_TASKS.length}</strong>
              <span class="mc-sub">Auto-resets every Tuesday 15:00 UTC</span>
            </div>
            <div class="mc-kpi ${realsWarn ? 'wd-kpi-warn' : ''}">
              <span class="mc-kpi-label">Tarnished Undermine Reals</span>
              <div style="display:flex;align-items:center;gap:0.5rem;">
                <input type="number" min="0" max="165" value="${reals}" class="mc-input" data-wd-reals style="width:80px;font-weight:700;" aria-label="Current Tarnished Undermine Reals" />
                <strong class="mc-kpi-val" style="font-size:1rem;">/ ${REALS_CAP} (${realsPct}%)</strong>
              </div>
              <span class="mc-sub">${realsWarn ? '⚠️ Near 165 cap! Spend 5 Reals on Supply Crates or 100–125 on Pix Xizzix BiS!' : 'Safe headroom — Pix Xizzix (Booty Bay 28.5, 75.8)'}</span>
            </div>
            <div class="mc-kpi">
              <span class="mc-kpi-label">Ready Cooldowns</span>
              <strong class="mc-kpi-val">${COOLDOWNS.filter(cd => !activeChar.cds?.[cd.id] || activeChar.cds[cd.id] <= nowMs).length} / ${COOLDOWNS.length}</strong>
              <span class="mc-sub">Click "Trigger CD" when you craft</span>
            </div>
          </div>

          <div class="wd-two-col">
            <div class="wd-card">
              <h4>⚔️ Tier 1 Lockouts &amp; Weekly Tasks (${esc(activeChar.name)})</h4>
              <div class="wd-checklist">
                ${WEEKLY_TASKS.map(t => {
                  const checked = !!activeChar.checks?.[t.id];
                  return `
                    <label class="wd-check-row ${checked ? 'is-done' : ''}">
                      <input type="checkbox" data-wd-task="${t.id}" ${checked ? 'checked' : ''} />
                      <span><strong>${esc(t.label)}</strong></span>
                      <span class="mc-badge ${checked ? 'mc-badge-green' : 'mc-badge-blue'}">${esc(t.tag)}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
            <div class="wd-card">
              <h4>⏱️ High-Value Profession Cooldowns</h4>
              <div class="wd-checklist">
                ${COOLDOWNS.map(cd => {
                  const readyAt = activeChar.cds?.[cd.id] || 0;
                  const rem = readyAt - nowMs;
                  const isReady = rem <= 0;
                  return `
                    <div class="wd-cd-row">
                      <div>
                        <strong>${cd.icon} ${esc(cd.label)}</strong>
                        <div class="mc-sub">${cd.hours}h cooldown · ${isReady ? '<span style="color:#86efac;font-weight:700;">READY NOW</span>' : `Ready in ${formatRemaining(rem)}`}</div>
                      </div>
                      <div style="display:flex;gap:0.35rem;">
                        <button type="button" class="mc-copy-btn" data-wd-trigger-cd="${cd.id}" data-wd-hours="${cd.hours}">${isReady ? 'Start CD' : 'Restart'}</button>
                        ${!isReady ? `<button type="button" class="mc-copy-btn" data-wd-reset-cd="${cd.id}">Clear</button>` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      } else {
        const catObj = catalog.categories.find(c => c.name === compCategory) || catalog.categories[0];
        const zones = ['All', ...new Set(catObj.items.map(i => i.zone).filter(Boolean))].sort();
        if (!zones.includes(compZone)) compZone = 'All';
        const filtered = catObj.items.filter(it => compZone === 'All' || it.zone === compZone);
        const easiestNext = filtered.filter(it => !compSet.has(it.key)).slice(0, 12);

        bodyHtml = `
          <div class="mc-kpi-grid" style="margin-top:0.5rem;">
            <div class="mc-kpi">
              <span class="mc-kpi-label">Overall Forever Score</span>
              <strong class="mc-kpi-val">${totalPct}%</strong>
              <span class="mc-sub">${doneCount} / ${totalItems} verified unlocks checked</span>
            </div>
            ${catalog.categories.slice(0, 4).map(c => {
              const d = c.items.filter(x => compSet.has(x.key)).length;
              const p = c.items.length ? Math.round((d / c.items.length) * 100) : 0;
              return `<div class="mc-kpi"><span class="mc-kpi-label">${c.icon} ${esc(c.name)}</span><strong class="mc-kpi-val">${d}/${c.items.length}</strong><span class="mc-sub">${p}% complete</span></div>`;
            }).join('')}
          </div>

          <div class="mc-controls">
            <label class="mc-field">
              <span>Collection Category</span>
              <select class="mc-select" data-comp-cat aria-label="Completionist category">
                ${catalog.categories.map(c => {
                  const d = c.items.filter(x => compSet.has(x.key)).length;
                  return `<option value="${esc(c.name)}" ${c.name === compCategory ? 'selected' : ''}>${c.icon} ${esc(c.name)} (${d}/${c.items.length})</option>`;
                }).join('')}
              </select>
            </label>
            <label class="mc-field">
              <span>Zone / Group Filter</span>
              <select class="mc-select" data-comp-zone aria-label="Completionist zone filter">
                ${zones.map(z => `<option value="${esc(z)}" ${z === compZone ? 'selected' : ''}>${esc(z)}</option>`).join('')}
              </select>
            </label>
          </div>

          <div class="wd-card">
            <h4>🎯 Next ${easiestNext.length} Unchecked Unlocks (${esc(compCategory)}${compZone !== 'All' ? ` · ${esc(compZone)}` : ''})</h4>
            <div class="wd-comp-grid">
              ${easiestNext.length ? easiestNext.map(it => `
                <label class="wd-check-row">
                  <input type="checkbox" data-comp-key="${esc(it.key)}" />
                  <div>
                    <strong>${esc(it.name)}</strong>
                    <div class="mc-sub">${esc(it.zone)} · ${esc(it.hint)}</div>
                  </div>
                </label>
              `).join('') : '<p class="mc-sub">🎉 Every unlock in this filter is complete!</p>'}
            </div>
          </div>
        `;
      }

      mount.innerHTML = `
        <section class="mc-widget" aria-label="Weekly Lockouts and Account Completionist Dashboard">
          <div class="mc-widget-head">
            <div>
              <span class="mc-widget-kicker">ZERO-LOGIN LOCAL TRACKER · AUTO-RESETS WEEKLY</span>
              <h3 class="mc-widget-title">Level 60 Command Center: Weekly Lockouts, Reals &amp; 100% Completionist</h3>
            </div>
            ${paneTabs}
          </div>
          ${bodyHtml}
        </section>
      `;

      // Bind events
      mount.querySelectorAll('[data-wd-pane]').forEach(btn => {
        btn.addEventListener('click', () => {
          activePane = btn.getAttribute('data-wd-pane') || 'weekly';
          render();
        });
      });
      mount.querySelectorAll('[data-wd-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeId = btn.getAttribute('data-wd-char');
          saveState(state);
          render();
        });
      });
      const addBtn = mount.querySelector('[data-wd-add-char]');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const name = window.prompt('Character name (e.g. Arthas, Thrall):', `Alt ${state.chars.length + 1}`);
          if (!name || !name.trim()) return;
          const cls = window.prompt('Class (Warrior, Paladin, Hunter, Rogue, Priest, Shaman, Mage, Warlock, Druid):', 'Mage') || 'Warrior';
          const id = 'char-' + Date.now();
          state.chars.push({ id, name: name.trim(), cls: cls.trim(), faction: 'Horde', reals: 0, checks: {}, cds: {} });
          state.activeId = id;
          saveState(state);
          render();
        });
      }
      const delBtn = mount.querySelector('[data-wd-del-char]');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          if (state.chars.length <= 1) return;
          state.chars = state.chars.filter(c => c.id !== activeChar.id);
          state.activeId = state.chars[0].id;
          saveState(state);
          render();
        });
      }
      const expBtn = mount.querySelector('[data-wd-export]');
      if (expBtn) {
        expBtn.addEventListener('click', () => {
          const payload = JSON.stringify({ weekly: state, completionist: [...compSet] }, null, 2);
          if (navigator.clipboard?.writeText) navigator.clipboard.writeText(payload).catch(() => {});
          expBtn.textContent = '✓ Copied JSON!';
          setTimeout(() => { expBtn.textContent = 'Export JSON'; }, 1400);
        });
      }
      const realsInp = mount.querySelector('[data-wd-reals]');
      if (realsInp) {
        realsInp.addEventListener('change', () => {
          activeChar.reals = Math.max(0, Math.min(REALS_CAP, Number(realsInp.value) || 0));
          saveState(state);
          render();
        });
      }
      mount.querySelectorAll('[data-wd-task]').forEach(cb => {
        cb.addEventListener('change', () => {
          activeChar.checks = activeChar.checks || {};
          activeChar.checks[cb.getAttribute('data-wd-task')] = cb.checked;
          saveState(state);
          render();
        });
      });
      mount.querySelectorAll('[data-wd-trigger-cd]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-wd-trigger-cd');
          const hrs = Number(btn.getAttribute('data-wd-hours') || 48);
          activeChar.cds = activeChar.cds || {};
          activeChar.cds[id] = Date.now() + hrs * 3600000;
          saveState(state);
          render();
        });
      });
      mount.querySelectorAll('[data-wd-reset-cd]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-wd-reset-cd');
          if (activeChar.cds) delete activeChar.cds[id];
          saveState(state);
          render();
        });
      });
      const catSel = mount.querySelector('[data-comp-cat]');
      if (catSel) catSel.addEventListener('change', () => { compCategory = catSel.value; compZone = 'All'; render(); });
      const zoneSel = mount.querySelector('[data-comp-zone]');
      if (zoneSel) zoneSel.addEventListener('change', () => { compZone = zoneSel.value; render(); });
      mount.querySelectorAll('[data-comp-key]').forEach(cb => {
        cb.addEventListener('change', () => {
          const key = cb.getAttribute('data-comp-key');
          if (cb.checked) compSet.add(key); else compSet.delete(key);
          saveCompSet(compSet);
          render();
        });
      });
    };

    render();
  };
})();
