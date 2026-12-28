/**
 * World of Warcraft: Forever - Tier 1 Raids Hub, Boss Loot Matrix & Set Breakpoint Explorer
 * Renders Barrow Deeps (10m), Hyjal Summit (20m), Onyxia's Lair (40m),
 * Tier 1 Token Drop & Loren Ravenlock Redemption Matrix, and 18 Tier 1 Set 4pc/5pc Comparator.
 */
(function () {
  'use strict';

  const Q_COLORS = { 2: '#1eff00', 3: '#0070dd', 4: '#a335ee', 5: '#ff8000' };

  const state = {
    view: 'bosses', // 'bosses' | 'tokens' | 'sets'
    raidId: 'hyjal-summit',
    search: '',
    slotFilter: 'all',
    classFilter: 'all'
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

  let tooltipRegistry = [];

  function registerTooltipItem(payload) {
    const idx = tooltipRegistry.length;
    tooltipRegistry.push(payload);
    return idx;
  }

  function renderItemRow(item, sourceLabel) {
    const qColor = Q_COLORS[item.quality] || '#a335ee';
    const tipIdx = registerTooltipItem({
      id: item.id,
      name: item.name,
      quality: item.quality || 4,
      ilvl: item.ilvl || 65,
      icon: item.icon,
      slot: item.slot || 'Loot',
      stats: item.stats || '',
      lines: item.lines || [],
      buffedDec14: !!item.buffedDec14,
      source: sourceLabel || ''
    });
    const badges = [
      item.isToken ? '<span style="background:rgba(245,158,11,0.2);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);padding:0.05rem 0.35rem;border-radius:3px;font-size:0.65rem;font-weight:800;">T1 TOKEN</span>' : '',
      item.isLegendary ? '<span style="background:rgba(249,115,22,0.22);color:#fb923c;border:1px solid rgba(249,115,22,0.5);padding:0.05rem 0.35rem;border-radius:3px;font-size:0.65rem;font-weight:800;">LEGENDARY</span>' : '',
      item.isShard ? '<span style="background:rgba(168,85,247,0.2);color:#c084fc;border:1px solid rgba(168,85,247,0.4);padding:0.05rem 0.35rem;border-radius:3px;font-size:0.65rem;font-weight:800;">BROOCH SHARD</span>' : ''
    ].filter(Boolean).join(' ');

    const href = item.id > 0 ? `https://www.wowhead.com/forever/item=${item.id}` : '#';
    return `
      <div class="codex-hover-item-card" data-raid-tip-idx="${tipIdx}" tabindex="0"
           style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.4rem 0.55rem;border-radius:6px;background:rgba(15,23,42,0.65);border:1px solid rgba(255,255,255,0.06);cursor:pointer;transition:border-color 0.15s ease;">
        <div style="display:flex;align-items:center;gap:0.5rem;min-width:0;">
          <img src="${iconUrl(item.icon)}" alt="" width="24" height="24" loading="lazy" style="border-radius:4px;border:1px solid ${qColor};flex-shrink:0;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
              ${item.id > 0
                ? `<a href="${href}" target="_blank" rel="noopener noreferrer" style="color:${qColor};font-weight:700;font-size:0.84rem;text-decoration:none;">${esc(item.name)}</a>`
                : `<span style="color:${qColor};font-weight:700;font-size:0.84rem;">${esc(item.name)}</span>`}
              ${badges}
            </div>
            ${item.stats ? `<div style="font-size:0.72rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:460px;">${esc(item.stats)}</div>` : ''}
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-size:0.74rem;color:#cbd5e1;font-weight:600;">${esc(item.slot || 'Loot')}</div>
          <div style="font-size:0.68rem;color:${(item.ilvl || 65) >= 72 ? '#fbbf24' : ((item.ilvl || 65) >= 68 ? '#34d399' : '#64748b')};font-weight:${(item.ilvl || 65) >= 68 ? '700' : '500'};">iLvl ${item.ilvl || 65}${item.buffedDec14 ? ' ▲' : ''}</div>
        </div>
      </div>
    `;
  }

  function renderBossesView(data) {
    const raid = data.raids.find(r => r.id === state.raidId) || data.raids[0];
    const q = state.search.trim().toLowerCase();
    const slotF = state.slotFilter.toLowerCase();

    const matchesItem = (it) => {
      if (slotF !== 'all') {
        const s = (it.slot || '').toLowerCase();
        if (slotF === 'token' && !it.isToken) return false;
        if (slotF === 'weapon' && !/(sword|axe|mace|dagger|staff|polearm|fist|bow|wand|thrown|shield|off-hand)/.test(s)) return false;
        if (slotF !== 'token' && slotF !== 'weapon' && !s.includes(slotF)) return false;
      }
      if (q && !(it.name.toLowerCase().includes(q) || (it.slot || '').toLowerCase().includes(q))) return false;
      return true;
    };

    const bossCards = raid.bosses.map(b => {
      const bossNameMatch = q && b.name.toLowerCase().includes(q);
      const filteredLoot = bossNameMatch ? b.loot : b.loot.filter(matchesItem);
      if (q && !bossNameMatch && filteredLoot.length === 0) return '';
      if (slotF !== 'all' && filteredLoot.length === 0) return '';

      return `
        <div style="background:#0f172a;border:1px solid ${b.locked ? 'rgba(168,85,247,0.35)' : 'rgba(255,255,255,0.09)'};border-radius:10px;padding:1rem;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.6rem;">
            <div>
              <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <span style="background:rgba(245,158,11,0.16);color:#fbbf24;border:1px solid rgba(245,158,11,0.35);padding:0.1rem 0.45rem;border-radius:4px;font-size:0.72rem;font-weight:800;">#${b.order}</span>
                <h4 style="margin:0;color:#f8fafc;font-size:1.05rem;">${esc(b.name)}</h4>
                <span style="font-size:0.72rem;color:${b.locked ? '#c084fc' : '#38bdf8'};background:${b.locked ? 'rgba(168,85,247,0.15)' : 'rgba(56,189,248,0.12)'};padding:0.12rem 0.45rem;border-radius:4px;font-weight:700;">
                  ${b.locked ? '🔒 ' : ''}${esc(b.wing)}
                </span>
              </div>
              <p style="margin:0.35rem 0 0;font-size:0.8rem;color:#94a3b8;line-height:1.45;">
                <strong style="color:#fbbf24;">Live Raid Tuning:</strong> ${esc(b.hotfixDec10)}
              </p>
            </div>
            <span style="font-size:0.74rem;color:#94a3b8;white-space:nowrap;">${filteredLoot.length} ${filteredLoot.length === 1 ? 'drop' : 'drops'}</span>
          </div>
          ${filteredLoot.length > 0
            ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:0.45rem;">${filteredLoot.map(it => renderItemRow(it, `${b.name} — ${raid.name} (${raid.size}m)`)).join('')}</div>`
            : `<div style="font-size:0.8rem;color:#64748b;font-style:italic;padding:0.4rem 0;">Loot table pending live player kill verification (item stats unlock dynamically in Forever as bosses are cleared).</div>`}
        </div>
      `;
    }).filter(Boolean).join('');

    const trashFiltered = (raid.trashLoot || []).filter(matchesItem);
    const trashSection = trashFiltered.length > 0 ? `
      <div style="background:#0f172a;border:1px solid rgba(52,211,153,0.28);border-radius:10px;padding:1rem;">
        <h4 style="margin:0 0 0.6rem;color:#34d399;font-size:1rem;">🗑️ ${esc(raid.name)} Trash Drops &amp; Recipes (${trashFiltered.length})</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:0.45rem;">
          ${trashFiltered.map(it => renderItemRow(it, `${raid.name} Trash Drop`)).join('')}
        </div>
      </div>
    ` : '';

    return `
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem;">
        ${data.raids.map(r => `
          <button type="button" class="raid-selector-btn ${r.id === raid.id ? 'active' : ''}" data-raid-id="${esc(r.id)}"
            style="padding:0.55rem 1rem;border-radius:8px;cursor:pointer;font-weight:700;font-size:0.86rem;border:1px solid ${r.id === raid.id ? '#f59e0b' : 'rgba(255,255,255,0.12)'};background:${r.id === raid.id ? 'rgba(245,158,11,0.18)' : 'rgba(15,23,42,0.85)'};color:${r.id === raid.id ? '#fde68a' : '#cbd5e1'};">
            🔥 ${esc(r.name)} (${r.size}m · ${r.bosses.length} ${r.bosses.length === 1 ? 'Boss' : 'Bosses'})
          </button>
        `).join('')}
      </div>

      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.75));border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:1rem 1.2rem;margin-bottom:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;">
          <div style="max-width:740px;">
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
              <h3 style="margin:0;color:#fde68a;font-size:1.25rem;">${esc(raid.name)}</h3>
              <span style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:0.12rem 0.45rem;border-radius:4px;font-size:0.7rem;font-weight:800;">LIVE NOW · DEC 9</span>
              <span style="background:rgba(59,130,246,0.15);color:#93c5fd;padding:0.12rem 0.45rem;border-radius:4px;font-size:0.72rem;font-weight:700;">${raid.size}-Player · ${esc(raid.lockout)}</span>
              <span style="background:rgba(239,68,68,0.15);color:#fca5a5;padding:0.12rem 0.45rem;border-radius:4px;font-size:0.72rem;font-weight:700;">No World Buffs</span>
            </div>
            <p style="margin:0 0 0.5rem;font-size:0.86rem;color:#cbd5e1;line-height:1.5;">${esc(raid.summary)}</p>
            <div style="font-size:0.79rem;color:#94a3b8;display:flex;flex-direction:column;gap:0.2rem;">
              <div><strong style="color:#e2e8f0;">📍 Location:</strong> ${esc(raid.zone)} &nbsp;|&nbsp; <strong style="color:#e2e8f0;">🏆 Rep:</strong> ${esc(raid.reputation)} &nbsp;|&nbsp; <strong style="color:#e2e8f0;">📦 Loot:</strong> ${esc(raid.ilvlRange)}</div>
              <div><strong style="color:#fbbf24;">🔑 Entry / Unlock:</strong> ${esc(raid.attunement)}</div>
            </div>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <a href="${esc(raid.wowheadLoot)}" target="_blank" rel="noopener noreferrer" style="padding:0.45rem 0.8rem;border-radius:6px;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.35);color:#7dd3fc;text-decoration:none;font-size:0.78rem;font-weight:700;">Wowhead Loot ↗</a>
            ${raid.id === 'hyjal-summit'
              ? '<a href="#guides/guide-hyjal-summit-boss-guide" style="padding:0.45rem 0.8rem;border-radius:6px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;text-decoration:none;font-size:0.78rem;font-weight:700;">13-Boss Guide &amp; Macros →</a>'
              : raid.id === 'barrow-deeps'
                ? '<a href="#guides/guide-barrow-deeps-boss-guide" style="padding:0.45rem 0.8rem;border-radius:6px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;text-decoration:none;font-size:0.78rem;font-weight:700;">Boss Guide &amp; Macros →</a>'
                : '<a href="#guides/guide-onyxia-encounter" style="padding:0.45rem 0.8rem;border-radius:6px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;text-decoration:none;font-size:0.78rem;font-weight:700;">Onyxia Boss Guide →</a>'}
            <a href="#guides/guide-tier1-barrow-deeps-hyjal-prep" style="padding:0.45rem 0.8rem;border-radius:6px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.35);color:#fde68a;text-decoration:none;font-size:0.78rem;font-weight:700;">Raid Prep Guide →</a>
          </div>
        </div>
        <div style="margin-top:0.7rem;padding:0.5rem 0.75rem;border-radius:7px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);font-size:0.78rem;color:#a7f3d0;line-height:1.45;">
          <strong>✅ LIVE Dec 14–18 Raid Updates:</strong> <strong>375+ Tier 1 items buffed</strong> to iLvl 68–72 (Dec 14), sweeping <strong>Dec 16 raid nerfs</strong> live (trash -15% HP, Onyxia -33% HP, Wild King -40% HP + <strong>22-slot Big Bauble Bag</strong> quest reward), and Barrow Deeps <strong>Secret Boss #9 Umbrinoth</strong> unlocked (explicitly unnerfed, iLvl 72–75 loot &amp; <em>Quel&apos;Shalla</em>)!
        </div>
      </div>

      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;margin-bottom:1rem;">
        <input type="search" id="codex-raids-search" aria-label="Search Tier 1 raid bosses or loot" placeholder="Search boss or item name (e.g. Vis'kag, Token, Staff)..." value="${esc(state.search)}"
          style="flex:1;min-width:220px;padding:0.5rem 0.75rem;border-radius:7px;background:#0f172a;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.85rem;">
        <select id="codex-raids-slot" aria-label="Filter raid loot by slot"
          style="padding:0.5rem 0.75rem;border-radius:7px;background:#0f172a;border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:0.84rem;">
          <option value="all" ${state.slotFilter === 'all' ? 'selected' : ''}>All Loot Slots</option>
          <option value="token" ${state.slotFilter === 'token' ? 'selected' : ''}>👑 Tier 1 Tokens Only</option>
          <option value="weapon" ${state.slotFilter === 'weapon' ? 'selected' : ''}>⚔️ Weapons &amp; Shields</option>
          <option value="trinket" ${state.slotFilter === 'trinket' ? 'selected' : ''}>✨ Trinkets</option>
          <option value="finger" ${state.slotFilter === 'finger' ? 'selected' : ''}>💍 Rings</option>
          <option value="neck" ${state.slotFilter === 'neck' ? 'selected' : ''}>📿 Necks</option>
          <option value="back" ${state.slotFilter === 'back' ? 'selected' : ''}>🧥 Cloaks</option>
          <option value="cloth" ${state.slotFilter === 'cloth' ? 'selected' : ''}>Cloth</option>
          <option value="leather" ${state.slotFilter === 'leather' ? 'selected' : ''}>Leather</option>
          <option value="mail" ${state.slotFilter === 'mail' ? 'selected' : ''}>Mail</option>
          <option value="plate" ${state.slotFilter === 'plate' ? 'selected' : ''}>Plate</option>
          <option value="relic" ${state.slotFilter === 'relic' ? 'selected' : ''}>Relics (Idol/Totem/Libram)</option>
        </select>
      </div>

      <div style="display:flex;flex-direction:column;gap:0.85rem;">
        ${bossCards || '<div style="padding:1.5rem;text-align:center;color:#94a3b8;">No matching bosses or drops in this raid.</div>'}
        ${trashSection}
      </div>
    `;
  }

  function renderTokensView(data) {
    const tm = data.tokenMatrix;
    const leg = data.legendary;
    return `
      <div style="background:#0f172a;border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:1.1rem;margin-bottom:1rem;">
        <h3 style="margin:0 0 0.4rem;color:#fde68a;font-size:1.15rem;">👑 Tier 1 Token Redemption — ${esc(tm.redemptionNpc.name)}</h3>
        <p style="margin:0 0 0.75rem;font-size:0.84rem;color:#cbd5e1;">
          <strong>Location:</strong> ${esc(tm.redemptionNpc.zone)} (NPC #${tm.redemptionNpc.npcId}). ${esc(tm.redemptionNpc.note)}
        </p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.65rem;margin-bottom:1rem;">
          ${tm.groups.map(g => `
            <div style="background:rgba(255,255,255,0.03);border:1px solid ${g.color}55;border-radius:8px;padding:0.7rem;">
              <div style="color:${g.color};font-weight:800;font-size:0.95rem;margin-bottom:0.2rem;">${esc(g.name)} Token</div>
              <div style="color:#e2e8f0;font-size:0.84rem;font-weight:600;">${g.classes.map(esc).join(' · ')}</div>
            </div>
          `).join('')}
        </div>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem;">
            <thead>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.12);text-align:left;color:#94a3b8;">
                <th style="padding:0.55rem;">Slot</th>
                <th style="padding:0.55rem;">Boss &amp; Raid</th>
                <th style="padding:0.55rem;">Harbinger (War/Sha/Lock)</th>
                <th style="padding:0.55rem;">Sentinel (Pal/Rog/Pri)</th>
                <th style="padding:0.55rem;">Warden (Hun/Mag/Dru)</th>
                <th style="padding:0.55rem;">Dungeon Redemption Materials</th>
              </tr>
            </thead>
            <tbody>
              ${tm.slots.map(s => `
                <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
                  <td style="padding:0.6rem;font-weight:800;color:#fde68a;">${esc(s.slot)}</td>
                  <td style="padding:0.6rem;color:#f8fafc;"><strong>${esc(s.boss)}</strong><div style="font-size:0.72rem;color:#94a3b8;">${esc(s.raid)}</div></td>
                  ${['harbinger', 'sentinel', 'warden'].map(g => {
                    const tid = s.tokens[g];
                    return `<td style="padding:0.6rem;">${tid > 0
                      ? `<a href="https://www.wowhead.com/forever/item=${tid}" target="_blank" rel="noopener noreferrer" style="color:#c084fc;font-weight:600;text-decoration:none;">Item #${tid} ↗</a>`
                      : '<span style="color:#64748b;">TBA</span>'}</td>`;
                  }).join('')}
                  <td style="padding:0.6rem;color:#cbd5e1;">
                    ${s.dungeonReqs.length > 0
                      ? `<div style="font-weight:700;color:#38bdf8;font-size:0.75rem;margin-bottom:0.2rem;">Quest: ${esc(s.questName)}</div>` +
                        s.dungeonReqs.map(d => `<div>• <a href="https://www.wowhead.com/forever/item=${d.id}" target="_blank" rel="noopener noreferrer" style="color:#facc15;text-decoration:none;">${esc(d.name)}</a> <span style="color:#94a3b8;font-size:0.73rem;">(${esc(d.source)})</span></div>`).join('')
                      : '<span style="color:#64748b;">Redemption quest details pending discovery</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="background:linear-gradient(135deg,rgba(124,45,18,0.28),rgba(15,23,42,0.92));border:1px solid rgba(249,115,22,0.45);border-radius:10px;padding:1.1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.4rem;">
          <h3 style="margin:0;color:#fb923c;font-size:1.1rem;">🌟 Healer Legendary — <a href="https://www.wowhead.com/forever/item=${leg.id}" target="_blank" rel="noopener noreferrer" style="color:#fb923c;text-decoration:none;">${esc(leg.name)}</a></h3>
          <a href="#guides/guide-taldramir-legendary" style="padding:0.35rem 0.7rem;border-radius:6px;background:rgba(249,115,22,0.2);border:1px solid rgba(249,115,22,0.45);color:#fdba74;text-decoration:none;font-size:0.78rem;font-weight:700;">Full 7-Part Walkthrough →</a>
        </div>
        <div style="font-size:0.84rem;color:#e2e8f0;margin-bottom:0.35rem;"><strong>Eligible Classes:</strong> ${leg.classes.map(esc).join(', ')} (iLvl ${leg.ilvl})</div>
        <div style="font-size:0.82rem;color:#fde68a;margin-bottom:0.35rem;">${esc(leg.stats)}</div>
        <div style="font-size:0.78rem;color:#94a3b8;"><strong>Stage 1 Drop:</strong> ${esc(leg.stage1Boss)} &nbsp;→&nbsp; <strong>Awakening Finale:</strong> ${esc(leg.finalBoss)}</div>
      </div>
    `;
  }

  function renderSetsView(data) {
    const classes = ['all', ...new Set(data.tier1Sets.map(s => s.className))];
    const filtered = data.tier1Sets.filter(s => state.classFilter === 'all' || s.className === state.classFilter);

    return `
      <div style="background:#0f172a;border:1px solid rgba(56,189,248,0.3);border-radius:10px;padding:0.9rem 1.1rem;margin-bottom:1rem;font-size:0.83rem;color:#cbd5e1;line-height:1.5;">
        <strong style="color:#7dd3fc;">💡 Forever Tier 1 5-of-6 Flex Slot Rule (Dec 10 + Dec 14 Overhaul):</strong>
        Every Tier 1 set has <strong>6 pieces</strong> (Head, Shoulder, Chest, Hands, Legs, Feet) with bonuses at <strong>2pc, 3pc, 4pc, and 5pc</strong>.
        On <strong>December 10</strong>, 11 DPS sets gained a <strong>second 4-piece bonus</strong> (+24 AP or +14 Spell Power); on <strong>December 14</strong>, Tier 1 pieces were upgraded to <strong>iLvl 68 (Head), iLvl 70 (Shoulders/Hands/Boots), and iLvl 72 (Chest/Legs)</strong> with rebalanced stats. Pick 5 pieces for the 5pc capstone while keeping your strongest off-piece in your 6th slot.
      </div>

      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:1rem;">
        ${classes.map(c => `
          <button type="button" class="raid-set-class-btn" data-cls="${esc(c)}"
            style="padding:0.38rem 0.75rem;border-radius:6px;cursor:pointer;font-size:0.8rem;font-weight:700;border:1px solid ${state.classFilter === c ? '#38bdf8' : 'rgba(255,255,255,0.12)'};background:${state.classFilter === c ? 'rgba(56,189,248,0.2)' : 'rgba(15,23,42,0.8)'};color:${state.classFilter === c ? '#bae6fd' : '#cbd5e1'};">
            ${c === 'all' ? 'All 18 Tier 1 Sets' : esc(c)}
          </button>
        `).join('')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:0.9rem;">
        ${filtered.map(s => `
          <div style="background:#0f172a;border:1px solid ${s.hasDouble4pc ? 'rgba(245,158,11,0.38)' : 'rgba(255,255,255,0.1)'};border-radius:10px;padding:1rem;display:flex;flex-direction:column;gap:0.65rem;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div>
                <h4 style="margin:0;color:#f8fafc;font-size:1rem;">${esc(s.name)}</h4>
                <div style="font-size:0.76rem;color:#94a3b8;margin-top:0.15rem;">
                  <strong style="color:#e2e8f0;">${esc(s.className)}</strong> · ${esc(s.spec)} · Token: <span style="color:#fbbf24;text-transform:capitalize;font-weight:700;">${esc(s.tokenGroup)}</span>
                </div>
              </div>
              ${s.hasDouble4pc ? '<span style="background:rgba(245,158,11,0.2);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);padding:0.12rem 0.4rem;border-radius:4px;font-size:0.66rem;font-weight:800;white-space:nowrap;">2× 4PC BONUS</span>' : ''}
            </div>

            <div style="display:flex;flex-direction:column;gap:0.3rem;">
              ${s.pieces.map(p => {
                const tipIdx = registerTooltipItem({
                  id: p.itemId,
                  name: p.name,
                  quality: p.quality || 4,
                  ilvl: p.ilvl || 65,
                  icon: p.icon,
                  slot: p.slotName,
                  stats: p.stats || '',
                  lines: p.lines || [],
                  buffedDec14: !!p.buffedDec14,
                  source: `${s.name} (${s.className} · ${s.spec})`
                });
                return `
                <a class="codex-hover-item-card" data-raid-tip-idx="${tipIdx}" href="https://www.wowhead.com/forever/item=${p.itemId}" target="_blank" rel="noopener noreferrer"
                   style="display:flex;align-items:center;justify-content:space-between;gap:0.45rem;padding:0.25rem 0.45rem;border-radius:5px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);text-decoration:none;transition:border-color 0.15s ease;">
                  <div style="min-width:0;">
                    <div style="font-size:0.74rem;color:#c084fc;font-weight:700;"><span style="color:#94a3b8;font-weight:500;font-size:0.68rem;">${esc(p.slotName)}</span> ${esc(p.name)}</div>
                    ${p.stats ? `<div style="font-size:0.68rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px;">${esc(p.stats)}</div>` : ''}
                  </div>
                  <span style="font-size:0.67rem;font-weight:700;color:${(p.ilvl || 65) >= 72 ? '#fbbf24' : ((p.ilvl || 65) >= 68 ? '#34d399' : '#64748b')};white-space:nowrap;">iLvl ${p.ilvl || 65}</span>
                </a>`;
              }).join('')}
            </div>

            <div style="border-top:1px solid rgba(255,255,255,0.07);padding-top:0.55rem;display:flex;flex-direction:column;gap:0.28rem;">
              ${s.bonuses.map(b => `
                <div style="font-size:0.78rem;line-height:1.4;color:#4ade80;">
                  <strong style="color:#86efac;">(${b.pieces}) Set:</strong> ${esc(b.text)}
                </div>
              `).join('')}
            </div>

            <div style="background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.22);border-radius:6px;padding:0.45rem 0.6rem;font-size:0.75rem;color:#bae6fd;">
              <strong>🎯 Flex Off-Piece Pick:</strong> ${esc(s.flexSlotAdvice)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function render() {
    const mount = document.getElementById('codex-raids-mount');
    if (!mount) return;
    const data = window.WOW_TIER1_RAIDS_DATA;
    if (!data) {
      mount.innerHTML = '<div style="padding:1.5rem;color:#94a3b8;">Loading Tier 1 Raids dataset…</div>';
      if (window.WOW_DATA_LOADER) {
        window.WOW_DATA_LOADER.ensure('tier1Raids').then(render).catch(() => {});
      }
      return;
    }

    tooltipRegistry = [];

    mount.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;color:#f8fafc;font-size:1.3rem;">🔥 Tier 1 Raid Hub, Loot Matrix &amp; Set Breakpoints</h3>
          <p style="margin:0.2rem 0 0;font-size:0.84rem;color:#94a3b8;">
            Build ${esc(data.meta.build)} · ${data.meta.totalRaids} Live Raids · ${data.meta.totalBosses} Bosses · ${data.meta.totalLootItems} Verified Drops · ${data.meta.totalTier1Sets} Tier 1 Class Sets
          </p>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          ${[
            ['bosses', '⚔️ Bosses & Loot Tables'],
            ['tokens', '👑 Token Drops & Redemption'],
            ['sets', '🛡️ 18 Tier 1 Sets (4pc / 5pc)'],
            ['resistance', '🐉 World Bosses & Resistance Gear']
          ].map(([k, lbl]) => `
            <button type="button" class="codex-raid-view-btn" data-view="${k}"
              style="padding:0.45rem 0.85rem;border-radius:7px;cursor:pointer;font-size:0.82rem;font-weight:700;border:1px solid ${state.view === k ? '#f59e0b' : 'rgba(255,255,255,0.14)'};background:${state.view === k ? 'rgba(245,158,11,0.2)' : 'rgba(15,23,42,0.85)'};color:${state.view === k ? '#fde68a' : '#cbd5e1'};">
              ${lbl}
            </button>
          `).join('')}
        </div>
      </div>
      ${state.view === 'bosses'
        ? renderBossesView(data)
        : state.view === 'tokens'
          ? renderTokensView(data)
          : state.view === 'sets'
            ? renderSetsView(data)
            : (window.WOW_CODEX_RESISTANCE ? window.WOW_CODEX_RESISTANCE.renderHtml() : '')}
    `;

    mount.querySelectorAll('.codex-raid-view-btn').forEach(btn => {
      btn.addEventListener('click', () => { state.view = btn.dataset.view; render(); });
    });
    if (state.view === 'resistance' && window.WOW_CODEX_RESISTANCE) {
      window.WOW_CODEX_RESISTANCE.bindEvents(mount, render);
    }
    mount.querySelectorAll('.raid-selector-btn').forEach(btn => {
      btn.addEventListener('click', () => { state.raidId = btn.dataset.raidId; render(); });
    });
    mount.querySelectorAll('.raid-set-class-btn').forEach(btn => {
      btn.addEventListener('click', () => { state.classFilter = btn.dataset.cls; render(); });
    });
    const searchEl = document.getElementById('codex-raids-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById('codex-raids-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    const slotEl = document.getElementById('codex-raids-slot');
    if (slotEl) {
      slotEl.addEventListener('change', (e) => { state.slotFilter = e.target.value; render(); });
    }
    mount.querySelectorAll('[data-raid-tip-idx]').forEach(el => {
      const tipItem = tooltipRegistry[Number(el.dataset.raidTipIdx)];
      if (!tipItem || typeof window.showRichItemTooltip !== 'function') return;
      el.addEventListener('mouseenter', e => window.showRichItemTooltip(e, tipItem));
      el.addEventListener('mousemove', e => window.moveRichItemTooltip(e));
      el.addEventListener('mouseleave', () => window.hideRichItemTooltip());
      el.addEventListener('focus', e => window.showRichItemTooltip(e, tipItem));
      el.addEventListener('blur', () => window.hideRichItemTooltip());
    });
  }

  window.initCodexRaids = function () {
    if ((window.location.hash || '').toLowerCase().includes('/resistance')) {
      state.view = 'resistance';
    }
    render();
  };
})();
