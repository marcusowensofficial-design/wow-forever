/**
 * World of Warcraft: Forever - Navigation & Live Timers Module
 * Handles Countdowns, Beta Duration Tracker, and Top-Level Tab Switching.
 */

/* ==========================================================================
   1. REAL-TIME COUNTDOWN TIMERS
   ========================================================================== */
function initCountdowns() {
  const cfg = WOW_FOREVER_DATA.countdownTargets || {};
  const targetIso = {
    launch: cfg.globalLaunch,
    phase2: cfg.betaPhase2,
    betaEnds: cfg.betaEnds,
    nameReservation: cfg.nameReservation || "2026-10-27T10:00:00-07:00",
    nameReservationEnds: cfg.nameReservationEnds || "2026-11-03T10:00:00-08:00",
    raids: cfg.raidUnlock,
    hardcore: cfg.hardcoreLaunch || "2027-02-04T15:00:00-08:00"
  };

  const targets = {
    launch: new Date(targetIso.launch).getTime(),
    phase2: new Date(targetIso.phase2).getTime(),
    betaEnds: new Date(targetIso.betaEnds).getTime(),
    nameReservation: new Date(targetIso.nameReservation).getTime(),
    nameReservationEnds: new Date(targetIso.nameReservationEnds).getTime(),
    raids: new Date(targetIso.raids).getTime(),
    hardcore: new Date(targetIso.hardcore).getTime()
  };

  const temporalSupported = typeof Temporal !== 'undefined' && Temporal.Now && Temporal.Instant;
  const temporalTargets = {};
  if (temporalSupported) {
    Object.entries(targetIso).forEach(([key, iso]) => {
      try {
        temporalTargets[key] = Temporal.Instant.from(iso);
      } catch {
        temporalTargets[key] = null;
      }
    });
  }

  function getCountdownParts(key, fallbackMs) {
    if (temporalSupported && temporalTargets[key]) {
      try {
        const nowInstant = Temporal.Now.instant();
        if (Temporal.Instant.compare(nowInstant, temporalTargets[key]) >= 0) {
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        const diff = nowInstant.until(temporalTargets[key], { largestUnit: 'day', smallestUnit: 'second' });
        return { days: diff.days, hours: diff.hours, minutes: diff.minutes, seconds: diff.seconds };
      } catch {
        // Fallback to epoch math below
      }
    }
    const diff = Math.max(0, fallbackMs - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000)
    };
  }

  function update() {
    const now = Date.now();

    // 1. Pre-Launch / Early Name Reservation Countdown (Oct 27 – Nov 3) or Beta Ends
    const isPostBeta = now >= targets.betaEnds;
    if (isPostBeta && now < targets.nameReservation) {
      const parts = getCountdownParts('nameReservation', targets.nameReservation);
      renderTimerDigits('betaends', parts);
      renderTimerDigits('nameres', parts);
    } else if (now >= targets.nameReservation && now < targets.nameReservationEnds) {
      const parts = getCountdownParts('nameReservationEnds', targets.nameReservationEnds);
      renderTimerDigits('betaends', parts);
      renderTimerDigits('nameres', parts);
    } else {
      const parts = getCountdownParts('betaEnds', targets.betaEnds);
      renderTimerDigits('betaends', parts);
      renderTimerDigits('nameres', parts);
    }

    // 2. Global Launch Countdown (Nov 4, 2026)
    renderTimerDigits('launch', getCountdownParts('launch', targets.launch));

    // 3. Raid Unlock Countdown (Dec 9, 2026)
    renderTimerDigits('raids', getCountdownParts('raids', targets.raids));

    // 4. Hardcore Ruleset Launch Countdown (Feb 4, 2027)
    renderTimerDigits('hardcore', getCountdownParts('hardcore', targets.hardcore));
  }

  function renderTimerDigits(prefix, parts) {
    const dElem = document.getElementById(`${prefix}-days`);
    const hElem = document.getElementById(`${prefix}-hours`);
    const mElem = document.getElementById(`${prefix}-mins`);
    const sElem = document.getElementById(`${prefix}-secs`);

    if (dElem) dElem.textContent = String(parts.days).padStart(2, '0');
    if (hElem) hElem.textContent = String(parts.hours).padStart(2, '0');
    if (mElem) mElem.textContent = String(parts.minutes).padStart(2, '0');
    if (sElem) sElem.textContent = String(parts.seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   2. BETA DURATION TRACKER & TIMELINE WIDGET
   ========================================================================== */
function initBetaDurationTracker() {
  const targets = (typeof WOW_FOREVER_DATA !== 'undefined' && WOW_FOREVER_DATA.countdownTargets) ? WOW_FOREVER_DATA.countdownTargets : {};
  const totalDays = (typeof WOW_FOREVER_DATA !== 'undefined' && WOW_FOREVER_DATA.metadata?.betaTotalDays) ? WOW_FOREVER_DATA.metadata.betaTotalDays : 37;
  const start = new Date(targets.betaStart || "2026-09-17T10:00:00-07:00").getTime();
  const end = new Date(targets.betaEnds || "2026-10-23T10:00:00-07:00").getTime();
  const now = new Date().getTime();

  const totalDuration = end - start;
  const elapsed = Math.max(0, now - start);
  const percent = Math.min(100, Math.round((elapsed / totalDuration) * 100));

  // Clamped days elapsed calculation (strictly 1 to totalDays)
  const isPostBeta = now >= end;
  const daysElapsed = Math.min(totalDays, Math.max(1, Math.floor(elapsed / (1000 * 60 * 60 * 24)) + 1));
  const daysRemaining = Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));

  const progressFill = document.getElementById('beta-duration-progress-fill');
  const progressText = document.getElementById('beta-duration-progress-text');
  const daysBadge = document.getElementById('beta-days-badge');
  const phase2DayBadge = document.getElementById('beta-phase2-day-badge');
  const topTickerDayBadge = document.getElementById('top-ticker-day-elapsed');
  const weekStatusText = document.getElementById('beta-week-status-text');
  const currentWeek = Math.min(5, Math.max(1, Math.ceil(daysElapsed / 7)));

  if (progressFill) progressFill.style.width = `${percent}%`;
  if (progressText) {
    if (isPostBeta) {
      progressText.textContent = `Beta Concluded (${totalDays} of ${totalDays} Days • All 4 Phases Complete • Launched Nov 4)`;
    } else {
      progressText.textContent = `Day ${daysElapsed} of ${totalDays} Days (${percent}% elapsed • ${daysRemaining} days remaining)`;
    }
  }
  if (daysBadge) daysBadge.textContent = isPostBeta ? 'Beta Complete' : `${daysRemaining} Days Left`;
  // After global launch, count days since launch instead of freezing on the beta tally.
  const launch = new Date(targets.globalLaunch || "2026-11-04T15:00:00-08:00").getTime();
  const daysSinceLaunch = now >= launch ? Math.floor((now - launch) / (1000 * 60 * 60 * 24)) + 1 : 0;
  if (phase2DayBadge) {
    phase2DayBadge.textContent = daysSinceLaunch ? `Realms Online • Day ${daysSinceLaunch}` : (isPostBeta ? 'Beta Concluded' : `Day ${daysElapsed} of ${totalDays}`);
  }
  if (topTickerDayBadge) {
    topTickerDayBadge.textContent = daysSinceLaunch ? ` • Day ${daysSinceLaunch} since launch` : (isPostBeta ? '' : ` • Day ${daysElapsed} of ${totalDays}`);
  }
  const raidsUnlock = new Date(targets.raidUnlock || "2026-12-09T15:00:00-08:00").getTime();
  if (weekStatusText) {
    if (now >= raidsUnlock) {
      weekStatusText.textContent = 'Tier 1 Raids Live';
    } else if (daysSinceLaunch) {
      weekStatusText.textContent = 'Realms Online (Level 60)';
    } else {
      weekStatusText.textContent = isPostBeta ? 'Completed (5 of 5 Weeks)' : (daysElapsed > 35 ? `Week 5 of 5 (Extended)` : `Week ${currentWeek} of 5`);
    }
  }
}

/* ==========================================================================
   3. MAIN TAB NAVIGATION
   ========================================================================== */
let isRestoringHistoryState = false;

function initNavigation() {
  const tabButtons = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`tab-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      // Synchronize Blizzard top navbar active state
      const categoryMap = {
        overview: 'overview',
        news: 'news',
        guides: 'guides',
        changes: 'guides',
        codex: 'guides',
        milestones: 'guides',
        talents: 'talents',
        deepdives: 'talents',
        weapons: 'talents',
        planner: 'talents',
        downrank: 'talents',
        bis: 'bis',
        tierlist: 'bis',
        database: 'bis',
        tracker: 'bis',
        vendors: 'resources',
        atlas: 'resources',
        professions: 'resources',
        camping: 'resources',
        legacy: 'resources',
        addons: 'resources',
        systems: 'resources'
      };

      const activeCat = categoryMap[targetTab] || 'overview';
      document.querySelectorAll('.blizzard-nav-btn').forEach(b => {
        const cat = b.getAttribute('data-target-tab');
        b.classList.toggle('active', cat === activeCat || (activeCat === 'resources' && cat === 'codex'));
      });

      const runWithTabData = (tabKey, mountId, label, fn) => {
        const loader = window.WOW_DATA_LOADER;
        const mount = mountId ? document.getElementById(mountId) : null;
        if (!loader || typeof loader.ensureForTab !== 'function') {
          fn();
          return;
        }
        const loadingShown = mount && (!mount.hasChildNodes() || mount.children.length === 0);
        if (loadingShown) {
          mount.innerHTML = `<div style="padding:2.5rem;text-align:center;color:#94a3b8;font-size:0.95rem;">⚡ Loading ${label}...</div>`;
        }
        loader.ensureForTab(tabKey).then(() => {
          if (loadingShown && mount) mount.innerHTML = '';
          fn();
        }).catch(() => {
          fn();
        });
      };

      if (targetTab === 'talents') {
        const mount = document.getElementById('talents-standalone-mount');
        if (mount && (!mount.hasChildNodes() || mount.children.length === 0)) {
          if (window.TalentTreeModule && typeof window.TalentTreeModule.renderStandalone === 'function') {
            window.TalentTreeModule.renderStandalone('talents-standalone-mount', 'warrior');
          }
        }
      } else if (targetTab === 'weapons') {
        runWithTabData('weapons', 'weapons-hub-mount', '1–60 Weapon Progression', () => {
          if (window.WOW_WEAPONS_HUB && typeof window.WOW_WEAPONS_HUB.init === 'function') {
            const mount = document.getElementById('weapons-hub-mount');
            if (!mount || !mount.hasChildNodes() || mount.children.length === 0) {
              window.WOW_WEAPONS_HUB.init();
            }
          }
        });
      } else if (targetTab === 'deepdives') {
        runWithTabData('deepdives', null, 'Class Progression Data', () => {
          if (typeof window.renderDeepDiveContent === 'function') {
            window.renderDeepDiveContent();
          }
        });
      } else if (targetTab === 'professions') {
        runWithTabData('professions', 'professions-interactive-mount', 'Professions Database (1–300)', () => {
          const mount = document.getElementById('professions-interactive-mount');
          if (!mount || !mount.hasChildNodes() || mount.children.length === 0) {
            if (typeof window.initProfessionsHub === 'function') {
              window.initProfessionsHub();
            }
          }
        });
      } else if (targetTab === 'changes') {
        runWithTabData('changes', 'changes-mount-point', "What's Changed Database", () => {
          const mount = document.getElementById('changes-mount-point');
          if (!mount || !mount.hasChildNodes() || mount.children.length === 0) {
            if (typeof window.initChangesModule === 'function') {
              window.initChangesModule();
            }
          }
        });
      } else if (targetTab === 'database') {
        runWithTabData('database', 'codex-database-mount', '23,975-Item Database & Market', () => {
          const mount = document.getElementById('codex-database-mount');
          if (mount && (!mount.hasChildNodes() || mount.children.length === 0)) {
            if (typeof window.renderCodexItemDatabase === 'function') {
              window.renderCodexItemDatabase();
            }
          }
        });
      } else if (targetTab === 'bis') {
        runWithTabData('bis', 'bis-container', 'Pre-Raid & Raid BiS Lists', () => {
          if (typeof window.renderCurrentBiSView === 'function') {
            window.renderCurrentBiSView();
          }
        });
      } else if (targetTab === 'guides') {
        if (window.WOW_MARKET_TOOLS) {
          const guidesEl = document.getElementById('tab-guides');
          if (guidesEl) window.WOW_MARKET_TOOLS.fillLivePrices(guidesEl);
        }
      } else if (targetTab === 'atlas') {
        if (window.WOW_DATA_LOADER) {
          window.WOW_DATA_LOADER.ensureForTab('atlas').then(() => {
            if (typeof window.initAtlasDungeons === 'function') {
              window.initAtlasDungeons();
            }
          }).catch(() => {});
        }
      } else if (targetTab === 'codex') {
        if (window.WOW_DATA_LOADER) {
          window.WOW_DATA_LOADER.ensureForTab('codex').then(() => {
            const mount = document.getElementById('codex-database-mount');
            if (mount && (!mount.hasChildNodes() || mount.children.length === 0) && typeof window.renderCodexItemDatabase === 'function') {
              window.renderCodexItemDatabase();
            }
            if (typeof window.initCodexSets === 'function') {
              window.initCodexSets();
            }
          }).catch(() => {});
        }
      } else if (targetTab === 'vendors') {
        runWithTabData('vendors', 'vendors-mount', 'Vendor Directory & Market', () => {
          const mount = document.getElementById('vendors-mount');
          if (mount && (!mount.hasChildNodes() || mount.children.length === 0)) {
            if (typeof window.renderVendors === 'function') {
              window.renderVendors();
            }
          }
        });
      }

      if (!isRestoringHistoryState) {
        const currentHash = (window.location.hash || '').toLowerCase().replace(/^#+/, '');
        const targetHash = (targetTab || '').toLowerCase();
        if (currentHash !== targetHash && !currentHash.startsWith(targetHash + '/') && !currentHash.startsWith(targetHash + '?')) {
          try {
            history.pushState({ tab: targetTab }, '', `#${targetTab}`);
          } catch {
            // Ignore pushState environment errors
          }
        }
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Support Grand Landing Portal & Blizzard Top Navigation Delegation
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-target-tab]');
    if (!trigger) return;
    const targetTab = trigger.getAttribute('data-target-tab');
    if (!targetTab) return;

    // Avoid infinite loop if clicking a .nav-tab-btn itself
    if (trigger.classList.contains('nav-tab-btn')) return;

    if (targetTab === 'downrank') {
      const talentsBtn = document.querySelector('.nav-tab-btn[data-tab="talents"]');
      if (talentsBtn) {
        talentsBtn.click();
        if (typeof window.switchTalentsSubtab === 'function') {
          window.switchTalentsSubtab('downrank');
        }
      }
      return;
    }

    const openGuideId = trigger.getAttribute('data-open-guide');
    if (openGuideId && typeof window.navigateToGuide === 'function') {
      window.navigateToGuide(openGuideId);
      return;
    }

    const targetBtn = document.querySelector(`.nav-tab-btn[data-tab="${targetTab}"]`);
    if (targetBtn) {
      targetBtn.click();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Support keyboard activation (Enter / Space) on role="button" hub cards
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[role="button"][data-target-tab]');
    if (!trigger || trigger.tagName === 'BUTTON' || trigger.tagName === 'A') return;
    e.preventDefault();
    trigger.click();
  });

  // Mobile hamburger navigation drawer toggle
  const mobileToggle = document.getElementById('btn-mobile-nav-toggle');
  const navCenter = document.querySelector('.blizzard-nav-center');
  if (mobileToggle && navCenter) {
    mobileToggle.addEventListener('click', () => {
      const open = navCenter.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileToggle.textContent = open ? '✕' : '☰';
    });
    navCenter.addEventListener('click', (e) => {
      if (e.target.closest('.blizzard-dropdown-link, #nav-btn-home, #nav-btn-news')) {
        navCenter.classList.remove('mobile-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.textContent = '☰';
      }
    });
  }

  // Top Blizzard navigation dropdowns & hover popouts
  initNavbarDropdowns();

  // Support URL hash routing to tabs (e.g. #bis, #tierlist, #codex) and native talent calculator (#calculator, #talents)
  function checkUrlHashTab() {
    const rawHash = window.location.hash;
    const hash = rawHash.toLowerCase().replace('#', '');
    
    // When URL hash is empty (e.g. root or user clicked browser Back to initial state), restore default tab (overview)
    if (!hash) {
      const defaultTab = 'overview';
      tabButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === defaultTab));
      tabPanels.forEach(p => p.classList.toggle('active', p.id === `tab-${defaultTab}`));
      return;
    }

    if (hash.startsWith('calculator') || hash.startsWith('talents')) {
      const parts = hash.split('?')[0].split('/');
      const selectedClass = parts[1] || 'warrior';

      const talentsTabBtn = document.querySelector('.nav-tab-btn[data-tab="talents"]');
      if (talentsTabBtn && !talentsTabBtn.classList.contains('active')) {
        talentsTabBtn.click();
      }

      const qIndex = rawHash.indexOf('?');
      let buildUrl = '';
      if (qIndex !== -1) {
        const params = new URLSearchParams(rawHash.substring(qIndex + 1));
        if (params.get('b')) buildUrl = decodeURIComponent(params.get('b'));
        if (params.get('class')) {
          const cls = params.get('class').toLowerCase();
          if (cls && window.TalentTreeModule?.renderStandalone) {
            window.TalentTreeModule.renderStandalone('talents-standalone-mount', cls, { buildUrl });
            return;
          }
        }
      }

      if (window.TalentTreeModule && typeof window.TalentTreeModule.renderStandalone === 'function') {
        window.TalentTreeModule.renderStandalone('talents-standalone-mount', selectedClass, { buildUrl });
      }
      return;
    }

    let tabName = (hash.split('/')[0].split('#')[0].split('?')[0] || '').replace(/[^a-z0-9_-]/g, '');
    if (!tabName) return;

    const professionSlugs = ['professions', 'alchemy', 'blacksmithing', 'enchanting', 'engineering', 'leatherworking', 'tailoring', 'mining', 'herbalism', 'skinning', 'cooking', 'fishing', 'first-aid'];
    if (professionSlugs.includes(tabName)) {
      tabName = 'professions';
    } else if (tabName === 'squad' || tabName === 'roster') {
      tabName = 'tracker';
    } else if (tabName === 'checklist' || tabName === 'milestone') {
      tabName = 'milestones';
    } else if (tabName === 'legacy' || tabName === 'legacytree' || tabName === 'legacycalc') {
      tabName = 'legacy';
    } else if (tabName === 'guides' || tabName === 'guide') {
      tabName = 'guides';
    } else if (['database', 'items', 'item-database', 'market', 'ah'].includes(tabName)) {
      tabName = 'database';
    } else if (['vendors', 'vendor', 'recipes', 'limited'].includes(tabName)) {
      tabName = 'vendors';
    } else if (tabName === 'downrank' || tabName === 'downranking') {
      const talentsTabBtn = document.querySelector('.nav-tab-btn[data-tab="talents"]');
      if (talentsTabBtn) {
        if (!talentsTabBtn.classList.contains('active')) talentsTabBtn.click();
        if (typeof window.switchTalentsSubtab === 'function') {
          window.switchTalentsSubtab('downrank');
        }
        return;
      }
    }

    // Switch tab safely
    try {
      const safeTabSelector = window.CSS && CSS.escape ? CSS.escape(tabName) : tabName;
      const targetBtn = document.querySelector(`.nav-tab-btn[data-tab="${safeTabSelector}"]`);
      if (targetBtn && !targetBtn.classList.contains('active')) {
        targetBtn.click();
      }

      // Sub-route deep-linking coordination
      const rawSub = hash.split('/')[1]?.split('#')[0];
      const subRoute = (rawSub || '').replace(/[^a-z0-9_-]/g, '');
      const rawSubSub = hash.split('/')[2]?.split('#')[0];
      const subSubRoute = (rawSubSub || '').replace(/[^a-z0-9_-]/g, '');

      if (tabName === 'professions') {
        const profSlug = subRoute || (professionSlugs.includes(hash.split('/')[0]) ? hash.split('/')[0] : 'overview');
        const profSubtab = subSubRoute || 'recipes';
        const runProf = () => {
          if (!document.getElementById('professions-interactive-mount')?.hasChildNodes() && typeof window.initProfessionsHub === 'function') {
            window.initProfessionsHub();
          }
          if (window.WOW_PROFESSIONS && typeof window.WOW_PROFESSIONS.selectProfession === 'function') {
            window.WOW_PROFESSIONS.selectProfession(profSlug, profSubtab, undefined, undefined, { noPush: true });
          }
        };
        (window.WOW_DATA_LOADER ? window.WOW_DATA_LOADER.ensureForTab('professions') : Promise.resolve()).then(runProf).catch(() => {});
      } else if (tabName === 'bis') {
        if (typeof window.handleBiSHashRouting === 'function') {
          window.handleBiSHashRouting();
        }
      } else if (tabName === 'weapons') {
        const runWeapons = () => {
          if (window.WOW_WEAPONS_HUB && typeof window.WOW_WEAPONS_HUB.selectClass === 'function') {
            window.WOW_WEAPONS_HUB.selectClass(subRoute || 'warrior', subSubRoute || null, { noPushState: true });
          }
        };
        (window.WOW_DATA_LOADER ? window.WOW_DATA_LOADER.ensureForTab('weapons') : Promise.resolve()).then(runWeapons).catch(() => {});
      } else if (subRoute) {
        const safeSubSelector = window.CSS && CSS.escape ? CSS.escape(subRoute) : subRoute;
        if (tabName === 'deepdives' && typeof window.switchDeepDiveClass === 'function') {
          (window.WOW_DATA_LOADER ? window.WOW_DATA_LOADER.ensureForTab('deepdives') : Promise.resolve()).then(() => {
            window.switchDeepDiveClass(subRoute);
          }).catch(() => {});
        } else if (tabName === 'guides' && typeof window.navigateToGuide === 'function') {
          window.navigateToGuide(subRoute);
        } else if (tabName === 'codex') {
          const codexBtn = document.querySelector(`.codex-nav-btn[data-codex="${safeSubSelector}"]`);
          if (codexBtn) codexBtn.click();
        } else if (tabName === 'atlas') {
          const atlasBtn = document.querySelector(`.atlas-subnav-btn[data-subtab="${safeSubSelector}"]`);
          if (atlasBtn) atlasBtn.click();
        }
      }
    } catch (err) {
      console.warn('Invalid navigation hash route:', err);
    }
  }

  // Header quick link to in-house Talent Calculator (Blank Slate)
  const quickLinkTalentCalc = document.getElementById('quick-link-talent-calc');
  if (quickLinkTalentCalc) {
    quickLinkTalentCalc.addEventListener('click', (e) => {
      e.preventDefault();
      const talentsTabBtn = document.querySelector('.nav-tab-btn[data-tab="talents"]');
      if (talentsTabBtn) {
        talentsTabBtn.click();
      }
      if (window.TalentTreeModule && typeof window.TalentTreeModule.renderStandalone === 'function') {
        window.TalentTreeModule.renderStandalone('talents-standalone-mount', 'warrior', { blankSlate: true });
      }
    });
  }

  checkUrlHashTab();
  window.addEventListener('hashchange', checkUrlHashTab);
  window.addEventListener('popstate', () => {
    isRestoringHistoryState = true;
    try {
      // Dismiss any open modal dialogs and hide active tooltips on browser Back/Forward
      const reagentModal = document.getElementById('prof-reagent-lookup-modal');
      if (reagentModal && reagentModal.classList.contains('is-open')) {
        reagentModal.classList.remove('is-open');
        reagentModal.setAttribute('hidden', '');
      }
      const tt = document.getElementById('wow-item-tooltip');
      if (tt) {
        tt.style.display = 'none';
      }

      checkUrlHashTab();
      if (window.checkReturnPillState) {
        window.checkReturnPillState();
      }
    } finally {
      isRestoringHistoryState = false;
    }
  });

  // Unified Escape key dismissal for all active modal dialogs
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const candidateModals = [
        document.getElementById('universal-search-modal'),
        document.getElementById('hunter-pets-master-modal'),
        document.getElementById('guide-detail-modal'),
        document.getElementById('bis-talent-modal'),
        document.getElementById('boss-loot-modal'),
        document.getElementById('news-modal-backdrop'),
        document.getElementById('prof-reagent-lookup-modal'),
        document.getElementById('professions-modal-backdrop')
      ];

      for (const modal of candidateModals) {
        if (!modal) continue;
        const isVisible = !modal.hasAttribute('hidden') &&
          (modal.classList.contains('is-open') || modal.classList.contains('active') || modal.style.display === 'flex' || modal.style.display === 'block');
        if (isVisible) {
          const closeBtn = modal.querySelector('.modal-close-btn, .search-modal-close, #professions-modal-close, #news-modal-close, #boss-loot-close, #bis-talent-modal-close, #guide-modal-close, #hunter-pets-modal-close');
          if (closeBtn) {
            closeBtn.click();
            e.preventDefault();
            break;
          } else {
            modal.setAttribute('hidden', '');
            modal.classList.remove('is-open', 'active');
            modal.style.display = 'none';
            e.preventDefault();
            break;
          }
        }
      }
    }
  });
}

/* ==========================================================================
   3b. BLIZZARD TOP NAVBAR DROPDOWNS & POPOUT CONTROLS
   ========================================================================== */
function initNavbarDropdowns() {
  const navItems = document.querySelectorAll('.blizzard-nav-item');
  if (!navItems.length) return;

  const closeTimers = new Map();

  function openDropdown(item) {
    if (closeTimers.has(item)) {
      clearTimeout(closeTimers.get(item));
      closeTimers.delete(item);
    }
    navItems.forEach(other => {
      if (other !== item) {
        closeDropdown(other, true);
      }
    });
    item.classList.remove('is-minimized');
    item.classList.add('is-open');
    const btn = item.querySelector('.blizzard-nav-btn');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown(item, immediate = false) {
    if (closeTimers.has(item)) {
      clearTimeout(closeTimers.get(item));
      closeTimers.delete(item);
    }
    const doClose = () => {
      item.classList.remove('is-open');
      const btn = item.querySelector('.blizzard-nav-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (item.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    };
    if (immediate) {
      doClose();
    } else {
      const timer = setTimeout(doClose, 180);
      closeTimers.set(item, timer);
    }
  }

  function reminimizeDropdown(item) {
    if (closeTimers.has(item)) {
      clearTimeout(closeTimers.get(item));
      closeTimers.delete(item);
    }
    item.classList.add('is-minimized');
    item.classList.remove('is-open');
    const btn = item.querySelector('.blizzard-nav-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (item.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  navItems.forEach(item => {
    const btn = item.querySelector('.blizzard-nav-btn');
    const menu = item.querySelector('.blizzard-dropdown-menu');
    const minimizeBtn = item.querySelector('.blizzard-dropdown-minimize');

    // Keep popout open as long as hovering in this area (button, bridged gap, dropdown menu)
    item.addEventListener('mouseenter', () => {
      openDropdown(item);
    });

    item.addEventListener('mouseleave', () => {
      closeDropdown(item, false);
      setTimeout(() => {
        item.classList.remove('is-minimized');
      }, 200);
    });

    // Option to reminimize from inside the popout box
    if (minimizeBtn) {
      minimizeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        reminimizeDropdown(item);
      });
    }

    // Toggle popout or reminimize when clicking top button
    if (btn) {
      btn.addEventListener('click', (e) => {
        const isOpen = item.classList.contains('is-open') && !item.classList.contains('is-minimized');
        if (isOpen) {
          reminimizeDropdown(item);
          e.preventDefault();
          e.stopPropagation();
        } else {
          openDropdown(item);
        }
      });
    }

    // When selecting a dropdown link, let navigation fire and immediately reminimize popout
    if (menu) {
      menu.querySelectorAll('.blizzard-dropdown-link').forEach(link => {
        link.addEventListener('click', () => {
          reminimizeDropdown(item);
        });
      });
    }
  });

  // Global dismissals: Esc key & click outside
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navItems.forEach(item => reminimizeDropdown(item));
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.blizzard-nav-item')) {
      navItems.forEach(item => {
        if (item.classList.contains('is-open')) {
          reminimizeDropdown(item);
        }
      });
    }
  });
}

/* ==========================================================================
   FLOATING RETURN PILL BUTTON & CROSS-NAV TRACKER
   ========================================================================== */
let activeReturnTarget = null;

function renderReturnPill() {
  let pill = document.getElementById('wow-return-pill-btn');
  if (!activeReturnTarget) {
    if (pill) {
      pill.style.display = 'none';
      pill.setAttribute('hidden', '');
    }
    return;
  }

  if (!pill) {
    pill = document.createElement('button');
    pill.id = 'wow-return-pill-btn';
    pill.type = 'button';
    pill.className = 'wow-return-pill-btn';
    pill.setAttribute('aria-label', 'Return to previous view');
    document.body.appendChild(pill);
  }

  const escapeFn = window.escapeHtml || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const label = activeReturnTarget.label || 'Previous View';
  pill.innerHTML = `
    <span class="return-pill-icon">←</span>
    <span>Return to <strong>${escapeFn(label)}</strong></span>
    <span class="return-pill-dismiss" title="Dismiss" role="button" aria-label="Dismiss return shortcut">✕</span>
  `;
  pill.removeAttribute('hidden');
  pill.style.display = 'inline-flex';

  pill.onclick = (e) => {
    if (e.target.closest('.return-pill-dismiss')) {
      e.stopPropagation();
      window.clearReturnTarget();
      return;
    }
    executeReturn();
  };
}

function executeReturn() {
  if (!activeReturnTarget) return;
  const target = activeReturnTarget;
  activeReturnTarget = null;
  renderReturnPill();

  isRestoringHistoryState = true;
  try {
    if (target.tab) {
      const tabBtn = document.querySelector(`.nav-tab-btn[data-tab="${target.tab}"]`);
      if (tabBtn) tabBtn.click();
    }
    if (target.profession && window.WOW_PROFESSIONS && window.WOW_PROFESSIONS.selectProfession) {
      window.WOW_PROFESSIONS.selectProfession(target.profession, target.subtab || 'recipes', '', undefined, { noPush: true });
    }
    if (target.reagentModal && window.WOW_PROFESSIONS && window.WOW_PROFESSIONS.openReagentModal) {
      setTimeout(() => {
        window.WOW_PROFESSIONS.openReagentModal(target.reagentModal);
      }, 120);
    }
    if (typeof target.scrollY === 'number') {
      setTimeout(() => {
        window.scrollTo({ top: target.scrollY, behavior: 'smooth' });
      }, 150);
    }
  } finally {
    isRestoringHistoryState = false;
  }
}

window.setReturnTarget = function (target) {
  if (!target) return;
  activeReturnTarget = target;
  renderReturnPill();
};

window.clearReturnTarget = function () {
  activeReturnTarget = null;
  renderReturnPill();
};

window.checkReturnPillState = function () {
  if (!activeReturnTarget) return;
  const rawHash = (window.location.hash || '').toLowerCase();
  const currentTab = document.querySelector('.nav-tab-btn.active')?.getAttribute('data-tab');
  if (activeReturnTarget.tab === currentTab && !activeReturnTarget.reagentModal) {
    if (!activeReturnTarget.profession || (rawHash.includes(activeReturnTarget.profession) && (!activeReturnTarget.subtab || rawHash.includes(activeReturnTarget.subtab)))) {
      window.clearReturnTarget();
    }
  }
};


window.switchTalentsSubtab = function (subtab) {
  const treeView = document.getElementById('talents-subview-tree');
  const downrankView = document.getElementById('talents-subview-downrank');
  const treeBtn = document.getElementById('btn-talents-subtab-tree');
  const downrankBtn = document.getElementById('btn-talents-subtab-downrank');
  if (subtab === 'downrank') {
    if (treeView) treeView.style.display = 'none';
    if (downrankView) downrankView.style.display = 'block';
    if (treeBtn) treeBtn.classList.remove('active');
    if (downrankBtn) downrankBtn.classList.add('active');
    if (typeof window.renderDownrankCalculator === 'function') {
      window.renderDownrankCalculator();
    }
  } else {
    if (treeView) treeView.style.display = 'block';
    if (downrankView) downrankView.style.display = 'none';
    if (treeBtn) treeBtn.classList.add('active');
    if (downrankBtn) downrankBtn.classList.remove('active');
  }
};

/* ==========================================================================
   4. MURLOC ONLINE COUNTER & AUDIO-VISUAL MICRO-INTERACTION
   ========================================================================== */
function initMurlocCounter() {
  const btn = document.getElementById("murloc-camp-btn");
  const countEl = document.getElementById("murloc-count");
  if (!btn || !countEl) return;

  const murlocQuotes = [
    "Mrrrgggll!",
    "Aaaaaughibbrgubugbugrguburgle!",
    "Rwrlwrlwrl!",
    "You pulled 3 more murlocs!",
    "Flglrgl glrgl!",
    "Tidehunter approaches!"
  ];

  let currentCount = 3840 + Math.floor(Math.random() * 320);
  countEl.textContent = currentCount.toLocaleString();

  btn.addEventListener("click", () => {
    currentCount += Math.floor(Math.random() * 4) + 1;
    countEl.textContent = currentCount.toLocaleString();

    const quote = murlocQuotes[Math.floor(Math.random() * murlocQuotes.length)];
    const bubble = document.createElement("span");
    bubble.className = "murloc-speech-bubble";
    bubble.textContent = quote;
    btn.appendChild(bubble);

    setTimeout(() => {
      bubble.remove();
    }, 1800);
  });
}



