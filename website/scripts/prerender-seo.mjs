#!/usr/bin/env node
/**
 * Static SEO Prerenderer & Multi-URL Sitemap Generator.
 * Emits crawlable static HTML pages inside `website/dist/` for:
 *  - All 9 core hub sections (/guides/, /bis/, /talents/, /atlas/, /pvp/, /professions/, /database/, /codex/, /addons/)
 *  - All 28 Level 60 BiS class/spec routes (/bis/<class>/<spec>/)
 *  - All curated guides (/guides/<guideId>/)
 * And writes a full multi-URL `sitemap.xml` to both `website/sitemap.xml` and `website/dist/sitemap.xml`.
 * Override SITE_ORIGIN env var when attaching a custom domain (e.g. SITE_ORIGIN=https://wowforever.gg).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ORIGIN = (process.env.SITE_ORIGIN || 'https://wow-forever.onrender.com').replace(/\/+$/, '');
const TODAY = '2026-12-27';

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function loadGuides() {
  const ctx = { window: { WOW_TOOLS_DATA: { guides: [] } } };
  ctx.WOW_TOOLS_DATA = ctx.window.WOW_TOOLS_DATA;
  vm.createContext(ctx);
  const files = [
    'js/data/tools-data.js',
    'js/data/phase2-guides-data.js',
    'js/data/endgame-guides-data.js',
    'js/data/endgame-masterclass-guides-data.js',
    'js/data/compendium-guides-data.js',
    'js/data/class-guides-60-data.js',
    'js/data/zone-gold-guides-data.js',
    'js/data/forever-dungeon-guides-data.js',
    'js/data/topic-guides-data.js'
  ];
  for (const rel of files) {
    const fp = path.join(ROOT, rel);
    if (fs.existsSync(fp)) {
      try { vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx); } catch { /* skip optional */ }
    }
  }
  const seen = new Set();
  return (ctx.window.WOW_TOOLS_DATA.guides || []).filter(g => {
    if (!g || !g.id || seen.has(g.id)) return false;
    seen.add(g.id);
    return true;
  });
}

function loadBisSpecs() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', 'bis-60-data.js'), 'utf8'), ctx);
  const d = ctx.window.WOW_BIS_DATA_60;
  const specs = [];
  for (const c of d.classes || []) {
    for (const sp of (d[c.id]?.specs || [])) {
      specs.push({ classId: c.id, className: c.name, specId: sp.id, specName: sp.name, role: sp.role || 'Level 60' });
    }
  }
  return specs;
}

function buildStaticPage({ title, description, canonicalPath, hashTarget, heading, summaryHtml, jsonLd }) {
  const canonical = `${ORIGIN}${canonicalPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${ORIGIN}/images/branding/wow-forever-og-banner.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <script>window.location.replace('/${hashTarget}');</script>
</head>
<body style="background:#07090e;color:#e2e8f0;font-family:system-ui,sans-serif;padding:2rem;max-width:860px;margin:0 auto;">
  <main>
    <h1>${esc(heading)}</h1>
    <p>${esc(description)}</p>
    ${summaryHtml || ''}
    <p><a href="/${esc(hashTarget)}" style="color:#38bdf8;">Open interactive page in World of Warcraft: Forever Portal →</a></p>
  </main>
</body>
</html>
`;
}

export function prerenderSeo(distDir = DIST) {
  const urls = [{ loc: `${ORIGIN}/`, priority: '1.0', changefreq: 'daily' }];

  const hubs = [
    { slug: 'guides', hash: '#guides', title: 'Classic+ Guides & Walkthroughs — WoW Forever', desc: 'Complete library of WoW Forever Build 1.60.1.71619 guides: Skyborne race, 1–60 leveling, Tier 1 raids, dungeons, Tier 0.5, and Hardcore.' },
    { slug: 'bis', hash: '#bis', title: 'Level 60 Pre-Raid & Tier 1 Raid BiS Planner — WoW Forever', desc: 'All 28 specs Pre-Raid and Tier 1 Raid BiS gear, live stat & resistance totals, item comparison, and /fj export import.' },
    { slug: 'talents', hash: '#talents', title: 'Interactive Talent Calculator (Build 1.60.1.71619) — WoW Forever', desc: 'Build and share 51-point Level 60 talent trees across all 9 classes with live Dec 15–23 tuning.' },
    { slug: 'atlas', hash: '#atlas', title: 'Interactive 44-Zone World Atlas & 381 Rares Map — WoW Forever', desc: 'Zoomable zone map with World Rares, Library Books, Flight Masters, Forever Quests, and Gathering Nodes.' },
    { slug: 'pvp', hash: '#atlas', title: 'Honor 3.0 PvP Hub, Rank Calculator & Macros — WoW Forever', desc: 'Zero-decay Honor 3.0 calculator, Rank 7–14 gear browser, Battlegrounds, and 12.0-safe PvP macros.' },
    { slug: 'professions', hash: '#professions', title: 'Professions 1–300 & Skill-20 Camp Objects — WoW Forever', desc: 'All 9 primary + 3 secondary professions, 1–300 routes, 23,684 gathering nodes, and crafting profit tools.' },
    { slug: 'database', hash: '#database', title: '24,375-Item Database & Market Tools — WoW Forever', desc: 'Searchable Classic+ item database with AH sparklines, craft margins, disenchant EV, and vendor flips.' },
    { slug: 'codex', hash: '#codex', title: 'Tier 1 Raid Loot, 18 Sets & 5-Man Raid Comp Builder — WoW Forever', desc: 'Barrow Deeps, Hyjal Summit, and Onyxia loot matrices, 5-man party buff comp planner, and resistance gear lookup.' },
    { slug: 'addons', hash: '#addons', title: 'WoW Forever 12.0 / 16001 Companion Addons & Community Directory', desc: 'In-house 16001 addon suite plus vetted Questie, DBM, Details, Auctionator, TomTom, and Native Cooldown Manager guides.' }
  ];

  for (const h of hubs) {
    const dir = path.join(distDir, h.slug);
    fs.mkdirSync(dir, { recursive: true });
    const html = buildStaticPage({
      title: h.title,
      description: h.desc,
      canonicalPath: `/${h.slug}/`,
      hashTarget: h.hash,
      heading: h.title,
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: h.title, description: h.desc, url: `${ORIGIN}/${h.slug}/` }
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    urls.push({ loc: `${ORIGIN}/${h.slug}/`, priority: '0.9', changefreq: 'daily' });
  }

  // 28 BiS spec pages
  const specs = loadBisSpecs();
  for (const sp of specs) {
    const dir = path.join(distDir, 'bis', sp.classId, sp.specId);
    fs.mkdirSync(dir, { recursive: true });
    const title = `${sp.specName} ${sp.className} BiS Gear (Pre-Raid & Tier 1) — WoW Forever`;
    const desc = `Level 60 Pre-Raid and Tier 1 Raid BiS gear, enchants, live stat totals, and item compare for ${sp.specName} ${sp.className} (${sp.role}) in WoW Forever Build 1.60.1.71619.`;
    const canonicalPath = `/bis/${sp.classId}/${sp.specId}/`;
    const html = buildStaticPage({
      title,
      description: desc,
      canonicalPath,
      hashTarget: `#bis/${sp.classId}/${sp.specId}`,
      heading: `${sp.specName} ${sp.className} Level 60 BiS Planner`,
      jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, dateModified: TODAY, url: `${ORIGIN}${canonicalPath}` }
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    urls.push({ loc: `${ORIGIN}${canonicalPath}`, priority: '0.85', changefreq: 'weekly' });
  }

  // All curated guides
  const guides = loadGuides();
  for (const g of guides) {
    const safeId = String(g.id).replace(/[^a-zA-Z0-9_-]/g, '');
    if (!safeId) continue;
    const dir = path.join(distDir, 'guides', safeId);
    fs.mkdirSync(dir, { recursive: true });
    const title = `${g.title} — WoW Forever Guide`;
    const desc = g.summary || `Verified World of Warcraft: Forever guide: ${g.title}.`;
    const canonicalPath = `/guides/${safeId}/`;
    const html = buildStaticPage({
      title,
      description: desc,
      canonicalPath,
      hashTarget: `#guides/${safeId}`,
      heading: g.title,
      summaryHtml: g.category ? `<p>Category: <strong>${esc(g.category)}</strong></p>` : '',
      jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: desc, dateModified: g.added || TODAY, url: `${ORIGIN}${canonicalPath}` }
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    urls.push({ loc: `${ORIGIN}${canonicalPath}`, priority: '0.8', changefreq: 'weekly' });
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`✓ Prerendered ${urls.length - 1} static SEO routes (${hubs.length} hubs, ${specs.length} BiS specs, ${guides.length} guides) and wrote ${urls.length}-URL sitemap.xml`);
  return urls.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  prerenderSeo();
}
