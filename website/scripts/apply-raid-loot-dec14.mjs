#!/usr/bin/env node
/**
 * Applies data/scraped/raid-items-dec14.json across all website scraped catalogs,
 * js/data/item-database-data.js (WOW_ITEM_DATABASE), and js/data/gear-sets-data.js (WOW_GEAR_SETS).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const dec14Payload = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json'), 'utf8'));
const dec14 = dec14Payload.items;
const dec14Ids = Object.keys(dec14);

// 1. Update data/scraped/forever_tooltips.json
{
  const fp = path.join(ROOT, 'data', 'scraped', 'forever_tooltips.json');
  const store = fs.existsSync(fp) ? JSON.parse(fs.readFileSync(fp, 'utf8')) : {};
  let updated = 0, added = 0;
  for (const id of dec14Ids) {
    const it = dec14[id];
    if (store[id]) updated++; else added++;
    store[id] = {
      name: it.name,
      icon: it.icon,
      quality: it.quality,
      lines: it.lines,
      fetchedAt: '2026-12-14'
    };
  }
  fs.writeFileSync(fp, JSON.stringify(store, null, 1), 'utf8');
  console.log(`[apply-dec14] forever_tooltips.json: ${updated} updated, ${added} added`);
}

// 2. Update wowhead_forever_weapons.json / shields.json / offhands.json
for (const kind of ['weapons', 'shields', 'offhands']) {
  const fp = path.join(ROOT, 'data', 'scraped', `wowhead_forever_${kind}.json`);
  if (!fs.existsSync(fp)) continue;
  const arr = JSON.parse(fs.readFileSync(fp, 'utf8'));
  let count = 0;
  for (const r of arr) {
    const it = dec14[String(r.id)];
    if (!it) continue;
    let changed = false;
    if (it.ilvl && r.level !== it.ilvl) { r.level = it.ilvl; changed = true; }
    if (kind === 'weapons') {
      if (it.dps && r.dps !== it.dps) { r.dps = Number(it.dps.toFixed(2)); changed = true; }
      if (it.speed && r.speed !== it.speed) { r.speed = Number(it.speed.toFixed(2)); changed = true; }
      if (it.dmgMin && r.dmgmin !== it.dmgMin) { r.dmgmin = it.dmgMin; changed = true; }
      if (it.dmgMax && r.dmgmax !== it.dmgMax) { r.dmgmax = it.dmgMax; changed = true; }
    }
    if (kind === 'shields' && it.armor && r.armor !== it.armor) {
      r.armor = it.armor;
      changed = true;
    }
    if (changed) count++;
  }
  fs.writeFileSync(fp, JSON.stringify(arr, null, 1), 'utf8');
  console.log(`[apply-dec14] wowhead_forever_${kind}.json: ${count} entries updated`);
}

// 3. Update scratch/forever_items_cache.json
{
  const fp = path.join(ROOT, 'scratch', 'forever_items_cache.json');
  if (fs.existsSync(fp)) {
    const cache = JSON.parse(fs.readFileSync(fp, 'utf8'));
    let updated = 0, added = 0;
    for (const id of dec14Ids) {
      const it = dec14[id];
      const prev = cache[id];
      if (prev) updated++; else added++;
      cache[id] = {
        ...(prev || {}),
        id: it.id,
        name: it.name,
        icon: it.icon || prev?.icon || 'inv_misc_orb_05',
        iLvl: it.ilvl,
        reqLevel: it.reqLevel || 60,
        quality: `q${it.quality || 4}`,
        ...(it.speed ? { speed: it.speed.toFixed(2) } : {}),
        ...(it.dps ? { dps: `${it.dps.toFixed(2)} DPS` } : {}),
        ...(it.dmgMin ? { dmgmin: it.dmgMin, dmgmax: it.dmgMax } : {}),
        stats: it.stats,
        lines: it.lines
      };
    }
    fs.writeFileSync(fp, JSON.stringify(cache, null, 2), 'utf8');
    console.log(`[apply-dec14] scratch/forever_items_cache.json: ${updated} updated, ${added} added`);
  }
}

// 4. Update js/data/item-database-data.js (WOW_ITEM_DATABASE)
{
  const fp = path.join(ROOT, 'js', 'data', 'item-database-data.js');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx);
  const db = ctx.window.WOW_ITEM_DATABASE;

  const catIdxMap = new Map(db.meta.cats.map((c, i) => [c, i]));
  const kindIdxMap = new Map(db.meta.kinds.map((k, i) => [k, i]));
  const iconIdxMap = new Map(db.meta.icons.map((ic, i) => [ic, i]));
  const rowById = new Map(db.rows.map((r, i) => [r[0], i]));

  function getOrAddIcon(slug) {
    const clean = String(slug || '').replace(/\.jpg$/i, '').toLowerCase();
    if (!clean) return -1;
    if (iconIdxMap.has(clean)) return iconIdxMap.get(clean);
    const idx = db.meta.icons.length;
    db.meta.icons.push(clean);
    iconIdxMap.set(clean, idx);
    return idx;
  }

  function inferCatAndKind(it) {
    const slot = (it.slot || '').toLowerCase();
    const sub = (it.subType || '').toLowerCase();
    let cat = 'misc:other';
    let kind = 'Item';

    if (sub === 'cloth') { cat = 'armor:cloth'; kind = `${it.slot} · Cloth`; }
    else if (sub === 'leather') { cat = 'armor:leather'; kind = `${it.slot} · Leather`; }
    else if (sub === 'mail') { cat = 'armor:mail'; kind = `${it.slot} · Mail`; }
    else if (sub === 'plate') { cat = 'armor:plate'; kind = `${it.slot} · Plate`; }
    else if (slot === 'back') { cat = 'armor:cloth'; kind = 'Back'; }
    else if (slot === 'neck') { cat = 'jewelry'; kind = 'Neck'; }
    else if (slot === 'finger') { cat = 'jewelry'; kind = 'Finger'; }
    else if (slot === 'trinket') { cat = 'jewelry'; kind = 'Trinket'; }
    else if (sub === 'shield') { cat = 'offhand'; kind = 'Shield'; }
    else if (slot === 'held in off-hand') { cat = 'offhand'; kind = 'Held in off-hand'; }
    else if (slot === 'relic' || /^(idol|libram|totem)$/.test(sub)) {
      cat = 'armor:other';
      const subTitle = sub ? sub[0].toUpperCase() + sub.slice(1) : 'Idol';
      kind = `Relic · ${subTitle}`;
    } else if (slot === 'two-hand') {
      cat = 'weapons:2h';
      kind = `Two-hand · ${it.subType || 'Miscellaneous'}`;
    } else if (slot === 'one-hand' || slot === 'main hand' || slot === 'off hand') {
      cat = 'weapons:1h';
      const slotNorm = slot === 'one-hand' ? 'One-hand' : (slot === 'main hand' ? 'Main hand' : 'Off-hand');
      kind = `${slotNorm} · ${it.subType || 'Miscellaneous'}`;
    } else if (slot === 'ranged' || slot === 'thrown' || /^(bow|crossbow|gun|wand|thrown)$/.test(sub)) {
      cat = 'weapons:ranged';
      kind = slot === 'thrown' || sub === 'thrown' ? 'Thrown · Thrown' : `Ranged · ${it.subType || 'Bow'}`;
    } else if (/^Corrupted (Helm|Pauldrons|Chestguard|Boots|Gloves|Leggings) of the/.test(it.name)) {
      cat = 'misc:other';
      kind = 'Miscellaneous';
    } else if (/^(Pattern|Schematic|Recipe|Plans|Formula):/.test(it.name)) {
      cat = 'recipe';
      kind = 'Recipe · Alchemy';
    }

    const catIdx = catIdxMap.has(cat) ? catIdxMap.get(cat) : (catIdxMap.get('misc:other') ?? 0);
    let kindIdx = kindIdxMap.get(kind);
    if (kindIdx === undefined) {
      kindIdx = kindIdxMap.get('Item') ?? 0;
    }
    return { catIdx, kindIdx };
  }

  let updated = 0, added = 0;
  for (const id of dec14Ids) {
    const it = dec14[id];
    const iconIdx = getOrAddIcon(it.icon);
    const existingIdx = rowById.get(it.id);
    if (existingIdx !== undefined) {
      const r = db.rows[existingIdx];
      r[1] = it.name;
      r[2] = it.quality;
      r[3] = it.ilvl;
      r[4] = it.reqLevel || r[4] || 60;
      if (iconIdx >= 0) r[7] = iconIdx;
      r[14] = it.stats;
      updated++;
    } else {
      const { catIdx, kindIdx } = inferCatAndKind(it);
      // [id, name, quality, ilvl, reqLevel, catIdx, kindIdx, iconIdx, bind(1=BoP), sellPrice, flags(1=newForever), classMask, raceMask, sources, stats]
      const isNew = it.id >= 200000 ? 1 : 0;
      const newRow = [it.id, it.name, it.quality, it.ilvl, it.reqLevel || 60, catIdx, kindIdx, iconIdx, 1, 0, isNew, -1, -1, [], it.stats];
      rowById.set(it.id, db.rows.length);
      db.rows.push(newRow);
      added++;
    }
  }

  db.totalItems = db.rows.length;
  db.revealedItems = db.rows.filter(r => r[14] && r[14].length > 0).length;
  db.newInForeverItems = db.rows.filter(r => r[0] >= 200000).length;

  const header = `/**\n * WoW Forever Complete Client Item Database (${db.totalItems.toLocaleString('en-US')} Items) & 22-Dungeon Boss Loot Atlas\n * Synced with live ForeverDB + Dec 14, 2026 Raid Loot Overhaul (375+ buffed Onyxia, Barrow Deeps, Hyjal Summit & Tier 1 items)\n * Pure Data Layer — Loaded under index.html Data Layer\n */\n(function () {\n    'use strict';\n\n    window.WOW_ITEM_DATABASE = `;
  fs.writeFileSync(fp, `${header}${JSON.stringify(db)};\n})();\n`, 'utf8');
  console.log(`[apply-dec14] js/data/item-database-data.js: ${updated} rows updated, ${added} raid/T1 rows added (total=${db.totalItems})`);
}

// 5. Update js/data/gear-sets-data.js (18 Tier 1 Sets: real names, icons, post-Dec-14 ilvl & stats)
{
  const fp = path.join(ROOT, 'js', 'data', 'gear-sets-data.js');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx);
  const sets = ctx.window.WOW_GEAR_SETS;

  let piecesUpdated = 0;
  for (const s of sets) {
    if (s.id >= 2098 && s.id <= 2115) {
      s.hotfixNote = (s.hotfixNote || '').includes('Dec 14')
        ? s.hotfixNote
        : `${s.hotfixNote ? s.hotfixNote + ' · ' : ''}Dec 14 loot overhaul: pieces upgraded to iLvl 68–72 with rebalanced stats.`;
      for (const p of s.pieces || []) {
        const it = dec14[String(p.itemId)];
        if (!it) continue;
        p.name = it.name;
        if (it.icon) p.icon = it.icon;
        p.ilvl = it.ilvl;
        p.stats = it.stats;
        piecesUpdated++;
      }
    }
  }

  const header = `/**\n * World of Warcraft: Forever - Complete Armor & Gear Sets Dataset (${sets.length} Sets)\n * Enriched with live ForeverDB itemsets.json set bonuses & Dec 14, 2026 Tier 1 Raid Loot Overhaul (iLvl 68–72)\n */\n`;
  const footer = `\nwindow.WOW_GEAR_SETS_ITEM_MAP = {};\nwindow.WOW_GEAR_SETS.forEach(function (set) {\n  (set.pieces || []).forEach(function (p) {\n    window.WOW_GEAR_SETS_ITEM_MAP[p.itemId] = {\n      setId: set.id,\n      setName: set.name,\n      setKind: set.kind,\n      piecesCount: set.piecesCount,\n      className: set.className,\n      slotName: p.slotName\n    };\n  });\n});\n`;
  fs.writeFileSync(fp, `${header}window.WOW_GEAR_SETS = ${JSON.stringify(sets, null, 2)};\n${footer}`, 'utf8');
  console.log(`[apply-dec14] js/data/gear-sets-data.js: ${piecesUpdated} Tier 1 set pieces enriched with Dec 14 names, icons, iLvls & stats`);
}
