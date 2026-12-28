/**
 * addons.js
 * In-House Companion Addon Suite Hub & Distribution Manager
 * Handles slash-command copying, download telemetry, and installation guidance.
 */

(function() {
  'use strict';

  function initAddonHub() {
    const tabAddons = document.getElementById('tab-addons');
    if (!tabAddons) return;

    // Hook copy-to-clipboard for all slash-command pills and paths
    tabAddons.querySelectorAll('.addon-cmd-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const cmd = pill.getAttribute('data-cmd') || pill.textContent.trim();
        const copyFn = window.copyTextToClipboard || ((t, fn) => navigator.clipboard?.writeText(t).then(fn));
        copyFn(cmd, () => {
          const orig = pill.innerHTML;
          pill.innerHTML = `<span>✓</span> Copied!`;
          pill.style.borderColor = '#10b981';
          pill.style.color = '#34d399';
          setTimeout(() => {
            pill.innerHTML = orig;
            pill.style.borderColor = '';
            pill.style.color = '';
          }, 2000);
          if (window.showToast) {
            window.showToast(`Command "${cmd}" copied to clipboard!`, 'success');
          }
        });
      });
    });

    // Hook download links to provide instant feedback toast
    tabAddons.querySelectorAll('.addon-download-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const addonName = btn.getAttribute('data-addon-name') || 'Addon';
        if (window.showToast) {
          window.showToast(`Downloading ${addonName}... Extract to World of Warcraft/_forever_/Interface/AddOns/`, 'info');
        }
      });
    });

    // Installation path copy button
    const pathCopyBtn = document.getElementById('btn-copy-install-path');
    if (pathCopyBtn) {
      pathCopyBtn.addEventListener('click', () => {
        const pathText = pathCopyBtn.getAttribute('data-path') || 'World of Warcraft\\_forever_\\Interface\\AddOns\\';
        const copyFn = window.copyTextToClipboard || ((t, fn) => navigator.clipboard?.writeText(t).then(fn));
        copyFn(pathText, () => {
          pathCopyBtn.innerHTML = `<span>✓</span> Path Copied!`;
          setTimeout(() => {
            pathCopyBtn.innerHTML = `<span>📋</span> Copy Path`;
          }, 2000);
          if (window.showToast) {
            window.showToast('Addon directory path copied to clipboard!', 'success');
          }
        });
      });
    }

    renderCommunityAddonsHub();
  }

  let selectedCommunityCat = 'All';
  function renderCommunityAddonsHub() {
    const mount = document.getElementById('community-addons-mount');
    const data = window.WOW_COMMUNITY_ADDONS_DATA;
    if (!mount || !data) return;
    const esc = window.escapeHtml || (s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
    const items = data.addons.filter(a => selectedCommunityCat === 'All' || a.category === selectedCommunityCat);

    mount.innerHTML = `
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.75));border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:1.25rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
          <div>
            <h3 style="margin:0;color:#7dd3fc;font-size:1.25rem;">🌐 Essential WoW Forever Community Addon Ecosystem (Interface 16001)</h3>
            <p style="margin:0.3rem 0 0;font-size:0.84rem;color:#94a3b8;max-width:780px;">${esc(data.engineNote)}</p>
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${data.categories.map(cat => `
              <button type="button" data-comm-addon-cat="${esc(cat)}"
                style="padding:0.3rem 0.65rem;border-radius:999px;font-size:0.75rem;font-weight:700;cursor:pointer;border:1px solid ${selectedCommunityCat === cat ? '#38bdf8' : 'rgba(255,255,255,0.12)'};background:${selectedCommunityCat === cat ? 'rgba(56,189,248,0.2)' : 'rgba(9,13,22,0.7)'};color:${selectedCommunityCat === cat ? '#7dd3fc' : '#94a3b8'};">
                ${esc(cat)}
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;margin-bottom:1.1rem;">
          ${items.map(a => `
            <div style="background:rgba(9,13,22,0.78);border:1px solid rgba(255,255,255,0.08);border-radius:9px;padding:0.85rem;display:flex;flex-direction:column;justify-content:space-between;gap:0.45rem;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <strong style="color:#f8fafc;font-size:0.9rem;">${esc(a.name)}</strong>
                  <span style="font-size:0.68rem;padding:0.12rem 0.45rem;border-radius:4px;background:rgba(16,185,129,0.16);color:#6ee7b7;border:1px solid rgba(16,185,129,0.3);white-space:nowrap;">${esc(a.compat)}</span>
                </div>
                <div style="font-size:0.72rem;color:#38bdf8;margin-top:0.15rem;">${esc(a.category)}</div>
                <p style="margin:0.35rem 0 0;font-size:0.78rem;color:#94a3b8;line-height:1.45;">${esc(a.desc)}</p>
              </div>
              <a href="${esc(a.url)}" ${a.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} style="font-size:0.78rem;color:#7dd3fc;font-weight:700;text-decoration:none;">
                ${a.url.startsWith('http') ? 'View on CurseForge ↗' : 'Open Systems Guide →'}
              </a>
            </div>
          `).join('')}
        </div>

        <div style="background:rgba(9,13,22,0.72);border:1px solid rgba(250,204,21,0.28);border-radius:9px;padding:0.9rem;">
          <strong style="color:#fde68a;font-size:0.88rem;display:block;margin-bottom:0.4rem;">⚡ WeakAuras → Native 12.0 Cooldown Manager Migration Checklist</strong>
          <ol style="margin:0;padding-left:1.25rem;color:#cbd5e1;font-size:0.8rem;line-height:1.55;">
            ${data.waMigrationSteps.map(s => `<li>${esc(s)}</li>`).join('')}
          </ol>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-comm-addon-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCommunityCat = btn.dataset.commAddonCat;
        renderCommunityAddonsHub();
      });
    });
  }

  // Export & initialize
  window.initAddonHub = initAddonHub;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAddonHub);
  } else {
    initAddonHub();
  }
})();
