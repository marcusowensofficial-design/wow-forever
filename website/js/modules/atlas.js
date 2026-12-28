/**
 * World of Warcraft: Forever - World Atlas, Rares & Honor Hub Module
 * Manages the World Atlas tab:
 * 1. 34 World Rares Radar with 1-click /target macro copy & zone filters
 * 2. 40 Hidden Library Books Tracker with localStorage progress & milestone rewards
 * 3. PvP Rank Points Weekly Schedule, Caps, and Battleground Arenas
 */

function initAtlas() {
  setupAtlasSubNav();
  checkAtlasHash();
  renderRaresRadar();
  renderBooksTracker();
  renderPvPSchedule();
  if (typeof window.initAtlasDungeons === 'function') window.initAtlasDungeons();

  window.addEventListener('hashchange', checkAtlasHash);
}

function checkAtlasHash() {
  const hash = (window.location.hash || '').toLowerCase();
  if (hash.startsWith('#atlas')) {
    const sub = hash.split('/')[1]?.split('#')[0];
    if (sub) {
      const btn = document.querySelector(`.atlas-subnav-btn[data-subtab="${sub}"]`);
      if (btn) btn.click();
    }
  }
}


function setupAtlasSubNav() {
  const subNavBtns = document.querySelectorAll('.atlas-subnav-btn');
  const panels = document.querySelectorAll('.atlas-subtab-panel');

  subNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSub = btn.getAttribute('data-subtab');
      subNavBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('hidden', '');
      });

      btn.classList.add('active');
      const targetPanel = document.getElementById(`atlas-subtab-${targetSub}`);
      if (targetPanel) {
        targetPanel.removeAttribute('hidden');
        targetPanel.classList.add('active');
      }

      if (targetSub === 'pets' && typeof window.initHunterPets === 'function') {
        const mount = document.getElementById('atlas-hunter-pets-mount');
        if (mount && (!mount.hasChildNodes() || mount.children.length === 0)) {
          window.initHunterPets();
        }
      }

      if (targetSub === 'map' && typeof window.initAtlasInteractiveMap === 'function') {
        window.initAtlasInteractiveMap();
      }

      if (targetSub === 'dungeons' && typeof window.initAtlasDungeons === 'function') {
        window.initAtlasDungeons();
      }

      if (targetSub === 'travel' && typeof window.initAtlasTravel === 'function') {
        window.initAtlasTravel();
      }
    });
  });
}

/* ==========================================================================
   1. WORLD RARES RADAR
   ========================================================================== */
function renderRaresRadar() {
  const container = document.getElementById('atlas-rares-grid') || document.getElementById('rares-grid-container');
  const searchInput = document.getElementById('atlas-rare-search') || document.getElementById('rares-search-input');
  const zonePills = document.querySelectorAll('#atlas-zone-filters .atlas-pill');
  if (!container || (!window.WOW_ATLAS_DATA?.rares && !window.WOW_WORLD_RARES_DATA)) return;

  const rawRares = window.WOW_WORLD_RARES_DATA ? window.WOW_WORLD_RARES_DATA.map(r => {
    const notableLoot = (r.loot || []).filter(l => (l.quality ?? 0) >= 2);
    const displayLoot = notableLoot.length > 0 ? notableLoot : (r.loot || []).slice(0, 3);
    return {
      name: r.name,
      zone: r.zone,
      level: r.levelText,
      coords: r.spawns && r.spawns.length > 0 ? `${r.spawns[0].x}, ${r.spawns[0].y}${r.spawns.length > 1 ? ` (+${r.spawns.length - 1} spots)` : ''}` : '—',
      firstCoord: r.spawns && r.spawns.length > 0 ? `${r.spawns[0].x} ${r.spawns[0].y}` : '',
      respawn: r.timerText !== '—' ? r.timerText : '',
      elite: Boolean(r.elite),
      tameable: r.isTameable ? (r.type || 'Beast') : '',
      lore: `${r.type} rare spawn in ${r.zone} (${r.spawns ? r.spawns.length : 1} confirmed spawn point${r.spawns && r.spawns.length === 1 ? '' : 's'}).`,
      macro: `/tar ${r.name}`,
      drops: displayLoot.map(l => ({
        name: l.name,
        quality: l.quality ?? 2,
        type: l.pct != null ? `${l.pct}% Drop` : '',
        stats: ''
      }))
    };
  }) : (window.WOW_ATLAS_DATA?.rares || []);

  const rares = rawRares;
  const countAllEl = document.getElementById('rares-count-all');
  if (countAllEl) countAllEl.textContent = String(rares.length);
  let activeZone = 'all';

  let huntedRares = new Set();
  try {
    const saved = localStorage.getItem('wow_forever_rares_hunted');
    if (saved) huntedRares = new Set(JSON.parse(saved));
  } catch {}

  function toggleRare(name) {
    if (huntedRares.has(name)) {
      huntedRares.delete(name);
    } else {
      huntedRares.add(name);
    }
    try {
      localStorage.setItem('wow_forever_rares_hunted', JSON.stringify(Array.from(huntedRares)));
    } catch {}
    filterAndRender();
    if (window.showToast) {
      window.showToast(huntedRares.has(name) ? `Marked ${name} as Defeated!` : `Unmarked ${name}.`, 'info');
    }
  }
  window.toggleRareHunted = toggleRare;

  function filterAndRender() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const filtered = rares.filter(r => {
      let matchZone;
      if (activeZone === 'all') {
        matchZone = true;
      } else if (activeZone === 'unhunted') {
        matchZone = !huntedRares.has(r.name);
      } else {
        matchZone = r.zone.toLowerCase().includes(activeZone.toLowerCase());
      }

      const matchQuery = !query ||
        r.name.toLowerCase().includes(query) ||
        r.zone.toLowerCase().includes(query) ||
        r.lore.toLowerCase().includes(query) ||
        (r.drops && r.drops.some(d => (d.name && d.name.toLowerCase().includes(query)) || (d.stats && d.stats.toLowerCase().includes(query))));
      return matchZone && matchQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 2.5rem; text-align: center; color: var(--text-muted); background: rgba(0,0,0,0.3); border-radius: var(--radius-md);">
          <p>No world rares found matching "${escapeHtml(query || activeZone)}".</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(rare => {
      const isHunted = huntedRares.has(rare.name);
      return `
      <div class="atlas-rare-card ${rare.elite ? 'is-elite' : ''} ${isHunted ? 'is-hunted' : ''}">
        <div class="rare-card-header">
          <div>
            <h3 class="rare-name">${escapeHtml(rare.name)}</h3>
            <div class="rare-zone">📍 ${escapeHtml(rare.zone)}</div>
          </div>
          <div class="rare-badge-group">
            <span class="rare-level-pill">Lvl ${rare.level}</span>
            ${rare.elite ? '<span class="rare-elite-pill">Elite</span>' : ''}
            ${rare.tameable ? `<span class="rare-level-pill" style="color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4);">🐾 ${escapeHtml(rare.tameable)}</span>` : ''}
            ${isHunted ? '<span class="rare-level-pill" style="color: #34d399; border-color: rgba(16, 185, 129, 0.5); background: rgba(16, 185, 129, 0.15);">✓ Defeated</span>' : ''}
          </div>
        </div>

        <div class="rare-coords-box">
          <strong>Coords:</strong> ${escapeHtml(rare.coords)}
          ${rare.respawn ? `<div style="margin-top: 0.15rem; font-size: 0.76rem; color: #cbd5e1;">⏱️ Respawn: ${escapeHtml(rare.respawn)}</div>` : ''}
        </div>

        <p class="rare-lore-text">${escapeHtml(rare.lore)}</p>

        <div class="atlas-macro-box">
          <span class="atlas-macro-code">${escapeHtml(rare.macro)}</span>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <button type="button" class="btn-copy-macro" onclick="copyMacroToClipboard('${escapeHtml(rare.macro)}', this)" title="Copy /target macro to clipboard">
              📋 /target
            </button>
            <button type="button" class="btn-copy-macro tomtom" onclick="copyMacroToClipboard('/way ${escapeHtml(rare.zone)} ${escapeHtml(rare.firstCoord || rare.coords)} ${escapeHtml(rare.name)}', this)" title="Copy TomTom waypoint macro to clipboard">
              📍 /way
            </button>
            <button type="button" class="btn-copy-macro" style="${isHunted ? 'border-color: #10b981; color: #34d399; background: rgba(16, 185, 129, 0.15);' : ''}" onclick="toggleRareHunted('${rare.name.replace(/'/g, "\\'")}')">
              ${isHunted ? '✓ Hunted' : '○ Mark Hunted'}
            </button>
          </div>
        </div>

        ${rare.drops && rare.drops.length > 0 ? `
          <div class="rare-drops-section">
            <span class="rare-drops-title">Exclusive Drops &amp; Sets:</span>
            ${rare.drops.map(d => `
              <div class="rare-drop-item">
                <div class="rare-drop-top">
                  <strong class="q${d.quality ?? 3}" style="font-size: 0.85rem;">✦ ${escapeHtml(d.name)}</strong>
                  <span class="rare-drop-type">${escapeHtml(d.type || '')}</span>
                </div>
                ${d.stats || d.desc ? `<span class="rare-drop-stats">${escapeHtml(d.stats || d.desc)}</span>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
    }).join('');
  }

  zonePills.forEach(pill => {
    pill.addEventListener('click', () => {
      zonePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeZone = pill.getAttribute('data-zone') || 'all';
      filterAndRender();
    });
  });

  if (searchInput) searchInput.addEventListener('input', filterAndRender);
  filterAndRender();
}

window.copyMacroToClipboard = function(macroText, btnElement) {
  const originalText = btnElement.innerHTML;
  const onCopied = () => {
    btnElement.innerHTML = '✓ Copied!';
    btnElement.classList.add('copied');
    setTimeout(() => {
      btnElement.innerHTML = originalText;
      btnElement.classList.remove('copied');
    }, 1800);
  };
  const onFailed = () => {
    btnElement.innerHTML = 'Error';
    setTimeout(() => {
      btnElement.innerHTML = originalText;
    }, 1800);
  };

  if (window.copyTextToClipboard) {
    window.copyTextToClipboard(macroText, onCopied, onFailed);
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(macroText).then(onCopied).catch(onFailed);
  } else {
    onFailed();
  }
};

/* ==========================================================================
   2. HIDDEN LIBRARY BOOKS TRACKER
   ========================================================================== */
function renderBooksTracker() {
  const container = document.getElementById('atlas-books-list') || document.getElementById('books-list-container');
  const countBadge = document.getElementById('books-collected-count');
  const pctBadge = document.getElementById('books-collected-pct');
  const progressBar = document.getElementById('books-progress-fill') || document.getElementById('books-progress-bar');
  const searchInput = document.getElementById('atlas-book-search') || document.getElementById('books-search-input');
  const filterPills = document.querySelectorAll('#atlas-book-filters .atlas-pill');
  const data = window.WOW_LIBRARY_BOOKS_DATA;
  if (!container || !data) return;

  const books = data.books || [];
  let bookFilter = 'all';

  let collectedIds = new Set();
  try {
    const saved = localStorage.getItem('wow_forever_library_books');
    if (saved) {
      collectedIds = new Set(JSON.parse(saved));
    }
  } catch {
    // Ignore storage parse error
  }

  function updateProgress() {
    const count = collectedIds.size;
    const total = books.length || 40;
    const pct = Math.round((count / total) * 100);

    if (countBadge) countBadge.textContent = count;
    if (pctBadge) pctBadge.textContent = `${pct}%`;
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Milestone chips
    document.querySelectorAll('.milestone-chip').forEach(chip => {
      const req = parseInt(chip.getAttribute('data-req'), 10) || 0;
      if (count >= req) {
        chip.classList.add('achieved');
      } else {
        chip.classList.remove('achieved');
      }
    });
  }

  function toggleBook(id) {
    if (collectedIds.has(id)) {
      collectedIds.delete(id);
    } else {
      collectedIds.add(id);
    }
    try {
      localStorage.setItem('wow_forever_library_books', JSON.stringify(Array.from(collectedIds)));
    } catch {}
    updateProgress();
    renderList();
  }

  window.toggleLibraryBook = toggleBook;

  function renderList() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const filtered = books.filter(b => {
      const isCollected = collectedIds.has(b.id);
      if (bookFilter === 'collected' && !isCollected) return false;
      if (bookFilter === 'uncollected' && isCollected) return false;

      return !query ||
        b.name.toLowerCase().includes(query) ||
        b.zone.toLowerCase().includes(query) ||
        b.coords.toLowerCase().includes(query) ||
        b.detail.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: var(--text-muted); background: rgba(0,0,0,0.3); border-radius: var(--radius-md);">
          <p>No library books match your filter.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(book => {
      const isCollected = collectedIds.has(book.id);
      const questLinks = book.quests && typeof book.quests === 'object'
        ? Object.entries(book.quests).map(([side, qid]) => {
            const label = side === 'A' ? 'Alliance' : (side === 'H' ? 'Horde' : 'Quest');
            const color = side === 'A' ? '#60a5fa' : (side === 'H' ? '#f87171' : '#34d399');
            return `<a href="https://www.wowhead.com/forever/quest=${qid}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" style="font-size:0.7rem;font-weight:700;color:${color};background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);padding:0.1rem 0.4rem;border-radius:4px;text-decoration:none;">📜 ${label} Quest #${qid} ↗</a>`;
          }).join(' ')
        : '';
      return `
        <div class="atlas-book-row ${isCollected ? 'collected' : ''}" onclick="toggleLibraryBook('${book.id}')">
          <input type="checkbox" class="book-checkbox" aria-label="Mark ${escapeHtml(book.name)} as collected" ${isCollected ? 'checked' : ''} onclick="event.stopPropagation(); toggleLibraryBook('${book.id}');" />
          <span class="book-number">#${book.id}</span>
          <div class="book-details">
            <div class="book-title-row">
              <span class="book-name">${escapeHtml(book.name)}</span>
              <span class="book-zone">📍 ${escapeHtml(book.zone)}</span>
              ${book.verifiedSeen ? '<span style="font-size:0.68rem;color:#34d399;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.3);padding:0.05rem 0.35rem;border-radius:4px;font-weight:700;">✓ Live Verified</span>' : ''}
            </div>
            <div class="book-coords-text">Coords: <strong>${escapeHtml(book.coords)}</strong>${questLinks ? ` &nbsp;${questLinks}` : ''}</div>
            <div style="font-size: 0.78rem; color: #cbd5e1; margin-top: 0.15rem;">${escapeHtml(book.detail)}</div>
          </div>
          <button type="button" class="btn-copy-macro tomtom" style="margin-left: auto; align-self: center;" onclick="event.stopPropagation(); copyMacroToClipboard('/way ${escapeHtml(book.zone)} ${escapeHtml(book.coords)} ${escapeHtml(book.name)}', this)" title="Copy TomTom waypoint command">
            📍 /way
          </button>
        </div>
      `;
    }).join('');
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      bookFilter = pill.getAttribute('data-bfilter') || 'all';
      renderList();
    });
  });

  if (searchInput) searchInput.addEventListener('input', renderList);

  updateProgress();
  renderList();
}

/* ==========================================================================
   3. PVP RANK POINTS SCHEDULE & GEAR SETS
   ========================================================================== */
function renderPvPSchedule() {
  const tbody = document.getElementById('pvp-ranks-tbody') || document.getElementById('pvp-ranks-table-body');
  const setsGrid = document.getElementById('pvp-sets-grid');
  if (!tbody || !window.WOW_ATLAS_DATA?.pvp) return;

  const pvp = window.WOW_ATLAS_DATA.pvp;
  const ranks = pvp.ranks || [];
  const battlegrounds = pvp.battlegrounds || [];

  if (typeof window.renderPvPHubEnhanced === 'function') {
    window.renderPvPHubEnhanced();
  }

  tbody.innerHTML = ranks.map(r => {
    const levelReq = r.rank <= 3 ? 'Level 10+' : (r.rank === 4 ? 'Level 30+' : (r.rank <= 6 ? 'Level 40+' : (r.rank <= 10 ? 'Level 50+' : 'Level 60')));
    const totalRp = r.rpTotal ? `${r.rpTotal.toLocaleString()} Total` : '';
    const weekNote = r.earliestWeek ? ` · Wk ${r.earliestWeek}+` : '';
    return `
      <tr>
        <td><span class="pvp-rank-pill">Rank ${r.rank}</span></td>
        <td><span class="pvp-alliance-title">${escapeHtml(r.titleA)}</span></td>
        <td><span class="pvp-horde-title">${escapeHtml(r.titleH)}</span></td>
        <td><strong>${totalRp || `${r.rpNeeded.toLocaleString()} RP`}</strong>${r.rpTotal ? `<div style="font-size:0.72rem;color:#94a3b8;">+${r.rpNeeded.toLocaleString()} step${weekNote}</div>` : ''}</td>
        <td>
          <span style="color: #34d399; font-weight: 600;">
            ${levelReq} ✓ Active
          </span>
        </td>
        <td><span style="color: #cbd5e1;">${escapeHtml(r.unlock)}</span></td>
      </tr>
    `;
  }).join('');

  const bgs = window.WOW_BATTLEGROUNDS_DATA || battlegrounds;
  if (setsGrid && bgs.length > 0) {
    setsGrid.innerHTML = bgs.map(bg => {
      const isNew = bg.isNewInForever || bg.name === 'Darkspear Islands';
      const objectivesHtml = bg.objectives && bg.objectives.length > 0 ? `
        <div style="margin-top: 0.6rem; padding-top: 0.5rem; border-top: 1px solid rgba(255, 255, 255, 0.08);">
          <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 700; margin-bottom: 0.35rem;">Tactical Objectives &amp; Points:</div>
          <div style="display: flex; flex-direction: column; gap: 0.25rem;">
            ${bg.objectives.map(obj => `
              <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.78rem; background: rgba(255, 255, 255, 0.02); padding: 0.2rem 0.45rem; border-radius: 4px;">
                <span style="color: #cbd5e1;">${obj.icon || '📍'} <strong>${escapeHtml(obj.name)}</strong> <span style="color: #64748b; font-size: 0.7rem;">(${escapeHtml(obj.type)})</span></span>
                <span style="color: #38bdf8; font-family: monospace; font-size: 0.72rem;">${escapeHtml(obj.coords)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      return `
        <div class="pvp-set-card" style="border-color: ${isNew ? 'rgba(52, 211, 153, 0.4)' : 'rgba(255, 255, 255, 0.1)'};">
          <div class="pvp-set-header">
            <div style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
              <span class="pvp-set-name">⚔️ ${escapeHtml(bg.name)}</span>
              ${isNew ? '<span style="background: rgba(16, 185, 129, 0.2); color: #34d399; font-size: 0.65rem; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px; border: 1px solid rgba(16, 185, 129, 0.35);">NEW IN FOREVER</span>' : ''}
            </div>
            <span class="pvp-set-rank-req">${escapeHtml(bg.players || '15v15')}</span>
          </div>
          <div style="font-size: 0.82rem; color: #f59e0b; font-weight: 600; margin-top: 0.25rem;">
            Bracket Levels: ${escapeHtml(bg.levelBrackets || bg.levels || '10–60')}
          </div>
          <p class="pvp-set-items" style="margin-top: 0.25rem; color: #94a3b8; font-size: 0.82rem;">
            <strong>Objective:</strong> ${escapeHtml(bg.winCondition || bg.type || bg.kind || '')}
          </p>
          ${bg.factionContext ? `<div style="font-size: 0.75rem; color: #a5b4fc; margin-top: 0.25rem;">🚩 ${escapeHtml(bg.factionContext)}</div>` : ''}
          ${objectivesHtml}
        </div>
      `;
    }).join('');
  }
}

window.initAtlas = initAtlas;
