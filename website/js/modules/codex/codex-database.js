/**
 * World of Warcraft: Forever - Complete Item Database (23,975 Items)
 * Interactive search, category/slot/rarity/class/level/dungeon filtering,
 * vendor/AH price display, and boss drop source attribution.
 */
(function () {
  'use strict';

  const BIND_MAP = { 0: '', 1: 'BoP', 2: 'BoE', 3: 'BoU', 4: 'BoP', 5: 'BoP' };
  const Q_COLORS = {
    0: '#9d9d9d',
    1: '#f8fafc',
    2: '#1eff00',
    3: '#0070dd',
    4: '#a335ee',
    5: '#ff8000'
  };
  const Q_NAMES = ['Poor', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
  const ALIAS = { intellect: 'int', strength: 'str', agility: 'agi', stamina: 'sta', spirit: 'spi' };
  const COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
  const PRESETS = {
    consumables: { label: '🧪 Raid Consumables', patch: { cat: 'consumable', onlyAH: true, minLvl: 45, maxLvl: 60, sort: 'ah', dir: -1 } },
    trade: { label: '🌿 Herbs & Trade Goods', patch: { cat: 'trade', onlyAH: true, sort: 'trend_down', dir: -1 } },
    enchanting: { label: '✨ Enchanting Mats', patch: { cat: 'trade:enchanting', onlyAH: true, sort: 'ah', dir: -1 } },
    boe60: { label: '💎 Lv 50–60 BoE Epics', patch: { bind: 'BoE', minQuality: 4, minLvl: 50, maxLvl: 60, onlyAH: true, sort: 'ah', dir: -1 } },
    new_boe: { label: '✦ New Forever BoEs', patch: { onlyNew: true, bind: 'BoE', onlyAH: true, sort: 'ah', dir: -1 } },
    twink: { label: '⚔️ Twink 19–39 BoEs', patch: { bind: 'BoE', minQuality: 3, minLvl: 15, maxLvl: 39, onlyAH: true, sort: 'ah', dir: -1 } },
    snipes: { label: '⚡ Instant Snipes', patch: { onlySnipes: true, onlyAH: true, sort: 'snipe', dir: -1 } }
  };

  let state = {
    q: '',
    cat: 'all',
    cls: -1,
    minQuality: 0,
    bind: '',
    inst: '',
    onlyNew: false,
    onlyDrops: false,
    onlySets: false,
    onlyAH: false,
    onlyFlips: false,
    onlyDeals: false,
    onlySnipes: false,
    onlyWatch: false,
    preset: '',
    minLvl: 1,
    maxLvl: 60,
    sort: 'new',
    dir: -1,
    shown: 50
  };
  const INITIAL_STATE = { ...state };
  let listsListenerBound = false;
  let urlHydrated = false;
  const MT = () => window.WOW_MARKET_TOOLS;

  function applyHashParams() {
    if (urlHydrated || typeof window === 'undefined') return null;
    const raw = window.location.hash || '';
    const qIdx = raw.indexOf('?');
    if (qIdx < 0 || !raw.toLowerCase().startsWith('#database')) return null;
    urlHydrated = true;
    const p = new URLSearchParams(raw.slice(qIdx + 1));
    if (p.has('preset') && PRESETS[p.get('preset')]) {
      state = { ...INITIAL_STATE, ...PRESETS[p.get('preset')].patch, preset: p.get('preset') };
    }
    const strKeys = [['q', 'q'], ['cat', 'cat'], ['bind', 'bind'], ['inst', 'inst'], ['sort', 'sort']];
    for (const [k, s] of strKeys) { if (p.has(k)) state[s] = p.get(k); }
    if (p.has('cls')) state.cls = Number(p.get('cls'));
    if (p.has('rar')) state.minQuality = Number(p.get('rar'));
    if (p.has('min')) state.minLvl = Math.max(1, Math.min(60, Number(p.get('min')) || 1));
    if (p.has('max')) state.maxLvl = Math.max(1, Math.min(60, Number(p.get('max')) || 60));
    if (p.has('dir')) state.dir = Number(p.get('dir')) === 1 ? 1 : -1;
    const flags = [['new', 'onlyNew'], ['drops', 'onlyDrops'], ['sets', 'onlySets'], ['ah', 'onlyAH'], ['flips', 'onlyFlips'], ['deals', 'onlyDeals'], ['snipes', 'onlySnipes']];
    for (const [k, s] of flags) { if (p.get(k) === '1') state[s] = true; }
    return p.get('view') || '';
  }

  function buildShareUrl() {
    const p = new URLSearchParams();
    for (const [k, v] of [['preset', state.preset], ['q', state.q], ['bind', state.bind], ['inst', state.inst]]) { if (v) p.set(k, v); }
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.cls >= 0) p.set('cls', String(state.cls));
    if (state.minQuality > 0) p.set('rar', String(state.minQuality));
    if (state.minLvl > 1) p.set('min', String(state.minLvl));
    if (state.maxLvl < 60) p.set('max', String(state.maxLvl));
    for (const [k, v] of [['new', state.onlyNew], ['drops', state.onlyDrops], ['sets', state.onlySets], ['ah', state.onlyAH], ['flips', state.onlyFlips], ['deals', state.onlyDeals], ['snipes', state.onlySnipes]]) { if (v) p.set(k, '1'); }
    if (state.sort !== 'new') p.set('sort', state.sort);
    const qs = p.toString();
    return `${window.location.href.split('#')[0]}#database${qs ? `?${qs}` : ''}`;
  }

  let indexCache = null;
  let filteredIndices = [];

  function formatCopper(copper) {
    if (MT()?.formatCopper) return MT().formatCopper(copper);
    const c = Math.round(Number(copper) || 0);
    return c <= 0 ? '—' : `${Math.floor(c / 10000)}g`;
  }

  function esc(str) {
    if (MT()?.esc) return MT().esc(str);
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function ensureIndex() {
    if (indexCache) return indexCache;
    const db = window.WOW_ITEM_DATABASE;
    if (!db || !Array.isArray(db.rows)) return null;

    const rows = db.rows;
    const meta = db.meta;
    const n = rows.length;
    const hay = new Array(n);
    const idToRow = new Map();
    const nameToRow = new Map();
    const inst = meta.inst || {};
    const src = meta.src || [];
    const kinds = meta.kinds || [];

    for (let i = 0; i < n; i++) {
      const r = rows[i];
      idToRow.set(Number(r[0]), i);
      if (r[1]) {
        const lower = String(r[1]).toLowerCase();
        const prev = nameToRow.get(lower);
        const mktP = window.WOW_MARKET_SCAN_DATA?.prices;
        if (prev == null || (mktP?.[r[0]]?.minBuyout > 0 && !(mktP?.[rows[prev][0]]?.minBuyout > 0))) nameToRow.set(lower, i);
      }
      const sList = r[13] || [];
      const srcNames = sList.map((k) => {
        const pair = src[k];
        return pair ? `${inst[pair[0]] || ''} ${pair[1]}` : '';
      }).join(' ');
      hay[i] = `${r[1]} ${kinds[r[6]] || ''} ${r[14] || ''} ${srcNames}`.toLowerCase();
    }

    indexCache = { db, rows, meta, n, hay, idToRow, nameToRow };
    return indexCache;
  }

  const BIND_TEXT = {
    0: '',
    1: 'Binds when picked up',
    2: 'Binds when equipped',
    3: 'Binds when used',
    4: 'Quest Item',
    5: 'Quest Item'
  };

  let richLookupCache = null;

  function ensureRichLookup() {
    if (richLookupCache) return richLookupCache;
    const byId = new Map();
    const byName = new Map();
    const cdlById = new Map();
    const recipeById = new Map();
    const recipeByName = new Map();

    const registerItem = (it) => {
      if (!it) return;
      const id = Number(it.itemId || it.id || it.tipId);
      if (id > 0) {
        const ex = byId.get(id);
        if (!ex || (!ex.lines && it.lines) || (!ex.stats && it.stats)) {
          byId.set(id, it);
        }
      }
      if (it.name) {
        const k = String(it.name).toLowerCase().trim();
        const ex = byName.get(k);
        if (!ex || (!ex.lines && it.lines) || (!ex.stats && it.stats)) {
          byName.set(k, it);
        }
      }
    };

    if (window.WOW_PROGRESSION_DATA) {
      const colls = [
        window.WOW_PROGRESSION_DATA.weapons,
        window.WOW_PROGRESSION_DATA.wands,
        window.WOW_PROGRESSION_DATA.offhands
      ];
      for (const coll of colls) {
        if (!coll) continue;
        for (const cKey of Object.keys(coll)) {
          const cData = coll[cKey];
          const sets = [
            cData.levels,
            cData.healingLevels,
            ...(Object.values(cData.tracksData || {}))
          ].filter(Boolean);
          for (const set of sets) {
            for (const step of set) {
              registerItem(step);
              for (const alt of step.alts || []) registerItem(alt);
            }
          }
        }
      }
    }

    if (window.WOW_BIS_DATA) {
      const classes = window.WOW_BIS_DATA.classes || [];
      for (const cls of classes) {
        const cd = window.WOW_BIS_DATA[cls.id];
        if (!cd) continue;
        for (const sp of cd.specs || []) {
          for (const sl of sp.slots || []) {
            for (const it of sl.items || []) registerItem(it);
          }
          for (const c of sp.consumables || []) {
            registerItem(c);
          }
        }
      }
    }

    if (window.WOW_CLASSIC_DUNGEON_LOOT) {
      for (const dg of Object.values(window.WOW_CLASSIC_DUNGEON_LOOT)) {
        for (const boss of dg?.bosses || []) {
          for (const loot of boss?.loot || []) {
            if (loot?.id && !cdlById.has(Number(loot.id))) {
              cdlById.set(Number(loot.id), loot);
            }
          }
        }
      }
    }

    if (window.WOW_PROFESSIONS_DATA) {
      for (const prof of Object.values(window.WOW_PROFESSIONS_DATA)) {
        if (!prof || typeof prof !== 'object') continue;
        const profName = prof.name || '';
        const lists = [prof.recipes, prof.favor?.recipes].filter(Array.isArray);
        for (const list of lists) {
          for (const rec of list) {
            if (!rec) continue;
            const enhancedRec = { ...rec, profName };
            const rid = Number(rec.itemId || rec.id);
            if (rid > 0 && !recipeById.has(rid)) recipeById.set(rid, enhancedRec);
            if (rec.name) {
              const rk = String(rec.name).toLowerCase().trim();
              if (!recipeByName.has(rk)) recipeByName.set(rk, enhancedRec);
            }
            if (rec.source) {
              const sk = String(rec.source).toLowerCase().trim();
              if (!recipeByName.has(sk)) recipeByName.set(sk, enhancedRec);
            }
          }
        }
      }
    }

    richLookupCache = { byId, byName, cdlById, recipeById, recipeByName };
    return richLookupCache;
  }

  function parseDbStats(statsStr) {
    const primary = [];
    const equip = [];
    let dps = '';
    if (!statsStr) return { primary, equip, dps };

    const STAT_NAMES = {
      Str: 'Strength',
      Agi: 'Agility',
      Sta: 'Stamina',
      Int: 'Intellect',
      Spi: 'Spirit'
    };

    const tokens = String(statsStr).split(' · ').map((t) => t.trim()).filter(Boolean);
    for (const tok of tokens) {
      const dpsMatch = tok.match(/^([\d.]+)\s*dps$/i);
      if (dpsMatch) {
        dps = dpsMatch[1];
        continue;
      }
      const primMatch = tok.match(/^\+(\d+)\s+(Str|Agi|Sta|Int|Spi)$/);
      if (primMatch) {
        primary.push(`+${primMatch[1]} ${STAT_NAMES[primMatch[2]]}`);
        continue;
      }
      if (/^chance on hit$/i.test(tok)) {
        equip.push('Chance on hit: Triggers a weapon proc on melee or ranged strike.');
        continue;
      }
      const apMatch = tok.match(/^\+(\d+)\s+AP$/i);
      if (apMatch) {
        equip.push(`Equip: +${apMatch[1]} Attack Power.`);
        continue;
      }
      const rapMatch = tok.match(/^\+(\d+)\s+Ranged AP$/i);
      if (rapMatch) {
        equip.push(`Equip: +${rapMatch[1]} Ranged Attack Power.`);
        continue;
      }
      const fapMatch = tok.match(/^\+(\d+)\s+Feral AP$/i);
      if (fapMatch) {
        equip.push(`Equip: +${fapMatch[1]} Attack Power in Cat, Bear, and Dire Bear forms only.`);
        continue;
      }
      const critMatch = tok.match(/^\+([\d.]+)%\s+Crit$/i);
      if (critMatch) {
        equip.push(`Equip: Improves your chance to get a critical strike by ${critMatch[1]}%.`);
        continue;
      }
      const hitMatch = tok.match(/^\+([\d.]+)%\s+Hit$/i);
      if (hitMatch) {
        equip.push(`Equip: Improves your chance to hit by ${hitMatch[1]}%.`);
        continue;
      }
      const defMatch = tok.match(/^\+(\d+)\s+Defense$/i);
      if (defMatch) {
        equip.push(`Equip: Increased Defense +${defMatch[1]}.`);
        continue;
      }
      const dodgeMatch = tok.match(/^\+([\d.]+)%\s+Dodge$/i);
      if (dodgeMatch) {
        equip.push(`Equip: Increases your chance to dodge an attack by ${dodgeMatch[1]}%.`);
        continue;
      }
      const parryMatch = tok.match(/^\+([\d.]+)%\s+Parry$/i);
      if (parryMatch) {
        equip.push(`Equip: Increases your chance to parry an attack by ${parryMatch[1]}%.`);
        continue;
      }
      const blockMatch = tok.match(/^\+([\d.]+)%\s+Block$/i);
      if (blockMatch) {
        equip.push(`Equip: Increases your chance to block attacks with a shield by ${blockMatch[1]}%.`);
        continue;
      }
      const expMatch = tok.match(/^\+([\d.]+)%\s+Expertise$/i);
      if (expMatch) {
        equip.push(`Equip: Increases your expertise by ${expMatch[1]}%.`);
        continue;
      }
      const hasteMatch = tok.match(/^\+([\d.]+)%\s+Haste$/i);
      if (hasteMatch) {
        equip.push(`Equip: Increases your attack and casting speed by ${hasteMatch[1]}%.`);
        continue;
      }
      const spMatch = tok.match(/^\+(\d+)\s+Spell$/i);
      if (spMatch) {
        equip.push(`Equip: Increases damage and healing done by magical spells and effects by up to ${spMatch[1]}.`);
        continue;
      }
      const healMatch = tok.match(/^\+(\d+)\s+Healing$/i);
      if (healMatch) {
        equip.push(`Equip: Increases healing done by spells and effects by up to ${healMatch[1]}.`);
        continue;
      }
      const schoolMatch = tok.match(/^\+(\d+)\s+([A-Za-z]+)\s+spell damage$/i);
      if (schoolMatch) {
        equip.push(`Equip: Increases damage done by ${schoolMatch[2]} spells and effects by up to ${schoolMatch[1]}.`);
        continue;
      }
      const mp5Match = tok.match(/^\+(\d+)\s+Mp5$/i);
      if (mp5Match) {
        equip.push(`Equip: Restores ${mp5Match[1]} mana per 5 sec.`);
        continue;
      }
      equip.push(`Equip: ${tok}`);
    }

    return { primary, equip, dps };
  }

  function formatRecipeUseText(profName, craftedName) {
    const p = String(profName || '').toLowerCase();
    const cName = String(craftedName || '').trim();
    if (p.includes('enchant')) {
      if (/^enchant\s+/i.test(cName)) {
        return `Use: Teaches you how to permanently ${cName.toLowerCase()}.`;
      }
      return `Use: Teaches you how to enchant ${cName}.`;
    }
    const verb = (p.includes('tailor') ? 'sew' : (p.includes('cook') ? 'cook' : 'make'));
    if (/^(a|an|the)\s+/i.test(cName) || p.includes('cook')) {
      return `Use: Teaches you how to ${verb} ${cName}.`;
    }
    if (/s$/i.test(cName) && !/(dress|harness|compass|bass)$/i.test(cName)) {
      return `Use: Teaches you how to ${verb} ${cName}.`;
    }
    const article = /^[aeiou]/i.test(cName) ? 'an' : 'a';
    return `Use: Teaches you how to ${verb} ${article} ${cName}.`;
  }

  function buildCodexItemTooltipHtml(rowIdx, fallbackItem = null) {
    const idx = ensureIndex();
    const rich = ensureRichLookup();
    if (!idx && !fallbackItem) return '';

    const r = (idx && rowIdx != null && rowIdx >= 0 && idx.rows[rowIdx]) ? idx.rows[rowIdx] : null;
    const meta = idx?.meta || {};
    const db = idx?.db || {};

    const id = r ? r[0] : Number(fallbackItem?.id || 0);
    const name = r ? r[1] : (fallbackItem?.name || 'Item');
    const q = r ? Math.min(r[2], 5) : Number(String(fallbackItem?.quality || 'q3').replace(/\D/g, '') || 3);
    const ilvl = r ? r[3] : (Number(String(fallbackItem?.iLvl || '').replace(/\D/g, '')) || 0);
    const req = r ? r[4] : 0;
    const kind = r ? ((meta.kinds && meta.kinds[r[6]]) || 'Item') : (fallbackItem?.slot || 'Equipment');
    const iconName = r && r[7] >= 0 && meta.icons && meta.icons[r[7]]
      ? meta.icons[r[7]]
      : (rich.cdlById.get(id)?.icon || 'inv_misc_questionmark');
    const bindText = r ? (BIND_TEXT[r[8]] ?? 'Binds when picked up') : 'Binds when picked up';
    const sell = r ? (r[9] || 0) : 0;
    const isNew = r ? (r[10] & 1) !== 0 : false;
    const classMask = r ? (r[4] >= 40 ? r[12] : r[11]) : 511;
    const sList = r ? (r[13] || []) : [];
    const rawStats = r ? (r[14] || '') : (fallbackItem?.stats || '');

    const itemCat = (r && meta.cats ? meta.cats[r[5]] : '') || '';
    const isRecipe = itemCat.startsWith('recipe') || /^(recipe|pattern|formula|plans|schematic|manual):\s*/i.test(name);
    const isConsumable = itemCat.startsWith('consumable') || ['Potions', 'Elixirs', 'Flasks', 'Scrolls', 'Bandages', 'Consumable'].includes(kind);
    const isGear = itemCat.startsWith('armor') || itemCat.startsWith('weapons') || itemCat.startsWith('jewelry') || itemCat.startsWith('offhand');
    const isQuiver = r ? (r[6] === 95 || (meta.kinds && /quiver|ammo pouch/i.test(meta.kinds[r[6]]))) : /quiver|ammo pouch/i.test(kind);

    const curatedTip = window.WOW_DUNGEON_LOOT_TOOLTIPS?.[id];
    const consumableTip = (isConsumable && !isRecipe)
      ? (window.WOW_CONSUMABLE_TOOLTIPS?.[id] || (name ? window.WOW_CONSUMABLE_TOOLTIPS?.[String(name).toLowerCase().trim()] : null))
      : null;
    const richItem = rich.byId.get(id) || (name ? rich.byName.get(String(name).toLowerCase().trim()) : null);
    const cdlItem = rich.cdlById.get(id);
    const cleanItemName = name ? String(name).toLowerCase().trim() : '';
    const strippedRecipeName = cleanItemName.replace(/^(recipe|pattern|formula|plans|schematic|manual):\s*/i, '').trim();
    const recipeItem = rich.recipeById.get(id)
      || (cleanItemName ? rich.recipeByName.get(cleanItemName) : null)
      || (strippedRecipeName ? rich.recipeByName.get(strippedRecipeName) : null);
    const reagentInfo = window.WOW_REAGENT_SOURCES?.[id];
    const marketEntry = window.WOW_MARKET_SCAN_DATA?.prices?.[id];

    // Drop sources list
    const dropSources = [];
    if (sList.length > 0 && meta.src) {
      const seen = new Set();
      for (let k = 0; k < sList.length; k++) {
        const pair = meta.src[sList[k]];
        if (!pair) continue;
        const instName = (meta.inst && meta.inst[pair[0]]) || pair[0];
        const label = `${pair[1]} — ${instName}`;
        if (!seen.has(label)) {
          seen.add(label);
          dropSources.push(label);
        }
      }
    }

    // Header block (icon + item name + badges)
    let html = `
      <div style="display:flex;align-items:flex-start;gap:0.65rem;margin-bottom:0.45rem;">
        <img src="${/^https?:\/\//i.test(iconName) ? esc(iconName) : `https://wow.zamimg.com/images/wow/icons/medium/${esc(iconName)}.jpg`}"
             alt="" width="38" height="38"
             style="border-radius:5px;border:1.5px solid ${Q_COLORS[q]};background:#0f172a;flex-shrink:0;box-shadow:0 0 8px rgba(0,0,0,0.6);"
             onerror="this.src='https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg'">
        <div style="min-width:0;flex:1;">
          <div style="color:${Q_COLORS[q]};font-weight:700;font-size:0.98rem;line-height:1.25;">${esc(name)}</div>
          <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-top:0.18rem;">
            ${ilvl ? `<span style="color:#facc15;font-size:0.76rem;font-weight:600;">Item Level ${ilvl}</span>` : ''}
            <span style="color:#64748b;font-size:0.72rem;">#${id}</span>
            ${isNew ? '<span style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:0.03rem 0.35rem;border-radius:4px;font-size:0.64rem;font-weight:800;">✦ NEW IN FOREVER</span>' : ''}
          </div>
        </div>
      </div>
    `;

    // Case 1: Full Blizzard HTML tooltip available in WOW_DUNGEON_LOOT_TOOLTIPS
    if (curatedTip && curatedTip.htmlTooltip) {
      html += `<div class="dungeon-tip-body" style="border-top:1px solid rgba(255,255,255,0.08);padding-top:0.4rem;">${curatedTip.htmlTooltip}</div>`;
    } else if (richItem && Array.isArray(richItem.lines) && richItem.lines.length > 0) {
      // Case 2: Rich progression / BiS item with full lines array
      html += `<div class="wow-tip-lines" style="border-top:1px solid rgba(255,255,255,0.08);padding-top:0.35rem;">`;
      for (const rawLine of richItem.lines) {
        const trimmed = String(rawLine || '').trim();
        if (!trimmed || trimmed === name || trimmed.startsWith('Item Level')) continue;
        if (trimmed.includes('\t')) {
          const [left, right] = trimmed.split('\t');
          html += `<div class="wow-tip-type-row"><span>${esc(left)}</span><span>${esc(right)}</span></div>`;
        } else if (trimmed.startsWith('Binds when') || trimmed === 'Quest Item' || trimmed.startsWith('Unique')) {
          html += `<div class="wow-tip-bind">${esc(trimmed)}</div>`;
        } else if (trimmed.startsWith('(') && trimmed.toLowerCase().includes('damage per second')) {
          html += `<div class="wow-tip-dps">${esc(trimmed)}</div>`;
        } else if (trimmed.startsWith('Equip:') || trimmed.startsWith('Use:') || trimmed.startsWith('Chance on hit:')) {
          html += `<div class="wow-tip-equip">${esc(trimmed)}</div>`;
        } else if (trimmed.startsWith('Requires Level')) {
          html += `<div style="color:#fff;font-size:0.8rem;margin:0.2rem 0;">${esc(trimmed)}</div>`;
        } else if (trimmed.startsWith('Sell Price:')) {
          html += `<div style="color:#94a3b8;font-size:0.75rem;margin-top:0.25rem;">${esc(trimmed)}</div>`;
        } else {
          html += `<div style="color:#fff;font-size:0.82rem;">${esc(trimmed)}</div>`;
        }
      }
      html += `</div>`;
    } else {
      // Case 3: Synthesize complete Classic WoW tooltip from WOW_ITEM_DATABASE row + supplementary datasets
      html += `<div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:0.35rem;">`;
      if (bindText) {
        html += `<div class="wow-tip-bind">${esc(bindText)}</div>`;
      }

      if (kind.includes(' · ')) {
        const [slotPart, subPart] = kind.split(' · ');
        html += `<div class="wow-tip-type-row"><span>${esc(slotPart)}</span><span style="color:#cbd5e1;">${esc(subPart)}</span></div>`;
      } else {
        html += `<div class="wow-tip-type-row"><span>${esc(kind)}</span><span>${esc(Q_NAMES[q] || '')}</span></div>`;
      }

      const { primary, equip, dps } = parseDbStats(rawStats);

      if (richItem?.armor) {
        html += `<div style="color:#fff;font-size:0.82rem;">${esc(String(richItem.armor).includes('Armor') ? richItem.armor : `${richItem.armor} Armor`)}</div>`;
      }
      if (richItem?.block) {
        html += `<div style="color:#fff;font-size:0.82rem;">${esc(String(richItem.block).includes('Block') ? richItem.block : `${richItem.block} Block`)}</div>`;
      }

      if (dps || richItem?.dps) {
        const finalDps = dps || String(richItem.dps).replace(/\s*dps$/i, '');
        const spd = richItem?.speed ? parseFloat(richItem.speed) : 0;
        if (spd > 0) {
          const avg = parseFloat(finalDps) * spd;
          const minD = Math.max(1, Math.round(avg * 0.72));
          const maxD = Math.max(minD + 1, Math.round(avg * 1.28));
          html += `<div class="wow-tip-dmg-row"><span>${minD} - ${maxD} Damage</span><span>Speed ${spd.toFixed(2)}</span></div>`;
        }
        html += `<div class="wow-tip-dps">(${esc(finalDps)} damage per second)</div>`;
      }

      if (primary.length > 0) {
        html += `<div class="wow-tip-stats">${primary.map((s) => `<span>${esc(s)}</span>`).join('')}</div>`;
      }

      // Usable classes if restricted
      if (classMask > 0 && classMask < 511 && Array.isArray(db.classes)) {
        const allowed = db.classes.filter((_, cIdx) => (classMask >> cIdx) & 1);
        if (allowed.length > 0 && allowed.length < db.classes.length) {
          html += `<div style="color:#cbd5e1;font-size:0.78rem;margin:0.2rem 0;">Classes: ${esc(allowed.join(', '))}</div>`;
        }
      }

      if (req && req !== '—' && Number(req) > 0) {
        html += `<div style="color:#fff;font-size:0.8rem;margin:0.2rem 0;">Requires Level ${esc(req)}</div>`;
      }

      if (isRecipe) {
        if (recipeItem?.req) {
          html += `<div style="color:#ff8000;font-size:0.8rem;font-weight:600;margin:0.2rem 0;">Requires ${esc(recipeItem.req)}</div>`;
        } else if (recipeItem?.learn && recipeItem?.profName) {
          html += `<div style="color:#ff8000;font-size:0.8rem;font-weight:600;margin:0.2rem 0;">Requires ${esc(recipeItem.profName)} (${esc(recipeItem.learn)})</div>`;
        }

        const profName = recipeItem?.profName || (meta.cats && r && meta.cats[r[5]] ? meta.cats[r[5]].split(':')[1] : '') || '';
        const cleanProf = (profName === '2' ? 'Tailoring' : profName === '1' ? 'Leatherworking' : profName === '4' ? 'Blacksmithing' : profName === '6' ? 'Alchemy' : profName === '5' ? 'Cooking' : profName === '3' ? 'Engineering' : profName === '8' ? 'Enchanting' : profName === '7' ? 'First Aid' : profName);
        const craftedName = recipeItem?.name || name.replace(/^(recipe|pattern|formula|plans|schematic|manual):\s*/i, '').trim();
        const recipeUseLine = formatRecipeUseText(cleanProf, craftedName);
        html += `<div class="wow-tip-equip" style="color:#4ade80;">${esc(recipeUseLine)}</div>`;

        let cRow = null;
        if (recipeItem?.id && idx?.idToRow && idx.idToRow.has(Number(recipeItem.id))) {
          cRow = idx.rows[idx.idToRow.get(Number(recipeItem.id))];
        } else if (craftedName && idx?.nameToRow && idx.nameToRow.has(craftedName.toLowerCase().trim())) {
          cRow = idx.rows[idx.nameToRow.get(craftedName.toLowerCase().trim())];
        }

        if (cRow) {
          const cId = cRow[0];
          const cName = cRow[1];
          const cQ = Math.min(cRow[2], 5);
          const cIlvl = cRow[3];
          const cReqLvl = cRow[4];
          const cKind = (meta.kinds && meta.kinds[cRow[6]]) || '';
          const cBind = BIND_TEXT[cRow[8]] || '';
          const cRawStats = cRow[14] || '';
          const cStats = parseDbStats(cRawStats);
          const cRich = rich.byId.get(cId) || rich.byName.get(cName.toLowerCase().trim());

          html += `
            <div class="wow-tip-crafted-block" style="margin-top:0.4rem;padding-top:0.35rem;border-top:1px dashed rgba(255,255,255,0.14);">
              <div style="font-size:0.7rem;color:#94a3b8;margin-bottom:0.15rem;text-transform:uppercase;letter-spacing:0.04em;font-weight:600;">Teaches:</div>
              <div style="color:${Q_COLORS[cQ]};font-weight:700;font-size:0.92rem;line-height:1.25;">${esc(cName)}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin:0.12rem 0;font-size:0.75rem;">
                ${cKind ? `<span style="color:#cbd5e1;">${esc(cKind)}</span>` : '<span></span>'}
                ${cIlvl ? `<span style="color:#facc15;font-weight:600;">Item Level ${cIlvl}</span>` : ''}
              </div>
              ${cBind ? `<div class="wow-tip-bind" style="font-size:0.76rem;">${esc(cBind)}</div>` : ''}
              ${cRich?.armor ? `<div style="color:#fff;font-size:0.78rem;">${esc(String(cRich.armor).includes('Armor') ? cRich.armor : `${cRich.armor} Armor`)}</div>` : ''}
              ${cStats.primary.length > 0 ? `<div class="wow-tip-stats" style="font-size:0.78rem;">${cStats.primary.map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
              ${cReqLvl && cReqLvl > 0 ? `<div style="color:#fff;font-size:0.78rem;margin:0.15rem 0;">Requires Level ${esc(cReqLvl)}</div>` : ''}
              ${cStats.equip.length > 0 ? cStats.equip.map(eq => `<div class="wow-tip-equip" style="font-size:0.78rem;">${esc(eq)}</div>`).join('') : ''}
              ${(cStats.equip.length === 0 && recipeItem?.effect) ? `
                <div class="wow-tip-equip" style="font-size:0.78rem;color:#4ade80;">${esc(recipeItem.effect.startsWith('Use:') || recipeItem.effect.startsWith('Equip:') ? recipeItem.effect : (meta.cats && meta.cats[cRow[5]] && meta.cats[cRow[5]].startsWith('armor') ? `Equip: ${recipeItem.effect}` : `Use: ${recipeItem.effect}`))}</div>
              ` : ''}
            </div>
          `;
        } else if (recipeItem?.effect) {
          const effStr = String(recipeItem.effect).trim();
          const effDisplay = (effStr.startsWith('Use:') || effStr.startsWith('Equip:') || effStr.startsWith('Permanently')) ? effStr : `Use: ${effStr}`;
          html += `<div class="wow-tip-equip" style="color:#4ade80;font-size:0.78rem;margin-top:0.25rem;">${esc(effDisplay)}</div>`;
        }
      } else {
        if (equip.length > 0) {
          for (const eq of equip) {
            html += `<div class="wow-tip-equip">${esc(eq)}</div>`;
          }
        }

        const useEffect = (isConsumable ? consumableTip : null) || richItem?.effect;
        if (useEffect && equip.length === 0) {
          const effStr = String(useEffect).trim();
          let displayEff = effStr;
          if (!effStr.startsWith('Use:') && !effStr.startsWith('Equip:') && !effStr.startsWith('Chance on hit:')) {
            displayEff = (isGear || isQuiver) ? `Equip: ${effStr}` : `Use: ${effStr}`;
          }
          html += `<div class="wow-tip-equip" style="color:#4ade80;">${esc(displayEff)}</div>`;
        }
      }

      if (reagentInfo?.summary) {
        html += `<div style="color:#cbd5e1;font-size:0.78rem;margin-top:0.25rem;line-height:1.35;">${esc(reagentInfo.summary)}</div>`;
      }

      if (isRecipe && recipeItem?.reagents && recipeItem.reagents.length > 0) {
        html += `
          <div style="margin-top:0.35rem;padding-top:0.3rem;border-top:1px dashed rgba(255,255,255,0.1);">
            <div style="font-size:0.72rem;color:#94a3b8;margin-bottom:0.2rem;">Reagents:</div>
            <div style="font-size:0.76rem;color:#e2e8f0;">
              ${recipeItem.reagents.map((rg) => `${esc(rg.count || 1)}x ${esc(rg.name)}`).join(', ')}
            </div>
          </div>
        `;
      }

      if (sell > 0) {
        html += `<div style="color:#94a3b8;font-size:0.76rem;margin-top:0.3rem;">Vendor Sell Price: <strong style="color:#e2e8f0;">${formatCopper(sell)}</strong></div>`;
      }
      html += `</div>`;
    }

    // Best-For Spec Badges (from Classic+ Dungeon Loot table if present)
    const bestFor = cdlItem?.bestFor || fallbackItem?.bestFor || [];
    if (bestFor.length > 0) {
      html += `
        <div style="margin-top:0.4rem;padding-top:0.35rem;border-top:1px dashed rgba(255,255,255,0.1);">
          <div style="font-size:0.7rem;color:#94a3b8;margin-bottom:0.22rem;">Recommended Specs:</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.25rem;">
            ${bestFor.slice(0, 5).map((bf) => `<span style="font-size:0.68rem;padding:0.06rem 0.36rem;border-radius:999px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.32);color:#93c5fd;font-weight:600;">${esc(bf.cls ? bf.cls.charAt(0).toUpperCase() + bf.cls.slice(1) : '')} · ${esc(bf.spec || '')}</span>`).join('')}
          </div>
        </div>
      `;
    }

    // Drop sources & Live AH Market Price footer
    if (dropSources.length > 0 || marketEntry?.minBuyout > 0) {
      html += `<div class="wow-tip-source">`;
      if (dropSources.length > 0) {
        html += `<div style="color:#93c5fd;font-weight:600;">📍 Drops from: ${esc(dropSources.slice(0, 3).join(' • '))}${dropSources.length > 3 ? ` (+${dropSources.length - 3} more)` : ''}</div>`;
      }
      if (marketEntry?.minBuyout > 0) {
        const qtyStr = marketEntry.qty > 1 ? ` (${marketEntry.qty} avail)` : '';
        const medStr = marketEntry.med14 && marketEntry.med14 !== marketEntry.minBuyout ? ` · 14d Med: ${formatCopper(marketEntry.med14)}` : '';
        html += `<div style="color:#facc15;margin-top:0.18rem;">🪙 Live PvE AH Buyout: <strong>${formatCopper(marketEntry.minBuyout)}</strong>${qtyStr}${medStr}</div>`;
        const mt = MT();
        if (mt) {
          const spark = mt.sparklineSvg(marketEntry);
          if (spark) html += `<div style="color:#facc15;margin-top:0.3rem;"><div style="font-size:0.68rem;color:#94a3b8;">Lowest price per day (dashed = median)</div>${spark}</div>`;
          const hint = mt.sellHint(marketEntry);
          if (hint) html += `<div style="margin-top:0.2rem;font-size:0.74rem;color:#cbd5e1;">${mt.sellHintChip(marketEntry)} ${esc(hint.why)}</div>`;
          if (!mt.isListed(marketEntry)) html += `<div style="margin-top:0.15rem;font-size:0.7rem;color:#64748b;">Last seen on the AH ${new Date(marketEntry.lastSeen * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>`;
          if (mt.watchlist.has(id)) html += `<div style="margin-top:0.15rem;font-size:0.72rem;color:#fbbf24;">⭐ Watching: alert at ${formatCopper(mt.watchlist.target(id))}</div>`;
        }
        if (sell > 0 && marketEntry.minBuyout < sell) {
          const profit = sell - marketEntry.minBuyout;
          html += `<div style="color:#4ade80;font-weight:700;margin-top:0.15rem;">🔥 Vendor Arbitrage Flip: +${formatCopper(profit)} instant profit vendoring this item!</div>`;
        }
      }
      html += `</div>`;
    }

    return html;
  }

  function showCodexItemTooltip(e, rowIdx, fallbackItem = null) {
    if (typeof document === 'undefined') return;
    let tooltip = document.getElementById('wow-item-tooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'wow-item-tooltip';
      tooltip.className = 'wow-floating-tooltip';
      document.body.appendChild(tooltip);
    }
    const html = buildCodexItemTooltipHtml(rowIdx, fallbackItem);
    if (!html) return;
    tooltip.innerHTML = html;
    tooltip.removeAttribute('hidden');
    tooltip.style.display = 'block';
    tooltip.style.opacity = '1';
    tooltip.style.pointerEvents = 'none';
    tooltip.style.zIndex = '9999999';
    if (typeof window.positionTooltip === 'function') {
      window.positionTooltip(e, tooltip);
    }
  }

  function hideCodexItemTooltip() {
    if (typeof document === 'undefined') return;
    const tooltip = document.getElementById('wow-item-tooltip');
    if (tooltip) {
      tooltip.setAttribute('hidden', '');
      tooltip.style.display = 'none';
      tooltip.style.opacity = '0';
    }
  }

  window.showCodexItemTooltipById = function (e, itemId, itemName = '', fallbackItem = null) {
    const idx = ensureIndex();
    let rowIdx = -1;
    if (idx) {
      if (itemId && idx.idToRow.has(Number(itemId))) {
        rowIdx = idx.idToRow.get(Number(itemId));
      } else if (itemName && idx.nameToRow.has(String(itemName).toLowerCase().trim())) {
        rowIdx = idx.nameToRow.get(String(itemName).toLowerCase().trim());
      }
    }
    showCodexItemTooltip(e, rowIdx, fallbackItem);
  };
  window.hideCodexItemTooltip = hideCodexItemTooltip;
  window.buildCodexItemTooltipHtml = buildCodexItemTooltipHtml;

  function filterAndSort() {
    const idx = ensureIndex();
    if (!idx) return [];
    const { rows, meta, n, hay } = idx;
    const cats = meta.cats || [];
    const src = meta.src || [];

    const catOk = new Uint8Array(cats.length);
    for (let c = 0; c < cats.length; c++) {
      const key = cats[c];
      catOk[c] = (state.cat === 'all' || key === state.cat || key.startsWith(state.cat + ':')) ? 1 : 0;
    }

    const rawQ = state.q.toLowerCase().trim();
    const words = rawQ
      .split(/\s+/)
      .map((w) => w.replace(/^\+/, ''))
      .filter(Boolean)
      .map((w) => ALIAS[w] || w);

    const out = [];
    const minL = state.minLvl || 1;
    const maxL = state.maxLvl || 60;
    const hasLvlFilter = minL > 1 || maxL < 60;
    const mt = MT();
    // The flips pill counts the curated list from the sync (min profit applied), so filter by it too.
    const flipIds = new Set((window.WOW_MARKET_SCAN_DATA?.vendorFlips || []).map((f) => f.id));
    const watchIds = new Set(mt ? mt.watchlist.ids() : []);

    for (let i = 0; i < n; i++) {
      const r = rows[i];
      const q = Math.min(r[2], 5);
      if (!catOk[r[5]] || q < state.minQuality) continue;

      const b = BIND_MAP[r[8]] ?? 'BoP';
      if (state.bind && b !== state.bind) continue;
      if (state.onlyNew && !(r[10] & 1)) continue;
      if (state.onlyDrops && (!r[13] || r[13].length === 0)) continue;
      if (state.onlySets && (!window.WOW_GEAR_SETS_ITEM_MAP || !window.WOW_GEAR_SETS_ITEM_MAP[r[0]])) continue;
      if (state.onlyAH && !(window.WOW_MARKET_SCAN_DATA?.prices?.[r[0]]?.minBuyout > 0)) continue;
      if (state.onlyFlips && !flipIds.has(r[0])) continue;
      if (state.onlyDeals && !(mt && mt.isDeal(mt.price(r[0])))) continue;
      if (state.onlySnipes && !(mt && mt.isSnipe(mt.price(r[0])))) continue;
      if (state.onlyWatch && !watchIds.has(r[0])) continue;
      if (!/^\d+$/.test(rawQ) && mt?.isUnpricedClone?.(r)) continue;

      const req = r[4] || 1;
      if (hasLvlFilter && (req < minL || req > maxL)) continue;

      if (state.cls >= 0 && r[11] >= 0) {
        const band = hasLvlFilter ? (maxL >= 40 ? 1 : 0) : ((r[4] >= 40 || (!r[4] && r[3] >= 45)) ? 1 : 0);
        const mask = band ? r[12] : r[11];
        if (!((mask >> state.cls) & 1)) continue;
      }

      if (state.inst) {
        const sList = r[13] || [];
        let hit = false;
        for (let k = 0; k < sList.length; k++) {
          const pair = src[sList[k]];
          if (pair && pair[0] === state.inst) {
            hit = true;
            break;
          }
        }
        if (!hit) continue;
      }

      if (words.length > 0) {
        const h = hay[i];
        let matchAll = true;
        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          const w = words[wIdx];
          if (h.indexOf(w) < 0 && !(/^\d+$/.test(w) && r[0] === Number(w))) {
            matchAll = false;
            break;
          }
        }
        if (!matchAll) continue;
      }

      out.push(i);
    }

    const dir = state.dir;
    const sortMode = state.sort;
    out.sort((a, b) => {
      const ra = rows[a];
      const rb = rows[b];
      if (sortMode === 'name') {
        const cmp = COLLATOR.compare(ra[1], rb[1]);
        return cmp !== 0 ? cmp * dir : ra[0] - rb[0];
      }
      if (sortMode === 'deal' && mt) {
        const da = mt.isDeal(mt.price(ra[0])) ? mt.discount(mt.price(ra[0])) : -1;
        const db = mt.isDeal(mt.price(rb[0])) ? mt.discount(mt.price(rb[0])) : -1;
        if (da !== db) return db - da;
      } else if (sortMode === 'snipe' && mt) {
        const sa = mt.snipeInfo(mt.price(ra[0]))?.totalProfit ?? -1;
        const sb = mt.snipeInfo(mt.price(rb[0]))?.totalProfit ?? -1;
        if (sa !== sb) return sb - sa;
      } else if ((sortMode === 'trend_up' || sortMode === 'trend_down') && mt) {
        const ea = mt.price(ra[0]);
        const eb = mt.price(rb[0]);
        const okA = ea && mt.isListed(ea) && mt.historyPoints(ea).length >= 3;
        const okB = eb && mt.isListed(eb) && mt.historyPoints(eb).length >= 3;
        const ta = okA ? mt.pctChange(ea) : (sortMode === 'trend_up' ? -999 : 999);
        const tb = okB ? mt.pctChange(eb) : (sortMode === 'trend_up' ? -999 : 999);
        if (ta !== tb) return sortMode === 'trend_up' ? tb - ta : ta - tb;
      } else if (sortMode === 'supply') {
        const qa = window.WOW_MARKET_SCAN_DATA?.prices?.[ra[0]]?.qty || 0;
        const qb = window.WOW_MARKET_SCAN_DATA?.prices?.[rb[0]]?.qty || 0;
        if (qa !== qb) return (qa > qb ? 1 : -1) * dir;
      } else if (sortMode === 'ah') {
        const pa = window.WOW_MARKET_SCAN_DATA?.prices?.[ra[0]]?.minBuyout || 0;
        const pb = window.WOW_MARKET_SCAN_DATA?.prices?.[rb[0]]?.minBuyout || 0;
        if (pa !== pb) return (pa > pb ? 1 : -1) * dir;
      } else if (sortMode === 'ah_asc') {
        const pa = window.WOW_MARKET_SCAN_DATA?.prices?.[ra[0]]?.minBuyout || 0;
        const pb = window.WOW_MARKET_SCAN_DATA?.prices?.[rb[0]]?.minBuyout || 0;
        if (pa > 0 && pb > 0 && pa !== pb) return pa - pb;
        if (pa > 0 && pb === 0) return -1;
        if (pa === 0 && pb > 0) return 1;
      }
      let va;
      let vb;
      if (sortMode === 'ilvl') {
        va = ra[3];
        vb = rb[3];
      } else if (sortMode === 'req') {
        va = (ra[4] || 0) * 1000 + ra[3];
        vb = (rb[4] || 0) * 1000 + rb[3];
      } else if (sortMode === 'sell') {
        va = ra[9] || 0;
        vb = rb[9] || 0;
      } else if (sortMode === 'quality') {
        va = ra[2];
        vb = rb[2];
      } else {
        va = mt?.itemSortScore ? mt.itemSortScore(ra, rawQ) : ((ra[10] & 1) * 1e7 + ra[0]);
        vb = mt?.itemSortScore ? mt.itemSortScore(rb, rawQ) : ((rb[10] & 1) * 1e7 + rb[0]);
      }
      if (va !== vb) return (va > vb ? 1 : -1) * dir;
      if (ra[2] !== rb[2]) return rb[2] - ra[2];
      return ra[0] - rb[0];
    });

    return out;
  }

  function renderRow(i) {
    const { rows, meta } = indexCache;
    const r = rows[i];
    const id = r[0];
    const name = r[1];
    const q = Math.min(r[2], 5);
    const ilvl = r[3];
    const req = r[4] || '—';
    const kind = (meta.kinds && meta.kinds[r[6]]) || 'Item';
    const iconName = r[7] >= 0 && meta.icons && meta.icons[r[7]] ? meta.icons[r[7]] : 'inv_misc_questionmark';
    const bind = BIND_MAP[r[8]] ?? 'BoP';
    const sell = r[9] || 0;
    const isNew = (r[10] & 1) !== 0;
    const stats = r[14] || '';
    const sList = r[13] || [];

    let bossStr = '—';
    let instStr = bind === 'BoE' ? 'World / Crafted / BoE' : '';
    let instSlug = '';
    if (sList.length > 0 && meta.src && meta.src[sList[0]]) {
      const s0 = meta.src[sList[0]];
      instSlug = s0[0];
      bossStr = s0[1];
      const extraCount = new Set(sList.map((k) => meta.src[k] && meta.src[k][0])).size - 1;
      instStr = (meta.inst && meta.inst[s0[0]] ? meta.inst[s0[0]] : s0[0]) + (extraCount > 0 ? ` (+${extraCount} more)` : '');
    }

    const marketEntry = window.WOW_MARKET_SCAN_DATA?.prices?.[id];
    const marketPrice = marketEntry?.minBuyout || 0;
    const isArbitrage = marketPrice > 0 && sell > marketPrice;
    const mt = MT();
    const ch = window.WOW_MARKET_CHARTS;
    const deal = mt && mt.isDeal(marketEntry);
    const snipe = mt && mt.snipeInfo(marketEntry);
    const watched = mt && mt.watchlist.has(id);
    const flipQty = marketEntry?.qty || 1;
    const delta = mt && marketEntry ? mt.pctChange(marketEntry) : 0;
    const miniSpark = ch && marketEntry ? ch.miniSparklineSvg(marketEntry, 62, 18) : '';
    const deltaHtml = miniSpark
      ? `<span style="display:inline-flex;align-items:center;gap:0.3rem;margin-top:0.12rem;justify-content:flex-end;">${miniSpark}<span style="font-size:0.69rem;font-weight:700;color:${delta >= 0.08 ? '#4ade80' : (delta <= -0.08 ? '#f472b6' : '#94a3b8')};" title="Current price vs historical median">${mt.formatSignedPct(delta)}</span></span>`
      : '';
    const priceDisplay = marketPrice > 0
      ? `<div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.06rem;">
          <span style="color:#facc15;font-weight:700;" title="Live PvE AH Buyout (${flipQty} available${marketEntry?.s ? ` · Next tier ${formatCopper(marketEntry.s)}` : ''})">${formatCopper(marketPrice)}</span>
          ${isArbitrage ? `<span style="color:#4ade80;font-size:0.72rem;font-weight:700;" title="Buy and vendor: ${formatCopper(sell - marketPrice)} each">+${formatCopper(sell - marketPrice)} Flip${flipQty > 1 ? ` (×${flipQty})` : ''}</span>` : `<span style="color:#64748b;font-size:0.71rem;">${flipQty.toLocaleString()} on AH${marketEntry?.spd > 0 ? ` · <span style="color:#38bdf8;" title="Estimated daily sales & sale rate">${esc(mt.formatVelocity(marketEntry))}</span>` : ''}</span>`}
          ${deltaHtml}
          ${snipe ? `<span style="color:#4ade80;font-size:0.7rem;font-weight:700;" title="Tier 1 is ${Math.round(snipe.pctOff * 100)}% under Tier 2 (${formatCopper(snipe.secondBuyout)})">⚡ Snipe +${formatCopper(snipe.unitProfit)}</span>` : ''}
          ${deal ? `<span style="color:#f472b6;font-size:0.7rem;font-weight:700;" title="Usually goes for about ${formatCopper(mt.typicalLow(marketEntry))} at the low end">🏷 −${Math.round(mt.discount(marketEntry) * 100)}% vs usual</span>` : ''}
          ${mt && marketEntry ? `<span>${mt.sellHintChip(marketEntry)}</span>` : ''}
        </div>`
      : `<span style="color:#94a3b8;font-size:0.78rem;">Vendor: ${formatCopper(sell)}</span>`;
    const starBtn = mt && marketPrice > 0
      ? `<button type="button" data-star-id="${id}" aria-pressed="${watched}" aria-label="${watched ? 'Stop watching' : 'Watch'} ${esc(name)}" title="${watched ? 'Watching. Click to stop' : 'Watch this item for a price drop'}" style="background:none;border:none;padding:0 0.1rem;cursor:pointer;font-size:0.95rem;line-height:1;color:${watched ? '#fbbf24' : '#475569'};">${watched ? '★' : '☆'}</button>`
      : '';
    const listBtn = mt && marketPrice > 0
      ? `<button type="button" class="mkt-mini-btn" data-db-shop-id="${id}" data-db-shop-name="${esc(name)}" title="Add to your shopping list for /fm list">+ List</button>`
      : '';

    const bindBadge = bind
      ? `<span style="display:inline-block;padding:0.12rem 0.45rem;border-radius:4px;font-size:0.72rem;font-weight:700;background:${bind === 'BoE' ? 'rgba(34,197,94,0.16)' : 'rgba(245,158,11,0.16)'};color:${bind === 'BoE' ? '#4ade80' : '#fbbf24'};">${bind}</span>`
      : `<span style="color:#64748b;font-size:0.75rem;">—</span>`;

    const rowCat = (meta.cats && meta.cats[r[5]]) || '';
    const isRowConsumable = rowCat.startsWith('consumable') || ['Potions', 'Elixirs', 'Flasks', 'Scrolls', 'Bandages', 'Consumable'].includes(kind);
    const consumableEffect = (!stats && isRowConsumable) ? (window.WOW_CONSUMABLE_TOOLTIPS?.[id] || (name ? window.WOW_CONSUMABLE_TOOLTIPS?.[String(name).toLowerCase().trim()] : '')) : '';
    const cleanConsumableEffect = consumableEffect ? String(consumableEffect).replace(/^Use:\s*/i, '').trim() : '';

    return `
      <tr class="codex-db-row" data-row-idx="${i}" data-item-id="${id}" style="border-bottom:1px solid rgba(255,255,255,0.06);font-size:0.84rem;">
        <td style="padding:0.55rem 0.65rem;">
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <img src="${/^https?:\/\//i.test(iconName) ? esc(iconName) : `https://wow.zamimg.com/images/wow/icons/medium/${esc(iconName)}.jpg`}"
                 alt="" width="34" height="34" loading="lazy"
                 style="border-radius:6px;border:1.5px solid ${Q_COLORS[q]};background:#0f172a;flex-shrink:0;"
                 onerror="this.src='https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg'">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                ${starBtn}
                <button type="button" class="mkt-row-item-btn" data-inspect-id="${id}" data-inspect-name="${esc(name)}"
                        style="color:${Q_COLORS[q]};">${esc(name)}</button>
                <a href="https://www.wowhead.com/forever/item=${id}" target="_blank" rel="noopener noreferrer"
                   title="Open ${esc(name)} on Wowhead Forever" aria-label="Open ${esc(name)} on Wowhead Forever"
                   style="color:#64748b;font-size:0.72rem;text-decoration:none;">↗</a>
                ${marketPrice > 0 && mt ? `<a href="${esc(mt.umbralItemUrl(id))}" target="_blank" rel="noopener noreferrer" title="View ${esc(name)} on Umbral Market" aria-label="View ${esc(name)} on Umbral Market" style="color:#94a3b8;font-size:0.68rem;text-decoration:none;">UM↗</a>` : ''}
                ${listBtn}
                ${isNew ? '<span style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:0.05rem 0.38rem;border-radius:4px;font-size:0.66rem;font-weight:800;letter-spacing:0.04em;">NEW IN FOREVER</span>' : ''}
                ${window.WOW_GEAR_SETS_ITEM_MAP && window.WOW_GEAR_SETS_ITEM_MAP[id] ? `<button type="button" onclick="event.stopPropagation(); window.openGearSetModal(${window.WOW_GEAR_SETS_ITEM_MAP[id].setId})" style="background:rgba(168,85,247,0.18);color:#c084fc;border:1px solid rgba(168,85,247,0.38);padding:0.04rem 0.38rem;border-radius:4px;font-size:0.66rem;font-weight:700;cursor:pointer;" title="View Set Details">Set: ${esc(window.WOW_GEAR_SETS_ITEM_MAP[id].setName)}</button>` : ''}
                <span style="color:#64748b;font-size:0.72rem;">#${id}</span>
              </div>
              <div style="color:#94a3b8;font-size:0.75rem;">
                ${esc(kind)}${stats ? ` • <span style="color:#38bdf8;">${esc(stats)}</span>` : (cleanConsumableEffect ? ` • <span style="color:#4ade80;">${esc(cleanConsumableEffect)}</span>` : '')}
              </div>
            </div>
          </div>
        </td>
        <td style="padding:0.55rem 0.65rem;color:#cbd5e1;">
          ${instSlug ? `<button type="button" onclick="openDungeonLootModal('${esc(instSlug)}')" style="background:none;border:none;padding:0;color:#60a5fa;font-weight:600;cursor:pointer;text-align:left;font-size:0.82rem;">${esc(bossStr)}</button>` : `<span style="color:#94a3b8;">${esc(bossStr)}</span>`}
          ${instStr ? `<div style="font-size:0.73rem;color:#64748b;">${esc(instStr)}</div>` : ''}
        </td>
        <td style="padding:0.55rem 0.5rem;text-align:center;">${bindBadge}</td>
        <td style="padding:0.55rem 0.5rem;text-align:right;color:#cbd5e1;font-variant-numeric:tabular-nums;">${req}</td>
        <td style="padding:0.55rem 0.5rem;text-align:right;color:#f8fafc;font-weight:600;font-variant-numeric:tabular-nums;">${ilvl}</td>
        <td style="padding:0.55rem 0.65rem;text-align:right;font-variant-numeric:tabular-nums;">${priceDisplay}</td>
      </tr>
    `;
  }

  function updateTableOnly(mount, append = false) {
    const tbody = mount.querySelector('#codex-db-tbody');
    const countEl = mount.querySelector('#codex-db-count');
    const moreBtn = mount.querySelector('#codex-db-more');
    if (!tbody || !countEl || !moreBtn) return;

    const total = filteredIndices.length;
    countEl.textContent = `${total.toLocaleString('en-US')} item${total === 1 ? '' : 's'} matched`;

    if (total === 0) {
      const hasFilters = state.cat !== 'all' || state.cls >= 0 || state.minQuality > 0 || !!state.bind || !!state.inst
        || state.onlyNew || state.onlyDrops || state.onlySets || state.onlyAH || state.onlyFlips
        || state.onlyDeals || state.onlySnipes || state.onlyWatch || state.minLvl > 1 || state.maxLvl < 60;
      let unfilteredHits = 0;
      if (state.q && hasFilters && indexCache) {
        const ws = state.q.toLowerCase().split(/\s+/).map((w) => { const c = w.replace(/^\+/, ''); return ALIAS[c] || c; }).filter(Boolean);
        for (let i = 0; i < indexCache.n; i++) {
          if (ws.every((w) => indexCache.hay[i].indexOf(w) >= 0 || (/^\d+$/.test(w) && indexCache.rows[i][0] === Number(w)))) unfilteredHits++;
        }
      }
      const totalDbItems = (window.WOW_ITEM_DATABASE?.totalItems || 23975).toLocaleString('en-US');
      tbody.innerHTML = unfilteredHits > 0
        ? `<tr><td colspan="6" style="padding:2rem;text-align:center;color:#cbd5e1;">No items match <strong>"${esc(state.q)}"</strong> under your active filters — but <strong style="color:#4ade80;">${unfilteredHits.toLocaleString('en-US')} item${unfilteredHits === 1 ? '' : 's'}</strong> match across all ${totalDbItems} items.<div style="margin-top:0.75rem;"><button type="button" data-clear-keep-q="1" class="btn-primary" style="padding:0.45rem 1.05rem;font-size:0.82rem;border-radius:999px;cursor:pointer;">Show all ${unfilteredHits.toLocaleString('en-US')} match${unfilteredHits === 1 ? '' : 'es'} for "${esc(state.q)}"</button></div></td></tr>`
        : `<tr><td colspan="6" style="padding:2rem;text-align:center;color:#94a3b8;">No items match your current filters. Click "Reset Filters" to view all ${totalDbItems} items.</td></tr>`;
      moreBtn.style.display = 'none';
      return;
    }

    const start = append ? Math.max(0, state.shown - 50) : 0;
    const slice = filteredIndices.slice(start, state.shown);
    const html = slice.map(renderRow).join('');
    if (append) {
      tbody.insertAdjacentHTML('beforeend', html);
    } else {
      tbody.innerHTML = html;
    }

    const remaining = total - state.shown;
    if (remaining > 0) {
      moreBtn.style.display = 'inline-flex';
      moreBtn.textContent = `Load ${Math.min(50, remaining)} More Items (${remaining.toLocaleString('en-US')} remaining)`;
    } else {
      moreBtn.style.display = 'none';
    }
  }

  window.renderCodexItemDatabase = function (overrideState = null) {
    const mount = document.getElementById('codex-database-mount');
    if (!mount) return;
    const idx = ensureIndex();
    if (!idx) return;

    if (overrideState && typeof overrideState === 'object') {
      if (overrideState.preset && PRESETS[overrideState.preset]) {
        state = { ...INITIAL_STATE, ...PRESETS[overrideState.preset].patch, preset: overrideState.preset };
      } else {
        state = { ...INITIAL_STATE, ...overrideState };
      }
    } else {
      const requestedView = applyHashParams();
      if (requestedView === 'pulse' && typeof window.renderMarketPulse === 'function') {
        window.renderMarketPulse();
        return;
      }
      if (requestedView === 'craft' && typeof window.renderCraftProfitFinder === 'function') {
        window.renderCraftProfitFinder();
        return;
      }
      if (requestedView === 'de' && typeof window.renderDisenchantFlips === 'function') {
        window.renderDisenchantFlips();
        return;
      }
    }

    const { db, meta } = idx;
    const instEntries = Object.entries(meta.inst || {});
    const market = window.WOW_MARKET_SCAN_DATA;
    const marketCount = market?.totalItems || Object.keys(market?.prices || {}).length || 0;
    const flipsCount = market?.vendorFlips?.length || 0;
    const scanDateStr = market?.lastScanTime ? new Date(market.lastScanTime * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    const mtools = MT();
    const age = mtools ? mtools.scanAge() : null;
    const allMarketVals = Object.values(market?.prices || {});
    const dealCount = mtools ? allMarketVals.filter((p) => mtools.isDeal(p)).length : 0;
    const snipeCount = mtools ? allMarketVals.filter((p) => mtools.isSnipe(p)).length : 0;
    const pillStyle = (rgb, on) => `display:inline-flex;align-items:center;gap:0.35rem;padding:0.2rem 0.6rem;border-radius:999px;background:rgba(${rgb},${on ? 0.32 : 0.12});border:1px solid rgba(${rgb},0.45);font-size:0.75rem;font-weight:700;cursor:pointer;`;
    const watchLabel = () => {
      const n = mtools.watchlist.ids().length;
      const hits = mtools.watchlist.hits().length;
      return `Watchlist (${n})${hits ? ` · ${hits} at target!` : ''}`;
    };
    const pulseStripHtml = typeof window.buildMarketPulseStripHtml === 'function' ? window.buildMarketPulseStripHtml() : '';
    const colAriaSort = (key) => {
      if (state.sort === key) return ` aria-sort="${state.dir === 1 ? 'ascending' : 'descending'}"`;
      if (key === 'ah' && state.sort === 'ah_asc') return ' aria-sort="ascending"';
      return '';
    };

    mount.innerHTML = `
      <div class="codex-db-wrapper" style="display:flex;flex-direction:column;gap:1.05rem;">
        <div class="section-heading-bar" style="margin-bottom:0.2rem;">
          <div>
            <h2><span>📦</span> WoW Forever Item Database &amp; Market (${db.totalItems.toLocaleString('en-US')} Items)</h2>
            <p class="section-subtext">Search every weapon, armor piece, recipe, reagent, and boss drop extracted directly from the Build 1.60.1.71619 game client — including ${db.newInForeverItems.toLocaleString('en-US')} brand-new Classic+ items, ${db.revealedItems.toLocaleString('en-US')} detailed items, live BoE valuations, and ${(market?.historyDays?.length || 14)}-scan price graphs.</p>
            <div style="display:flex;align-items:center;gap:0.55rem;margin-top:0.45rem;flex-wrap:wrap;">
              <span style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.2rem 0.6rem;border-radius:999px;background:${age?.stale ? 'rgba(239,68,68,0.14)' : 'rgba(234,179,8,0.12)'};border:1px solid ${age?.stale ? 'rgba(239,68,68,0.4)' : 'rgba(234,179,8,0.3)'};color:${age?.stale ? '#fca5a5' : '#facc15'};font-size:0.75rem;font-weight:600;" title="${marketCount > 0 ? `Scanned ${scanDateStr} on ${market.activeRealm || 'PvE'}${market.sources > 1 ? ` from ${market.sources} players' scans` : ''}` : 'Requires ForeverMarket in-game scan'}">
                <span>💰</span> ${marketCount > 0 ? `${esc(market.activeRealm || 'PvE AH')}: ${marketCount.toLocaleString('en-US')} Prices (${age ? age.ago : scanDateStr})${age?.stale ? ' · stale' : ''}` : 'AH Pricing Ready'}
              </span>
              ${marketCount > 0 && typeof window.renderMarketPulse === 'function' ? `
                <button type="button" id="codex-db-pulse-pill" style="${pillStyle('56,189,248', true)}color:#bae6fd;" title="Open Market Pulse: Raid Night Baskets, Movers, Snipes, Volatility & Weekly Timing">
                  <span>📈</span> Market Pulse →
                </button>
              ` : ''}
              ${mtools && marketCount > 0 && snipeCount > 0 ? `
                <button type="button" id="codex-db-snipes-pill" aria-pressed="${state.onlySnipes}" style="${pillStyle('74,222,128', state.onlySnipes)}color:#4ade80;" title="Tier 1 buyout ≥22% below Tier 2 (instant relist snipes)">
                  <span>⚡</span> ${snipeCount} Snipes ${state.onlySnipes ? '✓' : ''}
                </button>
              ` : ''}
              ${flipsCount > 0 ? `
                <button type="button" id="codex-db-flips-pill" style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.2rem 0.6rem;border-radius:999px;background:${state.onlyFlips ? 'rgba(249,115,22,0.35)' : 'rgba(249,115,22,0.14)'};border:1px solid rgba(249,115,22,0.5);color:#fb923c;font-size:0.75rem;font-weight:700;cursor:pointer;" title="Toggle guaranteed vendor arbitrage flips">
                  <span>🔥</span> ${flipsCount} Vendor Flips ${state.onlyFlips ? '✓' : ''}
                </button>
              ` : ''}
              ${marketCount > 0 && typeof window.renderCraftProfitFinder === 'function' ? `
                <button type="button" id="codex-db-craft-pill" style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.2rem 0.6rem;border-radius:999px;background:rgba(74,222,128,0.14);border:1px solid rgba(74,222,128,0.45);color:#4ade80;font-size:0.75rem;font-weight:700;cursor:pointer;" title="Rank every recipe by profit at current AH prices">
                  <span>⚒️</span> Craft Profit Finder →
                </button>
              ` : ''}
              ${marketCount > 0 && typeof window.renderDisenchantFlips === 'function' ? `
                <button type="button" id="codex-db-de-pill" style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.2rem 0.6rem;border-radius:999px;background:rgba(168,85,247,0.14);border:1px solid rgba(168,85,247,0.45);color:#c084fc;font-size:0.75rem;font-weight:700;cursor:pointer;" title="Items worth more disenchanted than their AH price">
                  <span>✨</span> Disenchant Flips →
                </button>
              ` : ''}
              ${mtools && marketCount > 0 ? `
                <button type="button" id="codex-db-deals-pill" aria-pressed="${state.onlyDeals}" style="${pillStyle('244,114,182', state.onlyDeals)}color:#f472b6;" title="Listed 40%+ under what they usually sell for at the low end (needs 5+ days of price history)">
                  <span>🏷</span> ${dealCount} Deals ${state.onlyDeals ? '✓' : ''}
                </button>
                <button type="button" id="codex-db-watch-pill" aria-pressed="${state.onlyWatch}" style="${pillStyle('251,191,36', state.onlyWatch)}color:#fbbf24;" title="Starred items. Click to filter; open your lists from the 🛒 button">
                  <span>⭐</span> <span id="codex-db-watch-label">${watchLabel()}</span> ${state.onlyWatch ? '✓' : ''}
                </button>
                <button type="button" id="codex-db-lists-pill" style="${pillStyle('56,189,248', false)}color:#7dd3fc;" title="Your watchlist alert prices, shopping list, and My Realm AH upload">
                  <span>🛒</span> <span id="codex-db-shop-label">Lists (${mtools.shopping.count()})</span>
                </button>
                ${mtools.attributionHtml()}
              ` : ''}
            </div>
          </div>
        </div>

        ${pulseStripHtml}

        <!-- Quick Filter Presets -->
        <div class="mkt-preset-bar" aria-label="Quick market presets">
          <span style="font-size:0.72rem;color:#94a3b8;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Quick Views:</span>
          ${Object.entries(PRESETS).map(([k, p]) => `<button type="button" class="mkt-preset-btn ${state.preset === k ? 'active' : ''}" data-db-preset="${k}">${p.label}</button>`).join('')}
        </div>

        <!-- Filter Controls Bar -->
        <div style="background:rgba(15,23,42,0.75);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:1rem;display:flex;flex-direction:column;gap:0.85rem;">
          <div class="codex-db-filter-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:0.65rem;">
            <input type="search" id="codex-db-search" aria-label="Search items by name, stat, type, boss, or ID"
                   placeholder="🔍 Search name, +int, sword, VanCleef, or #ID..."
                   value="${esc(state.q)}"
                   style="grid-column:span 2;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.5rem 0.75rem;font-size:0.86rem;">

            <select id="codex-db-cat" aria-label="Filter items by category" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.5rem;font-size:0.84rem;">
              ${db.tree.map(([k, label]) => `<option value="${esc(k)}" ${state.cat === k ? 'selected' : ''}>${ k.includes(':') ? '— ' + esc(label) : esc(label) }</option>`).join('')}
            </select>

            <select id="codex-db-cls" aria-label="Filter items by usable class" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.5rem;font-size:0.84rem;">
              <option value="-1">All Classes</option>
              ${db.classes.map((c, i) => `<option value="${i}" ${state.cls === i ? 'selected' : ''}>Usable by ${esc(c)}</option>`).join('')}
            </select>

            <select id="codex-db-inst" aria-label="Filter items by dungeon drop source" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.5rem;font-size:0.84rem;">
              <option value="">All Sources (World &amp; Dungeons)</option>
              ${instEntries.map(([slug, name]) => `<option value="${esc(slug)}" ${state.inst === slug ? 'selected' : ''}>🏰 ${esc(name)}</option>`).join('')}
            </select>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.55rem;">
              <select id="codex-db-rar" aria-label="Filter items by minimum rarity" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.38rem 0.55rem;font-size:0.8rem;">
                <option value="0" ${state.minQuality === 0 ? 'selected' : ''}>Any Rarity</option>
                <option value="2" ${state.minQuality === 2 ? 'selected' : ''}>Uncommon (Green) &amp; Up</option>
                <option value="3" ${state.minQuality === 3 ? 'selected' : ''}>Rare (Blue) &amp; Up</option>
                <option value="4" ${state.minQuality === 4 ? 'selected' : ''}>Epic (Purple) &amp; Up</option>
                <option value="5" ${state.minQuality === 5 ? 'selected' : ''}>Legendary Only</option>
              </select>

              <select id="codex-db-bind" aria-label="Filter items by binding type" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.38rem 0.55rem;font-size:0.8rem;">
                <option value="" ${state.bind === '' ? 'selected' : ''}>Any Binding</option>
                <option value="BoP" ${state.bind === 'BoP' ? 'selected' : ''}>Bind on Pickup (BoP)</option>
                <option value="BoE" ${state.bind === 'BoE' ? 'selected' : ''}>Bind on Equip (BoE)</option>
              </select>

              <div style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.8rem;color:#cbd5e1;">
                <span>Req Lvl:</span>
                <input type="number" id="codex-db-minlvl" aria-label="Minimum required level" min="1" max="60" value="${state.minLvl}" style="width:52px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:0.3rem;text-align:center;">
                <span>–</span>
                <input type="number" id="codex-db-maxlvl" aria-label="Maximum required level" min="1" max="60" value="${state.maxLvl}" style="width:52px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:0.3rem;text-align:center;">
              </div>

              <label style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.8rem;color:#34d399;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="codex-db-new" aria-label="Only show items new in WoW Forever" ${state.onlyNew ? 'checked' : ''}>
                ✦ New in Forever (${db.newInForeverItems.toLocaleString('en-US')})
              </label>

              <label style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.8rem;color:#60a5fa;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="codex-db-drops" aria-label="Only show boss drops" ${state.onlyDrops ? 'checked' : ''}>
                ⚔️ Boss Drops Only
              </label>

              <label style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.8rem;color:#c084fc;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="codex-db-sets" aria-label="Only show items that belong to gear sets" ${state.onlySets ? 'checked' : ''}>
                🛡️ Armor Sets Only
              </label>

              <label style="display:inline-flex;align-items:center;gap:0.35rem;font-size:0.8rem;color:#facc15;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="codex-db-ah" aria-label="Only show items with active live AH listings" ${state.onlyAH ? 'checked' : ''}>
                🪙 AH Listed Only (${marketCount.toLocaleString('en-US')})
              </label>
            </div>

            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <select id="codex-db-sort" aria-label="Sort item database results" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:0.38rem 0.55rem;font-size:0.8rem;">
                <option value="new" ${state.sort === 'new' ? 'selected' : ''}>Sort: Newest / Forever First</option>
                <option value="ah" ${state.sort === 'ah' ? 'selected' : ''}>Sort: AH Buyout (High → Low)</option>
                <option value="ah_asc" ${state.sort === 'ah_asc' ? 'selected' : ''}>Sort: AH Buyout (Low → High)</option>
                <option value="snipe" ${state.sort === 'snipe' ? 'selected' : ''}>Sort: Biggest Instant Snipe</option>
                <option value="deal" ${state.sort === 'deal' ? 'selected' : ''}>Sort: Biggest Historical Deal</option>
                <option value="trend_down" ${state.sort === 'trend_down' ? 'selected' : ''}>Sort: Trending Down (Biggest Dips)</option>
                <option value="trend_up" ${state.sort === 'trend_up' ? 'selected' : ''}>Sort: Trending Up (Biggest Surges)</option>
                <option value="supply" ${state.sort === 'supply' ? 'selected' : ''}>Sort: Most Listed (AH Supply)</option>
                <option value="ilvl" ${state.sort === 'ilvl' ? 'selected' : ''}>Sort: Item Level (High → Low)</option>
                <option value="req" ${state.sort === 'req' ? 'selected' : ''}>Sort: Req Level (High → Low)</option>
                <option value="quality" ${state.sort === 'quality' ? 'selected' : ''}>Sort: Rarity (High → Low)</option>
                <option value="sell" ${state.sort === 'sell' ? 'selected' : ''}>Sort: Vendor Value (High → Low)</option>
                <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Sort: Name (A → Z)</option>
              </select>
              <button type="button" id="codex-db-share" style="background:rgba(56,189,248,0.14);color:#7dd3fc;border:1px solid rgba(56,189,248,0.35);border-radius:6px;padding:0.38rem 0.65rem;font-size:0.78rem;font-weight:600;cursor:pointer;" title="Copy shareable link to this filtered view">🔗 Share</button>
              <button type="button" id="codex-db-reset" style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid rgba(239,68,68,0.35);border-radius:6px;padding:0.38rem 0.7rem;font-size:0.78rem;font-weight:600;cursor:pointer;">Reset Filters</button>
            </div>
          </div>
        </div>

        <!-- Results Status Bar -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;padding:0 0.25rem;">
          <strong id="codex-db-count" style="color:#f5d061;font-size:0.92rem;">Loading...</strong>
          <span role="status" id="codex-db-sort-status" class="mkt-sr-only"></span>
          <span style="font-size:0.78rem;color:#94a3b8;">💡 Click any item name for full price charts, order-book depth &amp; craft analysis; hover for quick tooltip.</span>
        </div>

        <!-- Results Table -->
        <div class="mkt-table-region table-responsive-wrapper" tabindex="0" role="region" aria-labelledby="codex-db-count">
          <table style="width:100%;border-collapse:collapse;min-width:660px;">
            <caption class="mkt-sr-only">WoW Forever Item Database and Auction House Market</caption>
            <thead>
              <tr style="border-bottom:2px solid var(--border-subtle);text-align:left;font-size:0.76rem;color:var(--text-gold);text-transform:uppercase;letter-spacing:0.06em;background:rgba(0,0,0,0.25);">
                <th scope="col"${colAriaSort('name')}><button type="button" class="mkt-sort-btn" data-col-sort="name" aria-description="Sortable">Item &amp; Stats</button></th>
                <th scope="col" style="padding:0.65rem;">Drop Source / Instance</th>
                <th scope="col" style="padding:0.65rem;text-align:center;">Bind</th>
                <th scope="col"${colAriaSort('req')}><button type="button" class="mkt-sort-btn align-right" data-col-sort="req" aria-description="Sortable">Req</button></th>
                <th scope="col"${colAriaSort('ilvl')}><button type="button" class="mkt-sort-btn align-right" data-col-sort="ilvl" aria-description="Sortable">iLvl</button></th>
                <th scope="col"${colAriaSort('ah')}><button type="button" class="mkt-sort-btn align-right" data-col-sort="ah" aria-description="Sortable">Value / AH &amp; Trend</button></th>
              </tr>
            </thead>
            <tbody id="codex-db-tbody"></tbody>
          </table>
        </div>

        <div style="text-align:center;margin-top:0.4rem;">
          <button type="button" id="codex-db-more" class="btn-primary" style="padding:0.55rem 1.4rem;font-size:0.85rem;border-radius:999px;cursor:pointer;">Load 50 More Items</button>
        </div>
      </div>
    `;

    const tbody = mount.querySelector('#codex-db-tbody');
    if (tbody) {
      let activeRowIdx = -1;

      tbody.addEventListener('mouseover', (e) => {
        const tr = e.target.closest('tr[data-row-idx]');
        if (!tr) {
          activeRowIdx = -1;
          hideCodexItemTooltip();
          return;
        }
        const rowIdx = Number(tr.getAttribute('data-row-idx'));
        if (rowIdx !== activeRowIdx) {
          activeRowIdx = rowIdx;
          showCodexItemTooltip(e, rowIdx);
        }
      });

      tbody.addEventListener('mousemove', (e) => {
        const tooltip = document.getElementById('wow-item-tooltip');
        if (tooltip && !tooltip.hasAttribute('hidden') && typeof window.positionTooltip === 'function') {
          window.positionTooltip(e, tooltip);
        }
      });

      tbody.addEventListener('mouseleave', () => {
        activeRowIdx = -1;
        hideCodexItemTooltip();
      });

      tbody.addEventListener('focusin', (e) => {
        const tr = e.target.closest('tr[data-row-idx]');
        if (!tr) return;
        const rowIdx = Number(tr.getAttribute('data-row-idx'));
        const rect = e.target.getBoundingClientRect ? e.target.getBoundingClientRect() : { right: 120, top: 120 };
        showCodexItemTooltip({ clientX: rect.right, clientY: rect.top }, rowIdx);
      });

      tbody.addEventListener('focusout', () => {
        hideCodexItemTooltip();
      });

      tbody.addEventListener('click', (e) => {
        if (e.target.closest('button')) {
          hideCodexItemTooltip();
        }
        if (e.target.closest('[data-clear-keep-q]')) {
          window.renderCodexItemDatabase({ q: state.q });
          return;
        }
        const insp = e.target.closest('[data-inspect-id]');
        if (insp && typeof window.openCodexItemModal === 'function') {
          window.openCodexItemModal(Number(insp.dataset.inspectId), insp.dataset.inspectName || '');
          return;
        }
        const shopBtn = e.target.closest('[data-db-shop-id]');
        if (shopBtn && MT()) {
          MT().shopping.add(Number(shopBtn.dataset.dbShopId), 1, 0, shopBtn.dataset.dbShopName || '');
          shopBtn.textContent = '✓ Listed';
          shopBtn.classList.add('added');
          return;
        }
        const star = e.target.closest('[data-star-id]');
        if (star && MT()) {
          const on = MT().watchlist.toggle(Number(star.dataset.starId));
          star.textContent = on ? '★' : '☆';
          star.style.color = on ? '#fbbf24' : '#475569';
          star.setAttribute('aria-pressed', String(on));
          star.title = on ? 'Watching. Click to stop' : 'Watch this item for a price drop';
        }
      });
    }

    const refresh = () => {
      hideCodexItemTooltip();
      state.shown = 50;
      filteredIndices = filterAndSort();
      updateTableOnly(mount, false);
    };

    // Pulse strip quick clicks & preset chips
    mount.querySelectorAll('[data-pulse-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => window.openCodexItemModal?.(Number(btn.dataset.pulseInspect)));
    });
    mount.querySelector('#mkt-strip-open-pulse')?.addEventListener('click', () => {
      hideCodexItemTooltip();
      window.renderMarketPulse?.();
    });
    mount.querySelectorAll('[data-db-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.dbPreset;
        if (state.preset === key) {
          state = { ...INITIAL_STATE };
        } else if (PRESETS[key]) {
          state = { ...INITIAL_STATE, ...PRESETS[key].patch, preset: key };
        }
        window.renderCodexItemDatabase();
      });
    });

    // Sortable column header buttons with aria-sort management
    mount.querySelectorAll('[data-col-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const colKey = btn.dataset.colSort;
        if (state.sort === colKey) {
          state.dir = state.dir === 1 ? -1 : 1;
        } else if (colKey === 'ah' && state.sort === 'ah_asc') {
          state.sort = 'ah';
          state.dir = -1;
        } else {
          state.sort = colKey;
          state.dir = colKey === 'name' ? 1 : -1;
        }
        const sortSel = mount.querySelector('#codex-db-sort');
        if (sortSel) sortSel.value = state.sort;
        mount.querySelectorAll('thead th').forEach((th) => th.removeAttribute('aria-sort'));
        const activeTh = btn.closest('th');
        const dirLabel = state.dir === 1 ? 'ascending' : 'descending';
        if (activeTh) activeTh.setAttribute('aria-sort', dirLabel);
        refresh();
        const statusEl = mount.querySelector('#codex-db-sort-status');
        if (statusEl) statusEl.textContent = `Sorted by ${btn.textContent.trim()}, ${dirLabel}, ${filteredIndices.length} items`;
      });
    });

    const clearPresetUi = () => {
      state.preset = '';
      mount.querySelectorAll('.mkt-preset-btn.active').forEach((b) => b.classList.remove('active'));
    };

    let timer = null;
    mount.querySelector('#codex-db-search')?.addEventListener('input', (e) => {
      state.q = e.target.value.trim();
      clearPresetUi();
      clearTimeout(timer);
      timer = setTimeout(refresh, 90);
    });
    mount.querySelector('#codex-db-cat')?.addEventListener('change', (e) => { state.cat = e.target.value; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-cls')?.addEventListener('change', (e) => { state.cls = Number(e.target.value); clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-inst')?.addEventListener('change', (e) => { state.inst = e.target.value; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-rar')?.addEventListener('change', (e) => { state.minQuality = Number(e.target.value); clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-bind')?.addEventListener('change', (e) => { state.bind = e.target.value; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-minlvl')?.addEventListener('input', (e) => { state.minLvl = Math.max(1, Math.min(60, Number(e.target.value) || 1)); clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-maxlvl')?.addEventListener('input', (e) => { state.maxLvl = Math.max(1, Math.min(60, Number(e.target.value) || 60)); clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-new')?.addEventListener('change', (e) => { state.onlyNew = e.target.checked; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-drops')?.addEventListener('change', (e) => { state.onlyDrops = e.target.checked; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-sets')?.addEventListener('change', (e) => { state.onlySets = e.target.checked; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-ah')?.addEventListener('change', (e) => { state.onlyAH = e.target.checked; clearPresetUi(); refresh(); });
    mount.querySelector('#codex-db-pulse-pill')?.addEventListener('click', () => {
      hideCodexItemTooltip();
      window.renderMarketPulse();
    });
    mount.querySelector('#codex-db-snipes-pill')?.addEventListener('click', () => {
      state.onlySnipes = !state.onlySnipes;
      state.preset = state.onlySnipes ? 'snipes' : '';
      if (state.onlySnipes) { state.onlyAH = true; state.sort = 'snipe'; state.dir = -1; }
      window.renderCodexItemDatabase();
    });
    mount.querySelector('#codex-db-flips-pill')?.addEventListener('click', () => {
      state.onlyFlips = !state.onlyFlips;
      state.preset = '';
      if (state.onlyFlips) {
        state.onlyAH = true;
        state.sort = 'ah_asc';
      }
      window.renderCodexItemDatabase();
    });
    mount.querySelector('#codex-db-craft-pill')?.addEventListener('click', () => {
      hideCodexItemTooltip();
      window.renderCraftProfitFinder();
    });
    mount.querySelector('#codex-db-de-pill')?.addEventListener('click', () => {
      hideCodexItemTooltip();
      window.renderDisenchantFlips();
    });
    mount.querySelector('#codex-db-deals-pill')?.addEventListener('click', () => {
      state.onlyDeals = !state.onlyDeals;
      state.preset = '';
      if (state.onlyDeals) { state.sort = 'deal'; state.dir = -1; }
      window.renderCodexItemDatabase();
    });
    mount.querySelector('#codex-db-watch-pill')?.addEventListener('click', () => {
      state.onlyWatch = !state.onlyWatch;
      state.preset = '';
      window.renderCodexItemDatabase();
    });
    mount.querySelector('#codex-db-lists-pill')?.addEventListener('click', () => {
      if (typeof window.openMarketPanel === 'function') window.openMarketPanel(MT()?.watchlist.hits().length ? 'watch' : 'shop');
    });
    mount.querySelector('#codex-db-share')?.addEventListener('click', (e) => {
      const url = buildShareUrl();
      const btn = e.currentTarget;
      try { history.replaceState(null, '', url.slice(url.indexOf('#'))); } catch { /* ignore */ }
      const done = () => { btn.textContent = '✓ Link Copied'; setTimeout(() => { btn.textContent = '🔗 Share'; }, 1600); };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done, done);
      else done();
    });
    if (!listsListenerBound && mtools) {
      listsListenerBound = true;
      window.addEventListener('wowf-market-change', (ev) => {
        const w = document.getElementById('codex-db-watch-label');
        const s = document.getElementById('codex-db-shop-label');
        if (w) w.textContent = watchLabel();
        if (s) s.textContent = `Lists (${MT().shopping.count()})`;
        if (ev?.detail?.key === 'realm' && document.querySelector('#codex-database-mount .codex-db-wrapper')) {
          window.renderCodexItemDatabase();
        }
      });
    }
    mount.querySelector('#codex-db-sort')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.dir = (state.sort === 'name' || state.sort === 'ah_asc') ? 1 : -1;
      refresh();
    });
    mount.querySelector('#codex-db-reset')?.addEventListener('click', () => {
      state = { ...INITIAL_STATE };
      try { history.replaceState(null, '', '#database'); } catch { /* ignore */ }
      window.renderCodexItemDatabase();
    });
    mount.querySelector('#codex-db-more')?.addEventListener('click', () => {
      state.shown += 50;
      updateTableOnly(mount, true);
    });

    refresh();
  };
})();
