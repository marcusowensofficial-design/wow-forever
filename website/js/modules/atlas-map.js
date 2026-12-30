/**
 * World of Warcraft: Forever — Interactive Zoom/Pin World Atlas Map
 * Reuses all 44 zone WebP maps (images/maps/zones/<mapId>.webp) with toggleable
 * SVG pin layers for World Rares (all spawn points), Library Books, Flight Masters,
 * Forever Quests, and Gathering Nodes, plus zoom controls and 1-click /way copy.
 */
(function () {
  'use strict';

  const esc = window.escapeHtml || (s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const state = {
    zoneSlug: 'the-barrens',
    zoom: 1,
    layers: {
      rares: true,
      books: true,
      flight: true,
      quests: true,
      nodes: false
    },
    nodeFilter: null,
    nodeFilterLabel: '',
    selectedPin: null
  };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/^the\s+/, '').replace(/[^a-z0-9]/g, '');
  }

  function parseCoordsText(str) {
    const m = String(str || '').match(/(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const x = parseFloat(m[1]), y = parseFloat(m[2]);
    if (isNaN(x) || isNaN(y) || x <= 0 || y <= 0 || x > 100 || y > 100) return null;
    return { x, y };
  }

  function getZonesList() {
    const zObj = window.WOW_GATHERING_ZONES_DATA?.zones || {};
    return Object.values(zObj).sort((a, b) => a.name.localeCompare(b.name));
  }

  function collectZonePins(zone) {
    const zNorm = norm(zone.name);
    const pins = { rares: [], books: [], flight: [], quests: [], nodes: [] };

    // 1. World Rares (every spawn point)
    for (const r of window.WOW_WORLD_RARES_DATA || []) {
      if (norm(r.zone) !== zNorm) continue;
      const spawns = Array.isArray(r.spawns) ? r.spawns : [];
      spawns.forEach((sp, idx) => {
        if (sp && sp.x > 0 && sp.y > 0) {
          pins.rares.push({
            id: `rare-${r.id}-${idx}`,
            kind: 'rares',
            name: r.name,
            x: sp.x,
            y: sp.y,
            color: '#facc15',
            subtitle: `Lv ${r.levelText || '?'} ${r.type || 'Rare'} · Respawn: ${r.timerText || 'Unknown'}`,
            detail: (r.loot || []).filter(l => (l.quality ?? 0) >= 2).slice(0, 4).map(l => l.name).join(', ') || 'Rare spawn',
            zone: zone.name
          });
        }
      });
    }

    // 2. Library Books (40)
    const rawBooks = window.WOW_ATLAS_DATA?.libraryBooks || window.WOW_LIBRARY_BOOKS_DATA;
    const books = Array.isArray(rawBooks) ? rawBooks : (Array.isArray(rawBooks?.books) ? rawBooks.books : (Array.isArray(rawBooks?.items) ? rawBooks.items : []));
    for (const b of books) {
      if (norm(b.zone) !== zNorm) continue;
      const pt = parseCoordsText(b.coords);
      if (!pt) continue;
      pins.books.push({
        id: `book-${b.title}`,
        kind: 'books',
        name: b.title || b.name || 'Library Book',
        x: pt.x,
        y: pt.y,
        color: '#38bdf8',
        subtitle: `Hidden Library Book · ${zone.name}`,
        detail: b.detail || b.location || 'Collect for Legacy Library progress',
        zone: zone.name
      });
    }

    // 3. Flight Masters (78)
    const travel = window.WOW_TRAVEL_DATA;
    const nodes = Array.isArray(travel) ? travel : (travel?.flightMasters || travel?.nodes || Object.values(travel || {}).find(Array.isArray) || []);
    for (const fm of nodes) {
      if (!fm || norm(fm.zone) !== zNorm) continue;
      const x = Number(fm.x), y = Number(fm.y);
      if (!x || !y) continue;
      const fac = String(fm.faction || 'Neutral');
      pins.flight.push({
        id: `fm-${fm.id || fm.name}`,
        kind: 'flight',
        name: fm.name || 'Flight Master',
        x,
        y,
        color: fac.toLowerCase() === 'alliance' ? '#60a5fa' : (fac.toLowerCase() === 'horde' ? '#f87171' : '#34d399'),
        subtitle: `${fac} Flight Master`,
        detail: fm.npc ? `NPC: ${fm.npc}` : `${fac} flight point in ${zone.name}`,
        zone: zone.name
      });
    }

    // 4. Forever Quests (800)
    const quests = window.WOW_FOREVER_QUESTS_DATA?.quests || window.WOW_FOREVER_QUESTS_DATA || [];
    if (Array.isArray(quests)) {
      for (const q of quests) {
        if (!q || norm(q.zone) !== zNorm) continue;
        const pt = Array.isArray(q.coords) ? { x: Number(q.coords[0]), y: Number(q.coords[1]) } : parseCoordsText(q.coords);
        if (!pt || !pt.x || !pt.y) continue;
        pins.quests.push({
          id: `quest-${q.id || q.title}`,
          kind: 'quests',
          name: q.title || q.name || 'Forever Quest',
          x: pt.x,
          y: pt.y,
          color: '#a855f7',
          subtitle: `Lv ${q.level || '?'} Classic+ Quest${q.giver ? ` · ${q.giver}` : ''}`,
          detail: q.wowheadUrl ? `Quest #${q.id}` : `New in WoW Forever`,
          zone: zone.name
        });
      }
    }

    // 5. Gathering Nodes (sample/all coords from WOW_GATHERING_ZONES_DATA)
    const activeNodeFilter = Array.isArray(state.nodeFilter) && state.nodeFilter.length > 0
      ? new Set(state.nodeFilter.map((s) => String(s).toLowerCase()))
      : null;
    for (const n of zone.nodes || []) {
      if (activeNodeFilter && !activeNodeFilter.has(String(n.name || '').toLowerCase())) continue;
      for (const [x, y] of (n.coords || []).slice(0, 120)) {
        pins.nodes.push({
          id: `node-${n.id}-${x}-${y}`,
          kind: 'nodes',
          name: n.name,
          x,
          y,
          color: n.kind === 'herb' ? '#4ade80' : '#fb923c',
          subtitle: `${n.kind === 'herb' ? 'Herbalism' : 'Mining'} (Req ${n.skill || 1})`,
          detail: `${zone.name} resource spawn`,
          zone: zone.name
        });
      }
    }

    return pins;
  }

  function renderAtlasMap() {
    const mount = document.getElementById('atlas-interactive-map-mount');
    if (!mount) return;
    const zones = getZonesList();
    if (zones.length === 0) {
      mount.innerHTML = '<div style="padding:2rem;text-align:center;color:#94a3b8;">Zone map dataset not loaded.</div>';
      return;
    }
    const zone = zones.find(z => z.slug === state.zoneSlug) || zones[0];
    state.zoneSlug = zone.slug;
    const pins = collectZonePins(zone);

    const activePins = [];
    for (const key of ['nodes', 'quests', 'flight', 'books', 'rares']) {
      if (state.layers[key]) activePins.push(...pins[key]);
    }
    const sel = state.selectedPin;

    const quickZones = ['the-barrens', 'ashenvale', 'winterspring', 'eastern-plaguelands', 'stranglethorn-vale', 'tanaris', 'ungoro-crater', 'wetlands'];
    const layerDefs = [
      { key: 'rares', label: `💀 Rares (${pins.rares.length})`, color: '#facc15' },
      { key: 'books', label: `📖 Books (${pins.books.length})`, color: '#38bdf8' },
      { key: 'flight', label: `🦅 Flights (${pins.flight.length})`, color: '#60a5fa' },
      { key: 'quests', label: `❗ Quests (${pins.quests.length})`, color: '#a855f7' },
      { key: 'nodes', label: `🌿 Nodes (${pins.nodes.length})`, color: '#4ade80' }
    ];

    mount.innerHTML = `
      <div style="background:rgba(15,23,42,0.88);border:1px solid rgba(245,158,11,0.28);border-radius:12px;padding:1.1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.85rem;">
          <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">
            <label for="atlas-map-zone-select" style="font-size:0.82rem;font-weight:700;color:#fde68a;">Zone Map (44 Zones):</label>
            <select id="atlas-map-zone-select" aria-label="Select zone map"
              style="padding:0.42rem 0.7rem;border-radius:7px;background:#090d16;border:1px solid rgba(255,255,255,0.16);color:#f8fafc;font-size:0.84rem;">
              ${zones.map(z => `<option value="${esc(z.slug)}" ${z.slug === zone.slug ? 'selected' : ''}>${esc(z.name)} (${esc(z.levelRange || '1–60')} · ${esc(z.continent || '')})</option>`).join('')}
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.35rem;">
            <button type="button" class="btn-secondary" data-map-zoom="out" style="padding:0.3rem 0.6rem;font-size:0.8rem;cursor:pointer;">➖</button>
            <span style="font-size:0.78rem;color:#cbd5e1;min-width:44px;text-align:center;">${Math.round(state.zoom * 100)}%</span>
            <button type="button" class="btn-secondary" data-map-zoom="in" style="padding:0.3rem 0.6rem;font-size:0.8rem;cursor:pointer;">➕</button>
            <button type="button" class="btn-secondary" data-map-zoom="reset" style="padding:0.3rem 0.6rem;font-size:0.78rem;cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;margin-bottom:0.75rem;">
          ${layerDefs.map(l => `
            <button type="button" data-map-layer="${l.key}"
              style="padding:0.32rem 0.65rem;border-radius:999px;font-size:0.76rem;font-weight:700;cursor:pointer;border:1px solid ${state.layers[l.key] ? l.color : 'rgba(255,255,255,0.12)'};background:${state.layers[l.key] ? 'rgba(15,23,42,0.95)' : 'rgba(15,23,42,0.35)'};color:${state.layers[l.key] ? l.color : '#64748b'};">
              ${l.label}
            </button>
          `).join('')}
          ${state.layers.nodes && Array.isArray(state.nodeFilter) && state.nodeFilter.length > 0 ? `
            <span style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.24rem 0.6rem;border-radius:999px;font-size:0.74rem;font-weight:700;background:rgba(74,222,128,0.14);border:1px solid rgba(74,222,128,0.45);color:#4ade80;">
              Showing: ${esc(state.nodeFilterLabel || state.nodeFilter[0])} (${pins.nodes.length})
              <button type="button" id="atlas-map-clear-node-filter" style="background:none;border:none;color:#e2e8f0;font-size:0.72rem;font-weight:700;cursor:pointer;text-decoration:underline;padding:0 0.15rem;">Show all</button>
            </span>
          ` : ''}
        </div>

        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.85rem;">
          ${quickZones.filter(s => zones.some(z => z.slug === s)).map(s => {
            const z = zones.find(item => item.slug === s);
            return `<button type="button" data-quick-zone="${esc(s)}" style="padding:0.2rem 0.5rem;border-radius:5px;font-size:0.72rem;cursor:pointer;border:1px solid ${s === zone.slug ? '#facc15' : 'rgba(255,255,255,0.1)'};background:${s === zone.slug ? 'rgba(250,204,21,0.15)' : 'rgba(255,255,255,0.03)'};color:${s === zone.slug ? '#fde047' : '#94a3b8'};">${esc(z.name)}</button>`;
          }).join('')}
        </div>

        <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,300px);gap:1rem;align-items:start;">
          <div style="overflow:auto;max-height:640px;border-radius:10px;border:1px solid rgba(245,158,11,0.35);background:#070a12;">
            <div style="position:relative;width:${Math.round(state.zoom * 100)}%;min-width:100%;">
              <img src="images/maps/zones/${zone.mapId}.webp" alt="${esc(zone.name)} Interactive Atlas Map" style="display:block;width:100%;height:auto;">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
                ${activePins.map((p, i) => {
                  const r = p.kind === 'nodes' ? 0.55 : (p.kind === 'rares' ? 1.05 : 0.9);
                  const isSel = sel && sel.id === p.id;
                  return `<circle cx="${p.x}" cy="${p.y}" r="${isSel ? r * 1.45 : r}" fill="${p.color}" stroke="${isSel ? '#ffffff' : '#000000'}" stroke-width="${isSel ? 0.35 : 0.22}" data-pin-idx="${i}" style="cursor:pointer;"><title>${esc(p.name)} (${p.x}, ${p.y}) — ${esc(p.subtitle)}</title></circle>`;
                }).join('')}
              </svg>
            </div>
          </div>

          <div style="background:rgba(7,10,18,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:0.9rem;">
            <h4 style="margin:0 0 0.35rem;color:#fde68a;font-size:0.96rem;">📍 ${esc(zone.name)}</h4>
            <div style="font-size:0.76rem;color:#94a3b8;margin-bottom:0.75rem;">${esc(zone.continent || 'Azeroth')} · Levels ${esc(zone.levelRange || '1–60')} · ${activePins.length} visible pins</div>
            ${sel ? `
              <div style="padding:0.7rem;border-radius:8px;background:rgba(30,41,59,0.65);border:1px solid ${sel.color};margin-bottom:0.75rem;">
                <strong style="color:${sel.color};font-size:0.9rem;display:block;">${esc(sel.name)}</strong>
                <div style="font-size:0.75rem;color:#cbd5e1;margin-top:0.2rem;">${esc(sel.subtitle)}</div>
                <div style="font-size:0.74rem;color:#94a3b8;margin-top:0.25rem;">Coords: <strong>${sel.x}, ${sel.y}</strong></div>
                <div style="font-size:0.74rem;color:#94a3b8;margin-top:0.25rem;">${esc(sel.detail)}</div>
                <button type="button" id="atlas-map-copy-way" class="btn-primary" style="margin-top:0.55rem;width:100%;padding:0.38rem 0.6rem;font-size:0.76rem;cursor:pointer;">
                  📍 Copy /way ${esc(sel.zone)} ${sel.x} ${sel.y}
                </button>
              </div>
            ` : `
              <div style="padding:0.7rem;border-radius:8px;background:rgba(255,255,255,0.03);border:1px dashed rgba(255,255,255,0.14);font-size:0.78rem;color:#94a3b8;margin-bottom:0.75rem;">
                Click any colored pin on the map to inspect spawns, drops, and copy a 1-click TomTom <code>/way</code> macro.
              </div>
            `}
            <div style="font-size:0.75rem;font-weight:700;color:#cbd5e1;margin-bottom:0.35rem;text-transform:uppercase;">Top Rares &amp; POIs in Zone</div>
            <div style="max-height:290px;overflow-y:auto;display:flex;flex-direction:column;gap:0.28rem;">
              ${[...pins.rares, ...pins.books, ...pins.flight].slice(0, 25).map(p => `
                <button type="button" class="atlas-map-poi-btn" data-poi-id="${esc(p.id)}"
                  style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;text-align:left;padding:0.32rem 0.48rem;border-radius:6px;border:1px solid rgba(255,255,255,0.08);background:rgba(15,23,42,0.7);color:#e2e8f0;font-size:0.75rem;cursor:pointer;">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span style="color:${p.color};">●</span> ${esc(p.name)}</span>
                  <span style="color:#64748b;font-family:monospace;font-size:0.7rem;">${p.x},${p.y}</span>
                </button>
              `).join('') || '<span style="color:#64748b;font-size:0.76rem;">Toggle Quests or Nodes above to view zone markers.</span>'}
            </div>
          </div>
        </div>
      </div>
    `;

    mount.querySelector('#atlas-map-zone-select')?.addEventListener('change', (e) => {
      state.zoneSlug = e.target.value;
      state.selectedPin = null;
      renderAtlasMap();
    });
    mount.querySelectorAll('[data-quick-zone]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.zoneSlug = btn.dataset.quickZone;
        state.selectedPin = null;
        renderAtlasMap();
      });
    });
    mount.querySelectorAll('[data-map-zoom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.mapZoom;
        if (act === 'in') state.zoom = Math.min(2.5, +(state.zoom + 0.25).toFixed(2));
        else if (act === 'out') state.zoom = Math.max(1, +(state.zoom - 0.25).toFixed(2));
        else state.zoom = 1;
        renderAtlasMap();
      });
    });
    mount.querySelectorAll('[data-map-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.mapLayer;
        state.layers[k] = !state.layers[k];
        if (k === 'nodes' && !state.layers.nodes) {
          state.nodeFilter = null;
          state.nodeFilterLabel = '';
        }
        renderAtlasMap();
      });
    });
    mount.querySelector('#atlas-map-clear-node-filter')?.addEventListener('click', () => {
      state.nodeFilter = null;
      state.nodeFilterLabel = '';
      renderAtlasMap();
    });
    mount.querySelectorAll('circle[data-pin-idx]').forEach(c => {
      c.addEventListener('click', () => {
        state.selectedPin = activePins[Number(c.dataset.pinIdx)] || null;
        renderAtlasMap();
      });
    });
    mount.querySelectorAll('.atlas-map-poi-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.poiId;
        state.selectedPin = [...pins.rares, ...pins.books, ...pins.flight, ...pins.quests].find(p => p.id === id) || null;
        renderAtlasMap();
      });
    });
    mount.querySelector('#atlas-map-copy-way')?.addEventListener('click', (e) => {
      if (!state.selectedPin) return;
      const cmd = `/way ${state.selectedPin.zone} ${state.selectedPin.x} ${state.selectedPin.y} ${state.selectedPin.name}`;
      if (window.copyMacroToClipboard) window.copyMacroToClipboard(cmd, e.currentTarget);
      else if (navigator.clipboard) navigator.clipboard.writeText(cmd);
    });
  }

  window.initAtlasInteractiveMap = renderAtlasMap;
  window.openAtlasZoneMap = function (zoneSlug, opts = {}) {
    if (zoneSlug) state.zoneSlug = zoneSlug;
    state.zoom = 1;
    state.selectedPin = null;
    if (opts.nodes) state.layers.nodes = true;
    if (opts.nodeFilter) {
      state.nodeFilter = Array.isArray(opts.nodeFilter) ? opts.nodeFilter : [opts.nodeFilter];
      state.nodeFilterLabel = opts.nodeFilterLabel || state.nodeFilter[0] || '';
    } else {
      state.nodeFilter = null;
      state.nodeFilterLabel = '';
    }
    document.querySelector('.nav-tab-btn[data-tab="atlas"]')?.click();
    document.querySelector('.atlas-subnav-btn[data-subtab="map"]')?.click();
    renderAtlasMap();
    const mount = document.getElementById('atlas-interactive-map-mount');
    if (mount?.scrollIntoView) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      mount.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };
})();
