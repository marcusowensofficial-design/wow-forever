#!/usr/bin/env node

/**
 * sync-market-scan.mjs
 * Bridges in-game WoW Forever Auction House scans (ForeverMarket SavedVariables from
 * `WTF/Account/<Account>/SavedVariables/ForeverMarket.lua`) into `website/js/data/market-data.js`
 * (`window.WOW_MARKET_SCAN_DATA`): lowest buyouts, 14-day medians, a compact daily price
 * history for sparklines, and vendor arbitrage flips against `window.WOW_ITEM_DATABASE`.
 *
 * Several scans (yours plus friends') can be merged in one run: for each item the newest
 * sighting wins the current price, and daily histories are combined (lowest price per day).
 *
 * Usage:
 *   node scripts/sync-market-scan.mjs <ForeverMarket.lua> [more.lua ...]
 *   node scripts/sync-market-scan.mjs --dir market-scans        # every *.lua in that folder
 *   node scripts/sync-market-scan.mjs --wtf                     # your own WTF SavedVariables
 *   (options combine, e.g. --wtf --dir market-scans)
 *
 * With no usable input it exits with an error and leaves market-data.js untouched.
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEBSITE_ROOT = path.resolve(__dirname, '..');
const ITEM_DB_PATH = path.join(WEBSITE_ROOT, 'js', 'data', 'item-database-data.js');
const OUT_MARKET_PATH = path.join(WEBSITE_ROOT, 'js', 'data', 'market-data.js');
const ARCHIVE_PATH = path.join(WEBSITE_ROOT, 'data', 'market-history-archive.json');
const DEFAULT_WTF_PATH = 'C:/Program Files (x86)/World of Warcraft/_forever_/WTF/Account/54273602#2/SavedVariables/ForeverMarket.lua';

const HISTORY_DAYS = 14;
const ARCHIVE_MAX_DAYS = 120;
const MAX_SERIES_DAYS = 60;
const MAX_LADDER_TIERS = 6;       // top 6 [price, qty] tiers (12 ints max)
const MIN_HISTORY_POINTS = 3;     // fewer than this and a sparkline says nothing
const FLIP_MIN_PROFIT = 50;       // copper per item...
const FLIP_MIN_TOTAL = 10000;     // ...or 1g across every listed unit
const MAX_FLIPS = 100;
const UMBRAL_BASE = 'https://umbralmarket.com/api/forever/v1';
const UMBRAL_UA = 'WoWForeverPortal/1.60.1 (+https://wow-forever.onrender.com)';

function loadItemDatabaseMap() {
  if (!fs.existsSync(ITEM_DB_PATH)) return new Map();
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(ITEM_DB_PATH, 'utf8'), sandbox);
  const db = sandbox.window.WOW_ITEM_DATABASE;
  const map = new Map();
  if (db && Array.isArray(db.rows)) {
    for (const r of db.rows) {
      // [id, name, quality, ilvl, reqLvl, catIdx, kindIdx, iconIdx, bindCode, vendorSellCopper]
      map.set(Number(r[0]), { name: r[1], vendorCopper: Number(r[9]) || 0 });
    }
  }
  return map;
}

/**
 * Minimal parser for the Lua subset WoW writes to SavedVariables: `Name = value` assignments
 * whose values are tables, strings, numbers, booleans or nil. Tables become plain objects
 * (array-style entries get keys 1, 2, 3...). Comments (`-- [1]`) are skipped.
 */
export function parseSavedVariables(text) {
  let i = 0;
  const n = text.length;

  function skip() {
    while (i < n) {
      const c = text[i];
      if (c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === ',' || c === ';') { i++; continue; }
      if (c === '-' && text[i + 1] === '-') {
        while (i < n && text[i] !== '\n') i++;
        continue;
      }
      break;
    }
  }

  function parseString() {
    const quote = text[i++];
    let out = '';
    while (i < n && text[i] !== quote) {
      if (text[i] === '\\') {
        const e = text[i + 1];
        if (/\d/.test(e)) {
          const m = /^\d{1,3}/.exec(text.slice(i + 1, i + 4))[0];
          out += String.fromCharCode(Number(m));
          i += 1 + m.length;
          continue;
        }
        out += e === 'n' ? '\n' : e === 't' ? '\t' : e;
        i += 2;
        continue;
      }
      out += text[i++];
    }
    i++; // closing quote
    return out;
  }

  function parseValue() {
    skip();
    const c = text[i];
    if (c === '{') return parseTable();
    if (c === '"' || c === "'") return parseString();
    const m = /^(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|true|false|nil)/i.exec(text.slice(i, i + 40));
    if (!m) throw new Error(`Unexpected token at ${i}: ${text.slice(i, i + 30)}`);
    i += m[0].length;
    if (m[0] === 'true') return true;
    if (m[0] === 'false') return false;
    if (m[0] === 'nil') return null;
    return Number(m[0]);
  }

  function parseTable() {
    i++; // {
    const obj = {};
    let arrayIdx = 1;
    for (;;) {
      skip();
      if (text[i] === '}') { i++; return obj; }
      if (text[i] === '[') {
        i++;
        const key = parseValue();
        skip();
        i++; // ]
        skip();
        i++; // =
        obj[key] = parseValue();
      } else {
        obj[arrayIdx++] = parseValue();
      }
    }
  }

  const globals = {};
  while (i < n) {
    skip();
    if (i >= n) break;
    const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(text.slice(i, i + 200));
    if (!m) throw new Error(`Expected a global name at ${i}`);
    i += m[0].length;
    skip();
    i++; // =
    globals[m[0]] = parseValue();
  }
  return globals;
}

/** Extracts a clean flat [price, qty, ...] array (up to MAX_LADDER_TIERS tiers) from Lua table. */
function normalizeLadder(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const arr = [];
  for (let idx = 1; idx <= MAX_LADDER_TIERS * 2; idx += 2) {
    const p = Number(raw[idx]);
    const q = Number(raw[idx + 1]);
    if (!(p > 0) || !(q > 0)) break;
    arr.push(Math.round(p), Math.round(q));
  }
  return arr.length >= 4 ? arr : null;
}

/** Reads one ForeverMarket.lua into { bucketKey: { lastScanTime, items: { id: record } } }. */
function readScan(file) {
  const db = parseSavedVariables(fs.readFileSync(file, 'utf8')).ForeverMarketDB;
  if (!db || !db.realms) throw new Error(`${file} has no ForeverMarketDB.realms`);
  const out = {};
  for (const [bucketKey, bucket] of Object.entries(db.realms)) {
    if (!bucket || typeof bucket !== 'object' || !bucket.items) continue;
    const items = {};
    for (const [id, rec] of Object.entries(bucket.items)) {
      // Only the item's own top-level fields; suffix variants keep their own records.
      if (!rec || !(rec.minBuyout > 0)) continue;
      const history = {};
      for (const [day, price] of Object.entries(rec.history || {})) {
        if (price > 0) history[Number(day)] = Math.round(price);
      }
      const scanDay = Math.floor((rec.lastSeen || bucket.lastScanTime || 0) / 86400);
      if (scanDay > 0 && rec.lastSeen >= (bucket.lastScanTime || 0) - 86400) {
        if (!(history[scanDay] <= rec.minBuyout)) history[scanDay] = Math.round(rec.minBuyout);
      }
      items[id] = {
        minBuyout: Math.round(rec.minBuyout),
        qty: Math.max(1, Math.round(rec.qty || 1)),
        minQty: rec.minQty > 0 ? Math.round(rec.minQty) : 0,
        secondBuyout: rec.secondBuyout > 0 ? Math.round(rec.secondBuyout) : 0,
        median: rec.median > 0 ? Math.round(rec.median) : 0,
        listings: rec.listings > 0 ? Math.round(rec.listings) : 0,
        vendorPrice: rec.vendorPrice > 0 ? Math.round(rec.vendorPrice) : 0,
        hasVariants: !!rec.hasVariants,
        ladder: normalizeLadder(rec.ladder),
        soldPerDay: 0,
        saleRate: 0,
        lastSeen: rec.lastSeen || bucket.lastScanTime || 0,
        name: rec.name || null,
        history
      };
    }
    out[bucketKey] = { lastScanTime: bucket.lastScanTime || 0, items };
  }
  return out;
}

/**
 * Fetches full daily price history (up to 90 days) and live hourly prices + TSM sales velocity
 * from Umbral Market's free public WoW Forever API in 2 polite bulk GET requests.
 * Attribution: Data by Umbral Market (https://umbralmarket.com/forever).
 */
async function fetchUmbralScan({ region = 'us', set = 'B', faction = 'horde', house = 114, bucketKey = 'PvE_Horde' } = {}) {
  const headers = { 'User-Agent': UMBRAL_UA, Accept: 'application/json' };
  const [histRes, itemsRes] = await Promise.all([
    fetch(`${UMBRAL_BASE}/history?region=${encodeURIComponent(region)}&house=${encodeURIComponent(house)}`, { headers }),
    fetch(`${UMBRAL_BASE}/items?region=${encodeURIComponent(region)}&set=${encodeURIComponent(set)}&faction=${encodeURIComponent(faction)}`, { headers })
  ]);
  if (!histRes.ok) throw new Error(`Umbral history HTTP ${histRes.status}`);
  if (!itemsRes.ok) throw new Error(`Umbral items HTTP ${itemsRes.status}`);
  const [histJson, itemsJson] = await Promise.all([histRes.json(), itemsRes.json()]);

  const scanTs = Number(itemsJson.scanned || itemsJson.updated || histJson.scanned || Math.floor(Date.now() / 1000));
  const scanDay = Math.floor(scanTs / 86400);
  const items = {};

  // 1. Seed daily history (up to 90 consecutive days since launch)
  const dayEpochs = (histJson.days || []).map((ts) => Math.floor(Number(ts) / 86400));
  for (const [idStr, series] of Object.entries(histJson.items || {})) {
    if (!Array.isArray(series)) continue;
    const history = {};
    let lastP = 0;
    let lastQ = 1;
    let lastDay = 0;
    for (let k = 0; k < series.length && k < dayEpochs.length; k++) {
      const row = series[k];
      const d = dayEpochs[k];
      if (!Array.isArray(row) || !(row[0] > 0) || !(d > 0)) continue;
      const p = Math.round(Number(row[0]));
      history[d] = p;
      lastP = p;
      lastQ = Math.max(1, Math.round(Number(row[3]) || 1));
      lastDay = d;
    }
    if (lastP > 0) {
      items[idStr] = {
        minBuyout: lastP,
        qty: lastQ,
        minQty: 0,
        secondBuyout: 0,
        median: 0,
        listings: 0,
        vendorPrice: 0,
        hasVariants: false,
        ladder: null,
        soldPerDay: 0,
        saleRate: 0,
        lastSeen: Math.min(scanTs - 1, lastDay * 86400),
        name: null,
        history
      };
    }
  }

  // 2. Overlay current hourly scan + TSM sales velocity (sold_per_day, sale_rate)
  const fields = itemsJson.fields || [];
  const fIdx = Object.fromEntries(fields.map((f, idx) => [f, idx]));
  const seenInLive = new Set();
  for (const row of itemsJson.rows || []) {
    if (!Array.isArray(row)) continue;
    const id = String(row[fIdx.id]);
    const minp = Math.round(Number(row[fIdx.minp]) || 0);
    if (!(minp > 0)) continue;
    const bkey = String(row[fIdx.bkey] || '');
    const sfx = String(row[fIdx.sfx] || '');
    const isVariant = bkey.length > 0 || sfx.length > 0;
    const name = String(row[fIdx.name] || '').replace(/\s+of\s+.+$/i, (m) => (isVariant ? '' : m));
    const med = Math.round(Number(row[fIdx.med]) || 0);
    const qty = Math.max(1, Math.round(Number(row[fIdx.qty]) || 1));
    const nListings = Math.max(1, Math.round(Number(row[fIdx.n]) || 1));
    const spd = Number(row[fIdx.sold_per_day]) || 0;
    const sr = Number(row[fIdx.sale_rate]) || 0;

    const cur = items[id];
    if (!cur) {
      const history = {};
      history[scanDay] = minp;
      items[id] = {
        minBuyout: minp,
        qty,
        minQty: 0,
        secondBuyout: 0,
        median: med,
        listings: nListings,
        vendorPrice: 0,
        hasVariants: isVariant,
        ladder: null,
        soldPerDay: spd,
        saleRate: sr,
        lastSeen: scanTs,
        name: name || null,
        history
      };
      seenInLive.add(id);
    } else if (!seenInLive.has(id)) {
      seenInLive.add(id);
      cur.minBuyout = minp;
      cur.qty = qty;
      cur.median = med || cur.median;
      cur.listings = nListings;
      cur.hasVariants = isVariant;
      cur.soldPerDay = spd || cur.soldPerDay;
      cur.saleRate = sr || cur.saleRate;
      cur.lastSeen = scanTs;
      cur.name = cur.name || name || null;
      if (!(cur.history[scanDay] <= minp)) cur.history[scanDay] = minp;
    } else {
      // Multiple suffix variants for the same base item id in this scan
      cur.hasVariants = true;
      cur.qty += qty;
      cur.listings += nListings;
      if (minp < cur.minBuyout) cur.minBuyout = minp;
      if (spd > cur.soldPerDay) cur.soldPerDay = spd;
      if (sr > cur.saleRate) cur.saleRate = sr;
      if (!(cur.history[scanDay] <= cur.minBuyout)) cur.history[scanDay] = cur.minBuyout;
    }
  }

  return {
    [bucketKey]: {
      lastScanTime: scanTs,
      umbralDays: dayEpochs.length,
      items
    }
  };
}

function filterLadderAtFloor(ladder, floorPrice) {
  if (!Array.isArray(ladder) || ladder.length < 4) return null;
  const out = [];
  for (let i = 0; i < ladder.length - 1; i += 2) {
    if (ladder[i] >= floorPrice && ladder[i + 1] > 0) out.push(ladder[i], ladder[i + 1]);
  }
  return out.length >= 4 && out[0] <= floorPrice * 1.05 ? out : null;
}

/** Merges scans: newest sighting wins the current price; histories keep the lowest per day; preserves ladders, live vendorPrice & TSM velocity. */
function mergeScans(scans) {
  const merged = {};
  for (const scan of scans) {
    for (const [bucketKey, bucket] of Object.entries(scan)) {
      const into = merged[bucketKey] || (merged[bucketKey] = { lastScanTime: 0, sources: 0, items: {} });
      into.lastScanTime = Math.max(into.lastScanTime, bucket.lastScanTime);
      into.sources++;
      for (const [id, rec] of Object.entries(bucket.items)) {
        const cur = into.items[id];
        if (!cur) { into.items[id] = { ...rec, history: { ...rec.history } }; continue; }
        const recIsNewer = rec.lastSeen > cur.lastSeen;
        if (recIsNewer) {
          const prevMin = cur.minBuyout;
          const prevLadder = cur.ladder;
          const prevSecond = cur.secondBuyout;
          const prevMinQty = cur.minQty;
          const withinDay = Math.abs(rec.lastSeen - cur.lastSeen) <= 86400;
          const priceMatch = prevMin > 0 && Math.abs(rec.minBuyout - prevMin) / prevMin <= 0.03;
          cur.minBuyout = rec.minBuyout;
          cur.qty = rec.qty;
          cur.minQty = rec.minQty || (withinDay && priceMatch ? prevMinQty : 0);
          cur.secondBuyout = rec.secondBuyout || (withinDay && priceMatch && prevSecond > rec.minBuyout ? prevSecond : 0);
          cur.median = rec.median || cur.median;
          cur.listings = rec.listings || cur.listings;
          cur.hasVariants = cur.hasVariants || rec.hasVariants;
          cur.ladder = rec.ladder || (withinDay ? filterLadderAtFloor(prevLadder, rec.minBuyout) : null);
          cur.lastSeen = rec.lastSeen;
          cur.name = rec.name || cur.name;
        } else {
          const withinDay = Math.abs(cur.lastSeen - rec.lastSeen) <= 86400;
          const priceMatch = rec.minBuyout > 0 && Math.abs(cur.minBuyout - rec.minBuyout) / rec.minBuyout <= 0.03;
          if (!cur.ladder && rec.ladder && withinDay) cur.ladder = filterLadderAtFloor(rec.ladder, cur.minBuyout);
          if (!cur.secondBuyout && rec.secondBuyout > cur.minBuyout && withinDay && priceMatch) cur.secondBuyout = rec.secondBuyout;
          if (!cur.minQty && rec.minQty && withinDay && priceMatch) cur.minQty = rec.minQty;
          cur.hasVariants = cur.hasVariants || rec.hasVariants;
        }
        if (rec.vendorPrice > 0) cur.vendorPrice = rec.vendorPrice;
        if (rec.soldPerDay > 0) cur.soldPerDay = rec.soldPerDay;
        if (rec.saleRate > 0) cur.saleRate = rec.saleRate;
        for (const [day, price] of Object.entries(rec.history)) {
          if (!(cur.history[day] <= price)) cur.history[day] = price;
        }
      }
    }
  }
  return merged;
}

function loadArchive() {
  if (!fs.existsSync(ARCHIVE_PATH)) return { version: 1, realms: {} };
  try {
    const parsed = JSON.parse(fs.readFileSync(ARCHIVE_PATH, 'utf8'));
    if (parsed && typeof parsed === 'object' && parsed.realms) return parsed;
  } catch { /* start clean if malformed */ }
  return { version: 1, realms: {} };
}

/** One-time backfill helper: imports daily price points from prior git commits of market-data.js. */
function seedArchiveFromGit(archive) {
  const repoRoot = path.resolve(WEBSITE_ROOT, '..');
  let hashes;
  try {
    hashes = execFileSync('git', ['log', '--reverse', '--format=%H', '--', 'website/js/data/market-data.js'], {
      cwd: repoRoot,
      encoding: 'utf8'
    }).trim().split(/\r?\n/).filter(Boolean);
  } catch {
    return 0;
  }

  let addedPoints = 0;
  for (const hash of hashes) {
    try {
      const code = execFileSync('git', ['show', `${hash}:website/js/data/market-data.js`], {
        cwd: repoRoot,
        encoding: 'utf8',
        maxBuffer: 50 * 1024 * 1024
      });
      const sb = { window: {} };
      vm.createContext(sb);
      vm.runInContext(code, sb);
      const m = sb.window.WOW_MARKET_SCAN_DATA;
      if (!m || !m.lastScanTime || !m.prices) continue;
      const realmKey = m.activeRealm || 'PvE_Horde';
      const realmStore = archive.realms[realmKey] || (archive.realms[realmKey] = { items: {} });
      const scanDay = Math.floor(m.lastScanTime / 86400);
      for (const [id, p] of Object.entries(m.prices)) {
        const hist = realmStore.items[id] || (realmStore.items[id] = {});
        if (Array.isArray(p.h) && p.h.length > 0 && p.med14 > 0) {
          const startDay = scanDay - p.h.length + 1;
          for (let k = 0; k < p.h.length; k++) {
            const pct = p.h[k];
            if (pct > 0) {
              const d = String(startDay + k);
              const price = Math.max(1, Math.round((pct / 100) * p.med14));
              if (!hist[d]) { hist[d] = price; addedPoints++; }
            }
          }
        }
        if (p.minBuyout > 0 && (p.lastSeen || 0) >= m.lastScanTime - 86400) {
          const d = String(scanDay);
          const price = Math.round(p.minBuyout);
          if (!hist[d] || price < hist[d]) {
            if (!hist[d]) addedPoints++;
            hist[d] = price;
          }
        }
      }
    } catch { /* skip unreadable commits */ }
  }
  return addedPoints;
}

/** Merges archived daily prices into current scan buckets and writes back the rolling 90-day archive. */
function applyAndSaveArchive(merged, archive) {
  for (const [bucketKey, bucket] of Object.entries(merged)) {
    const scanDay = Math.floor((bucket.lastScanTime || 0) / 86400);
    const minDay = scanDay - ARCHIVE_MAX_DAYS;
    const realmStore = archive.realms[bucketKey] || (archive.realms[bucketKey] = { items: {} });

    for (const [id, info] of Object.entries(bucket.items)) {
      const archived = realmStore.items[id] || (realmStore.items[id] = {});
      // Pull archived days into info.history
      for (const [dayStr, price] of Object.entries(archived)) {
        const d = Number(dayStr);
        if (d >= minDay && d <= scanDay && price > 0) {
          if (!(info.history[d] <= price)) info.history[d] = price;
        }
      }
      // Push merged days back into archive and prune old days
      for (const [dayStr, price] of Object.entries(info.history)) {
        const d = Number(dayStr);
        if (d >= minDay && d <= scanDay && price > 0) {
          if (!(archived[dayStr] <= price)) archived[dayStr] = Math.round(price);
        }
      }
      for (const dayStr of Object.keys(archived)) {
        if (Number(dayStr) < minDay) delete archived[dayStr];
      }
    }
  }
  archive.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(ARCHIVE_PATH), { recursive: true });
  fs.writeFileSync(ARCHIVE_PATH, JSON.stringify(archive), 'utf8');
}

function median(values) {
  if (!values || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

/** Walks ladder tiers strictly below vendorPrice so vendor flip qty & profit are exact. */
function vendorFlipFromLadder(info, vendor) {
  const ladder = info.ladder;
  if (Array.isArray(ladder) && ladder.length >= 2) {
    let units = 0;
    let total = 0;
    for (let idx = 0; idx < ladder.length - 1; idx += 2) {
      const p = ladder[idx];
      const q = ladder[idx + 1];
      if (p < vendor && q > 0) {
        units += q;
        total += (vendor - p) * q;
      } else if (p >= vendor) {
        break;
      }
    }
    if (units > 0) return { qty: units, total };
  }
  const qty = info.minQty > 0 ? info.minQty : info.qty;
  return { qty, total: (vendor - info.minBuyout) * qty };
}

function resolveInputs(argv) {
  const files = [];
  let seedGit = false;
  let noArchive = false;
  let umbral = false;
  let umbralRegion = 'us';
  let umbralSet = 'B';
  let umbralFaction = 'horde';
  let umbralHouse = 114;
  for (let a = 0; a < argv.length; a++) {
    const arg = argv[a];
    if (arg === '--wtf') {
      files.push(DEFAULT_WTF_PATH);
    } else if (arg === '--dir') {
      const dir = path.resolve(argv[++a] || '');
      if (!fs.existsSync(dir)) throw new Error(`--dir folder not found: ${dir}`);
      const found = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.lua')).map((f) => path.join(dir, f));
      files.push(...found);
    } else if (arg === '--seed-git') {
      seedGit = true;
    } else if (arg === '--no-archive') {
      noArchive = true;
    } else if (arg === '--umbral') {
      umbral = true;
    } else if (arg === '--umbral-region') {
      umbralRegion = argv[++a] || 'us';
    } else if (arg === '--umbral-set') {
      umbralSet = argv[++a] || 'B';
    } else if (arg === '--umbral-faction') {
      umbralFaction = argv[++a] || 'horde';
    } else if (arg === '--umbral-house') {
      umbralHouse = Number(argv[++a]) || 114;
    } else {
      files.push(arg);
    }
  }
  if (files.length === 0 && !umbral) {
    throw new Error('No scan input given. Pass a ForeverMarket.lua path, --dir <folder>, --wtf, or --umbral.');
  }
  for (const f of files) {
    if (!fs.existsSync(f)) throw new Error(`Scan file not found: ${f}`);
  }
  return { files, seedGit, noArchive, umbral, umbralRegion, umbralSet, umbralFaction, umbralHouse };
}

export function buildOutput(merged, itemMap) {
  const output = {
    generatedAt: new Date().toISOString(),
    activeRealm: '',
    lastScanTime: 0,
    sources: 0,
    totalItems: 0,
    historyDays: [],
    realms: {},
    prices: {},
    vendorFlips: []
  };

  for (const [bucketKey, bucket] of Object.entries(merged)) {
    const scanDay = Math.floor(bucket.lastScanTime / 86400);
    const firstDay = scanDay - HISTORY_DAYS + 1;
    const prices = {};
    const flips = [];

    // Collect distinct observed scan days (up to MAX_SERIES_DAYS most recent days)
    const dayCounts = new Map();
    for (const info of Object.values(bucket.items)) {
      for (const [dayStr, p] of Object.entries(info.history || {})) {
        const d = Number(dayStr);
        if (d > 0 && d <= scanDay && p > 0) dayCounts.set(d, (dayCounts.get(d) || 0) + 1);
      }
    }
    // Keep days that have meaningful scan coverage (>= 25 items or the scanDay itself)
    const historyDays = [...dayCounts.entries()]
      .filter(([d, cnt]) => d === scanDay || cnt >= 25)
      .map(([d]) => d)
      .sort((a, b) => a - b)
      .slice(-MAX_SERIES_DAYS);

    for (const [idStr, info] of Object.entries(bucket.items)) {
      const id = Number(idStr);
      const meta = itemMap.get(id);
      const name = (meta && meta.name) || info.name || '';

      const h = [];
      const inWindow = [];
      for (let d = firstDay; d <= scanDay; d++) {
        const p = info.history[d];
        h.push(p > 0 ? p : 0);
        if (p > 0) inWindow.push(p);
      }

      const observedVals = [];
      const htRaw = [];
      for (const d of historyDays) {
        const p = info.history[d];
        htRaw.push(p > 0 ? p : 0);
        if (p > 0) observedVals.push(p);
      }

      const med14 = median(inWindow.length ? inWindow : (observedVals.length ? observedVals.slice(-14) : [info.minBuyout]));
      const medAll = observedVals.length >= MIN_HISTORY_POINTS ? median(observedVals) : med14;

      const rec = {
        minBuyout: info.minBuyout,
        qty: info.qty,
        med14,
        lastSeen: info.lastSeen,
        name
      };
      if (info.secondBuyout > info.minBuyout) rec.s = info.secondBuyout;
      if (info.minQty > 0 && info.minQty < info.qty) rec.mq = info.minQty;
      if (info.listings > 1) rec.l = info.listings;
      if (info.median > 0 && info.median !== info.minBuyout) rec.m = info.median;
      if (info.hasVariants) rec.v = 1;
      if (info.ladder && info.ladder.length >= 4) rec.ld = info.ladder;
      if (info.soldPerDay > 0) rec.spd = Math.round(info.soldPerDay * 10) / 10;
      if (info.saleRate > 0) rec.sr = Math.min(100, Math.round(info.saleRate * 100));

      if (inWindow.length >= MIN_HISTORY_POINTS) {
        // Trim leading empty days; the array still ends on the scan day.
        while (h.length && h[0] === 0) h.shift();
        // Stored as a percent of med14 (0 = no data that day): sparklines only need the shape,
        // and 2-3 digit numbers keep the download small. price ≈ h[i] / 100 * med14.
        rec.h = h.map((p) => (p > 0 ? Math.max(1, Math.round((p / rec.med14) * 100)) : 0));
      }

      if (observedVals.length >= MIN_HISTORY_POINTS && historyDays.length > 0) {
        while (htRaw.length && htRaw[0] === 0) htRaw.shift();
        const base = medAll > 0 ? medAll : rec.med14;
        if (medAll > 0 && medAll !== rec.med14) rec.ma = medAll;
        rec.ht = htRaw.map((p) => (p > 0 ? Math.max(1, Math.round((p / base) * 100)) : 0));
      }

      prices[id] = rec;

      // Prefer live in-game client vendorPrice (from ForeverMarket.lua) over static DB vendorCopper
      const vendor = info.vendorPrice > 0 ? info.vendorPrice : ((meta && meta.vendorCopper) || 0);
      const profit = vendor - info.minBuyout;
      if (profit > 0 && info.lastSeen >= bucket.lastScanTime - 86400) {
        const flip = vendorFlipFromLadder(info, vendor);
        if (profit >= FLIP_MIN_PROFIT || flip.total >= FLIP_MIN_TOTAL) {
          flips.push({ id, name, buyout: info.minBuyout, vendor, profit, qty: flip.qty, total: flip.total });
        }
      }
    }
    flips.sort((a, b) => b.total - a.total);

    // Per-realm summary only: the active realm's prices are in output.prices.
    output.realms[bucketKey] = {
      lastScanTime: bucket.lastScanTime,
      sources: bucket.sources,
      itemCount: Object.keys(prices).length,
      historyDaysCount: historyDays.length,
      vendorFlips: flips.slice(0, MAX_FLIPS)
    };

    const isPve = bucketKey.startsWith('PvE');
    const activeIsPve = output.activeRealm.startsWith('PvE');
    if (!output.activeRealm || (isPve && (!activeIsPve || bucket.lastScanTime > output.lastScanTime))) {
      output.activeRealm = bucketKey;
      output.lastScanTime = bucket.lastScanTime;
      output.sources = bucket.sources;
      output.totalItems = Object.keys(prices).length;
      output.historyDays = historyDays;
      output.prices = prices;
      output.vendorFlips = flips.slice(0, MAX_FLIPS);
    }
  }
  return output;
}

async function main() {
  let opts;
  try {
    opts = resolveInputs(process.argv.slice(2));
  } catch (err) {
    console.error(`✗ ${err.message}\n  market-data.js was NOT changed.`);
    process.exit(1);
  }

  const itemMap = loadItemDatabaseMap();
  console.log(`Loaded ${itemMap.size.toLocaleString()} items from item-database-data.js`);

  const scans = [];
  for (const f of opts.files) {
    try {
      const scan = readScan(f);
      const count = Object.values(scan).reduce((s, b) => s + Object.keys(b.items).length, 0);
      console.log(`  read ${f} (${count.toLocaleString()} items)`);
      scans.push(scan);
    } catch (err) {
      console.error(`✗ Could not read ${f}: ${err.message}\n  market-data.js was NOT changed.`);
      process.exit(1);
    }
  }

  if (opts.umbral) {
    try {
      const uScan = await fetchUmbralScan({
        region: opts.umbralRegion,
        set: opts.umbralSet,
        faction: opts.umbralFaction,
        house: opts.umbralHouse,
        bucketKey: 'PvE_Horde'
      });
      const b = uScan.PvE_Horde;
      console.log(`  fetched Umbral Market (${opts.umbralRegion.toUpperCase()} house ${opts.umbralHouse}: ${Object.keys(b.items).length.toLocaleString()} items, ${b.umbralDays} daily history points)`);
      scans.push(uScan);
    } catch (err) {
      console.error(`✗ Could not fetch Umbral Market data: ${err.message}`);
      if (scans.length === 0) process.exit(1);
      console.error('  Continuing with local scan file(s) only.');
    }
  }

  const merged = mergeScans(scans);
  if (!opts.noArchive) {
    const archive = loadArchive();
    if (opts.seedGit) {
      const seeded = seedArchiveFromGit(archive);
      console.log(`  seeded ${seeded.toLocaleString()} historical price points from git snapshots`);
    }
    applyAndSaveArchive(merged, archive);
  }

  const output = buildOutput(merged, itemMap);
  if (opts.umbral) {
    output.attribution = {
      name: 'Umbral Market',
      credit: 'Data by Umbral Market',
      url: 'https://umbralmarket.com/forever',
      itemUrlPattern: 'https://umbralmarket.com/forever/item/{id}'
    };
  }
  if (output.totalItems === 0) {
    console.error('✗ The scan(s) contained no priced items. market-data.js was NOT changed.');
    process.exit(1);
  }

  fs.writeFileSync(OUT_MARKET_PATH, buildMarketJs(output), 'utf8');
  const vals = Object.values(output.prices);
  const withHist = vals.filter((p) => p.h).length;
  const withFullHist = vals.filter((p) => p.ht && p.ht.filter((x) => x > 0).length >= 5).length;
  const withLadder = vals.filter((p) => p.ld).length;
  const withVel = vals.filter((p) => p.spd > 0).length;
  console.log(`✓ Wrote ${OUT_MARKET_PATH}`);
  console.log(`  ${output.totalItems.toLocaleString()} prices on ${output.activeRealm} from ${output.sources} source(s)`);
  console.log(`  ${output.historyDays.length} scan days in series, ${withHist.toLocaleString()} with 14d h, ${withFullHist.toLocaleString()} with 5+ scan days, ${withLadder.toLocaleString()} with ladders, ${withVel.toLocaleString()} with TSM sales velocity, ${output.vendorFlips.length} vendor flips`);
  console.log('  Next: npm run stamp:data  (so browsers fetch the new file)');
}

/**
 * Serializes the market data compactly. `byName` (lowercased item name -> price record) is NOT
 * shipped: it is rebuilt in the browser from `prices`, which cuts the download by more than half.
 */
export function buildMarketJs(output) {
  const { byName: _byName, ...shipped } = output;
  return `/**
 * WoW Forever Live Server Market Scan Data
 * Auto-generated by scripts/sync-market-scan.mjs from ForeverMarket SavedVariables.
 * prices[id] = { minBuyout, qty, med14, lastSeen, name, h?, ht?, ma?, s?, mq?, l?, m?, v?, ld? }
 *   h  = daily lowest buyout for up to 14 calendar days (% of med14, 0 = no data)
 *   ht = observed scan-day lowest buyouts aligned to tail of historyDays (% of ma || med14)
 *   s = secondBuyout, mq = minQty, l = listings, m = scan median, v = hasVariants, ld = top-6 ladder
 * byName is rebuilt at load time from prices (see the snippet at the end).
 */
window.WOW_MARKET_SCAN_DATA = ${JSON.stringify(shipped)};
(function () {
  var M = window.WOW_MARKET_SCAN_DATA, byName = {};
  for (var id in M.prices) {
    var p = M.prices[id];
    if (p && p.name) byName[p.name.toLowerCase().trim()] = p;
  }
  M.byName = byName;
})();
`;
}

// Only run the sync when executed directly, so other scripts can import the helpers.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
