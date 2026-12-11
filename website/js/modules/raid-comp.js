/**
 * World of Warcraft: Forever - Tier 1 Raid Comp & Buff/Debuff Synergy Planner
 * Supports 10m (Barrow Deeps), 20m (Hyjal Summit), and 40m (Onyxia's Lair) rosters
 * tailored for Forever's no-world-buff raid meta (including dual-faction Paladins & Shamans).
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'wow_forever_raid_comp_v1';

  const SPEC_CATALOG = [
    { id: 'warrior-prot', cls: 'Warrior', spec: 'Protection', role: 'Tank', color: '#C79C6E', provides: ['sunder', 'bshout', 'fear_tank'] },
    { id: 'warrior-fury', cls: 'Warrior', spec: 'Fury', role: 'Melee DPS', color: '#C79C6E', provides: ['sunder', 'bshout'] },
    { id: 'warrior-arms', cls: 'Warrior', spec: 'Arms (Nightfall)', role: 'Melee DPS', color: '#C79C6E', provides: ['sunder', 'bshout', 'nightfall'] },
    { id: 'paladin-prot', cls: 'Paladin', spec: 'Protection', role: 'Tank', color: '#F58CBA', provides: ['blessings', 'dispel_magic', 'dispel_disease', 'dispel_poison'] },
    { id: 'paladin-holy', cls: 'Paladin', spec: 'Holy', role: 'Healer', color: '#F58CBA', provides: ['blessings', 'dispel_magic', 'dispel_disease', 'dispel_poison'] },
    { id: 'paladin-ret', cls: 'Paladin', spec: 'Retribution', role: 'Melee DPS', color: '#F58CBA', provides: ['blessings', 'nightfall', 'dispel_magic', 'dispel_disease', 'dispel_poison'] },
    { id: 'druid-bear', cls: 'Druid', spec: 'Feral (Bear)', role: 'Tank', color: '#FF7D0A', provides: ['motw', 'ff', 'lotp', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'] },
    { id: 'druid-cat', cls: 'Druid', spec: 'Feral (Cat)', role: 'Melee DPS', color: '#FF7D0A', provides: ['motw', 'ff', 'lotp', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'] },
    { id: 'druid-bal', cls: 'Druid', spec: 'Balance', role: 'Caster DPS', color: '#FF7D0A', provides: ['motw', 'ff', 'moonkin', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'] },
    { id: 'druid-resto', cls: 'Druid', spec: 'Restoration', role: 'Healer', color: '#FF7D0A', provides: ['motw', 'ff', 'brez', 'innervate', 'dispel_curse', 'dispel_poison'] },
    { id: 'priest-holy', cls: 'Priest', spec: 'Holy', role: 'Healer', color: '#FFFFFF', provides: ['fort', 'fear_ward', 'dispel_magic', 'dispel_disease'] },
    { id: 'priest-disc', cls: 'Priest', spec: 'Discipline', role: 'Healer', color: '#FFFFFF', provides: ['fort', 'fear_ward', 'pi', 'dispel_magic', 'dispel_disease'] },
    { id: 'priest-shadow', cls: 'Priest', spec: 'Shadow', role: 'Caster DPS', color: '#FFFFFF', provides: ['fort', 'shadow_weaving', 'dispel_magic', 'dispel_disease'] },
    { id: 'shaman-resto', cls: 'Shaman', spec: 'Restoration', role: 'Healer', color: '#0070DE', provides: ['totems', 'tremor', 'dispel_poison', 'dispel_disease'] },
    { id: 'shaman-enh', cls: 'Shaman', spec: 'Enhancement', role: 'Melee DPS', color: '#0070DE', provides: ['totems', 'tremor', 'nightfall', 'dispel_poison', 'dispel_disease'] },
    { id: 'shaman-ele', cls: 'Shaman', spec: 'Elemental', role: 'Caster DPS', color: '#0070DE', provides: ['totems', 'tremor', 'dispel_poison', 'dispel_disease'] },
    { id: 'rogue-combat', cls: 'Rogue', spec: 'Combat', role: 'Melee DPS', color: '#FFF569', provides: ['expose'] },
    { id: 'rogue-assass', cls: 'Rogue', spec: 'Assassination', role: 'Melee DPS', color: '#FFF569', provides: ['expose'] },
    { id: 'hunter-mm', cls: 'Hunter', spec: 'Marksmanship', role: 'Ranged DPS', color: '#ABD473', provides: ['trueshot', 'tranq'] },
    { id: 'hunter-bm', cls: 'Hunter', spec: 'Beast Mastery', role: 'Ranged DPS', color: '#ABD473', provides: ['tranq'] },
    { id: 'mage-frost', cls: 'Mage', spec: 'Frost', role: 'Caster DPS', color: '#69CCF0', provides: ['ai', 'dispel_curse'] },
    { id: 'mage-fire', cls: 'Mage', spec: 'Fire', role: 'Caster DPS', color: '#69CCF0', provides: ['ai', 'dispel_curse'] },
    { id: 'warlock-aff', cls: 'Warlock', spec: 'Affliction', role: 'Caster DPS', color: '#9482C9', provides: ['curses', 'soulstone', 'healthstone'] },
    { id: 'warlock-destro', cls: 'Warlock', spec: 'Destruction', role: 'Caster DPS', color: '#9482C9', provides: ['curses', 'soulstone', 'healthstone'] }
  ];

  const SPEC_BY_ID = Object.fromEntries(SPEC_CATALOG.map(s => [s.id, s]));

  const SYNERGY_CHECKS = [
    { key: 'sunder', label: 'Sunder Armor', group: 'Physical', critical: true },
    { key: 'ff', label: 'Faerie Fire', group: 'Physical', critical: true },
    { key: 'bshout', label: 'Battle Shout', group: 'Physical', critical: true },
    { key: 'trueshot', label: 'Trueshot Aura', group: 'Physical', critical: false },
    { key: 'totems', label: 'Windfury / Mana Tide Totems', group: 'Physical', critical: true },
    { key: 'blessings', label: 'Paladin Blessings (Kings/Salv/Might)', group: 'Core', critical: true },
    { key: 'curses', label: 'Warlock Curses (CoE / CoS / CoR)', group: 'Caster', critical: true },
    { key: 'shadow_weaving', label: 'Shadow Weaving (+15% Shadow)', group: 'Caster', critical: false },
    { key: 'nightfall', label: 'Nightfall Carrier (+15% Spell Vuln)', group: 'Caster', critical: false },
    { key: 'ai', label: 'Arcane Intellect', group: 'Core', critical: true },
    { key: 'fort', label: 'Power Word: Fortitude', group: 'Core', critical: true },
    { key: 'motw', label: 'Mark of the Wild', group: 'Core', critical: true },
    { key: 'fear_ward', label: 'Fear Ward / Anti-Fear (Onyxia P3)', group: 'Survival', critical: true },
    { key: 'tremor', label: 'Tremor Totem (Onyxia P3)', group: 'Survival', critical: false },
    { key: 'tranq', label: 'Tranquilizing Shot (Hunter)', group: 'Survival', critical: false },
    { key: 'brez', label: 'Rebirth & Innervate', group: 'Survival', critical: true },
    { key: 'soulstone', label: 'Soulstone & Healthstones', group: 'Survival', critical: true },
    { key: 'dispel_magic', label: 'Magic Dispel', group: 'Dispels', critical: true },
    { key: 'dispel_curse', label: 'Decurse', group: 'Dispels', critical: true },
    { key: 'dispel_poison', label: 'Poison Cleanse', group: 'Dispels', critical: true },
    { key: 'dispel_disease', label: 'Disease Cure', group: 'Dispels', critical: true }
  ];

  const PRESETS = {
    10: ['warrior-prot', 'druid-bear', 'priest-holy', 'paladin-holy', 'shaman-resto', 'warrior-fury', 'rogue-combat', 'hunter-mm', 'mage-frost', 'warlock-aff'],
    20: [
      'warrior-prot', 'paladin-prot', 'druid-bear',
      'priest-holy', 'priest-disc', 'paladin-holy', 'shaman-resto', 'druid-resto',
      'warrior-fury', 'warrior-arms', 'rogue-combat', 'rogue-assass', 'shaman-enh', 'paladin-ret',
      'hunter-mm', 'mage-frost', 'mage-fire', 'warlock-aff', 'warlock-destro', 'priest-shadow'
    ],
    40: [
      'warrior-prot', 'warrior-prot', 'paladin-prot', 'druid-bear',
      'priest-holy', 'priest-holy', 'priest-disc', 'paladin-holy', 'paladin-holy', 'shaman-resto', 'shaman-resto', 'druid-resto', 'druid-resto',
      'warrior-fury', 'warrior-fury', 'warrior-fury', 'warrior-arms', 'rogue-combat', 'rogue-combat', 'rogue-assass', 'druid-cat', 'shaman-enh', 'paladin-ret',
      'hunter-mm', 'hunter-mm', 'hunter-bm',
      'mage-frost', 'mage-frost', 'mage-fire', 'mage-fire', 'warlock-aff', 'warlock-destro', 'warlock-destro', 'priest-shadow', 'priest-shadow', 'druid-bal', 'shaman-ele',
      'warrior-fury', 'rogue-combat', 'mage-frost'
    ]
  };

  let state = {
    size: 20,
    roster: [...PRESETS[20]]
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && [10, 20, 40].includes(saved.size) && Array.isArray(saved.roster)) {
      state = saved;
    }
  } catch { /* ignore storage errors */ }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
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
    for (const m of members) {
      counts[m.role] = (counts[m.role] || 0) + 1;
      for (const p of m.provides) provided.add(p);
    }

    const targets = state.size === 10
      ? { Tank: '2', Healer: '2–3', DPS: '5–6', raid: 'Barrow Deeps (10m)' }
      : state.size === 20
        ? { Tank: '2–3', Healer: '4–5', DPS: '12–14', raid: 'Hyjal Summit (20m)' }
        : { Tank: '3–4', Healer: '8–10', DPS: '26–29', raid: "Onyxia's Lair (40m)" };

    const coveredCrit = SYNERGY_CHECKS.filter(c => c.critical && provided.has(c.key)).length;
    const totalCrit = SYNERGY_CHECKS.filter(c => c.critical).length;
    const totalDps = counts['Melee DPS'] + counts['Ranged DPS'] + counts['Caster DPS'];

    mount.innerHTML = `
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.75));border:1px solid rgba(245,158,11,0.32);border-radius:12px;padding:1.25rem;margin-top:1.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
          <div>
            <h3 style="margin:0;color:#fde68a;font-size:1.3rem;">⚔️ Tier 1 Raid Comp &amp; Buff/Debuff Synergy Planner</h3>
            <p style="margin:0.25rem 0 0;font-size:0.84rem;color:#94a3b8;">
              No-world-buff raid builder for <strong>Barrow Deeps (10m)</strong>, <strong>Hyjal Summit (20m)</strong>, and <strong>Onyxia's Lair (40m)</strong> — Paladins &amp; Shamans supported on both factions.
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

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:0.6rem;margin-bottom:1rem;">
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Roster Fill</div>
            <div style="font-size:1.2rem;font-weight:800;color:${members.length === state.size ? '#34d399' : '#fbbf24'};">${members.length} / ${state.size}</div>
            <div style="font-size:0.71rem;color:#64748b;">${esc(targets.raid)}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Tanks</div>
            <div style="font-size:1.2rem;font-weight:800;color:#7dd3fc;">${counts.Tank}</div>
            <div style="font-size:0.71rem;color:#64748b;">Target: ${targets.Tank}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(52,211,153,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Healers</div>
            <div style="font-size:1.2rem;font-weight:800;color:#6ee7b7;">${counts.Healer}</div>
            <div style="font-size:0.71rem;color:#64748b;">Target: ${targets.Healer}</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(248,113,113,0.25);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Total DPS</div>
            <div style="font-size:1.2rem;font-weight:800;color:#fca5a5;">${totalDps}</div>
            <div style="font-size:0.71rem;color:#64748b;">${counts['Melee DPS']}M · ${counts['Ranged DPS']}R · ${counts['Caster DPS']}C</div>
          </div>
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(245,158,11,0.3);border-radius:8px;padding:0.65rem;">
            <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;">Core Buffs</div>
            <div style="font-size:1.2rem;font-weight:800;color:${coveredCrit === totalCrit ? '#34d399' : '#fbbf24'};">${coveredCrit} / ${totalCrit}</div>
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
          <button type="button" id="raid-comp-copy-btn" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.82rem;color:#6ee7b7;cursor:pointer;">📋 Copy Discord Comp</button>
        </div>

        <div style="display:grid;grid-template-columns:minmax(280px,1.25fr) minmax(260px,1fr);gap:1rem;">
          <div style="background:rgba(15,23,42,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:9px;padding:0.85rem;">
            <div style="font-size:0.78rem;font-weight:700;color:#cbd5e1;margin-bottom:0.55rem;text-transform:uppercase;">Assigned Raid Slots (Click × to remove)</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
              ${members.map((m, idx) => `
                <span style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.25rem 0.55rem;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid ${m.color}55;font-size:0.76rem;">
                  <strong style="color:${m.color};">${esc(m.cls)}</strong>
                  <span style="color:#cbd5e1;">${esc(m.spec)}</span>
                  <button type="button" class="raid-comp-rm-btn" data-idx="${idx}" aria-label="Remove ${esc(m.cls)} ${esc(m.spec)}"
                    style="background:none;border:none;color:#94a3b8;cursor:pointer;padding:0 0.15rem;font-size:0.8rem;">×</button>
                </span>
              `).join('') || '<span style="color:#64748b;font-size:0.82rem;">No raiders assigned yet. Click "Load Meta" or add specs above.</span>'}
            </div>
          </div>

          <div style="background:rgba(15,23,42,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:9px;padding:0.85rem;">
            <div style="font-size:0.78rem;font-weight:700;color:#cbd5e1;margin-bottom:0.55rem;text-transform:uppercase;">Raid Buff, Debuff &amp; Dispel Coverage</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:0.32rem;">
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

    const presetBtn = document.getElementById('raid-comp-preset-btn');
    if (presetBtn) presetBtn.addEventListener('click', () => { state.roster = [...PRESETS[state.size]]; save(); render(); });

    const clearBtn = document.getElementById('raid-comp-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', () => { state.roster = []; save(); render(); });

    mount.querySelectorAll('.raid-comp-rm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.roster.splice(Number(btn.dataset.idx), 1);
        save();
        render();
      });
    });

    const copyBtn = document.getElementById('raid-comp-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const missing = SYNERGY_CHECKS.filter(c => c.critical && !provided.has(c.key)).map(c => c.label);
        const byRole = ['Tank', 'Healer', 'Melee DPS', 'Ranged DPS', 'Caster DPS'].map(r => {
          const list = members.filter(m => m.role === r).map(m => `${m.cls} (${m.spec})`);
          return list.length ? `**${r} (${list.length}):** ${list.join(', ')}` : null;
        }).filter(Boolean);
        const txt = [
          `**WoW Forever ${targets.raid} Comp (${members.length}/${state.size})**`,
          ...byRole,
          missing.length ? `⚠️ Missing Core Buffs: ${missing.join(', ')}` : '✅ All Core Buffs, Debuffs & Dispels Covered!'
        ].join('\n');
        if (window.copyTextToClipboard) {
          window.copyTextToClipboard(txt).then(() => { copyBtn.textContent = '✅ Copied!'; setTimeout(() => { copyBtn.textContent = '📋 Copy Discord Comp'; }, 1600); });
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', render);
  window.initRaidCompPlanner = render;
})();
