/**
 * World of Warcraft: Forever - Shared Utility Functions
 */

function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Converts **bold** and *italic* markers in text that has ALREADY been passed through escapeHtml.
 * A "*" followed by a space (a list bullet) is left alone, and so are asterisks inside words.
 */
function formatInlineEmphasis(escaped) {
  if (!escaped) return '';
  return String(escaped)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^\w*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![\w*])/g, '$1<em>$2</em>');
}

/**
 * Universal clipboard copy with modern API and fallback support
 */
function copyTextToClipboard(text, onSuccess, onError) {
  if (!text) {
    const err = new Error('No text to copy');
    if (onError) onError(err);
    return Promise.reject(err);
  }
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
      .then(() => {
        if (onSuccess) onSuccess();
      })
      .catch((_err) => {
        return fallbackCopy(text, onSuccess, onError);
      });
  } else {
    return fallbackCopy(text, onSuccess, onError);
  }
}

function fallbackCopy(text, onSuccess, onError) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(ta);
    if (successful) {
      if (onSuccess) onSuccess();
      return Promise.resolve();
    } else {
      const err = new Error('execCommand copy returned false');
      if (onError) onError(err);
      return Promise.reject(err);
    }
  } catch (err) {
    if (onError) onError(err);
    return Promise.reject(err);
  }
}

/**
 * Non-blocking in-app toast notification
 */
function showToast(message, type = 'info', duration = 3000) {
  if (typeof document === 'undefined') return;
  let container = document.getElementById('wow-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'wow-toast-container';
    container.className = 'wow-toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `wow-toast-item toast-${type}`;
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : type === 'warning' ? '⚠️' : '⚡';
  toast.innerHTML = `<span class="wow-toast-icon">${icon}</span><span class="wow-toast-msg">${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });

  setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, duration);
}

function positionTooltip(event, tooltip) {
  if (!tooltip || !event) return;
  const padding = 16;
  const ttWidth = tooltip.offsetWidth || 340;
  const ttHeight = tooltip.offsetHeight || 220;

  let left = event.clientX + 16;
  let top = event.clientY + 16;

  if (left + ttWidth > window.innerWidth - padding) {
    left = Math.max(padding, event.clientX - ttWidth - 16);
  }
  if (top + ttHeight > window.innerHeight - padding) {
    top = Math.max(padding, event.clientY - ttHeight - 16);
  }

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

const RICH_Q_COLORS = { 0: '#9d9d9d', 1: '#ffffff', 2: '#1eff00', 3: '#0070dd', 4: '#a335ee', 5: '#ff8000' };

function formatSellPriceLine(line) {
  const m = String(line).match(/^Sell Price:\s*(\d+)\s+(\d+)\s+(\d+)$/i);
  if (m) {
    return `Sell Price: <span style="color:#facc15;">${m[1]}g</span> <span style="color:#e2e8f0;">${m[2]}s</span> <span style="color:#fb923c;">${m[3]}c</span>`;
  }
  return escapeHtml(line);
}

function buildRichItemTooltipHtml(item) {
  if (!item) return '';
  const qColor = RICH_Q_COLORS[item.quality] || '#a335ee';
  const rawIcon = String(item.icon || 'inv_misc_orb_05').replace(/\.(jpg|png|webp)$/i, '');
  const iconSrc = /^https?:\/\//i.test(rawIcon)
    ? rawIcon
    : `https://wow.zamimg.com/images/wow/icons/medium/${rawIcon}.jpg`;
  const lines = Array.isArray(item.lines) ? item.lines : [];

  let bodyHtml = '';
  if (lines.length > 0) {
    bodyHtml = `<div class="wow-tip-lines" style="border-top:1px solid rgba(255,255,255,0.1);padding-top:0.4rem;">`;
    for (const rawLine of lines) {
      const t = String(rawLine || '').trim();
      if (!t || t === item.name || t.startsWith('Item Level')) continue;
      if (t.includes('\t')) {
        const [left, right] = t.split('\t');
        bodyHtml += `<div class="wow-tip-type-row"><span>${escapeHtml(left)}</span><span>${escapeHtml(right)}</span></div>`;
      } else if (/^(Binds when|Quest Item|Unique)/i.test(t)) {
        bodyHtml += `<div class="wow-tip-bind">${escapeHtml(t)}</div>`;
      } else if (/^\([\d.]+\s+damage per second\)$/i.test(t)) {
        bodyHtml += `<div class="wow-tip-dps">${escapeHtml(t)}</div>`;
      } else if (/^(Equip:|Use:|Chance on hit:)/i.test(t)) {
        bodyHtml += `<div class="wow-tip-equip">${escapeHtml(t)}</div>`;
      } else if (/^\(\d+\)\s*Set\s*:/i.test(t)) {
        bodyHtml += `<div class="wow-tip-equip" style="margin-top:0.18rem;">${escapeHtml(t)}</div>`;
      } else if (/\(\d+\/\d+\)$/.test(t)) {
        bodyHtml += `<div style="color:#fde047;font-weight:700;font-size:0.8rem;margin-top:0.45rem;">${escapeHtml(t)}</div>`;
      } else if (/^Requires Level|^Classes:/i.test(t)) {
        bodyHtml += `<div style="color:#e2e8f0;font-size:0.79rem;margin:0.15rem 0;">${escapeHtml(t)}</div>`;
      } else if (/^Durability\s/i.test(t)) {
        bodyHtml += `<div style="color:#94a3b8;font-size:0.76rem;margin-top:0.15rem;">${escapeHtml(t)}</div>`;
      } else if (/^Sell Price:/i.test(t)) {
        bodyHtml += `<div style="color:#94a3b8;font-size:0.75rem;margin-top:0.28rem;">${formatSellPriceLine(t)}</div>`;
      } else if (/^\+\d+/.test(t) || /^\d+\s+(Armor|Block)/i.test(t)) {
        bodyHtml += `<div style="color:#ffffff;font-size:0.82rem;font-weight:500;">${escapeHtml(t)}</div>`;
      } else {
        bodyHtml += `<div style="color:#cbd5e1;font-size:0.79rem;">${escapeHtml(t)}</div>`;
      }
    }
    bodyHtml += `</div>`;
  } else if (item.stats) {
    bodyHtml = `<div style="border-top:1px solid rgba(255,255,255,0.1);padding-top:0.4rem;color:#4ade80;font-size:0.82rem;line-height:1.45;">${escapeHtml(item.stats)}</div>`;
  }

  const footerParts = [];
  if (item.source) footerParts.push(`📍 ${escapeHtml(item.source)}`);
  if (item.costLabel) footerParts.push(`🪙 ${escapeHtml(item.costLabel)}`);
  if (item.extraNote) footerParts.push(escapeHtml(item.extraNote));
  const footerHtml = footerParts.length
    ? `<div class="wow-tip-source" style="margin-top:0.45rem;padding-top:0.35rem;border-top:1px dashed rgba(255,255,255,0.12);font-size:0.74rem;color:#93c5fd;">${footerParts.join('<br>')}</div>`
    : '';

  return `
    <div style="display:flex;align-items:flex-start;gap:0.6rem;margin-bottom:0.4rem;">
      <img src="${escapeHtml(iconSrc)}" alt="" width="36" height="36"
           style="border-radius:5px;border:1.5px solid ${qColor};background:#0f172a;flex-shrink:0;"
           onerror="this.src='https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg'">
      <div style="min-width:0;flex:1;">
        <div style="color:${qColor};font-weight:700;font-size:0.95rem;line-height:1.25;">${escapeHtml(item.name)}</div>
        <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-top:0.15rem;">
          ${item.ilvl ? `<span style="color:#facc15;font-size:0.75rem;font-weight:600;">Item Level ${escapeHtml(item.ilvl)}</span>` : ''}
          ${item.slot ? `<span style="color:#94a3b8;font-size:0.73rem;">${escapeHtml(item.slot)}</span>` : ''}
          ${item.buffedDec14 ? '<span style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:0.02rem 0.3rem;border-radius:3px;font-size:0.62rem;font-weight:800;">▲ DEC 14 BUFF</span>' : ''}
        </div>
      </div>
    </div>
    ${bodyHtml}
    ${footerHtml}
  `;
}

function getTooltipEventCoords(event) {
  if (event && typeof event.clientX === 'number' && (event.clientX || event.clientY)) return event;
  const rect = event?.currentTarget?.getBoundingClientRect?.() || event?.target?.getBoundingClientRect?.();
  if (rect) return { clientX: rect.right, clientY: rect.top };
  return { clientX: 200, clientY: 200 };
}

function showRichItemTooltip(event, item) {
  if (typeof document === 'undefined' || !item) return;
  let tooltip = document.getElementById('wow-item-tooltip');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'wow-item-tooltip';
    tooltip.className = 'wow-floating-tooltip';
    document.body.appendChild(tooltip);
  }
  tooltip.innerHTML = buildRichItemTooltipHtml(item);
  tooltip.removeAttribute('hidden');
  tooltip.style.display = 'block';
  tooltip.style.opacity = '1';
  tooltip.style.pointerEvents = 'none';
  tooltip.style.zIndex = '9999999';
  positionTooltip(getTooltipEventCoords(event), tooltip);
}

function moveRichItemTooltip(event) {
  if (typeof document === 'undefined') return;
  const tooltip = document.getElementById('wow-item-tooltip');
  if (tooltip && tooltip.style.display === 'block') {
    positionTooltip(getTooltipEventCoords(event), tooltip);
  }
}

function hideRichItemTooltip() {
  if (typeof document === 'undefined') return;
  const tooltip = document.getElementById('wow-item-tooltip');
  if (tooltip) {
    tooltip.setAttribute('hidden', '');
    tooltip.style.display = 'none';
    tooltip.style.opacity = '0';
  }
}

if (typeof window !== 'undefined') {
  window.escapeHtml = escapeHtml;
  window.formatInlineEmphasis = formatInlineEmphasis;
  window.copyTextToClipboard = copyTextToClipboard;
  window.showToast = showToast;
  window.positionTooltip = positionTooltip;
  window.showRichItemTooltip = showRichItemTooltip;
  window.moveRichItemTooltip = moveRichItemTooltip;
  window.hideRichItemTooltip = hideRichItemTooltip;

  // Universal image error fallback for WoW icon CDNs with contextual material placeholder resolution
  window.addEventListener('error', (event) => {
    if (event.target && event.target.tagName === 'IMG') {
      const img = event.target;
      // Never swap full-width editorial charts/screenshots into 36x36 WoW item icons
      if (img.closest && img.closest('.guide-figure, .na-figure, figure')) return;
      const cdnBase = 'https://wow.zamimg.com/images/wow/icons/medium/';
      const fallback = `${cdnBase}inv_misc_questionmark.jpg`;

      // 1. Attempt smart material placeholder resolution before showing red question mark
      if (!img.dataset.hasFailedPlaceholder) {
        img.dataset.hasFailedPlaceholder = 'true';
        const label = (img.alt || img.title || img.dataset.recipeName || img.dataset.itemName || img.parentElement?.dataset?.itemName || '').toLowerCase();
        let placeholder = null;

        if (label.includes('star wood')) placeholder = 'inv_tradeskillitem_03';
        else if (label.includes('wood') || label.includes('log') || label.includes('lumber') || label.includes('timber')) placeholder = 'inv_tradeskillitem_01';
        else if (label.includes('thread') || label.includes('string') || label.includes('cord') || label.includes('twine') || label.includes('yarn') || label.includes('spool') || label.includes('fiber')) placeholder = 'inv_fabric_linen_03';
        else if (label.includes('cloth') || label.includes('linen') || label.includes('fabric')) placeholder = 'inv_fabric_linen_01';
        else if (label.includes('leather') || label.includes('hide') || label.includes('pelt') || label.includes('fur')) placeholder = 'inv_misc_leatherscrap_01';
        else if (label.includes('tin bar')) placeholder = 'inv_ingot_05';
        else if (label.includes('bar') || label.includes('ingot')) placeholder = 'inv_ingot_01';
        else if (label.includes('ore') || label.includes('nugget')) placeholder = 'inv_ore_copper_01';
        else if (label.includes('stone') || label.includes('rock')) placeholder = 'inv_stone_01';
        else if (label.includes('herb') || label.includes('leaf') || label.includes('blossom') || label.includes('weed') || label.includes('root') || label.includes('kelp')) placeholder = 'inv_misc_herb_01';
        else if (label.includes('potion') || label.includes('elixir') || label.includes('flask') || label.includes('vial')) placeholder = 'inv_potion_51';
        else if (label.includes('dust') || label.includes('powder') || label.includes('sand')) placeholder = 'inv_misc_dust_01';
        else if (label.includes('meat') || label.includes('flank') || label.includes('rib') || label.includes('steak') || label.includes('flesh')) placeholder = 'inv_misc_food_14';
        else if (label.includes('fish') || label.includes('salmon') || label.includes('trout') || label.includes('snapper') || label.includes('eel')) placeholder = 'inv_misc_fish_02';
        else if (label.includes('gem') || label.includes('ruby') || label.includes('sapphire') || label.includes('diamond') || label.includes('emerald') || label.includes('pearl')) placeholder = 'inv_misc_gem_ruby_01';
        else if (label.includes('flint') || label.includes('tinder')) placeholder = 'inv_stone_11';
        else if (label.includes('water') || label.includes('drink')) placeholder = 'inv_drink_01';

        if (placeholder) {
          const placeholderUrl = `${cdnBase}${placeholder}.jpg`;
          if (img.src !== placeholderUrl) {
            img.src = placeholderUrl;
            return;
          }
        }
      }

      // 2. Ultimate fallback to question mark if placeholder also fails or no category match
      if (img.src && !img.src.includes('inv_misc_questionmark') && !img.dataset.hasFailed) {
        img.dataset.hasFailed = 'true';
        img.src = fallback;
      }
    }
  }, true);
}

