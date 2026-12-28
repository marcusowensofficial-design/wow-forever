/**
 * World of Warcraft: Forever - Main Application Orchestrator
 * Bootstraps all feature modules on DOMContentLoaded.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Site Lifecycle & Phase Engine
  if (typeof window.applySitePhase === 'function') window.applySitePhase();

  // 1. Navigation & Countdown Timers
  if (typeof initCountdowns === 'function') initCountdowns();
  if (typeof initNavigation === 'function') initNavigation();
  if (typeof initBetaDurationTracker === 'function') initBetaDurationTracker();

  // 2. News & Dispatch Hub
  if (typeof initNewsHub === 'function') initNewsHub();

  // 3. Content Codex & Dungeons Explorer
  if (typeof initCodex === 'function') initCodex();
  if (typeof initAtlas === 'function') initAtlas();
  if (typeof initLegacyCalculator === 'function') initLegacyCalculator();
  if (typeof renderDungeonCurve === 'function') renderDungeonCurve();
  if (typeof renderQoLGrid === 'function') renderQoLGrid();
  if (typeof renderEngineSpecs === 'function') renderEngineSpecs();

  // 4. Camping & Professions Hub
  if (typeof initProfessionsHub === 'function') initProfessionsHub();
  if (typeof initCampingHub === 'function') initCampingHub();
  if (typeof renderMountsGallery === 'function') renderMountsGallery();
  if (typeof renderStatsAndCaps === 'function') renderStatsAndCaps();
  if (typeof initTransmogDemo === 'function') initTransmogDemo();
  if (typeof initEngineVisualDemo === 'function') initEngineVisualDemo();
  if (typeof renderProfessionPassives === 'function') renderProfessionPassives();
  if (typeof renderGameEditions === 'function') renderGameEditions();
  if (typeof renderMegarealms === 'function') renderMegarealms();

  // 5. Interactive Class & Race Planner
  if (typeof initClassRacePlanner === 'function') initClassRacePlanner();

  // 6. Class Deep Dives & Weapons Hub
  if (typeof initClassDeepDives === 'function') initClassDeepDives();
  if (typeof initWeaponsHub === 'function') initWeaponsHub();

  // 7. Interactive Beta Tools & Reverse-Engineered Features
  if (typeof initBiSLists === 'function') initBiSLists();
  if (typeof initTierListMaker === 'function') initTierListMaker();
  if (typeof initDownrankCalculator === 'function') initDownrankCalculator();
  if (typeof initHiddenItemsTracker === 'function') initHiddenItemsTracker();
  if (typeof initUniversalSearch === 'function') initUniversalSearch();
  if (typeof initGuidesHub === 'function') initGuidesHub();
  if (typeof initMurlocCounter === 'function') initMurlocCounter();
  if (typeof initAddonHub === 'function') initAddonHub();
  if (typeof window.initWeeklyDashboard === 'function') window.initWeeklyDashboard();
  if (typeof window.initHardcorePlanner === 'function') window.initHardcorePlanner();
  if (typeof window.initClassDiffBrief === 'function') window.initClassDiffBrief();
});
