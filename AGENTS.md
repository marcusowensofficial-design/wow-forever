# WoW Forever Monorepo — Project Map & Invariants

Monorepo for **World of Warcraft: Forever** (`Build 1.60.1.71619`, Level 60 Tier 1 raids active, Patch 1.60.2 Hardcore PTR). Keep this file factual—no UI/creative prescriptions.

## 1. Subsystems & Boundaries
- **`website/`** — Public static web portal (Vanilla HTML5, CSS3, ES modules; entry `website/index.html`).
  - **Deploy (`render.yaml`)**: Render runs `cd website && npm run build` and publishes `./website/dist` (auto-hashes JS/CSS in `dist/index.html`, shards BiS data, prerenders 145 SEO routes). Never commit `website/dist/` or unrelated `website/sitemap.xml` date churn from dry builds.
- **`addons/`** — In-game WoW Forever addons (`Interface: 16001`, Camelot 12.0 engine), NTFS-junctioned to `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns\`.
  - Load the `wow-forever-addon-development` skill and read `addons/CLAUDE.md` before addon work.
  - `addons/ForeverMarket/` is gitignored (private in-house AH scanner).

## 2. Website Architecture & Verification
- **Data vs. Logic Split**: Pure datasets live in `website/js/data/` (attached to `window`); controllers/renderers live in `website/js/modules/`.
- **1,500-Line Module Cap**: Enforced by `validate.js` on every file under `website/js/modules/`. `codex-database.js` sits near the cap—place shared market/database helpers in `codex-market-tools.js` or a focused sibling module.
- **Lazy Data Bundles**: Heavy tab datasets (`market-data.js`, `item-database-data.js`, `bis-60-data.js`, `professions-data.js`, etc.) load on demand via `website/js/modules/data-loader.js`. After modifying any lazy bundle, run `npm run stamp:data` inside `website/` to update `FILE_VERSIONS` SHA-1 hashes.
- **Pre-Commit Checks** (run inside `website/`):
  - `npm test` (`validate.js` + `validate-atlas.js` + `stamp-data-versions.mjs --check`)
  - `npx eslint <changed files>` (or `npm run lint`)

## 3. Canonical Domain Invariants
- **Undead Paladins on Horde**: Paladin is dual-faction in WoW Forever. Never disable, hide, or gray out Horde filters for Paladin in progression, weapon paths, or deep dives.
- **Umbral Market Attribution**: Keep a visible `Data by Umbral Market` credit link (`window.WOW_MARKET_TOOLS.attributionHtml()`) wherever Umbral AH history or TSM velocity is displayed.
- **Item DB Hygiene**: Keep unobtainable Blizzard QA/beta/placeholder item IDs purged from `website/js/data/item-database-data.js` (`validate.js` guards purged ranges).
- **Never edit WoW `WTF` SavedVariables** while the game client is running; read-only ingestion only.

## 4. On-Demand Skills
- **`wow-forever-market-ops`** — Load for AH market scan syncs (`ForeverMarket.lua` + Umbral Market), `ForeverScribe` syncs, Item DB & Market 2.0 changes, or `ForeverMarket` ↔ website `FMSL1:` bridge tasks.
- **`wow-forever-addon-development`** — Load for any WoW Forever Lua/XML addon task.
