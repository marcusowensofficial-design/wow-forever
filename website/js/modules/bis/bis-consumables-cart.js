/**
 * World of Warcraft: Forever - Live AH Raid Night Consumables Shopping Cart
 * Renders inside the Level 60 / Tier 1 BiS tab (#bis-consumables-cart-mount).
 * Pulls live auction house pricing from window.WOW_MARKET_SCAN_DATA (lazy-loaded via WOW_DATA_LOADER),
 * supports Casual / Serious / Max tiers, Hyjal vs Onyxia raid toggle, duration/wipes scaling,
 * and automatic cheaper-equivalent comparisons.
 */
(function () {
  'use strict';

  const state = {
    tier: 'serious', // 'casual' | 'serious' | 'max'
    raid: 'hyjal',   // 'hyjal' | 'onyxia'
    hours: 2,
    wipes: 3
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function formatGold(copper) {
    if (!copper || copper <= 0) return '<span style="color:#64748b;">No AH data</span>';
    const g = Math.floor(copper / 10000);
    const s = Math.floor((copper % 10000) / 100);
    const c = Math.floor(copper % 100);
    const parts = [];
    if (g > 0) parts.push(`<span style="color:#facc15;font-weight:700;">${g}g</span>`);
    if (s > 0 || g > 0) parts.push(`<span style="color:#cbd5e1;">${s}s</span>`);
    if (g === 0) parts.push(`<span style="color:#d97706;">${c}c</span>`);
    return parts.join(' ');
  }

  function formatGoldPlain(copper) {
    if (!copper || copper <= 0) return 'N/A';
    const g = Math.floor(copper / 10000);
    const s = Math.floor((copper % 10000) / 100);
    return g > 0 ? `${g}g ${s}s` : `${s}s`;
  }

  function getPrice(id) {
    const prices = window.WOW_MARKET_SCAN_DATA?.prices;
    if (!prices) return 0;
    const rec = prices[String(id)] || prices[id];
    if (!rec) return 0;
    return rec.minBuyout || rec.med14 || 0;
  }

  function pickCheapest(candidates) {
    let best = candidates[0];
    let bestPrice = getPrice(best.id);
    for (const c of candidates.slice(1)) {
      const p = getPrice(c.id);
      if (p > 0 && (bestPrice === 0 || p < bestPrice)) {
        best = c;
        bestPrice = p;
      }
    }
    const savingsNote = candidates.length > 1 && bestPrice > 0
      ? (() => {
          const alts = candidates.filter(x => x.id !== best.id && getPrice(x.id) > bestPrice);
          if (!alts.length) return '';
          const diff = getPrice(alts[0].id) - bestPrice;
          return `Cheapest equiv. (saves ${formatGoldPlain(diff)} ea vs ${alts[0].name})`;
        })()
      : '';
    return { ...best, unitPrice: bestPrice, savingsNote };
  }

  function buildShoppingList(classId, spec) {
    const role = spec.role || 'Melee DPS';
    const hrs = state.hours;
    const wipes = state.wipes;
    const buffUses = Math.max(1, hrs * 2 + Math.ceil(wipes * 0.6)); // 30m foods / firewater / scrolls
    const hourUses = Math.max(1, hrs + Math.ceil(wipes * 0.3));      // 60m elixirs (Dec 11 hotfix: all stat elixirs -> 1 hr)
    const flasks = Math.max(1, Math.ceil(hrs / 2));
    const potUses = Math.max(4, hrs * 4 + wipes * 2);
    const items = [];

    const add = (tierReq, candidates, qty, note) => {
      const rank = { casual: 1, serious: 2, max: 3 };
      if (rank[tierReq] > rank[state.tier]) return;
      const chosen = pickCheapest(candidates);
      items.push({ ...chosen, qty, note, tierReq });
    };

    const isAgiMelee = classId === 'rogue' || (classId === 'druid' && spec.id === 'feral');
    const isHybrid = (classId === 'shaman' && spec.id === 'enhancement') || (classId === 'druid' && spec.id === 'feral');
    const isShadow = (classId === 'priest' && spec.id === 'shadow') || classId === 'warlock';
    const isNature = (classId === 'druid' && spec.id === 'balance') || (classId === 'shaman' && spec.id === 'elemental');

    if (role === 'Melee DPS') {
      add('casual', isAgiMelee
        ? [{ id: 250069, name: 'Flank au Poivre' }, { id: 250072, name: 'Swiftstrike Steak' }]
        : [{ id: 250070, name: 'Bear Bruscitti' }, { id: 20452, name: 'Smoked Desert Dumplings' }, { id: 250071, name: 'Steaming Stag Steak' }],
        buffUses, isAgiMelee ? '+20 Agility Well Fed' : '+20 Strength Well Fed');
      add('casual', [{ id: 13446, name: 'Major Healing Potion' }], Math.max(3, wipes + 2), 'Emergency heal (+25% Dec 1 buff)');
      add('serious', isHybrid
        ? [{ id: 250350, name: 'Elixir of Ferocity' }, { id: 13452, name: 'Elixir of the Mongoose' }]
        : (isAgiMelee ? [{ id: 13452, name: 'Elixir of the Mongoose' }] : [{ id: 250351, name: 'Elixir of the Grizzly' }, { id: 13452, name: 'Elixir of the Mongoose' }]),
        hourUses, 'Primary melee elixir (1 hr)');
      add('serious', [{ id: 246948, name: 'Distilled Firewater' }, { id: 12820, name: 'Winterfall Firewater' }], buffUses, '+35 Melee AP (30m)');
      add('serious', [{ id: 18262, name: 'Elemental Sharpening Stone' }], Math.max(2, hrs * 2), '+2% Melee Crit weapon stone');
      add('max', state.raid === 'hyjal'
        ? [{ id: 274274, name: 'Flask of Natural Aggression' }, { id: 274275, name: 'Flask of Natural Precision' }]
        : [{ id: 13510, name: 'Flask of the Titans' }],
        flasks, state.raid === 'hyjal' ? 'Hyjal / Barrow Deeps Flask (+30 Sta, +2% Crit)' : 'Onyxia Raid Flask (+1,200 HP)');
      add('max', classId === 'warrior'
        ? [{ id: 13442, name: 'Mighty Rage Potion' }, { id: 250943, name: 'Major Frenzy Potion' }]
        : [{ id: 250943, name: 'Major Frenzy Potion' }],
        Math.max(4, hrs * 3), 'Boss burn burst potion');
      add('max', [{ id: isAgiMelee ? 10309 : 10310, name: isAgiMelee ? 'Scroll of Agility IV' : 'Scroll of Strength IV' }], buffUses, 'Stacks with elixirs');
    } else if (role === 'Ranged DPS') {
      add('casual', [{ id: 250069, name: 'Flank au Poivre' }, { id: 250072, name: 'Swiftstrike Steak' }], buffUses, '+20 Agility Well Fed');
      add('casual', [{ id: 13444, name: 'Major Mana Potion' }], potUses, 'Mana sustain');
      add('serious', [{ id: 250328, name: 'Elixir of Cunning' }, { id: 13452, name: 'Elixir of the Mongoose' }], hourUses, '+25 Agi & +25 Int (1 hr)');
      add('max', state.raid === 'hyjal'
        ? [{ id: 274274, name: 'Flask of Natural Aggression' }, { id: 274273, name: 'Flask of Natural Accuracy' }]
        : [{ id: 13510, name: 'Flask of the Titans' }],
        flasks, state.raid === 'hyjal' ? 'Hyjal / Barrow Deeps Flask' : 'Onyxia Raid Flask');
      add('max', [{ id: 250943, name: 'Major Frenzy Potion' }], Math.max(4, hrs * 3), '+80 AP burst');
      add('max', [{ id: 10309, name: 'Scroll of Agility IV' }], buffUses, 'Stacks with elixirs');
    } else if (role === 'Caster DPS') {
      add('casual', [{ id: 13933, name: 'Lobster Stew' }, { id: 13935, name: 'Baked Salmon' }, { id: 13931, name: 'Nightfin Soup' }], buffUses, '+28 Spell Dmg Well Fed');
      add('casual', [{ id: 13444, name: 'Major Mana Potion' }], potUses, 'Mana sustain');
      add('serious', [{ id: 13454, name: 'Greater Arcane Elixir' }], hourUses, '+35 Spell Dmg (1 hr)');
      if (isShadow) add('serious', [{ id: 9264, name: 'Elixir of Shadow Power' }], hourUses, '+40 Shadow Dmg (1 hr)');
      else if (isNature) add('serious', [{ id: 250343, name: 'Elixir of Nature Power' }], hourUses, '+40 Nature Dmg (1 hr)');
      else add('serious', [{ id: 250337, name: 'Elixir of the Owl' }], hourUses, '+25 Int, +2% Spell Crit (1 hr)');
      add('serious', [{ id: 20749, name: 'Brilliant Wizard Oil' }], Math.max(1, Math.ceil(hrs / 2)), '+36 SP & +1% Crit (5 charges)');
      add('max', state.raid === 'hyjal'
        ? [{ id: 274273, name: 'Flask of Natural Accuracy' }, { id: 13512, name: 'Flask of Supreme Power' }]
        : [{ id: 13512, name: 'Flask of Supreme Power' }],
        flasks, state.raid === 'hyjal' ? 'Hyjal Accuracy Flask or Supreme Power' : '+150 Spell Dmg (2 hr)');
      add('max', [{ id: 250937, name: 'Major Spellblasting Potion' }], Math.max(4, hrs * 3), '+47 SP for 30s');
      add('max', [{ id: 20520, name: 'Dark Rune' }], Math.max(4, hrs * 3), 'Separate CD from mana pots');
    } else if (role === 'Healer') {
      add('casual', [{ id: 249870, name: "Sage's Tea" }, { id: 249876, name: 'Wicked Smoothie' }], buffUses, '+44 Healing Well Fed');
      add('casual', [{ id: 13444, name: 'Major Mana Potion' }], potUses + 2, 'Primary mana pot');
      add('serious', [{ id: 250333, name: "Greater Cleric's Elixir" }], hourUses, '+40 Healing (1 hr)');
      add('serious', [{ id: 250341, name: 'Greater Mageblood Elixir' }, { id: 20007, name: 'Mageblood Elixir' }], hourUses, '+20 MP5 or +12 MP5 (1 hr)');
      add('serious', [{ id: 250348, name: 'Elixir of the Whale' }, { id: 250338, name: 'Elixir of Sages' }], hourUses, '+25 Spirit, +2% Crit (1 hr)');
      add('serious', [{ id: 20748, name: 'Brilliant Mana Oil' }], Math.max(1, Math.ceil(hrs / 2)), '+30 Healing & 15 MP5');
      add('max', state.raid === 'hyjal'
        ? [{ id: 274276, name: 'Flask of Natural Swiftness' }, { id: 13511, name: 'Flask of Distilled Wisdom' }]
        : [{ id: 13511, name: 'Flask of Distilled Wisdom' }],
        flasks, state.raid === 'hyjal' ? 'Hyjal +2% Haste Flask or Distilled Wisdom' : '+2,000 Max Mana (2 hr)');
      add('max', [{ id: 20520, name: 'Dark Rune' }], Math.max(5, hrs * 4), 'Separate CD from mana pots');
    } else {
      // Tank
      add('casual', [{ id: 21023, name: "Dirge's Kickin' Chimaerok Chops" }, { id: 250068, name: 'Savory Turtle Stew' }], buffUses, '+25/+20 Stamina Well Fed');
      add('casual', [{ id: 13446, name: 'Major Healing Potion' }], Math.max(4, wipes + 2), 'Emergency heal');
      add('serious', [{ id: 250329, name: 'Elixir of the Phalanx' }, { id: 13445, name: 'Elixir of Greater Defense' }], hourUses, '+400 HP & +500 Armor (1 hr)');
      add('serious', [{ id: 13453, name: 'Elixir of Brute Force' }], hourUses, '+18 Str & +18 Sta (1 hr)');
      add('serious', [{ id: 13455, name: 'Greater Stoneshield Potion' }], Math.max(5, hrs * 4), '+2,000 Armor for 2m');
      add('max', [{ id: 13510, name: 'Flask of the Titans' }], flasks, '+1,200 Max Health (2 hr)');
    }

    if (state.raid === 'onyxia') {
      add('casual', [{ id: 13457, name: 'Greater Fire Protection Potion' }], Math.max(2, Math.ceil(wipes * 0.75) + 1), 'Onyxia Flame Breath / Deep Breath absorb');
    }

    return items;
  }

  function renderCart(cls, spec) {
    const mount = document.getElementById('bis-consumables-cart-mount');
    if (!mount) return;

    if (!window.WOW_MARKET_SCAN_DATA && window.WOW_DATA_LOADER) {
      mount.innerHTML = '<div style="padding:1rem;background:#0f172a;border:1px solid rgba(255,255,255,0.08);border-radius:10px;color:#94a3b8;font-size:0.84rem;">Loading live AH prices for Raid Night Shopping Cart…</div>';
      window.WOW_DATA_LOADER.ensure('market').then(() => renderCart(cls, spec)).catch(() => {});
      return;
    }

    const list = buildShoppingList(cls.id, spec);
    const totalCopper = list.reduce((sum, it) => sum + (it.unitPrice * it.qty), 0);
    const pricedCount = list.filter(it => it.unitPrice > 0).length;
    const realm = window.WOW_MARKET_SCAN_DATA?.activeRealm || 'Live Realm';

    mount.innerHTML = `
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.78));border:1px solid rgba(245,158,11,0.32);border-radius:12px;padding:1.15rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.85rem;">
          <div>
            <h4 style="margin:0;color:#fde68a;font-size:1.08rem;">🛒 Raid Night Consumable Shopping Cart — ${esc(spec.name)} ${esc(cls.name)}</h4>
            <p style="margin:0.2rem 0 0;font-size:0.78rem;color:#94a3b8;">
              Live AH totals (${esc(realm)}) · World buffs are disabled in raids, so consumables drive raid DPS/survival. Auto-picks the cheapest equivalent food/elixir.
            </p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;">Estimated Night Total (${pricedCount}/${list.length} priced)</div>
            <div style="font-size:1.25rem;font-weight:800;">${formatGold(totalCopper)}</div>
          </div>
        </div>

        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;margin-bottom:0.9rem;">
          <div style="display:flex;gap:0.25rem;">
            ${[['casual', 'Casual'], ['serious', 'Serious'], ['max', 'Max Parse']].map(([k, lbl]) => `
              <button type="button" class="bis-cart-tier-btn" data-tier="${k}"
                style="padding:0.35rem 0.65rem;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:700;border:1px solid ${state.tier === k ? '#f59e0b' : 'rgba(255,255,255,0.14)'};background:${state.tier === k ? 'rgba(245,158,11,0.22)' : 'rgba(15,23,42,0.85)'};color:${state.tier === k ? '#fde68a' : '#cbd5e1'};">${lbl}</button>
            `).join('')}
          </div>
          <div style="display:flex;gap:0.25rem;">
            ${[['hyjal', '🌲 Hyjal / Barrow Deeps'], ['onyxia', '🐉 Onyxia\'s Lair']].map(([k, lbl]) => `
              <button type="button" class="bis-cart-raid-btn" data-raid="${k}"
                style="padding:0.35rem 0.65rem;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:700;border:1px solid ${state.raid === k ? '#38bdf8' : 'rgba(255,255,255,0.14)'};background:${state.raid === k ? 'rgba(56,189,248,0.2)' : 'rgba(15,23,42,0.85)'};color:${state.raid === k ? '#bae6fd' : '#cbd5e1'};">${lbl}</button>
            `).join('')}
          </div>
          <label style="font-size:0.78rem;color:#cbd5e1;display:flex;align-items:center;gap:0.3rem;">
            Hours:
            <select id="bis-cart-hours" aria-label="Raid duration in hours" style="background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.15);border-radius:5px;padding:0.25rem 0.45rem;font-size:0.78rem;">
              ${[1, 2, 3, 4].map(h => `<option value="${h}" ${state.hours === h ? 'selected' : ''}>${h}h</option>`).join('')}
            </select>
          </label>
          <label style="font-size:0.78rem;color:#cbd5e1;display:flex;align-items:center;gap:0.3rem;">
            Wipes:
            <select id="bis-cart-wipes" aria-label="Expected progression wipes" style="background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.15);border-radius:5px;padding:0.25rem 0.45rem;font-size:0.78rem;">
              ${[0, 2, 3, 5, 8, 10].map(w => `<option value="${w}" ${state.wipes === w ? 'selected' : ''}>${w}</option>`).join('')}
            </select>
          </label>
          <button type="button" id="bis-cart-copy" style="margin-left:auto;padding:0.38rem 0.75rem;border-radius:6px;cursor:pointer;font-size:0.78rem;font-weight:700;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;">
            📋 Copy Shopping List
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:0.45rem;">
          ${list.map(it => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding:0.48rem 0.65rem;border-radius:7px;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.07);">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">
                  <span style="background:rgba(56,189,248,0.18);color:#7dd3fc;padding:0.05rem 0.35rem;border-radius:4px;font-size:0.72rem;font-weight:800;">${it.qty}×</span>
                  <a href="https://www.wowhead.com/forever/item=${it.id}" target="_blank" rel="noopener noreferrer" style="color:#f8fafc;font-weight:700;font-size:0.82rem;text-decoration:none;">${esc(it.name)}</a>
                </div>
                <div style="font-size:0.71rem;color:#94a3b8;margin-top:0.12rem;">${esc(it.note)}</div>
                ${it.savingsNote ? `<div style="font-size:0.69rem;color:#34d399;margin-top:0.1rem;">💰 ${esc(it.savingsNote)}</div>` : ''}
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:0.8rem;">
                <div>${formatGold(it.unitPrice * it.qty)}</div>
                ${it.unitPrice > 0 ? `<div style="font-size:0.68rem;color:#64748b;">${formatGoldPlain(it.unitPrice)} ea</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    mount.querySelectorAll('.bis-cart-tier-btn').forEach(b => b.addEventListener('click', () => { state.tier = b.dataset.tier; renderCart(cls, spec); }));
    mount.querySelectorAll('.bis-cart-raid-btn').forEach(b => b.addEventListener('click', () => { state.raid = b.dataset.raid; renderCart(cls, spec); }));
    const hSel = document.getElementById('bis-cart-hours');
    if (hSel) hSel.addEventListener('change', (e) => { state.hours = Number(e.target.value) || 2; renderCart(cls, spec); });
    const wSel = document.getElementById('bis-cart-wipes');
    if (wSel) wSel.addEventListener('change', (e) => { state.wipes = Number(e.target.value) || 0; renderCart(cls, spec); });
    const copyBtn = document.getElementById('bis-cart-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const lines = [
          `WoW Forever Raid Shopping List — ${spec.name} ${cls.name} (${state.tier.toUpperCase()} · ${state.raid === 'hyjal' ? 'Hyjal/Barrow Deeps' : 'Onyxia'} · ${state.hours}h / ${state.wipes} wipes)`,
          ...list.map(it => `- ${it.qty}x ${it.name} (${formatGoldPlain(it.unitPrice * it.qty)}) — ${it.note}`),
          `Estimated Total: ${formatGoldPlain(totalCopper)}`
        ].join('\n');
        if (window.copyTextToClipboard) {
          window.copyTextToClipboard(lines).then(() => { copyBtn.textContent = '✅ Copied!'; setTimeout(() => { copyBtn.textContent = '📋 Copy Shopping List'; }, 1600); });
        }
      });
    }
  }

  window.renderBiSConsumablesCart = renderCart;
})();
