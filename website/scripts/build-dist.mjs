#!/usr/bin/env node
/**
 * Builds the production public static deploy bundle in `website/dist/`:
 * 1. Copies ONLY public runtime assets (no scripts/, tests/, scratch/, data/, AGENTS.md, etc.).
 * 2. Stamps per-file SHA-1 content hashes (?v=<hash10>) onto every local JS/CSS tag in dist/index.html
 *    so Render's 1-year `immutable` cache headers never serve stale files.
 * 3. Generates 9 deduplicated per-class BiS JSON shards (`dist/js/data/bis-shards/*.json`).
 * 4. Prerenders static crawlable SEO routes (hubs, 28 BiS specs, 100+ guides) and multi-URL sitemap.xml.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { shardBis60 } from './shard-bis-60.mjs';
import { prerenderSeo } from './prerender-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const ROOT_FILES = [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'NOTICE.txt'
];

const PUBLIC_DIRS = [
  'css',
  'js',
  'images',
  'downloads'
];

const EXCLUDED_REL_PATHS = new Set([
  'js/data/bis-t1-data.js',
  'js/data/deepdives/pending.js'
]);

function copyFiltered(srcDir, destDir, relPrefix) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const rel = `${relPrefix}/${entry.name}`;
    if (EXCLUDED_REL_PATHS.has(rel)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyFiltered(srcPath, destPath, rel);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function hashFile10(filePath) {
  const bytes = fs.readFileSync(filePath).toString('latin1').replace(/\r\n/g, '\n');
  return crypto.createHash('sha1').update(bytes, 'latin1').digest('hex').slice(0, 10);
}

fs.mkdirSync(DIST, { recursive: true });
const ALLOWED_TOP = new Set([...ROOT_FILES, ...PUBLIC_DIRS, 'guides', 'bis', 'talents', 'atlas', 'pvp', 'professions', 'database', 'codex', 'addons']);
for (const entry of fs.readdirSync(DIST)) {
  if (!ALLOWED_TOP.has(entry)) {
    fs.rmSync(path.join(DIST, entry), { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
  }
}

for (const file of ROOT_FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, file));
}

for (const dir of PUBLIC_DIRS) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) copyFiltered(src, path.join(DIST, dir), dir);
}

// Content-hash every local js/*.js and css/*.css reference in dist/index.html
const distIndex = path.join(DIST, 'index.html');
let html = fs.readFileSync(distIndex, 'utf8');
let stampedAssets = 0;
html = html.replace(/(href|src)="((?:js|css)\/[^"?#]+)(?:\?[^"]*)?"/g, (full, attr, rel) => {
  const disk = path.join(DIST, rel);
  if (!fs.existsSync(disk)) return full;
  stampedAssets++;
  return `${attr}="${rel}?v=${hashFile10(disk)}"`;
});
fs.writeFileSync(distIndex, html, 'utf8');
console.log(`✓ Stamped ${stampedAssets} content-hashed JS/CSS asset references in dist/index.html`);

// Generate per-class BiS shards + prerender SEO landing pages & multi-URL sitemap
shardBis60(path.join(DIST, 'js', 'data', 'bis-shards'));
prerenderSeo(DIST);

console.log(`✓ Built production static site into ${DIST}`);
