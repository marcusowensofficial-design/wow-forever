/**
 * World of Warcraft: Forever - Tier 1 Raid Comp & 5-Man Party Synergy Planner
 * Supports 10m (2 groups), 20m (4 groups), and 40m (8 groups) rosters across all 28 specs
 * with per-party aura checks (Windfury, Battle Shout, Trueshot, LotP, Moonkin, Shadow VE)
 * and shareable #raidcomp URL serialization.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'wow_forever_raid_comp_v2';

  const SPEC_CATALOG = [
    { id: 'warrior-prot', cls: 'Warrior', spec: 'Protection', role: 'Tank', color: '#C79C6E', provides: ['sunder', 'bshout', 'fear_tank'], party: ['bshout'] },
    { id: 'warrior-fury', cls: 'Warrior', spec: 'Fury', role: 'Melee DPS', color: '#C79C6E', provides: ['sunder', 'bshout'], party: ['bshout'] },
    { id: 'warrior-arms', cls: 'Warrior', spec: 'Arms', role: 'Melee DPS', color: '#C79C6E', provides: ['sunder', 'bshout', 'nightfall'], party: ['bshout'] },
    { id: 'paladin-prot', cls: 'Paladin', spec: 'Protection', role: 'Tank', color: '#F58CBA', provides: ['blessings', 'dispel_magic', 'dispel_disease', 'dispel_poison'], party: ['aura'] },
    { id: 'paladin-holy', cls: 'Paladin', spec: 'Holy', role: 'Healer', color: '#F58CBA', provides: ['blessings', 'dispel_magic', 'dispel_disease', 'dispel_poison'], party: ['aura'] },
    { id: 'paladin-ret', cls: 'Paladin', spec: 'Retribution', role: 'Melee DPS', color: '#F58CBA', provides: ['blessings', 'nightfall', 'dispel_magic', 'dispel_disease', 'dispel_poison'], party: ['aura'] },
    { id: 'druid-bear', cls: 'Druid', spec: 'Feral (Bear)', role: 'Tank', color: '#FF7D0A', provides: ['motw', 'ff', 'lotp', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'], party: ['lotp'] },
    { id: 'druid-cat', cls: 'Druid', spec: 'Feral (Cat)', role: 'Melee DPS', color: '#FF7D0A', provides: ['motw', 'ff', 'lotp', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'], party: ['lotp'] },
    { id: 'druid-bal', cls: 'Druid', spec: 'Balance', role: 'Caster DPS', color: '#FF7D0A', provides: ['motw', 'ff', 'moonkin', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'], party: ['moonkin'] },
    { id: 'druid-resto', cls: 'Druid', spec: 'Restoration', role: 'Healer', color: '#FF7D0A', provides: ['motw', 'ff', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'], party: [] },
    { id: 'priest-holy', cls: 'Priest', spec: 'Holy', role: 'Healer', color: '#FFFFFF', provides: ['fort', 'fear_ward', 'dispel_magic', 'dispel_disease'], party: [] },
    { id: 'priest-disc', cls: 'Priest', spec: 'Discipline', role: 'Healer', color: '#FFFFFF', provides: ['fort', 'fear_ward', 'pi', 'dispel_magic', 'dispel_disease'], party: [] },
    { id: 'priest-shadow', cls: 'Priest', spec: 'Shadow', role: 'Caster DPS', color: '#FFFFFF', provides: ['fort', 'shadow_weaving', 'dispel_magic', 'dispel_disease'], party: ['ve'] },
    { id: 'shaman-resto', cls: 'Shaman', spec: 'Restoration', role: 'Healer', color: '#0070DE', provides: ['totems', 'tremor', 'dispel_poison', 'dispel_disease'], party: ['wf', 'manatide'] },
    { id: 'shaman-enh', cls: 'Shaman', spec: 'Enhancement', role: 'Melee DPS', color: '#0070DE', provides: ['totems', 'tremor', 'nightfall', 'dispel_poison', 'dispel_disease'], party: ['wf'] },
    { id: 'shaman-ele', cls: 'Shaman', spec: 'Elemental', role: 'Caster DPS', color: '#0070DE', provides: ['totems', 'tremor', 'dispel_poison', 'dispel_disease'], party: ['wf'] },
    { id: 'rogue-sub', cls: 'Rogue', spec: 'Subtlety (Death Mark)', role: 'Melee DPS', color: '#FFF569', provides: ['expose'], party: [] },
    { id: 'rogue-combat', cls: 'Rogue', spec: 'Combat', role: 'Melee DPS', color: '#FFF569', provides: ['expose'], party: [] },
    { id: 'rogue-assass', cls: 'Rogue', spec: 'Assassination', role: 'Melee DPS', color: '#FFF569', provides: ['expose'], party: [] },
    { id: 'hunter-mm', cls: 'Hunter', spec: 'Marksmanship', role: 'Ranged DPS', color: '#ABD473', provides: ['trueshot', 'tranq'], party: ['trueshot'] },
    { id: 'hunter-bm', cls: 'Hunter', spec: 'Beast Mastery', role: 'Ranged DPS', color: '#ABD473', provides: ['tranq'], party: [] },
    { id: 'hunter-surv', cls: 'Hunter', spec: 'Survival (Melee)', role: 'Melee DPS', color: '#ABD473', provides: ['tranq'], party: [] },
    { id: 'mage-arcane', cls: 'Mage', spec: 'Arcane', role: 'Caster DPS', color: '#69CCF0', provides: ['ai', 'dispel_curse'], party: [] },
    { id: 'mage-fire', cls: 'Mage', spec: 'Fire', role: 'Caster DPS', color: '#69CCF0', provides: ['ai', 'dispel_curse'], party: [] },
    { id: 'mage-frost', cls: 'Mage', spec: 'Frost', role: 'Caster DPS', color: '#69CCF0', provides: ['ai', 'dispel_curse'], party: [] },
    { id: 'warlock-aff', cls: 'Warlock', spec: 'Affliction', role: 'Caster DPS', color: '#9482C9', provides: ['curses', 'soulstone', 'healthstone'], party: [] },
    { id: 'warlock-demo', cls: 'Warlock', spec: 'Demonology', role: 'Caster DPS', color: '#9482C9', provides: ['curses', 'soulstone', 'healthstone'], party: [] },
    { id: 'warlock-destro', cls: 'Warlock', spec: 'Destruction', role: 'Caster DPS', color: '#9482C9', provides: ['curses', 'soulstone', 'healthstone'], party: [] }
  ];

  const SPEC_BY_ID = Object.fromEntries(SPEC_CATALOG.map(s => [s.id, s]));

  const PARTY_BUFF_LABELS = {
    wf: '🌪️ WF/Totems',
    bshout: '📢 Battle Shout',
    trueshot: '🎯 Trueshot',
    lotp: '🐾 LotP',
    moonkin: '🦉 Moonkin',
    ve: '🟣 Shadow VE',
    manatide: '💧 Mana Tide'
  };

  const SYNERGY_CHECKS = [
    { key: 'sunder', label: 'Sunder Armor', critical: true },
    { key: 'ff', label: 'Faerie Fire', critical: true },
    { key: 'bshout', label: 'Battle Shout', critical: true },
    { key: 'trueshot', label: 'Trueshot Aura', critical: false },
    { key: 'totems', label: 'Windfury / Mana Tide Totems', critical: true },
    { key: 'blessings', label: 'Paladin Blessings (Kings / Might / Wisdom)', critical: true },
    { key: 'curses', label: 'Warlock Curses (CoE / CoS / CoR)', critical: true },
    { key: 'shadow_weaving', label: 'Shadow Weaving (+15% Shadow)', critical: false },
    { key: 'nightfall', label: 'Nightfall Carrier (+15% Spell Vuln)', critical: false },
    { key: 'ai', label: 'Arcane Intellect', critical: true },
    { key: 'fort', label: 'Power Word: Fortitude', critical: true },
    { key: 'motw', label: 'Mark of the Wild', critical: true },
    { key: 'fear_ward', label: 'Fear Ward / Anti-Fear (Onyxia P3)', critical: true },
    { key: 'tremor', label: 'Tremor Totem (Onyxia P3)', critical: false },
    { key: 'tranq', label: 'Tranquilizing Shot (Hunter)', critical: false },
    { key: 'brez', label: 'Rebirth & Innervate', critical: true },
    { key: 'soulstone', label: 'Soulstone & Healthstones', critical: true },
    { key: 'dispel_magic', label: 'Magic Dispel', critical: true },
    { key: 'dispel_curse', label: 'Decurse', critical: true },
    { key: 'dispel_poison', label: 'Poison Cleanse', critical: true },
    { key: 'dispel_disease', label: 'Disease Cure', critical: true }
  ];

  const PRESETS = {
    10: ['warrior-prot', 'druid-bear', 'rogue-sub', 'warrior-fury', 'shaman-enh', 'priest-disc', 'paladin-holy', 'hunter-mm', 'mage-arcane', 'warlock-destro'],
    20: [
      'warrior-prot', 'paladin-prot', 'warrior-fury', 'rogue-sub', 'shaman-enh',
      'druid-bear', 'warrior-arms', 'rogue-sub', 'hunter-surv', 'shaman-resto',
      'mage-arcane', 'mage-fire', 'warlock-aff', 'warlock-destro', 'druid-bal',
      'priest-disc', 'priest-holy', 'paladin-holy', 'druid-resto', 'priest-shadow'
    ],
    40: [
      'warrior-prot', 'paladin-prot', 'warrior-fury', 'rogue-sub', 'shaman-enh',
      'warrior-prot', 'druid-bear', 'warrior-arms', 'rogue-sub', 'shaman-enh',
      'warrior-fury', 'rogue-combat', 'druid-cat', 'hunter-surv', 'shaman-resto',
      'hunter-mm', 'hunter-mm', 'hunter-bm', 'paladin-ret', 'shaman-resto',
      'mage-arcane', 'mage-fire', 'mage-fire', 'druid-bal', 'priest-shadow',
      'warlock-aff', 'warlock-demo', 'warlock-destro', 'warlock-destro', 'priest-shadow',
      'priest-disc', 'priest-holy', 'paladin-holy', 'paladin-holy', 'druid-resto',
      'priest-holy', 'druid-resto', 'shaman-ele', 'mage-frost', 'rogue-assass'
    ]
  };

  let state = { size: 20, roster: [...PRESETS[20]] };

  function loadFromUrlOrStorage() {
    const hash = window.location.hash || '';
    const m = hash.match(/raidcomp=([A-Za-z0-9_-]+)/);
    if (m) {
      try {
        const parsed = JSON.parse(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')));
        if ([10, 20, 40].includes(parsed.size) && Array.isArray(parsed.roster)) {
          state = { size: parsed.size, roster: parsed.roster.filter(id => !!SPEC_BY_ID[id]).slice(0, parsed.size) };
          return;
        }
      } catch { /* ignore invalid share hash */ }
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && [10, 20, 40].includes(saved.size) && Array.isArray(saved.roster)) {
        state = saved;
      }
    } catch { /* ignore storage errors */ }
  }
  loadFromUrlOrStorage();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function buildShareUrl() {
    const encoded = btoa(JSON.stringify(state)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${window.location.origin}${window.location.pathname}#codex?raidcomp=${encoded}`;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function render() {
    const mount = document.getElementById('raid-comp-planner-mount');
    if (!mount) return;

    const members = state.roster.map(id => SPEC_BY_ID[id]).filter(Boolean);
    const counts = { Tank: 0, Healer: 0, 'Melee DPS': 0, 'Ranged DPS': 0, 'Caster DPS': 0 };
    const provided = new Set();
    let paladins = 0, warlocks = 0;
    for (const m of members) {
      counts[m.role] = (counts[m.role] || 0) + 1;
      for (const p of m.provides) provided.add(p);
      if (m.cls === 'Paladin') paladins++;
      if (m.cls === 'Warlock') warlocks++;
    }

    const targets = state.size === 10
      ? { Tank: '2', Healer: '2–3', DPS: '5–6', raid: 'Barrow Deeps (10m)' }
      : state.size === 20
        ? { Tank: '2–3', Healer: '4–5', DPS: '12–14', raid: 'Hyjal Summit (20m)' }
        : { Tank: '3–4', Healer: '8–10', DPS: '26–29', raid: "Onyxia's Lair (40m)" };

    const coveredCrit = SYNERGY_CHECKS.filter(c => c.critical && provided.has(c.key)).length;
    const totalCrit = SYNERGY_CHECKS.filter(c => c.critical).length;
    const totalDps = counts['Melee DPS'] + counts['Ranged DPS'] + counts['Caster DPS'];
    const numGroups = state.size / 5;

    const groupsHtml = Array.from({ length: numGroups }, (_, gIdx) => {
      const start = gIdx * 5;
      const slots = state.roster.slice(start, start + 5);
      const groupBuffs = new Set();
      slots.forEach(id => {
        const sp = SPEC_BY_ID[id];
        if (sp) (sp.party || []).forEach(b => groupBuffs.add(b));
      });
      const buffPills = Object.keys(PARTY_BUFF_LABELS)
        .filter(k => groupBuffs.has(k))
        .map(k => `<span style="font-size:0.66rem;padding:0.1rem 0.35rem;border-radius:4px;background:rgba(56,189,248,0.12);color:#7dd3fc;border:1px solid rgba(56,189,248,0.28);">${PARTY_BUFF_LABELS[k]}</span>`)
        .join('');

      return `
        <div style="background:rgba(9,13,22,0.82);border:1px solid rgba(255,255,255,0.09);border-radius:8px;padding:0.6rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
            <strong style="font-size:0.76rem;color:#fde68a;">Group ${gIdx + 1}</strong>
            <span style="font-size:0.68rem;color:#64748b;">${slots.length}/5</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.25rem;min-height:112px;">
            ${slots.map((id, localIdx) => {
              const m = SPEC_BY_ID[id];
              const absIdx = start + localIdx;
              if (!m) return '';
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:0.2rem 0.4rem;border-radius:5px;background:rgba(255,255,255,0.03);border-left:3px solid ${m.color};font-size:0.74rem;">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong style="color:${m.color};">${esc(m.cls)}</strong> <span style="color:#cbd5e1;">${esc(m.spec)}</span></span>
                  <button type="button" class="raid-comp-rm-btn" data-idx="${absIdx}" aria-label="Remove ${esc(m.cls)} ${esc(m.spec)}" style="background:none;border:none;color:#94a3b8;cursor:pointer;padding:0 0.2rem;">×</button>
                </div>
              `;
            }).join('') || '<div style="font-size:0.72rem;color:#475569;padding:0.4rem 0;">Empty group</div>'}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.22rem;margin-top:0.45rem;padding-top:0.35rem;border-top:1px solid rgba(255,255,255,0.06);">
            ${buffPills || '<span style="font-size:0.66rem;color:#475569;">No party auras</span>'}
          </div>
        </div>
      `;
    }).join('');

    mount.innerHTML = `
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.75));border:1px solid rgba(245,158,11,0.32);border-radius:12px;padding:1.25rem;margin-top:1.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
          <div>
            <h3 style="margin:0;color:#fde68a;font-size:1.3rem;">⚔️ Tier 1 Raid Comp &amp; 5-Man Party Synergy Planner (All 28 Specs)</h3>
            <p style="margin:0.25rem 0 0;font-size:0.84rem;color:#94a3b8;">
              5-man party buff tracking (Windfury, Battle Shout, Trueshot, LotP, Moonkin, Shadow VE) · <strong>${paladins}</strong> Paladin Blessing slot${paladins === 1 ? '' : 's'} (Kings/Might/Wisdom — Salvation removed) · <strong>${warlocks}</strong> Warlock Curse slot${warlocks === 1 ? '' : 's'}.
            </p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            ${[10, 20, 40].map(sz => `
              <button type="button" class="raid-comp-size-btn" data-size="${sz}"
                style="padding:0.42rem 0.85rem;border-radius:7px;cursor:pointer;font-size:0.82rem;font-weight:700;border:1px solid ${state.size === sz ? '#f59e0b' : 'rgba(255,255,255,0.14)'};background:${state.size === sz ? 'rgba(245,158,11,0.22)' : 'rgba(15,23,42,0.85)'};color:${state.size === sz ? '#fde68a' : '#cbd5e1'};">
                ${sz === 10 ? '10m Barrow Deeps' : sz === 20 ? '20m Hyjal Summit' : '40m Onyxia'}
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:0.6rem;margin-bottom:1rem;">
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Roster Fill</div>
            <div style="font-size:1.15rem;font-weight:800;color:${members.length === state.size ? '#34d399' : '#fbbf24'};">${members.length} / ${state.size}</div>
            <div style="font-size:0.71rem;color:#64748b;">${esc(targets.raid)}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Tanks</div>
            <div style="font-size:1.15rem;font-weight:800;color:#7dd3fc;">${counts.Tank}</div>
            <div style="font-size:0.71rem;color:#64748b;">Target: ${targets.Tank}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(52,211,153,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Healers</div>
            <div style="font-size:1.15rem;font-weight:800;color:#6ee7b7;">${counts.Healer}</div>
            <div style="font-size:0.71rem;color:#64748b;">Target: ${targets.Healer}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(248,113,113,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Total DPS</div>
            <div style="font-size:1.15rem;font-weight:800;color:#fca5a5;">${totalDps}</div>
            <div style="font-size:0.71rem;color:#64748b;">${counts['Melee DPS']}M · ${counts['Ranged DPS']}R · ${counts['Caster DPS']}C</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(245,158,11,0.3);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Core Buffs</div>
            <div style="font-size:1.15rem;font-weight:800;color:${coveredCrit === totalCrit ? '#34d399' : '#fbbf24'};">${coveredCrit} / ${totalCrit}</div>
            <div style="font-size:0.71rem;color:#64748b;">Critical Synergies</div>
          </div>
        </div>

        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;margin-bottom:1rem;">
          <select id="raid-comp-add-select" aria-label="Select class and spec to add to raid comp"
            style="flex:1;min-width:220px;padding:0.45rem 0.65rem;border-radius:7px;background:#0f172a;border:1px solid rgba(255,255,255,0.15);color:#f8fafc;font-size:0.84rem;">
            ${SPEC_CATALOG.map(s => `<option value="${s.id}">${esc(s.cls)} — ${esc(s.spec)} (${esc(s.role)})</option>`).join('')}
          </select>
          <button type="button" id="raid-comp-add-btn" class="btn-primary" style="padding:0.45rem 0.85rem;font-size:0.82rem;cursor:pointer;">➕ Add Raider</button>
          <button type="button" id="raid-comp-preset-btn" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.82rem;cursor:pointer;">✨ Load Meta ${state.size}m</button>
          <button type="button" id="raid-comp-clear-btn" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.82rem;color:#fca5a5;cursor:pointer;">🗑️ Clear</button>
          <button type="button" id="raid-comp-share-btn" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.82rem;color:#7dd3fc;cursor:pointer;">🔗 Copy Share URL</button>
          <button type="button" id="raid-comp-copy-btn" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.82rem;color:#6ee7b7;cursor:pointer;">📋 Copy Discord</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:0.75rem;margin-bottom:1rem;">
          ${groupsHtml}
        </div>

        <div style="background:rgba(15,23,42,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:9px;padding:0.85rem;">
          <div style="font-size:0.78rem;font-weight:700;color:#cbd5e1;margin-bottom:0.55rem;text-transform:uppercase;">Raid-Wide Buff, Debuff &amp; Dispel Coverage</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:0.32rem;">
            ${SYNERGY_CHECKS.map(chk => {
              const ok = provided.has(chk.key);
              return `
                <div style="display:flex;align-items:center;gap:0.35rem;font-size:0.74rem;padding:0.22rem 0.45rem;border-radius:5px;background:${ok ? 'rgba(16,185,129,0.12)' : (chk.critical ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.03)')};color:${ok ? '#6ee7b7' : (chk.critical ? '#fca5a5' : '#94a3b8')};">
                  <span>${ok ? '✅' : (chk.critical ? '⚠️' : '○')}</span>
                  <span>${esc(chk.label)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll('.raid-comp-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextSize = Number(btn.dataset.size);
        state.size = nextSize;
        state.roster = [...PRESETS[nextSize]];
        save();
        render();
      });
    });

    const addBtn = document.getElementById('raid-comp-add-btn');
    const addSel = document.getElementById('raid-comp-add-select');
    if (addBtn && addSel) {
      addBtn.addEventListener('click', () => {
        if (state.roster.length >= state.size) return;
        state.roster.push(addSel.value);
        save();
        render();
      });
    }

    document.getElementById('raid-comp-preset-btn')?.addEventListener('click', () => { state.roster = [...PRESETS[state.size]]; save(); render(); });
    document.getElementById('raid-comp-clear-btn')?.addEventListener('click', () => { state.roster = []; save(); render(); });

    mount.querySelectorAll('.raid-comp-rm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.roster.splice(Number(btn.dataset.idx), 1);
        save();
        render();
      });
    });

    document.getElementById('raid-comp-share-btn')?.addEventListener('click', (e) => {
      const url = buildShareUrl();
      if (window.copyMacroToClipboard) window.copyMacroToClipboard(url, e.currentTarget);
      else if (navigator.clipboard) navigator.clipboard.writeText(url);
    });

    document.getElementById('raid-comp-copy-btn')?.addEventListener('click', (e) => {
      const missing = SYNERGY_CHECKS.filter(c => c.critical && !provided.has(c.key)).map(c => c.label);
      const groupLines = Array.from({ length: numGroups }, (_, gIdx) => {
        const list = state.roster.slice(gIdx * 5, gIdx * 5 + 5).map(id => SPEC_BY_ID[id]).filter(Boolean).map(m => `${m.cls} (${m.spec})`);
        return list.length ? `**Group ${gIdx + 1}:** ${list.join(' · ')}` : null;
      }).filter(Boolean);
      const txt = [
        `⚔️ **WoW Forever ${targets.raid} Comp (${members.length}/${state.size})**`,
        `Tanks: ${counts.Tank} | Healers: ${counts.Healer} | DPS: ${totalDps} | Core Buffs: ${coveredCrit}/${totalCrit}`,
        ...groupLines,
        missing.length ? `⚠️ Missing Core Buffs: ${missing.join(', ')}` : '✅ All Core Buffs & Dispels Covered!',
        `🔗 ${buildShareUrl()}`
      ].join('\n');
      if (window.copyMacroToClipboard) window.copyMacroToClipboard(txt, e.currentTarget);
      else if (navigator.clipboard) navigator.clipboard.writeText(txt);
    });
  }

  window.initRaidCompPlanner = render;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
