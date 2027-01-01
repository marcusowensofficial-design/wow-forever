import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { loadAllData } from '../tests/helpers/loader.js';
import { parseBuildUrl, validateBuildLegality, getTotalPoints } from '../tests/helpers/talent-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

let totalChecks = 0;
let errors = [];

function check(title, fn) {
  totalChecks++;
  try {
    fn();
    console.log(`  ✓ ${title}`);
  } catch (err) {
    errors.push({ title, message: err.message });
    console.error(`  ✗ ${title}: ${err.message}`);
  }
}

console.log('\n--- 1. HTML & DOM AUDIT (index.html) ---');

const indexHtmlPath = path.join(ROOT, 'index.html');
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

check('Unique DOM IDs across index.html', () => {
  const idRegex = /id=["']([^"']+)["']/g;
  const ids = new Map();
  let match;
  while ((match = idRegex.exec(indexHtml)) !== null) {
    const id = match[1];
    if (ids.has(id)) {
      ids.set(id, ids.get(id) + 1);
    } else {
      ids.set(id, 1);
    }
  }

  const duplicates = [];
  for (const [id, count] of ids.entries()) {
    if (count > 1) {
      duplicates.push(`${id} (${count}x)`);
    }
  }

  if (duplicates.length > 0) {
    throw new Error(`Duplicate IDs detected: ${duplicates.join(', ')}`);
  }
});

check('All script src references exist on disk', () => {
  const scriptRegex = /<script[^>]+src=["']([^"']+)["']/g;
  let match;
  const missing = [];
  while ((match = scriptRegex.exec(indexHtml)) !== null) {
    const src = match[1];
    if (src.startsWith('http://') || src.startsWith('https://')) continue;
    const cleanSrc = src.split('?')[0];
    const absPath = path.join(ROOT, cleanSrc);
    if (!fs.existsSync(absPath)) {
      missing.push(src);
    }
  }

  if (missing.length > 0) {
    throw new Error(`Referenced scripts missing on disk: ${missing.join(', ')}`);
  }
});

check('Interactive input elements have aria-label or associated label', () => {
  const inputRegex = /<input[^>]+>/g;
  let match;
  const unlabelled = [];
  while ((match = inputRegex.exec(indexHtml)) !== null) {
    const tag = match[0];
    const typeMatch = tag.match(/type=["']([^"']+)["']/);
    const type = typeMatch ? typeMatch[1] : 'text';
    if (type === 'hidden' || type === 'submit' || type === 'button') continue;
    
    const hasAria = /aria-label=["'][^"']+["']/.test(tag) || /aria-labelledby=["'][^"']+["']/.test(tag);
    const idMatch = tag.match(/id=["']([^"']+)["']/);
    const id = idMatch ? idMatch[1] : 'unnamed';
    
    // Check if there is an explicit <label for="id"> in the document
    const hasExplicitLabel = id !== 'unnamed' && new RegExp(`<label[^>]+for=["']${id}["']`).test(indexHtml);

    if (!hasAria && !hasExplicitLabel) {
      unlabelled.push(id);
    }
  }

  if (unlabelled.length > 0) {
    throw new Error(`Inputs missing accessible label: ${unlabelled.join(', ')}`);
  }
});

console.log('\n--- 2. TALENT ENGINE AUDIT (Level 30 Budget & Gating) ---');

const deepdiveDir = path.join(ROOT, 'js', 'data', 'deepdives');
const classFiles = fs.readdirSync(deepdiveDir).filter(f => f.endsWith('.js'));

for (const file of classFiles) {
  check(`Talent build legality for ${file}`, () => {
    const filePath = path.join(deepdiveDir, file);
    const code = fs.readFileSync(filePath, 'utf8');

    // Extract builds array
    const buildsMatch = code.match(/builds:\s*\[([\s\S]*?)\]\s*(?:,\s*\w+:|\})/);
    if (!buildsMatch) return;

    // Match all build objects
    const talentRegex = /talents:\s*['"]([0-9-]*)['"]/g;
    let bMatch;
    while ((bMatch = talentRegex.exec(buildsMatch[1])) !== null) {
      const talentString = bMatch[1];
      const trees = talentString.split('-');
      
      let totalSpent = 0;
      for (const tree of trees) {
        if (!tree) continue;
        let treeSpent = 0;
        for (let i = 0; i < tree.length; i++) {
          const pts = parseInt(tree[i], 10) || 0;
          treeSpent += pts;
        }
        totalSpent += treeSpent;
      }

      if (totalSpent > 26) {
        throw new Error(`Build "${talentString}" in ${file} exceeds Level 30 cap (${totalSpent} > 26 points)`);
      }
    }
  });
}

console.log('\n--- 3. DATA & ASSET INTEGRITY AUDIT ---');

const dataDir = path.join(ROOT, 'data');
const jsonFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'));

for (const jsonFile of jsonFiles) {
  check(`Valid JSON format in data/${jsonFile}`, () => {
    const raw = fs.readFileSync(path.join(dataDir, jsonFile), 'utf8');
    JSON.parse(raw);
  });

  check(`No dead icon CDN domains in data/${jsonFile}`, () => {
    const raw = fs.readFileSync(path.join(dataDir, jsonFile), 'utf8');
    if (raw.includes('foreverchanges.pro/icon/')) {
      throw new Error(`Contains deprecated foreverchanges.pro/icon/ link in data/${jsonFile}`);
    }
  });
}

check('No placeholder unknown or dummy recipes in professions JSON', () => {
  const profRaw = fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8');
  if (profRaw.includes('"name": "Unknown Recipe"') || profRaw.includes('"name": "Favor Recipe"')) {
    throw new Error('Found placeholder "Unknown Recipe" or "Favor Recipe" in forever_professions.json');
  }
});

check('No placeholder unknown or dummy recipes in professions JS bundle', () => {
  const profJsRaw = fs.readFileSync(path.join(ROOT, 'js', 'data', 'professions-data.js'), 'utf8');
  if (profJsRaw.includes('"name": "Unknown Recipe"') || profJsRaw.includes('"name": "Favor Recipe"')) {
    throw new Error('Found placeholder "Unknown Recipe" or "Favor Recipe" in professions-data.js');
  }
});

check('Professions data synchronization between JSON and JS bundle', () => {
  const profJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8'));
  const profJsRaw = fs.readFileSync(path.join(ROOT, 'js', 'data', 'professions-data.js'), 'utf8');
  
  // Extract WOW_PROFESSIONS_DATA from JS
  const match = profJsRaw.match(/window\.WOW_PROFESSIONS_DATA\s*=\s*(\{[\s\S]*\});\s*$/);
  if (!match) throw new Error('Could not parse window.WOW_PROFESSIONS_DATA from professions-data.js');
  const profJs = JSON.parse(match[1]);

  for (const slug of Object.keys(profJson)) {
    const jsonRecCount = profJson[slug]?.recipes?.length || 0;
    const jsRecCount = profJs[slug]?.recipes?.length || 0;
    if (jsonRecCount !== jsRecCount) {
      throw new Error(`Recipe count mismatch for ${slug}: JSON has ${jsonRecCount}, JS has ${jsRecCount}`);
    }

    const jsonFavorCount = profJson[slug]?.favor?.recipes?.length || 0;
    const jsFavorCount = profJs[slug]?.favor?.recipes?.length || 0;
    if (jsonFavorCount !== jsFavorCount) {
      throw new Error(`Favor count mismatch for ${slug}: JSON has ${jsonFavorCount}, JS has ${jsFavorCount}`);
    }
  }

  // Ensure 14 Mining smelts
  if ((profJson.mining?.recipes?.length || 0) < 14) {
    throw new Error(`Expected at least 14 mining smelts in forever_professions.json, got ${profJson.mining?.recipes?.length}`);
  }

  // Ensure WOW_REAGENT_SOURCES is present and synchronized
  const reagentJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'forever_reagent_sources.json'), 'utf8'));
  const reagentCount = Object.keys(reagentJson).length;
  if (reagentCount < 525) {
    throw new Error(`Expected at least 525 reagent acquisition entries in forever_reagent_sources.json, got ${reagentCount}`);
  }
  if (!profJsRaw.includes('window.WOW_REAGENT_SOURCES =')) {
    throw new Error('window.WOW_REAGENT_SOURCES not found in professions-data.js');
  }
  if (!profJsRaw.includes('Rich Thorium Vein (Mining 275+)') || !profJsRaw.includes('Meaty Bat Wing')) {
    throw new Error('professions-data.js bundle is missing synchronized Arcane Crystal or Meaty Bat Wing entries');
  }

  // Regression check: ensure cooking items (e.g., Meaty Bat Wing) never have mining nodes or ore types
  const batWing = reagentJson['12223'];
  if (!batWing || batWing.primaryType === 'ore' || batWing.miningNode || (batWing.minedFrom && batWing.minedFrom.length > 0)) {
    throw new Error(`Meaty Bat Wing (12223) has invalid ore classification or mining node: ${JSON.stringify(batWing?.ctaText)}`);
  }
  if (batWing.ctaIcon !== '🍖' || !batWing.ctaText?.includes('this meat')) {
    throw new Error(`Meaty Bat Wing (12223) missing meat CTA: ${JSON.stringify(batWing?.ctaText)}`);
  }

  // Ensure zero items have miningNode unless they are genuine minerals (and never smelted bars or engineering parts)
  const mineralRegex = /\b(ores?|stones?|nuggets?|pyrite|bauxite|pitchblende|torbernite|obsidian|souldarite|dark iron|elementium|gems?|diamonds?|sapphires?|rub(?:y|ies)|emeralds?|agates?|opals?|citrines?|aquamarines?|malachite|tigerseye|shadowgems?|jade|moonstones?|blood of the mountain|vitriol|arcane crystal|crystals?)\b/i;
  const expectedAnchors = {
    ore: '#mined-from-object',
    herb: '#gathered-from-object',
    fished: '#fished-in',
    skinned: '#skinned-from',
    vendor: '#sold-by',
    crafted: '#created-by-spell',
    disenchant: '#disenchanted-from',
    contained: '#contained-in-item',
    mob_drop: '#dropped-by'
  };

  for (const [id, it] of Object.entries(reagentJson)) {
    if (it.primaryType === 'ore' || it.miningNode) {
      if (!mineralRegex.test(it.name.toLowerCase())) {
        throw new Error(`Item ${it.name} (${id}) incorrectly classified as ore/miningNode: ${it.ctaText}`);
      }
      if (it.name.toLowerCase().endsWith(' bar')) {
        throw new Error(`Smelted bar ${it.name} (${id}) should not have miningNode: ${JSON.stringify(it.miningNode)}`);
      }
    }
    if (it.ctaText && it.ctaText.includes('this meat') && /shard|crystal|essence|dust/.test(it.name.toLowerCase())) {
      throw new Error(`Enchanting reagent ${it.name} (${id}) incorrectly has meat CTA: ${it.ctaText}`);
    }
    // Verify all reagents have proper wowheadUrl anchors
    const expAnchor = expectedAnchors[it.primaryType];
    if (expAnchor && (!it.wowheadUrl || !it.wowheadUrl.includes(expAnchor))) {
      throw new Error(`Item ${it.name} (${id}) has missing or mismatched wowheadUrl anchor: ${it.wowheadUrl} (expected ${expAnchor})`);
    }
  }

  // Verify mining node skill accuracy
  const darkIron = reagentJson['11370'];
  if (darkIron?.miningNode?.skill !== 230 || !darkIron?.ctaText?.includes('230+')) {
    throw new Error(`Dark Iron Ore (11370) has incorrect mining skill: ${darkIron?.ctaText}`);
  }
  const jade = reagentJson['1529'];
  if (jade?.miningNode?.skill !== 125 || !jade?.ctaText?.includes('125+')) {
    throw new Error(`Jade (1529) has incorrect mining skill: ${jade?.ctaText}`);
  }
  const citrine = reagentJson['3864'];
  if (citrine?.miningNode?.skill !== 175 || !citrine?.ctaText?.includes('175+')) {
    throw new Error(`Citrine (3864) has incorrect mining skill: ${citrine?.ctaText}`);
  }
  const arcaneCrystal = reagentJson['12363'];
  if (!arcaneCrystal || arcaneCrystal.primaryType !== 'ore' || arcaneCrystal.miningNode?.skill !== 275 || !arcaneCrystal.ctaText?.includes('275+')) {
    throw new Error(`Arcane Crystal (12363) has incorrect classification or mining skill: ${JSON.stringify(arcaneCrystal)}`);
  }
  if (arcaneCrystal.ctaIcon !== '⛏️' || !arcaneCrystal.wowheadUrl?.includes('#mined-from-object')) {
    throw new Error(`Arcane Crystal (12363) missing mining CTA icon or wowhead anchor: ${JSON.stringify(arcaneCrystal)}`);
  }

  // Ensure Crystal Vial (8925) remains vendor-typed and Power Crystals remain non-ore
  const crystalVial = reagentJson['8925'];
  if (!crystalVial || crystalVial.primaryType !== 'vendor' || crystalVial.miningNode) {
    throw new Error(`Crystal Vial (8925) should be vendor-typed without miningNode: ${JSON.stringify(crystalVial)}`);
  }
  for (const pcId of ['11184', '11185', '11186', '11188']) {
    const pc = reagentJson[pcId];
    if (pc && (pc.primaryType === 'ore' || pc.miningNode)) {
      throw new Error(`Power Crystal ${pc.name} (${pcId}) should not be classified as ore: ${JSON.stringify(pc)}`);
    }
  }
  const thorium = reagentJson['10620'];
  if (thorium?.miningNode?.skill !== 275 || !thorium?.ctaText?.includes('275+')) {
    throw new Error(`Thorium Ore (10620) has incorrect mining skill: ${thorium?.ctaText}`);
  }

  // Verify staple vendor items
  if (reagentJson['3857']?.primaryType !== 'vendor' || reagentJson['3857']?.ctaIcon !== '🪙') {
    throw new Error(`Coal (3857) should be vendor type`);
  }
  if (reagentJson['4536']?.primaryType !== 'vendor' || reagentJson['4536']?.ctaIcon !== '🪙') {
    throw new Error(`Shiny Red Apple (4536) should be vendor type`);
  }

  // Verify cooking meat parts
  if (reagentJson['5470']?.ctaIcon !== '🍖' || !reagentJson['5470']?.ctaText?.includes('meat')) {
    throw new Error(`Thunder Lizard Tail (5470) missing meat CTA: ${reagentJson['5470']?.ctaText}`);
  }
  if (reagentJson['2251']?.ctaIcon !== '🍖' || !reagentJson['2251']?.ctaText?.includes('meat')) {
    throw new Error(`Gooey Spider Leg (2251) missing meat CTA: ${reagentJson['2251']?.ctaText}`);
  }
});

check('Professions category mapping and zero unmapped categories', () => {
  const profJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8'));
  for (const [slug, prof] of Object.entries(profJson)) {
    if (prof.groups && prof.recipes) {
      const validCategories = new Set(prof.groups.map(g => g.key));
      const unmapped = prof.recipes.filter(r => !validCategories.has(r.cat));
      if (unmapped.length > 0) {
        throw new Error(`Found ${unmapped.length} unmapped recipes in ${slug} (first: ${unmapped[0].name})`);
      }
      for (const g of prof.groups) {
        const actual = prof.recipes.filter(r => r.cat === g.key).length;
        if (actual !== g.count) {
          throw new Error(`Group count mismatch in ${slug} for category "${g.key}": declared ${g.count}, actual ${actual}`);
        }
      }
    }
  }
});

check('No duplicate prefix scraping artifacts in recipe sources', () => {
  const profRaw = fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8');
  const dirty = ['Formula: Formula:', 'Plans: Plans:', 'Pattern: Pattern:', 'Schematic: Schematic:', 'Recipe: Recipe:'];
  for (const pattern of dirty) {
    if (profRaw.includes(pattern)) {
      throw new Error(`Found dirty repeated prefix "${pattern}" in forever_professions.json`);
    }
  }
});

check('Declared profession stats match actual array calculations', () => {
  const profJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8'));
  for (const [slug, prof] of Object.entries(profJson)) {
    if (prof.recipes) {
      if (prof.stats?.recipeCount !== prof.recipes.length) {
        throw new Error(`Recipe count stat mismatch in ${slug}: declared ${prof.stats?.recipeCount}, actual ${prof.recipes.length}`);
      }
      const actualNew = prof.recipes.filter(r => r.isNew).length;
      if (prof.stats?.newInForever !== actualNew) {
        throw new Error(`New in forever stat mismatch in ${slug}: declared ${prof.stats?.newInForever}, actual ${actualNew}`);
      }
    }
  }
});

check('ForeverDB Vendor Directory dataset integrity and synchronization', () => {
  const vendorJsonPath = path.join(dataDir, 'forever_vendors.json');
  if (!fs.existsSync(vendorJsonPath)) throw new Error('Missing data/forever_vendors.json');
  const vendorJson = JSON.parse(fs.readFileSync(vendorJsonPath, 'utf8'));

  const vendorCount = Object.keys(vendorJson.vendors || {}).length;
  const itemCount = Object.keys(vendorJson.items || {}).length;
  if (vendorCount < 900) {
    throw new Error(`Expected at least 900 vendors in forever_vendors.json, found ${vendorCount}`);
  }
  if (itemCount < 1800) {
    throw new Error(`Expected at least 1,800 items in forever_vendors.json, found ${itemCount}`);
  }

  // Ensure vendors-data.js exists and exports window.WOW_VENDORS_DATA
  const vendorJsPath = path.join(ROOT, 'js', 'data', 'vendors-data.js');
  if (!fs.existsSync(vendorJsPath)) throw new Error('Missing js/data/vendors-data.js');
  const vendorJsRaw = fs.readFileSync(vendorJsPath, 'utf8');
  if (!vendorJsRaw.includes('window.WOW_VENDORS_DATA =')) {
    throw new Error('window.WOW_VENDORS_DATA not found in js/data/vendors-data.js');
  }

  // Verify navigation button and section in index.html
  if (!indexHtml.includes('data-tab="vendors"')) {
    throw new Error('data-tab="vendors" not found in index.html navigation');
  }
  if (!indexHtml.includes('id="tab-vendors"')) {
    throw new Error('id="tab-vendors" not found in index.html sections');
  }
  if (!indexHtml.includes('id="vendors-mount"')) {
    throw new Error('id="vendors-mount" not found in index.html');
  }

  // Dual-Faction Paladin rule: verify Horde vendors are present and interactive
  const hordeVendors = Object.values(vendorJson.vendors).filter(v => v.side === 'Horde');
  if (hordeVendors.length === 0) {
    throw new Error('Horde vendors missing from forever_vendors.json');
  }

  // Local self-hosted vendor icon asset check
  const iconsDir = path.join(ROOT, 'images', 'icons', 'vendors');
  if (!fs.existsSync(iconsDir)) {
    throw new Error('Missing images/icons/vendors/ directory');
  }
  const localWebpIcons = fs.readdirSync(iconsDir).filter(f => f.endsWith('.webp'));
  if (localWebpIcons.length < 570) {
    throw new Error(`Expected at least 570 local icons in images/icons/vendors/, found ${localWebpIcons.length}`);
  }
  if (!fs.existsSync(path.join(iconsDir, '134400.webp'))) {
    throw new Error('Missing fallback icon 134400.webp in images/icons/vendors/');
  }

  // Verify CSP in index.html includes https://foreverdb.net
  if (!indexHtml.includes('https://foreverdb.net')) {
    throw new Error('index.html CSP missing https://foreverdb.net in img-src');
  }
});

console.log('\n--- 4. ADDON SUITE & DISTRIBUTION AUDIT ---');

check('Addon Suite tab and section markup exist in index.html', () => {
  if (!indexHtml.includes('data-tab="addons"')) {
    throw new Error('data-tab="addons" not found in index.html navigation');
  }
  if (!indexHtml.includes('id="tab-addons"')) {
    throw new Error('id="tab-addons" section not found in index.html');
  }
  if (!indexHtml.includes('js/modules/addons.js')) {
    throw new Error('js/modules/addons.js script reference not found in index.html');
  }
});

check('Addon release packages and manifest exist in website/downloads/', () => {
  const downloadsDir = path.join(ROOT, 'downloads');
  const manifestFile = path.join(downloadsDir, 'manifest.json');
  if (!fs.existsSync(manifestFile)) {
    throw new Error('website/downloads/manifest.json does not exist. Run node scripts/package-addons.js');
  }
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  if (!manifest.masterSuite || !fs.existsSync(path.join(ROOT, manifest.masterSuite.downloadPath))) {
    throw new Error('Master suite zip does not exist in website/downloads/');
  }
  for (const addon of manifest.addons) {
    const pkgPath = path.join(ROOT, addon.downloadPath);
    if (!fs.existsSync(pkgPath)) {
      throw new Error(`Addon package missing: ${pkgPath}`);
    }
  }
});

console.log('\n--- 5. SITE LIFECYCLE & ENGINE INTEGRITY ---');

check('Site Lifecycle engine module & date boundary transitions', () => {
  const lifecyclePath = path.join(ROOT, 'js', 'modules', 'lifecycle.js');
  if (!fs.existsSync(lifecyclePath)) {
    throw new Error('website/js/modules/lifecycle.js does not exist');
  }
  if (!indexHtml.includes('js/modules/lifecycle.js')) {
    throw new Error('lifecycle.js is not included in index.html');
  }

  // Unit test phase boundary logic
  const targets = {
    betaStart: '2026-09-17T10:00:00-07:00',
    betaEnds: '2026-10-23T10:00:00-07:00',
    globalLaunch: '2026-11-04T15:00:00-08:00',
    raidUnlock: '2026-12-09T10:00:00-08:00'
  };

  const code = fs.readFileSync(lifecyclePath, 'utf8');
  const mod = { exports: {} };
  new Function('module', 'exports', code)(mod, mod.exports);
  const getPhase = mod.exports.getSitePhase;
  if (!getPhase) throw new Error('getSitePhase not exported by lifecycle.js');

  const pBeta = getPhase(new Date('2026-10-15T12:00:00-07:00').getTime(), targets);
  if (pBeta !== 'beta2') throw new Error(`Expected beta2 on Oct 15, got ${pBeta}`);

  const pPre = getPhase(new Date('2026-10-25T12:00:00-07:00').getTime(), targets);
  if (pPre !== 'prelaunch') throw new Error(`Expected prelaunch on Oct 25, got ${pPre}`);

  const pLive = getPhase(new Date('2026-11-10T12:00:00-08:00').getTime(), targets);
  if (pLive !== 'live') throw new Error(`Expected live on Nov 10, got ${pLive}`);

  const pRaids = getPhase(new Date('2026-12-15T12:00:00-08:00').getTime(), targets);
  if (pRaids !== 'raids') throw new Error(`Expected raids on Dec 15, got ${pRaids}`);
});

check('Addon Suite single-TOC 16001 compliance and metadata', () => {
  const addonsDir = path.resolve(ROOT, '..', 'addons');
  const inHouse = ['ForeverPlates', 'Foreverplatescastbars', 'ForeverLiquid', 'ForeverDungeonJournal', 'ForeverBlessings', 'EchoTwist', 'ForeverMarket', 'ForeverScribe'];

  for (const name of inHouse) {
    const dir = path.join(addonsDir, name);
    const toc = path.join(dir, `${name}.toc`);
    if (!fs.existsSync(toc)) throw new Error(`Missing primary TOC: ${toc}`);
    const content = fs.readFileSync(toc, 'utf8');
    if (!content.includes('## Interface: 16001')) {
      throw new Error(`Addon ${name} TOC does not target Interface: 16001`);
    }
    if (!content.includes('## Author:')) {
      throw new Error(`Addon ${name} TOC missing Author metadata`);
    }
  }
});

check('Dalaran Map TGA textures are optimized power-of-two (1024x1024)', () => {
  const mediaDir = path.resolve(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Media');
  for (const mapName of ['DalaranCityMap.tga', 'DalaranUnderbellyMap.tga']) {
    const mapPath = path.join(mediaDir, mapName);
    if (!fs.existsSync(mapPath)) continue;
    const buf = fs.readFileSync(mapPath);
    const width = buf.readUInt16LE(12);
    const height = buf.readUInt16LE(14);
    if (width !== 1024 || height !== 1024) {
      throw new Error(`Expected ${mapName} to be 1024x1024 POT texture, found ${width}x${height}`);
    }
  }
});

check('Universal Search static targetId deep-links all resolve in index.html', () => {
  const searchRaw = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'search.js'), 'utf8');
  const matches = [...searchRaw.matchAll(/targetId:\s*'([^']+)'/g)];
  for (const m of matches) {
    const tid = m[1];
    if (!indexHtml.includes(`id="${tid}"`)) {
      throw new Error(`Search index references missing DOM id="${tid}" in index.html`);
    }
  }
});

check('Addon spotlight cards in index.html have live download links and synced versions', () => {
  if (indexHtml.includes('Available for download soon')) {
    throw new Error('Found stale "Available for download soon" badge in index.html');
  }
  const addonsDir = path.resolve(ROOT, '..', 'addons');
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'downloads', 'manifest.json'), 'utf8'));
  for (const addon of manifest.addons) {
    const tocPath = path.join(addonsDir, addon.name, `${addon.name}.toc`);
    const tocVer = (fs.readFileSync(tocPath, 'utf8').match(/##\s*Version:\s*([^\r\n]+)/i) || [])[1]?.trim().replace(/^v/i, '');
    if (tocVer && tocVer !== addon.version) {
      throw new Error(`manifest.json stale for ${addon.name}: manifest has v${addon.version}, TOC has v${tocVer}`);
    }
    if (!indexHtml.includes(addon.downloadPath)) {
      throw new Error(`index.html missing download link for ${addon.downloadPath}`);
    }
  }
});

check('Live Build 1.60.1.71619 consistency across core-data.js, index.html, and bis-60-data.js without stale builds', () => {
  const VALID_LIVE_BUILDS = ['1.60.1.71619', '1.60.1.71346', '1.60.1.71309', '1.60.1.71139', '1.60.1.71091', '1.60.1.71037', '1.60.1.70959', '1.60.1.70938', '1.60.1.70707'];
  const coreCode = fs.readFileSync(path.join(ROOT, 'js', 'data', 'core-data.js'), 'utf8');
  const clientBuildMatch = coreCode.match(/"clientBuild":\s*"([^"]+)"/);
  if (!clientBuildMatch || !VALID_LIVE_BUILDS.includes(clientBuildMatch[1])) {
    throw new Error(`Expected core-data.js clientBuild to be a verified 1.60.1 build, got '${clientBuildMatch ? clientBuildMatch[1] : 'missing'}'`);
  }
  if (!indexHtml.includes(clientBuildMatch[1])) {
    throw new Error(`index.html missing reference to active build ${clientBuildMatch[1]}`);
  }
  if (indexHtml.includes('71890')) {
    throw new Error('Found stale build 71890 reference in index.html');
  }
  if (indexHtml.includes('72140')) {
    throw new Error('Found stale build 72140 reference in index.html');
  }
  if (indexHtml.includes('+5% bonus monster kill EXP for 2 hours')) {
    throw new Error('Stale Cozy Sleeping Bag figure (+5% / 2h) found in index.html; Forever value is +3% / 1h');
  }

  const bisCode = fs.readFileSync(path.join(ROOT, 'js', 'data', 'bis-data.js'), 'utf8');
  const bisVersionMatch = bisCode.match(/"version":\s*"([^"]+)"/);
  if (!bisVersionMatch || !['1.60.1.71619', '1.60.1.71346', '1.60.1.71309', '1.60.1.71139', '1.60.1.71091', '1.60.1.71037', '1.60.1.70959', '1.60.1.70938', '1.60.1.70707', '1.60.1.70425'].includes(bisVersionMatch[1])) {
    throw new Error(`Expected bis-data.js version to be a valid 1.60.1 build, got '${bisVersionMatch ? bisVersionMatch[1] : 'missing'}'`);
  }
  if (bisCode.includes('71890') || bisCode.includes('72140')) {
    throw new Error('Found stale build reference in bis-data.js');
  }

  const deepdiveFiles = fs.readdirSync(path.join(ROOT, 'js', 'data', 'deepdives'))
    .filter(f => f.endsWith('.js'))
    .map(f => path.join(ROOT, 'js', 'data', 'deepdives', f));

  for (const filePath of deepdiveFiles) {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const relPath = path.relative(ROOT, filePath).replace(/\\/g, '/');
    if (fileContent.includes('71890') || fileContent.includes('72140')) {
      throw new Error(`Found stale build reference in ${relPath}`);
    }
  }

  // Content freshness regression guards (post-launch Level 60)
  const colRaw = fs.readFileSync(path.join(ROOT, 'js', 'data', 'collections-data.js'), 'utf8');
  if (/above the beta's level 30 cap/i.test(colRaw)) {
    throw new Error('Found stale beta level 30 cap speculation text in collections-data.js');
  }
  const ddBuildsRaw = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'deepdives', 'deepdives-builds.js'), 'utf8');
  if (ddBuildsRaw.includes('Closed Beta Phase 2 • Level 30 Cap (Live Today!)')) {
    throw new Error('Found stale "Closed Beta Phase 2 • Level 30 Cap (Live Today!)" banner in deepdives-builds.js');
  }
});

check('copyTextToClipboard in js/utils.js returns a Promise', () => {
  const utilsCode = fs.readFileSync(path.join(ROOT, 'js', 'utils.js'), 'utf8');
  if (!utilsCode.includes('return Promise.reject') || !utilsCode.includes('return navigator.clipboard.writeText')) {
    throw new Error('copyTextToClipboard does not properly return a Promise in js/utils.js');
  }
});

check('All 9 classes are defined in legacy.js Season 1 Class Mastery challenges', () => {
  const legacyCode = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'legacy.js'), 'utf8');
  const requiredClasses = ['c_warrior', 'c_paladin', 'c_hunter', 'c_rogue', 'c_priest', 'c_shaman', 'c_mage', 'c_warlock', 'c_druid'];
  for (const cls of requiredClasses) {
    if (!legacyCode.includes(`id: '${cls}'`)) {
      throw new Error(`Missing class '${cls}' in legacy.js DETAILED_CHALLENGES Class Mastery`);
    }
  }
  if (!legacyCode.includes("totalPoints: 27")) {
    throw new Error("Class Mastery in legacy.js should have totalPoints: 27 across all 9 classes");
  }
});

check('Obsolete weapon racials purge across races-classes.js, tools-data.js, and deep dive files', () => {
  const obsoleteRacials = ['Sword Specialization', 'Mace Specialization', 'Axe Specialization'];
  const deepdiveFiles = fs.readdirSync(path.join(ROOT, 'js', 'data', 'deepdives'))
    .filter(f => f.endsWith('.js'))
    .map(f => path.join(ROOT, 'js', 'data', 'deepdives', f));
  const filesToCheck = [
    path.join(ROOT, 'js', 'data', 'races-classes.js'),
    path.join(ROOT, 'js', 'data', 'tools-data.js'),
    ...deepdiveFiles
  ];

  for (const filePath of filesToCheck) {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const racial of obsoleteRacials) {
      if (content.includes(racial)) {
        throw new Error(`Found obsolete weapon racial "${racial}" in ${path.relative(ROOT, filePath)}`);
      }
    }
  }
});

check('Absence of removed talents in active specialization trees in talents-data.js', () => {
  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const removedTalents = [
    'Lava Burst',
    'Shadow Affinity',
    'Piercing Ice',
    'Arcane Focus',
    'Gift of the Earthmother',
    'One-Handed Weapon Specialization',
    'Murder',
    'Quietus',
    'Cutthroat',
    'Thousand Cuts',
    'Berserk',
    'Voice of Truth',
    'Instrument of Law',
    'Twist of Light',
    'Moonfury',
    'Improved Wrath',
    'Improved Moonfire'
  ];

  for (const [cls, cData] of Object.entries(talentsData)) {
    for (const t of cData.talents || []) {
      if (removedTalents.includes(t.name)) {
        throw new Error(`Found removed talent "${t.name}" in active ${cls} talent tree in talents-data.js`);
      }
    }
  }
});

check('Presence of new talent nodes with valid metadata and rank counts in talents-data.js', () => {
  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const expectedNodes = [
    { cls: 'shaman', name: 'Lightning Mastery', tree: 0, row: 7, col: 2, maxRank: 1, req: 278 },
    { cls: 'mage', name: 'Arcane Wrath', tree: 0, row: 4, col: 4, maxRank: 1, req: 322 },
    { cls: 'priest', name: 'Dark Inspiration', tree: 2, row: 4, col: 1, maxRank: 5, req: null },
    { cls: 'warlock', name: 'Grim Reach', tree: 0, row: 2, col: 1, maxRank: 2, req: null },
    { cls: 'mage', name: 'Precision', tree: 2, row: 1, col: 3, maxRank: 3, req: null },
    { cls: 'mage', name: 'Accelerant', tree: 1, row: 1, col: 3, maxRank: 5, req: null }
  ];

  for (const expected of expectedNodes) {
    const classTalents = talentsData[expected.cls]?.talents || [];
    const node = classTalents.find(t => t.name === expected.name);
    if (!node) {
      throw new Error(`Missing expected new talent "${expected.name}" in ${expected.cls}`);
    }
    if (node.tree !== expected.tree || node.row !== expected.row || node.col !== expected.col) {
      throw new Error(`Talent "${expected.name}" position mismatch: expected tree ${expected.tree} row ${expected.row} col ${expected.col}, got tree ${node.tree} row ${node.row} col ${node.col}`);
    }
    if (node.maxRank !== expected.maxRank) {
      throw new Error(`Talent "${expected.name}" maxRank mismatch: expected ${expected.maxRank}, got ${node.maxRank}`);
    }
    if (node.req !== expected.req) {
      throw new Error(`Talent "${expected.name}" req mismatch: expected ${expected.req}, got ${node.req}`);
    }
    if (!Array.isArray(node.descriptions) || node.descriptions.length !== expected.maxRank) {
      throw new Error(`Talent "${expected.name}" descriptions count mismatch: expected ${expected.maxRank}, got ${node.descriptions?.length}`);
    }
  }
});

check('Level 60 popular talent builds are legal 51-point builds for every spec (talent-builds-60-data.js)', () => {
  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const buildsPath = path.join(ROOT, 'js', 'data', 'talent-builds-60-data.js');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(buildsPath, 'utf8'), ctx);
  const builds = ctx.window.WOW_TALENT_BUILDS_60;
  if (!builds || !builds.classes) throw new Error('window.WOW_TALENT_BUILDS_60.classes is missing');

  for (const [cls, cData] of Object.entries(talentsData)) {
    const list = builds.classes[cls];
    if (!Array.isArray(list) || list.length !== 3) {
      throw new Error(`${cls}: expected 3 level 60 builds (one per spec), got ${list ? list.length : 0}`);
    }
    const byName = Object.fromEntries(cData.talents.map(t => [t.name, t]));
    const byId = Object.fromEntries(cData.talents.map(t => [t.id, t]));
    list.forEach((b, idx) => {
      const label = `${cls}/${b.specId}`;
      if (b.tree !== idx) throw new Error(`${label}: tree index ${b.tree} does not match spec order ${idx}`);
      const pts = {};
      for (const [name, rank] of Object.entries(b.talents || {})) {
        const t = byName[name];
        if (!t) throw new Error(`${label}: talent "${name}" not found in talents-data.js`);
        if (!Number.isInteger(rank) || rank < 1 || rank > t.maxRank) throw new Error(`${label}: "${name}" rank ${rank} outside 1-${t.maxRank}`);
        pts[t.id] = rank;
      }
      const treeTotals = [0, 1, 2].map(i => cData.talents.filter(t => t.tree === i).reduce((a, t) => a + (pts[t.id] || 0), 0));
      const total = treeTotals.reduce((a, v) => a + v, 0);
      if (total !== 51) throw new Error(`${label}: ${total} points spent, expected 51`);
      if (treeTotals.indexOf(Math.max(...treeTotals)) !== b.tree) throw new Error(`${label}: most points are not in its own tree (${treeTotals.join('/')})`);
      if (treeTotals.join('/') !== (b.split || []).join('/')) throw new Error(`${label}: split ${b.split} does not match talents (${treeTotals.join('/')})`);
      for (const [id, rank] of Object.entries(pts)) {
        const t = byId[id];
        const below = cData.talents.filter(o => o.tree === t.tree && o.row < t.row).reduce((a, o) => a + (pts[o.id] || 0), 0);
        if (below < 5 * (t.row - 1)) throw new Error(`${label}: "${t.name}" needs ${5 * (t.row - 1)} points above it, has ${below}`);
        if (t.req && (pts[t.req] || 0) < byId[t.req].maxRank) throw new Error(`${label}: "${t.name}" requires ${byId[t.req].name} at max rank`);
      }
      if (!/^https:\/\/www\.wowhead\.com\/forever\/talent-calc\//.test(b.wowheadCalcUrl || '')) throw new Error(`${label}: missing Forever Wowhead calculator link`);
    });
  }
});

check('Wowhead Talent Builds catalog is legal for every class and spec (wowhead-talent-builds-data.js)', () => {
  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const whPath = path.join(ROOT, 'js', 'data', 'wowhead-talent-builds-data.js');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(whPath, 'utf8'), ctx);
  const wh = ctx.window.WOW_WOWHEAD_TALENT_BUILDS;
  if (!wh || !wh.classes) throw new Error('window.WOW_WOWHEAD_TALENT_BUILDS.classes is missing');

  let totalBuilds = 0;
  for (const [cls, cData] of Object.entries(talentsData)) {
    const specs = wh.classes[cls];
    if (!Array.isArray(specs) || specs.length !== 3) {
      throw new Error(`${cls}: expected 3 specs in wowhead-talent-builds-data.js, got ${specs ? specs.length : 0}`);
    }
    const byName = Object.fromEntries(cData.talents.map(t => [t.name, t]));
    const byId = Object.fromEntries(cData.talents.map(t => [t.id, t]));

    specs.forEach((spec, idx) => {
      if (spec.tree !== idx) throw new Error(`${cls}/${spec.specId}: tree index ${spec.tree} does not match ${idx}`);
      if (!Array.isArray(spec.builds) || spec.builds.length < 2) {
        throw new Error(`${cls}/${spec.specId}: expected at least 2 Wowhead builds, got ${spec.builds ? spec.builds.length : 0}`);
      }
      const seenIds = new Set();
      spec.builds.forEach(b => {
        totalBuilds++;
        const tag = `${cls}/${spec.specId}/${b.id}`;
        if (!b.id || seenIds.has(b.id)) throw new Error(`${tag}: missing or duplicate build id`);
        seenIds.add(b.id);
        if (!b.label || !b.category || !b.description) throw new Error(`${tag}: missing label, category, or description`);
        if (!/^https:\/\/www\.wowhead\.com\/forever\/guide\/classes\//.test(b.guideUrl || '')) throw new Error(`${tag}: invalid Wowhead guideUrl`);
        if (!/^https:\/\/www\.wowhead\.com\/forever\/talent-calc\//.test(b.wowheadCalcUrl || '')) throw new Error(`${tag}: invalid Wowhead calc URL`);
        const pts = {};
        for (const [name, rank] of Object.entries(b.talents || {})) {
          const t = byName[name];
          if (!t) throw new Error(`${tag}: talent "${name}" not found in talents-data.js`);
          if (!Number.isInteger(rank) || rank < 1 || rank > t.maxRank) throw new Error(`${tag}: "${name}" rank ${rank} outside 1-${t.maxRank}`);
          pts[t.id] = rank;
        }
        const treeTotals = [0, 1, 2].map(i => cData.talents.filter(t => t.tree === i).reduce((a, t) => a + (pts[t.id] || 0), 0));
        const total = treeTotals.reduce((a, v) => a + v, 0);
        if (total < 40 || total > 51) throw new Error(`${tag}: unexpected point total ${total}`);
        if (total !== b.totalPoints) throw new Error(`${tag}: totalPoints ${b.totalPoints} != computed ${total}`);
        if (treeTotals.join('/') !== (b.split || []).join('/')) throw new Error(`${tag}: split ${b.split} != ${treeTotals.join('/')}`);
        for (const [id] of Object.entries(pts)) {
          const t = byId[id];
          const below = cData.talents.filter(o => o.tree === t.tree && o.row < t.row).reduce((a, o) => a + (pts[o.id] || 0), 0);
          if (below < 5 * (t.row - 1)) throw new Error(`${tag}: "${t.name}" needs ${5 * (t.row - 1)} points above it, has ${below}`);
          if (t.req && (pts[t.req] || 0) < byId[t.req].maxRank) throw new Error(`${tag}: "${t.name}" requires ${byId[t.req].name} at max rank`);
        }
      });
    });
  }
  if (totalBuilds !== wh.meta.totalBuilds) {
    throw new Error(`meta.totalBuilds (${wh.meta.totalBuilds}) does not match counted builds (${totalBuilds})`);
  }
});

check('Every BiS talent build link in bis-data.js is a legal 26-point Level 30 build', () => {
  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const bisCode = fs.readFileSync(path.join(ROOT, 'js', 'data', 'bis-data.js'), 'utf8');
  const problems = [];
  let audited = 0;
  for (const m of bisCode.matchAll(/\/talents\/([a-z]+)\?b=([0-9-]*)/g)) {
    const [, cls, code] = m;
    const classTalents = talentsData[cls]?.talents || [];
    if (!classTalents.length) { problems.push(`${cls}: no talent tree`); continue; }
    const points = parseBuildUrl(classTalents, code);
    const total = getTotalPoints(points);
    const audit = validateBuildLegality(classTalents, points, 26);
    if (total > 26 || !audit.valid) problems.push(`${cls} ${code}: ${total} pts; ${audit.errors.slice(0, 2).join('; ')}`);
    audited++;
  }
  if (audited === 0) throw new Error('No BiS talent build links found in bis-data.js');
  if (problems.length) throw new Error(`${problems.length} illegal BiS talent build(s): ${problems.slice(0, 5).join(' | ')}`);
});

check('Replacement racials presence and exact 4-racial symmetry across all 9 races in races-classes.js', () => {
  const data = loadAllData(ROOT);
  const races = data.racesData;
  if (!Array.isArray(races) || races.length !== 9) {
    throw new Error(`Expected exactly 9 playable races in allRacesData, got ${races ? races.length : 0}`);
  }

  for (const race of races) {
    if (!Array.isArray(race.racials) || race.racials.length !== 4) {
      throw new Error(`Race ${race.name} does not have exactly 4 racials (got ${race.racials?.length})`);
    }
    const actives = race.racials.filter(r => (r.type || '').toLowerCase().includes('active'));
    const passives = race.racials.filter(r => (r.type || '').toLowerCase().includes('passive'));
    if (actives.length !== 2 || passives.length !== 2) {
      throw new Error(`Race ${race.name} violates 4-racial symmetry: expected 2 active and 2 passive, got ${actives.length} active and ${passives.length} passive`);
    }
  }

  const replacements = [
    { raceId: 'human', racialName: 'Ruthless' },
    { raceId: 'dwarf', racialName: "Artisan's Precision", altName: "Artisan’s Precision" },
    { raceId: 'orc', racialName: 'Command' },
    { raceId: 'skyborne', racialName: 'Read Leyline' }
  ];

  for (const req of replacements) {
    const race = races.find(r => r.id === req.raceId);
    if (!race) throw new Error(`Missing race ${req.raceId} in allRacesData`);
    const found = race.racials.find(r => r.name === req.racialName || (req.altName && r.name === req.altName));
    if (!found) {
      throw new Error(`Missing replacement racial "${req.racialName}" on race ${race.name}`);
    }
  }
});

check('Strict legality check on all Level 30 deep dive recommended builds in js/data/deepdives/', () => {
  const data = loadAllData(ROOT);
  const deepdives = data.deepdives;
  const talentsData = data.talentsData;

  const targetClasses = ['druid', 'hunter', 'mage', 'paladin', 'priest', 'rogue', 'shaman', 'warlock', 'warrior'];
  let buildsAudited = 0;

  for (const cls of targetClasses) {
    const dd = deepdives[cls];
    if (!dd) throw new Error(`Missing deep dive dataset for class: ${cls}`);
    const classTalents = talentsData[cls]?.talents || [];
    if (classTalents.length === 0) throw new Error(`Missing talent database for class: ${cls}`);

    const specs = dd.betaBuilds?.level30?.specs || [];
    if (specs.length === 0) throw new Error(`No level 30 specs found in deep dive for ${cls}`);

    for (const spec of specs) {
      const buildUrl = spec.buildUrl || '';
      const match = buildUrl.match(/[?&](?:b|build)=([^&]+)/);
      const buildStr = match ? decodeURIComponent(match[1]) : buildUrl;
      if (!buildStr) {
        throw new Error(`Spec ${spec.name || spec.specId} in ${cls} has empty buildUrl`);
      }

      const points = parseBuildUrl(classTalents, buildStr);
      const totalPoints = getTotalPoints(points);

      if (totalPoints > 26) {
        throw new Error(`Build "${spec.name}" for ${cls} exceeds Level 30 cap (${totalPoints} > 26 points)`);
      }

      const audit = validateBuildLegality(classTalents, points, 26);
      if (!audit.valid) {
        throw new Error(`Build "${spec.name}" for ${cls} failed legality audit: ${audit.errors.join('; ')}`);
      }

      buildsAudited++;
    }
  }

  if (buildsAudited < 29) {
    throw new Error(`Insufficient builds audited: expected >= 29, got ${buildsAudited}`);
  }
});

check('Class weapon progression database coverage and pipeline integrity across all 9 classes', () => {
  const fwPath = path.join(ROOT, 'data', 'scraped', 'forever_weapons.json');
  if (!fs.existsSync(fwPath)) throw new Error('Missing forever_weapons.json');
  const fw = JSON.parse(fs.readFileSync(fwPath, 'utf8'));

  const minCoverage = {
    warrior: 180,
    paladin: 180,
    hunter: 180,
    rogue: 180,
    shaman: 180,
    mage: 150,
    warlock: 150,
    priest: 180,
    druid: 180
  };

  for (const [cls, minCount] of Object.entries(minCoverage)) {
    const d = fw[cls];
    if (!d || !d.levels) throw new Error(`Missing weapon progression for ${cls}`);
    const uniqueIds = new Set();
    const allSets = [d.levels, d.healingLevels, ...Object.values(d.tracksData || {})].filter(Boolean);
    allSets.forEach(set => {
      set.forEach(l => {
        if (l.itemId) uniqueIds.add(l.itemId);
        (l.alts || []).forEach(a => { if (a.itemId) uniqueIds.add(a.itemId); });
      });
    });

    if (uniqueIds.size < minCount) {
      throw new Error(`Pipeline coverage failure for ${cls}: expected at least ${minCount} unique equippable weapons in progression, found only ${uniqueIds.size}`);
    }
  }
});

check('Progression items canonical database integrity and slot validity', () => {
  const cachePath = path.join(ROOT, 'scratch', 'forever_items_cache.json');
  if (!fs.existsSync(cachePath)) throw new Error('Missing forever_items_cache.json');
  const cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));

  const fwPath = path.join(ROOT, 'data', 'scraped', 'forever_weapons.json');
  const foPath = path.join(ROOT, 'data', 'scraped', 'forever_offhands.json');
  const fwanPath = path.join(ROOT, 'data', 'scraped', 'forever_wands.json');

  const files = [
    { name: 'weapons', data: JSON.parse(fs.readFileSync(fwPath, 'utf8')) },
    { name: 'offhands', data: JSON.parse(fs.readFileSync(foPath, 'utf8')) },
    { name: 'wands', data: JSON.parse(fs.readFileSync(fwanPath, 'utf8')) }
  ];

  const illegalSlots = new Set(['Chest', 'Head', 'Shoulder', 'Legs', 'Feet', 'Wrist', 'Hands', 'Waist', 'Finger', 'Trinket', 'Bag', 'Back']);
  const violations = [];

  function validate(item, pathStr) {
    if (!item || typeof item !== 'object') return;
    const id = item.itemId || item.id;
    if (!id) return;

    // 1. Must not have hallucinated or placeholder names
    if (item.name && /dor'danil|placeholder|unknown item/i.test(item.name)) {
      violations.push(`${pathStr}: Hallucinated/invalid item name "${item.name}"`);
    }

    // 2. Cache cross-examination
    const c = cache[id];
    if (c) {
      if (c.inventorySlot && illegalSlots.has(c.inventorySlot)) {
        violations.push(`${pathStr}: Item "${item.name}" (ID ${id}) is armor/accessory (${c.inventorySlot}) in weapon/off-hand path`);
      }
    }
  }

  function walk(obj, pathStr) {
    if (!obj || typeof obj !== 'object') return;
    if (obj.name && (obj.itemId || obj.id)) {
      validate(obj, pathStr);
    }
    for (const [k, v] of Object.entries(obj)) {
      walk(v, `${pathStr}.${k}`);
    }
  }

  for (const f of files) {
    walk(f.data, f.name);
  }

  if (violations.length > 0) {
    throw new Error(`Integrity violations found in progression data:\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Absence of dead 404 icons across class progression and professions data', () => {
  const deadIcons = [
    'inv_weapon_halberd_01',
    'inv_lantern_01',
    'inv_knife_01',
    'inv_misc_firestone_01',
    'inv_misc_sit',
    'inv_10_tailoring2_mannequin_bronze',
    'inv_10_engineering2_tinkeringengine_bronze',
    'inv_10_herbalism2_herbalistsbasket_bronze',
    'inv_10_mining2_prospectorspick_bronze',
    'inv_10_skinning2_flensingknife_bronze',
    'inv_enchant_essencenetherlesser',
    'inv_enchant_essenceeternalgreater',
    'inv_misc_thread_04',
    'inv_misc_thread_03',
    'inv_fabric_felcloth_01',
    'inv_misc_thread_02',
    'inv_misc_silk_02',
    'spell_nature_abolishpoison',
    'inv_misc_powder_solid',
    'inv_misc_ammo_pouch_01',
    'inv_misc_birdegg_01',
    'inv_misc_bag_10_purple',
    'inv_misc_ammo_pouch_02',
    'inv_misc_steelpipetooth',
    'inv_misc_ammo_pouch_03'
  ];

  const filesToAudit = [
    path.join(ROOT, 'js', 'data', 'class-progression-data.js'),
    path.join(ROOT, 'js', 'data', 'professions-reference-data.js'),
    path.join(ROOT, 'js', 'data', 'professions-data.js'),
    path.join(ROOT, 'data', 'forever_professions.json'),
    path.join(ROOT, 'js', 'modules', 'professions.js')
  ];

  for (const fp of filesToAudit) {
    if (!fs.existsSync(fp)) continue;
    const content = fs.readFileSync(fp, 'utf8');
    for (const icon of deadIcons) {
      if (content.includes(icon)) {
        throw new Error(`Found dead 404 icon "${icon}" in ${path.relative(ROOT, fp)}`);
      }
    }
  }
});

console.log('\n--- 6. CLASS PROGRESSION & WEAPON GATING AUDIT ---');

const progPath = path.join(ROOT, 'js', 'data', 'class-progression-data.js');
const filterModulePath = path.join(ROOT, 'js', 'modules', 'deepdives', 'progression-filter.js');
const classProgModulePath = path.join(ROOT, 'js', 'modules', 'deepdives', 'class-progression.js');
const progCachePath = path.join(ROOT, 'scratch', 'forever_items_cache.json');

let progBundleContext = null;
function getProgressionContext() {
  if (progBundleContext) return progBundleContext;
  if (!fs.existsSync(progPath)) throw new Error('Missing class-progression-data.js');
  if (!fs.existsSync(filterModulePath)) throw new Error('Missing progression-filter.js');

  const context = {
    console,
    Date,
    Math,
    parseInt,
    parseFloat,
    String,
    Number,
    Boolean,
    Array,
    Object,
    RegExp,
    Set,
    Map,
    escapeHtml: s => String(s ?? ''),
    document: {
      addEventListener: () => {},
      removeEventListener: () => {},
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => []
    }
  };
  context.window = context;
  vm.createContext(context);

  const progCode = fs.readFileSync(progPath, 'utf8');
  vm.runInContext(progCode, context);

  const filterCode = fs.readFileSync(filterModulePath, 'utf8');
  vm.runInContext(filterCode, context);

  if (fs.existsSync(classProgModulePath)) {
    const classProgCode = fs.readFileSync(classProgModulePath, 'utf8');
    vm.runInContext(classProgCode, context);
  }

  let cache = {};
  if (fs.existsSync(progCachePath)) {
    try {
      cache = JSON.parse(fs.readFileSync(progCachePath, 'utf8'));
    } catch {
      cache = {};
    }
  }

  progBundleContext = {
    progressionData: context.window.WOW_PROGRESSION_DATA,
    progressionFilter: context.window.WOW_PROGRESSION_FILTER,
    deepdivesProgression: context.window.WOW_DEEPDIVES_PROGRESSION,
    cache
  };
  return progBundleContext;
}

function getAllProgressionItems(progressionData) {
  const items = [];
  for (const sec of ['weapons', 'wands', 'offhands']) {
    for (const [cls, cData] of Object.entries(progressionData[sec] || {})) {
      const sets = [
        { trackId: 'levels', set: cData.levels },
        { trackId: 'healingLevels', set: cData.healingLevels }
      ];
      if (cData.tracksData) {
        for (const [tid, s] of Object.entries(cData.tracksData)) {
          sets.push({ trackId: tid, set: s });
        }
      }
      for (const { trackId, set: s } of sets) {
        if (!s) continue;
        for (const step of s) {
          items.push({ kind: sec, cls, trackId, bracket: step.levelBracket, item: step, isHero: true });
          for (const alt of (step.alts || [])) {
            items.push({ kind: sec, cls, trackId, bracket: step.levelBracket, item: alt, isHero: false });
          }
        }
      }
    }
  }
  return items;
}

check('Weapon proficiency and class legality check across progression tracks', () => {
  const { progressionData, cache } = getProgressionContext();
  const allItems = getAllProgressionItems(progressionData);

  // WoW Forever weapon skills (trainer table): Paladins train 1H/2H axes and polearms, Druids
  // polearms, Rogues one-handed axes; Hunters have no maces, Shamans no swords.
  // Shaman 2H axes/maces are baseline (the Enhancement talent was removed).
  const kindOf = (item) => {
    const t = (item.weaponType || '').toLowerCase();
    if (t.includes('fishing')) return 'fishing';
    if (t.includes('wand')) return 'wand';
    if (t.includes('crossbow')) return 'crossbow';
    if (t.includes('bow')) return 'bow';
    if (t.includes('gun') || t.includes('rifle')) return 'gun';
    if (t.includes('thrown')) return 'thrown';
    if (t.includes('polearm')) return 'polearm';
    if (t.includes('staff') || t.includes('stave')) return 'staff';
    if (t.includes('dagger')) return 'dagger';
    if (t.includes('fist')) return 'fist';
    if (t.includes('shield')) return 'shield';
    if (t.includes('held in off-hand')) return 'holdable';
    for (const base of ['axe', 'mace', 'sword']) {
      if (t.includes(base)) return base + ((t.includes('two-hand') || t.includes('2h')) ? '2' : '1');
    }
    return null;
  };
  const CLASS_PROFICIENCY = {
    warrior: ['axe1', 'axe2', 'mace1', 'mace2', 'sword1', 'sword2', 'polearm', 'staff', 'dagger', 'fist', 'bow', 'gun', 'crossbow', 'thrown', 'shield'],
    paladin: ['axe1', 'axe2', 'mace1', 'mace2', 'sword1', 'sword2', 'polearm', 'shield', 'holdable'],
    hunter: ['axe1', 'axe2', 'sword1', 'sword2', 'polearm', 'staff', 'dagger', 'fist', 'bow', 'gun', 'crossbow', 'thrown'],
    rogue: ['dagger', 'fist', 'axe1', 'mace1', 'sword1', 'bow', 'gun', 'crossbow', 'thrown'],
    shaman: ['axe1', 'axe2', 'mace1', 'mace2', 'staff', 'dagger', 'fist', 'shield', 'holdable'],
    mage: ['dagger', 'sword1', 'staff', 'wand', 'holdable'],
    warlock: ['dagger', 'sword1', 'staff', 'wand', 'holdable'],
    priest: ['dagger', 'mace1', 'staff', 'wand', 'holdable'],
    druid: ['dagger', 'fist', 'mace1', 'mace2', 'polearm', 'staff', 'holdable']
  };

  const violations = [];

  for (const { kind: kind_, cls, trackId, bracket, item: it } of allItems) {
    const id = it.itemId || it.id;
    const name = (it.name || '').toLowerCase();
    const val = (it.value || '').toLowerCase();
    const wt = (it.weaponType || '').toLowerCase();
    const sub = it.subclass;

    // 1. Fishing poles
    if (sub === 20 || name.includes('fishing pole') || val.includes('fishing pole') || wt.includes('fishing pole')) {
      violations.push(`${cls} cannot have fishing pole "${it.name}" in combat progression`);
    }

    // 2. Class restrictions
    const restriction = it.classRestriction || cache[id]?.classRestriction;
    if (restriction && !restriction.toLowerCase().includes(cls)) {
      violations.push(`${cls} has "${it.name}" restricted to "${restriction}"`);
    }

    // 3. Class-specific proficiencies (Classic weapon skills; Forever: Shaman 2H axes/maces baseline)
    const kind = kindOf(it);
    if (!kind) {
      violations.push(`${cls} ${kind_} item "${it.name}" has an unrecognised weaponType "${it.weaponType}"`);
    } else if (!CLASS_PROFICIENCY[cls].includes(kind)) {
      violations.push(`${cls} cannot equip ${it.weaponType} "${it.name}"`);
    }
    // Category shape: weapons never hold wands/shields/off-hands; wands only wands; off-hands only shields/held items
    const kindSection = kind_;
    const sectionOk = kindSection === 'wands' ? kind === 'wand'
      : kindSection === 'offhands' ? (kind === 'shield' || kind === 'holdable')
      : !['wand', 'shield', 'holdable', 'fishing'].includes(kind);
    if (kind && !sectionOk) {
      violations.push(`${cls} ${kindSection} path contains ${it.weaponType} "${it.name}"`);
    }

    if (cls === 'hunter' && kindSection === 'weapons') {
      if (trackId === 'twohand' || trackId === 'melee') {
        if (!['axe2', 'sword2', 'polearm', 'staff', 'axe1', 'sword1', 'dagger', 'fist'].includes(kind)) {
          violations.push(`Hunter two-handed track cannot contain non-melee weapon "${it.name}"`);
        }
      } else if (!['bow', 'gun', 'crossbow'].includes(kind)) {
        violations.push(`Hunter ranged track cannot contain non-ranged weapon "${it.name}"`);
      }
    }
    if (cls === 'rogue' && kindSection === 'weapons' && ['bow', 'gun', 'crossbow', 'thrown'].includes(kind)) {
      violations.push(`Rogue melee path cannot contain ranged weapon "${it.name}"`);
    }

    // Raid / PvP-rank / legendary items are not leveling weapons
    if (/\b(Grand Marshal|High Warlord|Field Marshal|Warlord|General|Marshal|Commander|Champion|Legionnaire|Blood Guard|Knight-Lieutenant|Knight-Captain|Centurion)'s\b/.test(it.name || '') || it.quality === 'q5' || /^Atiesh/.test(it.name || '')) {
      violations.push(`${cls} leveling path contains raid/PvP-rank item "${it.name}"`);
    }

    // Must be equippable by the end of its bracket
    const tipReq = Number(((it.lines || []).join('\n').match(/Requires Level (\d+)/) || [])[1] || 0);
    const bMax = (() => { const p = String(bracket || '').split(/[–-]/).map(x => parseInt(x, 10)); return p[1] || p[0] || 60; })();
    if (Math.max(Number(it.reqLevel || 0), tipReq) > bMax) {
      violations.push(`${cls} "${it.name}" requires level ${Math.max(Number(it.reqLevel || 0), tipReq)} but is listed in bracket ${bracket}`);
    }

    // 4. Level floors
    if ((wt.includes('polearm') || sub === 6) && it.effectiveLevel < 20) {
      violations.push(`Polearm "${it.name}" effectiveLevel ${it.effectiveLevel} < 20`);
    }

    if ((cls === 'warrior' || cls === 'hunter') && it.effectiveLevel < 20) {
      const isDw = cache[id]?.inventorySlot === 'SecondaryHand' || (it.slot || '').toLowerCase().includes('off hand');
      if (isDw) {
        violations.push(`${cls} dual wield item "${it.name}" effectiveLevel ${it.effectiveLevel} < 20`);
      }
    }
  }

  if (violations.length > 0) {
    throw new Error(`Weapon proficiency & class legality violations (${violations.length}):\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Dungeon instance and elite quest progression level gating check', () => {
  const { progressionData } = getProgressionContext();
  const allItems = getAllProgressionItems(progressionData);

  function parseBracketMax(bracket) {
    if (!bracket) return 60;
    const parts = bracket.split(/[–-]/).map(s => parseInt(s.trim(), 10));
    return parts[1] || parts[0] || 60;
  }

  const DUNGEON_GATES = [
    { dungeon: 'Ragefire Chasm', minBracket: 13, regex: /ragefire chasm|rfc|taragaman|jergosh|bazzalan|maur grimtotem/i },
    { dungeon: 'The Deadmines', minBracket: 18, regex: /the deadmines|deadmines|rhahk'zor|sneed|smite's|captain greenskin|edwin vancleef|miner johnson|cookie/i },
    { dungeon: 'Wailing Caverns', minBracket: 18, regex: /wailing caverns|kresh|lord pythas|lord serpentis|skum|verdan|trigore|mutanus/i },
    { dungeon: 'Shadowfang Keep', minBracket: 22, regex: /shadowfang keep|sfk|commander springvale|blindwatcher|archmage arugal|fenrus/i },
    { dungeon: 'Blackfathom Deeps', minBracket: 24, regex: /blackfathom deeps|bfd|ghamoo-ra|gelihast|serra'kis|aku'mai|kelris/i },
    { dungeon: 'The Stockade', minBracket: 24, regex: /stockade|kam deepfury|bruegal ironknuckle|targorr|bazil thredd/i },
    { dungeon: 'Gnomeregan', minBracket: 29, regex: /gnomeregan|electrocutioner|crowd pummeler|thermaplugg|grubbis/i },
    { dungeon: 'Razorfen Kraul', minBracket: 30, regex: /razorfen kraul|rfk|ramtusk|jargba|agathelos|charlga razorflank/i },
    { dungeon: 'SM Graveyard', minBracket: 30, regex: /scarlet monastery \(graveyard\)|sm graveyard|bloodmage thalnos|azshir|interrogator vishas|ironspine/i },
    { dungeon: 'SM Library', minBracket: 33, regex: /scarlet monastery \(library\)|sm library|arcanist doan|houndmaster loksey/i },
    { dungeon: 'SM Armory', minBracket: 36, regex: /scarlet monastery \(armory\)|sm armory|herod/i },
    { dungeon: 'SM Cathedral', minBracket: 39, regex: /scarlet monastery \(cathedral\)|sm cathedral|mograine's might|high inquisitor|whitemane/i },
    { dungeon: 'Razorfen Downs', minBracket: 38, regex: /razorfen downs|rfd|glutton|mordresh|amnennar|plaguemaw/i },
    { dungeon: 'Uldaman', minBracket: 41, regex: /uldaman|archaedas|grimlok|ironaya|galgann firehammer|baelog/i },
    { dungeon: 'Zul\'Farrak', minBracket: 44, regex: /zul'farrak|zf|antu'sul|ukorz sandscalp|zum'rah|gahz'rilla/i },
    { dungeon: 'Maraudon', minBracket: 46, regex: /maraudon|noxxion|theradras|gizlock|vyletongue|celebras/i },
    { dungeon: 'Sunken Temple', minBracket: 50, regex: /sunken temple|atal'hakkar|avatar of hakkar|eranikus|morphaz|jammal'an/i },
    { dungeon: 'Blackrock Depths', minBracket: 52, regex: /blackrock depths|brd|thaurissan|angerforge|flamelash|ironfoe/i },
    { dungeon: 'Hall of Thanes', minBracket: 14, regex: /hall of thanes|magmatus|durgen dirgehammer/i },
    { dungeon: 'Ruins of Lordaeron', minBracket: 18, regex: /ruins of lordaeron|the baron|witherfang|viktor the vile/i },
    { dungeon: 'Excavation Site', minBracket: 29, regex: /excavation site|shadetooth|relic guardian/i },
    { dungeon: 'City of Dalaran', minBracket: 31, regex: /city of dalaran|atrexis|lyn the ignored|shade of the archmage/i }
  ];

  const violations = [];

  for (const gate of DUNGEON_GATES) {
    for (const { bracket, item: it } of allItems) {
      const bracketMax = parseBracketMax(bracket);
      const sourceText = [
        it.name || '',
        it.value || '',
        typeof it.source === 'string' ? it.source : (it.source?.title || '') + ' ' + (it.source?.detail || '') + ' ' + (it.source?.text || '')
      ].join(' ');

      if (gate.regex.test(sourceText)) {
        if (bracketMax < gate.minBracket) {
          violations.push(`Dungeon drop "${it.name}" (${gate.dungeon}) in bracket "${bracket}" < min ${gate.minBracket}`);
        }
      }
    }
  }

  // Elite quest items
  for (const { bracket, item: it } of allItems) {
    const bracketMax = parseBracketMax(bracket);
    const id = Number(it.itemId || it.id);

    // Master Hunter's Spellsword / King Bangalash (270085)
    if (id === 270085 && bracketMax < 38) {
      violations.push(`Elite quest item "${it.name}" (King Bangalash) in bracket "${bracket}" < min 38`);
    }

    // Bonebiter (6807)
    if (id === 6807 && bracketMax < 38) {
      violations.push(`Elite quest item "${it.name}" (SM Cathedral) in bracket "${bracket}" < min 38`);
    }
  }

  if (violations.length > 0) {
    throw new Error(`Dungeon/quest gating violations (${violations.length}):\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Faction tagging completeness and class faction guardrails check', () => {
  const { progressionData } = getProgressionContext();
  const allItems = getAllProgressionItems(progressionData);

  const validFactions = new Set(['alliance', 'horde', 'both']);
  const violations = [];

  for (const { cls, item: it } of allItems) {
    if (!it.faction || !validFactions.has(it.faction)) {
      violations.push(`Item "${it.name}" (${it.itemId || it.id}) has invalid or missing faction: "${it.faction}"`);
    }

    if (cls === 'shaman' && (it.faction === 'alliance' || it.side === 1)) {
      violations.push(`Shaman progression contains Alliance item "${it.name}" (${it.itemId || it.id})`);
    }
  }

  if (violations.length > 0) {
    throw new Error(`Faction tagging violations (${violations.length}):\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Progression filter 17-stat dimension parsing and zero-NaN integrity', () => {
  const { progressionData, progressionFilter } = getProgressionContext();
  const allItems = getAllProgressionItems(progressionData);

  if (!progressionFilter || typeof progressionFilter.parseItemStats !== 'function') {
    throw new Error('progression-filter.js failed to export parseItemStats');
  }

  const dimensions = [
    'reqLevel', 'iLvl', 'dps', 'speed', 'strength', 'agility', 'stamina',
    'intellect', 'spirit', 'attackPower', 'crit', 'hit', 'spellDamage',
    'healing', 'mp5', 'armor', 'block'
  ];

  const violations = [];

  for (const { item: it } of allItems) {
    const stats = progressionFilter.parseItemStats(it);
    if (!stats || typeof stats !== 'object') {
      violations.push(`Failed to parse stats for "${it.name}"`);
      continue;
    }

    for (const dim of dimensions) {
      const val = stats[dim];
      if (typeof val !== 'number' || Number.isNaN(val)) {
        violations.push(`Item "${it.name}" produced NaN or non-number for dimension "${dim}": ${val}`);
      }
    }
  }

  if (violations.length > 0) {
    throw new Error(`17-stat parsing violations (${violations.length}):\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Wowhead Forever domain links and Zamimg CDN icon URL formatting check', () => {
  const { progressionData } = getProgressionContext();
  const allItems = getAllProgressionItems(progressionData);

  const violations = [];

  for (const { item: it } of allItems) {
    const id = it.itemId || it.id;
    if (!id || typeof id !== 'number' || id <= 0) {
      violations.push(`Item "${it.name}" has invalid numerical id: ${id}`);
    }

    if (!it.icon || typeof it.icon !== 'string' || !/^[a-z0-9_]+$/i.test(it.icon.replace(/\.(jpg|png)$/i, ''))) {
      violations.push(`Item "${it.name}" (${id}) has invalid icon token: "${it.icon}"`);
    }

    const itemUrl = `https://www.wowhead.com/forever/item=${id}`;
    if (!itemUrl.startsWith('https://www.wowhead.com/forever/item=')) {
      violations.push(`Item "${it.name}" (${id}) produced non-forever link: ${itemUrl}`);
    }

    const iconToken = (it.icon || '').replace(/\.(jpg|png)$/i, '').toLowerCase();
    const iconUrl = `https://wow.zamimg.com/images/wow/icons/medium/${iconToken}.jpg`;
    if (!iconUrl.startsWith('https://wow.zamimg.com/images/wow/icons/medium/') || !iconUrl.endsWith('.jpg')) {
      violations.push(`Item "${it.name}" (${id}) produced invalid Zamimg CDN icon URL: ${iconUrl}`);
    }
  }

  if (violations.length > 0) {
    throw new Error(`Link and icon formatting violations (${violations.length}):\n  ${violations.slice(0, 10).join('\n  ')}`);
  }
});

check('Paladin Horde weapon path accessibility and anti-grayout regression check', () => {
  const { deepdivesProgression } = getProgressionContext();
  if (!deepdivesProgression || typeof deepdivesProgression.renderProgressionSubtab !== 'function') {
    throw new Error('WOW_DEEPDIVES_PROGRESSION module failed to load in progression context');
  }

  // 1. Verify Paladin Weapons rendered controls do NOT gray out or disable Horde button
  deepdivesProgression.setWeaponFaction('all');
  const paladinHtml = deepdivesProgression.renderProgressionSubtab('weapons', { id: 'paladin', name: 'Paladin' });

  if (paladinHtml.includes('Paladins are exclusive to the Alliance')) {
    throw new Error('Regression: Paladin weapon progression displays "Paladins are exclusive to the Alliance"');
  }

  if (paladinHtml.includes('disabled style="opacity:0.35') && paladinHtml.includes('data-faction="horde"')) {
    throw new Error('Regression: Paladin weapon progression has grayed-out/disabled Horde faction button');
  }

  // 2. Verify setting Horde faction actively produces valid progression cards for Undead Paladins
  deepdivesProgression.setWeaponFaction('horde');
  const hordeHtml = deepdivesProgression.renderProgressionSubtab('weapons', { id: 'paladin', name: 'Paladin' });
  const cardCount = (hordeHtml.match(/class="weapon-step-card/g) || []).length;
  if (cardCount === 0) {
    throw new Error('Regression: Paladin weapon progression shows 0 cards when filtering by Horde');
  }

  // 3. Verify Paladin Shields/Offhands also do not disable Horde button
  deepdivesProgression.setOffhandFaction('horde');
  const shieldHtml = deepdivesProgression.renderProgressionSubtab('offhands', { id: 'paladin', name: 'Paladin' });
  if (shieldHtml.includes('Paladins are exclusive to the Alliance')) {
    throw new Error('Regression: Paladin shield progression displays "Paladins are exclusive to the Alliance"');
  }
  const shieldCardCount = (shieldHtml.match(/class="weapon-step-card/g) || []).length;
  if (shieldCardCount === 0) {
    throw new Error('Regression: Paladin shield progression shows 0 cards when filtering by Horde');
  }
});

check('Slot filter "main-hand" strictly isolates Main Hand items and excludes One-Hand items', () => {
  const { deepdivesProgression } = getProgressionContext();
  if (!deepdivesProgression || typeof deepdivesProgression.renderProgressionSubtab !== 'function') {
    throw new Error('WOW_DEEPDIVES_PROGRESSION module failed to load in progression context');
  }

  // 1. Logic unit test with explicit tooltip slot lines
  const _flayer = { name: 'OneHand Test Item', lines: ['Binds when picked up', 'One-Hand\t1H Sword', '63 - 118 Damage\tSpeed 2.30'] };
  const _cosh = { name: 'MainHand Test Item', lines: ['Binds when picked up', 'Main Hand\t1H Mace', '8 - 15 Damage\tSpeed 1.90'] };

  deepdivesProgression.setWeaponSource('all');
  deepdivesProgression.setWeaponFaction('all');
  deepdivesProgression.setWeaponSlot('main-hand');

  // Verify Shaman main-hand rendering includes Valley Cosh (Main Hand)
  const shamanHtml = deepdivesProgression.renderProgressionSubtab('weapons', { id: 'shaman', name: 'Shaman' });
  if (!shamanHtml.includes('Valley Cosh')) {
    throw new Error('Valley Cosh (Main Hand) missing from Main Hand filtered weapons');
  }

  // Verify Valley Cosh does NOT appear under one-hand filter
  deepdivesProgression.setWeaponSlot('one-hand');
  const shamanOneHandHtml = deepdivesProgression.renderProgressionSubtab('weapons', { id: 'shaman', name: 'Shaman' });
  if (shamanOneHandHtml.includes('Valley Cosh')) {
    throw new Error('Regression: Valley Cosh (Main Hand) appeared in One-Hand filtered weapons');
  }

  deepdivesProgression.setWeaponSlot('all');
});

check('Guides dataset syntax, category mapping, and sub-tab filtering integrity', () => {
  const { toolsData } = loadAllData(ROOT);
  const guides = toolsData?.guides || [];
  if (guides.length < 60) {
    throw new Error(`Expected at least 60 merged guides in WOW_TOOLS_DATA.guides, found ${guides.length}`);
  }

  const validCategoryBuckets = {
    classes: ['Classes & Pets', 'Classes & Specs'],
    leveling: ['Leveling & Quests'],
    dungeons: ['Dungeons & Raids'],
    professions: ['Economy & Professions'],
    secrets: ['Exploration & Secrets'],
    pvp: ['PvP & Tournaments']
  };
  const allValidCategories = new Set(Object.values(validCategoryBuckets).flat());

  for (const g of guides) {
    if (!g.id || !g.title || !g.category || !g.content) {
      throw new Error(`Guide "${g.id || 'unknown'}" is missing required fields (id, title, category, or content)`);
    }
    if (!allValidCategories.has(g.category)) {
      throw new Error(`Guide "${g.id}" has unmapped category "${g.category}"`);
    }
  }

  for (const [subtab, cats] of Object.entries(validCategoryBuckets)) {
    const matches = guides.filter(g => cats.includes(g.category));
    if (matches.length === 0) {
      throw new Error(`Guide sub-tab "${subtab}" matched 0 guides`);
    }
  }
});

check('New dungeon and topic guides: ids, item links, guide links and secret chains', () => {
  // Load the guide data files in the order index.html does.
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const wanted = /^(tools-data|dungeons-data|dungeon-guides-classic-data|barrow-deeps-guide-data|hyjal-summit-guide-data|endgame-guides-data|endgame-masterclass-guides-data|compendium-guides-data|world-bosses-resistance-data|class-guides-60-data|zone-gold-guides-data|forever-dungeon-guides-data|topic-guides-data|special-quests-data|special-quests-extra-data|guide-dates-data)\.js$/;
  const files = [...html.matchAll(/<script[^>]+src="js\/data\/([^"?]+)/g)].map(m => m[1]).filter(f => wanted.test(f));
  const ctx = { window: {}, console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', f), 'utf8'), ctx);
  const guides = ctx.window.WOW_TOOLS_DATA.guides;

  const dungeons = ['guide-the-drowned-city', 'guide-kroldok-stronghold', 'guide-alcaz-prison', 'guide-blackmaw-hold', 'guide-shapers-terrace'];
  const topics = ['guide-sunken-temple-class-quests', 'guide-dawn-waker-secret', 'guide-secret-toys', 'guide-craftsmans-writs',
    'guide-riding-first-mount', 'guide-weapon-skills-trainers', 'guide-bags-storage', 'guide-shendralar-reputation'];
  const undated = guides.filter(g => !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(g.added || ''));
  if (undated.length) throw new Error(`Add a date in guide-dates-data.js for: ${undated.map(g => g.id).join(', ')}`);
  const ids = new Set(guides.map(g => g.id));
  const itemSrc = fs.readFileSync(path.join(ROOT, 'js', 'data', 'item-database-data.js'), 'utf8');
  const itemCtx = { window: {} };
  vm.createContext(itemCtx);
  vm.runInContext(itemSrc, itemCtx);
  const items = new Set(itemCtx.window.WOW_ITEM_DATABASE.rows.map(r => Number(r[0])));

  for (const id of [...dungeons, ...topics]) {
    const found = guides.filter(g => g.id === id);
    if (found.length !== 1) throw new Error(`Expected exactly one "${id}", found ${found.length}`);
    const { content } = found[0];
    if (dungeons.includes(id) && content.length < 8000) throw new Error(`"${id}" is only ${content.length} characters`);
    if (/undefined|\bNaN\b|\[object/.test(content)) throw new Error(`"${id}" contains an unrendered value`);
    for (const m of content.matchAll(/forever\/item=(\d+)/g)) {
      if (!items.has(Number(m[1]))) throw new Error(`"${id}" links item ${m[1]}, which is not in the item database`);
    }
    for (const m of content.matchAll(/\(#guides\/([^)]+)\)/g)) {
      if (!ids.has(m[1])) throw new Error(`"${id}" links missing guide "${m[1]}"`);
    }
  }
  const chains = ctx.window.WOW_SPECIAL_QUESTS_DATA;
  if (chains.length !== 20) throw new Error(`Expected 20 secret chains after the extra data, found ${chains.length}`);
  if (new Set(chains.map(c => c.key)).size !== chains.length) throw new Error('Duplicate secret chain key');
});

check('ForeverDB Wave 3 datasets, beast radar, and collections integrity', () => {
  const hpCode = fs.readFileSync(path.join(ROOT, 'js/data/hunter-pets-data.js'), 'utf8');
  const hpWin = {};
  eval(hpCode.replace('window.', 'hpWin.'));
  if (!hpWin.WOW_HUNTER_PETS_DATA?.allBeasts || hpWin.WOW_HUNTER_PETS_DATA.allBeasts.length < 620) {
    throw new Error(`Expected >= 620 beasts in WOW_HUNTER_PETS_DATA, found ${hpWin.WOW_HUNTER_PETS_DATA?.allBeasts?.length}`);
  }
  if (!hpWin.WOW_HUNTER_PETS_DATA?.families || hpWin.WOW_HUNTER_PETS_DATA.families.length < 19) {
    throw new Error(`Expected >= 19 pet families in WOW_HUNTER_PETS_DATA, found ${hpWin.WOW_HUNTER_PETS_DATA?.families?.length}`);
  }

  const colCode = fs.readFileSync(path.join(ROOT, 'js/data/collections-data.js'), 'utf8');
  const colWin = {};
  eval(colCode.replace('window.', 'colWin.'));
  if (colWin.WOW_COLLECTIONS_DATA?.mounts?.length !== 141) {
    throw new Error(`Expected 141 mounts in WOW_COLLECTIONS_DATA, found ${colWin.WOW_COLLECTIONS_DATA?.mounts?.length}`);
  }

  // Canonical Paladin Horde invariant
  const forsakenCharger = colWin.WOW_COLLECTIONS_DATA.mounts.find(m => m.name === 'Forsaken Charger');
  if (!forsakenCharger || forsakenCharger.faction !== 'Horde') {
    throw new Error('Paladin Canonical Invariant Violation: Forsaken Charger must be assigned to Horde');
  }

  // Vanity Companion Pets integrity & local images
  if (!colWin.WOW_COLLECTIONS_DATA?.vanityPets || colWin.WOW_COLLECTIONS_DATA.vanityPets.length !== 73) {
    throw new Error(`Expected 73 vanityPets in WOW_COLLECTIONS_DATA, found ${colWin.WOW_COLLECTIONS_DATA?.vanityPets?.length}`);
  }
  for (const p of colWin.WOW_COLLECTIONS_DATA.vanityPets) {
    if (!p.image || !fs.existsSync(path.join(ROOT, p.image))) {
      throw new Error(`Missing local image on disk for vanity pet "${p.name}": ${p.image}`);
    }
  }

  // Mount Image Integrity: Every mount must have a valid local image file on disk
  const missingImgs = colWin.WOW_COLLECTIONS_DATA.mounts.filter(m => !m.image || !fs.existsSync(path.join(ROOT, m.image)));
  if (missingImgs.length > 0) {
    throw new Error(`Mount Image Integrity Violation: ${missingImgs.length} mounts missing valid local image on disk (${missingImgs[0].name})`);
  }

  const sqCode = fs.readFileSync(path.join(ROOT, 'js/data/special-quests-data.js'), 'utf8');
  const sqWin = {};
  eval(sqCode.replace('window.', 'sqWin.'));
  if (!Array.isArray(sqWin.WOW_SPECIAL_QUESTS_DATA) || sqWin.WOW_SPECIAL_QUESTS_DATA.length !== 15) {
    throw new Error(`Expected 15 secret chains in WOW_SPECIAL_QUESTS_DATA, found ${sqWin.WOW_SPECIAL_QUESTS_DATA?.length}`);
  }

  const fqCode = fs.readFileSync(path.join(ROOT, 'js/data/forever-quests-data.js'), 'utf8');
  const fqWin = {};
  eval(fqCode.replace('window.', 'fqWin.'));
  if (!Array.isArray(fqWin.WOW_FOREVER_NEW_QUESTS_DATA) || fqWin.WOW_FOREVER_NEW_QUESTS_DATA.length < 722) {
    throw new Error(`Expected >= 722 quests in WOW_FOREVER_NEW_QUESTS_DATA, found ${fqWin.WOW_FOREVER_NEW_QUESTS_DATA?.length}`);
  }
  if (fqWin.WOW_FOREVER_NEW_QUESTS_DATA.some(q => q.giver === 'Unknown NPC')) {
    throw new Error('Found placeholder "Unknown NPC" giver in WOW_FOREVER_NEW_QUESTS_DATA');
  }

  const bgCode = fs.readFileSync(path.join(ROOT, 'js/data/battlegrounds-data.js'), 'utf8');
  const bgWin = {};
  eval(bgCode.replace('window.', 'bgWin.'));
  if (!Array.isArray(bgWin.WOW_BATTLEGROUNDS_DATA) || bgWin.WOW_BATTLEGROUNDS_DATA.length !== 5) {
    throw new Error(`Expected 5 battlegrounds in WOW_BATTLEGROUNDS_DATA, found ${bgWin.WOW_BATTLEGROUNDS_DATA?.length}`);
  }
});

console.log('\n--- Market tools (AH data, craft yields, disenchant yields, helpers) ---');

function loadMarketContext() {
  const store = {};
  const ctx = {
    window: { dispatchEvent() {} },
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    Date, Math, JSON, Object, Array, Number, String, Map, Set
  };
  vm.createContext(ctx);
  for (const rel of ['js/data/market-data.js', 'js/data/disenchant-yields-data.js', 'js/modules/codex/codex-market-tools.js', 'js/modules/codex/codex-market-charts.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window;
}

check('Market data prices are well-formed (minBuyout, med14, lastSeen, h history)', () => {
  const w = loadMarketContext();
  const M = w.WOW_MARKET_SCAN_DATA;
  if (!M || !M.prices || !(M.totalItems > 0)) throw new Error('market-data.js has no prices');
  if (!(M.lastScanTime > 0)) throw new Error('market-data.js has no lastScanTime');
  for (const [id, p] of Object.entries(M.prices)) {
    if (!(p.minBuyout > 0) || !(p.med14 > 0) || !(p.lastSeen > 0)) throw new Error(`Item ${id} is missing minBuyout/med14/lastSeen`);
    if (p.h !== undefined) {
      if (!Array.isArray(p.h) || p.h.length === 0 || p.h.length > 14) throw new Error(`Item ${id} h must be 1-14 days, got ${p.h?.length}`);
      if (!p.h.every((v) => Number.isInteger(v) && v >= 0)) throw new Error(`Item ${id} h must be non-negative integers (percent of med14, 0 = no data)`);
    }
  }
});

check('Vendor flips meet the minimum profit (50c each or 1g total)', () => {
  const M = loadMarketContext().WOW_MARKET_SCAN_DATA;
  for (const f of M.vendorFlips || []) {
    if (!(f.profit > 0) || !(f.profit >= 50 || f.profit * f.qty >= 10000)) throw new Error(`Flip ${f.name} (${f.id}) is below the threshold: ${f.profit}c x ${f.qty}`);
  }
});

check('Recipe createCount is a positive integer and matches JSON and JS bundle', () => {
  const profJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'forever_professions.json'), 'utf8'));
  const profJs = JSON.parse(fs.readFileSync(path.join(ROOT, 'js', 'data', 'professions-data.js'), 'utf8').match(/window\.WOW_PROFESSIONS_DATA\s*=\s*(\{[\s\S]*\});\s*$/)[1]);
  let multi = 0;
  for (const [slug, prof] of Object.entries(profJson)) {
    (prof.recipes || []).forEach((r, i) => {
      const other = profJs[slug]?.recipes?.[i];
      if (r.createCount !== undefined) {
        multi++;
        if (!Number.isInteger(r.createCount) || r.createCount < 2) throw new Error(`${r.name}: createCount must be an integer >= 2 (omit it for 1)`);
      }
      if ((other?.createCount) !== r.createCount) throw new Error(`${r.name}: createCount differs between JSON and JS bundle`);
    });
  }
  if (multi < 50) throw new Error(`Only ${multi} recipes have createCount; run scripts/add-craft-yields.mjs`);
});

check('Disenchant yield brackets are complete (chances sum to 100%, known materials)', () => {
  const w = loadMarketContext();
  const Y = w.WOW_DISENCHANT_YIELDS;
  if (!Y || !Array.isArray(Y.brackets) || Y.brackets.length < 20) throw new Error('WOW_DISENCHANT_YIELDS is missing or incomplete');
  for (const b of Y.brackets) {
    for (const kind of ['armor', 'weapon']) {
      const sum = b[kind].reduce((s, [, chance]) => s + chance, 0);
      if (Math.abs(sum - 1) > 0.001) throw new Error(`q${b.q} iLvl ${b.min}-${b.max} ${kind} chances sum to ${sum}, not 1`);
      for (const [id, , min, max] of b[kind]) {
        if (!Y.materials[id]) throw new Error(`Unknown material ${id} in q${b.q} iLvl ${b.min}-${b.max}`);
        if (!(min >= 1 && max >= min)) throw new Error(`Bad count ${min}-${max} for ${id}`);
      }
    }
  }
  for (const q of [2, 3, 4]) {
    for (const ilvl of [20, 30, 40, 50, 60, 70]) {
      if ((q === 2 || ilvl >= 40) && !w.WOW_MARKET_TOOLS.disenchantBracket(q, ilvl)) throw new Error(`No disenchant bracket for q${q} iLvl ${ilvl}`);
    }
  }
});

check('Market helpers: deals, sell hints and shopping-list export behave', () => {
  const w = loadMarketContext();
  const t = w.WOW_MARKET_TOOLS;
  const now = w.WOW_MARKET_SCAN_DATA.lastScanTime;
  // Usual low 10g over 6 prior days; listed at 5g now -> a deal, and "hold" for sellers.
  const cheap = { minBuyout: 50000, qty: 3, med14: 100000, lastSeen: now, h: [100, 100, 100, 100, 100, 100, 50] };
  if (!t.isDeal(cheap)) throw new Error('A 50% discount vs the usual low should be a deal');
  if (t.sellHint(cheap).key !== 'hold') throw new Error('An item 50% under its usual price should say Hold');
  // One overpriced unsold auction must not create a fake deal (needs 5+ days of history).
  const thin = { minBuyout: 100, qty: 1, med14: 5000, lastSeen: now, h: [5000, 5000, 2] };
  if (t.isDeal(thin)) throw new Error('Items with under 5 days of history must never be deals');
  if (t.isDeal({ ...cheap, lastSeen: now - 3 * 86400 })) throw new Error('Items not in the latest scan must not be deals');
  t.shopping.clear();
  t.shopping.add(10940, 20, 99);
  t.shopping.add(10940, 5, 0);
  t.shopping.add(14047, 40, 691);
  const dust = w.WOW_MARKET_SCAN_DATA.prices[10940];
  const dustMax = Math.max(99, dust ? Math.round(Math.max(dust.minBuyout, dust.med14 || 0)) : 0);
  const s = t.shopping.exportString();
  if (s !== `FMSL1:10940,25,${dustMax};14047,40,691`) throw new Error(`Unexpected shopping export: ${s}`);
});

check('Market 2.0 analytics & SVG charts: snipes, ladder bulkCost, weekday timing, charts', () => {
  const w = loadMarketContext();
  const t = w.WOW_MARKET_TOOLS;
  const ch = w.WOW_MARKET_CHARTS;
  const M = w.WOW_MARKET_SCAN_DATA;
  const now = M.lastScanTime;
  if (!Array.isArray(M.historyDays) || M.historyDays.length < 10) {
    throw new Error(`Expected >= 10 scan days in historyDays, got ${M.historyDays?.length}`);
  }
  const snipeItem = { minBuyout: 10000, s: 20000, mq: 3, qty: 10, med14: 20000, lastSeen: now, h: [100, 100, 50] };
  const sn = t.snipeInfo(snipeItem);
  if (!sn || sn.unitProfit !== 9000 || sn.qty !== 3) throw new Error(`Unexpected snipeInfo: ${JSON.stringify(sn)}`);
  if (t.isSnipe({ ...snipeItem, v: 1 })) throw new Error('Random-suffix variant items must never trigger snipes');

  const bl = M.prices[13468];
  if (!bl) throw new Error('Black Lotus (13468) is missing from market-data.js');
  // Test bulkCost ladder walking deterministically on an item with a multi-tier ladder
  const ladPair = Object.entries(M.prices).find(([, p]) => Array.isArray(p.ld) && p.ld.length >= 4 && p.ld[0] >= p.minBuyout && p.ld[2] > p.ld[0]);
  if (!ladPair) throw new Error('No live item with a valid multi-tier order-book ladder found');
  const [ladId, ladItem] = ladPair;
  const bc = t.bulkCost(Number(ladId), (ladItem.ld[1] || 1) + 5, null);
  if (!(bc.total > ladItem.minBuyout * ((ladItem.ld[1] || 1) + 5))) throw new Error(`bulkCost did not walk past Tier 1 on item ${ladId}`);
  const vendOverride = t.bulkCost(13468, 5, 100);
  if (vendOverride.source !== 'Vendor' || vendOverride.total !== 500) throw new Error(`Vendor override failed: ${JSON.stringify(vendOverride)}`);

  const histSvg = ch.priceHistoryChartSvg(bl, { id: 13468 });
  const hist14Svg = ch.priceHistoryChartSvg(bl, { id: 13468, days: 14 });
  const obHtml = ch.orderBookChartSvg(ladItem);
  const miniSvg = ch.miniSparklineSvg(bl);
  if (!histSvg.includes('<svg') || !hist14Svg.includes('14d Med') || !obHtml.includes('mkt-ob-row') || !miniSvg.includes('<svg')) {
    throw new Error('SVG market chart renderers returned empty or malformed output');
  }
  // Exact copper disambiguation when close gold-tier prices collide at silver rounding
  if (t.formatCopper(78975, { exact: true }) !== '7g 89s 75c') {
    throw new Error(`Expected exact copper formatting '7g 89s 75c', got '${t.formatCopper(78975, { exact: true })}'`);
  }
  const tightLadderOb = ch.orderBookChartSvg({ minBuyout: 78971, qty: 100, lastSeen: now, ld: [78975, 22, 78998, 39] });
  if (!tightLadderOb.includes('7g 89s 75c') || !tightLadderOb.includes('7g 89s 98c')) {
    throw new Error('Order-book chart failed to preserve copper when gold+silver tiers collide');
  }
  // Days-of-supply metric on items with TSM velocity
  const sup = t.daysOfSupply({ minBuyout: 78971, qty: 500, spd: 250, lastSeen: now });
  if (!sup || Math.abs(sup.days - 2) > 0.01 || !sup.label.includes('2.0d')) {
    throw new Error(`Unexpected daysOfSupply result: ${JSON.stringify(sup)}`);
  }
  const dow = t.dayOfWeekProfile(bl);
  if (!dow || !ch.dayOfWeekChartSvg(dow).includes('<svg')) {
    throw new Error('Weekday buy/sell profile or chart failed on Black Lotus');
  }
  // Median weekday aggregation must resist a single extreme outlier spike
  const outlierEntry = {
    minBuyout: 80000,
    med14: 80000,
    ma: 80000,
    lastSeen: now,
    ht: Array.from({ length: 28 }, (_, i) => (i === 0 ? 1000 : 100))
  };
  const outDow = t.dayOfWeekProfile(outlierEntry);
  if (!outDow || outDow.bestSellAvg > 120000) {
    throw new Error(`Weekday median failed to resist single-day 10x outlier: ${JSON.stringify(outDow)}`);
  }
  // Canonical AH resolution & beta-clone deduplication (Superior Mana Potion #13443 vs #288897, Swiftness Potion #2459 vs #288898)
  const altMana = t.findAlternateMarketItem(288897, 'Superior Mana Potion');
  if (!altMana || altMana.id !== 13443) {
    throw new Error(`Expected Superior Mana Potion #288897 to resolve to #13443, got ${JSON.stringify(altMana)}`);
  }
  const cloneRow = [288897, 'Superior Mana Potion', 1, 10, 1, 6, 0, 0, 0, 0, 1, -1, -1, []];
  const realRow = [13443, 'Superior Mana Potion', 1, 51, 41, 6, 0, 0, 0, 0, 4, -1, -1, []];
  if (!t.isUnpricedClone(cloneRow) || t.isUnpricedClone(realRow)) {
    throw new Error('isUnpricedClone failed to distinguish beta clone #288897 from real AH item #13443');
  }
  if (!(t.itemSortScore(realRow, 'superior mana potion') > t.itemSortScore(cloneRow, 'superior mana potion'))) {
    throw new Error('itemSortScore failed to rank live AH Superior Mana Potion #13443 above unpriced clone #288897');
  }
  // Verify unobtainable QA/beta/placeholder IDs remain purged from item-database-data.js while legitimate pairs stay intact
  const dbCtx = loadDataFiles(['data/item-database-data.js']);
  const itemDb = dbCtx.WOW_ITEM_DATABASE;
  if (!itemDb || itemDb.totalItems !== itemDb.rows.length) {
    throw new Error(`item-database-data.js totalItems (${itemDb?.totalItems}) does not match rows.length (${itemDb?.rows?.length})`);
  }
  const dbIds = new Set(itemDb.rows.map((r) => Number(r[0])));
  const bannedSample = [287966, 287975, 288896, 288897, 288898, 289081, 289334, 274712, 278069, 273458];
  const leaked = bannedSample.filter((id) => dbIds.has(id));
  if (leaked.length > 0) throw new Error(`Purged QA/beta/placeholder item IDs leaked back into item-database-data.js: ${leaked.join(', ')}`);
  const keptRequired = [6563, 277238, 23199, 272432, 13443, 2459];
  const missingKept = keptRequired.filter((id) => !dbIds.has(id));
  if (missingKept.length > 0) throw new Error(`Legitimate item IDs missing from item-database-data.js: ${missingKept.join(', ')}`);
  // Unlimited vendor pricing must exclude limited-stock (s.lim) vendors like Darkmoon Faire's Lhara (4s Dreamfoil)
  const vendCtx = loadDataFiles(['data/vendors-data.js', 'modules/codex/codex-market-tools.js']);
  const uvp = vendCtx.WOW_MARKET_TOOLS.unlimitedVendorPrices();
  if (uvp['13463'] != null || uvp['14256'] != null) {
    throw new Error(`Limited-stock reagents leaked into unlimitedVendorPrices: Dreamfoil=${uvp['13463']}, Felcloth=${uvp['14256']}`);
  }
  if (!(uvp['8925'] > 0)) {
    throw new Error('Unlimited vendor reagent Crystal Vial (8925) missing from unlimitedVendorPrices');
  }
});

// check() is synchronous, so load the parser first (top-level await) and keep the check sync.
const { parseSavedVariables } = await import('./sync-market-scan.mjs');
check('Market sync parser reads SavedVariables and ignores suffix variants', () => {
  const lua = 'ForeverMarketDB = {\n["realms"] = {\n["PvE_Horde"] = {\n["lastScanTime"] = 1795399533,\n["items"] = {\n'
    + '[2589] = {\n["variants"] = {\n["1033"] = {\n["minBuyout"] = 1,\n["history"] = {\n["20780"] = 1,\n},\n},\n},\n'
    + '["name"] = "Linen \\"Cloth\\"",\n["minBuyout"] = 250,\n["qty"] = 40,\n["history"] = {\n["20779"] = 240,\n["20780"] = 250,\n},\n},\n'
    + '},\n},\n},\n}\nForeverMarketSnapshotDB = nil\n';
  const db = parseSavedVariables(lua).ForeverMarketDB;
  const item = db.realms.PvE_Horde.items[2589];
  if (item.minBuyout !== 250 || item.qty !== 40) throw new Error(`Parser read the variant instead of the item: ${JSON.stringify(item)}`);
  if (item.name !== 'Linen "Cloth"') throw new Error(`String escapes not handled: ${item.name}`);
  if (item.history[20780] !== 250) throw new Error('History day keys not read');
});

const scribe = await import('./sync-scribe.mjs');
check('ForeverScribe sync merges group loot once and reads reputation requirements', () => {
  const kill = (items) => `["kills"] = {\n["Creature-0-1-249-1-10184-0000AAAA"] = {\n["e"] = "Onyxia",\n["src"] = "npc10184",\n["i"] = {\n${items}},\n},\n},\n`;
  const file = (items, vendor) => `ForeverScribeDB = {\n["vendors"] = {\n${vendor}},\n["loot"] = {\n[249] = {\n["n"] = "Onyxia's Lair",\n${kill(items)}},\n},\n}\n`;
  const lokhtos = '[12944] = {\n["n"] = "Lokhtos Darkbargainer",\n["t"] = 5,\n["sells"] = {\n[17051] = {\n["p"] = 50000,\n["r"] = {\n"Requires Thorium Brotherhood - Friendly", -- [1]\n"Requires Blacksmithing (295)", -- [2]\n},\n},\n},\n},\n';
  const me = scribe.normalize(parseSavedVariables(file('[18705] = 1,\n', lokhtos)).ForeverScribeDB);
  const friend = scribe.normalize(parseSavedVariables(file('[18705] = 1,\n[18423] = 1,\n', '')).ForeverScribeDB);
  const store = scribe.merge(scribe.merge(scribe.emptyStore(), me), friend);
  const enc = scribe.lootSummary(store)[0].encounters.Onyxia;
  if (enc.kills !== 1) throw new Error(`Shared kill counted ${enc.kills} times`);
  if (!enc.items[18423]) throw new Error('Item seen only by the second player was lost');
  const req = store.vendors[12944].sells[17051].requires;
  if (req.length !== 2) throw new Error(`Requires lines not read as a list: ${JSON.stringify(req)}`);
  const rep = scribe.parseReputation(req[0]);
  if (!rep || rep.faction !== 'Thorium Brotherhood' || rep.standing !== 'Friendly') throw new Error(`Bad reputation parse: ${JSON.stringify(rep)}`);
  if (scribe.parseReputation(req[1])) throw new Error('A skill requirement was read as a reputation');
});

check('User submitted talent builds data integrity and talent legality', () => {
  const userBuildsPath = path.join(ROOT, 'js', 'data', 'talent-user-builds-data.js');
  if (!fs.existsSync(userBuildsPath)) {
    throw new Error('Missing js/data/talent-user-builds-data.js');
  }
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(userBuildsPath, 'utf8'), ctx, { filename: 'talent-user-builds-data.js' });
  const registry = ctx.window.WOW_USER_SUBMITTED_BUILDS;
  if (!registry || typeof registry !== 'object') {
    throw new Error('window.WOW_USER_SUBMITTED_BUILDS not exported');
  }

  const data = loadAllData(ROOT);
  const talentsData = data.talentsData;
  const capLimits = { lvl60: 51, lvl30_perk: 26, lvl30_base: 21 };
  let totalChecked = 0;

  for (const [cls, list] of Object.entries(registry)) {
    if (!Array.isArray(list)) {
      throw new Error(`Expected array for class "${cls}" in WOW_USER_SUBMITTED_BUILDS`);
    }
    const classTalents = talentsData[cls]?.talents || [];
    if (!classTalents.length) {
      throw new Error(`Unknown class "${cls}" in WOW_USER_SUBMITTED_BUILDS`);
    }
    for (const b of list) {
      if (!b.id || !b.name || !b.author || !b.buildUrl) {
        throw new Error(`User build in "${cls}" missing required fields (id, name, author, buildUrl)`);
      }
      const match = b.buildUrl.match(/[?&]b=([^&#]+)/);
      const buildStr = match ? decodeURIComponent(match[1]) : b.buildUrl;
      const points = parseBuildUrl(classTalents, buildStr);
      const maxPts = capLimits[b.capMode] || 51;
      const total = getTotalPoints(points);
      const audit = validateBuildLegality(classTalents, points, maxPts);
      if (total <= 0 || total > maxPts || !audit.valid) {
        throw new Error(`User build "${b.name}" (${cls}) failed legality check (${total}/${maxPts} pts): ${audit.errors.join('; ')}`);
      }
      totalChecked++;
    }
  }

  const marcus = (registry.mage || []).find(b => b.name === 'Marcus 60 frost mage build');
  if (!marcus) {
    throw new Error('Missing published "Marcus 60 frost mage build" under mage');
  }
  if (totalChecked < 1) {
    throw new Error('Expected at least 1 published user-submitted talent build');
  }
});

function loadDataFiles(files) {
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), ctx);
  return ctx.window;
}

check('Codex dungeons: bosses match the generated data and every drop is a real item', () => {
  const w = loadDataFiles(['data/core-data.js', 'data/codex-dungeons-data.js', 'data/item-database-data.js', 'data/forever-dungeon-guides-data.js']);
  const names = new Map(w.WOW_ITEM_DATABASE.rows.map(r => [Number(r[0]), r[1]]));
  const core = w.WOW_FOREVER_DATA;
  for (const d of core.dungeonsAndRaids) {
    const g = w.WOW_CODEX_DUNGEONS[d.id];
    if (!g) {
      if (!d.type.includes('Raid')) throw new Error(`${d.name} has no codex-dungeons-data entry`);
      continue;
    }
    const want = g.bosses.filter(b => !b.rare).map(b => b.name).join('|');
    if (d.bosses.join('|') !== want) throw new Error(`${d.name}: card bosses differ from codex-dungeons-data`);
    if (d.levelRange !== g.levels.join(' – ')) throw new Error(`${d.name}: card level range differs`);
    const drops = g.bosses.flatMap(b => b.drops).concat(g.trash);
    for (const i of drops) if (names.get(i.id) !== i.name) throw new Error(`${d.name}: drop ${i.id} "${i.name}" is not that item in the database`);
    for (const n of d.lootHighlights) if (!drops.some(i => i.name === n)) throw new Error(`${d.name}: highlight "${n}" does not drop there`);
    const row = core.fullDungeonProgressionCurve.find(c => c.id === d.id);
    if (!row || row.level !== d.levelRange) throw new Error(`${d.name}: dungeon route level range differs`);
    const guide = w.WOW_FOREVER_DUNGEON_GUIDES.find(x => x.id === g.guideId);
    if (guide) for (const b of g.bosses.filter(x => !x.rare)) if (!guide.content.includes(b.name.replace(/ \(.*/, ''))) throw new Error(`${d.name}: boss "${b.name}" is not in ${guide.id}`);
  }
});

check('Library books: 40 real items, matching Atlas copy and real tier rewards', () => {
  const w = loadDataFiles(['data/library-books-data.js', 'data/atlas-data.js', 'data/item-database-data.js']);
  const names = new Map(w.WOW_ITEM_DATABASE.rows.map(r => [Number(r[0]), r[1]]));
  const { books, rewards } = w.WOW_LIBRARY_BOOKS_DATA;
  if (books.length !== 40) throw new Error(`Expected 40 books, found ${books.length}`);
  for (const b of [...books.map(x => [x.itemId, x.name]), ...rewards.flatMap(r => r.items.map(i => [i.id, i.name]))]) {
    if (names.get(b[0]) !== b[1]) throw new Error(`"${b[1]}" does not match item ${b[0]}`);
  }
  const key = (b) => [b.name, b.zone, b.coords].join('|');
  if (books.map(key).join() !== w.WOW_ATLAS_DATA.libraryBooks.books.map(key).join()) throw new Error('Atlas library books differ from library-books-data.js');
});

check('Event schedules resolve to a status on every day of the year', () => {
  const w = loadDataFiles(['data/events-data.js', 'modules/codex/codex-event-schedule.js']);
  const { eventStatus } = w.WOW_EVENT_SCHEDULE;
  const get = (name, iso) => eventStatus(w.WOW_EVENTS_DATA.events.find(e => e.name === name), new Date(iso));
  for (let d = 0; d < 366; d++) {
    for (const e of w.WOW_EVENTS_DATA.events) {
      const s = eventStatus(e, new Date(Date.UTC(2026, 10, 24 + d, 12)));
      if (/NaN|undefined|Invalid/.test(s.statusText + s.dateText)) throw new Error(`${e.name}: "${s.statusText}"`);
    }
  }
  const expect = (label, ok) => { if (!ok) throw new Error(label); };
  expect('Arathi Basin should be active Nov 25', get('Call to Arms: Arathi Basin', '2026-11-25T20:00:00Z').state === 'active');
  expect('Darkspear Islands should be upcoming Nov 25', get('Call to Arms: Darkspear Islands', '2026-11-25T20:00:00Z').state === 'upcoming');
  expect('Winter Veil should be active Dec 20', get('Feast of Winter Veil', '2026-12-20T20:00:00Z').state === 'active');
  expect('Winter Veil should still be active Jan 1', get('Feast of Winter Veil', '2027-01-01T20:00:00Z').state === 'active');
  expect('Darkmoon Faire should be in Thunder Bluff Dec 8', /Thunder Bluff/.test(get('Darkmoon Faire', '2026-12-08T20:00:00Z').sched.d));
  expect('Fishing should be active Sunday 15:00 Pacific', get('Stranglethorn Fishing Extravaganza', '2026-11-29T23:00:00Z').state === 'active');
  expect('Alterac Valley has no future date', get('Call to Arms: Alterac Valley', '2026-11-25T20:00:00Z').state === 'none');
});

check('Module architecture file size cap (<= 1,500 lines)', () => {
  function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        scanDir(full);
      } else if (ent.isFile() && ent.name.endsWith('.js')) {
        const text = fs.readFileSync(full, 'utf8');
        const lines = text.split('\n').length;
        if (lines > 1500) {
          throw new Error(`Module ${path.relative(ROOT, full)} exceeds 1,500 lines (${lines} lines)`);
        }
      }
    }
  }
  scanDir(path.join(ROOT, 'js/modules'));
});

check('Level 60 BiS data hygiene (zero Unkown sources, zero negative Expertise)', () => {
  const bis60 = fs.readFileSync(path.join(ROOT, 'js', 'data', 'bis-60-data.js'), 'utf8');
  if (/"source":\s*"Unkown"/i.test(bis60)) {
    throw new Error('bis-60-data.js contains misspelled "source": "Unkown"');
  }
  if (/-[\d.]+%\s*Exp/i.test(bis60)) {
    throw new Error('bis-60-data.js contains negative Expertise stat string');
  }
});

check('Class guides 60 have zero broken item=0 links and atlas.js has no dropRate regression', () => {
  const cg60 = fs.readFileSync(path.join(ROOT, 'js', 'data', 'class-guides-60-data.js'), 'utf8');
  if (/wowhead\.com\/forever\/item=0\b/.test(cg60)) {
    throw new Error('class-guides-60-data.js contains broken item=0 link');
  }
  const atlasJs = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'atlas.js'), 'utf8');
  if (/\bl\.dropRate\b/.test(atlasJs)) {
    throw new Error('atlas.js references l.dropRate instead of l.pct (causes undefined% Drop)');
  }
});


console.log('\n=======================================');
console.log(`Ran ${totalChecks} checks. Failures: ${errors.length}`);
console.log('=======================================\n');

if (errors.length > 0) {
  process.exit(1);
} else {
  console.log('✓ All integrity and build checks passed!\n');
}
