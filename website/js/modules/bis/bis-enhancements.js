/**
 * World of Warcraft: Forever - BiS Slot Enhancements & Optimal Enchants
 * Pure Logic Module — Controller and View Renderer for BiS Paper-Doll Enhancements
 */
(function () {
  'use strict';

  let activeProfile = 'raid'; // 'raid' or 'lvl'

  const SLOT_DISPLAY = {
    head: 'Head (Arcanum)',
    shoulder: 'Shoulder (Mantle / Inscription)',
    back: 'Cloak / Back',
    chest: 'Chest Armor',
    wrist: 'Bracers',
    hands: 'Gloves',
    legs: 'Legs (Arcanum / Armor Kit)',
    feet: 'Boots',
    w1h: 'One-Hand Weapon',
    w2h: 'Two-Hand Weapon',
    rng: 'Ranged Weapon (Scope)',
    shield: 'Shield / Off-Hand',
    held: 'Held In Off-Hand',
    neck: 'Necklace'
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  window.setBisEnhancementProfile = function (profile) {
    activeProfile = profile;
    if (typeof window.renderCurrentBiSView === 'function') {
      window.renderCurrentBiSView();
    }
  };

  window.renderBisEnhancements = function (className, specName, fallbackEnchants) {
    const data = window.WOW_BIS_ENHANCEMENTS;
    if (!data || !data.specs) {
      // Fallback to legacy enchants
      return (fallbackEnchants || []).map(ench => `
        <div class="bis-prep-item">
          <img src="${ench.icon || 'https://render.worldofwarcraft.com/us/icons/56/trade_engraving.jpg'}" alt="" class="bis-prep-item-icon q2" loading="lazy" />
          <div class="bis-prep-item-main">
            <div class="bis-prep-item-title">
              <span class="bis-prep-category-tag">${esc(ench.slot || 'Gear')}</span>
              <span>${esc(ench.effect || ench.name || '')}</span>
            </div>
            <div class="bis-prep-item-source">📍 ${esc(ench.source || '')}</div>
          </div>
        </div>
      `).join('');
    }

    const upperCls = (className || '').toUpperCase();
    const classSpecs = data.specs[upperCls] || {};
    const specData = classSpecs[specName] || Object.values(classSpecs)[0];

    if (!specData || !specData[activeProfile]) {
      return '<p class="bis-empty-text" style="color:var(--text-muted);font-size:0.85rem;padding:1rem;">No enhancements found for this spec.</p>';
    }

    const slotMap = specData[activeProfile];
    const slotKeys = Object.keys(slotMap);

    if (slotKeys.length === 0) {
      return '<p class="bis-empty-text" style="color:var(--text-muted);font-size:0.85rem;padding:1rem;">No recommended enhancements for this profile.</p>';
    }

    const profileToggle = `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.4rem 0.6rem;background:rgba(255,255,255,0.03);border-radius:6px;margin-bottom:0.75rem;">
        <span style="font-size:0.75rem;color:#94a3b8;font-weight:600;">Enhancement Profile:</span>
        <div style="display:flex;gap:0.35rem;">
          <button type="button" onclick="setBisEnhancementProfile('raid')"
                  style="background:${activeProfile === 'raid' ? '#3b82f6' : 'rgba(255,255,255,0.06)'};color:${activeProfile === 'raid' ? '#fff' : '#cbd5e1'};border:none;padding:0.2rem 0.6rem;border-radius:4px;font-size:0.72rem;font-weight:700;cursor:pointer;">
            🛡️ Raid BiS
          </button>
          <button type="button" onclick="setBisEnhancementProfile('lvl')"
                  style="background:${activeProfile === 'lvl' ? '#3b82f6' : 'rgba(255,255,255,0.06)'};color:${activeProfile === 'lvl' ? '#fff' : '#cbd5e1'};border:none;padding:0.2rem 0.6rem;border-radius:4px;font-size:0.72rem;font-weight:700;cursor:pointer;">
            ⚔️ Pre-Raid / Leveling
          </button>
        </div>
      </div>
    `;

    const itemsHtml = slotKeys.map(slotKey => {
      const items = slotMap[slotKey] || [];
      const best = items[0];
      if (!best) return '';
      const slotLabel = SLOT_DISPLAY[slotKey] || slotKey.toUpperCase();
      const hasAlts = items.length > 1;

      return `
        <div class="bis-prep-item" style="border-bottom:1px solid rgba(255,255,255,0.05);padding:0.6rem 0.4rem;">
          <div style="width:34px;height:34px;border-radius:6px;background:#1e293b;border:1.5px solid #a855f7;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;">
            ✨
          </div>
          <div class="bis-prep-item-main" style="margin-left:0.65rem;flex:1;min-width:0;">
            <div class="bis-prep-item-title" style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
              <span class="bis-prep-category-tag" style="background:rgba(168,85,247,0.18);color:#c084fc;border:1px solid rgba(168,85,247,0.3);padding:0.05rem 0.35rem;border-radius:4px;font-size:0.7rem;font-weight:700;">
                ${esc(slotLabel)}
              </span>
              <strong style="color:#f8fafc;font-size:0.86rem;">${esc(best.name)}</strong>
              ${hasAlts ? `<span style="color:#64748b;font-size:0.72rem;">(+${items.length - 1} alts)</span>` : ''}
            </div>
            ${best.stats ? `<div style="font-size:0.78rem;color:#38bdf8;margin-top:0.15rem;font-weight:600;">✦ ${esc(best.stats)}</div>` : ''}
            ${best.source ? `<div class="bis-prep-item-source" style="font-size:0.74rem;color:#94a3b8;margin-top:0.15rem;">📜 ${esc(best.source)}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    const matTreePanel = window.renderBisEnchantMatTreeBox(upperCls, specName, slotKeys.length, false);
    return profileToggle + itemsHtml + matTreePanel;
  };

  window.renderBisEnchantMatTreeBox = function (upperCls, specName, count, useLiveList) {
    const label = useLiveList ? 'Level 60 BiS' : (activeProfile === 'raid' ? 'Raid BiS' : 'Pre-Raid');
    return `
      <div class="bis-mat-tree-box" style="margin-top:0.85rem;padding:0.75rem;background:rgba(15,23,42,0.85);border:1px solid rgba(234,179,8,0.32);border-radius:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
          <div>
            <strong style="color:#fef08a;font-size:0.86rem;">⚒️ Enchant Raw-Material Tree &amp; In-Game Shopping Export</strong>
            <div style="font-size:0.74rem;color:#94a3b8;">Aggregates reagents for all ${count} ${esc(label)} slots &amp; exports <code>FMSL1:</code> for ForeverMarket.</div>
          </div>
          <button type="button" class="mc-copy-btn" onclick="window.buildBisEnchantMatTree('${esc(upperCls)}','${esc(specName)}',${useLiveList ? 'true' : 'false'})">
            🧮 Calculate Mat Tree &amp; AH Cost
          </button>
        </div>
        <div id="bis-enchant-mat-tree-out" style="margin-top:0.65rem;"></div>
      </div>
    `;
  };

  function normKey(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/^formula:\s*/i, '')
      .replace(/^enchant\s+/i, '')
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function indexProfessionRecipes() {
    const profs = window.WOW_PROFESSIONS_DATA || {};
    const bySpell = new Map();
    const byItem = new Map();
    const byNorm = new Map();
    Object.values(profs).forEach(prof => {
      (prof?.recipes || []).forEach(r => {
        if (r.spellId) bySpell.set(Number(r.spellId), r);
        if (r.id) byItem.set(Number(r.id), r);
        if (r.name) {
          const nk = normKey(r.name);
          if (nk && !byNorm.has(nk)) byNorm.set(nk, r);
        }
      });
    });
    return { bySpell, byItem, byNorm };
  }

  function findEnchantRecipe(entry, idx) {
    const key = String(entry.key || '');
    const num = Number(key.slice(1));
    if (key.startsWith('s') && idx.bySpell.has(num)) return idx.bySpell.get(num);
    if (key.startsWith('i') && idx.byItem.has(num)) return idx.byItem.get(num);
    const nk = normKey(entry.name || entry.effect || '');
    if (!nk) return null;
    if (idx.byNorm.has(nk)) return idx.byNorm.get(nk);
    // Token-subset match (e.g. "boots speed" -> "boots minor speed", "cloak agility" -> "cloak greater agility")
    const toks = nk.split(' ').filter(Boolean);
    if (toks.length >= 2) {
      let best = null;
      for (const [k, r] of idx.byNorm) {
        if (toks.every(t => k.includes(t))) {
          if (!best || k.length < best.k.length) best = { k, r };
        }
      }
      if (best) return best.r;
    }
    return null;
  }

  window.buildBisEnchantMatTree = async function (upperCls, specName, useLiveList) {
    const out = document.getElementById('bis-enchant-mat-tree-out');
    if (!out) return;
    out.innerHTML = '<div style="font-size:0.8rem;color:#94a3b8;">Loading profession recipes &amp; live AH prices...</div>';
    if (window.WOW_DATA_LOADER?.ensure) {
      await Promise.all([
        window.WOW_DATA_LOADER.ensure('professions'),
        window.WOW_DATA_LOADER.ensure('market')
      ]).catch(() => {});
    }

    const entries = [];
    if (useLiveList && Array.isArray(window.__LAST_BIS_ENCHANTS)) {
      window.__LAST_BIS_ENCHANTS.forEach(e => entries.push({ slot: e.slot || 'Gear', entry: e }));
    } else {
      const data = window.WOW_BIS_ENHANCEMENTS;
      const classSpecs = data?.specs?.[upperCls] || {};
      const specData = classSpecs[specName] || Object.values(classSpecs)[0];
      const slotMap = specData?.[activeProfile] || {};
      for (const [slotKey, items] of Object.entries(slotMap)) {
        if (items?.[0]) entries.push({ slot: SLOT_DISPLAY[slotKey] || slotKey, entry: items[0] });
      }
    }

    const idx = indexProfessionRecipes();
    const prices = window.WOW_MARKET_SCAN_DATA?.prices || {};

    const mats = new Map();
    const unmatched = [];
    let matchedCount = 0;

    for (const { slot, entry } of entries) {
      const rec = findEnchantRecipe(entry, idx);
      if (rec && Array.isArray(rec.reagents) && rec.reagents.length) {
        matchedCount++;
        for (const rg of rec.reagents) {
          const id = Number(rg.id);
          if (!id) continue;
          const prev = mats.get(id) || { id, name: rg.name || `Item #${id}`, qty: 0 };
          prev.qty += Number(rg.count || 1);
          mats.set(id, prev);
        }
      } else {
        unmatched.push({ slot, name: entry.name || entry.effect || 'Enchant' });
      }
    }

    const rows = [...mats.values()].map(m => {
      const p = prices[m.id];
      const unitCopper = p ? (p.minBuyout || p.med14 || 0) : 0;
      const maxCopper = p ? Math.round(Math.max(p.minBuyout || 0, p.med14 || 0)) : 0;
      return { ...m, unitCopper, totalCopper: unitCopper * m.qty, maxCopper };
    }).sort((a, b) => b.totalCopper - a.totalCopper || b.qty - a.qty);

    const grandCopper = rows.reduce((s, r) => s + r.totalCopper, 0);
    const fmt = c => (window.WOW_MARKET_TOOLS?.formatCopper ? window.WOW_MARKET_TOOLS.formatCopper(c) : `${(c / 10000).toFixed(2)}g`);
    const fmsl = 'FMSL1:' + rows.map(r => `${r.id},${r.qty},${r.maxCopper}`).join(';');

    out.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
        <span style="font-size:0.8rem;color:#cbd5e1;">
          Resolved <strong>${matchedCount}</strong> craftable enchants → <strong>${rows.length}</strong> unique raw mats · Est. Total: <strong style="color:#fef08a;">${fmt(grandCopper)}</strong>
        </span>
        ${rows.length ? `<button type="button" class="mc-copy-btn" data-copy-fmsl>📋 Copy ForeverMarket List (FMSL1)</button>` : ''}
      </div>
      ${rows.length ? `
        <div class="mc-table-wrap">
          <table class="mc-table">
            <thead><tr><th>Raw Material</th><th>Qty</th><th>AH Unit</th><th>Subtotal</th></tr></thead>
            <tbody>
              ${rows.map(r => `<tr><td><strong>${esc(r.name)}</strong></td><td>${r.qty}x</td><td>${r.unitCopper ? fmt(r.unitCopper) : '—'}</td><td><strong>${r.totalCopper ? fmt(r.totalCopper) : '—'}</strong></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      ` : '<div class="mc-sub">No craftable reagent trees matched for this profile.</div>'}
      ${unmatched.length ? `<div class="mc-sub" style="margin-top:0.45rem;">Quest / Rep / Vendor Enchants (non-craft reagents): ${unmatched.map(u => `${esc(u.slot)}: ${esc(u.name)}`).join(' · ')}</div>` : ''}
    `;

    const copyBtn = out.querySelector('[data-copy-fmsl]');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (window.WOW_MARKET_TOOLS?.shopping) {
          rows.forEach(r => window.WOW_MARKET_TOOLS.shopping.add(r.id, r.qty, r.maxCopper));
        }
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(fmsl).catch(() => {});
        copyBtn.textContent = '✓ Copied FMSL1 & Added to Cart!';
        setTimeout(() => { copyBtn.textContent = '📋 Copy ForeverMarket List (FMSL1)'; }, 1800);
      });
    }
  };

})();
