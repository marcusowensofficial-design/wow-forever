/**
 * World of Warcraft: Forever — 60-Second Classic 2019 vs. WoW Forever 1.60.1 Class Diff Brief
 * Mounts at the top of #tab-changes so returning Classic/SoD players can immediately see
 * what changed for their class, Dec 15–23 balance tuning, race unlocks, and Tier 1 role.
 */
(function () {
  'use strict';

  const esc = s => (typeof window.escapeHtml === 'function'
    ? window.escapeHtml(String(s ?? ''))
    : String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const CLASS_BRIEFS = [
    {
      id: 'warrior', name: 'Warrior', color: '#C79C6E', races: 'All Classic + Skyborne',
      t1Role: 'MT / OT / Top-3 Melee DPS',
      decTuning: 'Iron Will condensed to 3 ranks (Dec 22); zero World Buffs shifts priority to Hit + Expertise.',
      diffs: [
        'No World Buffs in raids — rage smoothing relies on Hit Cap, Expertise, and Skill-20 Camp Objects.',
        'Weapon-skill racials removed (Human/Orc no longer mandatory); Skyborne Warrior unlocked.',
        'Protection Warrior gains strong snap-threat & mitigation parity without Blessing of Salvation.',
        'Arms & Fury both viable in 10m Barrow Deeps & 20m Hyjal; Sundered Armor parity incoming in 1.60.2.'
      ],
      defaultSpec: 'Fury Warrior'
    },
    {
      id: 'paladin', name: 'Paladin', color: '#F58CBA', races: 'Alliance + HORDE UNDEAD PALADIN',
      t1Role: 'BiS Tank / Raid Healer / Viable Ret DPS',
      decTuning: 'Symmetric faction access via Horde Undead Paladins (Forsaken Charger); Libram of Law/Economy via Reals.',
      diffs: [
        'Horde Undead Paladins are live and first-class across every raid, quest, and Tier 1 BiS set.',
        'Blessing of Salvation permanently removed — balanced Blessings (Kings/Might/Wisdom) + active threat gameplay.',
        'Protection Paladin has true Taunt + mana sustain + Weakness Analyzer / Libram of Law Raid BiS.',
        'Retribution Paladin delivers competitive melee DPS & raid utility in Barrow Deeps and Hyjal.'
      ],
      defaultSpec: 'Protection Paladin'
    },
    {
      id: 'rogue', name: 'Rogue', color: '#FFF569', races: 'All Classic + Skyborne',
      t1Role: '#1 Tier 1 Melee DPS Meta (Combat / Assa)',
      decTuning: 'Death Mark finisher active; Combat & Assassination lead Dec 25 Tier 1 DPS logs.',
      diffs: [
        'Assassination (Death Mark + Poison scaling) rivals Combat Swords across single-target Tier 1 bosses.',
        'Subtlety buffed with legitimate utility & PvP burst identity in Honor 3.0 Battlegrounds.',
        'No weapon-skill racials means Skyborne, Undead, Orc, Human, and Dwarf Rogues compete evenly.',
        'Kick + Feint/Vanish threat drops make Rogues mandatory on Sonya Darkhallow, Elder Minderel & Umbrinoth.'
      ],
      defaultSpec: 'Combat Rogue'
    },
    {
      id: 'hunter', name: 'Hunter', color: '#ABD473', races: 'All Classic + Skyborne',
      t1Role: 'Top Ranged + Viable Melee Survival',
      decTuning: 'Survival is now a true melee-weaving / melee DPS spec; Chillhowl Wing-1 drops BiS bow & cloak.',
      diffs: [
        'Survival Hunter reworked into a high-impact Melee DPS spec sharing physical Tier 1 BiS.',
        '19+ expanded Hunter Pet families (620+ Forever beasts) with balanced raid utility.',
        'CRITICAL Umbrinoth Rule: Configure healers to NEVER dispel pets on Mark of Doom/Chaos!',
        'Dire Maul: North Solo Tribute remains #1 solo post-deflation gold farm (70–110g/hr).'
      ],
      defaultSpec: 'Marksmanship Hunter'
    },
    {
      id: 'mage', name: 'Mage', color: '#40C7EB', races: 'All Classic + Skyborne',
      t1Role: 'Top Caster DPS (Fire / Arcane) + Decurse',
      decTuning: 'Dec 15–22 caster tuning keeps Fire & Arcane strong; Frost lags in Tier 1 single-target.',
      diffs: [
        'Arcane Mage is a full Tier 1 raid spec with strong burst & mana management.',
        'Mage Comprehension Scrolls (Weapon Imbues like Imbue Manablade / Baleflame) add Forever-only power.',
        'Weakness Analyzer (125 Reals) + crafted Belt of the Archmage eliminate 2 BiS RNG slots on Day 1.',
        'Mandatory Decursers on Umbrinoth (Mark of Doom) and Kathris the Haunted.'
      ],
      defaultSpec: 'Fire Mage'
    },
    {
      id: 'warlock', name: 'Warlock', color: '#8787ED', races: 'Human, Gnome, Orc, Undead',
      t1Role: 'Top Caster DPS (Destro / Aff / Demo)',
      decTuning: 'All 3 trees raid-viable in Tier 1; Wing-1 Well of Sorrow skips Tier 0.5 leg grind.',
      diffs: [
        'Affliction & Demonology are fully playable Tier 1 raid specs alongside Destruction.',
        'Debuff-slot bottlenecks from 2019 Classic are gone — full DoT kits & Curse rotations thrive.',
        'Soulstones, Healthstones & Banish carry Hyjal Undergrove ghosts and Umbrinoth progression.',
        'Tier 1 Shadow/Fire scaling pairs cleanly with Pix Xizzix Weakness Analyzer & Soulrip Staff.'
      ],
      defaultSpec: 'Destruction Warlock'
    },
    {
      id: 'priest', name: 'Priest', color: '#FFFFFF', races: 'Human, Dwarf, Night Elf, Undead, Troll',
      t1Role: 'Core Raid Healer (Holy/Disc) + Shadow Mana/DPS',
      decTuning: 'Shadow Priest gets Wing-1 Crown of the Hollow Queen; Disc/Holy craft Torch of Light wand.',
      diffs: [
        'Shadow Priest scales cleanly in Tier 1 with Weakness Analyzer, Shadow Power & raid utility.',
        'Longer un-world-buffed fights elevate Downranking, MP5, and Dark Runes for Holy & Discipline.',
        'Fear Ward & Magic Dispel are mandatory on Onyxia P3, Ravus & Darlissa, Wild King & Umbrinoth.',
        'Taldramir, the Whispering Wood (Healer Legendary Staff) drops via Nythus → The Wild King.'
      ],
      defaultSpec: 'Holy Priest'
    },
    {
      id: 'shaman', name: 'Shaman', color: '#0070DE', races: 'Horde + ALLIANCE DWARF & SKYBORNE SHAMAN',
      t1Role: 'Core Raid Support (Resto / Enh / Ele)',
      decTuning: 'Symmetric faction access via Alliance Dwarf & Skyborne Shamans; Totem of the Maelstrom via Reals.',
      diffs: [
        'Alliance Dwarf & Skyborne Shamans unlock Windfury, Tremor, and Poison Cleansing Totem for Alliance!',
        'Enhancement & Elemental are legitimate Tier 1 raid specs (not just Windfury bots).',
        'Poison Cleansing Totem trivializes Khalith & Broodweaver Arrax; Tremor carries Onyxia & Wild King.',
        'Resto Shaman gets BiS Serenity Field (Reals) + Wing-1 Hands of the Ancestors & Gallowsbough.'
      ],
      defaultSpec: 'Restoration Shaman'
    },
    {
      id: 'druid', name: 'Druid', color: '#FF7D0A', races: 'Night Elf, Tauren + Skyborne',
      t1Role: 'Quad-Spec Powerhouse (Bear / Cat / Balance / Resto)',
      decTuning: 'All 4 specs have full 1.60.1 Raid BiS sets; Hurricane & form scaling updated in 1.60.x.',
      diffs: [
        'Balance (Boomkin) & Feral Cat/Bear are legitimate Tier 1 endgame specs with dedicated Idols from Pix Xizzix.',
        'Snake Form & expanded shapeshift utility enhance solo farming and dungeon versatility.',
        'Fast Decurse + Poison Cleanse + Combat Rez make Druids irreplaceable on Umbrinoth & Kathris.',
        'Feral Bear/Cat gain huge scaling from Thaloruun, Crown of the Wild King & Shifter\'s Belt.'
      ],
      defaultSpec: 'Feral (Cat) Druid'
    }
  ];

  window.initClassDiffBrief = function () {
    const mount = document.getElementById('class-diff-brief-mount');
    if (!mount) return;
    let activeId = 'paladin';

    const render = () => {
      const c = CLASS_BRIEFS.find(x => x.id === activeId) || CLASS_BRIEFS[0];
      mount.innerHTML = `
        <section class="mc-widget" aria-label="60-Second Classic vs Forever Class Diff">
          <div class="mc-widget-head">
            <div>
              <span class="mc-widget-kicker">RETURNING FROM 2019 CLASSIC / SOD? · 60-SECOND EXECUTIVE BRIEF</span>
              <h3 class="mc-widget-title">What Actually Changed for Your Class in WoW Forever 1.60.1</h3>
            </div>
            <span class="mc-badge mc-badge-gold">Build 1.60.1.71619 · Dec 27</span>
          </div>
          <div class="mc-pill-row">
            ${CLASS_BRIEFS.map(b => `
              <button type="button" class="mc-filter-pill ${b.id === activeId ? 'active' : ''}" data-cd-class="${b.id}" style="${b.id === activeId ? `border-color:${b.color};color:${b.color};` : ''}">
                ${esc(b.name)}
              </button>
            `).join('')}
          </div>
          <div class="cd-brief-card" style="border-left:4px solid ${c.color};">
            <div class="cd-brief-top">
              <div>
                <h4 style="margin:0;color:${c.color};font-size:1.2rem;">${esc(c.name)} — Forever 1.60.1 Summary</h4>
                <div class="mc-sub"><strong>Races:</strong> ${esc(c.races)} · <strong>Tier 1 Role:</strong> ${esc(c.t1Role)}</div>
              </div>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="mc-copy-btn" data-cd-go="bis">🛡️ Level 60 BiS</button>
                <button type="button" class="mc-copy-btn" data-cd-go="talents">🌿 Talents</button>
                <button type="button" class="mc-copy-btn" data-cd-go="sr">⚖️ Tier 1 SR Matrix</button>
              </div>
            </div>
            <div class="cd-tuning-bar">📣 <strong>Dec 15–25 Meta &amp; Tuning:</strong> ${esc(c.decTuning)}</div>
            <ul class="cd-diff-list">
              ${c.diffs.map(d => `<li>${esc(d)}</li>`).join('')}
            </ul>
          </div>
        </section>
      `;

      mount.querySelectorAll('[data-cd-class]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeId = btn.getAttribute('data-cd-class') || 'warrior';
          render();
        });
      });
      mount.querySelectorAll('[data-cd-go]').forEach(btn => {
        btn.addEventListener('click', () => {
          const dest = btn.getAttribute('data-cd-go');
          if (dest === 'bis') {
            window.location.hash = `#bis/${c.id}`;
            if (typeof window.switchTab === 'function') window.switchTab('bis');
          } else if (dest === 'talents') {
            if (typeof window.jumpToClassDeepDive === 'function') window.jumpToClassDeepDive(c.id);
            else if (typeof window.switchTab === 'function') window.switchTab('talents');
          } else if (dest === 'sr' && typeof window.navigateToGuide === 'function') {
            window.navigateToGuide('guide-t1-loot-contention-sr-matrix');
          }
        });
      });
    };

    render();
  };
})();
