/**
 * Turn a nether.wowhead.com tooltip (HTML) into plain tooltip lines in the same
 * shape the in-game ForeverScribe collector records: one string per line, with
 * left/right columns joined by a tab ("Two-Hand\tStaff", "100 - 151 Damage\tSpeed 2.90").
 */
const ENTITIES = { '&nbsp;': ' ', '&#039;': "'", '&apos;': "'", '&amp;': '&', '&quot;': '"', '&lt;': '<', '&gt;': '>' };
const decode = s => s.replace(/&(?:nbsp|#039|apos|amp|quot|lt|gt);/g, m => ENTITIES[m]);

export function netherTooltipLines(html) {
  let s = String(html || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    // drop hidden blocks (e.g. "Sell Price" money, tooltip-only data)
    .replace(/<span[^>]*style="[^"]*display:\s*none[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/<div[^>]*class="[^"]*whtt-sellprice[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
    // a right-aligned cell/column becomes a tab on the same line
    .replace(/<\/td>\s*<th[^>]*>/gi, '\t')
    .replace(/<\/th>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<table[^>]*>/gi, '\n')
    .replace(/<\/(?:tr|table|div|p)>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  s = decode(s);
  return s.split('\n')
    .map(l => l.replace(/[  ]+/g, ' ').replace(/ ?\t ?/g, '\t').trim())
    .filter(l => l && !/^(Dropped by|Drop Chance|Sell Price)/i.test(l));
}
