/**
 * World of Warcraft: Forever — Interactive BiS Live Gear Stat & Resistance Calculator
 * Parses equipped paper-doll items (including custom user overrides and active faction)
 * into real-time Primary Stats, Hit/Crit/SP/AP/Defense totals, Cap Indicators, and
 * 5-School Raid Resistance Totals (Fire / Nature / Frost / Shadow / Arcane).
 */
(function () {
  'use strict';

  const escapeHtml = window.escapeHtml || (s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const DOLL_SLOTS = [
    'head', 'neck', 'shoulder', 'back', 'chest', 'wrist',
    'hands', 'waist', 'legs', 'feet', 'finger1', 'finger2',
    'trinket1', 'trinket2', 'mainHand', 'offHand', 'ranged'
  ];

  function resolveEquippedItems(spec, state) {
    if (!spec) return { items: [], customCount: 0 };
    const faction = (state && state.faction) || 'horde';
    const classId = (state && state.classId) || '';
    const specId = (state && state.specId) || '';
    const custom = (state && state.customEquipped) || {};
    const doll = (spec.doll && (spec.doll[faction] || spec.doll.alliance || spec.doll.horde)) || {};

    const items = [];
    let customCount = 0;

    for (const slotKey of DOLL_SLOTS) {
      let equipped = null;
      const customKey = `${classId}_${specId}_${slotKey}`;
      if (custom[customKey]) {
        equipped = custom[customKey];
        customCount++;
      } else if (slotKey === 'finger1' && custom[`${classId}_${specId}_finger`]) {
        equipped = custom[`${classId}_${specId}_finger`];
        customCount++;
      } else if (slotKey === 'trinket1' && custom[`${classId}_${specId}_trinket`]) {
        equipped = custom[`${classId}_${specId}_trinket`];
        customCount++;
      }

      if (!equipped) {
        if (slotKey === 'finger1') equipped = doll.finger1 || doll.finger || spec.gear?.finger1;
        else if (slotKey === 'finger2') {
          equipped = doll.finger2 || spec.gear?.finger2;
          if (!equipped) {
            const fSlot = spec.slots?.find(s => s.slotId === 'finger');
            if (fSlot && fSlot.items && fSlot.items.length > 1) equipped = fSlot.items[1];
          }
        } else if (slotKey === 'trinket1') equipped = doll.trinket1 || doll.trinket || spec.gear?.trinket1;
        else if (slotKey === 'trinket2') {
          equipped = doll.trinket2 || spec.gear?.trinket2;
          if (!equipped) {
            const tSlot = spec.slots?.find(s => s.slotId === 'trinket');
            if (tSlot && tSlot.items && tSlot.items.length > 1) equipped = tSlot.items[1];
          }
        } else if (slotKey === 'mainHand') {
          equipped = doll.mainHand || doll['two-hand'] || doll['one-hand'] || spec.gear?.twoHand || spec.gear?.mainHand;
        } else if (slotKey === 'offHand') {
          equipped = doll.offHand || spec.gear?.offHand;
        } else if (doll[slotKey] && doll[slotKey].name) {
          equipped = doll[slotKey];
        }
      }

      if (!equipped && spec.slots) {
        const matched = spec.slots.find(s => s.slotId === slotKey);
        if (matched && matched.items && matched.items.length > 0) equipped = matched.items[0];
      }

      if (!equipped || !equipped.name) continue;

      let fullItem = null;
      if (spec.slots) {
        for (const sl of spec.slots) {
          const found = (sl.items || []).find(i => (equipped.tipId && i.tipId === equipped.tipId) || i.name === equipped.name);
          if (found) { fullItem = found; break; }
        }
      }
      items.push({ slotKey, item: fullItem ? { ...equipped, ...fullItem, enchant: equipped.enchant || fullItem.enchant } : equipped });
    }
    return { items, customCount };
  }

  function parseItemStats(item, totals) {
    if (!item) return;
    const rawLines = Array.isArray(item.lines) && item.lines.length > 2 ? item.lines : null;

    if (rawLines) {
      for (const line of rawLines) {
        const s = String(line || '').trim();
        if (!s || /^Set:/i.test(s) || /^Sell Price/i.test(s)) continue;

        let m;
        if ((m = s.match(/^(\d+)\s+Armor$/i))) { totals.armor += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Armor$/i))) { totals.armor += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Strength$/i))) { totals.str += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Agility$/i))) { totals.agi += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Stamina$/i))) { totals.sta += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Intellect$/i))) { totals.int += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+Spirit$/i))) { totals.spi += Number(m[1]); continue; }
        if ((m = s.match(/^\+(\d+)\s+All Stats$/i))) {
          const v = Number(m[1]);
          totals.str += v; totals.agi += v; totals.sta += v; totals.int += v; totals.spi += v;
          continue;
        }
        if ((m = s.match(/^\+(\d+)\s+(Fire|Nature|Frost|Shadow|Arcane)\s+Resistance$/i))) {
          totals.res[m[2].toLowerCase()] += Number(m[1]);
          continue;
        }
        if ((m = s.match(/^\+(\d+)\s+All\s+Resistances?$/i))) {
          const v = Number(m[1]);
          totals.res.fire += v; totals.res.nature += v; totals.res.frost += v; totals.res.shadow += v; totals.res.arcane += v;
          continue;
        }
        if ((m = s.match(/^\+(\d+)\s+Attack Power$/i)) || (m = s.match(/Increases attack power by (\d+)/i))) {
          totals.ap += Number(m[1]); continue;
        }
        if ((m = s.match(/Increases ranged attack power by (\d+)/i))) {
          totals.rap += Number(m[1]); continue;
        }
        if ((m = s.match(/Improves your chance to hit with spells by ([\d.]+)%/i))) {
          totals.spellHit += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/Improves your chance to hit by ([\d.]+)%/i))) {
          totals.hit += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/Improves your chance to get a critical strike with spells by ([\d.]+)%/i))) {
          totals.spellCrit += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/Improves your chance to get a critical strike by ([\d.]+)%/i))) {
          totals.crit += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/^\+(\d+)\s+Spell Power$/i))) {
          const v = Number(m[1]);
          totals.sp += v; totals.heal += v; continue;
        }
        if ((m = s.match(/^\+(\d+)\s+Healing$/i))) {
          totals.heal += Number(m[1]); continue;
        }
        if ((m = s.match(/^\+(\d+)\s+Critical Strike$/i))) {
          totals.crit += Number(m[1]) / 14; continue;
        }
        if ((m = s.match(/^\+(\d+)\s+Hit(?: Rating)?$/i))) {
          totals.hit += Number(m[1]) / 10; continue;
        }
        if ((m = s.match(/Increases healing done by up to (\d+) and damage done by up to (\d+)/i))) {
          totals.heal += Number(m[1]);
          totals.sp += Number(m[2]);
          continue;
        }
        if ((m = s.match(/Increases damage and healing done by magical spells and effects by up to (\d+)/i))) {
          const v = Number(m[1]);
          totals.sp += v; totals.heal += v; continue;
        }
        if ((m = s.match(/Increases healing done by spells and effects by up to (\d+)/i))) {
          totals.heal += Number(m[1]); continue;
        }
        if ((m = s.match(/Increases damage done by (?:Fire|Frost|Shadow|Arcane|Nature) spells and effects by up to (\d+)/i))) {
          totals.sp += Number(m[1]); continue;
        }
        if ((m = s.match(/Restores (\d+) mana per 5 sec/i))) {
          totals.mp5 += Number(m[1]); continue;
        }
        if ((m = s.match(/Increased Defense \+(\d+)/i))) {
          totals.def += Number(m[1]); continue;
        }
        if ((m = s.match(/Increases your chance to dodge an attack by ([\d.]+)%/i))) {
          totals.dodge += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/Increases your chance to parry an attack by ([\d.]+)%/i))) {
          totals.parry += parseFloat(m[1]); continue;
        }
        if ((m = s.match(/Increases the block value of your shield by (\d+)/i))) {
          totals.blockVal += Number(m[1]); continue;
        }
        // Compact summary line inside lines (e.g., "+14 Crit · +26 AP")
        if (s.includes('·')) {
          parseCompactSummary(s, totals);
        }
      }
    } else if (item.stats) {
      parseCompactSummary(item.stats, totals);
    }

    // Lightly parse explicit stat enchants when listed on item
    if (item.enchant) {
      const e = String(item.enchant);
      let m;
      if ((m = e.match(/\+(\d+)\s+(Fire|Nature|Frost|Shadow|Arcane)\s+Res/i))) totals.res[m[2].toLowerCase()] += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+All\s+Res/i))) {
        const v = Number(m[1]);
        totals.res.fire += v; totals.res.nature += v; totals.res.frost += v; totals.res.shadow += v; totals.res.arcane += v;
      }
      if ((m = e.match(/\+(\d+)\s+Spell\s*(?:Power|Dmg|Damage)/i))) totals.sp += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Heal/i))) totals.heal += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Defense/i))) totals.def += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Agility/i))) totals.agi += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Strength/i))) totals.str += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Stamina/i))) totals.sta += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+Intellect/i))) totals.int += Number(m[1]);
      if ((m = e.match(/\+(\d+)\s+All\s+Stats/i))) {
        const v = Number(m[1]);
        totals.str += v; totals.agi += v; totals.sta += v; totals.int += v; totals.spi += v;
      }
    }
  }

  function parseCompactSummary(str, totals) {
    const raw = String(str || '');
    const hasExplicitHeal = /\+\d+\s+(?:Heal|Healing|BH)\b/i.test(raw);
    const parts = raw.split(/·|,/).map(x => x.trim()).filter(Boolean);
    for (const p of parts) {
      let m;
      if ((m = p.match(/^(\d+)\s+Armor$/i))) totals.armor += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Str(?:ength)?$/i))) totals.str += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Agi(?:lity)?$/i))) totals.agi += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Sta(?:mina)?$/i))) totals.sta += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Int(?:ellect)?$/i))) totals.int += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Spi(?:rit)?$/i))) totals.spi += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+AP$/i))) totals.ap += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+RAP$/i))) totals.rap += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+(?:SP|Spell Power|Spell)$/i))) {
        const v = Number(m[1]);
        totals.sp += v;
        if (!hasExplicitHeal) totals.heal += v;
      }
      else if ((m = p.match(/^\+(\d+)\s+(?:Heal|Healing|BH)$/i))) totals.heal += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+MP5$/i))) totals.mp5 += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Def(?:ense)?$/i))) totals.def += Number(m[1]);
      else if ((m = p.match(/^\+([\d.]+)%\s+Spell Hit$/i))) totals.spellHit += parseFloat(m[1]);
      else if ((m = p.match(/^\+([\d.]+)%\s+Hit$/i))) totals.hit += parseFloat(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Hit$/i))) totals.hit += Number(m[1]) / 10;
      else if ((m = p.match(/^\+([\d.]+)%\s+Spell Crit$/i))) totals.spellCrit += parseFloat(m[1]);
      else if ((m = p.match(/^\+([\d.]+)%\s+Crit$/i))) totals.crit += parseFloat(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+Crit$/i))) totals.crit += Number(m[1]) / 14;
      else if ((m = p.match(/^\+(\d+)\s+(Fire|Nature|Frost|Shadow|Arcane)\s+Res/i))) totals.res[m[2].toLowerCase()] += Number(m[1]);
      else if ((m = p.match(/^\+(\d+)\s+All\s+Res/i))) {
        const v = Number(m[1]);
        totals.res.fire += v; totals.res.nature += v; totals.res.frost += v; totals.res.shadow += v; totals.res.arcane += v;
      }
    }
  }

  function computeEquippedTotals(spec, state) {
    const totals = {
      slotsEquipped: 0,
      customCount: 0,
      armor: 0, str: 0, agi: 0, sta: 0, int: 0, spi: 0,
      ap: 0, rap: 0, sp: 0, heal: 0, mp5: 0,
      hit: 0, spellHit: 0, crit: 0, spellCrit: 0,
      def: 0, dodge: 0, parry: 0, blockVal: 0,
      res: { fire: 0, nature: 0, frost: 0, shadow: 0, arcane: 0 }
    };
    const { items, customCount } = resolveEquippedItems(spec, state);
    totals.slotsEquipped = items.length;
    totals.customCount = customCount;
    for (const entry of items) {
      parseItemStats(entry.item, totals);
    }
    return totals;
  }

  function detectRoleType(spec, cls) {
    const roleText = `${spec?.role || ''} ${spec?.name || ''} ${cls?.id || ''}`.toLowerCase();
    if (/tank|prot|bear|guardian/.test(roleText)) return 'tank';
    if (/heal|holy|restoration|discipline/.test(roleText)) return 'healer';
    if (/mage|warlock|shadow|balance|elemental|arcane|fire|frost|affliction|demonology|destruction/.test(roleText)) return 'caster';
    if (/hunter|marks|beast|survival/.test(roleText)) return 'ranged';
    return 'melee';
  }

  function renderLiveStatSummaryCard(spec, cls) {
    const state = window.currentBiSState || {};
    const t = computeEquippedTotals(spec, state);
    const role = detectRoleType(spec, cls);
    const factionLabel = state.faction === 'alliance' ? 'Alliance' : 'Horde';

    // Cap progress bar per role
    let capHtml = '';
    if (role === 'melee' || role === 'ranged') {
      const target = role === 'ranged' ? 9 : 6;
      const pct = Math.min(100, Math.round((t.hit / target) * 100));
      const met = t.hit >= target;
      capHtml = `
        <div style="margin-top:0.55rem;padding:0.45rem 0.6rem;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid ${met ? 'rgba(52,211,153,0.4)' : 'rgba(251,191,36,0.35)'};">
          <div style="display:flex;justify-content:space-between;font-size:0.74rem;margin-bottom:0.25rem;">
            <span style="color:#cbd5e1;font-weight:700;">🎯 ${role === 'ranged' ? 'Ranged Hit vs Boss Cap' : 'Melee Hit vs 305 Skill Cap'}</span>
            <strong style="color:${met ? '#34d399' : '#fbbf24'};">${t.hit.toFixed(1)}% / ${target}% ${met ? '✓ Met' : '(Gear Only)'}</strong>
          </div>
          <div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${met ? '#10b981' : '#f59e0b'};border-radius:99px;"></div>
          </div>
        </div>
      `;
    } else if (role === 'caster') {
      const effSpellHit = t.spellHit + t.hit;
      const target = 16;
      const pct = Math.min(100, Math.round((effSpellHit / target) * 100));
      const met = effSpellHit >= target;
      capHtml = `
        <div style="margin-top:0.55rem;padding:0.45rem 0.6rem;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid ${met ? 'rgba(52,211,153,0.4)' : 'rgba(56,189,248,0.35)'};">
          <div style="display:flex;justify-content:space-between;font-size:0.74rem;margin-bottom:0.25rem;">
            <span style="color:#cbd5e1;font-weight:700;">🎯 Spell Hit vs 16% Boss Cap</span>
            <strong style="color:${met ? '#34d399' : '#38bdf8'};">${effSpellHit.toFixed(1)}% / 16% ${met ? '✓ Met' : '(+Talents)'}</strong>
          </div>
          <div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${met ? '#10b981' : '#38bdf8'};border-radius:99px;"></div>
          </div>
        </div>
      `;
    } else if (role === 'tank') {
      const totalDef = 300 + t.def;
      const pct = Math.min(100, Math.round((t.def / 140) * 100));
      const met = totalDef >= 440;
      capHtml = `
        <div style="margin-top:0.55rem;padding:0.45rem 0.6rem;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid ${met ? 'rgba(52,211,153,0.4)' : 'rgba(251,191,36,0.35)'};">
          <div style="display:flex;justify-content:space-between;font-size:0.74rem;margin-bottom:0.25rem;">
            <span style="color:#cbd5e1;font-weight:700;">🛡️ Defense vs 440 Uncrittable</span>
            <strong style="color:${met ? '#34d399' : '#fbbf24'};">${totalDef} (+${t.def} Gear) / 440</strong>
          </div>
          <div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${met ? '#10b981' : '#f59e0b'};border-radius:99px;"></div>
          </div>
        </div>
      `;
    }

    // Role-focused primary chips
    const roleChips = [];
    if (role === 'tank') {
      roleChips.push(['Armor', t.armor.toLocaleString(), '#94a3b8']);
      roleChips.push(['Defense', `+${t.def}`, '#fbbf24']);
      roleChips.push(['Dodge / Parry', `${t.dodge.toFixed(1)}% / ${t.parry.toFixed(1)}%`, '#38bdf8']);
      roleChips.push(['Hit / Block', `${t.hit.toFixed(1)}% / +${t.blockVal}`, '#34d399']);
    } else if (role === 'healer') {
      const effCrit = t.spellCrit + t.crit;
      roleChips.push(['Healing Power', `+${t.heal}`, '#34d399']);
      roleChips.push(['MP5', `+${t.mp5}`, '#38bdf8']);
      roleChips.push(['Spell Crit', `+${effCrit.toFixed(1)}%`, '#c084fc']);
      roleChips.push(['Int / Spi', `+${t.int} / +${t.spi}`, '#93c5fd']);
    } else if (role === 'caster') {
      const effHit = t.spellHit + t.hit;
      const effCrit = t.spellCrit + t.crit;
      roleChips.push(['Spell Power', `+${t.sp}`, '#c084fc']);
      roleChips.push(['Spell Hit', `+${effHit.toFixed(1)}%`, '#38bdf8']);
      roleChips.push(['Spell Crit', `+${effCrit.toFixed(1)}%`, '#fbbf24']);
      roleChips.push(['Int / MP5', `+${t.int} / +${t.mp5}`, '#93c5fd']);
    } else {
      const effAp = role === 'ranged' ? (t.ap + t.rap) : t.ap;
      roleChips.push([role === 'ranged' ? 'Ranged AP' : 'Attack Power', `+${effAp}`, '#fb923c']);
      roleChips.push(['Hit %', `+${t.hit.toFixed(1)}%`, '#38bdf8']);
      roleChips.push(['Crit %', `+${t.crit.toFixed(1)}%`, '#fbbf24']);
      roleChips.push(['Armor', t.armor.toLocaleString(), '#94a3b8']);
    }

    const primaryStats = [
      ['Str', t.str], ['Agi', t.agi], ['Sta', t.sta], ['Int', t.int], ['Spi', t.spi]
    ];

    const schools = [
      { key: 'fire', label: 'Fire', icon: '🔥', color: '#f97316', raid: 'Onyxia' },
      { key: 'nature', label: 'Nature', icon: '🌿', color: '#22c55e', raid: 'Hyjal' },
      { key: 'frost', label: 'Frost', icon: '❄️', color: '#38bdf8', raid: 'Barrow / Anara' },
      { key: 'shadow', label: 'Shadow', icon: '🟣', color: '#a855f7', raid: 'Kathris / Kazzak' },
      { key: 'arcane', label: 'Arcane', icon: '✨', color: '#e879f9', raid: 'Amethrax / Anara' }
    ];

    return `
      <div class="bis-stats-card bis-live-totals-card">
        <div class="bis-card-title-row">
          <h4><span>⚡</span> Live Equipped Stat Totals</h4>
          <span class="bis-points-badge" style="font-size:0.7rem;">${t.slotsEquipped}/17 Slots${t.customCount > 0 ? ` · ${t.customCount} Custom` : ''} · ${escapeHtml(factionLabel)}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.4rem;margin-top:0.45rem;">
          ${roleChips.map(([lbl, val, col]) => `
            <div style="padding:0.42rem 0.55rem;border-radius:6px;background:rgba(15,23,42,0.72);border:1px solid rgba(255,255,255,0.07);">
              <div style="font-size:0.68rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(lbl)}</div>
              <div style="font-size:0.96rem;font-weight:800;color:${col};">${escapeHtml(val)}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0.3rem;margin-top:0.45rem;text-align:center;">
          ${primaryStats.map(([lbl, val]) => `
            <div style="padding:0.3rem 0.2rem;border-radius:5px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);">
              <div style="font-size:0.65rem;color:#94a3b8;font-weight:700;">${lbl}</div>
              <div style="font-size:0.82rem;font-weight:800;color:#e2e8f0;">+${val}</div>
            </div>
          `).join('')}
        </div>

        ${capHtml}

        <div style="margin-top:0.6rem;padding-top:0.55rem;border-top:1px solid rgba(255,255,255,0.08);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
            <span style="font-size:0.72rem;font-weight:700;color:#cbd5e1;">🛡️ Gear Resistances (5 Schools)</span>
            <a href="#codex/raids/resistance" style="font-size:0.7rem;color:#7dd3fc;text-decoration:none;font-weight:700;">Resistance Gear Lookup →</a>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0.28rem;text-align:center;">
            ${schools.map(sc => {
              const v = t.res[sc.key] || 0;
              return `
                <div title="${sc.label} Resistance (key for ${sc.raid})" style="padding:0.28rem 0.15rem;border-radius:5px;background:${v > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.5)'};border:1px solid ${v > 0 ? sc.color + '66' : 'rgba(255,255,255,0.06)'};">
                  <div style="font-size:0.74rem;">${sc.icon}</div>
                  <div style="font-size:0.78rem;font-weight:800;color:${v > 0 ? sc.color : '#64748b'};">+${v}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <p class="bis-stat-disclaimer" style="margin-top:0.45rem;">Summed live from equipped paper-doll gear + enchants (excl. base character stats, talents &amp; set bonuses). Click any slot to swap an alternative and watch totals update.</p>
      </div>
    `;
  }

  window.WOW_BIS_STATS = {
    computeEquippedTotals,
    renderLiveStatSummaryCard
  };
})();
