#!/usr/bin/env node
/**
 * World of Warcraft: Forever - Dec 14, 2026 Raid Loot Overhaul Canonical Sync
 *
 * Fetches full base tooltips for all 375 buffed items (Wowhead News #384226)
 * plus all remaining raid drops in ForeverDungeonJournal/Data/Raids.lua and
 * all 18 Tier 1 sets in js/data/gear-sets-data.js, verifies each item against
 * the authoritative Dec 14 diff manifest (data/scraped/wowhead-dec14-raid-diffs.json),
 * deterministically patches any item whose Wowhead tooltip endpoint still serves
 * the pre-Dec-14 cache, and emits:
 *   - data/scraped/raid-items-dec14.json (canonical post-Dec-14 raid truth)
 *
 * Usage:
 *   node scripts/sync-raid-loot-dec14.mjs [--refetch]
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { netherTooltipLines } from './lib/nether-tooltip.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FDJ_RAIDS = path.join(ROOT, '..', 'addons', 'ForeverDungeonJournal', 'Data', 'Raids.lua');
const DIFFS_FILE = path.join(ROOT, 'data', 'scraped', 'wowhead-dec14-raid-diffs.json');
const RAW_CACHE_FILE = path.join(ROOT, 'scratch', 'raid-items-dec14-raw-tooltips.json');
const OUT_FILE = path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json');
const REFETCH = process.argv.includes('--refetch');

function loadWindow(relPath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window;
}

// 1. Collect all target item IDs (375 buffed + all FDJ Raids.lua drops + all 18 T1 sets + special T1 items)
const diffsArr = JSON.parse(fs.readFileSync(DIFFS_FILE, 'utf8'));
const diffById = new Map(diffsArr.map(d => [Number(d.id), d]));

const allIds = new Set(diffsArr.map(d => Number(d.id)));

if (fs.existsSync(FDJ_RAIDS)) {
  const lua = fs.readFileSync(FDJ_RAIDS, 'utf8');
  for (const m of lua.matchAll(/\{(\d{4,6}),\s*"([^"]+)",\s*"([^"]*)",\s*(\d)/g)) {
    allIds.add(Number(m[1]));
  }
}

const gearSets = loadWindow('js/data/gear-sets-data.js').WOW_GEAR_SETS || [];
for (const s of gearSets) {
  if (s.id >= 2098 && s.id <= 2115) {
    for (const p of s.pieces || []) allIds.add(Number(p.itemId));
  }
}

for (const specialId of [266151, 266152, 266153, 275981, 275982, 275983, 275984, 18404, 19287, 19288, 19289]) {
  allIds.add(specialId);
}

console.log(`[sync-dec14] Total unique raid/T1/endgame item IDs to hydrate: ${allIds.size} (${diffById.size} with Dec 14 diffs)`);

// 2. Fetch raw tooltips from nether.wowhead.com/forever/tooltip/item/<id> (resumable cache)
const rawCache = (!REFETCH && fs.existsSync(RAW_CACHE_FILE))
  ? JSON.parse(fs.readFileSync(RAW_CACHE_FILE, 'utf8'))
  : {};

const todo = [...allIds].filter(id => !rawCache[String(id)]);
console.log(`[sync-dec14] Cached raw tooltips: ${Object.keys(rawCache).length}, remaining to fetch: ${todo.length}`);

const sleep = ms => new Promise(r => setTimeout(r, ms));
const saveRaw = () => {
  fs.mkdirSync(path.dirname(RAW_CACHE_FILE), { recursive: true });
  fs.writeFileSync(RAW_CACHE_FILE, JSON.stringify(rawCache), 'utf8');
};

async function fetchOne(id, attempt = 1) {
  const url = `https://nether.wowhead.com/forever/tooltip/item/${id}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', Accept: 'application/json' }
  }).catch(e => ({ ok: false, status: 0, err: e.message }));
  if (res.status === 429 || res.status === 503) {
    if (attempt <= 3) {
      await sleep(2000 * attempt);
      return fetchOne(id, attempt + 1);
    }
    throw new Error(`Rate limited (${res.status}) on item ${id}`);
  }
  if (!res.ok) return { id, error: res.status || res.err || 'fetch_error' };
  const j = await res.json().catch(() => null);
  if (!j || !j.tooltip) return { id, error: 'no_tooltip' };
  return {
    id,
    name: j.name || '',
    icon: j.icon || '',
    quality: typeof j.quality === 'number' ? j.quality : 4,
    tooltip: j.tooltip,
    fetchedAt: new Date().toISOString()
  };
}

const CONCURRENCY = 5;
let fetchedCount = 0;
let idx = 0;
async function worker() {
  while (idx < todo.length) {
    const id = todo[idx++];
    const rec = await fetchOne(id);
    rawCache[String(id)] = rec;
    fetchedCount++;
    if (fetchedCount % 50 === 0) {
      saveRaw();
      console.log(`[sync-dec14] Fetched ${fetchedCount}/${todo.length}`);
    }
    await sleep(140);
  }
}

if (todo.length > 0) {
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, todo.length) }, () => worker()));
  saveRaw();
  console.log(`[sync-dec14] Raw fetch complete (${fetchedCount} fetched).`);
}

// 3. Clean tooltip lines (fixing glued Classes: / Set Name lines from Wowhead HTML)
function cleanTooltipLines(html) {
  const raw = netherTooltipLines(html);
  const out = [];
  for (let line of raw) {
    // Split glued "Classes: ..." at end of a stat/resistance line
    const clsIdx = line.indexOf('Classes:');
    if (clsIdx > 0) {
      const left = line.slice(0, clsIdx).trim();
      const right = line.slice(clsIdx).trim();
      if (left) out.push(left);
      if (right) out.push(right);
      continue;
    }
    // Split glued "Binds when picked upHead" etc.
    const bwpM = line.match(/^(Binds when (?:picked up|equipped))([A-Z][a-zA-Z-]+)$/);
    if (bwpM) {
      out.push(bwpM[1], bwpM[2]);
      continue;
    }
    // Split glued set header "Set Name (0/6)First Piece"
    const setM = line.match(/^(.+\(\d+\/\d+\))([A-Z].+)$/);
    if (setM) {
      out.push(setM[1], setM[2]);
      continue;
    }
    out.push(line);
  }
  return out;
}

// 4. Parse Wowhead News #384226 diff lines for an item
function parseDiffMap(changes) {
  const map = {};
  for (const ch of changes || []) {
    const m = ch.match(/^([^:]+):\s*(.+?)\s*➞\s*(.+)$/);
    if (!m) continue;
    map[m[1].trim()] = { oldRaw: m[2].trim(), newRaw: m[3].trim() };
  }
  return map;
}

const PRIMARY_STATS = [
  ['Strength', 'Strength'],
  ['Agility', 'Agility'],
  ['Stamina', 'Stamina'],
  ['Intellect', 'Intellect'],
  ['Spirit', 'Spirit'],
  ['Arcaneresistance', 'Arcane Resistance'],
  ['Fireresistance', 'Fire Resistance'],
  ['Frostresistance', 'Frost Resistance'],
  ['Natureresistance', 'Nature Resistance'],
  ['Shadowresistance', 'Shadow Resistance']
];

const SCHOOL_SPELLS = [
  ['Holyspell', 'Holy'],
  ['Frostspell', 'Frost'],
  ['Shadowspell', 'Shadow'],
  ['Naturespell', 'Nature']
];

// Insert helper for base stat lines (before Durability / Classes / Requires Level / Equip / Use / Chance)
function insertStatLine(lines, newLine) {
  let pos = lines.findIndex(l =>
    /^(Durability|Classes:|Requires Level|Equip:|Use:|Chance on hit:|Set:|")/.test(l) ||
    /\(\d+\/\d+\)$/.test(l)
  );
  if (pos < 0) pos = lines.length;
  lines.splice(pos, 0, newLine);
}

// Insert helper for Equip lines (right after Requires Level / existing Equip lines, before set block/flavor)
function insertEquipLine(lines, newLine) {
  // Prefer after last Equip: line (before set block)
  let setStart = lines.findIndex(l => /\(\d+\/\d+\)$/.test(l) || /^"/.test(l));
  if (setStart < 0) setStart = lines.length;
  let lastEquip = -1;
  for (let i = 0; i < setStart; i++) {
    if (/^(Equip:|Use:|Chance on hit:)/.test(lines[i])) lastEquip = i;
  }
  if (lastEquip >= 0) {
    lines.splice(lastEquip + 1, 0, newLine);
    return;
  }
  let reqIdx = lines.findIndex((l, i) => i < setStart && /^Requires Level/.test(l));
  if (reqIdx >= 0) {
    lines.splice(reqIdx + 1, 0, newLine);
    return;
  }
  lines.splice(setStart, 0, newLine);
}

function fmtPct(rating, divisor) {
  return (rating / divisor).toFixed(1);
}

function applyDec14Diffs(linesIn, diffEntry) {
  const lines = [...linesIn];
  const diffs = parseDiffMap(diffEntry.changes);
  const applied = new Set();
  const warnings = [];

  // Skip Sell Price (not shown in our stripped tooltips)
  if (diffs['Sell Price']) applied.add('Sell Price');

  // Check if live tooltip ALREADY reflects the Dec 14 Item Level (and skip patching if fully up to date)
  const ilvlLineIdx = lines.findIndex(l => /^Item Level \d+$/i.test(l));
  const currentIlvl = ilvlLineIdx >= 0 ? Number(lines[ilvlLineIdx].match(/\d+/)[0]) : 0;
  const targetIlvl = diffs['Item Level'] ? Number(diffs['Item Level'].newRaw) : currentIlvl;
  const alreadyLiveIlvl = diffs['Item Level'] && currentIlvl === targetIlvl;

  // 1. Item Level
  if (diffs['Item Level']) {
    if (ilvlLineIdx >= 0) {
      lines[ilvlLineIdx] = `Item Level ${targetIlvl}`;
    } else {
      lines.splice(1, 0, `Item Level ${targetIlvl}`);
    }
    applied.add('Item Level');
  }

  // 2. Weapon Damages / Speed / DPS (supports elemental Wand damage e.g. "107 - 199 Shadow Damage")
  if (diffs['Damages'] || diffs['Weapon Speed'] || diffs['DPS']) {
    const dmgIdx = lines.findIndex(l => /^\d+\s*-\s*\d+\s+(?:[A-Za-z]+\s+)?Damage/.test(l));
    if (dmgIdx >= 0) {
      let line = lines[dmgIdx];
      if (diffs['Damages']) {
        const nm = diffs['Damages'].newRaw.match(/(\d+)\s*-\s*(\d+)/);
        if (nm) {
          line = line.replace(/^(\d+\s*-\s*\d+)(\s+(?:[A-Za-z]+\s+)?Damage)/, `${nm[1]} - ${nm[2]}$2`);
          applied.add('Damages');
        }
      }
      if (diffs['Weapon Speed']) {
        const spd = Number(diffs['Weapon Speed'].newRaw).toFixed(2);
        line = line.replace(/Speed\s+[\d.]+/, `Speed ${spd}`);
        applied.add('Weapon Speed');
      }
      lines[dmgIdx] = line;
    }
    if (diffs['DPS']) {
      const dpsIdx = lines.findIndex(l => /^\([\d.]+\s+damage per second\)$/i.test(l));
      const newDps = Number(diffs['DPS'].newRaw).toFixed(2);
      if (dpsIdx >= 0) {
        lines[dpsIdx] = `(${newDps} damage per second)`;
        applied.add('DPS');
      }
    }
  }

  // 3. Armor
  if (diffs['Armor']) {
    const newArmor = Number(diffs['Armor'].newRaw);
    const armIdx = lines.findIndex(l => /^\+?\d+\s+Armor$/.test(l));
    if (armIdx >= 0) {
      const prefix = lines[armIdx].startsWith('+') ? '+' : '';
      lines[armIdx] = `${prefix}${newArmor} Armor`;
      applied.add('Armor');
    } else if (newArmor > 0) {
      insertStatLine(lines, `${newArmor} Armor`);
      applied.add('Armor');
    }
  }

  // 4. Primary Stats & Resistances
  for (const [key, label] of PRIMARY_STATS) {
    if (!diffs[key]) continue;
    const newVal = Number(diffs[key].newRaw);
    const re = new RegExp(`^\\+\\d+\\s+${label}$`);
    const i = lines.findIndex(l => re.test(l));
    if (newVal === 0) {
      if (i >= 0) lines.splice(i, 1);
      applied.add(key);
    } else if (i >= 0) {
      lines[i] = `+${newVal} ${label}`;
      applied.add(key);
    } else {
      insertStatLine(lines, `+${newVal} ${label}`);
      applied.add(key);
    }
  }

  // 5. Mana / Health Regeneration
  if (diffs['Manaregeneration']) {
    const v = Number(diffs['Manaregeneration'].newRaw);
    const re = /^(?:Equip:\s*)?Restores \+?\d+ mana per 5 sec\.$/i;
    const i = lines.findIndex(l => re.test(l));
    if (v === 0) {
      if (i >= 0) lines.splice(i, 1);
    } else if (i >= 0) {
      lines[i] = lines[i].replace(/\+?\d+/, m => (m.startsWith('+') ? `+${v}` : String(v)));
    } else {
      insertStatLine(lines, `Restores +${v} mana per 5 sec.`);
    }
    applied.add('Manaregeneration');
  }
  if (diffs['Healthregeneration']) {
    const v = Number(diffs['Healthregeneration'].newRaw);
    const re = /^(?:Equip:\s*)?Restores \+?\d+ health per 5 sec\.$/i;
    const i = lines.findIndex(l => re.test(l));
    if (v === 0) {
      if (i >= 0) lines.splice(i, 1);
    } else if (i >= 0) {
      lines[i] = lines[i].replace(/\+?\d+/, m => (m.startsWith('+') ? `+${v}` : String(v)));
    } else {
      insertStatLine(lines, `Restores +${v} health per 5 sec.`);
    }
    applied.add('Healthregeneration');
  }

  // 6. Spell Power / Healing Spell / Damage Spell (handle paired vs single cleanly)
  if (diffs['Spellpower'] || diffs['Healingspell'] || diffs['Damagespell']) {
    const splitRe = /^Equip:\s*Increases healing done by up to (\d+) and damage done by up to (\d+) for all magical spells and effects\.$/;
    const bothRe = /^Equip:\s*Increases damage and healing done by magical spells and effects by up to (\d+)\.$/;
    const healOnlyRe = /^Equip:\s*Increases healing done by spells and effects by up to (\d+)\.$/;

    const splitIdx = lines.findIndex(l => splitRe.test(l));
    const bothIdx = lines.findIndex(l => bothRe.test(l));
    const healIdx = lines.findIndex(l => healOnlyRe.test(l));

    const spVal = diffs['Spellpower'] ? Number(diffs['Spellpower'].newRaw) : null;
    const dmgVal = diffs['Damagespell'] ? Number(diffs['Damagespell'].newRaw) : null;
    const healVal = diffs['Healingspell'] ? Number(diffs['Healingspell'].newRaw) : null;

    if (splitIdx >= 0) {
      const m = lines[splitIdx].match(splitRe);
      const newH = healVal !== null ? healVal : Number(m[1]);
      const newD = dmgVal !== null ? dmgVal : (spVal !== null ? spVal : Number(m[2]));
      if (newH === 0 && newD === 0) {
        lines.splice(splitIdx, 1);
      } else if (newH === newD) {
        lines[splitIdx] = `Equip: Increases damage and healing done by magical spells and effects by up to ${newD}.`;
      } else {
        lines[splitIdx] = `Equip: Increases healing done by up to ${newH} and damage done by up to ${newD} for all magical spells and effects.`;
      }
    } else if (bothIdx >= 0) {
      const newVal = spVal !== null ? spVal : (dmgVal !== null ? dmgVal : healVal);
      if (healVal !== null && dmgVal !== null && healVal !== dmgVal) {
        lines[bothIdx] = `Equip: Increases healing done by up to ${healVal} and damage done by up to ${dmgVal} for all magical spells and effects.`;
      } else if (healVal !== null && spVal !== null && healVal !== spVal) {
        lines[bothIdx] = `Equip: Increases healing done by up to ${healVal} and damage done by up to ${spVal} for all magical spells and effects.`;
      } else if (newVal === 0) {
        lines.splice(bothIdx, 1);
      } else {
        lines[bothIdx] = `Equip: Increases damage and healing done by magical spells and effects by up to ${newVal}.`;
      }
    } else if (healIdx >= 0) {
      const newH = healVal !== null ? healVal : Number(lines[healIdx].match(healOnlyRe)[1]);
      const newD = dmgVal !== null ? dmgVal : spVal;
      if (newD && newD > 0 && newH !== newD) {
        lines[healIdx] = `Equip: Increases healing done by up to ${newH} and damage done by up to ${newD} for all magical spells and effects.`;
      } else if (newH === 0) {
        lines.splice(healIdx, 1);
      } else {
        lines[healIdx] = `Equip: Increases healing done by spells and effects by up to ${newH}.`;
      }
    } else {
      // Newly added SP / Healing line!
      const newD = dmgVal !== null ? dmgVal : (spVal || 0);
      const newH = healVal || 0;
      if (newH > 0 && newD > 0 && newH !== newD) {
        insertEquipLine(lines, `Equip: Increases healing done by up to ${newH} and damage done by up to ${newD} for all magical spells and effects.`);
      } else if (newD > 0) {
        insertEquipLine(lines, `Equip: Increases damage and healing done by magical spells and effects by up to ${newD}.`);
      } else if (newH > 0) {
        insertEquipLine(lines, `Equip: Increases healing done by spells and effects by up to ${newH}.`);
      }
    }
    if (diffs['Spellpower']) applied.add('Spellpower');
    if (diffs['Healingspell']) applied.add('Healingspell');
    if (diffs['Damagespell']) applied.add('Damagespell');
  }

  // 7. School Spellpower
  for (const [key, school] of SCHOOL_SPELLS) {
    if (!diffs[key]) continue;
    const v = Number(diffs[key].newRaw);
    const re = new RegExp(`^Equip:\\s*Increases damage done by ${school} spells and effects by up to \\d+\\.$`);
    const i = lines.findIndex(l => re.test(l));
    if (v === 0) {
      if (i >= 0) lines.splice(i, 1);
    } else if (i >= 0) {
      lines[i] = `Equip: Increases damage done by ${school} spells and effects by up to ${v}.`;
    } else {
      insertEquipLine(lines, `Equip: Increases damage done by ${school} spells and effects by up to ${v}.`);
    }
    applied.add(key);
  }

  // 8. Secondary Ratings & Equip Stats
  const EQUIP_RULES = [
    ['Hitrating', /^Equip:\s*Improves your chance to hit by [\d.]+%\.$/, v => `Equip: Improves your chance to hit by ${fmtPct(v, 10)}%.`],
    ['Criticalstrikerating', /^Equip:\s*Improves your chance to get a critical strike by [\d.]+%\.$/, v => `Equip: Improves your chance to get a critical strike by ${fmtPct(v, 14)}%.`],
    ['Expertiserating', /^Equip:\s*Reduces chance to be Dodged or Parried by [\d.]+%\.$/, v => `Equip: Reduces chance to be Dodged or Parried by ${fmtPct(v, 10)}%.`],
    ['Dodgerating', /^Equip:\s*Increases your chance to Dodge an attack by [\d.]+%\.$/, v => `Equip: Increases your chance to Dodge an attack by ${fmtPct(v, 12)}%.`],
    ['Parryrating', /^Equip:\s*Increases your chance to Parry an attack by [\d.]+%\.$/, v => `Equip: Increases your chance to Parry an attack by ${fmtPct(v, 15)}%.`],
    ['Shieldblockrating', /^Equip:\s*Increases your chance to Block attacks with a shield by [\d.]+%\.$/, v => `Equip: Increases your chance to Block attacks with a shield by ${fmtPct(v, 5)}%.`],
    ['Hasterating', /^Equip:\s*Increases (?:your )?(?:melee, ranged, and spell )?haste(?: rating)? by [\d.]+%?(?: rating)?\.$/i, v => `Equip: Increases your melee, ranged, and spell haste by ${fmtPct(v, 10)}%.`],
    ['Defenserating', /^Equip:\s*Increased Defense \+\d+\.$/, v => `Equip: Increased Defense +${v}.`],
    ['Attackpower', /^Equip:\s*\+\d+ Attack Power\.$/, v => `Equip: +${v} Attack Power.`],
    ['Rangedattackpower', /^Equip:\s*\+\d+ ranged Attack Power\.$/i, v => `Equip: +${v} ranged Attack Power.`],
    ['Spellpenetration', /^Equip:\s*Your spells pierce \d+ Magical Resistance\.$/, v => `Equip: Your spells pierce ${v} Magical Resistance.`]
  ];

  for (const [key, re, buildLine] of EQUIP_RULES) {
    if (!diffs[key]) continue;
    const v = Number(diffs[key].newRaw);
    const i = lines.findIndex(l => re.test(l));
    if (v === 0) {
      if (i >= 0) lines.splice(i, 1);
    } else if (i >= 0) {
      lines[i] = buildLine(v);
    } else {
      insertEquipLine(lines, buildLine(v));
    }
    applied.add(key);
  }

  // 9. Special Beast-slayer trinket effects (278487 Wild God's Favor, 291869 Wild God's Blessing)
  if (diffs['Attack Power']) {
    const v = Number(diffs['Attack Power'].newRaw);
    const i = lines.findIndex(l => /^Equip:\s*\+\d+ Attack Power against /.test(l));
    if (i >= 0) {
      lines[i] = lines[i].replace(/\+\d+/, `+${v}`);
      applied.add('Attack Power');
    }
  }
  if (diffs['Damage Done']) {
    const v = Number(diffs['Damage Done'].newRaw);
    const i = lines.findIndex(l => /^Equip:\s*Increases damage done to .+ by magical spells and effects by up to \d+\./.test(l));
    if (i >= 0) {
      lines[i] = lines[i].replace(/by up to \d+\./, `by up to ${v}.`);
      applied.add('Damage Done');
    }
  }

  for (const k of Object.keys(diffs)) {
    if (!applied.has(k)) {
      warnings.push(`Unapplied key "${k}": ${diffs[k].oldRaw} -> ${diffs[k].newRaw}`);
    }
  }

  return { lines, ilvl: targetIlvl, patchedFromNewsDiff: !alreadyLiveIlvl, warnings };
}

// 5. Build concise human-readable stat summary from final tooltip lines
function summarizeStats(lines) {
  const parts = [];
  let speed = null;
  let dps = null;
  let dmg = null;
  const setIdx = lines.findIndex(l => /\(\d+\/\d+\)$/.test(l));
  const stop = setIdx >= 0 ? setIdx : lines.length;

  for (let i = 0; i < stop; i++) {
    const l = lines[i];
    const dm = l.match(/^(\d+\s*-\s*\d+)\s+(?:[A-Za-z]+\s+)?Damage(?:\tSpeed\s+([\d.]+))?/);
    if (dm) { dmg = dm[1]; if (dm[2]) speed = dm[2]; continue; }
    const dpsM = l.match(/^\(([\d.]+)\s+damage per second\)$/i);
    if (dpsM) { dps = Number(dpsM[1]).toFixed(1); continue; }
    const statM = l.match(/^\+(\d+)\s+(Strength|Agility|Stamina|Intellect|Spirit)$/);
    if (statM) {
      const abbr = { Strength: 'Str', Agility: 'Agi', Stamina: 'Sta', Intellect: 'Int', Spirit: 'Spi' }[statM[2]];
      parts.push(`+${statM[1]} ${abbr}`);
      continue;
    }
    const resM = l.match(/^\+(\d+)\s+(Fire|Frost|Nature|Shadow|Arcane) Resistance$/);
    if (resM) { parts.push(`+${resM[1]} ${resM[2]} Res`); continue; }
    const allResM = l.match(/^\+(\d+)\s+to All Resistances$/);
    if (allResM) { parts.push(`+${allResM[1]} All Res`); continue; }
    const mp5M = l.match(/Restores \+?(\d+) mana per 5 sec/i);
    if (mp5M) { parts.push(`${mp5M[1]} MP5`); continue; }
    const hp5M = l.match(/Restores \+?(\d+) health per 5 sec/i);
    if (hp5M) { parts.push(`${hp5M[1]} HP5`); continue; }
    const blkM = l.match(/^(\d+)\s+Block$/);
    if (blkM) { parts.push(`${blkM[1]} Block`); continue; }

    if (l.startsWith('Equip:')) {
      let m;
      if ((m = l.match(/Increases healing done by up to (\d+) and damage done by up to (\d+)/))) {
        parts.push(`+${m[1]} Heal / +${m[2]} SP`);
      } else if ((m = l.match(/Increases damage and healing done by magical spells and effects by up to (\d+)/))) {
        parts.push(`+${m[1]} SP`);
      } else if ((m = l.match(/Increases healing done by spells and effects by up to (\d+)/))) {
        parts.push(`+${m[1]} Heal`);
      } else if ((m = l.match(/Increases damage done by (Holy|Frost|Shadow|Nature|Fire|Arcane) spells and effects by up to (\d+)/))) {
        parts.push(`+${m[2]} ${m[1]} SP`);
      } else if ((m = l.match(/Improves your chance to hit by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Hit`);
      } else if ((m = l.match(/Improves your chance to get a critical strike by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Crit`);
      } else if ((m = l.match(/Reduces chance to be Dodged or Parried by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Exp`);
      } else if ((m = l.match(/haste.* by ([\d.]+)%/i))) {
        parts.push(`+${m[1]}% Haste`);
      } else if ((m = l.match(/Increased Defense \+(\d+)/))) {
        parts.push(`+${m[1]} Def`);
      } else if ((m = l.match(/chance to Dodge an attack by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Dodge`);
      } else if ((m = l.match(/chance to Parry an attack by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Parry`);
      } else if ((m = l.match(/chance to Block attacks with a shield by ([\d.]+)%/))) {
        parts.push(`+${m[1]}% Block`);
      } else if ((m = l.match(/\+(\d+) Attack Power against (\w+)/))) {
        parts.push(`+${m[1]} AP vs ${m[2]}`);
      } else if ((m = l.match(/\+(\d+) ranged Attack Power/i))) {
        parts.push(`+${m[1]} RAP`);
      } else if ((m = l.match(/\+(\d+) Attack Power\./))) {
        parts.push(`+${m[1]} AP`);
      } else if ((m = l.match(/pierce (\d+) Magical Resistance/))) {
        parts.push(`${m[1]} Spell Pen`);
      } else if ((m = l.match(/Increases damage done to (\w+) by magical spells and effects by up to (\d+)/))) {
        parts.push(`+${m[2]} SP vs ${m[1]}`);
      }
    }
  }

  if (dps) {
    parts.unshift(speed ? `${dps} DPS (${speed}s)` : `${dps} DPS`);
  } else if (dmg && !parts.length) {
    parts.unshift(`${dmg} Dmg`);
  }
  return parts.join(' · ');
}

function parseMetaFromLines(lines) {
  let ilvl = 0;
  let reqLevel = 60;
  let slot = '';
  let subType = '';
  let armor = 0;
  let dmgMin = 0, dmgMax = 0, speed = 0, dps = 0;
  for (const l of lines) {
    let m;
    if ((m = l.match(/^Item Level (\d+)$/i))) ilvl = Number(m[1]);
    else if ((m = l.match(/^Requires Level (\d+)$/i))) reqLevel = Number(m[1]);
    else if ((m = l.match(/^(\d+)\s+Armor$/))) armor = Number(m[1]);
    else if ((m = l.match(/^(\d+)\s*-\s*(\d+)\s+(?:[A-Za-z]+\s+)?Damage(?:\tSpeed\s+([\d.]+))?/))) {
      dmgMin = Number(m[1]);
      dmgMax = Number(m[2]);
      if (m[3]) speed = Number(m[3]);
    } else if ((m = l.match(/^\(([\d.]+)\s+damage per second\)$/i))) {
      dps = Number(m[1]);
    } else if (!slot && l.includes('\t') && !l.includes('Damage')) {
      const [a, b] = l.split('\t');
      slot = a.trim();
      subType = b.trim();
    } else if (!slot && /^(Back|Neck|Finger|Trinket|Held In Off-hand|Thrown|Relic|Bag|Head|Shoulder|Chest|Waist|Legs|Feet|Wrist|Hands)$/.test(l)) {
      slot = l;
    }
  }
  return { ilvl, reqLevel, slot, subType, armor, dmgMin, dmgMax, speed, dps };
}

// 6. Assemble canonical post-Dec-14 dataset
const outputItems = {};
let totalWarnings = 0;
let missingRaw = 0;

for (const id of [...allIds].sort((a, b) => a - b)) {
  const raw = rawCache[String(id)];
  if (!raw || raw.error || !raw.tooltip) {
    missingRaw++;
    console.warn(`[sync-dec14] Missing tooltip for ${id}: ${raw?.error || 'unknown'}`);
    continue;
  }
  const baseLines = cleanTooltipLines(raw.tooltip);
  const diffEntry = diffById.get(id);
  let finalLines = baseLines;
  let patchedFromNewsDiff = false;

  if (diffEntry) {
    const res = applyDec14Diffs(baseLines, diffEntry);
    finalLines = res.lines;
    patchedFromNewsDiff = res.patchedFromNewsDiff;
    if (res.warnings.length) {
      totalWarnings += res.warnings.length;
      console.warn(`[sync-dec14] WARNING ${id} (${raw.name}): ${res.warnings.join('; ')}`);
    }
  }

  const meta = parseMetaFromLines(finalLines);
  const stats = summarizeStats(finalLines);

  outputItems[String(id)] = {
    id,
    name: raw.name || diffEntry?.name || `Item ${id}`,
    icon: (raw.icon || '').replace(/\.jpg$/i, ''),
    quality: raw.quality,
    ilvl: meta.ilvl,
    reqLevel: meta.reqLevel,
    slot: meta.slot,
    subType: meta.subType,
    slotLabel: meta.subType ? `${meta.slot}, ${meta.subType}` : meta.slot,
    armor: meta.armor,
    dmgMin: meta.dmgMin,
    dmgMax: meta.dmgMax,
    speed: meta.speed,
    dps: meta.dps,
    stats,
    lines: finalLines,
    buffedDec14: !!diffEntry,
    section: diffEntry?.section || 'Raid / T1',
    patchedFromNewsDiff
  };
}

const payload = {
  generatedAt: new Date().toISOString(),
  patchDate: '2026-12-14',
  source: 'https://www.wowhead.com/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226',
  totalItems: Object.keys(outputItems).length,
  buffedItems: Object.values(outputItems).filter(x => x.buffedDec14).length,
  warnings: totalWarnings,
  items: outputItems
};

fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), 'utf8');
console.log(`[sync-dec14] Wrote ${path.relative(ROOT, OUT_FILE)}: ${payload.totalItems} items (${payload.buffedItems} Dec-14 buffed), ${missingRaw} missing, ${totalWarnings} warnings.`);

// Print 6 spot-check samples
for (const sid of [278661, 278217, 17075, 18205, 280965, 278487]) {
  const x = outputItems[String(sid)];
  if (x) console.log(`  SAMPLE ${sid} ${x.name}: iLvl ${x.ilvl} | ${x.stats}`);
}
