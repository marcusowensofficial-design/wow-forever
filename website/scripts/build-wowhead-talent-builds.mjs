#!/usr/bin/env node
/**
 * World of Warcraft: Forever - Wowhead Talent Builds Dataset Builder
 *
 * Input:  data/scraped/wowhead-talent-builds-raw.json
 *         (all 28 Wowhead Forever spec talent-builds guides, 9 classes × 3 specs + Feral Tank)
 * Output: js/data/wowhead-talent-builds-data.js  (window.WOW_WOWHEAD_TALENT_BUILDS)
 *
 * Parses every [talent=...] block from Wowhead's guide BBCode along with its
 * exact Wowhead category (PvE Raid, PvE Dungeon, PvP, Leveling, Open World, etc.),
 * build label/tab name, and cleaned Wowhead description (with [spell=...] and [item=...]
 * tags resolved to real ability/item names).
 *
 * Every build is decoded and legality-checked against js/data/talents-data.js
 * (max rank caps, tier gates, prerequisites, and <= 51 points).
 *
 * Usage: node scripts/build-wowhead-talent-builds.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_FILE = path.join(ROOT, 'data', 'scraped', 'wowhead-talent-builds-raw.json');
const OUT_FILE = path.join(ROOT, 'js', 'data', 'wowhead-talent-builds-data.js');

function loadWindow(relPath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  return ctx.window;
}

const RAW = JSON.parse(fs.readFileSync(RAW_FILE, 'utf8'));
const TALENTS = loadWindow('js/data/talents-data.js').WOW_TALENTS_DATA;

// Global fallback spell/item dictionaries merged across all 28 guides
const GLOBAL_SPELLS = {};
const GLOBAL_ITEMS = {};
for (const g of Object.values(RAW.guides)) {
  Object.assign(GLOBAL_SPELLS, g.spells || {});
  Object.assign(GLOBAL_ITEMS, g.items || {});
}

// Also enrich GLOBAL_ITEMS from local item-database-data.js if available
try {
  const itemDb = loadWindow('js/data/item-database-data.js').WOW_ITEM_DATABASE;
  for (const row of itemDb?.rows || []) {
    const id = String(row[0]);
    if (!GLOBAL_ITEMS[id] && row[1]) GLOBAL_ITEMS[id] = row[1];
  }
} catch {}

// Canonical spec ordering per class (matches talents-data.js trees 0, 1, 2)
const CLASS_SPECS = {
  warrior: [
    { specId: 'arms', name: 'Arms', role: 'Melee DPS', tree: 0, guideKeys: ['warrior/arms'] },
    { specId: 'fury', name: 'Fury', role: 'Melee DPS', tree: 1, guideKeys: ['warrior/fury'] },
    { specId: 'protection', name: 'Protection', role: 'Tank', tree: 2, guideKeys: ['warrior/protection'] }
  ],
  paladin: [
    { specId: 'holy', name: 'Holy', role: 'Healer', tree: 0, guideKeys: ['paladin/holy'] },
    { specId: 'protection', name: 'Protection', role: 'Tank', tree: 1, guideKeys: ['paladin/protection'] },
    { specId: 'retribution', name: 'Retribution', role: 'Melee DPS', tree: 2, guideKeys: ['paladin/retribution'] }
  ],
  hunter: [
    { specId: 'beast-mastery', name: 'Beast Mastery', role: 'Ranged DPS', tree: 0, guideKeys: ['hunter/beast-mastery'] },
    { specId: 'marksmanship', name: 'Marksmanship', role: 'Ranged DPS', tree: 1, guideKeys: ['hunter/marksmanship'] },
    { specId: 'survival', name: 'Survival', role: 'Melee / Weaving DPS', tree: 2, guideKeys: ['hunter/survival'] }
  ],
  rogue: [
    { specId: 'assassination', name: 'Assassination', role: 'Melee DPS', tree: 0, guideKeys: ['rogue/assassination'] },
    { specId: 'combat', name: 'Combat', role: 'Melee DPS', tree: 1, guideKeys: ['rogue/combat'] },
    { specId: 'subtlety', name: 'Subtlety', role: 'Melee DPS', tree: 2, guideKeys: ['rogue/subtlety'] }
  ],
  priest: [
    { specId: 'discipline', name: 'Discipline', role: 'Healer', tree: 0, guideKeys: ['priest/discipline'] },
    { specId: 'holy', name: 'Holy', role: 'Healer', tree: 1, guideKeys: ['priest/holy'] },
    { specId: 'shadow', name: 'Shadow', role: 'Ranged DPS', tree: 2, guideKeys: ['priest/shadow'] }
  ],
  shaman: [
    { specId: 'elemental', name: 'Elemental', role: 'Ranged DPS', tree: 0, guideKeys: ['shaman/elemental'] },
    { specId: 'enhancement', name: 'Enhancement', role: 'Melee DPS', tree: 1, guideKeys: ['shaman/enhancement'] },
    { specId: 'restoration', name: 'Restoration', role: 'Healer', tree: 2, guideKeys: ['shaman/restoration'] }
  ],
  mage: [
    { specId: 'arcane', name: 'Arcane', role: 'Ranged DPS', tree: 0, guideKeys: ['mage/arcane'] },
    { specId: 'fire', name: 'Fire', role: 'Ranged DPS', tree: 1, guideKeys: ['mage/fire'] },
    { specId: 'frost', name: 'Frost', role: 'Ranged DPS', tree: 2, guideKeys: ['mage/frost'] }
  ],
  warlock: [
    { specId: 'affliction', name: 'Affliction', role: 'Ranged DPS', tree: 0, guideKeys: ['warlock/affliction'] },
    { specId: 'demonology', name: 'Demonology', role: 'Ranged DPS', tree: 1, guideKeys: ['warlock/demonology'] },
    { specId: 'destruction', name: 'Destruction', role: 'Ranged DPS', tree: 2, guideKeys: ['warlock/destruction'] }
  ],
  druid: [
    { specId: 'balance', name: 'Balance', role: 'Ranged DPS', tree: 0, guideKeys: ['druid/balance'] },
    { specId: 'feral', name: 'Feral', role: 'Melee DPS / Tank', tree: 1, guideKeys: ['druid/feral', 'druid/feral-tank'] },
    { specId: 'restoration', name: 'Restoration', role: 'Healer', tree: 2, guideKeys: ['druid/restoration'] }
  ]
};

/**
 * Clean Wowhead BBCode into concise, readable prose with spell/item names resolved.
 */
function cleanBBCode(rawText, spells, items) {
  if (!rawText) return '';
  let s = rawText;

  // Remove embedded blocks that aren't prose
  s = s.replace(/\[talent=[^\]]+\]/gi, '');
  s = s.replace(/\[img[^\]]*\][\s\S]*?\[\/img\]/gi, '');
  s = s.replace(/\[img[^\]]*\]/gi, '');
  s = s.replace(/\[icon[^\]]*\][\s\S]*?\[\/icon\]/gi, '');
  s = s.replace(/\[icon[^\]]*\]/gi, '');
  s = s.replace(/\[nav\][\s\S]*?\[\/nav\]/gi, '');
  s = s.replace(/\[table[^\]]*\][\s\S]*?\[\/table\]/gi, '');
  s = s.replace(/\[h[1-6][^\]]*\][\s\S]*?\[\/h[1-6]\]/gi, '');
  s = s.replace(/\[toc\]/gi, '');
  s = s.replace(/\[pad\]/gi, '\n');
  s = s.replace(/\[hr\]/gi, '\n');

  // Resolve [spell=ID ...] and [item=ID ...] and [guide=ID]
  s = s.replace(/\[spell=(\d+)[^\]]*\]/gi, (_, id) => spells[id] || GLOBAL_SPELLS[id] || 'this ability');
  s = s.replace(/\[item=(\d+)[^\]]*\]/gi, (_, id) => items[id] || GLOBAL_ITEMS[id] || 'this item');
  s = s.replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, '$1');
  s = s.replace(/\[guide=\d+[^\]]*\]/gi, 'the companion Wowhead guide');

  // Convert list items to readable bullets / inline sentences
  s = s.replace(/\[li\]\s*/gi, '• ');
  s = s.replace(/\[\/li\]/gi, '\n');
  s = s.replace(/\[\/?(?:ul|ol|b|i|u|s|center|quote|wrapper|color|size|spoiler|div|span|small|big|code|tab|tabs)[^\]]*\]/gi, '');

  // Clean stray BBCode tags if any remain
  s = s.replace(/\[[a-z0-9_-]+(?:=[^\]]*)?\]/gi, '');
  s = s.replace(/\[\/[a-z0-9_-]+\]/gi, '');

  // Normalize whitespace and paragraphs
  s = s.replace(/\r\n/g, '\n');
  s = s.replace(/[ \t]+/g, ' ');
  s = s.replace(/ *\n */g, '\n');
  s = s.replace(/\n{3,}/g, '\n\n');
  s = s.replace(/\s+([.,;:!?])/g, '$1');
  return s.trim();
}

/**
 * Trim description cleanly to ~1-3 readable paragraphs (max ~520 chars) without mid-sentence truncation.
 */
function summarizeDescription(text, maxChars = 540) {
  if (!text) return '';
  const paragraphs = text
    .split(/\n{2,}/)
    .map(p => p.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(p => p.length > 15 && !/^click here|^see also|^for more information/i.test(p));

  if (!paragraphs.length) return text.replace(/\s+/g, ' ').trim().slice(0, maxChars);

  let out = '';
  for (const p of paragraphs) {
    if (!out) {
      out = p;
    } else if ((out.length + 2 + p.length) <= maxChars) {
      out += '\n\n' + p;
    } else {
      break;
    }
  }

  if (out.length > maxChars) {
    // Trim cleanly at sentence boundary
    const slice = out.slice(0, maxChars);
    const lastPeriod = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
    if (lastPeriod > maxChars * 0.5) {
      out = slice.slice(0, lastPeriod + 1).trim();
    } else {
      const lastSpace = slice.lastIndexOf(' ');
      out = (lastSpace > 0 ? slice.slice(0, lastSpace) : slice).trim() + '…';
    }
  }
  return out;
}

/**
 * Classify a Wowhead build into a normalized badge category from its heading/tab context.
 */
function classifyCategory(h2, h3, tabName) {
  const combined = `${h2 || ''} ${h3 || ''} ${tabName || ''}`.toLowerCase();
  if (/\bpvp\b|arena|battleground/.test(combined)) return 'PvP';
  if (/leveling/.test(combined) && !/raid|dungeon/.test(combined)) return 'Leveling';
  if (/aoe\s*farm|solo/.test(combined)) return 'Solo / Farm';
  if (/open\s*world|openworld/.test(combined)) return 'Open World';
  if (/raid/.test(combined) && /dungeon/.test(combined)) return 'Raid & Dungeon';
  if (/dungeon/.test(combined)) return 'Dungeon';
  if (/raid/.test(combined)) return 'Raid';
  if (/hybrid\s*tank|tank/.test(combined)) return 'Tank';
  if (/pve/.test(combined)) return 'PvE';
  return 'PvE';
}

/**
 * Clean a Wowhead heading like "Best Arms Warrior PVE Build" -> "PvE Raid Build"
 */
function simplifyHeading(h2Text, h2Toc) {
  const raw = (h2Text || h2Toc || '').trim();
  // Strip leading "Best <Spec> <Class> " prefix
  let clean = raw
    .replace(/^Best\s+/i, '')
    .replace(/^(?:Arms|Fury|Protection|Holy|Retribution|Beast Mastery|Marksmanship|Survival|Assassination|Combat|Subtlety|Discipline|Shadow|Elemental|Enhancement|Restoration|Arcane|Fire|Frost|Affliction|Demonology|Destruction|Balance|Feral)\s+/i, '')
    .replace(/^(?:Warrior|Paladin|Hunter|Rogue|Priest|Shaman|Mage|Warlock|Druid)\s+/i, '')
    .replace(/^Tank\s+/i, '')
    .trim();
  clean = clean.replace(/\bPVE\b/g, 'PvE').replace(/\bPVP\b/g, 'PvP').replace(/Builds$/i, 'Build');
  return clean || h2Toc || raw;
}

/**
 * Extract all [talent=...] entries from a single Wowhead guide with exact context,
 * Wowhead label, category, and Wowhead description.
 */
function parseGuide(guideKey, g) {
  const markup = g.markup || '';
  const spells = g.spells || {};
  const items = g.items || {};
  const isFeralTank = guideKey === 'druid/feral-tank';

  // Tokenize structural markers + [talent=...] positions across the guide
  const tokenRe = /\[h([23])([^\]]*)\]([\s\S]*?)\[\/h\1\]|\[tabs\b([^\]]*)\]|\[\/tabs\]|\[tab\b([^\]]*)\]|\[\/tab\]|\[hr\]|\[talent=([^\]]+)\]/gi;
  const tokens = [];
  let m;
  while ((m = tokenRe.exec(markup)) !== null) {
    if (m[1]) {
      const toc = m[2].match(/toc=(?:"([^"]+)"|'([^']+)'|([^\s\]]+))/i);
      const text = m[3].replace(/\[[^\]]+\]/g, '').trim();
      tokens.push({
        type: m[1] === '2' ? 'h2' : 'h3',
        toc: toc ? (toc[1] || toc[2] || toc[3]) : '',
        text,
        start: m.index,
        end: m.index + m[0].length
      });
    } else if (/^\[tabs\b/i.test(m[0])) {
      tokens.push({ type: 'tabs_open', start: m.index, end: m.index + m[0].length });
    } else if (/^\[\/tabs\]$/i.test(m[0])) {
      tokens.push({ type: 'tabs_close', start: m.index, end: m.index + m[0].length });
    } else if (/^\[tab\b/i.test(m[0])) {
      const nm = m[5].match(/name=(?:"([^"]+)"|'([^']+)'|([^\s\]]+))/i);
      const tabName = nm ? (nm[1] || nm[2] || nm[3]).trim() : '';
      tokens.push({ type: 'tab_open', name: tabName, start: m.index, end: m.index + m[0].length });
    } else if (/^\[\/tab\]$/i.test(m[0])) {
      tokens.push({ type: 'tab_close', start: m.index, end: m.index + m[0].length });
    } else if (/^\[hr\]$/i.test(m[0])) {
      tokens.push({ type: 'hr', start: m.index, end: m.index + m[0].length });
    } else if (m[6]) {
      tokens.push({ type: 'talent', rawTag: m[6], start: m.index, end: m.index + m[0].length });
    }
  }

  let curH2 = null;
  let curH3 = null;
  let curTab = null;
  const entries = [];

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.type === 'h2') {
      curH2 = tok;
      curH3 = null;
    } else if (tok.type === 'h3') {
      curH3 = tok;
    } else if (tok.type === 'tab_open') {
      curTab = tok;
      // Reset h3 inside a new tab
      curH3 = null;
    } else if (tok.type === 'tab_close' || tok.type === 'tabs_close') {
      curTab = null;
      curH3 = null;
    } else if (tok.type === 'talent') {
      // Determine text region belonging to this talent build:
      // Find previous boundary (tab_open, h3, h2, hr, or previous talent)
      let prevEnd = 0;
      let prevType = '';
      for (let j = i - 1; j >= 0; j--) {
        if (['tab_open', 'h3', 'h2', 'hr', 'talent'].includes(tokens[j].type)) {
          prevEnd = tokens[j].end;
          prevType = tokens[j].type;
          break;
        }
      }
      // Find next boundary (tab_close, tab_open, tabs_close, h3, h2, hr, or next talent)
      let nextStart = markup.length;
      for (let j = i + 1; j < tokens.length; j++) {
        if (['tab_close', 'tab_open', 'tabs_close', 'h3', 'h2', 'hr', 'talent'].includes(tokens[j].type)) {
          nextStart = tokens[j].start;
          break;
        }
      }

      const rawBeforeText = markup.slice(prevEnd, tok.start);
      // If the previous boundary was another [talent=...], text right after it belongs to the PREVIOUS build
      const beforeText = prevType === 'talent' ? '' : rawBeforeText;
      const afterText = markup.slice(tok.end, nextStart);

      // Check for an inline [b]Label[/b] directly preceding the talent tag (e.g. Enhancement Shaman PvP: Control / Sustain)
      const inlineBold = rawBeforeText.match(/\[b\]([^[\]]{2,45})\[\/b\]\s*(?:\[quote[^\]]*\]\s*)?$/i)?.[1]?.trim() || '';

      // Gather prose from afterText primarily, plus beforeText if inside the same heading/tab
      const cleanAfter = cleanBBCode(afterText, spells, items);
      const cleanBefore = cleanBBCode(beforeText, spells, items);

      // Also check parent section intro if both cleanAfter & cleanBefore are very short (e.g., Enhancement PvP Control/Sustain, or tabs whose prose precedes [tabs])
      let sectionIntro = '';
      if (cleanAfter.length < 30 && cleanBefore.length < 30 && curH2) {
        const afterH2 = markup.slice(curH2.end, tok.start);
        const firstCut = [afterH2.indexOf('[talent='), afterH2.indexOf('[tabs')].filter(idx => idx >= 0);
        const cutIdx = firstCut.length ? Math.min(...firstCut) : afterH2.length;
        sectionIntro = cleanBBCode(afterH2.slice(0, cutIdx), spells, items);
      }

      // If this is inside a tab and cleanAfter & cleanBefore are sparse, check text right after the tab group? Usually tab content has description.
      let combinedDesc;
      if (cleanAfter.length >= 40) {
        // If cleanBefore is also substantive (like Balance Druid Core build or Enhancement Raid), include before if short
        if (cleanBefore.length >= 40 && !inlineBold) {
          combinedDesc = `${cleanBefore}\n\n${cleanAfter}`;
        } else {
          combinedDesc = cleanAfter;
        }
      } else if (cleanBefore.length >= 40) {
        combinedDesc = cleanBefore;
      } else {
        combinedDesc = [sectionIntro, cleanBefore, cleanAfter].filter(Boolean).join('\n\n');
      }

      // Build Wowhead's exact label
      const h2Short = simplifyHeading(curH2?.text, curH2?.toc);
      const h3Text = (curH3?.text || '').replace(/^["']|["']$/g, '').trim();
      const tabText = (curTab?.name || '').trim();
      const isGenericH3 = /^(which build|fire or shadow|dungeon tips|talent choices)/i.test(h3Text);

      const category = classifyCategory(curH2?.text || curH2?.toc, isGenericH3 ? '' : h3Text, tabText);

      let label;
      if (tabText) {
        // Special handling for mage/frost where tab IS the main label ("Best Raid Boss Build", etc.)
        if (/^Best\s+/i.test(tabText)) {
          label = tabText.replace(/^Best\s+/i, '').replace(/\bPvP Boss Build\b/i, 'PvP Build').trim();
        } else if (h3Text && !isGenericH3 && h3Text.toLowerCase() !== tabText.toLowerCase()) {
          label = h3Text;
        } else {
          // Combine category + tab name unless tab name already contains the category
          const catPrefix = category === 'Raid & Dungeon' ? 'PvE' : category;
          if (tabText.toLowerCase().includes(catPrefix.toLowerCase()) || (category === 'PvP' && /pvp/i.test(tabText))) {
            label = tabText;
          } else {
            label = `${catPrefix}: ${tabText}`;
          }
        }
      } else if (h3Text && !isGenericH3) {
        const catPrefix = category === 'Raid & Dungeon' ? 'PvE' : category;
        if (h3Text.toLowerCase().includes(catPrefix.toLowerCase())) {
          label = h3Text;
        } else {
          label = `${catPrefix}: ${h3Text}`;
        }
      } else if (inlineBold) {
        label = `${category}: ${inlineBold} Build`;
      } else {
        label = h2Short || `${category} Build`;
      }

      // Clean up Feral Tank prefix so it's crystal clear vs Feral DPS
      if (isFeralTank) {
        label = `Tank — ${label}`;
      }

      // Clean casing quirks from Wowhead authors (e.g. "Fury-prot" -> "Fury-Prot", "Cat-Concious" -> "Cat-Conscious")
      label = label
        .replace(/\bFury-prot\b/g, 'Fury-Prot')
        .replace(/\bCat-Concious\b/g, 'Cat-Conscious')
        .replace(/\bPVE\b/g, 'PvE')
        .replace(/\bPVP\b/g, 'PvP')
        .replace(/\bAOE\b/g, 'AoE')
        .replace(/\s+/g, ' ')
        .trim();

      entries.push({
        guideKey,
        guideUrl: g.url,
        guideTitle: g.title,
        rawTag: tok.rawTag,
        h2: curH2?.text || '',
        h3: isGenericH3 ? '' : h3Text,
        tab: tabText,
        inlineBold,
        category,
        label,
        description: summarizeDescription(combinedDesc)
      });
    }
  }

  // Disambiguate any duplicate labels within the same guide (e.g., Warrior Prot Dungeon x2, Warrior Fury Raid x2)
  const labelCounts = {};
  for (const e of entries) {
    labelCounts[e.label] = (labelCounts[e.label] || 0) + 1;
  }
  const seenIdx = {};
  for (const e of entries) {
    if (labelCounts[e.label] > 1) {
      seenIdx[e.label] = (seenIdx[e.label] || 0) + 1;
      const n = seenIdx[e.label];
      // Check descriptive cues for clean disambiguation
      const dl = e.description.toLowerCase();
      if (/two handed fury|two-handed fury/.test(dl)) {
        e.label = `${e.label} (Two-Handed)`;
      } else if (/dual wield|core talents.*death wish.*bloodthirst/.test(dl) && e.guideKey === 'warrior/fury') {
        e.label = `${e.label} (Dual-Wield)`;
      } else if (/sweeping strikes/.test(dl) && /cleave/.test(dl)) {
        e.label = `${e.label} (Sweeping Strikes Cleave)`;
      } else if (/deep protection/.test(dl)) {
        e.label = `${e.label} (Deep Protection)`;
      } else {
        e.label = `${e.label} (#${n})`;
      }
    }
  }

  // Special clarity for Balance Druid's 44-point flex core build
  for (const e of entries) {
    if (e.guideKey === 'druid/balance' && !e.h3 && e.category === 'Raid & Dungeon') {
      e.label = 'PvE Raid & Dungeon: Core Build (44 pts + 7 Flex)';
    }
  }

  return entries;
}

/**
 * Decode a Wowhead talent tag against js/data/talents-data.js and validate legality.
 */
function decodeAndValidate(cls, rawTag) {
  const cData = TALENTS[cls];
  if (!cData) throw new Error(`Unknown class ${cls}`);
  const codePart = (rawTag.split('/')[1] || rawTag).split('_')[0];
  const digits = codePart.replace(/^(?:v2|v[a-z]{5})/i, '');

  const pts = {};
  const errors = [];
  digits.split('-').forEach((part, treeIdx) => {
    const list = cData.talents
      .filter(t => t.tree === treeIdx)
      .sort((a, b) => a.row - b.row || a.col - b.col);
    if (part.length > list.length) errors.push(`tree ${treeIdx} len ${part.length} > ${list.length}`);
    [...part].forEach((ch, i) => {
      const v = Number(ch);
      if (!v || !list[i]) return;
      const t = list[i];
      if (v > t.maxRank) errors.push(`${t.name} ${v}/${t.maxRank}`);
      pts[t.id] = v;
    });
  });

  const byId = Object.fromEntries(cData.talents.map(t => [t.id, t]));
  let totalPoints = 0;
  for (const [id, v] of Object.entries(pts)) {
    totalPoints += v;
    const t = byId[id];
    const below = cData.talents
      .filter(o => o.tree === t.tree && o.row < t.row)
      .reduce((a, o) => a + (pts[o.id] || 0), 0);
    if (below < 5 * (t.row - 1)) errors.push(`${t.name} tier gate (${below} < ${5 * (t.row - 1)})`);
    if (t.req && (pts[t.req] || 0) < byId[t.req].maxRank) errors.push(`${t.name} needs ${byId[t.req].name}`);
  }
  if (totalPoints > 51) errors.push(`Exceeds 51 points (${totalPoints})`);
  if (errors.length) {
    throw new Error(`Illegal build for ${cls} (${digits}): ${errors.join('; ')}`);
  }

  // Name-keyed talents dictionary (survives ID changes in talents-data.js)
  const talents = {};
  cData.talents
    .filter(t => pts[t.id])
    .sort((a, b) => a.tree - b.tree || a.row - b.row || a.col - b.col)
    .forEach(t => { talents[t.name] = pts[t.id]; });

  const split = [0, 1, 2].map(treeIdx =>
    cData.talents.filter(t => t.tree === treeIdx).reduce((a, t) => a + (pts[t.id] || 0), 0)
  );

  const primaryTree = split.indexOf(Math.max(...split));
  const keyTalents = cData.talents
    .filter(t => t.tree === primaryTree && pts[t.id] && t.row >= 5)
    .sort((a, b) => b.row - a.row || a.col - b.col)
    .slice(0, 4)
    .map(t => t.name);

  return {
    digits,
    totalPoints,
    split,
    talents,
    keyTalents,
    wowheadCalcUrl: `https://www.wowhead.com/forever/talent-calc/${cls}/vgakgd${digits}_t0`
  };
}

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const outputClasses = {};
let grandTotalBuilds = 0;

for (const [cls, specDefs] of Object.entries(CLASS_SPECS)) {
  outputClasses[cls] = specDefs.map(spec => {
    const builds = [];
    const usedIds = new Set();

    for (const guideKey of spec.guideKeys) {
      const g = RAW.guides[guideKey];
      if (!g) throw new Error(`Missing raw guide ${guideKey}`);
      const parsed = parseGuide(guideKey, g);

      for (const entry of parsed) {
        const decoded = decodeAndValidate(cls, entry.rawTag);
        let baseId = `wh-${cls}-${spec.specId}-${slugify(entry.label)}`;
        let id = baseId;
        let suffix = 2;
        while (usedIds.has(id)) {
          id = `${baseId}-${suffix++}`;
        }
        usedIds.add(id);

        // Skip exact duplicate only when druid/feral-tank repeats the exact Hybrid Tank build already in druid/feral
        if (guideKey === 'druid/feral-tank' && builds.some(b => b.digits === decoded.digits)) {
          continue;
        }

        const desc = entry.description || `Wowhead's recommended ${spec.name} ${entry.label} (${decoded.split.join('/')}).`;

        builds.push({
          id,
          label: entry.label,
          category: entry.category,
          description: desc,
          totalPoints: decoded.totalPoints,
          split: decoded.split,
          keyTalents: decoded.keyTalents,
          talents: decoded.talents,
          guideUrl: entry.guideUrl,
          wowheadCalcUrl: decoded.wowheadCalcUrl,
          digits: decoded.digits
        });
      }
    }

    // Remove internal `digits` helper before serializing
    const cleanBuilds = builds.map(({ digits: _digits, ...rest }) => rest);
    grandTotalBuilds += cleanBuilds.length;

    return {
      specId: spec.specId,
      name: spec.name,
      role: spec.role,
      tree: spec.tree,
      guideUrl: RAW.guides[spec.guideKeys[0]].url,
      builds: cleanBuilds
    };
  });
}

const payload = {
  meta: {
    collectedAt: RAW.collectedAt,
    sourceName: 'Wowhead',
    sourceUrl: 'https://www.wowhead.com/forever/guides',
    credit: 'Talent builds, labels, and build descriptions credited to Wowhead WoW: Forever Class Guides.',
    guideCount: Object.keys(RAW.guides).length,
    totalBuilds: grandTotalBuilds
  },
  classes: outputClasses
};

const header = `/**
 * World of Warcraft: Forever - Wowhead Talent Builds (All Classes & Specs).
 * GENERATED by scripts/build-wowhead-talent-builds.mjs from data/scraped/wowhead-talent-builds-raw.json.
 * Collected ${RAW.collectedAt} from Wowhead WoW: Forever Talent Build Guides (${grandTotalBuilds} builds across ${Object.keys(RAW.guides).length} spec guides).
 * Talents are keyed by name and resolved against WOW_TALENTS_DATA at runtime. Do not edit by hand.
 */
`;

const body = `if (typeof window !== 'undefined') {
  window.WOW_WOWHEAD_TALENT_BUILDS = ${JSON.stringify(payload, null, 2).replace(/\n/g, '\n  ')};
}
`;

fs.writeFileSync(OUT_FILE, header + body, 'utf8');

console.log(`Generated ${path.relative(ROOT, OUT_FILE)} with ${grandTotalBuilds} verified Wowhead builds:\n`);
for (const [cls, specs] of Object.entries(outputClasses)) {
  const clsTotal = specs.reduce((a, s) => a + s.builds.length, 0);
  console.log(`[${cls.toUpperCase()}] (${clsTotal} builds)`);
  for (const s of specs) {
    console.log(`  ${s.name} (${s.builds.length}):`);
    for (const b of s.builds) {
      const descPreview = b.description.replace(/\s+/g, ' ').slice(0, 95);
      console.log(`    - [${b.category}] ${b.label} (${b.split.join('/')}, ${b.totalPoints}p) | ${descPreview}${b.description.length > 95 ? '…' : ''}`);
    }
  }
}
