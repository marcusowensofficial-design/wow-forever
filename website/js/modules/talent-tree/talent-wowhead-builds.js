/**
 * World of Warcraft: Forever - Wowhead Talent Builds Module
 *
 * Resolves the name-keyed Wowhead Level 60 talent builds in window.WOW_WOWHEAD_TALENT_BUILDS
 * (js/data/wowhead-talent-builds-data.js) against window.WOW_TALENTS_DATA at runtime,
 * and renders the "Wowhead Talent Builds" dropdown selector, quick-switch spec chips,
 * and build description + Wowhead credit card inside the Talent Calculator.
 */
(function () {
  'use strict';

  const resolvedCache = {};

  function getTalentsData(classId) {
    const data = window.WOW_TALENTS_DATA;
    return data && data[classId] ? data[classId] : null;
  }

  function getCategorySlug(category) {
    const c = String(category || 'PvE').toLowerCase();
    if (c.includes('pvp')) return 'pvp';
    if (c.includes('raid') && c.includes('dungeon')) return 'raid-dungeon';
    if (c.includes('raid')) return 'raid';
    if (c.includes('dungeon')) return 'dungeon';
    if (c.includes('tank')) return 'tank';
    if (c.includes('leveling')) return 'leveling';
    if (c.includes('open world') || c.includes('solo') || c.includes('farm')) return 'world';
    return 'pve';
  }

  /**
   * Resolve all Wowhead specs & builds for a class into { [talentId]: rank } point maps.
   */
  function getSpecsForClass(classId) {
    if (resolvedCache[classId]) return resolvedCache[classId];
    const source = window.WOW_WOWHEAD_TALENT_BUILDS;
    const classData = getTalentsData(classId);
    const specList = source && source.classes && source.classes[classId];
    if (!Array.isArray(specList) || !classData) return [];

    const byName = {};
    classData.talents.forEach(t => { byName[t.name] = t; });

    const resolvedSpecs = specList.map(spec => {
      const resolvedBuilds = [];
      (spec.builds || []).forEach(build => {
        const points = {};
        let ok = true;
        Object.entries(build.talents || {}).forEach(([name, rank]) => {
          const t = byName[name];
          if (!t || rank > t.maxRank) {
            ok = false;
            return;
          }
          points[t.id] = rank;
        });
        if (ok) {
          resolvedBuilds.push(Object.assign({}, build, {
            classId,
            specId: spec.specId,
            specName: spec.name,
            specRole: spec.role,
            tree: spec.tree,
            categorySlug: getCategorySlug(build.category),
            points
          }));
        } else if (window.console) {
          console.warn(`[talent-wowhead-builds] Skipped ${classId}/${spec.specId}/${build.id}: talent mismatch with talents-data.js`);
        }
      });
      return {
        specId: spec.specId,
        name: spec.name,
        role: spec.role,
        tree: spec.tree,
        guideUrl: spec.guideUrl,
        builds: resolvedBuilds
      };
    });

    resolvedCache[classId] = resolvedSpecs;
    return resolvedSpecs;
  }

  function getBuildsForClass(classId) {
    const specs = getSpecsForClass(classId);
    const all = [];
    specs.forEach(s => s.builds.forEach(b => all.push(b)));
    return all;
  }

  function getBuildById(classId, buildId) {
    if (!buildId) return null;
    return getBuildsForClass(classId).find(b => b.id === buildId) || null;
  }

  function pointsEqual(a, b) {
    const aKeys = Object.keys(a || {}).filter(k => (a[k] || 0) > 0);
    const bKeys = Object.keys(b || {}).filter(k => (b[k] || 0) > 0);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every(k => Number(a[k]) === Number(b[k]));
  }

  /**
   * Match current calculator points to a Wowhead build, honoring preferredBuildId
   * when multiple Wowhead builds share an identical point layout (e.g. Raid & Dungeon).
   */
  function getActiveBuild(classId, points, preferredBuildId) {
    if (!points) return null;
    if (preferredBuildId) {
      const preferred = getBuildById(classId, preferredBuildId);
      if (preferred && pointsEqual(preferred.points, points)) {
        return preferred;
      }
    }
    return getBuildsForClass(classId).find(b => pointsEqual(b.points, points)) || null;
  }

  /**
   * Resolve which spec's quick-switch chips should be displayed for the active calculator state.
   */
  function resolveDisplaySpec(classId, currentSpecId, activeBuild, points) {
    const specs = getSpecsForClass(classId);
    if (!specs.length) return null;
    if (activeBuild) {
      const byActive = specs.find(s => s.specId === activeBuild.specId);
      if (byActive) return byActive;
    }
    if (currentSpecId) {
      const norm = String(currentSpecId).toLowerCase();
      const exact = specs.find(s => s.specId === norm || s.name.toLowerCase() === norm);
      if (exact) return exact;
    }
    // Fallback: detect dominant tree from allocated points
    const classData = getTalentsData(classId);
    if (classData && points) {
      const totals = [0, 1, 2].map(idx =>
        classData.talents.filter(t => t.tree === idx).reduce((sum, t) => sum + (points[t.id] || 0), 0)
      );
      const maxPts = Math.max(...totals);
      if (maxPts > 0) {
        const dominantTree = totals.indexOf(maxPts);
        const byTree = specs.find(s => s.tree === dominantTree);
        if (byTree) return byTree;
      }
    }
    return specs[0];
  }

  function getShortDisplayLabel(label, category) {
    const raw = String(label || '').trim();
    const cat = String(category || '').trim();
    if (!raw || !cat) return raw;
    // Avoid redundant prefix like badge "Raid" + "Raid: Standard Build" -> "Standard Build"
    const prefixes = [
      `${cat}:`,
      cat === 'Raid & Dungeon' ? 'PvE:' : '',
      cat === 'Raid & Dungeon' ? 'PvE Raid & Dungeon:' : ''
    ].filter(Boolean);
    for (const p of prefixes) {
      if (raw.toLowerCase().startsWith(p.toLowerCase())) {
        const rest = raw.slice(p.length).trim();
        if (rest) return rest;
      }
    }
    return raw;
  }

  /**
   * Render the "Wowhead Talent Builds" picker bar (branded <select> dropdown grouped by spec
   * + quick-switch pills for the currently viewed spec).
   */
  function renderPickerBar(classId, currentSpecId, activeBuild, points, escapeHtml) {
    const specs = getSpecsForClass(classId);
    const totalCount = specs.reduce((sum, s) => sum + s.builds.length, 0);
    if (!totalCount) return '';

    const activeId = activeBuild ? activeBuild.id : '';
    const displaySpec = resolveDisplaySpec(classId, currentSpecId, activeBuild, points);
    const sourceMeta = (window.WOW_WOWHEAD_TALENT_BUILDS && window.WOW_WOWHEAD_TALENT_BUILDS.meta) || {};
    const sourceUrl = sourceMeta.sourceUrl || 'https://www.wowhead.com/forever/guides';
    const classData = getTalentsData(classId);
    const className = classData ? classData.name : classId;

    const optgroupsHtml = specs.map(spec => {
      const optionsHtml = spec.builds.map(b => {
        const splitStr = b.split.join('/');
        const flexSuffix = b.totalPoints < 51 ? ` · ${b.totalPoints}p` : '';
        const selectedAttr = b.id === activeId ? ' selected' : '';
        const displayLabel = getShortDisplayLabel(b.label, b.category);
        return `
          <option value="${escapeHtml(b.id)}"${selectedAttr}>
            <span class="wh-opt-cat wh-cat-${escapeHtml(b.categorySlug)}">${escapeHtml(b.category)}</span><span class="wh-opt-sep"> — </span><span class="wh-opt-label">${escapeHtml(displayLabel)}</span><span class="wh-opt-split"> (${escapeHtml(splitStr + flexSuffix)})</span>
          </option>
        `;
      }).join('');
      return `<optgroup label="${escapeHtml(spec.name)} (${spec.builds.length} builds)">${optionsHtml}</optgroup>`;
    }).join('');

    const specChipsHtml = displaySpec ? displaySpec.builds.map(b => {
      const isActive = b.id === activeId;
      const shortSplit = b.split.join('/');
      const displayLabel = getShortDisplayLabel(b.label, b.category);
      return `
        <button type="button"
                class="talent-wh-chip wh-cat-${escapeHtml(b.categorySlug)} ${isActive ? 'is-active' : ''}"
                data-action="load-wowhead-build"
                data-wh-build-id="${escapeHtml(b.id)}"
                title="${escapeHtml(b.label)} (${shortSplit}) — Click to load this Wowhead build">
          <span class="talent-wh-chip-cat">${escapeHtml(b.category)}</span>
          <span class="talent-wh-chip-label">${escapeHtml(displayLabel)}</span>
          <span class="talent-wh-chip-split">${escapeHtml(shortSplit)}</span>
        </button>
      `;
    }).join('') : '';

    return `
      <div class="talent-wh-picker-wrap" role="region" aria-label="Wowhead Talent Builds">
        <div class="talent-wh-picker-top">
          <div class="talent-wh-brand">
            <label for="talent-wh-build-select" class="talent-wh-title">
              <span class="talent-wh-icon" aria-hidden="true">📚</span>
              <span>Wowhead Talent Builds</span>
            </label>
            <span class="talent-wh-count-badge">${totalCount} ${escapeHtml(className)} Builds</span>
          </div>

          <div class="talent-wh-select-shell">
            <select id="talent-wh-build-select" name="wowhead-talent-build" class="talent-wh-select">
              <button type="button">
                <selectedcontent></selectedcontent>
              </button>
              <option value=""${activeId ? '' : ' selected'}>Choose a Wowhead ${escapeHtml(className)} build (${totalCount} options)…</option>
              ${optgroupsHtml}
            </select>
          </div>

          <a href="${escapeHtml(displaySpec && displaySpec.guideUrl ? displaySpec.guideUrl : sourceUrl)}"
             target="_blank"
             rel="noopener noreferrer"
             class="talent-wh-credit-link"
             title="View original talent build guides on Wowhead">
            Credit: Wowhead ↗
          </a>
        </div>

        ${displaySpec && displaySpec.builds.length ? `
          <div class="talent-wh-spec-chips" aria-label="${escapeHtml(displaySpec.name)} Wowhead Builds">
            <span class="talent-wh-spec-chips-label">${escapeHtml(displaySpec.name)}:</span>
            <div class="talent-wh-chips-list">
              ${specChipsHtml}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  /**
   * Render the active Wowhead build description & credit strip below the picker.
   */
  function renderBuildInfoCard(activeBuild, escapeHtml) {
    if (!activeBuild) return '';
    const sourceMeta = (window.WOW_WOWHEAD_TALENT_BUILDS && window.WOW_WOWHEAD_TALENT_BUILDS.meta) || {};
    const collectedAt = sourceMeta.collectedAt || '';
    const keyTalents = (activeBuild.keyTalents || []).map(escapeHtml).join(', ');
    const splitStr = (activeBuild.split || [0, 0, 0]).join(' / ');
    const flexNote = activeBuild.totalPoints < 51
      ? ` · ${activeBuild.totalPoints}/51 pts (${51 - activeBuild.totalPoints} flex points left)`
      : ' · 51/51 pts';

    const descParagraphs = String(activeBuild.description || '')
      .split(/\n{2,}/)
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => `<p class="talent-wh-card-desc">${escapeHtml(p)}</p>`)
      .join('');

    return `
      <div class="talent-wh-info-card wh-cat-${escapeHtml(activeBuild.categorySlug)}" role="note" aria-label="Wowhead build description">
        <div class="talent-wh-card-head">
          <div class="talent-wh-card-title-row">
            <span class="talent-wh-cat-pill wh-cat-${escapeHtml(activeBuild.categorySlug)}">${escapeHtml(activeBuild.category)}</span>
            <strong class="talent-wh-card-name">${escapeHtml(activeBuild.specName)} — ${escapeHtml(activeBuild.label)}</strong>
            <span class="talent-wh-card-meta">${escapeHtml(splitStr)}${escapeHtml(flexNote)}</span>
          </div>
          ${keyTalents ? `<div class="talent-wh-card-key-talents"><span>Key talents:</span> ${keyTalents}</div>` : ''}
        </div>
        ${descParagraphs ? `<div class="talent-wh-card-body">${descParagraphs}</div>` : ''}
        <div class="talent-wh-card-foot">
          <span>
            Build &amp; description credited to
            <a href="${escapeHtml(activeBuild.guideUrl)}" target="_blank" rel="noopener noreferrer">Wowhead (${escapeHtml(activeBuild.specName)} Talent Guide) ↗</a>
          </span>
          <span class="talent-wh-foot-sep" aria-hidden="true">·</span>
          <a href="${escapeHtml(activeBuild.wowheadCalcUrl)}" target="_blank" rel="noopener noreferrer">Open on Wowhead Calculator ↗</a>
          ${collectedAt ? `<span class="talent-wh-foot-sep" aria-hidden="true">·</span><span class="talent-wh-foot-date">Synced ${escapeHtml(collectedAt)}</span>` : ''}
        </div>
      </div>
    `;
  }

  window.WOW_WOWHEAD_BUILDS_API = {
    getSpecsForClass,
    getBuildsForClass,
    getBuildById,
    getActiveBuild,
    renderPickerBar,
    renderBuildInfoCard
  };
})();
