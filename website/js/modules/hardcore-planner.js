/**
 * World of Warcraft: Forever — Patch 1.60.2 Hardcore Launch Hub (Feb 4, 2027)
 * Interactive Duo/Trio Comp & Self-Found Profession Synergy Scorer +
 * 1–60 Forever Danger-Zone & Safe Dungeon Entry Radar.
 */
(function () {
  'use strict';

  const esc = s => (typeof window.escapeHtml === 'function'
    ? window.escapeHtml(String(s ?? ''))
    : String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const HC_LAUNCH_UTC = Date.UTC(2027, 1, 4, 18, 0, 0); // Feb 4, 2027 18:00 UTC

  const HC_CLASSES = {
    Warrior: { tank: 3, heal: 0, cc: 1, escape: 1, kick: 3, tip: 'Needs a healer partner or Engineering Target Dummies + First Aid potions.' },
    Paladin: { tank: 3, heal: 3, cc: 2, escape: 3, kick: 1, tip: 'S-tier Hardcore anchor on BOTH Alliance & Horde (Undead Paladin!): Bubble + Lay on Hands + Blessing of Freedom.' },
    Hunter: { tank: 2, heal: 0, cc: 3, escape: 3, kick: 1, tip: 'Safest solo/duo puller with Pet taunt, Freezing Trap, and Feign Death.' },
    Rogue: { tank: 0, heal: 0, cc: 3, escape: 3, kick: 3, tip: 'Vanish, Sprint, Evasion, Blind & Gouge provide top-tier escape safety.' },
    Priest: { tank: 0, heal: 3, cc: 2, escape: 1, kick: 1, tip: 'Power Word: Shield + Psychic Scream + Wand mastery carry any duo cleanly.' },
    Shaman: { tank: 2, heal: 3, cc: 2, escape: 2, kick: 3, tip: 'Earthbind + Stoneclaw + Grounding + Earth Shock kick (both factions incl. Dwarf Shaman!).' },
    Mage: { tank: 0, heal: 0, cc: 3, escape: 3, kick: 3, tip: 'Blink, Frost Nova, Polymorph, Ice Block, Free Food/Water & Portals.' },
    Warlock: { tank: 2, heal: 1, cc: 2, escape: 2, kick: 1, tip: 'Voidwalker Sacrifice shield + Healthstones + Fear/Drain sustain.' },
    Druid: { tank: 3, heal: 3, cc: 2, escape: 3, kick: 2, tip: 'Travel Form, Entangling Roots, Bear Form emergency swap & Innervate.' }
  };

  const SF_PROFS = ['Mining + Engineering', 'Herbalism + Alchemy', 'Tailoring + Enchanting', 'Skinning + Leatherworking', 'Mining + Blacksmithing', 'Herbalism + Skinning'];

  const DANGER_ZONES = [
    { bracket: '1–12', zone: 'Zephras Isle (Skyborne)', type: 'Zone', safeLvl: '1–12', hazard: 'Cliff knockoffs & stacked aerial terraces', survival: 'Keep Walk on Air bound; never backpedal near ledge ramps.' },
    { bracket: '12–20', zone: 'Hall of Thanes (14) & Ruins of Lordaeron (18)', type: 'Forever Dungeon', safeLvl: '17+ / 21+', hazard: 'Tight room pulls & caster packs in new Forever wings', survival: 'Over-level by +2–3; line-of-sight casters around pillar corners.' },
    { bracket: '20–30', zone: 'Excavation Site: Wetlands (29)', type: 'Forever Dungeon', safeLvl: '32+', hazard: 'Multi-pack runners & patrol overlaps', survival: 'Clear patrols first, keep Swiftness Potion & Target Dummy off CD.' },
    { bracket: '30–40', zone: 'The Riverglades & City of Dalaran (31)', type: 'Zone / Dungeon', safeLvl: '34+', hazard: 'Arcane burst mobs & dense outdoor elite camps', survival: 'Assign strict interrupts (Kick/Earth Shock/Counterspell); carry Magic/Frost pots.' },
    { bracket: '30–40', zone: 'The Drowned City (36)', type: 'Forever Dungeon', safeLvl: '39+', hazard: 'Underwater breath & Z-axis aggro pulls', survival: 'Bring Elixir of Water Breathing / Undead underwater bonus; never chase mobs vertically.' },
    { bracket: '40–50', zone: "Krol'dok Stronghold (44) & Alcaz Prison (48)", type: 'Forever Dungeon', safeLvl: '47+ / 51+', hazard: 'Fear chains & high melee crits on under-geared tanks', survival: 'Bring Tremor Totem / Fear Ward; clear behind you before boss pulls.' },
    { bracket: '50–60', zone: 'Mount Hyjal (Outdoor 50–60)', type: 'Zone', safeLvl: '54+', hazard: 'Steep cliffside patrols & elite demon/corrupted pockets', survival: 'Check World Atlas Rare Map before pulling elites; always mark exit path.' },
    { bracket: '50–60', zone: "Blackmaw Hold (56) & Shaper's Terrace (58)", type: 'Forever Dungeon', safeLvl: '59–60', hazard: 'Endgame-tuned tank busters & high-damage boss bursts', survival: 'Enter at 59–60 with Petri/LIP/Target Dummy + First Aid maxed (crafts healing pots on HC!).' }
  ];

  function daysUntilLaunch() {
    const diff = HC_LAUNCH_UTC - Date.now();
    if (diff <= 0) return 'LIVE NOW';
    const days = Math.ceil(diff / 86400000);
    return `${days} days until Feb 4, 2027`;
  }

  function buildMarkup(compact) {
    const clsOpts = Object.keys(HC_CLASSES).map(c => `<option value="${c}">${c}</option>`).join('');
    const profOpts = SF_PROFS.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
    return `
      <section class="mc-widget" data-hc-planner aria-label="Patch 1.60.2 Hardcore Survival Planner">
        <div class="mc-widget-head">
          <div>
            <span class="mc-widget-kicker">PATCH 1.60.2 PTR · ${esc(daysUntilLaunch())}</span>
            <h3 class="mc-widget-title">Hardcore Launch Hub: Duo/Trio Comp Scorer &amp; Forever Danger Radar</h3>
          </div>
          <span class="mc-badge mc-badge-red">☠️ 1 Life · Self-Found Ready</span>
        </div>

        <div class="mc-controls">
          <label class="mc-field">
            <span>Player 1 Class</span>
            <select class="mc-select" data-hc-c1 aria-label="Player 1 Hardcore class">${clsOpts}</select>
          </label>
          <label class="mc-field">
            <span>Player 1 Professions</span>
            <select class="mc-select" data-hc-p1 aria-label="Player 1 Self-Found professions">${profOpts}</select>
          </label>
          <label class="mc-field">
            <span>Player 2 Class (Duo)</span>
            <select class="mc-select" data-hc-c2 aria-label="Player 2 Hardcore class">
              <option value="None">Solo Self-Found</option>
              ${clsOpts}
            </select>
          </label>
          <label class="mc-field">
            <span>Player 2 Professions</span>
            <select class="mc-select" data-hc-p2 aria-label="Player 2 Self-Found professions">
              <option value="None">None (Solo)</option>
              ${profOpts}
            </select>
          </label>
        </div>

        <div class="mc-kpi-grid" data-hc-score></div>
        <div class="mc-summary-bar" data-hc-checklist></div>

        ${compact ? '' : '<hr style="border-color:rgba(148,163,184,0.18);margin:1rem 0;" />'}
        <div class="mc-pill-row" data-hc-brackets>
          ${['All', '1–12', '12–20', '20–30', '30–40', '40–50', '50–60'].map((b, i) => `
            <button type="button" class="mc-filter-pill ${i === 0 ? 'active' : ''}" data-hc-bracket="${b}">${b === 'All' ? 'All Brackets' : `Lv ${b}`}</button>
          `).join('')}
        </div>
        <div class="mc-table-wrap">
          <table class="mc-table">
            <thead><tr><th>Forever Zone / Dungeon</th><th>Safe HC Level</th><th>Primary Killer Hazard</th><th>Survival Protocol</th></tr></thead>
            <tbody data-hc-danger-body></tbody>
          </table>
        </div>
      </section>
    `;
  }

  function bindPlanner(root) {
    const c1Sel = root.querySelector('[data-hc-c1]');
    const c2Sel = root.querySelector('[data-hc-c2]');
    const p1Sel = root.querySelector('[data-hc-p1]');
    const p2Sel = root.querySelector('[data-hc-p2]');
    const scoreEl = root.querySelector('[data-hc-score]');
    const checkEl = root.querySelector('[data-hc-checklist]');
    const tbody = root.querySelector('[data-hc-danger-body]');
    if (c1Sel) c1Sel.value = 'Paladin';
    if (c2Sel) c2Sel.value = 'Mage';
    if (p1Sel) p1Sel.value = 'Mining + Engineering';
    if (p2Sel) p2Sel.value = 'Tailoring + Enchanting';
    let bracket = 'All';

    const renderScore = () => {
      const m1 = HC_CLASSES[c1Sel?.value || 'Paladin'];
      const m2 = c2Sel?.value && c2Sel.value !== 'None' ? HC_CLASSES[c2Sel.value] : null;
      const tank = Math.min(3, m1.tank + (m2?.tank || 0));
      const heal = Math.min(3, m1.heal + (m2?.heal || 0));
      const cc = Math.min(3, m1.cc + (m2?.cc || 0));
      const escScore = Math.min(3, m1.escape + (m2?.escape || 0));
      const kick = Math.min(3, m1.kick + (m2?.kick || 0));
      const profStr = `${p1Sel?.value || ''} ${p2Sel?.value || ''}`;
      const hasDummies = /Engineering/i.test(profStr);
      const hasBags = /Tailoring/i.test(profStr);
      const hasAlch = /Alchemy/i.test(profStr);

      const raw = tank + heal + cc + escScore + kick + (hasDummies ? 2 : 0) + (hasAlch ? 1 : 0);
      const grade = raw >= 15 ? 'S+ (Unkillable)' : raw >= 12 ? 'A (Raid-Safe 60)' : raw >= 9 ? 'B (Play Cautious)' : 'C (High Risk)';

      if (scoreEl) {
        scoreEl.innerHTML = `
          <div class="mc-kpi"><span class="mc-kpi-label">Survival Grade</span><strong class="mc-kpi-val">${esc(grade)}</strong><span class="mc-sub">${m2 ? `${esc(c1Sel.value)} + ${esc(c2Sel.value)} Duo` : `Solo ${esc(c1Sel.value)}`}</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">Safety Pillars</span><strong class="mc-kpi-val">Heal ${heal}/3 · CC ${cc}/3</strong><span class="mc-sub">Tank ${tank}/3 · Escape ${escScore}/3 · Kick ${kick}/3</span></div>
          <div class="mc-kpi"><span class="mc-kpi-label">Key Class Note</span><strong class="mc-kpi-val" style="font-size:0.86rem;line-height:1.3;">${esc(m1.tip)}</strong><span class="mc-sub">First Aid crafts healing pots on HC realms</span></div>
        `;
      }
      if (checkEl) {
        checkEl.innerHTML = `
          <span>Self-Found Coverage:</span>
          <span class="mc-badge ${hasDummies ? 'mc-badge-green' : 'mc-badge-red'}">${hasDummies ? '✓' : '✗'} Target Dummies (Eng)</span>
          <span class="mc-badge ${hasBags ? 'mc-badge-green' : 'mc-badge-gold'}">${hasBags ? '✓' : '○'} Self-Made Bags (Tailor)</span>
          <span class="mc-badge ${hasAlch ? 'mc-badge-green' : 'mc-badge-gold'}">${hasAlch ? '✓' : '○'} Swiftness/LIP Pots (Alch)</span>
          <span class="mc-badge mc-badge-blue">✓ First Aid Potions (Built-In HC)</span>
        `;
      }
    };

    const renderDangers = () => {
      const rows = DANGER_ZONES.filter(z => bracket === 'All' || z.bracket === bracket);
      tbody.innerHTML = rows.map(z => `
        <tr>
          <td><strong>${esc(z.zone)}</strong><div class="mc-sub">${esc(z.type)} · Bracket ${esc(z.bracket)}</div></td>
          <td><span class="mc-badge mc-badge-gold">${esc(z.safeLvl)}</span></td>
          <td>${esc(z.hazard)}</td>
          <td class="mc-verdict">${esc(z.survival)}</td>
        </tr>
      `).join('');
    };

    [c1Sel, c2Sel, p1Sel, p2Sel].forEach(el => el && el.addEventListener('change', renderScore));
    root.querySelectorAll('[data-hc-bracket]').forEach(btn => {
      btn.addEventListener('click', () => {
        bracket = btn.getAttribute('data-hc-bracket') || 'All';
        root.querySelectorAll('[data-hc-bracket]').forEach(b => b.classList.toggle('active', b === btn));
        renderDangers();
      });
    });
    renderScore();
    renderDangers();
  }

  window.renderHardcorePlannerMarkup = () => buildMarkup(true);
  window.bindHardcorePlanner = (mountElem) => {
    const root = mountElem?.querySelector('[data-hc-planner]');
    if (root) bindPlanner(root);
  };

  window.initHardcorePlanner = function () {
    const mount = document.getElementById('hardcore-planner-mount');
    if (!mount) return;
    mount.innerHTML = buildMarkup(false);
    bindPlanner(mount.querySelector('[data-hc-planner]'));
  };
})();
