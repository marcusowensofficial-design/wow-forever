/**
 * World of Warcraft: Forever — Structured Raid Boss Guide Renderer
 * Renders color-coded 10-man/20-man raid boss breakdowns (Overall + Tank/Healer/Melee/Ranged),
 * wipe diagnostics, locked-wing unlock steps, and a native <details> fold-out Raid Leader Macros drawer
 * with Invoker Command (--copy) + fallback clipboard support.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  const ROLE_META = [
    { key: 'tank', label: 'Tank', icon: '🛡️', cls: 'role-tank' },
    { key: 'healer', label: 'Healer', icon: '💚', cls: 'role-healer' },
    { key: 'melee', label: 'Melee DPS', icon: '⚔️', cls: 'role-melee' },
    { key: 'ranged', label: 'Ranged DPS', icon: '🏹', cls: 'role-ranged' }
  ];

  const copyTimers = new WeakMap();
  let lastCopyAnnouncement = '';
  let copyEventsBound = false;

  function formatRichText(text) {
    if (!text) return '';
    let out = escapeHtml(text);
    out = window.formatInlineEmphasis
      ? window.formatInlineEmphasis(out)
      : out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/`([^`]+)`/g, '<code class="guide-inline-code">$1</code>');
    return out;
  }

  function reportCopyStatus(button, ok) {
    if (!button) return;
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? 'Copied' : 'Copy failed';
    if (message === lastCopyAnnouncement) message += '\u00A0';
    lastCopyAnnouncement = message;

    if (tip && tip.getAttribute('role') === 'status') {
      tip.textContent = '';
    }
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (tip && tip.getAttribute('role') === 'status') {
      requestAnimationFrame(() => {
        tip.textContent = message;
      });
    }

    copyTimers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip && tip.getAttribute('role') === 'status') {
        tip.textContent = '';
      }
    }, 2000));
  }

  async function copyRaidMacro(button, target) {
    if (!button || !target) return;
    const text = target.matches('input, textarea')
      ? target.value
      : (target.innerText || target.textContent || '').trim();
    if (!text) return;

    try {
      if (typeof copyTextToClipboard === 'function') {
        await copyTextToClipboard(text);
      } else {
        await navigator.clipboard.writeText(text);
      }
      reportCopyStatus(button, true);
    } catch {
      reportCopyStatus(button, false);
    }
  }

  function ensureRaidMacroCopyEvents() {
    if (copyEventsBound || typeof document === 'undefined') return;
    copyEventsBound = true;

    if ('CommandEvent' in window) {
      document.addEventListener('command', (event) => {
        if (event.command !== '--copy') return;
        if (!event.source || !event.source.classList.contains('raid-copy-btn')) return;
        copyRaidMacro(event.source, event.target);
      }, true);
    } else {
      document.addEventListener('click', (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button.raid-copy-btn[command="--copy"]');
        if (!button) return;
        const targetId = button.getAttribute('commandfor');
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) copyRaidMacro(button, target);
      });
    }
  }

  function renderBossCard(boss, isPage) {
    const idAttr = isPage ? ` id="${escapeHtml(boss.id)}"` : '';
    const cycleHtml = Array.isArray(boss.cycle) && boss.cycle.length
      ? `
        <div class="raid-boss-flow">
          <div class="raid-boss-flow-label">🔁 Fixed Boss Cycle</div>
          <div class="raid-boss-flow-steps">
            ${boss.cycle.map((step, idx) => `
              <span class="raid-flow-step">${escapeHtml(step)}</span>
              ${idx < boss.cycle.length - 1 ? '<span class="raid-flow-arrow" aria-hidden="true">→</span>' : ''}
            `).join('')}
          </div>
        </div>
      `
      : '';

    const priorityHtml = Array.isArray(boss.priority) && boss.priority.length
      ? `
        <div class="raid-boss-flow">
          <div class="raid-boss-flow-label">🎯 Strict Single-Target Kill Priority</div>
          <div class="raid-boss-flow-steps">
            ${boss.priority.map((step, idx) => `
              <span class="raid-flow-step ${idx < 3 ? 'is-urgent' : ''}">${escapeHtml(step)}</span>
              ${idx < boss.priority.length - 1 ? '<span class="raid-flow-arrow" aria-hidden="true">›</span>' : ''}
            `).join('')}
          </div>
        </div>
      `
      : '';

    const rolesHtml = ROLE_META.map(role => {
      const items = boss.roles?.[role.key] || [];
      return `
        <div class="raid-role-card ${role.cls}">
          <div class="raid-role-header">
            <span class="raid-role-icon" aria-hidden="true">${role.icon}</span>
            <span class="raid-role-title">${role.label}</span>
          </div>
          <ul class="raid-role-list">
            ${items.map(item => `<li>${formatRichText(item)}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');

    const wipesHtml = Array.isArray(boss.wipes) && boss.wipes.length
      ? `
        <div class="raid-wipe-box">
          <div class="raid-wipe-title">🩺 Quick Wipe Diagnostics</div>
          <div class="raid-wipe-grid">
            ${boss.wipes.map(w => `
              <div class="raid-wipe-row">
                <span class="raid-wipe-symptom">✕ ${escapeHtml(w.symptom)}</span>
                <span class="raid-wipe-fix">→ ${formatRichText(w.fix)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    return `
      <section class="raid-boss-card theme-${escapeHtml(boss.theme)}"${idAttr}>
        <header class="raid-boss-header">
          <div class="raid-boss-title-wrap">
            <span class="raid-boss-order">#${boss.order}</span>
            <span class="raid-boss-icon" aria-hidden="true">${boss.icon}</span>
            <div>
              <h3 class="raid-boss-name">${boss.order}. ${escapeHtml(boss.name)}</h3>
              <div class="raid-boss-subtitle">${escapeHtml(boss.subtitle)}</div>
            </div>
          </div>
          <div class="raid-boss-pills">
            <span class="raid-pill pill-diff">Difficulty: <strong>${escapeHtml(boss.difficulty)}</strong></span>
            <span class="raid-pill pill-comp">👥 ${escapeHtml(boss.comp)}</span>
            <span class="raid-pill pill-time">⏱️ ${escapeHtml(boss.killTime)}</span>
            <span class="raid-pill pill-shard">💎 ${escapeHtml(boss.shard)}</span>
          </div>
        </header>

        <div class="raid-damage-strip">
          <span class="raid-damage-label">📊 Log Damage Taken:</span>
          <span class="raid-damage-text">${escapeHtml(boss.damageProfile)}</span>
        </div>

        <div class="raid-overall-box">
          <div class="raid-overall-header">
            <span aria-hidden="true">⭐</span>
            <span>Overall Fight Strategy — Everyone Must Know</span>
          </div>
          <ul class="raid-overall-list">
            ${(boss.overall || []).map(line => `<li>${formatRichText(line)}</li>`).join('')}
          </ul>
          ${cycleHtml}
          ${priorityHtml}
        </div>

        <div class="raid-roles-grid">
          ${rolesHtml}
        </div>

        ${wipesHtml}
      </section>
    `;
  }

  function renderMacrosFoldout(config, isPage) {
    const macroGroups = config?.groups;
    if (!Array.isArray(macroGroups) || !macroGroups.length) return '';
    const idPrefix = isPage ? 'page' : 'modal';
    const headingId = isPage ? config.pageHeadingId : config.modalHeadingId;
    const totalMacros = macroGroups.reduce((sum, g) => sum + (g.macros?.length || 0), 0);
    const foldoutCls = config.variant ? `raid-macros-foldout ${config.variant}` : 'raid-macros-foldout';

    return `
      <section class="raid-macros-section" aria-labelledby="${escapeHtml(headingId)}">
        <h3 class="guide-sec-title raid-macros-heading" id="${escapeHtml(headingId)}">${config.heading}</h3>
        <details class="${foldoutCls}">
          <summary class="raid-macros-summary">
            <span class="raid-macros-summary-title">${escapeHtml(config.summaryTitle(totalMacros))}</span>
            <span class="raid-macros-summary-hint">${escapeHtml(config.summaryHint)}</span>
          </summary>
          <div class="raid-macros-panel">
            <p class="raid-macros-intro">${config.introHtml}</p>
            <div class="raid-macros-groups">
              ${macroGroups.map(group => `
                <div class="raid-macro-group theme-${escapeHtml(group.theme)}">
                  <div class="raid-macro-group-header">
                    <span aria-hidden="true">${group.icon}</span>
                    <span>${escapeHtml(group.boss)}</span>
                  </div>
                  <div class="raid-macro-items">
                    ${(group.macros || []).map(m => {
                      const codeId = `${idPrefix}-${m.id}`;
                      const noteHtml = m.note
                        ? `<div class="raid-macro-item-note">${formatRichText(m.note)}</div>`
                        : '';
                      return `
                        <div class="raid-macro-item">
                          <div class="raid-macro-item-bar">
                            <span class="raid-macro-item-label">${escapeHtml(m.label)}</span>
                            <span class="raid-copy-wrap">
                              <button type="button" class="raid-copy-btn" command="--copy" commandfor="${escapeHtml(codeId)}">
                                <span class="raid-copy-icon" aria-hidden="true"></span>
                                <span>Copy</span>
                                <span class="sr-only"> ${escapeHtml(group.boss)} ${escapeHtml(m.label)}</span>
                              </button>
                              <span class="raid-copy-tip" role="status"></span>
                            </span>
                          </div>
                          ${noteHtml}
                          <pre class="raid-macro-pre"><code id="${escapeHtml(codeId)}">${escapeHtml(m.code)}</code></pre>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </details>
      </section>
    `;
  }

  const STRUCTURED_RAID_DATASETS = {
    'barrow-deeps': () => window.WOW_BARROW_DEEPS_GUIDE_DATA,
    'hyjal-summit': () => window.WOW_HYJAL_SUMMIT_GUIDE_DATA,
    'onyxia-lair': () => window.WOW_ONYXIA_LAIR_GUIDE_DATA
  };

  function renderStructuredRaidGuide(guide, isPage = true) {
    if (!guide || !guide.structuredRaidKey) return null;
    const getter = STRUCTURED_RAID_DATASETS[guide.structuredRaidKey];
    const data = getter ? getter() : null;
    if (!data) return null;

    ensureRaidMacroCopyEvents();

    const overviewId = isPage ? ' id="sec-raid-wide-overview-prep"' : '';
    const hasLockedWing = !!(data.lockedWing && data.lockedWing.title);
    const lockedId = isPage && hasLockedWing ? ` id="${escapeHtml(data.lockedWing.id)}"` : '';
    const eyebrow = data.eyebrow || '🏰 10-PLAYER ENDGAME RAID';
    const entrancesTitle = data.entrancesTitle || '🗺️ Raid Entrances & Access';
    const tankHint = data.key === 'hyjal-summit'
      ? 'Click to expand · Breath / Bleed / Threat Swaps'
      : (data.key === 'onyxia-lair'
          ? 'Click to expand · Anti-Fear / Whelp Cave Snap'
          : 'Click to expand · Amethrax / Chillhowl / Tears');
    const tankIntro = data.key === 'hyjal-summit'
      ? 'Built for rapid swaps on <strong>Ancient of Decay</strong>, <strong>Old Gloomlurker</strong>, <strong>Kathris</strong>, <strong>Tracker Stillwind</strong>, <strong>Nythus</strong>, and <strong>The Wild King</strong>, plus snapping <em>Mist-Forgotten Horrors</em> out of <em>Renewing Fog</em>.'
      : (data.key === 'onyxia-lair'
          ? 'Built for instant <strong>Bellowing Roar</strong> fear breaks in Phase 3 and clean East/West whelp cave pickups.'
          : 'Built for instant threat-wipe swaps on <strong>Amethrax</strong> &amp; <strong>Chillhowl</strong>, snagging loose <strong>Corrupted Tears</strong> / <strong>Rumblers</strong>, and syncing emergency defensives on <em>Dreadful Pierce</em> or <em>Hydraulic Press</em>.');
    const healerIntro = data.key === 'hyjal-summit'
      ? 'Keep the boss targeted to track tank swaps while mouseover-decursing <em>Tortured Mind</em>, wall-cleansing <em>Mycosis</em>, and auto-healing whichever tank currently holds aggro via <code>@targettarget</code>.'
      : (data.key === 'onyxia-lair'
          ? 'Keep <strong>Fear Ward</strong> rolling on the Main Tank during Phase 3 while spot-healing Phase 2 <em>Fireball</em> targets and lava-crack damage.'
          : 'Keep the boss targeted to track cast bars while mouseover-healing, cleansing <em>Ruinous Blight</em> poisons, auto-healing whichever tank holds aggro via <code>@targettarget</code>, and shouting instantly if trapped in <em>Crushing Waters</em>.');

    return `
      <div class="raid-guide-shell">
        <section class="raid-overview-panel"${overviewId}>
          <div class="raid-overview-banner">
            <div class="raid-overview-eyebrow">${escapeHtml(eyebrow)} · ${escapeHtml(data.asOf)}</div>
            <p class="raid-overview-status">${escapeHtml(data.statusNote)}</p>
          </div>

          <div class="raid-facts-grid">
            ${(data.quickFacts || []).map(f => `
              <div class="raid-fact-chip tone-${escapeHtml(f.tone)}">
                <span class="raid-fact-label">${escapeHtml(f.label)}</span>
                <strong class="raid-fact-value">${escapeHtml(f.value)}</strong>
              </div>
            `).join('')}
          </div>

          <div class="raid-entrances-bar">
            <div class="raid-subblock-title">${escapeHtml(entrancesTitle)}</div>
            <div class="raid-entrances-grid">
              ${(data.entrances || []).map(e => `
                <div class="raid-entrance-card">
                  <div class="raid-entrance-zone">${escapeHtml(e.zone)}</div>
                  <code class="guide-inline-code">${escapeHtml(e.coords)}</code>
                  <div class="raid-entrance-note">${escapeHtml(e.note)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="raid-prep-grid">
            ${(data.prepChecklist || []).map(item => `
              <div class="raid-prep-card tone-${escapeHtml(item.tone)}">
                <div class="raid-prep-title">${escapeHtml(item.title)}</div>
                <p class="raid-prep-text">${formatRichText(item.text)}</p>
              </div>
            `).join('')}
          </div>

          <div class="raid-order-bar">
            <div class="raid-subblock-title">🧭 Recommended Progression Order (Easiest → Hardest)</div>
            <div class="raid-order-track">
              ${(data.recommendedOrder || []).map((b, idx) => `
                ${isPage
                  ? `<a href="#${escapeHtml(b.anchor)}" class="raid-order-pill theme-${escapeHtml(b.theme)}" onclick="window.smoothScrollToGuideHeading(event, '${escapeHtml(b.anchor)}')">
                      <span class="raid-order-num">${b.num}</span>
                      <span class="raid-order-meta"><strong>${escapeHtml(b.name)}</strong><small>${escapeHtml(b.diff)} · ${escapeHtml(b.comp)}</small></span>
                    </a>`
                  : `<span class="raid-order-pill theme-${escapeHtml(b.theme)}">
                      <span class="raid-order-num">${b.num}</span>
                      <span class="raid-order-meta"><strong>${escapeHtml(b.name)}</strong><small>${escapeHtml(b.diff)} · ${escapeHtml(b.comp)}</small></span>
                    </span>`
                }
                ${idx < data.recommendedOrder.length - 1 ? '<span class="raid-order-sep" aria-hidden="true">→</span>' : ''}
              `).join('')}
            </div>
          </div>
        </section>

        <div class="raid-bosses-stack">
          ${(data.bosses || []).map(boss => renderBossCard(boss, isPage)).join('')}
        </div>

        ${hasLockedWing ? `
        <section class="raid-locked-wing"${lockedId}>
          <div class="raid-locked-header">
            <span class="raid-locked-icon" aria-hidden="true">🔒</span>
            <div>
              <h3 class="raid-locked-title">${escapeHtml(data.lockedWing.title)}</h3>
              <div class="raid-locked-bosses">
                ${(data.lockedWing.bosses || []).map(name => `<span class="raid-locked-boss-pill">${escapeHtml(name)}</span>`).join('')}
              </div>
            </div>
          </div>
          <ol class="raid-locked-steps">
            ${(data.lockedWing.steps || []).map(step => `<li>${formatRichText(step)}</li>`).join('')}
          </ol>
        </section>
        ` : ''}

        ${renderMacrosFoldout({
          groups: data.macroGroups,
          pageHeadingId: 'sec-raid-leader-callout-macros',
          modalHeadingId: 'modal-raid-leader-macros-heading',
          heading: '📣 Raid Leader Callout Macros',
          summaryTitle: (n) => `Open Raid Leader /rw Callout Macros (${n} Ready-to-Paste Macros)`,
          summaryHint: 'Click to expand · All ≤255 chars',
          introHtml: 'Paste directly into your in-game <code>/macro</code> window. Every macro is verified under WoW&rsquo;s 255-character limit and broadcasts cleanly in <strong>Raid Warning (<code>/rw</code>)</strong>.'
        }, isPage)}

        ${renderMacrosFoldout({
          groups: data.dpsMacroGroups,
          variant: 'is-dps',
          pageHeadingId: 'sec-dps-utility-target-swap-macros',
          modalHeadingId: 'modal-dps-utility-macros-heading',
          heading: '⚔️ DPS Utility & Target-Swap Macros',
          summaryTitle: (n) => `Open DPS Utility & Boss-Swap Macros (${n} In-Game Macros)`,
          summaryHint: 'Click to expand · 12.0 Engine Verified',
          introHtml: 'Works natively on WoW Forever&rsquo;s 12.0 engine (<code>@mouseover</code>, <code>@focus</code>, <code>/targetexact</code>, <code>/startattack</code>, <code>/stopcasting</code>). <strong>Client tip:</strong> avoid <code>[mod:shift]</code> unless you disable <em>Options &rarr; Combat &rarr; Focus Cast Key (None)</em>.'
        }, isPage)}

        ${renderMacrosFoldout({
          groups: data.tankMacroGroups,
          variant: 'is-tank',
          pageHeadingId: 'sec-tank-utility-taunt-swap-macros',
          modalHeadingId: 'modal-tank-utility-macros-heading',
          heading: '🛡️ Tank Utility & Taunt-Swap Macros',
          summaryTitle: (n) => `Open Tank Taunt-Swap & Threat Macros (${n} In-Game Macros)`,
          summaryHint: tankHint,
          introHtml: tankIntro
        }, isPage)}

        ${renderMacrosFoldout({
          groups: data.healerMacroGroups,
          variant: 'is-healer',
          pageHeadingId: 'sec-healer-utility-cleanse-macros',
          modalHeadingId: 'modal-healer-utility-macros-heading',
          heading: '💚 Healer Utility & Cleanse Macros',
          summaryTitle: (n) => `Open Healer Mouseover, Cleanse & Emergency Macros (${n} In-Game Macros)`,
          summaryHint: 'Click to expand · Mouseover & Auto-Tank Heal',
          introHtml: healerIntro
        }, isPage)}
      </div>
    `;
  }

  window.renderStructuredRaidGuide = renderStructuredRaidGuide;
})();
