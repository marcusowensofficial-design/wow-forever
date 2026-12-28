/**
 * World of Warcraft: Forever — Dynamic SEO Meta & Clean Path Router
 * Updates document.title, meta description, OpenGraph tags, and canonical URL
 * per active tab/guide/BiS spec, and maps clean prerendered URL paths (/guides/*,
 * /bis/*, /pvp, /atlas, etc.) seamlessly into SPA views.
 */
(function () {
  'use strict';

  const DEFAULT_TITLE = 'World of Warcraft: Forever — Launch Portal, Classic+ Codex & 1-60 Compendium';
  const DEFAULT_DESC = 'World of Warcraft: Forever (Classic+) community portal, Tier 1 raid guides, Level 60 BiS planner, interactive 44-zone World Atlas map, Honor 3.0 PvP hub, and 12.0 companion addons.';

  const TAB_META = {
    overview: { title: DEFAULT_TITLE, desc: DEFAULT_DESC, path: '/' },
    guides: { title: 'Classic+ Guides & Walkthroughs — WoW Forever Portal', desc: 'Verified Level 1–60 guides for World of Warcraft: Forever: Skyborne race, Barrow Deeps, Hyjal Summit, Onyxia 40m, Tier 0.5, and Hardcore Self-Found.', path: '/guides/' },
    bis: { title: 'Level 60 Pre-Raid & Tier 1 Raid BiS Planner — WoW Forever', desc: 'Interactive 17-slot paper-doll BiS planner across all 28 specs with live stat & resistance totals, item compare, cap solver, and /fj export import.', path: '/bis/' },
    talents: { title: 'Interactive Talent Calculator (Build 1.60.1.71619) — WoW Forever', desc: 'Plan 51-point Level 60 talent builds across all 9 classes with live Dec 15–23 tuning, shareable URLs, and spell downranking calculator.', path: '/talents/' },
    atlas: { title: 'Interactive 44-Zone World Atlas, 381 Rares & Honor 3.0 PvP Hub — WoW Forever', desc: 'Zoomable 44-zone pin map for World Rares, Library Books, Flight Masters, Forever Quests, and Honor 3.0 PvP Rank calculator.', path: '/atlas/' },
    professions: { title: 'Professions 1–300, Skill-20 Camp Objects & Gathering Maps — WoW Forever', desc: 'Complete 1–300 recipes, specializations, 23,684 gathering spawns, disenchant yields, and crafting profit tools.', path: '/professions/' },
    database: { title: '24,375-Item Database & Market Tools — WoW Forever', desc: 'Search 24,375 WoW Forever items with live Auction House sparklines, deal detection, craft margins, and vendor flips.', path: '/database/' },
    codex: { title: 'Tier 1 Raids, 35 Dungeon Wings & 5-Man Raid Comp Builder — WoW Forever', desc: 'Tier 1 raid loot matrices, 18 Tier 1 sets, 5-man party buff raid comp planner, resistance lookup, and Tarnished Undermine Reals.', path: '/codex/' },
    addons: { title: 'WoW Forever 12.0 / 16001 Addon Suite & Community Directory', desc: 'Official 16001 companion addon suite plus vetted community addons (Questie, DBM, Details, Auctionator, TomTom) and Native Cooldown Manager guide.', path: '/addons/' }
  };

  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  }

  function updateSeoMeta(tab, extraTitle, extraDesc, cleanPath) {
    const base = TAB_META[tab] || TAB_META.overview;
    const title = extraTitle || base.title;
    const desc = extraDesc || base.desc;
    const origin = window.location.origin && window.location.origin !== 'null'
      ? window.location.origin
      : 'https://wow-forever.onrender.com';
    const canonical = `${origin}${cleanPath || base.path || '/'}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', desc);
    setMeta('link[rel="canonical"]', 'href', canonical);
  }

  function syncFromLocation() {
    const hash = (window.location.hash || '').replace(/^#/, '');
    const parts = hash.split('?')[0].split('/').filter(Boolean);
    const tab = parts[0] || 'overview';

    if (tab === 'bis' && parts[1] && parts[2]) {
      const cls = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
      const spec = parts[2].replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      updateSeoMeta('bis', `${spec} ${cls} BiS Gear (Pre-Raid & Tier 1) — WoW Forever`, `Level 60 Pre-Raid and Tier 1 Raid BiS gear, enchants, live stat totals, and item comparison for ${spec} ${cls} in World of Warcraft: Forever.`, `/bis/${parts[1]}/${parts[2]}/`);
      return;
    }
    if (tab === 'guides' && parts[1]) {
      const g = (window.WOW_TOOLS_DATA?.guides || []).find(x => x.id === parts[1]);
      if (g) {
        updateSeoMeta('guides', `${g.title} — WoW Forever Guide`, g.summary || DEFAULT_DESC, `/guides/${g.id}/`);
        return;
      }
    }
    updateSeoMeta(tab);
  }

  function hydrateCleanPathname() {
    const p = (window.location.pathname || '/').replace(/\/index\.html$/i, '').replace(/\/+$/, '');
    if (!p || p === '/' || window.location.hash) return;
    const segs = p.split('/').filter(Boolean);
    if (segs[0] === 'pvp') {
      window.location.hash = '#atlas';
      setTimeout(() => document.querySelector('.atlas-subnav-btn[data-subtab="pvp"]')?.click(), 120);
    } else if (segs[0] === 'guides' && segs[1]) {
      window.location.hash = `#guides/${segs[1]}`;
    } else if (segs[0] === 'bis' && segs[1] && segs[2]) {
      window.location.hash = `#bis/${segs[1]}/${segs[2]}`;
    } else if (TAB_META[segs[0]]) {
      window.location.hash = `#${segs[0]}`;
    }
  }

  window.WOW_SEO_ROUTER = { updateSeoMeta, syncFromLocation };

  document.addEventListener('DOMContentLoaded', () => {
    hydrateCleanPathname();
    syncFromLocation();
    window.addEventListener('hashchange', syncFromLocation);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-tab-btn[data-tab]');
      if (btn) setTimeout(syncFromLocation, 60);
    });
  });
})();
