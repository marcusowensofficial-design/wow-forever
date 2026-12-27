#!/usr/bin/env node
/**
 * World of Warcraft: Forever - Live 1:1 Wowhead BiS Scraper (All 28 Specs)
 *
 * Fetches all 28 official Wowhead Forever Class BiS guides directly from wowhead.com,
 * decodes every embedded [gear-planner=...] loadout using Wowhead's exact bit-packed
 * varint decoder, resolves enchants via nether.wowhead.com/forever/data/gear-planner-core,
 * parses every per-slot alternative table, and caches live Forever tooltips for any
 * newly introduced items.
 *
 * Outputs:
 *   - data/scraped/wowhead-bis-verbatim.json
 *   - data/scraped/wowhead-bis-alternatives.json
 *   - data/scraped/wowhead-bis-tooltips.json
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_VERBATIM = path.join(ROOT, 'data', 'scraped', 'wowhead-bis-verbatim.json');
const OUT_ALTS = path.join(ROOT, 'data', 'scraped', 'wowhead-bis-alternatives.json');
const OUT_TIPS = path.join(ROOT, 'data', 'scraped', 'wowhead-bis-tooltips.json');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function fetchWithRetry(url, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res;
    if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < retries) {
      await sleep(750 * (attempt + 1));
      continue;
    }
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
}
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

const SPEC_PATHS = [
  'warrior/arms/bis-gear',
  'warrior/fury/bis-gear',
  'warrior/protection/bis-gear',
  'paladin/holy/bis-gear',
  'paladin/protection/bis-gear',
  'paladin/retribution/bis-gear',
  'hunter/beast-mastery/bis-gear',
  'hunter/marksmanship/bis-gear',
  'hunter/survival/bis-gear',
  'rogue/assassination/bis-gear',
  'rogue/combat/bis-gear',
  'rogue/subtlety/bis-gear',
  'priest/discipline/bis-gear',
  'priest/holy/bis-gear',
  'priest/shadow/bis-gear',
  'shaman/elemental/bis-gear',
  'shaman/enhancement/bis-gear',
  'shaman/restoration/bis-gear',
  'mage/arcane/bis-gear',
  'mage/fire/bis-gear',
  'mage/frost/bis-gear',
  'warlock/affliction/bis-gear',
  'warlock/demonology/bis-gear',
  'warlock/destruction/bis-gear',
  'druid/balance/bis-gear',
  'druid/feral/bis-gear-dps',
  'druid/feral/bis-gear-tank',
  'druid/restoration/bis-gear'
];

// -----------------------------------------------------------------------------
// 1. Exact Wowhead Gear-Planner Hash Decoder (matches Wowhead chunk 286 Pp/S)
// -----------------------------------------------------------------------------
function readInt(u) {
  if (!u.length) return 0;
  let offset = 0;
  let len = 1;
  let b = u[0];
  while ((32 & b) > 0) {
    len++;
    b <<= 1;
  }
  const mask = 63 >> len;
  let val = u.shift() & mask;
  len--;
  for (let i = 1; i <= len; i++) {
    offset += 1 << (5 * i);
    val = (val << 6) | (u.shift() || 0);
  }
  return val + offset;
}

function decodePlannerHash(specSlug) {
  const parts = String(specSlug || '').split('/');
  const o = parts[2];
  if (!o) return { items: [] };
  const version = ALPHA.indexOf(o[0]);
  if (version < 0 || version > 10) return { items: [] };
  const u = [];
  for (let i = 1; i < o.length; i++) u.push(ALPHA.indexOf(o[i]));

  let dataEnv = 16;
  if (version >= 2) dataEnv = readInt(u);
  const genderId = readInt(u) - 1;
  const level = readInt(u);

  // Classic / Forever talent calc format: 3 trees of packed 7x3-bit digits + extra string
  for (let t = 0; t < 3; t++) {
    let count = readInt(u);
    while (count > 0) {
      readInt(u);
      count -= Math.min(count, 7);
    }
  }
  const extraLen = readInt(u);
  u.splice(0, extraLen);

  // Forever (Classic+) includes the Legacy Calculator hash field for version >= 5
  if (version >= 5 && dataEnv === 16) {
    const legacyLen = readInt(u);
    u.splice(0, legacyLen);
  }

  const itemCount = readInt(u);
  const items = [];
  for (let idx = 0; idx < itemCount && u.length > 0; idx++) {
    let hasRandom = false;
    let hasUpgrade = false;
    let hasReforge = false;
    let gemCount = 0;
    let enchCount = 0;
    if (version === 0) {
      const f = u.shift();
      hasRandom = !!(f >> 5 & 1);
      gemCount = (f >> 2) & 7;
      enchCount = f & 3;
    } else if (version === 1 || version === 2) {
      const f = readInt(u);
      hasRandom = !!(f >> 6 & 1);
      hasReforge = !!(f >> 5 & 1);
      gemCount = (f >> 2) & 7;
      enchCount = f & 3;
    } else {
      const f = readInt(u);
      hasRandom = !!(f >> 7 & 1);
      hasUpgrade = !!(f >> 6 & 1);
      hasReforge = !!(f >> 5 & 1);
      gemCount = (f >> 2) & 7;
      enchCount = f & 3;
    }
    const slotId = readInt(u);
    const itemId = readInt(u);
    let randomEnchantId = 0;
    if (hasRandom) {
      let r = readInt(u);
      const neg = r & 1;
      r >>= 1;
      randomEnchantId = neg ? -r : r;
    }
    if (hasUpgrade) readInt(u);
    if (hasReforge) readInt(u);
    for (let g = 0; g < gemCount; g++) readInt(u);
    const enchantIds = [];
    for (let e = 0; e < enchCount; e++) enchantIds.push(readInt(u));
    items.push({ slotId, itemId, randomEnchantId, enchantIds });
  }
  return { version, dataEnv, genderId, level, items };
}

// -----------------------------------------------------------------------------
// 2. HTML / BBCode helpers
// -----------------------------------------------------------------------------
function parseGatherer(html) {
  const dict = { items: {}, spells: {}, npcs: {}, quests: {}, zones: {} };
  const TYPE_MAP = { '3': 'items', '6': 'spells', '1': 'npcs', '5': 'quests', '7': 'zones' };
  const re = /WH\.Gatherer\.addData\((\d+),\s*(\d+),\s*(\{[\s\S]*?\})\);/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const bucket = TYPE_MAP[m[1]];
    if (!bucket) continue;
    const env = Number(m[2]);
    try {
      const parsed = JSON.parse(m[3]);
      for (const [id, val] of Object.entries(parsed)) {
        // Prefer Forever (env 16) over Classic (env 4)
        if (!dict[bucket][id] || env === 16) {
          dict[bucket][id] = val;
        }
      }
    } catch { /* ignore malformed chunk */ }
  }
  return dict;
}

function extractGuideBody(html) {
  const m = html.match(/WH\.markup\.printHtml\("((?:\\.|[^"\\])*)",\s*"guide-body"/);
  if (!m) return '';
  try {
    return JSON.parse(`"${m[1]}"`);
  } catch {
    return m[1].replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\//g, '/');
  }
}

function parseTagAttrs(attrStr) {
  const out = {};
  const re = /(\w+)=(?:"([^"]*)"|'([^']*)'|([^\s\]]+))/g;
  let m;
  while ((m = re.exec(attrStr || '')) !== null) {
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return out;
}

function cleanBbText(raw, gath) {
  let s = String(raw || '');
  s = s.replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, '$1');
  s = s.replace(/\[item=(\d+)[^\]]*\]/gi, (_, id) => gath.items[id]?.name_enus || gath.items[id]?.name || `Item #${id}`);
  s = s.replace(/\[spell=(\d+)[^\]]*\]/gi, (_, id) => gath.spells[id]?.name_enus || gath.spells[id]?.name || '');
  s = s.replace(/\[npc=(\d+)[^\]]*\]/gi, (_, id) => gath.npcs[id]?.name_enus || gath.npcs[id]?.name || '');
  s = s.replace(/\[quest=(\d+)[^\]]*\]/gi, (_, id) => gath.quests[id]?.name_enus || gath.quests[id]?.name || '');
  s = s.replace(/\[zone=(\d+)[^\]]*\]/gi, (_, id) => gath.zones[id]?.name_enus || gath.zones[id]?.name || '');
  s = s.replace(/\[icon[^\]]*\][\s\S]*?\[\/icon\]/gi, '');
  s = s.replace(/\[icon[^\]]*\]/gi, '');
  s = s.replace(/\[(?:br|pad)\]/gi, ' ');
  s = s.replace(/\[\/?[a-z0-9_-]+(?:=[^\]]*|\s+[^\]]*)?\]/gi, '');
  s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#039;|&#39;/g, "'").replace(/&quot;/g, '"');
  return s.replace(/\s+/g, ' ').trim();
}

function cleanTabName(raw) {
  return String(raw || '')
    .replace(/\\"/g, '"')
    .replace(/\\\//g, '/')
    .replace(/^["']|["']$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Walk BBCode tokens to find every [gear-planner=...] with its exact enclosing [tab] or [h2/h3] label
function extractPlannerSets(body) {
  const tokenRe = /\[(\/?)(tab|tabs|h2|h3|gear-planner)(?:=([^\]]*)|\s+([^\]]*))?\]/gi;
  const tabStack = [];
  let lastHeading = '';
  const sets = [];
  let m;
  while ((m = tokenRe.exec(body)) !== null) {
    const isClose = m[1] === '/';
    const tag = m[2].toLowerCase();
    const eqVal = m[3] || '';
    const attrStr = m[4] || '';

    if (tag === 'tab') {
      if (isClose) {
        if (tabStack.length) tabStack.pop();
      } else {
        const attrs = parseTagAttrs(attrStr);
        tabStack.push(cleanTabName(attrs.name || eqVal || ''));
      }
    } else if (tag === 'tabs' && isClose) {
      // Defensive: close any unclosed [tab] inside this [tabs] block
      // (Wowhead sometimes omits [/tab] before the next [tab], handled below)
    } else if ((tag === 'h2' || tag === 'h3') && !isClose) {
      const endIdx = body.indexOf(`[/${tag}]`, tokenRe.lastIndex);
      if (endIdx > tokenRe.lastIndex) {
        lastHeading = body.slice(tokenRe.lastIndex, endIdx).replace(/\[[^\]]+\]/g, '').replace(/\s+/g, ' ').trim();
      }
    } else if (tag === 'gear-planner' && !isClose) {
      const slug = eqVal.replace(/\\\//g, '/').trim();
      // Pick the most specific meaningful tab name; skip inner "Gear" / "Enchants" sub-tabs
      let label = '';
      for (let i = tabStack.length - 1; i >= 0; i--) {
        const cand = tabStack[i];
        if (cand && !/^(gear|enchants|gear list|enchant list)$/i.test(cand)) {
          label = cand;
          break;
        }
      }
      if (!label) label = lastHeading || 'Best in Slot';
      sets.push({ tabName: label, slug });
    }
  }
  return sets;
}

// Wait: Wowhead BBCode frequently writes [tabs][tab name=A]...[tab name=B]...[/tabs] WITHOUT [/tab]!
// Let's handle sibling [tab] transitions accurately using a proper [tabs]/[tab] stack!
function extractPlannerSetsAccurate(body) {
  const tokenRe = /\[(\/?)(tabs|tab|h2|h3|gear-planner)(?:=([^\]]*)|\s+([^\]]*))?\]/gi;
  // Each [tabs] frame holds { currentTab: string }
  const tabsFrames = [];
  let lastHeading = '';
  const sets = [];
  let m;
  while ((m = tokenRe.exec(body)) !== null) {
    const isClose = m[1] === '/';
    const tag = m[2].toLowerCase();
    const eqVal = m[3] || '';
    const attrStr = m[4] || '';

    if (tag === 'tabs') {
      if (isClose) {
        if (tabsFrames.length) tabsFrames.pop();
      } else {
        tabsFrames.push({ currentTab: '' });
      }
    } else if (tag === 'tab') {
      if (isClose) {
        if (tabsFrames.length) tabsFrames[tabsFrames.length - 1].currentTab = '';
      } else {
        const attrs = parseTagAttrs(attrStr);
        const name = cleanTabName(attrs.name || eqVal || '');
        if (!tabsFrames.length) tabsFrames.push({ currentTab: name });
        else tabsFrames[tabsFrames.length - 1].currentTab = name;
      }
    } else if ((tag === 'h2' || tag === 'h3') && !isClose) {
      const endIdx = body.indexOf(`[/${tag}]`, tokenRe.lastIndex);
      if (endIdx > tokenRe.lastIndex) {
        lastHeading = body.slice(tokenRe.lastIndex, endIdx).replace(/\[[^\]]+\]/g, '').replace(/\s+/g, ' ').trim();
      }
    } else if (tag === 'gear-planner' && !isClose) {
      const slug = eqVal.replace(/\\\//g, '/').trim();
      let label = '';
      for (let i = tabsFrames.length - 1; i >= 0; i--) {
        const cand = tabsFrames[i].currentTab;
        if (cand && !/^(gear|enchants|gear list|enchant list)$/i.test(cand)) {
          label = cand;
          break;
        }
      }
      if (!label) label = lastHeading || 'Best in Slot';
      sets.push({ tabName: label, slug });
    }
  }
  return sets;
}

function mapHeadingToSlot(heading) {
  const h = String(heading || '').toLowerCase();
  if (/\b(overview|tier\s*1|set bonus|enchant|consumable|gem|stat|talent|macro|addon|raid drop|boss loot|introduction|tier set)\b/.test(h) && !/\b(head|helm|neck|shoulder|back|cloak|chest|wrist|bracer|hand|glove|waist|belt|leg|pant|feet|boot|ring|finger|trinket|weapon|main[\s-]?hand|off[\s-]?hand|shield|ranged|wand|bow|gun|relic|idol|libram|totem)\b/.test(h)) {
    return null;
  }
  if (/\b(head|helm|helmet)\b/.test(h)) return 'head';
  if (/\b(neck|amulet)\b/.test(h)) return 'neck';
  if (/\b(shoulder|pauldrons|mantle)\b/.test(h)) return 'shoulder';
  if (/\b(back|cloak|cape)\b/.test(h)) return 'back';
  if (/\b(chest|robe|tunic|breastplate)\b/.test(h)) return 'chest';
  if (/\b(wrist|bracer)\b/.test(h)) return 'wrist';
  if (/\b(hands?|gloves?|gauntlets?)\b/.test(h)) return 'hands';
  if (/\b(waist|belt|girdle)\b/.test(h)) return 'waist';
  if (/\b(legs?|leggings?|pants?)\b/.test(h)) return 'legs';
  if (/\b(feet|boots?|sabatons?)\b/.test(h)) return 'feet';
  if (/\b(rings?|fingers?)\b/.test(h)) return 'finger';
  if (/\b(trinkets?)\b/.test(h)) return 'trinket';
  if (/\b(off[\s-]?hands?|shields?|held in off)\b/.test(h) && !/\bmain[\s-]?hand\b/.test(h)) return 'offHand';
  if (/\b(ranged|wands?|bows?|guns?|crossbows?|relics?|idols?|librams?|totems?|thrown)\b/.test(h)) return 'ranged';
  if (/\b(weapons?|main[\s-]?hands?|staves|staff|daggers?|swords?|maces?|axes?|two[\s-]?hand|one[\s-]?hand)\b/.test(h)) return 'mainHand';
  return null;
}

function extractSlotAlternatives(body, gath) {
  const slots = {};
  const seenBySlot = {};

  // Split by h2/h3 headings
  const headingRe = /\[h[23]([^\]]*)\]([\s\S]*?)\[\/h[23]\]/gi;
  const sections = [];
  let m;
  while ((m = headingRe.exec(body)) !== null) {
    const attrs = parseTagAttrs(m[1]);
    const text = m[2].replace(/\[[^\]]+\]/g, '').replace(/\s+/g, ' ').trim();
    sections.push({
      start: m.index,
      bodyStart: headingRe.lastIndex,
      title: attrs.toc || text,
      fullTitle: text
    });
  }

  for (let i = 0; i < sections.length; i++) {
    const sec = sections[i];
    const slotKey = mapHeadingToSlot(sec.title) || mapHeadingToSlot(sec.fullTitle);
    if (!slotKey) continue;
    const end = i + 1 < sections.length ? sections[i + 1].start : body.length;
    const chunk = body.slice(sec.bodyStart, end);

    // Track enclosing [tab name=...] for each [table] inside this slot section
    const tabTokenRe = /\[(\/?)(tabs|tab|table)(?:=([^\]]*)|\s+([^\]]*))?\]/gi;
    const frames = [];
    const tables = [];
    let tm;
    while ((tm = tabTokenRe.exec(chunk)) !== null) {
      const isClose = tm[1] === '/';
      const tag = tm[2].toLowerCase();
      if (tag === 'tabs') {
        if (isClose) frames.pop();
        else frames.push('');
      } else if (tag === 'tab') {
        if (isClose) {
          if (frames.length) frames[frames.length - 1] = '';
        } else {
          const attrs = parseTagAttrs(tm[4] || '');
          const tname = cleanTabName(attrs.name || tm[3] || '');
          if (!frames.length) frames.push(tname);
          else frames[frames.length - 1] = tname;
        }
      } else if (tag === 'table' && !isClose) {
        const endTbl = chunk.indexOf('[/table]', tabTokenRe.lastIndex);
        if (endTbl > tabTokenRe.lastIndex) {
          const tabCtx = frames.filter(Boolean).join(' · ');
          tables.push({ tabCtx, content: chunk.slice(tabTokenRe.lastIndex, endTbl) });
        }
      }
    }

    slots[slotKey] = slots[slotKey] || [];
    seenBySlot[slotKey] = seenBySlot[slotKey] || new Set();

    for (const tbl of tables) {
      const isRaidTab = /\braid\b|phase 1 bis|p1 bis|tier 1/i.test(tbl.tabCtx) && !/pre[\s-]?raid|pre[\s-]?bis/i.test(tbl.tabCtx);
      const isPreTab = /pre[\s-]?raid|pre[\s-]?bis/i.test(tbl.tabCtx);
      const trRe = /\[tr[^\]]*\]([\s\S]*?)\[\/tr\]/gi;
      let tr;
      while ((tr = trRe.exec(tbl.content)) !== null) {
        const row = tr[1];
        const cells = [...row.matchAll(/\[td[^\]]*\]([\s\S]*?)\[\/td\]/gi)].map(c => c[1]);
        if (!cells.length) continue;

        // Find the cell containing [item=ID]
        const itemCellIdx = cells.findIndex(c => /\[item=\d+/i.test(c));
        if (itemCellIdx < 0) continue;

        const itemMatches = [...cells[itemCellIdx].matchAll(/\[item=(\d+)[^\]]*\]/gi)];
        let rawLabel = itemCellIdx > 0 ? cleanBbText(cells[0], gath) : '';
        let rawSource = cells.length > itemCellIdx + 1 ? cleanBbText(cells[itemCellIdx + 1], gath) : '';
        if (!rawSource && cells.length > itemCellIdx + 2) rawSource = cleanBbText(cells[cells.length - 1], gath);

        // If rawLabel is empty or just "BiS" inside a Raid/Pre-Raid sub-tab, disambiguate
        if (isRaidTab) {
          if (!rawLabel || /^bis$/i.test(rawLabel)) rawLabel = 'Raid BiS';
          else if (!/^raid\b/i.test(rawLabel)) rawLabel = `Raid · ${rawLabel}`;
        } else if (isPreTab) {
          if (!rawLabel || /^bis$/i.test(rawLabel)) rawLabel = 'Pre-Raid BiS';
        }
        if (rawLabel.length > 44) rawLabel = rawLabel.slice(0, 42).trim();

        for (const im of itemMatches) {
          const id = Number(im[1]);
          if (!id || seenBySlot[slotKey].has(id)) continue;
          const meta = gath.items[String(id)] || {};
          const name = meta.name_enus || meta.name || '';
          if (!name) continue;
          const quality = Number(meta.quality ?? 3);
          const icon = meta.icon || '';
          slots[slotKey].push([id, name, quality, icon, rawLabel, rawSource]);
          seenBySlot[slotKey].add(id);
        }
      }
    }
  }
  return slots;
}

// -----------------------------------------------------------------------------
// 3. Tooltip parser for newly discovered item IDs
// -----------------------------------------------------------------------------
function decodeHtml(s) {
  return String(s || '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'");
}
function tooltipLines(html) {
  if (!html) return [];
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<div class="whtt-sellprice">[\s\S]*?<\/div>/g, '');
  const parts = clean
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(tr|div|p|li)>/gi, '\n')
    .replace(/<\/t[dh]>/gi, ' ')
    .replace(/<[^>]+>/g, '');
  return decodeHtml(parts).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const STAT_ABBR = { Strength: 'Str', Agility: 'Agi', Stamina: 'Sta', Intellect: 'Int', Spirit: 'Spi' };
function shortEquip(l) {
  const s = l.replace(/^Equip:\s*/, '');
  let m;
  if ((m = s.match(/^Improves your chance to hit by ([\d.]+)%/))) return `+${+m[1]}% Hit`;
  if ((m = s.match(/^Improves your chance to get a critical strike by ([\d.]+)%/))) return `+${+m[1]}% Crit`;
  if ((m = s.match(/^Improves your chance to get a critical strike with spells by ([\d.]+)%/))) return `+${+m[1]}% Spell Crit`;
  if ((m = s.match(/^Improves your chance to hit with spells by ([\d.]+)%/))) return `+${+m[1]}% Spell Hit`;
  if ((m = s.match(/^\+(\d+) (Attack Power|Ranged Attack Power)\b/))) return `+${m[1]} ${m[2] === 'Attack Power' ? 'AP' : 'RAP'}`;
  if ((m = s.match(/^Increases healing done by (?:magical spells and effects by )?up to (\d+)/))) return `+${m[1]} Healing`;
  if ((m = s.match(/^Increases damage done by (\w+) spells and effects by up to (\d+)/))) return `+${m[2]} ${m[1]} SP`;
  if ((m = s.match(/^Increases damage and healing done by magical spells and effects by up to (\d+)/))) return `+${m[1]} SP`;
  if ((m = s.match(/^Restores (\d+) mana per 5 sec/))) return `+${m[1]} MP5`;
  if ((m = s.match(/^Increased Defense \+(\d+)/))) return `+${m[1]} Def`;
  if ((m = s.match(/^Increases your chance to dodge an attack by ([\d.]+)%/i))) return `+${+m[1]}% Dodge`;
  if ((m = s.match(/^Increases your chance to block attacks with a shield by ([\d.]+)%/))) return `+${+m[1]}% Block`;
  if ((m = s.match(/^Increases the block value of your shield by (\d+)/))) return `+${m[1]} BV`;
  if ((m = s.match(/^Increases your attack and casting speed by ([\d.]+)%/))) return `+${+m[1]}% Haste`;
  if ((m = s.match(/^Reduces chance to be Dodged or Parried by ([\d.]+)%/))) return `-${+m[1]}% Exp`;
  return null;
}

function summarizeTooltip(tipJson) {
  const html = tipJson?.tooltip || '';
  const lines = tooltipLines(html);
  const ilvl = Number((html.match(/<!--ilvl-->(\d+)/) || [])[1] || 0);
  const reqLevel = Number((html.match(/<!--rlvl-->(\d+)/) || [])[1] || 0);
  const bits = [];
  for (const l of lines) {
    let m;
    if ((m = l.match(/^\+(\d+) (Strength|Agility|Stamina|Intellect|Spirit)$/))) bits.push(`+${m[1]} ${STAT_ABBR[m[2]]}`);
    else if ((m = l.match(/^\(([\d.]+) damage per second\)$/))) bits.unshift(`${m[1]} DPS`);
    else if (/^Equip:/.test(l)) {
      const se = shortEquip(l);
      if (se) bits.push(se);
    }
  }
  return {
    name: tipJson.name || lines[0] || '',
    quality: Number(tipJson.quality ?? 3),
    icon: tipJson.icon || '',
    ilvl,
    reqLevel,
    stats: [...new Set(bits)].join(' · '),
    lines
  };
}

// -----------------------------------------------------------------------------
// 4. Main
// -----------------------------------------------------------------------------
async function main() {
  const prevVerbatim = fs.existsSync(OUT_VERBATIM) ? JSON.parse(fs.readFileSync(OUT_VERBATIM, 'utf8')) : { specs: {} };
  const existingTips = fs.existsSync(OUT_TIPS) ? JSON.parse(fs.readFileSync(OUT_TIPS, 'utf8')) : { items: {} };

  // Self-verify decoder against existing verbatim planners before scraping
  let verified = 0;
  let mismatches = 0;
  for (const [sp, specData] of Object.entries(prevVerbatim.specs || {})) {
    for (const s of specData.sets || []) {
      if (!s.plannerUrl || s.placeholder || !s.slots?.length) continue;
      const slug = s.plannerUrl.replace(/^https?:\/\/www\.wowhead\.com\/forever\/gear-planner\//, '');
      const dec = decodePlannerHash(slug);
      const decMap = new Map(dec.items.map(it => [it.slotId, it.itemId]));
      const ok = s.slots.every(sl => decMap.get(sl[0]) === sl[1]);
      if (ok) verified++;
      else {
        mismatches++;
        console.warn(`[decoder check] Mismatch on ${sp} :: ${s.tabName} (decoded ${dec.items.length} vs ${s.slots.length})`);
      }
    }
  }
  console.log(`Decoder self-test: ${verified} passed, ${mismatches} mismatches.`);
  if (mismatches > 0) throw new Error('Decoder self-test failed; aborting scrape.');

  // Load official Wowhead Forever enchant table
  console.log('Fetching Wowhead Forever gear-planner-core...');
  const coreText = await (await fetch('https://nether.wowhead.com/forever/data/gear-planner-core', { headers: { 'User-Agent': UA } })).text();
  const enchMatch = coreText.match(/WH\.setPageData\("wow\.gearPlanner\.classicplus\.enchant",(\{[\s\S]*?\})\);/);
  const enchantDb = enchMatch ? JSON.parse(enchMatch[1]) : {};
  console.log(`Loaded ${Object.keys(enchantDb).length} Forever enchants from gear-planner-core.`);

  // Load local item indexes so we know which items need live tooltips fetched
  const dec14File = path.join(ROOT, 'data', 'scraped', 'raid-items-dec14.json');
  const dec14Items = fs.existsSync(dec14File) ? (JSON.parse(fs.readFileSync(dec14File, 'utf8')).items || {}) : {};
  const oldSrcFile = path.join(ROOT, 'data', 'scraped', 'bis-60-sources.json');
  const oldSrcItems = fs.existsSync(oldSrcFile) ? (JSON.parse(fs.readFileSync(oldSrcFile, 'utf8')).items || {}) : {};
  const itemDbCtx = { window: {} };
  vm.createContext(itemDbCtx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', 'item-database-data.js'), 'utf8'), itemDbCtx);
  const itemDbIds = new Set((itemDbCtx.window.WOW_ITEM_DATABASE?.rows || []).map(r => Number(r[0])));

  const outSpecs = {};
  const outAlts = {};
  const allItemIds = new Set();
  const missingItemMeta = new Set();

  // Fetch all 28 guides in polite batches of 2
  for (let i = 0; i < SPEC_PATHS.length; i += 2) {
    const batch = SPEC_PATHS.slice(i, i + 2);
    await Promise.all(batch.map(async specPath => {
      const url = `https://www.wowhead.com/forever/guide/classes/${specPath}`;
      const res = await fetchWithRetry(url);
      const html = await res.text();

      const dm = (html.match(/"dateModified":"([^"]+)"/i) || [])[1] || '';
      const updated = dm ? dm.slice(0, 10).replace(/-/g, '/') : '2026/12/27';
      const gath = parseGatherer(html);
      const body = extractGuideBody(html);
      const rawPlanners = extractPlannerSetsAccurate(body);

      const sets = [];
      for (const p of rawPlanners) {
        const dec = decodePlannerHash(p.slug);
        const slots = [];
        for (const it of dec.items) {
          if (!it.itemId) continue;
          allItemIds.add(it.itemId);
          const itemMeta = gath.items[String(it.itemId)];
          const name = itemMeta?.name_enus || itemMeta?.name || dec14Items[String(it.itemId)]?.name || oldSrcItems[it.itemId]?.tt?.name || '';
          const quality = Number(itemMeta?.quality ?? dec14Items[String(it.itemId)]?.quality ?? oldSrcItems[it.itemId]?.tt?.q ?? 3);
          const icon = itemMeta?.icon || dec14Items[String(it.itemId)]?.icon || oldSrcItems[it.itemId]?.tt?.icon || '';
          if (!name || !icon || icon === 'inv_misc_questionmark') missingItemMeta.add(it.itemId);

          const enchants = [];
          for (const eid of it.enchantIds || []) {
            if (!eid) continue;
            const ed = enchantDb[String(eid)];
            const sp = gath.spells[String(eid)];
            enchants.push({
              id: eid,
              type: 'spell',
              name: ed?.name || sp?.name_enus || sp?.name || `Enchant #${eid}`,
              slug: ed?.icon || sp?.icon || 'trade_engraving'
            });
          }
          slots.push([it.slotId, it.itemId, name || `Item #${it.itemId}`, quality, icon || 'inv_misc_questionmark', enchants]);
        }

        sets.push({
          tabName: p.tabName,
          plannerUrl: `https://www.wowhead.com/forever/gear-planner/${p.slug}`,
          placeholder: slots.length === 0,
          slots
        });
      }

      // Preserve Holy Paladin's Dec 9 Pre-Raid BiS set when Wowhead only exposes the Dec 27 Raid BiS planner
      if (specPath === 'paladin/holy/bis-gear' && sets.length === 1 && /raid/i.test(sets[0].tabName)) {
        const prevHoly = prevVerbatim.specs?.['paladin/holy/bis-gear']?.sets?.[0];
        if (prevHoly && prevHoly.slots?.length) {
          sets.push({
            ...prevHoly,
            tabName: 'Pre-Raid BiS (Dec 9 Archive)'
          });
          for (const sl of prevHoly.slots) allItemIds.add(sl[1]);
        }
      }

      const altSlots = extractSlotAlternatives(body, gath);
      for (const rows of Object.values(altSlots)) {
        for (const r of rows) allItemIds.add(Number(r[0]));
      }

      outSpecs[specPath] = { url, updated, sets };
      outAlts[specPath] = { updated, slots: altSlots };
      console.log(`  ✓ ${specPath.padEnd(32)} ${updated} | ${sets.length} sets (${sets.map(s => `${s.tabName}:${s.slots.length}`).join(', ')}) | alts:${Object.values(altSlots).reduce((a, b) => a + b.length, 0)}`);
    }));
    await sleep(250);
  }

  // Determine which items need live tooltips from nether.wowhead.com/forever/tooltip/item/<id>
  const needTips = [];
  for (const id of allItemIds) {
    const hasDec14 = Boolean(dec14Items[String(id)]?.lines?.length);
    const hasOld = Boolean(oldSrcItems[id]?.tt?.html);
    const hasCached = Boolean(existingTips.items?.[String(id)]?.lines?.length);
    const hasDb = itemDbIds.has(id);
    if (missingItemMeta.has(id) || (!hasDec14 && !hasOld && !hasCached) || (!hasDec14 && !hasDb && !hasCached)) {
      needTips.push(id);
    }
  }
  console.log(`\nFetching live Wowhead Forever tooltips for ${needTips.length} items...`);
  const tipsMap = { ...(existingTips.items || {}) };
  let tipOk = 0;
  for (let i = 0; i < needTips.length; i += 8) {
    const batch = needTips.slice(i, i + 8);
    await Promise.all(batch.map(async id => {
      try {
        const r = await fetch(`https://nether.wowhead.com/forever/tooltip/item/${id}?dataEnv=16`, { headers: { 'User-Agent': UA } });
        if (!r.ok) return;
        const j = await r.json();
        if (j && j.name) {
          tipsMap[String(id)] = summarizeTooltip(j);
          tipOk++;
        }
      } catch { /* ignore transient */ }
    }));
  }
  console.log(`Fetched ${tipOk}/${needTips.length} live tooltips.`);

  // Backfill any missing names/icons in outSpecs and outAlts from fetched tipsMap
  for (const sp of Object.values(outSpecs)) {
    for (const s of sp.sets) {
      for (const sl of s.slots) {
        const tip = tipsMap[String(sl[1])];
        if (!tip) continue;
        if (!sl[2] || /^Item #\d+$/.test(sl[2])) sl[2] = tip.name;
        if (!sl[3] && tip.quality) sl[3] = tip.quality;
        if (!sl[4] || sl[4] === 'inv_misc_questionmark') sl[4] = tip.icon || sl[4];
      }
    }
  }
  for (const sp of Object.values(outAlts)) {
    for (const rows of Object.values(sp.slots)) {
      for (const r of rows) {
        const tip = tipsMap[String(r[0])];
        if (!tip) continue;
        if (!r[3] && tip.icon) r[3] = tip.icon;
      }
    }
  }

  const today = new Date().toLocaleDateString('en-CA');
  fs.writeFileSync(OUT_VERBATIM, JSON.stringify({
    collectedAt: today,
    source: 'https://www.wowhead.com/forever/guides/classes',
    specs: outSpecs
  }, null, 2));

  fs.writeFileSync(OUT_ALTS, JSON.stringify({
    collectedAt: today,
    source: 'https://www.wowhead.com/forever/guides/classes',
    specs: outAlts
  }, null, 2));

  fs.writeFileSync(OUT_TIPS, JSON.stringify({
    collectedAt: today,
    source: 'https://nether.wowhead.com/forever/tooltip/item/<id>?dataEnv=16',
    items: tipsMap
  }, null, 2));

  const totalSets = Object.values(outSpecs).reduce((a, b) => a + b.sets.length, 0);
  console.log(`\nWrote ${path.relative(ROOT, OUT_VERBATIM)} (${Object.keys(outSpecs).length} specs, ${totalSets} sets)`);
  console.log(`Wrote ${path.relative(ROOT, OUT_ALTS)}`);
  console.log(`Wrote ${path.relative(ROOT, OUT_TIPS)} (${Object.keys(tipsMap).length} cached tooltips)`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
