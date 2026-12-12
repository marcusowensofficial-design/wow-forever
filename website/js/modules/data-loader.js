/**
 * World of Warcraft: Forever - On-Demand Data Bundle Loader
 * Lazily loads heavy tab-specific data bundles (~29 MB total) only when needed,
 * cutting initial page-load JS significantly while preserving deduplicated Promise semantics.
 */
(function () {
  'use strict';

  const CACHE_VERSION = '1.60.1-71346.1211b';
  // Per-file content hashes for the lazy bundles, written by scripts/stamp-data-versions.mjs.
  // A bundle is only re-downloaded when its own content changes, not on every CACHE_VERSION bump.
  // FILE_VERSIONS:BEGIN
  const FILE_VERSIONS = {
    "js/data/bis-data.js": "949bb94bf8",
    "js/data/bis-enhancements-data.js": "613652f4d5",
    "js/data/bis-t1-data.js": "a32edd0b2c",
    "js/data/changes-data.js": "a0abcef45f",
    "js/data/class-progression-data.js": "9060c5bfad",
    "js/data/forever-instances-data.js": "49bfc9a573",
    "js/data/gear-sets-data.js": "2bde4989ae",
    "js/data/item-database-data.js": "af0ce77ccf",
    "js/data/market-data.js": "b9136d1ff1",
    "js/data/professions-data.js": "98d89bf242",
    "js/data/spec-coach-data.js": "cf4ca6769b",
    "js/data/tier1-raids-data.js": "8eb464ca8f",
    "js/data/undermine-reals-data.js": "0b76bb093d"
  };
  // FILE_VERSIONS:END
  const inflight = new Map();

  const BUNDLES = {
    bis30: {
      check: () => typeof window.WOW_BIS_DATA !== 'undefined' && !!window.WOW_BIS_DATA,
      files: ['js/data/bis-data.js'],
      onLoaded: () => {
        if (window.WOW_PROGRESSION_TOOLTIP?.resetCache) window.WOW_PROGRESSION_TOOLTIP.resetCache();
      }
    },
    bisT1: {
      check: () => !!window.WOW_BIS_DATA_T1,
      files: ['js/data/bis-t1-data.js']
    },
    tier1Raids: {
      check: () => !!window.WOW_TIER1_RAIDS_DATA,
      files: ['js/data/tier1-raids-data.js']
    },
    undermineReals: {
      check: () => !!window.WOW_UNDERMINE_REALS_DATA,
      files: ['js/data/undermine-reals-data.js']
    },
    bisEnhancements: {
      check: () => !!window.WOW_BIS_ENHANCEMENTS,
      files: ['js/data/bis-enhancements-data.js']
    },
    progression: {
      check: () => typeof window.WOW_PROGRESSION_DATA !== 'undefined' && !!window.WOW_PROGRESSION_DATA,
      files: ['js/data/class-progression-data.js'],
      onLoaded: () => {
        if (window.WOW_PROGRESSION_TOOLTIP?.resetCache) window.WOW_PROGRESSION_TOOLTIP.resetCache();
      }
    },
    specCoach: {
      check: () => !!window.WOW_SPEC_COACH_DATA,
      files: ['js/data/spec-coach-data.js']
    },
    professions: {
      check: () => typeof window.WOW_PROFESSIONS_DATA !== 'undefined' && !!window.WOW_PROFESSIONS_DATA,
      files: ['js/data/professions-data.js'],
      onLoaded: () => {
        if (window.WOW_BIS_RENDERERS?.resetRecipeCache) window.WOW_BIS_RENDERERS.resetRecipeCache();
      }
    },
    changes: {
      check: () => typeof window.WOW_CHANGES_DATA !== 'undefined' && !!window.WOW_CHANGES_DATA,
      files: ['js/data/changes-data.js']
    },
    instances: {
      check: () => !!window.WOW_FOREVER_INSTANCES_DATA,
      files: ['js/data/forever-instances-data.js']
    },
    gearSets: {
      check: () => !!window.WOW_GEAR_SETS,
      files: ['js/data/gear-sets-data.js']
    },
    database: {
      check: () => !!window.WOW_ITEM_DATABASE && !!window.WOW_MARKET_SCAN_DATA,
      files: ['js/data/item-database-data.js', 'js/data/market-data.js']
    },
    // AH prices alone, for live price badges in guides and professions (no 2 MB item database).
    market: {
      check: () => !!window.WOW_MARKET_SCAN_DATA,
      files: ['js/data/market-data.js']
    }
  };

  function loadScript(src) {
    if (inflight.has(src)) return inflight.get(src);
    const p = new Promise((resolve, reject) => {
      if (typeof document === 'undefined') {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `${src}?v=${FILE_VERSIONS[src] || CACHE_VERSION}`;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = (err) => {
        inflight.delete(src);
        reject(new Error(`Failed to load ${src}: ${err?.message || 'network error'}`));
      };
      document.head.appendChild(script);
    });
    inflight.set(src, p);
    return p;
  }

  function ensure(groupName) {
    const def = BUNDLES[groupName];
    if (!def) return Promise.resolve();
    if (def.check()) return Promise.resolve();
    return Promise.all(def.files.map(loadScript)).then(() => {
      if (typeof def.onLoaded === 'function') def.onLoaded();
    });
  }

  function ensureForTab(tabName) {
    const groups = [];
    if (tabName === 'weapons') groups.push('progression');
    else if (tabName === 'deepdives') groups.push('progression', 'specCoach');
    else if (tabName === 'bis') groups.push('bisEnhancements', 'bisT1', 'market');
    else if (tabName === 'atlas') groups.push('instances');
    else if (tabName === 'professions') groups.push('professions');
    else if (tabName === 'changes') groups.push('changes');
    else if (tabName === 'database') groups.push('database', 'gearSets');
    else if (tabName === 'codex') groups.push('database', 'instances', 'gearSets', 'tier1Raids', 'undermineReals');
    else if (tabName === 'vendors') groups.push('database');
    if (groups.length === 0) return Promise.resolve();
    return Promise.all(groups.map(ensure));
  }

  window.WOW_DATA_LOADER = {
    CACHE_VERSION,
    ensure,
    ensureForTab
  };
})();
