# ⚔️ World of Warcraft: Forever — Classic+ Hub & Portal

A comprehensive tracking hub, Classic+ compendium, Level 60 BiS planner, interactive talent calculator, and companion addon portal for **World of Warcraft: Forever** (Build `1.60.1.71619`), live worldwide since **November 4, 2026** with **Tier 1 Raids** (*Barrow Deeps 10m + Secret Boss Umbrinoth*, *Hyjal Summit 20m*, *Onyxia's Lair 40m*) active and **Patch 1.60.2 Hardcore PTR** underway.

> **Unofficial Community Fansite:** Not affiliated with or endorsed by Blizzard Entertainment, Inc. Portions of reference datasets derive from [ForeverDB.net](https://foreverdb.net/) under GPL-3.0 §7(b) attribution — see [website/NOTICE.txt](website/NOTICE.txt).

---

## 🌟 Features & Highlights

- **Level 60 Pre-Raid & Tier 1 Raid BiS Planner** (All 28 Specs, Interactive Paper-Doll, Named Enchant & Set Bonus Stat Totals, Live AH Shopping Cart, `/fj import` export).
- **Interactive 4×7 Talent Calculator** (Live Dec 15–23 tuning incl. 3-rank Warrior *Iron Will*, 51-point endgame builds, shareable URLs).
- **Tier 1 Raid & Classic+ Dungeon Compendium** (Role-split Barrow Deeps + Umbrinoth & Hyjal Summit guides, 35 dungeon wings, resistance lookup, Tier 1 set token tables).
- **24,375-Item Database, Market Tools & Vendor Directory** (Instant Universal Search across all 24k+ items, AH sparklines, craft profit & disenchant EV tools, Tarnished Undermine Real hub).
- **Professions (1–300), Skill-20 Camp Objects & Survival Hub** (All 9 primary + 3 secondary professions, 44-zone gathering maps, interactive Camp Builder with Dec 18 pause/resume rules).
- **World Atlas, 381 World Rares, Honor 3.0 PvP & Account-Wide Legacy Tree** (65-pt Legacy + 12-pt Hardcore planner, 40 Library Books, Flight Network).
- **Official In-House Addon Suite (`addons/`, Camelot 12.0 Engine / TOC 16001)**: `ForeverPlates`, `Foreverplatescastbars`, `ForeverLiquid`, `ForeverDungeonJournal`, `ForeverBlessings`, `EchoTwist`, `ForeverMarket`, and `ForeverScribe`.

---

## 💻 Local Development & Production Build

```bash
cd website
npm run build     # Builds clean public static bundle into website/dist/
npm test          # Runs 100+ integrity, Atlas, BiS & data-hash checks
npm run lint      # ESLint across js/ and scripts/
npm start         # Local dev server on http://localhost:3000
```

Deployment via [render.yaml](render.yaml) executes `cd website && npm run build` and publishes `./website/dist` so internal development scripts, tests, and scratch caches are never exposed publicly.
