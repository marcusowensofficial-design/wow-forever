/**
 * World of Warcraft: Forever - Core Dataset
 * Up-to-date as of January 1, 2027 (Live build 1.60.1.71619 · Patch 1.60.2 PTR Active)
 * Includes beta schedule, countdowns, news, zones, dungeons, camping, stats, and milestones.
 */

const WOW_FOREVER_DATA = {
  "metadata": {
    "gameTitle": "World of Warcraft: Forever",
    "subtitle": "The Living Classic+ Adventure",
    "announcementDate": "September 12, 2026 (BlizzCon 2026)",
    "betaStartDate": "September 17, 2026",
    "betaEndDate": "October 23, 2026 (10:00 AM PDT)",
    "betaTotalDays": 37,
    "betaTotalWeeks": 5,
    "launchDate": "November 4, 2026",
    "raidsDate": "December 9, 2026",
    "hardcoreDate": "February 4, 2027 (3:00 PM PST)",
    "currentBetaPhase": "WoW Forever Live Worldwide (Level 60 • Tier 1 Raids + Umbrinoth Live • Winter Veil Active • 1.60.2 Hardcore PTR)",
    "clientBuild": "1.60.1.71619",
    "engineInfo": "Custom Ray-Traced Engine (Post-Warcraft III: Reforged Continuity)",
    "maxLevel": 60,
    "currentBetaCap": 60,
    "preloadSize": "~50 GB (Battle.net)",
    "legacyPointsAtLaunch": 16,
    "lastUpdated": "January 1, 2027"
  },
  "betaSchedule": {
    "totalDays": 37,
    "totalWeeks": 5,
    "startDate": "September 17, 2026",
    "endDate": "October 23, 2026 at 10:00 AM PDT",
    "phase1": {
      "title": "Phase 1: Foundations & Level 20 Cap",
      "dates": "September 17 – October 1, 2026",
      "duration": "14 Days (2 Weeks)",
      "cap": 20,
      "highlights": "Hall of Thanes & Ruins of Lordaeron dungeons, 10-19 Warsong Gulch, Zephras Isle, starting zones, talent tree foundation."
    },
    "phase2": {
      "title": "Phase 2: Mid-Game & Level 30 Cap (Extended!)",
      "dates": "October 1 – October 23, 2026",
      "duration": "23 Days (Extended to Oct 23, 10:00 AM PDT)",
      "cap": 30,
      "highlights": "Level cap increased to 30 on October 1. New dungeon Excavation Site: Wetlands (26–31) plus Razorfen Downs and Uldaman opened for testing. Extended through Oct 23 at 10:00 AM PDT."
    },
    "stressTest": {
      "title": "Open Beta Stress Test (All Battle.net Accounts)",
      "dates": "October 21, 2026 (2:00 PM PDT, ~4 hours)",
      "duration": "~4 Hours (Any WoW Account, No Subscription Required)",
      "cap": 30,
      "highlights": "Four-hour stress test on the regional launch hardware, open to any WoW account. The closed beta was offline during the test and stress-test characters were deleted afterwards."
    },
    "nameReservation": {
      "title": "Early Name Reservation & Character Creation",
      "dates": "October 27 – November 3, 2026 (Opens 10:00 AM PDT)",
      "duration": "7-Day Pre-Launch Window",
      "highlights": "Reserve up to 3 character names per account across rulesets prior to the November 4 launch."
    },
    "wipeAndLaunch": {
      "title": "Server Reset & Launch Preparation",
      "dates": "October 23 – November 3, 2026",
      "duration": "12 Days",
      "highlights": "Full server wipe of all beta test characters upon shutdown on Friday, Oct 23 at 10:00 AM PDT. Final tuning pass and global deployment prep for November 4 launch."
    }
  },
  "countdownTargets": {
    "betaStart": "2026-09-17T10:00:00-07:00",
    "betaPhase2": "2026-10-01T15:00:00-07:00",
    "betaEnds": "2026-10-23T10:00:00-07:00",
    "stressTest": "2026-10-21T10:00:00-07:00",
    "nameReservation": "2026-10-27T10:00:00-07:00",
    "nameReservationEnds": "2026-11-03T10:00:00-08:00",
    "globalLaunch": "2026-11-04T15:00:00-08:00",
    "raidUnlock": "2026-12-09T15:00:00-08:00",
    "hardcoreLaunch": "2027-02-04T15:00:00-08:00"
  },
  "launchTimezones": [
    { "region": "Americas (West Coast)", "tz": "PST", "date": "Nov 4, 2026", "time": "3:00 PM PST", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "Americas (East Coast)", "tz": "EST", "date": "Nov 4, 2026", "time": "6:00 PM EST", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "Latin America (São Paulo)", "tz": "BRT", "date": "Nov 4, 2026", "time": "8:00 PM BRT", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "United Kingdom (London)", "tz": "GMT", "date": "Nov 4, 2026", "time": "11:00 PM GMT", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "Europe (Paris, Berlin, Rome)", "tz": "CET", "date": "Nov 5, 2026", "time": "12:00 AM CET (Midnight)", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "East Asia (Seoul, Tokyo)", "tz": "KST / JST", "date": "Nov 5, 2026", "time": "8:00 AM KST / JST", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "Australia & Oceania (Sydney)", "tz": "AEDT", "date": "Nov 5, 2026", "time": "10:00 AM AEDT", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" },
    { "region": "New Zealand (Auckland)", "tz": "NZDT", "date": "Nov 5, 2026", "time": "1:00 PM NZDT", "utc": "23:00 UTC", "status": "Simultaneous Global Unlock" }
  ],
  "sitePhases": {
    "beta2": {
      "key": "beta2",
      "topPill": "Beta Phase 2: LIVE NOW • Level 30 Cap Active (Extended to Oct 23!)",
      "tickerDuration": "37 Days (Sept 17 – Oct 23)",
      "heroTitle": "Phase 2: LIVE NOW",
      "heroBadge": "Day {daysElapsed} of 37",
      "headline": "Beta Phase 2 Extended: The Level 30 Cap Expansion",
      "subline": "Beta Phase 2 has been extended through Friday, October 23 at 10:00 AM PDT! Level 30 cap active with Excavation Site: Wetlands & the City of Dalaran.",
      "milestonesTitle": "Beta Phase 2 Milestones",
      "squadBracket": "Beta Phase 2 (Cap 30 - Live Now!)"
    },
    "prelaunch": {
      "key": "prelaunch",
      "topPill": "🛡️ Launch Day: Final Realm Prep • Global Launch Today at 3:00 PM PST • Realms Online Soon",
      "tickerDuration": "Beta Completed (37/37 Days)",
      "heroTitle": "Launch Day — Final Global Deployment",
      "heroBadge": "Launch Countdown",
      "headline": "Launch Day: Final Realm Readiness & Launch Countdown",
      "subline": "Early Name Reservation has concluded. Megarealms are finalizing world shards and client build verification ahead of today's worldwide launch at 3:00 PM PST.",
      "milestonesTitle": "Launch Progression Milestones",
      "squadBracket": "Global Launch Progression (Level 60)"
    },
    "live": {
      "key": "live",
      "topPill": "⚔️ WoW Forever is LIVE! Tier 1 Raids Unlock Soon",
      "tickerDuration": "Launch Era Active (Level 60)",
      "heroTitle": "WoW Forever is LIVE!",
      "heroBadge": "Realms Online",
      "headline": "World of Warcraft: Forever is Officially Live!",
      "subline": "The gates of Azeroth have swung open! Level to 60, gear up through 10 new Forever dungeons (35 dungeon wings), and prepare for Tier 1 Raids.",
      "milestonesTitle": "Launch Progression & Milestones",
      "squadBracket": "Live Realm Progression (Level 60)"
    },
    "raids": {
      "key": "raids",
      "topPill": "🔥 Tier 1 Raids Live (Umbrinoth Unlocked) • Hardcore PTR Active (Feb 4)",
      "tickerDuration": "Tier 1 Raids Live · Build 1.60.1.71619",
      "heroTitle": "Tier 1 Raids: OPEN NOW",
      "heroBadge": "Raids Active",
      "headline": "Tier 1 Raids Unlocked: Barrow Deeps (9), Hyjal Summit (13) & Onyxia",
      "subline": "Barrow Deeps (incl. Vord'anaar Prison & Secret Boss Umbrinoth), Hyjal Summit, and Onyxia's Lair are live with Dec 16 nerfs. Patch 1.60.2 Hardcore PTR is open ahead of Feb 4, 2027.",
      "milestonesTitle": "Tier 1 Raid Milestones & Attunements",
      "squadBracket": "Tier 1 Raid Progression (T1 Ready)"
    }
  },
  "quickLinks": [
    {
      "name": "ForeverChanges.pro: Live Changelog & Diffs",
      "url": "https://foreverchanges.pro/",
      "icon": "🔄"
    },
    {
      "name": "ForeverDB.net: Live Item, Quest & BiS DB",
      "url": "https://foreverdb.net/",
      "icon": "📦"
    },
    {
      "name": "The Forever Era: Talents, BiS & Atlas",
      "url": "https://theforeverera.com/",
      "icon": "🗺️"
    },
    {
      "name": "MythicSim: WoW Forever DPS Simulator",
      "url": "https://mythicsim.com/wow-forever/",
      "icon": "📊"
    },
    {
      "name": "Playfulls: Guides, Professions & Live AH",
      "url": "https://playfulls.com/",
      "icon": "💰"
    },
    {
      "name": "Wowhead: WoW Forever Portal & DB",
      "url": "https://www.wowhead.com/forever",
      "icon": "🌐"
    },
    {
      "name": "Warcraft Tavern: Launch Hub & Pre-BiS",
      "url": "https://www.warcrafttavern.com/forever/",
      "icon": "🍺"
    },
    {
      "name": "Method.gg: Class Guides & Raid Hub",
      "url": "https://www.method.gg/wow-forever",
      "icon": "⚔️"
    },
    {
      "name": "Zockify Forever: Leveling & News",
      "url": "https://www.zockify.com/forever/",
      "icon": "⚡"
    },
    {
      "name": "Icy Veins Talent Calculator",
      "url": "https://www.icy-veins.com/wow-forever/talent-calculator",
      "icon": "⚡"
    },
    {
      "name": "Wowhead Legacy Calculator",
      "url": "https://www.wowhead.com/forever/legacy-calculator",
      "icon": "🏆"
    },
    {
      "name": "Classic WoW Forever: Guides & Patch Notes",
      "url": "https://classicwowforever.com/",
      "icon": "🛡️"
    },
    {
      "name": "Mobalytics: Class Tier Lists & Meta",
      "url": "https://mobalytics.gg/wow-forever",
      "icon": "📈"
    }
  ],
  "newsFeed": [
    {
      "id": "news-123",
      "title": "New Year 2027 Live Briefing: Final 24 Hours of Winter Veil (Ends Jan 2), Wuber Addon Retires (v4.2.0) & Mailbox Anti-RMT Safety Advisory",
      "source": "WoW Forever Live Community & Forum Digest (Dec 31, 2026 – Jan 1, 2027)",
      "sourceType": "community",
      "author": "WoW Forever Compendium",
      "date": "January 1, 2027",
      "tag": "Community & Safety",
      "url": "https://us.forums.blizzard.com/en/wow/",
      "guideId": "guide-winter-veil-forever",
      "summary": "Happy New Year 2027! Feast of Winter Veil closes tomorrow (Jan 2) — grab your presents and cosmetic hats now. Plus: Wuber v4.2.0 officially retires after ~1.6M downloads (Dec 31), a mailbox safety warning against unsolicited-mail RMT griefing, and Blizzard's January roadmap preview ahead of Hardcore (Feb 4).",
      "content": `Ringing in **January 1, 2027** across Azeroth with three time-sensitive updates for WoW Forever players:

• **🎄 Final 24 Hours of Feast of Winter Veil (Ends Jan 2):** Unwrap your presents under the Ironforge and Orgrimmar trees (\`quest=99145\`) and collect the now-Cosmetic **Red/Green Winter Hats** before the holiday wraps tomorrow. Full checklist in our [Feast of Winter Veil Guide](#guides/guide-winter-veil-forever).
• **🚕 Wuber Addon Officially Retires (Dec 31, 2026):** After roughly **1.6 million downloads**, developer *AnitaLift* shipped **v4.2.0** as the final release of the Warlock summoning-network addon (*"Every road has a last ride, and this one was mine"*). The addon remains functional for now but will receive no further updates or support.
• **⚠️ Mailbox Anti-RMT Safety Advisory:** Following late-December anti-botting and RMT enforcement waves, players have reported griefers mailing unsolicited gold or items to trigger false-positive automated economy flags on recipients using one-click auto-loot mail addons. **Disable "Open All" mail automation** and inspect/return unexpected mail from unknown senders.
• **🗓️ Up Next in January 2027:** Blizzard's holiday tuning pause lifts in January with the promised **2027 Content Roadmap**, the next **WoW Forever Podcast**, and final **Patch 1.60.2 PTR** testing ahead of **Hardcore Launch on February 4, 2027**.`
    },
    {
      "id": "news-120",
      "title": "Patch 1.60.2 PTR Datamining (Profession Titles & 40-Slot Reagent Bag) + Compendium Market 2.0 & 6 New Level 60 Hubs",
      "source": "Patch 1.60.2 PTR · WoW Forever Compendium (Dec 27–30, 2026)",
      "sourceType": "community",
      "author": "WoW Forever Compendium",
      "date": "December 30, 2026",
      "tag": "PTR & Site Update",
      "url": "https://www.wowhead.com/forever",
      "guideId": "guide-patch-1602-ptr-hub",
      "summary": "Late-December Patch 1.60.2 PTR datamining revealed new profession titles and a 40-slot reagent bag alongside Hardcore testing (Feb 4, 2027). Plus on the Compendium: Item DB & Market 2.0 (53-day Umbral history, TSM velocity, Item Inspector), 5 Level 60 Masterclass Guides, and 6 interactive endgame hubs.",
      "content": `Closing out December 2026 with fresh **Patch 1.60.2 PTR** discoveries and a major wave of endgame tools on the Compendium:

• **Patch 1.60.2 PTR Datamining (Dec 29):** Client files on the 1.60.2 PTR surfaced upcoming **profession mastery titles** and a **40-slot reagent bag**, joining the Hardcore ruleset (launching **February 4, 2027**), unified *Sundered Armor*, and datamined 200g gold mounts (*Golden Rooster*, *Golden Sea Turtle*). See the living [Patch 1.60.2 PTR Hub](#guides/guide-patch-1602-ptr-hub).
• **Item DB & Market 2.0 (Dec 28–30):** Live AH analytics powered by 53 scan days of **Umbral Market** history + local scans, TSM sales velocity, days-of-supply gauges, order-book depth ladders, 14D/30D/All price charts, and one-click Atlas farming zone jumps inside the [Item DB & Market](#codex/database).
• **6 New Level 60 Interactive Hubs & 5 Masterclass Guides (Dec 27–28):** Track Weekly Lockouts & Undermine Reals, plan Hardcore runs, build BiS Enchant shopping lists (\`FMSL1:\` export to ForeverMarket), and explore our 28-spec SR Matrix, Raid Budget Calculator, and 23-Boss Dispel/Macro Grid.`
    },
    {
      "id": "news-119",
      "title": "Feast of Winter Veil Presents Open (Ends Jan 2) + Holiday Hotfixes: Cosmetic Winter Hats & Winter Wonderform Restored",
      "source": "Blizzard Live Events & Hotfixes (Dec 15–25, 2026)",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 25, 2026",
      "tag": "Holiday Event",
      "url": "https://www.wowhead.com/forever/event=141/feast-of-winter-veil",
      "guideId": "guide-winter-veil-forever",
      "summary": "Final days of Winter Veil! Wrapped presents under the trees in Ironforge and Orgrimmar remain open through January 2, 2027. Plus holiday hotfixes: Red & Green Winter Hats converted from Cloth to Cosmetic for all classes (Dec 17) and Powderfuse Port's Winter Wonderform fixed (Dec 18).",
      "content": `Feast of Winter Veil runs through **January 2, 2027** — don't forget to unwrap the holiday presents beneath the Winter Veil trees in **Ironforge** and **Orgrimmar** before the event closes:

• **Unwrap Your Presents (Dec 25 – Jan 2):** Visit Greatfather Winter's trees in Ironforge (The Commons) or Orgrimmar (Valley of Strength) on every character to unwrap seasonal gifts, including the new Patch 1.60.1 quest **A Winter Veil Gift** (\`quest=99145\`), *Gently Shaken Gift*, and *Carefully Wrapped Present*.
• **Dec 17–18 Winter Veil Hotfixes:**
  - **Cosmetic Winter Hats (Dec 17):** **Red Winter Hat** (\`item=21524\`) and **Green Winter Hat** (\`item=21525\`) were converted from *Cloth* to **Cosmetic** so Plate, Mail, and Leather classes can equip and transmog them freely!
  - **Winter Wonderform Restored (Dec 18):** The goblins of Powderfuse Port fixed the *Winter Wonderform* so players can transform into winter helpers again.
  - **Winter Reveler Fixes (Dec 17):** Winter Revelers no longer transform into non-festive humans when slain, and dead Winter Revelers no longer spread cheer under the mistletoe.
• **Full Holiday Walkthrough:** Check our updated [Feast of Winter Veil 2026 Guide](#guides/guide-winter-veil-forever) for quests, cookies, and all 4 Festive Transmog sets.`
    },
    {
      "id": "news-122",
      "title": "Unannounced Hotfixes — December 22, 2026: Mana Food & Drink Up ~25%, Sonya Darkhallow's Shadow Sphere Nerfed & Felblood Soul Bag Holds 36 Shards",
      "source": "ForeverChanges.pro (client & cache diffs)",
      "sourceType": "community",
      "author": "ForeverChanges.pro",
      "date": "December 22, 2026",
      "tag": "Unconfirmed Hotfix",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "Server-side changes found with the December 22 maintenance that Blizzard has not announced: most level 45–60 mana food and drink restores about 25% more mana, Sonya Darkhallow's Shadow Sphere in Barrow Deeps hits 25% softer, the Felblood Soul Bag holds 36 shards, and several consumable and item-proc spells no longer scale with spell power.",
      "content": `ForeverChanges.pro found these changes in live-realm caches and client build **1.60.1.71619** around the December 22 maintenance. Apart from the Mage buffs and the *Volley*/*Blizzard* line-of-sight change (see our Dec 22 Mage tuning post), **Blizzard has not posted notes for them**, so treat them as unconfirmed.

• **Raids (Barrow Deeps):** *Sonya Darkhallow*'s *Shadow Sphere* now deals **18** damage (was 24), **25% less**.
• **Items — Mana Food & Drink (about +25% mana, health unchanged):**
  - *Blessed Sunfruit Juice*, *Bottled Alterac Spring Water*, *Enriched Manna Biscuit*, *Essence Mango*, *Alterac Manna Biscuit* and the *Enriched Rations* of Warsong Gulch, Arathi Basin and Darkspear Islands: **919** mana over 30 sec (was 735).
  - *Iron Rations*: **689** (was 551) · *Soulbound Morning Glory Dew*: **611** (was 489) · *Field Rations*: **459** (was 367).
  - *Fizzy Energy Drink*: **375** over 21 sec (was 300) · *Raw Greater Sagefish*: **263** (was 210) · *Raw Sagefish*: **94** (was 75).
• **Items — No More Spell Power Scaling:** These now deal base damage only (spell power coefficient set to **0**): *Dragonbreath Chili* (was 1), *Shadow Oil*'s *Shadow Bolt* (was 0.56), *Frost Oil*'s *Frostbolt* (was 0.269), *Arcane Infused Gem*'s *Arcane Detonation* (was 1) and *Venomhide Poison* (was 0.25). Four item procs that cast *Fireball*, *Frostbolt*, *Chain Lightning* or *Lightning Shield* also lost spell power scaling.
• **Items — Other:**
  - *Felblood Soul Bag*: holds **36** Soul Shards (was 30).
  - *Magic Candle* now casts its own *Fireball* for **15–23** Fire damage plus 2 over 4 sec (was the Mage's rank 1 *Fireball*, 16–25). *Sprouted Frond* now casts its own *Lesser Heal* with the same **89–106** healing.
  - *Scarlet Judge's Mace* was also updated in the client cache.
• **UI:** A new **Prefer TCP** network option was added to the game settings.`
    },
    {
      "id": "news-118",
      "title": "Mage Class Buffs LIVE (+9%–19% Arcane & Fire) + Client Build 1.60.1.71619: Pet Creature-Type Scaling, Arcanum of Rapidity Spell Haste & Known Crash Alert",
      "source": "Blizzard Blue Post (Kaivax) · ForeverChanges.pro Build 71619",
      "sourceType": "blizzard",
      "author": "Kaivax (Blizzard Entertainment)",
      "date": "December 22, 2026",
      "tag": "Class Tuning",
      "url": "https://foreverchanges.pro/",
      "guideId": "guide-class-mage-60",
      "summary": "Announced Dec 21 and LIVE with Dec 22 (US) / Dec 23 (EU) maintenance: 7 Arcane & Fire Mage spells buffed +9% to +19% (Arcane Wrath +19%, Arcane Blast +14%, Arcane Missiles/Fireball +13%, Scorch +12%, Pyroblast +11%, Fire Blast +9%). Build 1.60.1.71619 also rolls up pet creature-type AP/SP scaling (8 categories), Arcanum of Rapidity +1% Spell Haste, Volley/Blizzard LoS, and Sniper Shot shared rank CDs.",
      "content": `Blizzard deployed targeted **Mage DPS buffs** alongside **Client Build 1.60.1.71619** during weekly maintenance on **December 22 (US) / December 23 (EU)** (announced Dec 21 by Kaivax):

• **Mage Class Tuning (NOW LIVE — 7 Spells Buffed +9% to +19%):**
  - **Arcane Wrath:** Base damage increased by **+19%**.
  - **Arcane Blast:** Base damage increased by **+14%**.
  - **Arcane Missiles:** Base damage increased by **+13%**.
  - **Fireball** *(non-periodic impact damage)*: Increased by **+13%**.
  - **Scorch:** Base damage increased by **+12%**.
  - **Pyroblast** *(non-periodic impact damage)*: Increased by **+11%**.
  - **Fire Blast:** Base damage increased by **+9%**.
  - *Note:* Frost Mage received no changes in this pass; Blizzard confirmed further class balance evaluation will resume in **January 2027**.
• **Client Build 1.60.1.71619 Rollups & Datamined Live Changes:**
  - **Pet Creature-Type Scaling (Hunter & Warlock):** Hunter pets, *Summon Hawk*, and Warlock demons now inherit master Attack Power (and Warlock demon Spell Damage) against **8 specific creature types** (*Beast, Dragonkin, Demon, Elemental, Giant, Undead, Humanoid, Mechanical* — e.g., Beastslayer, Argent Avenger, Blessed Wizard Oil).
  - **Arcanum of Rapidity Buff:** Now grants **+1% Haste** affecting **both Attack Speed and Spell Casting Speed** (huge caster head/leg enchant option!).
  - **Spell & Economy Cleanups:** Shared cooldown enforced across *Sniper Shot* ranks; explicit line-of-sight rules coded into *Volley* and *Blizzard*; spell power coefficient set to **0** on *Dragonbreath Chili*, *Shadow/Frost Oil*, *Arcane Infused Gem*, and *Venomhide Poison*; *Shaper's Terrace* outlier gold farm nerfed.
• **⚠️ Known Client Bug in Build 1.60.1.71619:** Players in large battlegrounds (especially Alterac Valley) are reporting an **Error #132** (\`ACCESS_VIOLATION\` in \`Blizzard_Menu / SecureTypes.lua\`) triggered when \`PLAYER_FLAGS_CHANGED\` updates Friends/Ignore dropdown menus during heavy BG combat.`
    },
    {
      "id": "news-121",
      "title": "Unannounced Hotfixes — December 21, 2026: Dreamless Sleep Potions & Lily Root Heal 25% More, New Barrow Deeps Epics & Bastion Tooltip Fix",
      "source": "ForeverChanges.pro (client & cache diffs)",
      "sourceType": "community",
      "author": "ForeverChanges.pro",
      "date": "December 21, 2026",
      "tag": "Unconfirmed Hotfix",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "A December 21 server hotfix with no Blizzard notes: Dreamless Sleep and Greater Dreamless Sleep Potions, Lily Root and Blessed Sunfruit heal 25% more, new Barrow Deeps epics plus the Ravenlock's War Horn trinket appeared in the data, and the Warrior Bastion tooltip now clarifies Physical damage.",
      "content": `ForeverChanges.pro first saw these changes at **18:11 UTC on December 21** in the game cache of the December 18 client. **Blizzard has not posted notes for this hotfix**, so treat it as unconfirmed.

• **Items — Healing Consumables (+25% health):**
  - *Dreamless Sleep Potion*: **1,500** health over its sleep (was 1,200). Mana unchanged at 1,200.
  - *Greater Dreamless Sleep Potion*: **2,624** health (was 2,100). Mana unchanged at 2,100.
  - *Lily Root*: **1,000** health (was 800).
  - *Blessed Sunfruit*: **25%** more health over its duration.
• **Raids (Barrow Deeps):** New epic items appeared in the game data (**drop sources not yet confirmed**):
  - *Destructive Bindings*, *Worldbreaker Belt*, and *Doomwarden Spaulders* (item level **72**, in the data since Dec 19).
  - *Ravenlock's War Horn*: epic trinket (item level **65**) that summons *Loren Ravenlock* to fight *Umbrinoth*.
• **Classes:**
  - **Warrior (Protection):** The *Bastion* tooltip now clarifies it increases all **Physical** damage dealt by **2/4/6/8/10%** while a shield is equipped (verified in client build 1.60.1.71619; the 1.60.2 PTR carries the same wording).`
    },
    {
      "id": "news-117",
      "title": "A Letter From the WoW Forever Team (Dec 19): Slower Tuning Cadence Ahead & January 2027 Roadmap Teased",
      "source": "Blizzard Official Blue Post (Kaivax)",
      "sourceType": "blizzard",
      "author": "Kaivax (Blizzard Entertainment)",
      "date": "December 19, 2026",
      "tag": "Dev Letter",
      "url": "https://us.forums.blizzard.com/en/wow/",
      "summary": "Posted Dec 19 by Kaivax: After weeks of decisive launch hotfixes (600+ item buffs, raid retuning, and class passes), the WoW Forever team confirms this rapid pace of sweeping changes will NOT be the permanent norm going forward — and promises more news on future content & systems in January 2027.",
      "content": `Community Manager **Kaivax** shared an official holiday letter from the *World of Warcraft: Forever* development team on **December 19, 2026**:

> *"As you've no doubt noticed, WoW Forever has seen a variety of sizable changes over the past few days and weeks as players took on new content for the first time and we received a lot of new data. We want to take a moment to let you know that it's our intention that the magnitude and frequency of changes over the past month will not be the norm going forward. It has been important that we fix issues and make adjustments decisively in these early days, while most players are still working their way through leveling and gearing up their characters. We appreciate everyone who have joined us on this journey, and we look forward to talking more with you in the new year about our plans for future content, systems, and other subjects that are of interest to WoW Forever players. Thank you very much, and have a happy holiday!"*

• **Key Takeaway:** Expect steadier, less disruptive patch cycles as launch stabilization winds down, with full details on 2027 content, class tuning follow-ups, and systems landing in **January 2027**.`
    },
    {
      "id": "news-116",
      "title": "WoW: Forever Hotfixes — December 17 & 18, 2026: Camping Buffs Pause Instead of Wiping, Warrior Iron Will Fix, Fallen Warden Spirit Teleport & Level 40 Class Riding Recovery",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 18, 2026",
      "tag": "Hotfixes",
      "url": "https://us.forums.blizzard.com/en/wow/",
      "guideId": "guide-world-buffs-stacking-rules",
      "summary": "Major Dec 17–18 QoL & bugfix wave: Camping buffs now pause at 0 value instead of vanishing when overlapped by a class buff; Warrior Iron Will fixed; Mage Arcane Wrath/Counterspell fixed with Arcane Subtlety & Eureka!; Barrow Deeps Fallen Warden spirit teleport + unlocked Cache of the Wardens; Blackmaw/Maraudon group quest loot fixes; Venomhide Ravasaur riding req removed; Paladin/Warlock Lv40 riding recovery NPCs.",
      "content": `Official **December 17–18, 2026** live hotfixes across systems, classes, dungeons, raids, and mounts:

• **Camping Buffs Quality-of-Life Overhaul (Dec 17–18):**
  - **No More Lost Camp Buffs (Dec 18):** Camping buffs are **no longer wiped/removed** when you receive an overlapping class buff (e.g., *Power Word: Fortitude* over *First Aid Kit*). Instead, the Camping buff dynamically shifts to **0 value** while the stronger non-camping buff is active and **automatically resumes its full effect** once the class buff expires or is canceled!
  - **Camp Chair Fix (Dec 17):** *Leader of the Pack* and *Moonkin Aura* no longer improperly stack with the *Camp Chair* camping buff.
• **Classes (Dec 17–18):**
  - **Warrior (Dec 18):** Fixed a bug where *Iron Will* failed to grant its intended duration reduction to Fear and Stun effects.
  - **Mage (Dec 17):** *Arcane Wrath* and *Counterspell* now properly benefit from *Arcane Subtlety* (and *Arcane Wrath* benefits from the Gnome racial *Eureka!*).
  - **Warlock (Dec 17):** Fixed an issue where *Rain of Fire*'s channel was incorrectly scaling with Haste.
• **Dungeons & Raids (Dec 17–18):**
  - **The Barrow Deeps:** Dead players can now speak to a ghostly **Fallen Warden** near the Winterspring entrance to teleport their spirit straight to the Mount Hyjal entrance (Dec 17); fixed *Conqueror of the Deeps* credit for *Del'lynar Songwood* & *Sonya Darkhallow* (retroactive credit awarded; Legacy Points apply on next clear); resolved stuck-in-combat bugs inside *Seat of the Raven* and made *Cache of the Wardens* spawn unlocked and lootable by all participants (Dec 18).
  - **Hyjal Summit (Dec 17):** Reset and scripting fixes for *Elder Minderel*, *Council of Thorns*, and *Anara Chillwind*; clarified *The Wild King*'s Dec 16 HP nerf was **-40%** (the earlier 60% note was a typo).
  - **Blackmaw Hold & Maraudon (Dec 18):** *"The Reliquary of Tyr"* quest item in Blackmaw Hold can now be looted by multiple group members simultaneously; *Shadowshard Fragments* in Maraudon now drop for all group members; fixed erratic spell behavior inside *Gadgetzan*.
• **Items & Mounts (Dec 17–18):**
  - **Ranged Set Bonuses (Dec 18):** Creature-specific Attack Power set bonuses now properly apply to Ranged Attack Power.
  - **Paladin & Warlock Level 40 Riding Recovery (Dec 18):** Added dialogue options at *Danitha Morr*, *Lord Grayson Shadowbreaker*, *Zevrost*, and *Ursula Deline* to grant free Apprentice Riding to characters who missed it on their level 40 class mount quests.
  - **Darkmoon Card: Heroism & Venomhide Ravasaur (Dec 17):** Fixed *Darkmoon Card: Heroism* granting bonus proc rates improperly inside cities/strongholds; *Venomhide Ravasaur* no longer requires Raptor Riding.`
    },
    {
      "id": "news-115",
      "title": "Massive Tier 1 Raid Nerfs (Dec 16) + Big Bauble Bag 22-Slot Quest Reward Fix (Dec 15): Hyjal, Barrow Deeps & Onyxia (-33% HP) Retuned — Umbrinoth Untouched",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 16, 2026",
      "tag": "Raid Update",
      "url": "https://us.forums.blizzard.com/en/wow/",
      "guideId": "guide-tier1-barrow-deeps-hyjal-prep",
      "summary": "Blizzard acknowledged launch raid tuning 'missed the mark' and drove prohibitive consumable costs: trash cut -15% HP / -10% melee across Barrow Deeps & Hyjal, sweeping boss nerfs (Onyxia -33% HP, The Wild King -40% HP / -60% Dreamfall, Vaelorian -40% HP, Bandalar/Gloomlurker -30% melee, Kathris -20% HP, Well of Sorrow timer extended), while Secret Boss Umbrinoth stays UNNERFED. Plus Dec 15: 'The Wild King Must Die' now rewards Big Bauble Bag (22-slot)!",
      "content": `On **December 16, 2026**, Blizzard deployed a sweeping round of **Tier 1 Raid difficulty nerfs** across *Hyjal Summit*, *The Barrow Deeps*, and *Onyxia's Lair* — openly acknowledging that launch tuning "missed the mark" and made consumable costs unsustainable during early progression:

• **Trash Nerfs (Barrow Deeps & Hyjal Summit):** All non-encounter enemies received **-15% Health** and **-10% Melee Damage**.
• **Hyjal Summit (20-Player) Headline Boss Nerfs:**
  - **The Wild King:** Health **-40%** *(clarified Dec 17 from an initial 60% typo)*, melee damage **-30%**, *Dreamfall* damage **-60%**.
  - **Bandalar:** Melee damage **-30%**, *Thorns Aura* damage **-40%**.
  - **Time-Lost Battalion (Vaelorian):** *Vaelorian* health **-40%**, melee damage **-20%**.
  - **Old Gloomlurker:** Melee damage **-30%**.
  - **Kathris the Haunted:** Health **-20%**, *Fragmented Soul* health **-80%**, and *Tortured Mind* adjustments.
• **The Barrow Deeps (10-Player) Headline Boss Nerfs:**
  - Broad health and melee damage cuts across *Chillhowl*, *Khalith the Dreadspinner*, *Broodweaver Arrax*, *Amethrax*, and *Elder Tangleclaw*, plus an **extended enrage timer on Well of Sorrow**.
  - **🔥 The One Exception — Umbrinoth:** The secret 9th boss **Umbrinoth** was **explicitly excluded** from all nerfs so he stays an elite optional challenge for hardcore progression groups.
• **Onyxia's Lair (40-Player):** **Onyxia's health cut by -33%**, and *Onyxian Lair Guards* & *Whelps* health cut by **-30%**.
• **Dec 16 Warrior Fix:** Fixed a bug preventing Fury Warriors' newly reworked *Enrage* talent from properly granting its damage increase upon being critically struck.
• **Dec 15 Hyjal Capstone Reward — Big Bauble Bag (22-Slot Bag!):** *"The Wild King Must Die"* (final step of Jereman's 3-part Hyjal raid chain) now rewards **Big Bauble Bag** (Unique BoP **22-slot bag** — the largest standard bag in Forever!) plus Guardians of Hyjal reputation. Players who completed the quest before the fix can claim it retroactively from **Rix Xizzix** in Booty Bay (\`/way 28.4, 75.8\`).`
    },
    {
      "id": "news-114",
      "title": "Patch 1.60.2 PTR NOW OPEN & Hardcore Ruleset Officially Launches February 4, 2027! Plus Sundered Armor Rework & Datamined Mounts",
      "source": "Blizzard Official Announcement (Kaivax) · PTR 1.60.2 Datamining",
      "sourceType": "blizzard",
      "author": "Kaivax (Blizzard Entertainment)",
      "date": "December 16, 2026",
      "tag": "Patch 1.60.2 PTR",
      "url": "https://us.forums.blizzard.com/en/wow/",
      "guideId": "guide-hardcore-launch-prep",
      "summary": "Blizzard opened the Patch 1.60.2 PTR on Dec 15 and enabled Hardcore testing on Dec 16, locking in the official global Hardcore launch for February 4, 2027 (3:00 PM PST)! Confirmed: Self-Found mode, Free Mortal Transfers, 12 Hardcore Legacy Points, 'the Undying' / 'the Lone Survivor' titles, unified Sundered Armor debuff, Skyborne SD/HD models, and Golden Rooster / Golden Sea Turtle mounts.",
      "content": `Blizzard opened the **Patch 1.60.2 Public Test Realm (PTR)** on **December 15** (selectable in Battle.net under *PTR (WoW: Forever)*) and enabled **Hardcore Ruleset testing** on **December 16**, locking in the official global Hardcore launch date:

• **Hardcore Ruleset Global Launch: Thursday, February 4, 2027 at 3:00 PM PST!**
  - **Permadeath & Free Mortal Transfer:** Death is permanent on Hardcore realms (no resurrections), with **free transfers** to move fallen characters onto non-Hardcore megarealms.
  - **Optional Self-Found Mode:** Character-creation toggle that disables trading, Auction House, and player mail — rely strictly on drops, vendors, and your own crafting.
  - **Dedicated Hardcore Legacy Track:** Isolated one-way track introducing **12 Hardcore-only Legacy Point achievements** (level milestones up to 50 and solo-kill elite challenges) plus exclusive Level 60 titles: **the Undying** (Hardcore) and **the Lone Survivor** (Self-Found Hardcore).
  - **Classic Hardcore Guardrails:** 24-hour sub-60 dungeon lockouts, disabled Battlegrounds, anti-kiting mob leashing, no Bubble-Hearth escapes, and **Mak'gora (Duel to the Death)**.
• **Patch 1.60.2 PTR Systems & Datamining Highlights:**
  - **⚔️ Unified "Sundered Armor" Debuff:** Warrior *Sunder Armor* and Rogue *Expose Armor* have been merged into a single shared 5-stack debuff (**Sundered Armor**), ending the Classic conflict where Rogues and Warriors overwrote or blocked each other's armor shred!
  - **Visuals, Titles & Mounts:** Early **Skyborne SD/HD model-swapping** assets (plus creature/Druid form & Shaman totem swap support), account-wide profession titles (*Miner, Chef*, etc.), and two datamined epic mounts (**Golden Rooster** & **Golden Sea Turtle**).
• **Prepare Early:** Read our updated [Hardcore Launch Prep Guide](#guides/guide-hardcore-launch-prep) for Feb 4 survival tiers and rules.`
    },
    {
      "id": "news-113",
      "title": "Barrow Deeps Vord'anaar Prison UNLOCKED & Secret 9th Boss UMBRINOTH Solved & Defeated! (World First: ice bear · Drops iLvl 72–75 Loot & Quel'Shalla)",
      "source": "WoW Forever Raid Community · Method.gg · Warcraft Logs",
      "sourceType": "community",
      "author": "WoW Forever Raid Coverage",
      "date": "December 16, 2026",
      "tag": "Secret Boss",
      "url": "https://www.warcraftlogs.com/forever/",
      "guideId": "guide-barrow-deeps-boss-guide",
      "summary": "Week 2 raiders hit Watchers Honored, forged Brooch of the Wardens, cleared Vord'anaar Prison (Ravus & Darlissa, Del'lynar Songwood, Sonya Darkhallow), and uncovered the hidden 9th boss — Pit Lord Umbrinoth! Resurrect Sonya Darkhallow's corpse to open his lair. US guild ice bear (POLAR) claimed World First Dec 15 (16 pulls) for iLvl 72–75 drops & Quel'Shalla.",
      "content": `With **The Watchers (Honored)** and **Brooch of the Wardens** unlocked during Week 2, **The Barrow Deeps** revealed its entire endgame — including a **hidden 9th raid boss** that Blizzard deliberately left unnerfed on December 16:

• **Vord'anaar Prison (Bosses 6–8) Now Open:**
  - **6. Ravus and Darlissa:** Shared health pool (*Eternal Bondage*); 2-tank corner split, CC *Primal Attraction* charmed players immediately before they empower Darlissa (7 stacks = wipe), and drop *Out With a Bang* shadow pools at room edges.
  - **7. Del'lynar Songwood:** Two 4-player soak groups alternating *Arcane Orb* charges around *Arcane Vulnerability*, dodge *Arcane Images* & teleport mana pools, and pre-top for *Time Stop*.
  - **8. Sonya Darkhallow:** Tank with back to wall and swap every *Forceful Kick*, spread 13+ yds for *Fan of Knives*, stack tightly during 75%/50%/25% *Dark Phases*, and instantly hard-swap to kill **Avatar of Vengeance** (~20%, grants 99% DR).
• **🔥 Secret 9th Boss — Umbrinoth (Pit Lord):**
  - **How to Summon:** After defeating **Sonya Darkhallow** (and progressing *The Darkened Glaive* chain from *Sonya's Darkened Glaive*), **cast a resurrection spell on Sonya's corpse** and speak to her to unlock a green-lit passage leading down to **Umbrinoth**.
  - **World First:** US guild **ice bear** *(now POLAR)* claimed Global World First on **December 15, 2026** (16 pulls), followed by EU first public kill from **Центури Трайб** on **December 16** (16 pulls).
  - **Why He's Brutal (Excluded from Dec 16 Nerfs):** Strict **8:30 hard berserk** (~5,500 raid DPS check; many teams run 1T/3H/6D), heavy *Infernal Slash* tank hits, *Rain of Chaos* raid pulses (Fire Res helps), split dispels (*Mark of Doom* = Druid/Mage decurse; *Mark of Chaos* = Priest/Paladin magic dispel), add waves at **80% Fel Imps / 60% Enraged Felguard / 40% Felhunters**, and an all-in **20% Burn Phase**.
  - **Notable Loot (iLvl 72–75):** **Armplates of Dominion** (iLvl 75 chase plate wrists, ~3% drop), *Umbrinoth's Heart* (healer neck), *Deepburn Mantle*, *Legionmaster's Handgrips*, *Defiance Waistcord*, *Legwraps of Gathering Flame*, *Darklash Girdle*, *Warhide Vest*, *Fallen World Girdle*, plus the hidden questline sword **Quel'Shalla, the Perfect Darkness**!
• **Updated Full 9-Boss Guide:** See our newly expanded [Barrow Deeps Complete 9-Boss & Macros Guide](#guides/guide-barrow-deeps-boss-guide) for full role breakdowns and copy-paste \`/rw\` macros!`
    },
    {
      "id": "news-112",
      "title": "Over 350 Raid & Tier 1 Items Buffed — NOW LIVE! Onyxia, Barrow Deeps, Hyjal Summit & All 18 Tier 1 Sets Upgraded to iLvl 68–72",
      "source": "Wowhead Forever Datamining (#384226) · Blizzard Live Hotfixes",
      "sourceType": "community",
      "author": "WoW Forever Itemization Team",
      "date": "December 14, 2026",
      "tag": "Raid Update",
      "url": "https://www.wowhead.com/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226",
      "guideId": "guide-tier1-barrow-deeps-hyjal-prep",
      "summary": "NOW LIVE Dec 14: 375 items buffed across Onyxia's Lair (19), The Barrow Deeps (42), Hyjal Summit (159), all 18 Tier 1 Class Sets & tokens (110+), and Quel'Serrar. Early armor bumped to iLvl 68, raid weapons & shields to iLvl 70 (~67 DPS 2H / ~51.5 DPS 1H), and late-boss drops + T1 Chest/Legs up to iLvl 72 — fully synced across our Raid Hub, BiS Planner, Codex Item DB, and ForeverDungeonJournal.",
      "content": `Blizzard's **December 14 Tier 1 Raid Items Overhaul** is **NOW LIVE**, upgrading **375 items** across *Onyxia's Lair*, *The Barrow Deeps*, *Hyjal Summit*, all 18 *Tier 1 Class Sets*, and *Quel'Serrar*:

• **New Tier 1 Item-Level Ladder (Up From Flat iLvl 65):**
  - **iLvl 68:** Early & mid-wing raid armor, rings, necks, cloaks, Tier 1 Helms, and *Onyxia's Lair* armor/trinkets (*Shard of the Scale*, *Sapphiron Drape*, *Ring of Binding* +6 Def / +0.5% Expertise).
  - **iLvl 70:** All raid weapons, wands, bows, shields, off-hands, mid-to-late Hyjal drops, Tier 1 Shoulders/Hands/Boots, and **Quel'Serrar** (82–124 dmg, **51.5 DPS**).
  - **iLvl 72:** Late-wing & end-boss Hyjal Summit drops (*Council of Thorns*, *Nythus the Dreambound*, *The Wild King*) plus Tier 1 Chests & Leggings.
• **Headline Weapon & Stat Buffs:**
  - **2H Raid Weapons (~67.0 DPS):** *Hexcalibur* (iLvl 70, Speed 3.2 → 3.4, **67.1 DPS**, +28 Str / +20 Sta / +16 Int / **+13 Holy SP**), *Wyr'raendor, the Rotcleaver* (iLvl 70, Speed 3.4 → 3.7, **67.0 DPS**, +29 Str / +24 Sta), *Blackmaw Chopper* (**67.1 DPS**, +32 Agi / +1.5% Hit), *Strataspike* (**67.1 DPS**), *Sorlandris* (**67.2 DPS**).
  - **1H Melee & Caster Weapons:** *Vis'kag*, *Deathbringer*, *Rumination* (+24 AP), *Deepscar Knucklebreaker*, *Yjn'raathma* (+1.1% Hit), and *Secare'alas* (+1.3% Hit) all jumped to **iLvl 70 (~51.3–51.6 DPS)**; *Key to the Kingdom* gained **+1.0% Crit & +98 SP**; *Gallowsbough* jumped to **+184 Heal / +61 SP & +1.5% Crit**; *Matron's Call* hit **+184 Heal / +61 SP & +5 Int**.
  - **Broad Stat Reallocation:** Sweeping upgrades replacing raw Stamina/Spirit/Resistance bloat with **Hit, Crit, Expertise, Haste, Spell Power, Healing, and Attack Power** (notably *Eskhandar's Collar* shifted from Dodge to **+22 AP**, and *Ring of Binding* gained **+0.5% Expertise**).
• **100% Synced Across Site & Addon:** Every updated item is live now in our [Tier 1 Raid Hub](#codex/raids), [Level 60 Tier 1 BiS Planner](#bis) (with role-shifted slots re-audited across all 28 specs), [Codex Item Database](#codex/database), and **ForeverDungeonJournal**!`
    },
    {
      "id": "news-111",
      "title": "Editorial: The Rogue Monopoly & The Frost Abyss — Dissecting Week 1 Barrow Deeps Raid Logs, Sims vs. Reality & Who Needs Buffs Next",
      "source": "WoW Forever Compendium Editorial",
      "sourceType": "editorial",
      "author": "WoW Forever Editorial Team",
      "date": "December 14, 2026",
      "tag": "Site Editorial",
      "url": "https://www.warcraftlogs.com/forever/",
      "guideId": "guide-t1-raid-dps-meta-analysis",
      "image": "images/editorial/barrow-deeps-wcl-dps-2026-12-14.png",
      "imageAlt": "Warcraft Logs Forever Barrow Deeps DPS rankings across all percentiles and normalized scores as of December 14, 2026",
      "imageCaption": "Warcraft Logs Forever — Barrow Deeps (All Bosses, All Percentiles, Normalized Scores) as of December 14, 2026. Only the 5 open bosses meet the 50-kill public threshold while Vord'anaar Prison remains Watcher-gated.",
      "summary": "Our Week 1 DPS meta deep dive using live December 14 Barrow Deeps Warcraft Logs: all 3 Rogue specs lock down the top 4, Affliction & Shadow Priest lead casters, hybrids shine, all 3 Mage specs sit in the bottom 5, plus 5 log traps players misread and our prioritized class buff wishlist.",
      "content": `Five days into Tier 1 raiding, public **Barrow Deeps** Warcraft Logs (as of **December 14, 2026**) paint a dramatic Week 1 meta picture—and shatter several pre-launch simulator assumptions:

• **The Yellow Wall (All 3 Rogue Specs in the Top 4):**
  - **Subtlety Rogue** (~74.5 median, ~107.2 peak dot) is in a league of its own—its 25th-percentile floor (~66) beats the median of every non-Rogue spec in the game.
  - **Assassination** (~69.5) and **Combat** (~61.5) claim #2 and #4, thriving in a zero-World-Buff raid ruleset where Energy regeneration and mobile burst never stall.
• **Classic+ Hybrids & DoT Casters Shine:**
  - **Affliction Warlock (#3, ~63.0)** and **Shadow Priest (#5, ~58.5)** lead all casters thanks to movement-proof DoT uptime and 10-man utility.
  - **Enhancement Shaman (#7, ~91.8 ceiling)**, **Elemental Shaman (#9)**, **Balance Druid (#11)**, and all three **Hunter** specs (#10/#12/#13 within ~1.3 points of each other!) show remarkably healthy mid-pack balance.
• **5 Log Traps Players Misread Before Rerolling:**
  - **Vord'anaar Prison Blindspot:** Only Bosses 1–5 meet the 50-public-kill threshold; Bosses 6–8 are still gated behind *The Watchers* Honored (*Brooch of the Wardens*).
  - **Outlier Compression:** Subtlety/Assassination pushing ~103–107 normalized scores visually flattens spots #6–#18, which are actually within ~6 points of each other.
  - **Dots Beat Boxes:** **Feral Druid (#14 median ~50.8)** has an **~89.0 peak dot**—out-peaking Shadow Priest, Demo Warlock, and every Hunter and Mage when played at the ceiling.
  - **Incoming Whiplash:** The **now-live Dec 14 Raid Loot Overhaul (375+ items buffed)** and tomorrow's **Dec 15 Warrior & Healer Class Tuning** will immediately reshape weapon-scaling specs.
• **Our Buff Wishlist (After Dec 15 Maintenance):**
  - **🚨 Urgent — Frost Mage (#20, ~42.0 median / ~68.8 ceiling):** Needs a PvE-only boss damage bump (+15–20% on max-rank Frostbolt / Freeze-immune Shatter value) after catching collateral damage from Dec 11's PvP *Winter's Chill* nerf.
  - **🔥 High Priority — Fire/Arcane Mage & Destruction Warlock:** Direct-cast casters (#15–#18) need stronger turret payoff and cleaner mana sustain to offset Forever's modern movement mechanics.
  - **🛡️ Wait & Watch — Arms/Fury Warrior & Ret Paladin:** Let Dec 14 raid weapons and Dec 15 *Mortal Strike* (150%) / *Spearing Strike* (+15 Rage) / *Enrage* buffs hit Week 2 logs first.
  - **⚖️ Subtlety Rogue:** Buff struggling casters upward first, then apply a gentle ~6–8% ceiling trim only if Subtlety still sits 10+ normalized points ahead in 20-man Hyjal Summit.`
    },
    {
      "id": "news-110",
      "title": "Dawn Waker Secret SOLVED! 40-Player Altairus Finale on Zephras Isle Unlocks Eluvi'tor & Shen'dorei Wisp Pet",
      "source": "WoW Secret Finding Discord · Wowhead · Icy Veins",
      "sourceType": "community",
      "author": "WoW Secret Finding Community",
      "date": "December 13, 2026",
      "tag": "Secret Solved",
      "url": "https://www.wowhead.com/forever/guide/dawn-waker-secret-walkthrough",
      "summary": "WoW Forever's flagship multi-zone secret chain has finally been solved! Placing the bound Ancient Hilt in Altairus's breath during a 40-player Zephras Isle raid and channeling Eluvi'ana + Quel'Serrar onto it rewards the epic main-hand sword Eluvi'tor (The Dawn Waker) and the Shen'dorei Wisp companion pet.",
      "content": `The multi-week **Dawn Waker** secret hunt in *World of Warcraft: Forever* has officially been solved by the secret-finding community:

• **The Finale (Zephras Isle — 40-Player Raid):** After completing the 7-zone cleansing ritual and binding the **Ancient Hilt** with an *Arcanum of Binding* at Prince Tortheldrin in Dire Maul West, bring a 40-player raid to **Altairus, Caller of the North Wind** at the *Ruins of Ban'aethal* on Zephras Isle (\`58.1, 24.1\`).
• **Breath & Dual-Blade Channel:** Place the bound **Ancient Hilt** directly in front of Altairus so his signature breath attack heats it, then have two players wielding **Eluvi'ana** and **Quel'Serrar** *(or Quel'shalla)* channel their blades onto the hilt simultaneously.
• **Confirmed Rewards:**
  - **Eluvi'tor** (*The Dawn Waker*, Item \`284042\`): Epic Level 55 Main-Hand Sword (32–68 damage, 1.50 speed, 33.3 DPS, +8 Spirit; **Use:** *Shen'dorei Spirit* — +25 Spirit and 100% combat Health regeneration for 20 sec, 3-min cooldown).
  - **Shen'dorei Wisp** (Item \`282291\`): Non-combat companion pet.
• **Updated Walkthrough:** Our full [Dawn Waker Secret Guide](#guides/guide-dawn-waker-secret) and Exploration & Secrets checklist have been updated with the complete solved steps.`
    },
    {
      "id": "news-109",
      "title": "Tier 1 Race to World First Recap: Vexillum Claims World First Hyjal Summit (13/13), Hanterbart Takes Onyxia in 9 Min",
      "source": "Warcraft Tavern · Archon · Community Coverage",
      "sourceType": "community",
      "author": "WoW Forever Raid Coverage",
      "date": "December 13, 2026",
      "tag": "Raid Update",
      "url": "https://www.warcrafttavern.com/forever/",
      "summary": "EU Horde guild Vexillum cleared all 13 bosses of Hyjal Summit (20-player) in ~4h 23m to claim World First ahead of Numen and Progress; Hanterbart downed Onyxia in ~9 minutes; Barrow Deeps bosses 6–8 remain gated behind The Watchers Honored (Brooch of the Wardens).",
      "content": `Results from *World of Warcraft: Forever*'s opening Tier 1 Race to World First (launched December 9, 2026):

• **Hyjal Summit (20-Player, 13 Bosses) — World First:** EU PvP Horde guild **Vexillum** defeated *The Wild King* to complete the first full 13/13 clear in roughly **4 hours and 23 minutes**, edging out top Alliance rivals **Numen** and **Progress** (who battled neck-and-neck through 12/13 before finishing right behind).
• **Onyxia's Lair (40-Player) — World First:** Horde guild **Hanterbart** sprinted through Onyxia's Lair and secured the first kill just **9 minutes** after raid gates opened.
• **The Barrow Deeps (10-Player, 8 Bosses):** Early groups cleared the 5 open bosses on launch night, while the final 3 bosses inside *Vord'anaar Prison* remain reputation-gated behind **The Watchers (Honored)** and crafting the **Brooch of the Wardens**.
• **Raid Guides Live:** Check our full [Hyjal Summit 13-Boss Guide](#guides/guide-hyjal-summit-boss-guide) and [Barrow Deeps 10-Man Guide](#guides/guide-barrow-deeps-boss-guide) for updated post-nerf tactics and raid macros.`
    },
    {
      "id": "news-107",
      "title": "WoW: Forever Class Tuning Incoming — December 15 Maintenance (Announced Dec 12): Major Buffs to Holy Paladin, Disc/Holy Priest, Resto Shaman & Arms/Fury/Prot Warrior",
      "source": "Blizzard Official Blue Post (Kaivax)",
      "sourceType": "blizzard",
      "author": "Kaivax (Blizzard Entertainment)",
      "date": "December 12, 2026",
      "tag": "Class Tuning",
      "url": "https://us.forums.blizzard.com/en/wow/t/wow-forever-class-tuning-incoming-december-15/2447984",
      "summary": "Announced Dec 12 for Tuesday, December 15 maintenance: Massive max-level healer buffs for Paladin (Holy Shock +100% base, Oath of Light 0 mana & +74%/+100% bonuses, Illumination 70%, Infusion of Light no charges), Priest (Soul Warding 60% discount, Penance +100%, Power Infusion self+target & works on PW:S), and Shaman (Riptide 8s CD / 20% SP / initial tick / 50% Chain Heal, Purification cast time, Tidal Focus 2–10%, Mana Tide +25%), plus Warrior PvP/PvE buffs (Spearing Strike generates 15 Rage & bonus vs absorbs, Mortal Strike 150%, Enrage crit+hit, Iron Will 3-pt).",
      "content": `Class tuning announced December 12, 2026 by Kaivax — scheduled to go live with weekly maintenance on **Tuesday, December 15, 2026**:

• **Paladin (Holy Healing Pass):**
  - **Holy Shock:** Base healing (before spell power) increased by **100%**.
  - **Oath of Light:** Bonus to *Holy Shock* increased by **74%** (max-level bonus **600**, was 345). Bonus to *Flash of Light* increased by **100%** (max-level bonus **350**, was 175). **No longer has a Mana cost.**
  - **Infusion of Light:** No longer has charges; now reduces the cast time of *Holy Light* by **1 second for the full 15 seconds**.
  - **Illumination:** Now refunds **70%** of the base mana cost of *Flash of Light*, *Holy Light*, *Light's Vigil*, or *Holy Shock* (was 50%).
  - **Light's Vigil (all ranks):** Mana cost reduced by **20%**.
• **Priest (Discipline & Holy Healing Pass):**
  - **Soul Warding:** Mana discount to *Power Word: Shield* increased to **60%** (was 15%).
  - **Penance:** Base healing increased by **100%**.
  - **Power Infusion:** Now also **always applies its effect to the Priest** as well as the Priest's target.
  - **Power Word: Shield:** Now receives the benefits of *Power Infusion*.
• **Shaman (Restoration Healing Pass):**
  - **Riptide:** Cooldown reduced to **8 seconds** (was 12s); spell power scaling increased to **20% per tick** (was 10%); now triggers an **initial tick on application**; bonus to *Chain Heal* increased to **50%** (was 25%).
  - **Purification:** Now also reduces the cast time of *Healing Wave* and *Chain Heal* by **0.1 / 0.2 / 0.3 / 0.4 / 0.5 seconds**.
  - **Tidal Focus:** Healing spell mana reduction doubled to **2 / 4 / 6 / 8 / 10%** (was 1–5%).
  - **Mana Tide Totem:** Mana granted increased by **25%**.
• **Warrior (Arms, Fury & Protection — PvP & Performance Pass):**
  - **Arms — Spearing Strike:** Now **generates 15 Rage** (was a 15 Rage cost) and deals its increased damage against targets with an active **Physical damage Absorb** (e.g. *Ice Barrier*, *Mana Shield*, *Power Word: Shield*, or *Templar's Bulwark*).
  - **Arms — Mortal Strike:** Now deals **150% weapon damage** (was 100%).
  - **Fury — Enrage:** Now provides a **30% chance** to deal **2/4/6/8/10%** increased Physical damage after taking any damaging attack AND a **100% chance** to deal **5/10/15/20/25%** increased Physical damage after being critically struck (lasts 12 sec). *Dev Note:* The weaker 10% Enrage will only overwrite the 25% crit Enrage if less than 3 seconds remain.
  - **Protection — Iron Will:** Condensed into a **3-point talent** granting **5 / 10 / 15%** duration reduction to Fear and Stun effects (was 5 points for 3–15%).`
    },
    {
      "id": "news-106",
      "title": "WoW: Forever Raid Items Update — Dec 14 Overhaul Announced Dec 12 (NOW LIVE — See 375-Item Patch Above!)",
      "source": "Blizzard Official Blue Post (Kaivax)",
      "sourceType": "blizzard",
      "author": "Kaivax (Blizzard Entertainment)",
      "date": "December 12, 2026",
      "tag": "Raid Update",
      "url": "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823",
      "summary": "Posted Dec 12 by Kaivax: Following player feedback on early Tier 1 raid loot desirability vs pre-raid gear, Blizzard will hotfix a majority of raid drops on Monday, December 14 — improving utility on first-half boss drops and adding modest item-level bumps on latter-half bosses. Raiders are advised to keep existing drops!",
      "content": `Official announcement posted December 12, 2026 by Kaivax:

• **Target Deployment:** Monday, **December 14, 2026** via live hotfixes.
• **Scope:** A **majority of drops** across Tier 1 raids (*Barrow Deeps*, *Hyjal Summit*, and *Onyxia's Lair*) will be updated so they feel genuinely rewarding for heavily pre-raid geared characters.
• **Early vs. Late Raid Tuning:**
  - **First half of each raid:** Primarily improving item **usefulness, stat allocation, and utility** (examples previewed from *Ancient of Decay*, *Vaelorian*, and *Sylvestris Dusksong* in Hyjal Summit).
  - **Latter half of each raid:** Adding **modest item-level increases** alongside stat improvements while respecting WoW: Forever's long-term commitment to minimizing power creep.
• **Action for Raiders:** Blizzard explicitly encourages players to **hang onto all Tier 1 raid drops** currently in their bags or bank — existing items will update automatically once the Monday hotfixes go live.`
    },
    {
      "id": "news-105",
      "title": "WoW: Forever Hotfixes — December 11, 2026 (Posted Dec 12): Massive Alchemy & Consumables Overhaul (1-Hr Elixirs, Cheaper Flasks/Pots), Buffed Supply Crates, Anara Chillwind Round 2 Nerfs & Leveling Absorb Buffs",
      "source": "Blizzard Official Hotfixes & Blue Post",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 11, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Live Dec 11 (posted Dec 12): All 30m stat Elixirs extended to 1 hour, Firewater extended to 30m, 26 Flask/Elixir/Potion herb & vial costs slashed, Damaged Undermine Supply Crates buffed (+Dark Rune & Death Lotus, clutter removed), Anara Chillwind hit with -35% Singularity/Starfall/Lunar Venting nerfs, lower-rank Mage/Priest/Warlock absorbs & Drain Life buffed for leveling, Enchanting raid-craft DE fix, and Frost Mage Winter's Chill lower-rank proc change.",
      "content": `Hotfixes deployed December 11, 2026 (official notes updated December 12):

• **Professions — Alchemy & Raid Consumables Overhaul:**
  - **Durations Extended:** All stat-increase Elixirs with a 30-minute duration now last **1 hour**. *Winterfall Firewater* and *Distilled Firewater* now last **30 minutes** (was 20 min).
  - **Flasks (Herb & Oil Cuts):** *Flask of the Titans* (20 Gromsblood / 6 Stonescale Oil, was 30/10); *Flask of Distilled Wisdom* (20 Dreamfoil / 6 Icecap, was 30/10); *Flask of Supreme Power* (20 Dreamfoil / 6 Mountain Silversage, was 30/10); *Flask of Chromatic Resistance* (20 Icecap / 6 Mountain Silversage, was 30/10).
  - **Potions (Herb & Vial Cuts):** *Major Mana Potion* (2 Dreamfoil / 1 Icecap, was 3/2); *Superior Mana Potion* (1 Sungrass / 1 Blindweed, was 2/2); *Mighty Rage Potion* (2 Gromsblood, was 3); *Major Mender's Potion* (2 Dreamfoil + **Crystal Vial**, was 3 + Imbued); *Major Frenzy Potion* (2 Plaguebloom + **Crystal Vial**, was 3 + Imbued); *Major Spellblasting Potion* (**Crystal Vial**, was Imbued).
  - **Elixirs (16 Recipe Reductions):** *Greater Mageblood* (2 Blindweed / 1 Arthas' Tears), *Phalanx* (2 Sungrass), *Ferocity* (2 Gromsblood), *Cunning* (1 Gromsblood), *Grizzly* (2 Gromsblood), *Whale* (2 Dreamfoil), *Sages* & *Owl* (3 Dreamfoil + **Crystal Vial**), *Shadow Power* (2 Ghost Mushroom), *Greater Arcane* (2 Dreamfoil), *Nature Power* (3 Golden Sansam / 1 Sungrass), *Wicked Regeneration* (1 Dreamfoil), *Greater Spirit* & *Greater Cleric's* (2 Arthas' Tears), *Greater Fortitude* (3 Sungrass), *Distilled Firewater* (1 Gromsblood).
• **Professions — Enchanting:**
  - Disenchanting crafted raid items no longer grants a *Malleable Essence of Nature*.
• **Rewards — Damaged Undermine Supply Crate Overhaul:**
  - Significantly increased material yields with stronger weighting toward high-demand raiding herbs and a substantially higher rare bonus drop chance.
  - Added **Dark Rune** and **Death Lotus** to the crate loot pool (plus higher yields on existing rare drops).
  - Removed clutter drops: *Raw Winter Squid*, *Stonescale Eel*, *Devilsaur Leather*, and *Huge Emerald*.
• **Dungeons & Raids — Hyjal Summit (Anara Chillwind Round 2 Nerfs):**
  - *Singularity* & *Starfall* damage reduced by **35%** and can now be resisted; *Starfall* starting CD +2 sec.
  - *Lunar Mark* CD +7 sec, hits **5 targets** (was 6), damage -4%.
  - *Lunar Venting* damage reduced by **35%**; *Lunar Fire* CD decreased by 2 sec.
• **Enemies:** Removed two enemies spawning directly outside the **Barrow Deeps** instance portal in Winterspring.
• **Classes — Leveling Absorb & Drain Life Pass (Max Ranks Unchanged):**
  - **Mage:** *Ice Barrier* R1–2 +20% / R3 +10%; *Mana Shield* R1–4 +20% / R5 +8%; *Fire Ward* & *Frost Ward* R1–3 +30% / R4 +15%.
  - **Priest:** *Power Word: Shield* R1–6 +30%, R7 +20%, R8 +15%, R9 +7%.
  - **Warlock:** *Drain Life* R1–4 +20%, R5 +9%.
  - **Unannounced Game-Data Hotfix (Mage — Frost):** *Winter's Chill* proc chance from *Frostbolt* is now reduced for lower ranks with shorter base cast times (talent rank chance unchanged at 20%–100%).`
    },
    {
      "id": "news-104",
      "title": "WoW: Forever Hotfixes — December 10, 2026 (Posted Dec 11): Sweeping Barrow Deeps & Hyjal Summit Nerfs (-25% Melee), Hunter Trap Fixes & Warsong Gulch Flag Honor 80 → 180",
      "source": "Blizzard Official Hotfixes & Blue Post",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 10, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Posted Dec 11 by Kaivax: All Barrow Deeps and Hyjal Summit enemy melee damage reduced by 25% plus targeted nerfs across 13 early raid bosses and trash, Hunter Explosive/Frost Trap stacking and Entrapment fixes, Warsong Gulch flag capture honor more than doubled (80 → 180), Draconic Infused Emblem made Unique-Equipped, and BRS/Ruins of Lordaeron/Searing Gorge fixes.",
      "content": `Hotfixes deployed December 10, 2026 (posted December 11 by Kaivax):

• **Classes — Hunter:**
  - Fixed an issue where *Explosive Trap* was not hitting consistently on targets.
  - Fixed an issue where *Explosive Trap* could not be present on targets from multiple Hunters at the same time.
  - Fixed an issue where *Explosive Trap* was not activating *Entrapment*.
  - Fixed an issue where *Frost Trap* could not be present on targets from multiple Hunters at the same time.
• **Dungeons & Raids — Tuning Pass:**
  - *Developer Note:* Blizzard adjusted early Tier 1 raid damage, health pools, and healing requirements so endgame dungeon groups (UBRS, Stratholme, Scholomance, Shaper's Terrace) can make steady first-night progress in Barrow Deeps and Hyjal Summit.
  - **Barrow Deeps (10-Player):**
    - All enemies' melee damage reduced by **25%**.
    - Trash nerfs: *Deepfrost Webspinner* (*Poison Spray* -12%), *Deepfrost Matriarch* (*Poison Charge* DoT ticks less frequently), *Deepscar Wendigo* (*Frost Breath* -10%), *Deepscar Brute* (*War Stomp* -30%, *Cleave* -40% & chains to 3 targets down from 5, *Execute* -30%), *Deepscar Hunter* (*Rend Flesh* -10%).
    - **Chillhowl:** Health -20%, *Blizzard* damage -10%, and fixed *Stalagmite Upheaval* hitting a player twice from a single cast.
    - **Khalith the Dreadspinner:** *Broodweaver Arrax* & *Khalith* health -10%; *Ruinous Blight* initial hit -10% (DoT unchanged).
    - **Amethrax:** *Geode Pulse* damage -10%.
    - **Elder Tangleclaw:** Boss, *Crushing Waters*, and all four totems (Earth, Fire, Wind, Water) health -20%.
    - **Well of Sorrow:** Boss & *Corrupted Tears* health -20%; *Power Overwhelming* damage -20% per stack.
  - **Hyjal Summit (20-Player):**
    - All enemies' melee damage reduced by **25%**.
    - *Snow Giant:* *Frostbolt Volley* hits 10 targets (was 15), deals +20% damage, and casts less frequently; *Frost Nova* damage -50%.
    - **Bandalar:** Boss & Treants health -20%; *Thorns* aura damage -15%.
    - **Time-Lost Battalion:** *Chaotic Attack* & *Phasic Rend* damage -10%.
    - **Old Gloomlurker:** *Mist-Forgotten Horrors* health -25%; *Gruesome Wail* damage -10%.
    - **Elder Minderel:** *Ala'ro* & *Elder Minderel* health -10%; *Moonfire* direct & periodic damage -10%.
    - **Ancient of Decay:** Health -20%; *Mycosis* damage -20%.
    - **Gharalis:** *Boiling Scream* initial damage -10% and periodic damage -20%.
    - **Anara Chillwind:** Health -20%, *Lunar Cascade* -20%, *Singularity* periodic damage -20%; *Starfall* impact time +0.5s with a new ground impact visual and locks target location on cast completion.
    - **The Wild King:** *Dreamfall* damage -10%; fixed an issue preventing *Dreamfall* or *Convoke the Spirits* casts.
  - **Blackrock Spire:** *Rend Blackhand*, *Pyroguard Emberseer*, and *Lord Valthalak* are now classified as **Elite**; *Chromatic Elite Guards* now respawn with *General Drakkisath*.
  - **Ruins of Lordaeron:** *Ghoul Plague* effect reduced.
• **PvP — Warsong Gulch:**
  - Honor gained from capturing the flag increased to **180** (was **80**).
• **Items & Spells:**
  - *Draconic Infused Emblem* is now properly **Unique-Equipped**.
• **Enemies & Quests:**
  - *Felblood Scar:* *Ashen Acolyte* no longer endlessly casts *Shadow Bolt* from max range and uses additional combat spells.
  - *Riverglades:* *Murloc Tideskimmer*'s *Drink Healing Potion* heals for less and now has a **1.5-second cast time**.
  - *Searing Gorge:* *"Suntara Stones"* and the *Singed Letter* now abandon/delete cleanly together, and the *Singed Letter* near Dorius is lootable without re-escorting him if you have already done so.`
    },
    {
      "id": "news-103",
      "title": "Unannounced Game-Data Hotfixes — December 10, 2026: 11 Tier 1 Sets Gain Second 4-Piece Bonus (+24 AP / +14 SP), Onyxia Enrage 10 → 12 Min & Pet Auto-Attack Penalty Eased",
      "source": "Live Realm Hotfix Diff (ForeverChanges.pro)",
      "sourceType": "datamining",
      "author": "ForeverChanges.pro",
      "date": "December 10, 2026",
      "tag": "Game Data",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "Live realm hotfixes (captured Dec 10, 00:53 UTC) not listed in Blizzard's notes: Onyxia's enrage timer extended to 12 minutes (was 10), 11 DPS Tier 1 sets gain a second 4-piece bonus (+24 AP or +14 Spell Power), Hunter/Warlock pet auto-attack nerf softened from -20% to -17%, Wildstalker's Spaulders reworked (+1% crit), plus 108 Tier 1 piece stats populated.",
      "content": `Unannounced live-realm hotfixes detected in game data on December 10, 2026 (00:53 UTC):

• **Raids — Onyxia's Lair:**
  - **Onyxia's enrage timer** extended to **12 minutes** (was 10 minutes in the Dec 7 retuning).
• **Tier 1 Raid Sets — Second 4-Piece Bonus Added (11 DPS Sets):**
  - **+24 Attack Power** added as a second **(4) Set** bonus on: *Wildstalker Armor* (Hunter), *Battlegear of Glory* (Warrior), *Justice Battlegear* (Paladin), *Grimstitch Armor* (Rogue), *Grovekeeper Ferocity* (Feral Druid), and *The Spiritcaller's Rage* (Enhancement Shaman).
  - **Up to +14 Spell Damage & Healing** added as a second **(4) Set** bonus on: *Demonheart Raiment* (Warlock), *Grovekeeper Eclipse* (Balance Druid), *The Spiritcaller's Storm* (Elemental Shaman), *Manaflare Regalia* (Mage), and *Raiments of Conviction* (Shadow Priest).
  - **Wildstalker's Spaulders (Hunter T1):** Reworked to **+22 Agility** (was 17), **+10 Stamina** (was 17), **+6 Intellect** (was 11), **0 Spirit** (was 9), and a new **+1.0% Critical Strike** equip effect.
  - Full item stats for **108 additional Tier 1 armor pieces** are now live in game data across all 9 classes.
• **Classes — Hunter & Warlock Pets:**
  - Pet auto-attack damage reduction eased to **-17%** (was -20% since the December 8 stamina pass).
• **Classic Raid Sets Updated for Forever:**
  - *Spirit of Eskhandar:* Forever set bonuses live in data — **(2)** +30 Attack Power vs Humanoids, **(3)** +1% Crit (doubled at night), **(4)** procs on **any melee hit** (not only crits).
  - *Scale of the Gods:* Paired with the new trinket *Bark of the Scale* with a second **(2) Set** bonus granting up to **+53 spell damage against Dragonkin**.`
    },
    {
      "id": "news-108",
      "title": "WoW: Forever Permanent Free Trial Now Live on Windows PC (Play Free to Level 10)",
      "source": "Blizzard / Battle.net · Icy Veins",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 9, 2026",
      "tag": "Official News",
      "url": "https://www.icy-veins.com/wow-forever/",
      "summary": "Blizzard launched a permanent Windows PC Free Trial for World of Warcraft: Forever alongside Tier 1 raids: test all 9 base classes free up to Level 10 via Battle.net with standard trial limits (100g cap, no AH/mail/trade/guilds); all progress carries over on subscription.",
      "content": `Blizzard officially opened a permanent **Free Trial** for *World of Warcraft: Forever* on **December 9, 2026**:

• **Level Cap & Platform:** Free to play up to **Level 10** on **Windows PC** via Battle.net (separate from modern Retail WoW's Level 20 trial).
• **Playable Content:** All **9 base classes** are playable in the trial so newcomers can test Forever's reworked class kits, dual-faction Paladin/Shaman options, and Classic+ starting zones. *(Expansion/edition-locked content such as the Skyborne race requires a full subscription/edition.)*
• **Standard Trial Restrictions:** 100-gold cap; trading, in-game mail, Auction House access, guild creation/joining, solo group formation, and whispers outside your Friends List are disabled until upgrading.
• **Seamless Upgrade:** All character progress carries over automatically if you upgrade to an active subscription.`
    },
    {
      "id": "news-102",
      "title": "Tier 1 Raids Live & Hotfixes — December 9, 2026 (Build 1.60.1.71346): World Buffs in All 6 Capitals, Darkmoon Decks Operational, Deflection +5 Fix & Shadow Priest T1 5pc Rework",
      "source": "Blizzard Official Hotfixes & Build 1.60.1.71346",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 9, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Barrow Deeps (10m), Hyjal Summit (20m), and Onyxia's Lair (40m) opened globally at 3:00 PM PST alongside Client Build 1.60.1.71346. World buffs now hit all 6 capital cities (removed from starter zones), Darkmoon Decks are live, Lesser Deflection & Necklace Deflection grant +5 Defense, Stratholme triggers fixed, and Shadow Priest/Hunter/Balance T1 5pc bonuses updated.",
      "content": `Tier 1 Raids launched December 9, 2026 at 3:00 PM PST alongside Build **1.60.1.71346** and official hotfixes:

• **Tier 1 Raids Now Open:**
  - **The Barrow Deeps** (10-player, 8 bosses), **Hyjal Summit** (20-player, 13 bosses), and **Onyxia's Lair** (40-player, Drakefire Amulet required) are live worldwide with weekly lockouts and no World Buffs inside raids.
• **World Buffs & Items:**
  - *Warchief's Blessing*, *Might of Stormwind*, and *Rallying Cry of the Dragonslayer* now affect players in **all six capital cities** (Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge, and Darnassus).
  - *Warchief's Blessing* and *Might of Stormwind* **no longer apply** outdoors in low-level leveling zones (Durotar, The Barrens, Elwynn Forest, Westfall, and Redridge Mountains).
  - **Darkmoon Faire Decks** are now operational.
• **Dungeons — Stratholme:**
  - *Premium Grimm Tobacco* now consistently spawns *Ezra Grimm*.
  - *Grand Crusader Dathrohan* now always transforms when his health reaches **40%**.
• **Professions — Enchanting:**
  - *Enchant Bracer - Lesser Deflection* and *Enchant Necklace - Deflection* now properly grant their stated **+5 Defense** (previously bugged at +2).
• **Quests:**
  - *"The Man in the Iron Chains"* can now be turned in to *Mason Connery* at the entrance to **Alcaz Prison** after freeing him near the final boss.
  - **Paladins** who missed or lost *"The Bloody Missive"* after *"Elrick, Paladin of the Silver Hand"* can now repurchase it from *Bartender Lillian* at the Theramore Inn.
  - **Searing Gorge:** Significantly reduced loot eligibility wait for the *Twilight Artifact* (*"Release Them"*) and adjusted *Magregan Deepshadow*'s respawn (*"Amulet of Secrets"*).
  - *"Wet Job":* Improved *Carved Figurine* interaction for gamepad users.
• **Client Build 1.60.1.71346 & Unannounced Tier 1 5-Piece Changes:**
  - Client build **1.60.1.71346** bakes the December 4–8 server hotfixes (class tuning, Mend Pet, Health Funnel, Healthstones) directly into local client tooltips.
  - **Raiments of Conviction (Shadow Priest T1):** 5-piece bonus changed to reduce **Shadow Word: Death cooldown by 3 sec** (was Devouring Plague cooldown by 60 sec).
  - **Wildstalker Armor (Hunter T1):** 5-piece bonus now reduces the cooldown of *Aimed Shot*, *Multi-Shot*, and **Strider Kick** by 1 sec.
  - **Grovekeeper Eclipse (Balance Druid T1):** 5-piece bonus now increases *Insect Swarm* duration by **4 sec** (was 3 sec).`
    },
    {
      "id": "news-101",
      "title": "WoW: Forever Hotfixes — December 8, 2026: Craftsman's Writ & Waylaid Crate Overhaul, Pet Tuning, +25%/+50% Healing & Absorb Pass, Touch of the Grave & Darkmoon Decks Dec 9",
      "source": "Blizzard Official Hotfixes & Blue Post",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 8, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Massive Craftsman's Writ & Waylaid Supplies overhaul (one-time writs with 175/225/300 rep, two new 3,000/4,000 rep quests), Hunter/Warlock pet stamina & damage fixes, +25%/+50% stamina-pass buffs to Healthstones, Lesser Arcanum of Constitution, consumables & absorbs, Undead Touch of the Grave rebalanced, plus Kaivax confirms Darkmoon Decks activate Dec 9 (~1:00 PM PST).",
      "content": `Hotfixes deployed December 8, 2026:

• **Professions — Craftsman's Writs & Waylaid Supplies Overhaul:**
  - **One-Time Writs:** *Craftsman's Writs* are now **one-time completion quests** (were daily), drop slightly more frequently relative to *Waylaid Crates*, and mark their turn-in destination on your map even before you have the requested item.
  - **Reputation & Gold Buffed:**
    - *Journeyman* writs now grant **175 rep** (was 75) and up to **1g** (was 50s).
    - *Expert* writs now grant **225 rep** (was 125) and up to **2g 50s** (was 1g); now require **level 20**.
    - *Artisan* writs now grant **300 rep** (was 200) and up to **6g** (was 2g); now require **level 35**.
  - **Two New One-Time Quests** from *Dokimi* (Alliance) and *Marcy Baker* (Horde):
    - **"You're Hired!"** (requires *"Shipping Label"*): turn in 3 additional stocked *Waylaid Crates* for **3,000 rep**, **25 Merchant's Favor**, and a *Sealed Journeyman Writ*.
    - **"Special Deliveries"** (requires *"You're Hired!"*): fulfill 3 *Craftsman's Writs* (retroactive for writs completed after this hotfix) for **4,000 rep**, **30 Merchant's Favor**, and your choice of a *Sealed Journeyman, Expert, or Artisan Writ*.
  - Fixed a bug where stocking *Wool*, *Silk*, *Mageweave*, *Runecloth*, or *Golden Power Cores* yielded a lower-tier crate than intended; crafting costs of many reputation recipes have been significantly reduced.
  - **Recipe Restores:** *Schematic: Gyrofreeze Ice Reflector* is again sold by *Xizzer Fizzbolt* (Engineering); *Pattern: Stormshroud Pants* is again sold by *Leonard Porter* and *Werg Thickblade* (Leatherworking); *Mooncloth Boots* is now properly learned from *"Sacred Cloth"* (re-learnable from *Meilosh* at 240+ Tailoring).
• **Classes:**
  - **Hunter & Warlock Pets (Stamina Pass):** All Pet Base Health **+25%**, Pet Health Scaling **+25%**, Pet auto-attack damage **-20%** (fixes an unintended damage increase), and *Mend Pet* / *Health Funnel* healing **+25%**.
  - **Hunter:** Pets now gain hit chance from the Hunter's **Ranged Hit Chance** (fixing over-scaling); restored *Summon Hawk* damage after it was previously reduced by too much.
  - **Paladin & Warlock:** Characters missing *Apprentice Riding* after completing their level 40 class mount quests will automatically receive it when mounting their class mount.
• **Items & Spells:**
  - **Stamina-Pass Scaling (+50% / +25%):** *Lesser Arcanum of Constitution* Health increased by **+50%** (100 HP → **150 HP**; tooltip updates later). Healing/absorbs increased by **+25%** on all ranks of *Healthstone*, *Whipper Root Tuber*, *Enriched* & *Alterac Manna Biscuit*, *Night Dragon's Breath*, *Tea with Sugar* (HP only), *Razorlash Root* (HP only), *Tessa's Tonic* (HP only), *Restoring Balm*, *Crystal Restore*, *Ankh of Life*, *Minor/Major Recombobulator*, *Orb of Noh'Orahil* / *Dar'Orahil*, *Arena Grand Master*, *Mark of the Red Flight*, all *Talisman of Arathor* / *Defiler's Talisman* ranks, *Gnomish Harm Prevention Belt*, *Blazing Emblem*, and *Jang'thraze the Protector*.
  - **Proc & Enchant Fixes:** *Iceblade Hacker*, *Warblade of Caer Darrow*, *Dreadfrost Saber*, and *Defias Enforcer's Garb* no longer proc off non-damaging attacks or double-proc on *Execute*. The *Revelation* enchant is no longer consumed by the initial cast of *Holy Shock* / *Light's Vigil*, allowing both to critically strike properly.
• **Races (Undead):**
  - *Touch of the Grave* now deals **4% of the Undead's maximum health** as damage (was 5%) and heals for **25% more** (keeping damage flat while scaling healing to the new Stamina formula).
• **Quests:**
  - The *Document Box* from *"More Valuable Than Gold"* now **Binds on Pickup**.
  - *Danitha Morr* more reliably replaces misplaced *Symbols of Life* during *"A Lesson in Divinity"*; *Moonsilver Blade* (*"Old Fire-Eye"*) can no longer be vendored (replacements sold by *Ott* in Tarren Mill).
• **Blue Post — Darkmoon Decks Activation (Kaivax, Dec 8):**
  - Community Manager Kaivax confirmed that **Darkmoon Decks** are scheduled to become active and usable on **December 9, ~2 hours before Tier 1 raids open (~1:00 PM PST)**.`
    },
    {
      "id": "news-100",
      "title": "WoW: Forever Hotfixes — December 7, 2026: Class Tuning Confirmed Live, Dire Maul Tribute BoP Lock, Demon/Beast Slaying RAP Fix & Onyxia Retuning",
      "source": "Blizzard Official Hotfixes & ForeverChanges.pro",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 7, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Blizzard confirms the Dec 4/5 class tuning wave is live, refunds unintentionally accessible early-dev Priest/Hunter talents, restricts BoP encounter loot (including the Dire Maul Tribute chest) to players present for the boss kill, fixes Demon/Beast Slaying RAP and Cenarion Herb Bag, while datamining shows Onyxia retuned for level 60 with a 10-minute enrage timer.",
      "content": `Hotfixes deployed December 7, 2026 (posted December 8):

• **Classes:**
  - Fixed an issue where some early-development **Priest** and **Hunter** talents were unintentionally accessible; talent points spent on those talents have been refunded.
  - Officially confirms the full December 4–5 **Class Tuning** pass across **Druid**, **Paladin**, **Priest**, **Rogue**, and **Shaman** is live (detailed in the Class Tuning entry below).
• **Dungeons:**
  - **Bind-on-Pickup encounter rewards** are now restricted to players who were present when the boss was defeated — explicitly including the **Dire Maul Tribute chest**.
• **Items:**
  - *Potion of Demon Slaying* and *Potion of Beast Slaying* now properly grant **Ranged Attack Power** against Demons and Beasts respectively.
  - Fixed a visual bug where some items failed to display the **Expertise** they granted (e.g., the 5-piece bonus on the *Deathbone* set).
  - *Draconic Infused Emblem* no longer activates off every *Soul Link* damage transfer when the transfer is 0.
  - *Whitemane's Chapeau* now correctly reduces the cast time of the Druid spell *Revive*.
• **Professions (Tailoring):**
  - Fixed *Pattern: Cenarion Herb Bag* not appearing on *Mishta*'s vendor list.
• **Quests:**
  - **Burning Steppes:** *Black Dragonflight Molt* now drops for **all party members** from *Frenzied Black Drake* during *"A Taste of Flame"*.
  - **Badlands:** *"Badlands Reagent Run"* now displays more buzzard locations and spawns additional buzzards in the zone.
• **Unannounced Game-Data Changes (ForeverChanges.pro, Dec 7):**
  - **Raids — Onyxia Retuned:** Ahead of the December 9 Tier 1 launch, *Onyxia* received new level 60 scaling, updated base values on *Flame Breath*, *Wing Buffet*, *Fireball*, *Lava Eruption*, and *Deep Breath*, and a **new 10-minute Enrage timer** (+500 base Physical damage, +50% attack speed).
  - **Vendor & Economy Adjustments:** *Lich's Index Finger*, *Golem Heart*, *Maker's Spark*, *Essence of Anarchy*, *Undeath Engine*, and *Bottled Screams* now vendor for **50s** (was 2g 50s). *Golden Statue*, *Gold Ring*, *Silver Necklace*, *Huge Quartz Gem*, and *Gold Nugget* are now **Bind on Pickup**.`
    },
    {
      "id": "news-99",
      "title": "Class Tuning — December 4 & 7, 2026 & Build 1.60.1.71309: Huge Buffs for Rogue, Shadow Priest, Shaman & Tank Survival + Tier 1 Set Redesigns",
      "source": "Blizzard Official Blue Post & Build 1.60.1.71309",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 7, 2026",
      "tag": "Class Tuning",
      "url": "https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-%E2%80%93-december-4-7/2438971/1",
      "summary": "Pre-raid class tuning rolling out Dec 4 & Dec 7 ahead of the Dec 9 Tier 1 raid unlock: sweeping buffs to Rogues, Shadow Priests, Elemental & Enhancement Shamans, Holy/Prot Paladins, and Bear Druids (with tank threat retuning), plus redesigned Tier 1 set bonuses in client build 1.60.1.71309.",
      "content": `Ahead of the December 9 global launch of **Barrow Deeps**, **Hyjal Summit**, and **Onyxia's Lair** (3:00 PM PST), Blizzard deployed a major class tuning wave across **December 4 and Monday, December 7, 2026**, accompanied by **client build 1.60.1.71309** (December 5) baking recent hotfixes and redesigned Tier 1 set bonuses into the client.

• **Druid (Feral Tank):**
  - *Natural Reaction* Dodge bonus doubled to **2/4/6/8/10%** (was 1/2/3/4/5%).
  - *Thick Hide* armor per level increased to **1/2/3** (was 0.66/1.33/2).
  - *Lacerate* weapon damage per stack doubled to **20%** (was 10%).
  - Threat multipliers re-tuned: *Maul* **1.2x** (was 1.75x), *Lacerate* weapon damage **1.5x** (was 3.33x), *Lacerate* bleed **2.3x** (was 3.33x), *Primal Bite* **2.1x** (was 3x).
• **Paladin (Protection & Holy):**
  - *Righteous Fury* bonus to all threat generated raised to **80%** (was 33%).
  - *Improved Righteous Fury* damage reduction increased to **4/8/12%** (was 3/6/9%).
  - *Seal of Fury* now converts **100%** of damage dealt into an absorb shield (was 50%).
  - Damage from *Seal of Fury*, *Judgement of Fury*, and *Holy Shield* reduced by ~**18%**.
  - **Holy:** *Holy Shock* base healing before modifiers increased by **20%**. *Oath of Light* benefits increased by ~**50%**.
• **Priest (Shadow):**
  - *Shadow Weaving* increased to **3%** Shadow damage per stack (was 2%, max 15% at 5 stacks).
  - *Improved Mind Flay* increased to **18/25%** more damage per subsequent tick (was 10/20%).
• **Rogue (All Specs):**
  - **Baseline:** *Eviscerate* **+11%**, *Deadly Poison* **+35%**, *Instant Poison* **+20%**, *Garrote* **+18%**, *Rupture* **+18%**.
  - **Assassination:** *Mutilate* raised to **100%** weapon damage (was 90%) and deals **+50%** damage to poisoned targets (was +20%).
  - **Combat:** *Aggression* doubled to **10/20/30%** *Eviscerate* and *Sinister Strike* damage (was 5/10/15%).
  - **Subtlety:** *Hemorrhage* raised to **145%** weapon damage (was 100%; **210%** with a dagger, was 145%) and boosts your *Rupture* and *Garrote* damage by **40%** (was 15%). *Boot Knife* now also reduces the Energy cost of your next finishing move by **10** when triggered. *Death Mark* stored damage cap increased by **50%**.
• **Shaman (Elemental & Enhancement):**
  - **Elemental:** *Call of Thunder* now also cuts *Lightning Bolt* and *Chain Lightning* mana cost by **50%**. *Lightning Mastery* cooldown reduced to **2 minutes** (was 3 minutes).
  - **Enhancement:** *Maelstrom Weapon* now also grants **+1/3/5/7/9%** Spell Hit chance and **+3/6/9/12/15%** *Lightning Bolt* damage per stack.
• **Hunter:** All Hunter nerfs from this announcement went live on December 4 (covered in the December 4 hotfix notes below).
• **Tier 1 Raid Set Bonus Redesigns (Build 1.60.1.71309):**
  - *Battleplate of Glory* (Prot Warrior): 3pc reduces *Challenging Shout* CD by **5 min** (was *Intervene* 10s); 5pc reduces *Last Stand* CD by **60 sec** (was *Shield Wall* 30s).
  - *Battlegear of Glory* (DPS Warrior): 5pc reduces *Bloodrage* CD by **30 sec** (was *Recklessness* 30s).
  - *Manaflare Regalia* (Mage): 5pc reduces *Arcane Power* CD by **60 sec**, makes *Combustion* last until **4 critical strikes**, and increases *Fingers of Frost* trigger chance by **5%**.
  - *Wildstalker Armor* (Hunter): 3pc now reduces the CD of **all traps** by **3 sec** (was *Frost Trap* and *Freezing Trap* only).
  - *The Spiritcaller's Storm* (Elemental Shaman): 5pc reduces *Lightning Mastery* CD by **30 sec** (was *Lava Burst* 1s).
  - *Grovekeeper Rage* (Feral Tank Druid): 3pc reduces *Challenging Roar* CD by **5 min** (was Bear Form *Rebirth*); 5pc reduces *Barkskin* CD by **20 sec** (was *Berserk* 15s).
  - *Grovekeeper Raiment* (Resto Druid): 3pc increases *Rebirth* range by **15 yds** and cuts its mana cost by **50%** (was *Barkskin* CD -10s).`
    },
    {
      "id": "news-98",
      "title": "WoW: Forever Hotfixes — December 4, 2026: Sweeping Hunter Damage & PvP Burst Nerfs, Blackmaw Hold Purge & Windsor Sap Fix",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 4, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "All Hunter specs receive broad PvE and PvP burst nerfs (Strider Kick shares cooldown with Aimed Shot and Multi-Shot, Arcane Shot -30%, Hunter's Mark 90 RAP, Trueshot Aura 90 RAP, Lone Wolf 15%, Volley 30s CD, Summon Hawk -25%), plus Blackmaw Hold and The Great Masquerade fixes.",
      "content": `Hotfixes deployed December 4, 2026:

• **Classes — Hunter:**
  - *Developer note:* Reducing damage across all Hunter specs to rein in overall output and PvP burst potential.
  - *Strider Kick* now **shares a cooldown** with *Aimed Shot* and *Multi-Shot* (using *Strider Kick* puts them on an 8 sec CD; using them puts *Strider Kick* on a 6 sec CD). Tooltips will update in a future hotfix.
  - *Arcane Shot* damage reduced by ~**30%** across all ranks (e.g. 196 at Rank 8, was 280).
  - *Hunter's Mark* now grants **90 Ranged Attack Power** at max rank (was 143), with lower ranks scaled down proportionately.
  - *Trueshot Aura* now grants **90 Ranged Attack Power** at max rank (was 100), with lower ranks scaled down proportionately.
  - *Lone Wolf* petless damage bonus reduced to **15%** (was 20%).
  - *Volley* now has a **30-second cooldown**.
  - *Summon Hawk* damage reduced by ~**25%** (its RAP scaling drops from 5% to 4%) to offset an unintended pet damage jump from an earlier fix.
• **Dungeons:**
  - **Blackmaw Hold:** *Elder Bloodmane*'s *Purge* spell can no longer remove player buffs.
• **Quests:**
  - *Reginald Windsor* is now immune to *Sap* and similar crowd control effects during **"The Great Masquerade"**.`
    },
    {
      "id": "news-97",
      "title": "WoW: Forever Hotfixes — December 3, 2026: Dire Maul Buffs Cleared on Death, Paladin/Rogue/Warlock Fixes & Stranglethorn Fishing",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 3, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Dire Maul Tribute buffs no longer persist through death; fixes for Retribution Eye for an Eye and Sanctified Judgements, Rogue Relentless Strikes and Preparation+Shank, Warlock Demonic Aegis, Stratholme Baron Rivendare's portcullis, Discombobulator Ray, and Stranglethorn Fishing schools.",
      "content": `Hotfixes deployed December 3, 2026:

• **Classes:**
  - **General:** Fixed an issue where **Dire Maul Tribute buffs** (*Fengus' Ferocity*, *Mol'dar's Moxie*, *Slip'kik's Savvy*) persisted through death.
  - **Paladin (Retribution):**
    - Fixed *Eye for an Eye* dealing damage to the Paladin's current target instead of the attacker, and fixed it triggering when critically healed by a Heal over Time effect.
    - Fixed *Sanctified Judgements* restoring more Mana than intended when also talented into *Benediction*.
  - **Rogue:**
    - **Assassination:** Fixed *Relentless Strikes* always behaving as if it were 5/5.
    - **Subtlety:** Fixed *Shank*'s cooldown not being reset properly by *Preparation*.
  - **Warlock (Demonology):** Fixed *Demonic Aegis* causing *Demon Skin* and *Demon Armor* to drop when entering or exiting instances.
• **Dungeons:**
  - **Stratholme:** *Baron Rivendare* now opens the outer portcullis upon his death or reset.
• **World, Items & Events:**
  - **Stormwind:** A Stormwind Crier now announces the slaying of *Rend Blackhand*, freeing *Major Mattingly* to prepare for news of a certain black dragon's demise.
  - **Items:** *Discombobulator Ray* now properly dismounts targets again.
  - **Stranglethorn Fishing Extravaganza:** Tastyfish schools now continue spawning for the remainder of the event even after all winners are declared.
  - **Quests:** *"A Crumpled-Up Note"* no longer drops for Horde players in Blackrock Depths.`
    },
    {
      "id": "news-96",
      "title": "WoW: Forever Hotfixes — December 1, 2026: Global Stamina & Consumable Overhaul (+15 HP/Stam), Dungeon/World Scaling & Class Fixes",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "December 1, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Stamina above 20 now grants 15 HP per point (+25% leveling HP, ~+35% at 60), food/bandages/potions/drinks buffed +25%, outdoor enemy damage +20% and Lv50+ dungeon enemy damage +10%, plus Mage/Priest/Rogue/Shaman/Warlock/Druid/Undead fixes and confirmed Magician's Cord, Don Rodrigo's Band, and recipe updates.",
      "content": `Hotfixes deployed December 1, 2026:

• **Global Health, Consumables & Difficulty Scaling:**
  - **Stamina** above 20 points now grants **15 Health per point** (was 10). Typical leveling characters gain ~**25%** health, and level 60 characters in dungeon or Honor gear gain ~**35%** health to reduce overly bursty PvP lethality.
  - Health restored by **bandages, food, and healing potions** (including rejuvenation and discolored potions) and Mana gained from **drinks** increased by **25%**.
  - To match larger player health pools, **outdoor world enemies** deal **+20% damage** and **high-level (50+) dungeon enemies** deal **+10% damage** (lower-level dungeons unchanged).
• **Classes & Races:**
  - **Druid:** *Demoralizing Roar* now properly taps targets; *Feral Charge (Cat)* no longer breaks *Prowl* on No Path Available or No Line of Sight.
  - **Mage:** Fixed *Frostfire Bolt* getting double benefit from *Arcane Blast* stacks; fixed *Blizzard* Clearcasting double-rolls; fixed back-to-back *Pyroblast* reusing *Heating Up* stacks; *Fingers of Frost* now rolls **once per Blizzard wave** (not per target); *Frigid Power* is now Magic and dispellable.
  - **Priest:** *Soulstone* now triggers properly after *Spirit of Redemption* ends; *Shadow Focus* officially increases *Mana Burn* hit chance.
  - **Rogue:** Fixed *Hack and Slash* failing to reapply after resurrecting in battlegrounds; *Sap* no longer levels weapon skill (since it does not break stealth).
  - **Shaman:** Fixed *Windfury Totem* failing to grant its Attack Power bonus on the extra attack.
  - **Warlock:** Fixed *Succubus*/*Incubus* spell crit chance; fixed *Wrack* pushing onto action bars on learn/respec; fixed *Demonic Sacrifice* falling off on login with a *Demonic Pact* pet active; fixed *Bane of Havoc* stopping when changing targets or despawning.
  - **Warrior (unannounced client diff):** *Weaponmaster* now grants its weapon specializations as passive spells (matching the *Hack and Slash* fix).
  - **Undead:** *Touch of the Grave* can no longer trigger on targets under breakable CC or roots (such as *Frost Nova*).
• **Dungeons, World & Items:**
  - **Dungeons:** *Blackmaw Hold* exterior mobs leash properly; *City of Dalaran* Sewer Grate lever stays active; *Excavation Site: Wetlands* Muculent Rot reduced; *Dire Maul* (*Immol'thar*, *Tsu'zee*), *Scholomance* (*Rattlegore*), and *Stratholme* (*Timmy*, *Ramstein*) respawn properly on reset; *Stratholme* Baron doors work cleanly and *Jarien & Sothos* loot is now party-wide.
  - **NPCs:** *Blackthorne's Ward* on Summit of Eternity can no longer be dispelled; *Executor Asharell* no longer despawns immediately on death; *Furze* (Timbermaw quest NPC) is non-hostile.
  - **Items (officially confirmed):** *Magician's Cord* opened to **Priests & Warlocks**; *Don Rodrigo's Band* opened to **all classes** and shares Unique-Equipped with *Don Julio's Band*; *Plated Armorfish* armor no longer scales with Bear/Dire Bear Form; item Bleed procs (*Barman Shanker*, etc.) no longer partially scale with target armor.
  - **Professions & Quests (officially confirmed):** *Skywall Souffle* (1 *Small Egg*, *Mild Spices*) and *Pincer Bites* (*Mild Spices*); *SAF-T Tabs* and *SAF-T Copper Bomb* use *Linen Cloth*; fixed *Tanaris Field Sampling* bag cleanup and *The Return of the King?* spying credit.`
    },
    {
      "id": "news-95",
      "title": "Unannounced Hotfixes — November 24–25, 2026: Magician's Cord & Don Rodrigo's Band Open Up, Judgement of Command Proc Nerf & Cheaper Cooking Reagents",
      "source": "ForeverChanges.pro (client & cache diffs)",
      "sourceType": "community",
      "author": "ForeverChanges.pro",
      "date": "November 25, 2026",
      "tag": "Unconfirmed Hotfix",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "Changes community trackers found around the November 25 hotfixes: Magician's Cord, Don Rodrigo's Band, Shadow Focus, and the Cooking/Engineering reagent fixes were later officially confirmed in Blizzard's December 1 notes; Judgement of Command proc nerf and Reagent Economy remain cache-only finds.",
      "content": `ForeverChanges.pro lists these changes in live-realm caches and client files from November 24–25. **Update (December 1):** Blizzard officially confirmed *Magician's Cord*, *Don Rodrigo's Band* / *Don Julio's Band*, *Shadow Focus* (*Mana Burn*), *Skywall Souffle*, *Pincer Bites*, *SAF-T Tabs*, and *SAF-T Copper Bomb* in the December 1 hotfix notes. The remaining items below have not appeared in official Blizzard notes yet.

• **Classes:**
  - **Paladin (Retribution):** *Judgement of Command* no longer triggers weapon enchantments or chance-on-hit effects.
  - **Priest (Shadow):** *Shadow Focus* now also improves hit chance with *Mana Burn* and *Vampiric Embrace*. Revelation's bonus is now also used up by periodic damage such as *Mind Flay*.
  - **Rogue:** The legacy talent *Reagent Economy* now also covers poisons and *Vanish*, so they use no vendor-bought reagents.
• **Items:**
  - *Magician's Cord* can now be used by **Priests and Warlocks** (was Mages only).
  - *Don Rodrigo's Band* can now be used by **all classes** (was Mages, Priests and Warlocks). *Don Julio's Band* and *Don Rodrigo's Band* are now **Unique-Equipped** together, so you can wear only one, but each is no longer Unique, so you can carry both.
  - *Unforged Rune Covered Breastplate* now binds to you as a quest item. *Encrypted Twilight Text* no longer does.
  - *Stealthblade*'s Stealth tooltip now says **20 sec**. This is a text fix only.
• **Professions:**
  - **Cooking:** *Skywall Souffle* now takes **1** *Small Egg* (was 2) and *Mild Spices* instead of *Simple Flour*. *Pincer Bites* also use *Mild Spices* instead of *Simple Flour*.
  - **Engineering:** *SAF-T Tabs* and *SAF-T Copper Bomb* now take *Linen Cloth* instead of *Linen Cloak*.
• **Quests & World:**
  - *Mus'hale's Stolen Supplies* can now be looted by everyone in the group.
  - "Lord Valthalak Laid to Rest" now counts every version of "Saving the Best for Last", including the Hardcore one.
  - **PvP:** *Master of Alterac Valley*, *Arathi Basin*, *Warsong Gulch* and *Darkspear Islands* (and their Hardcore versions) now complete at **Exalted with either faction** (was both). Blizzard's November 25 notes fix PvP Legacy achievements at Exalted, which may be the same change.`
    },
    {
      "id": "news-94",
      "title": "WoW: Forever Hotfixes — November 25, 2026: Balance Druid Rework, Alterac Valley Overhaul, Free Journeyman Riding for Paladin & Warlock Mounts",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 25, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Balance talents reworked (Starlight Wrath, Moon and Stars, Dreamstate replaces Moonfury, Improved Starfire cut to 2 points with a talent reset), Alterac Valley moves reputation from the General to objectives and toughens NPCs, Paladin and Warlock mount quests now grant Journeyman Riding, and Revelation and Rogue poisons change.",
      "content": `Hotfixes deployed November 25, 2026:

• **Classes:**
  - **Druid:** *Hurricane* now lands its final hit correctly.
  - **Druid (Balance):**
    - *Improved Wrath* is renamed *Starlight Wrath* and also cuts *Starfire*'s cast time by **0.1/0.2/0.3/0.4/0.5 sec**.
    - *Improved Moonfire* is renamed *Moon and Stars* and gives *Starfire* a **50/100%** chance not to lose cast time when you take damage.
    - *Improved Starfire* is now **2 points** (was 5) and grants an **8/15%** chance at 1/2 points. ForeverChanges.pro reads this as a chance to stun. Druids with **3 or more points** in it have **all talent points reset**.
    - *Eclipse* now also raises *Wrath*'s critical strike chance by **7/13/20%** at all times.
    - *Moonfury* is removed and replaced by *Dreamstate*, which gives **20/40/60/80/100%** of *Innervate*'s benefit to you when you cast *Innervate* on someone else.
    - *Moonkin Form* now also increases Arcane and Nature damage by **10%**.
    - Fixed *Genesis* not increasing *Hurricane* damage or *Tranquility* healing.
  - **Hunter:** Pets no longer have **0%** crit chance on melee basic attacks.
  - **Hunter (Beast Mastery):** *Summoned Hawks* now attack the target they were summoned on even if your pet is on Passive, and they attack your current target if they are idle. They are dismissed by *Dismiss Pet* or by right-clicking their icon under your portrait. They also no longer have about **5%** less crit than intended.
  - **Paladin:** Judgements on enemies now refresh from attacks when they are below **20 sec**. *Exorcism* can crit again.
  - **Paladin (Holy):** *Oath of Light* now lasts **60 minutes** (ForeverChanges.pro shows it was 5 min).
  - **Rogue:** All Rogue Poisons and *Blinding Powder* are **temporarily bind-on-pickup** while Blizzard fixes a bug. *Poised* is now removed when *Sap* or *Distract* is cast from Stealth.
  - **Shaman:** *Chain Lightning* now consumes *Clearcasting* when you also have **5** *Maelstrom Weapon* stacks.
  - **Warlock:** Pets no longer have **0%** crit chance on melee basic attacks. *Succubus* and *Incubus* no longer have **5%** more crit than intended.
  - **Warrior (Arms):** *Weaponmaster* now reapplies correctly after you die in a Battleground.
• **Dungeons:**
  - **Blackfathom Deeps:** The *Altar of the Deeps* can be used again after **3 sec** and correctly grants *Blessing of Blackfathom*.
  - **Temple of Atal'Hakkar:** The *Avatar of Hakkar* no longer fails to spawn.
• **PvP (Alterac Valley):**
  - Reputation and Honor for killing the enemy General are **significantly reduced**. Reputation from Towers, Graveyards and Mines is **increased**, and their Honor is slightly increased. Blizzard's goal is to keep Honor about the same while raising reputation per match.
  - Reputation from enemy NPCs is increased, and from Lieutenants **significantly** increased. The "long match" bonus now starts at **20 minutes** (was 60).
  - All enemy NPCs have more health and damage. Warmasters and Marshals leash if pulled out of their rooms and aggro from farther away.
  - Generals, Warmasters and Marshals get a **20-minute** buff that starts at **4 stacks**, and each objective your side takes removes one stack. ForeverChanges.pro lists +15% health, attack speed and damage per stack. Generals also hit harder, defend themselves properly and have better stealth detection.
  - *Storm Crystals* and other lootable quest items are no longer mailed to you if left unlooted.
• **Items:**
  - *Totem of the Storm* is officially renamed *Totem of the Maelstrom*.
  - *Blackblade of Shahram*'s haste buff now works correctly and applies only to the wielder.
  - *Libram of Law* now affects *Judgement of Command*.
  - *Blackhand's Breadth* can no longer be resisted.
  - *Chained Essence of Eranikus* no longer goes through immunities.
  - *The Night Watchman's Torch* can be used while mounted or casting again.
  - *Unerring Purpose* now sells to vendors for more than 2 copper.
• **Legacy System:**
  - PvP Legacy achievements now give credit once you reach Exalted.
  - Completing "Lord Valthalak Laid to Rest" now gives Legacy credit.
  - *Reinforce* now reduces durability loss by **8/16/24/32/40%**.
  - *The Quick and the Dead* now makes *Shadowform*, *Moonkin Form*, *Travel Form* and *Trueshot Aura* free.
• **Professions:**
  - **Enchanting:** *Revelation* now rolls its proc once per spell wave, not once for each target an AoE spell hits. It also no longer boosts a channeled spell for its whole duration.
• **Quests & World:**
  - **Riding:** Paladins now get **Journeyman Riding** from "Justice and Retribution" (Forsaken) or "Judgment and Redemption" (Dwarf, Human), and Warlocks from "Dreadsteed of Xoroth". If you already finished these quests, you can get it free by talking to *Danitha Morr* (Bandarion Keep), *Lord Grayson Shadowbreaker* (Stormwind Cathedral), *Zevrost* (Cleft of Shadow, Orgrimmar) or *Ursula Deline* (Slaughtered Lamb, Stormwind).
  - **Mount Hyjal:** In "Blind Vengeance", the *Explosive Runeshard* no longer greatly increases *Felguard Sentinel*'s *Mortal Strike* damage.
  - The Horde version of "Saving the Best for Last" can now be completed.
  - **Silithus:** *Encrypted Twilight Texts* drop again for "Secret Communication", "True Believers" and "Still Believing". The repeatable Cenarion Circle version is intentionally unavailable. "Still Believing" can still send recipes later by mail.
  - **Searing Gorge:** The Dark Iron have recruited more Steamsmiths for "STOLEN: Smithing Tuyere and Lookout's Spyglass".
  - **Western Plaguelands:** The *Scarlet Illusion* from "Scarlet Subterfuge" now lasts **1 hour** (was 30 min).
  - **Desolace:** Centaurs in Magram Village respawn faster. **Duskwood:** The *Lost Knight* no longer spawns inside a tree. **Riverglades:** *Clubtoe* in Sunnyglade no longer flags you for PvP.
  - **Reputation:** Gnomes, Humans, Night Elves and Dwarves can no longer go to war with the Kirin Tor, and Dwarves can no longer go to war with the Wildhammer Clan.`
    },
    {
      "id": "news-93",
      "title": "Unannounced Hotfixes — November 23, 2026: Obsidian Sentinel Loot Sells for Half, Explosive Runeshard Slow & Totem Rename",
      "source": "ForeverChanges.pro (client & cache diffs)",
      "sourceType": "community",
      "author": "ForeverChanges.pro",
      "date": "November 23, 2026",
      "tag": "Unconfirmed Hotfix",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "Changes community trackers found alongside the November 23 hotfixes with no Blizzard notes: Obsidian Sentinel blues from Uldaman sell for half, Explosive Runeshard slows attack speed by 1% (was 100%), and Totem of the Storm is now Totem of the Maelstrom.",
      "content": `ForeverChanges.pro lists these changes next to the November 23 hotfixes. **Blizzard has not posted notes for them**, so treat them as unconfirmed.

• **Dungeons (Uldaman):** Blue items from the *Obsidian Sentinel* now sell to vendors for **half** as much:
  - *White Obsidian Wand*: **68s 44c** (was 1g 36s 87c)
  - *Dark Golem Breastplate*: **59s 93c** (was 1g 19s 86c)
  - *Rock Sentinel Slicer*: **1g 7s 84c** (was 2g 15s 68c)
  - *Axe of Lingering Dread*: **1g 17s** (was 2g 34s)
• **Items:** The level 60 Shaman relic *Totem of the Storm* (Lightning Bolt triggers *Maelstrom Weapon*) has been renamed *Totem of the Maelstrom*. **Blizzard confirmed this rename in its November 25 hotfix notes.**
• **Quests & World:** The quest item *Explosive Runeshard* now slows the attack speed of enemies it hits by **1%** (was 100%). Blizzard's November 25 notes fixed the Runeshard greatly increasing *Felguard Sentinel*'s *Mortal Strike* damage in "Blind Vengeance", which may be the reason for this change.`
    },
    {
      "id": "news-92",
      "title": "WoW: Forever Hotfixes — November 23, 2026: World Buffs Survive Area Changes, Fengus' Ferocity & Darkmoon Buffs Halved, Cooking Well Fed Fixes",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 23, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "World Buffs no longer drop when changing areas (raid entrances still remove them), Fengus' Ferocity and Darkmoon Faire buffs no longer grant double their intended power, clam dishes give the correct Well Fed bonuses, and Mortal Strike needs its talent again.",
      "content": `Hotfixes deployed November 23, 2026:

• **Dungeons:** In Uldaman, the *Obsidian Sentinel* now drops loot as intended.
• **Classes:**
  - **Druid:** The *Feralheart* 4-piece set bonus now correctly grants **4 Energy** every 1 second for 5 seconds.
  - **Priest:** *Mind Vision* should no longer trigger proc effects.
  - **Priest (Shadow):** *Dark Inspiration* now gives the correct Spirit increase when *Mind Flay* activates it. Fixed *Chastise* not being usable in *Shadowform*.
  - **Warlock (Destruction):** Fixed *Intensity* not working on *Incinerate*.
  - **Warrior:** *Mortal Strike* can no longer be used without its talent. It may stay visible in the spellbook, but only works once the talent point is spent.
• **Buffs & Spells:**
  - **World Buffs** no longer fall off when you change areas. Entering a **raid instance** still removes them.
  - *Fengus' Ferocity* was granting **2x** its intended Spell Power; fixed.
  - Darkmoon Faire buffs were granting **2x** their intended power; fixed.
  - Some spells and abilities were triggering more weapon procs than intended; fixed.
• **Items:** *Filcher's Cowl* no longer has a level requirement.
• **Professions:**
  - **Cooking:** *Boiled Clams*, *Clam Chowder*, *Goblin Deviled Clams*, *Giant Clam Scorcho*, *Undermine Clam Chowder* and *Clam Linguine* now give the correct Well Fed bonuses and are listed under **Stamina Food**. *Murloc Fin Soup* recovery and Well Fed amounts moved up to the **next food tier**.
  - **Engineering:** *The Mortar: Reloaded* is now learned along with *Goblin Mortar*. The Goblin and Gnome Engineer's Renewal Gifts no longer show as broken question-mark items.
  - **Leatherworking:** *Pattern: Centaur Hoofwarmers* can now be learned.
• **Quests & World:**
  - **Riverglades:** *Dunston Willis* runs near the end of "Dunston Checks Out" again.
  - **Wetlands:** "For Further Study" now has rewards; "Uncovering the Past" and "Gleaning Our Future" now reward **Ironforge reputation**.
  - **Races:** *Wisp Form* can no longer be applied to living players.`
    },
    {
      "id": "news-91",
      "title": "Unannounced Hotfixes — November 21–22, 2026: Containers Open Straight to Bags, Gustberry Juice Price Up & Crafted Tier 1 Stat Rework",
      "source": "ForeverChanges.pro (client & cache diffs)",
      "sourceType": "community",
      "author": "ForeverChanges.pro",
      "date": "November 22, 2026",
      "tag": "Unconfirmed Hotfix",
      "url": "https://foreverchanges.pro/patch-notes",
      "summary": "Server-side changes spotted on live realms: lockboxes and other containers now loot straight into your bags (Blizzard has since confirmed the lockbox change as temporary), Gustberry Juice costs 1s 25c (was 25c), and 10 crafted Spiritcaller/Grovekeeper Tier 1 pieces have new stats.",
      "content": `These changes were found in live-realm game caches on top of client build 1.60.1.71037. **Update:** Blizzard has since confirmed the lockbox change and included several of the smaller fixes in its November 23 hotfix notes. The **Gustberry Juice price and crafted Tier 1 stats still have no Blizzard notes**, so treat those as unconfirmed.

• **Nov 22 — Containers (lockbox change confirmed by Blizzard):** Lockboxes, junkboxes, Darkmoon prizes, sacks of gems and similar containers (e.g. *Pirate's Footlocker*, *Thaurissan Family Jewels*) now put their contents directly into your bags when opened instead of showing a loot window. Wowhead reports this closes an exploit: rogues could peek inside an opened lockbox before handing it back, and the preview showed different loot than the owner received. Blizzard says the lockbox change was made November 22 as a **temporary measure**, and a proper fix that restores peeking and partial looting is in progress.
• **Nov 21 — Vendor price:** *Gustberry Juice* now costs **1 silver 25 copper** from vendors (was 25 copper). Its sell price is 6 copper (was 5).
• **Nov 21 — Crafted Tier 1 armor:** 10 pieces of *Spiritcaller's Rage* (Shaman) and *Grovekeeper Rage / Ferocity* (Druid) were re-statted:
  - The four Spiritcaller pieces (Treads, Spaulders, Grips, Leggings) now carry **+11 to +13 Spell Power** in place of Agility, Hit, Crit or Expertise.
  - Grovekeeper tank pieces swapped Dodge/Hit/Expertise around and gained Stamina; *Grovekeeper Kilt* lost its +30 Attack Power and +14 Hit for more Strength and Intellect.
• **Also found (Nov 20 cache; now covered by the November 23 hotfix notes):** *Feralheart Raiment* 4-piece now restores Energy over 5 sec (was mana): **4 Energy** per second; *Filcher's Cowl* no longer has a level requirement (was 50); clam foods (Boiled Clams, Clam Chowder, Undermine Clam Chowder, Clam Linguine) now give Well Fed Stamina buffs; *Goblin Deviled Clams* Well Fed is +5 Stamina (was +6 Stamina, +6 Spirit); *Centaur Hoofwarmers* is now a learnable Leatherworking recipe; learning *Goblin Mortar* also teaches *The Mortar: Reloaded*.`
    },
    {
      "id": "news-90",
      "title": "WoW: Forever Hotfixes — November 20, 2026: 5 Dungeon Resets/Hr Cap, Stormshroud 3pc Nerf, Blade Flurry/Shank & Demonic Aegis Fixes",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 20, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Dungeon resets capped at 5 per hour (was 10), Stormshroud Armor 3-piece energy proc lowered to 3% for 18 energy, Combat Blade Flurry now cleaves Shank, Demonic Aegis snapshotting fixed, and LFG group visibility resolved.",
      "content": `Hotfixes deployed November 20, 2026:

• **Dungeons:** Players can now reset and enter each dungeon a maximum of **5 times per hour** (was 10). In Blackrock Spire, a stone pillar should no longer trap players.
• **Classes:**
  - **Rogue (Combat):** *Blade Flurry* now correctly causes *Shank*'s damage to hit an additional target.
  - **Warlock (Demonology):** Fixed a bug where *Demonic Aegis* could be snapshotted into *Demon Armor* or *Demon Skin* and retained after unlearning talents. *Demonic Aegis* and *Demon Skin* are now removed when talents are unlearned.
• **Items:** *Stormshroud Armor* 3-piece bonus changed to a **3% chance** (was 4%) on melee attack of restoring **18 energy** (was 30).
• **Professions:** Toron Rockhoof has repaired his forge and anvil in Summit of Eternity so they are usable for Blacksmithing and Smelting.
• **Quests & World:** *Witch Doctor Ti'ik* (Hinterlands) now drops multiple copies of his head for party members on the quest; *Perfect Yeti Hide* (Feralas) no longer drops again if already on the quest; *Gor'marok* (Tanaris) respawns faster for "The Dunemaul Compound"; *Dunston Willis* (Riverglades) no longer runs partway through "Dunston Checks Out"; Orgrimmar's Mayhoa Skyhoof no longer has glowing eyes.
• **UI:** Resolved an issue causing some players to see fewer groups than intended when looking for a group.`
    },
    {
      "id": "news-89",
      "title": "WoW: Forever Hotfixes — November 19, 2026: Seed Hybridizer Re-Enabled, Retribution 2H Holy Damage, Soulbound Motes & Skyborne Riding Discount",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 19, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Seed Hybridizer returns with adjusted values and a failure chance (no Scarce Herb Seeds), Retribution Two-Handed Weapon Spec boosts all Holy damage, Motes of Unstable Magic become soulbound, and Skyborne Honored riding discounts work.",
      "content": `Hotfixes deployed November 19, 2026:

• **Camping:** The **Seed Hybridizer** has been re-enabled with adjusted values and a chance of failure when combining seeds. *Scarce Herb Seeds* can no longer be used in the Seed Hybridizer.
• **Classes (Paladin — Retribution):** *Two-Handed Weapon Specialization* now correctly increases all **Holy Damage** dealt while a two-handed weapon is equipped.
• **Dungeons:**
  - *City of Dalaran:* *Shade of the Archmage* should no longer despawn immediately upon entering combat.
  - *The Shaper's Terrace:* *Vitrix's Poison Shock* now deals less damage.
• **Items:** *Motes of Unstable Magic* are now **soulbound**. *Squall-breaker's Potion* can now be deleted.
• **Races:**
  - *Skyborne:* Fixed an issue preventing Skyborne players from receiving the Honored 10% gold discount on Apprentice and Journeyman Riding skills from Genn Fairweather on Zephras Isle.
  - *Tauren:* *Cultivation* succeeds more reliably on herbs you have the Herbalism skill for and now works properly with *Purple Lotus*.
• **World & Quests:** Fixed a Silithid Hive Drone stuck under the world near Rustmaul Dig Site (Shimmering Flats) and a bug preventing *Mosh'gra* in Riverglades from dropping rare loot. Fixed Booty Bay Rix Xizzix's strange tome access after "Rift Away", Ensorcelled Parchment replacement for "Stormpike's Deciphering", and creature-type requirements for "Hunting for Ectoplasm".`
    },
    {
      "id": "news-88",
      "title": "WoW: Forever Hotfixes — November 17, 2026: UBRS Tuning Restored, Soulforge Spell Power, Sleeping Bag Rules, AV Level 58 & 1c AH Deposits Live",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 17, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "UBRS enemy health and damage restored, Paladin Soulforge tank set changed to Spell Power, Cozy Sleeping Bag gets a Resting aura and dismount rule, AV quests set to Level 58, and 1-copper minimum AH deposits go live.",
      "content": `Hotfixes deployed November 17, 2026 (alongside the weekly maintenance cycle):

• **Economy / Maintenance:** The **Auction House minimum deposit** reduction from 1 silver to **1 copper** went live with the November 17/18 weekly maintenance.
• **Dungeons (Upper Blackrock Spire):** Corrected an issue causing enemy health and damage to be significantly lower than intended, restoring UBRS to full group difficulty.
• **Camping (Cozy Sleeping Bag):** Mounted players can no longer sleep atop the Cozy Sleeping Bag; it can now be placed in specific spots (like hunter traps) and displays a **Resting aura** indicating when you are within its area of effect.
• **Classes & Buffs:**
  - *Global:* *Might of Stormwind* and *Warchief's Blessing* now reliably cancel on death and apply only to players.
  - *Shaman:* Fixed *Flurry* incorrectly losing stacks when *Windfury Totem* attacks landed.
  - *Paladin:* **Soulforge Armor** (upgraded Dungeon Set for tanks) now has **Spell Power** (was Strength) to support Paladin tanks favoring Spell Power for threat and damage.
• **Items:** *Whiteout Staff* and *Crackling Staff* standardized to **25 Stamina, 25 Intellect, and 74 Spell Power**. Shadow Priests can now hold a *Night Watchman's Torch*; *Escape Plan* range and damage corrected.
• **PvP:** Fixed mounting inside Warsong Gulch starting rooms. *The Battle for Alterac Valley* quests now require **Level 58** to accept.
• **Legacy, Professions & Quests:** Fixed *Reagent Economy* randomly stopping; Waylaid Crate obsolete turn-in conversions exchangeable; *Bronze Mace* is now BoE (eligible for Transmog); *The Old Ways* grants Orcish War Leggings recipe via item (recoverable from Sumi); Herbalism *Cultivation* works on Mageroyal; Mathias Shaw now gives rogues "The Manor, Ravenholdt"; *Agamaggan's Blood* is no longer a Dungeon Quest; Shen'dralas party credit, Spectral Iron Ore tracking/spawns, ignore-list persistence, and Master Blacksmithing UI fixes.`
    },
    {
      "id": "news-87",
      "title": "WoW: Forever Hotfixes — November 16, 2026: Fishing Rack Lures, Windfury Totem Fixes, Vampiric Embrace Halved & Drowned City Tweaks",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 16, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "The Fishing Rack now gives lures to everyone, Windfury Totem and several Shaman, Priest, Druid, Rogue and Warrior bugs are fixed, and Vampiric Embrace healing drops to 10% of Shadow damage.",
      "content": `Hotfixes deployed November 16, 2026:

• **Camping:** The Fishing Rack now provides lures for everyone, and Bloated Fish from the rack have a higher drop chance with adjusted loot tables.
• **Druid:** Wild Growth ranks now go on cooldown; Genesis now increases Pounce's bleed damage.
• **Priest:** Dark Inspiration no longer stacks across multiple Shadow priests in a party. Vampiric Embrace healing is now 10% of Shadow damage (was 20%), and the caster gets 100% increased healing from it, so solo play is unchanged.
• **Rogue:** Poison ranks can no longer exceed the maximum rank; Shank no longer removes combo points from other targets.
• **Shaman:** Multiple Windfury Totem fixes (armor now applies, internal cooldown added, extra attacks no longer generate Rage, and several abilities can no longer incorrectly trigger it). Enhancement: Maelstrom Weapon no longer benefits two casts; Thundering Strikes works without a weapon.
• **Warrior:** Revered Champion now offers Legacy of Valor to qualified Warriors. Fury: Cleave and Heroic Strike correctly trigger Unbridled Wrath and Reckless Swings and no longer consume Flurry stacks.
• **Dungeons:** Drowned City — Captain Dreadrise is no longer stun-immune, Braxton responds to combat, and the Abyssal Bubble can no longer block, dodge or parry. Sunken Temple — Atal'alarion statues in the Pit of Refuse no longer lock if activated out of order.
• **Items:** Formula: Enchant Boots - Speed is now Bind-on-Pickup; Outrider's Gloves work correctly; the Violet Tragan no longer breaks crowd control.
• **PvP:** Dying in the Arathi Basin Gold Mine should no longer send you to a graveyard in Riverglades.
• **Quests:** Several fixes, including Witch Doctor Zum'rah spawning in "The Talisman of Kazdor," party credit for "No Soldier Left Behind," and a progress blocker in "The Return of the King?" in Theramore.`
    },
    {
      "id": "news-86",
      "title": "WoW: Forever Hotfixes — November 13, 2026: Trivial Dungeon Kills Give No XP, Wild Growth Changes & Windfury Totem Update",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 13, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Dungeon kills that are trivial to any party member now give zero XP, Restoration Wild Growth can no longer be cast while moving, and a wide round of item, quest and spawn fixes lands.",
      "content": `Hotfixes deployed November 13, 2026:

• **Dungeons:** Enemy kills in dungeons give zero experience if the enemy is trivial to one or more party members. Drowned City non-boss enemies now respawn after 2 hours (was 1). Defeating Balnazzar in Stratholme counts toward the Master Spelunker Legacy Challenge.
• **Classes:** Players now get diminishing returns against creature stuns. Restoration Druid Wild Growth can no longer be cast while moving, with its spell healing coefficient raised to 6.6% (was 3.3%). Judgement of Command now counts as a melee attack (other Judgements remain ranged). Windfury Totem now activates from all melee abilities except off-hand strikes. Berserker Rage removes Sap; Frost Nova breaks from proc and Blizzard damage.
• **Items:** Blessed Band of Light lost its Hit stat and Channeler's Ring now has Spell Power; players can permanently exchange the Band for the Ring at Pix Xizzix's vendor until raids open. Taran Icebreaker behaves as a two-handed Mace, and several item stat and text corrections were made.
• **World:** Higher tiger, panther and raptor spawns in Stranglethorn Vale, reduced Quillboar and Venture Co. spawns in Mulgore's starting area, and Nethergarde Keep guards no longer drop loot.
• **Stranglethorn Fishing Extravaganza:** The weekly tournament now lets many more players per ruleset win.
• **UI:** Fixed Action Bar settings resetting at logout for players with Secondary Talents.`
    },
    {
      "id": "news-85",
      "title": "What's Next for WoW: Forever — Tier 1 Raids Dec 9, Hardcore This Winter, New Raids in 2027",
      "source": "Blizzard Roadmap Recap",
      "sourceType": "blizzard",
      "author": "WoW Forever Portal",
      "date": "November 12, 2026",
      "tag": "Roadmap",
      "url": "https://www.icy-veins.com/wow-forever/roadmap",
      "summary": "Blizzard's published roadmap: three raids open December 9, the Hardcore ruleset arrives this winter, and spring and summer 2027 each bring new raids, dungeons and a PvP season refresh. Blizzard notes timing is subject to change.",
      "content": `Where WoW: Forever goes after launch, per Blizzard's roadmap (timing subject to change):

• **December 9, 2026 — Tier 1 Raids:** Barrow Deeps (10-player), Hyjal Summit (20-player) and Onyxia's Lair (40-player). World Buffs do not work in raids.
• **Winter 2026/27 — Hardcore ruleset:** Confirmed for after launch; no date announced yet.
• **Early 2027:** Updated Skyborne character models and Druid forms. Blizzard has said a Shaman talent rework would come via a patch in early 2027 at the earliest.
• **Spring 2027:** Two new raids (10- and 20-player), two dungeons, a new questing area, a legendary questline and a PvP season refresh.
• **Summer 2027:** A revamped iconic raid plus a new raid, expanded world content, two dungeons, a PvP season refresh, and profession & Legacy updates.
• **Shop note:** The limited Warcraft Forever Collection stays in the Battle.net Shop until January 11, 2027.`
    },
    {
      "id": "news-84",
      "title": "Faction Balance Limits on PvP Rulesets; Auction House Deposit Change Pushed to November 17",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Kaivax (Community Manager)",
      "date": "November 11, 2026",
      "tag": "Realm Operations",
      "url": "https://eu.forums.blizzard.com/en/wow/t/641169",
      "summary": "Blizzard is restricting the larger faction on specific PvP rulesets (Horde on NA PvP, Alliance on EU RP-PvP) and pushed the Auction House minimum-deposit change to the November 17/18 weekly maintenance.",
      "content": `Several realm-operations updates landed this week:

• **Faction balance (Nov 10–11):** Blizzard is limiting the larger faction on certain PvP rulesets — Horde on the North American PvP rulesets and Alliance on the European Roleplay-PvP ruleset. Kaivax stated the goal is to get "as close to a 50/50 faction balance as possible."
• **Auction House deposit:** A hotfix that would have lowered the minimum AH deposit from 1 silver to 1 copper was withdrawn. It is now planned for weekly maintenance on November 17 (Americas) / November 18 (Europe). Until then the minimum deposit stays at 1 silver.
• **Item Restoration** was disabled on November 11 while Blizzard investigates a critical bug.
• **Twitch Drop:** The launch Twitch Drop campaign ended November 13. The Pouch of Violet Dust toy is slated to be removed from collections in early December.`
    },
    {
      "id": "news-83",
      "title": "WoW: Forever Hotfixes — November 11, 2026: Judgement Becomes a Ranged Attack, Tailoring Bag Fixes & Riverglades Damage Cuts",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 11, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Paladin Judgement now uses Ranged hit and no longer procs melee effects, Hunter Volley stops on movement, Tailoring bag recipes corrected, and Riverglades Twilight elites hit far less hard.",
      "content": `Hotfixes deployed November 11, 2026:

• **Classes:**
  - **Paladin:** *Judgement* is now a Ranged Attack — it uses Ranged hit chance and no longer triggers melee procs. *Unsealed Fury* (Retribution) no longer echoes Windfury Totem attacks.
  - **Hunter:** *Volley* no longer activates procs and stops channeling when you move.
  - **Druid (Feral):** *Rend and Tear* now applies to Pounce Bleed.
  - **Priest:** *Confounding Flash* (Gnome) and *Twilight Focus* work in Shadowform.
  - **Shaman:** *Flametongue Totem* Rank 2 works.
• **Professions — Tailoring bags corrected:** Red Mageweave Bag (5 bolts, 14 slots), Green Silk Pack (5 bolts, 12 slots), Black Silk Pack (6 bolts, 12 slots), Green & Red Woolen Bag (5 bolts, 10 slots).
• **Riverglades:** Twilight Enforcer's Smash greatly reduced, Executioner Morg's damage lowered, Twilight Forgemaster's Mark of Flames now +50 damage (was 1,000).
• **Items:** Bloody Claws of Attack grant +1 Fist skill; Earthen Silk Slippers no longer give excess spell damage.
• **World:** Mounting works again in named areas of Shen'dralas.`
    },
    {
      "id": "news-82",
      "title": "WoW: Forever Hotfixes — November 10, 2026: Enhancement Shaman Rework, Affliction Soul Siphon & Hunter Pet Health Fix",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 10, 2026",
      "tag": "Class Balancing",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "The promised class tuning shipped: Stormstrike and Maelstrom Weapon reworked, Affliction DoTs now feed Soul Siphon, Warlock demons sturdier, Hunter pet health corrected to 115%, racial vendor mounts now Bind-on-Pickup, and most level 48+ quests award gold.",
      "content": `The class tuning Blizzard previewed shipped with the November 10 hotfixes:

• **Enhancement Shaman:** *Stormstrike* lowered to 100% weapon damage with an 8 sec cooldown. *Maelstrom Weapon* now grants a flat 20% cast time and mana cost reduction per stack with a rank-based 6–10 procs per minute. *Mental Dexterity* Intellect-to-AP ratio lowered. Weapon imbues and weapon totems can now be active together.
• **Affliction Warlock:** *Soul Siphon* boosts Drain Life, Drain Soul and Wrack by 4/8/12% per Corruption, Siphon Life or Bane of Agony on the target (max 36%). *Wrack* damage lowered 30%, but it now speeds up those DoT ticks while channeled.
• **Warlock demons:** Imp Firebolt (ranks 1–4) and Imp health increased; Voidwalker, Incubus and Succubus base health +~15%.
• **Hunter:** Pet health corrected to 115% of normal (a bug had it at 150%). Arcane Shot and Summon Hawk cost 11% of base mana; Hawk melee damage +~80%.
• **Druid:** Omen of Clarity works after a spec swap; Nature's Swiftness also makes Wild Growth instant.
• **Warrior (Arms):** Sweeping Strikes keeps its charges if no second target is hit.
• **Items & Economy:** Racial vendor mounts are now Bind-on-Pickup. Rage of the Storm (Shaman quest reward) now has Strength instead of Intellect. Most quests level 48+ now also reward gold.
• **Professions:** Journeyman Campfire Kit needs Cooking 90 (was 140); Coarse Grinding Stone skill-ups extended to 90; Swiftstrike Shot and Swiftfeather Arrow no longer Bind-on-Pickup.`
    },
    {
      "id": "news-81",
      "title": "WoW: Forever Hotfixes — November 9, 2026: Dungeon XP +50%, Drowned City Damage Cut & Zone Population Lowered",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 9, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Experience from all dungeon enemy kills increased by 50%, The Drowned City's Deathless Marrow trash toned down, mounting disabled inside Stratholme, and player caps lowered in congested zones.",
      "content": `Hotfixes deployed November 9, 2026:

• **Dungeons:** Experience from all enemy kills in dungeons **increased by 50%**.
  - *The Drowned City:* Creatures no longer deal ~30% extra damage. Deathless Marrow health −25%, Deathless Sorcerer Fireball −25%, Deathless Watcher Charge −50%, Deathless Guardian Shield Slam used ~50% less often.
  - *Blackrock Depths:* Throne room doors reopen after a wipe on Emperor Thaurissan.
  - *Stratholme:* Mounting inside is no longer possible.
  - *The Shaper's Terrace:* Vitrix, Snowtalon and Cinder drop correct loot.
• **Classes:** Feral Charge (Cat) enters combat immediately; Natural Instinct applies to Lacerate and Pounce. Flamestrike ground ticks no longer consume Clearcasting. Consecration keeps its bonus after targets despawn. Power Infusion persists on allies. Incinerate removed from non-Destruction Warlocks.
• **Items:** Pouch of Violet Dust Camp Benefits aura gets its extra hour. Waylaid Crates and Craftsman's Writs now drop inside dungeons. Nifty Stopwatch no longer shares a cooldown with movement abilities.
• **World:** Population lowered in congested zones (PvP ruleset reduced further). Un'Goro Young Diemetradons now level 51–52.
• **Quests:** Players below 60 can loot Hyjal Owl Nests for "Feathers in Flight."`
    },
    {
      "id": "news-80",
      "title": "Darkmoon Faire Is Live in WoW: Forever (November 9–16)",
      "source": "Wowhead",
      "sourceType": "wowhead",
      "author": "Wowhead News Team",
      "date": "November 9, 2026",
      "tag": "Live Event",
      "url": "https://www.wowhead.com/forever/news",
      "summary": "The first Darkmoon Faire of WoW: Forever runs November 9 through November 16, 2026.",
      "content": `The first Darkmoon Faire on WoW: Forever live realms opened November 9 and runs through **November 16, 2026**.

• Turn in Darkmoon tickets and play the Faire games while it is in town.
• Check Wowhead's Forever guides for the prize list and which Darkmoon buff to pick for your class.`
    },
    {
      "id": "news-76",
      "title": "Blizzard Calls WoW: Forever Its Biggest Launch Ever; World-First Level 60s Include a Paladin, a Shaman and Three Mages",
      "source": "Wowhead",
      "sourceType": "wowhead",
      "author": "Wowhead News Team",
      "date": "November 7, 2026",
      "tag": "Launch Coverage",
      "url": "https://www.wowhead.com/forever/news",
      "summary": "Blizzard says WoW: Forever is the largest launch in World of Warcraft history, and the race to Level 60 finished about three days after launch.",
      "content": `Launch-week coverage from Wowhead:

• Blizzard describes WoW: Forever as the biggest launch World of Warcraft has had.
• The world-first Level 60 race ended roughly three days after launch, with a Paladin, a Shaman and three Mages among the first to reach the cap.`
    },
    {
      "id": "news-75",
      "title": "Blizzard Flags Upcoming Class Tuning for Shamans, Warlocks and Hunter Pets",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 6, 2026",
      "tag": "Class Balancing",
      "url": "https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-november-10/2404092",
      "summary": "Blizzard identified problems with Shamans, Warlocks and Hunter pets and scheduled a tuning pass — it shipped with the November 10 hotfixes.",
      "content": `Blizzard said it has identified class and Hunter pet issues it intends to address:

• **Hunter pets & Voidwalkers:** Durability moved closer to Classic Era levels.
• **Affliction Warlock:** Siphon Life, Corruption and Bane of Agony made worth casting alongside Wrack, without changing total damage output.
• **Enhancement Shaman:** Strength becomes the strongest stat — leveling Enhancement Shamans should collect Strength and Attack Power gear.
• Blizzard says it may tune classes on Tuesdays as new issues surface. See the November 10 hotfix entry for the final numbers.`
    },
    {
      "id": "news-73",
      "title": "WoW: Forever Live Hotfixes — November 6, 2026: Class Mechanics, Voidwalker Base HP & Dungeon Spawns",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 6, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Voidwalker base health increased by ~40 across all levels, Swiftmend tooltip clarified (no longer consumes HoTs), Maraudon Zaetar's Spirit spawn resolved, and The Drowned City portal fixed.",
      "content": `A major wave of hotfixes was deployed to live realms on November 6, 2026:

• **Classes & Combat:**
  - **Warlock:** Voidwalker base health increased by ~40 points across all levels (1–60). Fixed an issue where the *Soul Siphon* talent caused *Wrack* to scale its own damage.
  - **Druid:** *Bloom* now reliably heals its target. Corrected tooltip descriptions on *Bear Form* and *Ravage*. Fixed *Swiftmend* tooltip to remove erroneous mentions of consuming the active HoT.
  - **Warrior:** *Reckless Swings* tooltip now explicitly confirms that activation triggers *Gore Drinker*.
  - **Rogue:** *Shank* tooltips properly display Rank 1 and Rank 2 and correctly display combo point generation while *Boot Knife* is talented.
  - **Mage:** Corrected *Arcane Blast* debuff duration to 18 seconds. Removed the *Research* spell — only *Study* is granted after the quest.
  - **System:** *Cooldown Manager* now dynamically factors in diminishing returns and racial CC reductions (Orc Hardiness). Fixed *Quick and the Dead* Legacy Talent activation.

• **Dungeons & Quests:**
  - **Maraudon:** Fixed a critical progression blocker where *Zaetar's Spirit* failed to spawn after defeating Princess Theradras.
  - **The Drowned City & Blackmaw Hold:** Resolved creature disengage pathing bugs; instance portal for *The Drowned City* now reliably teleports players inside.`
    },
    {
      "id": "news-72",
      "title": "WoW: Forever Live Hotfixes — November 5, 2026: Plainsrunning Flag Fix, NPC Respawns & Mild Spices",
      "source": "Blizzard Official Hotfixes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 5, 2026",
      "tag": "Official Hotfix",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news/24315281",
      "summary": "Plainsrunning disabled during BG prep and canceled upon flag pickup in Warsong Gulch. NPC respawn pacing adjusted across Durotar and Dustwallow; Mild Spices vendor price set to 1c.",
      "content": `The first post-launch hotfix wave deployed on November 5, 2026:

• **Player versus Player (PvP):**
  - Tauren *Plainsrunning* no longer stacks during Battleground preparation gates and active stacks cancel immediately upon picking up the flag in Warsong Gulch.

• **Economy & Vendors:**
  - *Mild Spices* vendor resale price reduced from 2 copper to 1 copper to close unintended vendor profit arbitrage.
  - Zephras Isle trade suppliers now correctly stock Apprentice tradeskill bags.

• **World & Quests:**
  - Adjusted respawn intervals for Yarrog Baneshadow (Durotar) and Deathstalker Erland (Silverpine). Lotheluum Starbreeze on Zephras Isle now trains Druids.`
    },
    {
      "id": "news-71",
      "title": "World of Warcraft: Forever Goes Live Globally Today: 3:00 PM PST Simultaneous Unlock, Megarealm Operations & Day-One Roadmap",
      "source": "Blizzard Official Operations Desk",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 4, 2026",
      "tag": "Official Global Launch",
      "url": "https://worldofwarcraft.blizzard.com/en-us/news",
      "summary": "World of Warcraft: Forever launches worldwide today, November 4, 2026 at 3:00 PM PST! Full 1–60 progression, 29 revamped dungeons, open-world Camping survival, dynamic megarealm sharding, and Build 1.60.1.70707 unlock simultaneously across all regions.",
      "content": `The wait is over: *World of Warcraft: Forever* officially deploys worldwide today, **November 4, 2026, at 3:00 PM PST (23:00 UTC)**!

• **Simultaneous Worldwide Launch Schedule:**
  - **Americas (West Coast):** Nov 4, 3:00 PM PST
  - **Americas (East Coast):** Nov 4, 6:00 PM EST
  - **Latin America (São Paulo):** Nov 4, 8:00 PM BRT
  - **United Kingdom:** Nov 4, 11:00 PM GMT
  - **Europe (Paris / Berlin / Rome):** Nov 5, 12:00 AM CET (Midnight)
  - **East Asia (Seoul / Tokyo):** Nov 5, 8:00 AM KST / JST
  - **Australia (Sydney):** Nov 5, 10:00 AM AEDT
  - **New Zealand (Auckland):** Nov 5, 1:00 PM NZDT

• **Megarealms & Anti-Queue Layering Architecture:**
  - Regional megarealms (Normal, PvP, RP, RP-PvP) utilize dynamic world sharding and intelligent shard load-balancing to eliminate login bottlenecks while preserving seamless capital city populations.
  - Starting zones feature dynamically elevated creature respawn rates to ensure smooth quest completion during peak day-one concurrency.

• **Day-One Progression Scope:**
  - Level Cap: Level 60 unlocked from minute one across both Kalimdor and Eastern Kingdoms.
  - Dungeons: All 29 revamped leveling and endgame dungeons accessible immediately, including *Excavation Site: Wetlands*, *Ruins of Lordaeron*, *Hall of Thanes*, and the *City of Dalaran*.
  - Class Tuning Freeze: Build 1.60.1.70707 serves as the stable competitive progression baseline; class tuning is frozen through Tier 1 raid unlocks on December 9, 2026.`
    },
    {
      "id": "news-70",
      "title": "Blizzard Releases 'WoW: Forever—What’s New and What Feels Familiar' Launch Primer: Experience Presets, Controller 1.0 & Balance Freeze",
      "source": "Blizzard Official News",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 3, 2026",
      "tag": "Official Launch Primer",
      "url": "https://worldofwarcraft.blizzard.com/news/24315821/",
      "summary": "On launch eve Blizzard published 'WoW: Forever—What's New and What Feels Familiar', and confirmed it does not plan major class tuning before Tier 1 raids open on December 9.",
      "content": `On November 3, 2026, Blizzard Entertainment published its comprehensive pre-launch primer titled *"WoW: Forever—What’s New and What Feels Familiar"*, outlining day-one player options:

• **Experience Presets at Character Creation:**
  - **Enhanced Preset (For Modern WoW Players):** Features consolidated One-Bag inventory, on-screen quest objectives & Points of Interest (POIs), opt-in Transmog styling, modern strafe keybindings, centralized screen HUD, and modern high-definition character models.
  - **Classic Preset (For Purists):** Features the authentic 2004 UI layout, original standard-definition models, traditional camera-turning bindings, with quest markers and transmog turned off by default.
  - *Full Customizability:* Players can customize every individual option independently in the Interface menu at any time regardless of initial preset.

• **Pre-Load & Download Footprint:**
  - Client preload is available worldwide through the Battle.net desktop application with an installation footprint of ~50 GB.

• **Official Launch Class Balance Freeze:**
  - Blizzard confirmed that no major class tuning or sweeping balance adjustments will occur between worldwide launch on November 4 and Tier 1 raid unlocks on December 9, establishing Build 1.60.1.70707 as the stable progression baseline.

• **Native Controller / Gamepad 1.0 Support:**
  - Built-in controller integration is active on day one, including radial action wheels, contextual looting, and smooth target acquisition.`
    },
    {
      "id": "news-69",
      "title": "Hunter Class Buffs on WoW: Forever (Live Hotfix)",
      "source": "Blizzard Official Forums",
      "sourceType": "wowhead",
      "author": "Squishei & Wowhead Desk",
      "date": "November 3, 2026",
      "tag": "Hunter Hotfix & Tuning",
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696",
      "summary": "Live server hotfixes have been applied to WoW: Forever, partially reverting recent nerfs and significantly increasing direct damage across Hunter shots, Aspect of the Hawk, and Trueshot Aura.",
      "content": `Blizzard has deployed live hotfixes to WoW: Forever, substantially buffing Hunter direct shot damage and group utility:

• **Aspect of the Hawk:** Ranged Attack Power buffed across all ranks:
  - Rank 1: 20 RAP (was 15)
  - Rank 2: 35 RAP (was 22)
  - Rank 3: 50 RAP (was 30)
  - Rank 4: 70 RAP (was 38)
  - Rank 5: 90 RAP (was 47)
  - Rank 6: 110 RAP (was 55)

• **Trueshot Aura:** Group/raid Ranged Attack Power increased on all ranks:
  - Rank 1: 20 (was 15)
  - Rank 2: 35 (was 22)
  - Rank 3: 50 (was 30)
  - Rank 4: 75 (was 40)
  - Rank 5: 100 (was 50)

• **Barrage & Marksmanship Scaling:**
  - Barrage damage bonus on Multi-Shot, Aimed Shot, and Volley raised to 5/10/15% (was 3/7/10%).
  - Sniper Shot bonus damage doubled on all ranks: Rank 1 +320 (was 160), Rank 2 +450 (was 225), Rank 3 +590 (was 295).
  - Aimed Shot bonus damage increased by ~110% across all ranks (Rank 1: 40, Rank 2: 70, Rank 3: 115, Rank 4: 185, Rank 5: 260, Rank 6: 350).
  - Arcane Shot base damage increased by ~30% and Attack Power scaling coefficient raised from 0.10 to 0.15.
  - Serpent Sting base damage increased by ~20% and Attack Power scaling per tick increased to 5% (was 3%).
  - Trap cooldowns unified to a shared 30-second cooldown across Fire and Frost traps.`
    },
    {
      "id": "news-68",
      "title": "WoW: Forever Official Development Notes and Class Tuning",
      "source": "Blizzard Official Development Notes",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "November 3, 2026",
      "tag": "Official Patch 1.60.1 Notes",
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696",
      "summary": "Blizzard has published the comprehensive official launch development notes and class tuning for WoW: Forever, standardizing power budgets, overhauling class talent trees, introducing Shank and Poised, and bringing Gamepad support to a functional beta state.",
      "content": `Official development notes for the global launch of World of Warcraft: Forever (Build 1.60.1):

• **Universal Combat & Systems Changes:**
  - Throw uses a 0.5s windup timer instead of weapon attack speed.
  - Diminishing Returns enabled for proc-based roots: Frostbite, Entrapment, Improved Wing Clip, Counterattack, and Improved Hamstring.
  - Low-rank penalty removed on talents proccing from low-rank spells (Blizzard retains downranking check for ranks learned >12 levels below player).
  - Class ability training costs normalized across levels 1–60 (between 206 and 207 gold for all classes).
  - Bags no longer automatically equip into available bag slots; manual player placement is required.

• **Class Highlights:**
  - **Rogue:** New baseline off-hand strike *Shank* learned at level 24 (generates 15 energy; rank 2 at 44 generates 25 energy). New passive *Poised* at level 18 (-10 Energy on next ability when out of combat at max energy). Lethality compressed to 2 ranks (10/20%), Relentless Strikes moved to Row 5 (5 ranks), Venom is now a passive boosting poison application after Shank, Mutilate moved to Row 7 (90% weapon dmg), Improved Eviscerate renamed Coup de Grace, and new Subtlety capstone *Death Mark*.
  - **Druid:** *Poised* passive learned at level 32. Bear/Dire Bear Form threat bonus increased from 50% to 115%. Shred (200%), Claw (140%), and Ravage (435%) weapon damage scaling significantly increased. Lacerate is now a Feral Tier 4 talent; Furor swapped into Feral Tier 1 and Heart of the Wild into Restoration Tier 1. New Restoration Tier 3 talent *Bloom*.
  - **Paladin:** Righteous Fury available to train at level 10 (mirrors tanking stances), granting 33% all threat and +90% Holy threat. Salvation, Mass Salvation, Revoke, and Blessing of Light removed. Holy tree gains *Oath of Light* and *Boundless Light*. Protection gains *Stoicism* and *Shieldsworn* (strikes with shield, triggers block talents, blocks spells). Retribution gains *Turn Evil* and *Unsealed Wrath* (stores active seal, swapping seals unleashes burst).
  - **Shaman:** *Lava Burst* removed; replaced with *Call of Thunder* (+5% crit to LB/CL). Elemental Mastery renamed *Lightning Mastery*. Stormstrike deals 150% weapon damage on a 6s cooldown (was 8s). Mental Dexterity provides 50/100/150% AP of Int. Riptide redesigned (-40% mana, 12s CD, pure HoT). Totemic Projection renamed *Totemic Call* (30s CD).
  - **Warrior:** Defensive Stance threat bonus increased to 80% (was 30%). Slam cooldown reduced to 15s. Improved Tactical Mastery compressed to 3 ranks (5/10/15 rage retention). Two-Handed Weapon Spec increased to 2/4/6%. Fury gains *Reckless Swings* and *Improved Whirlwind*; Bloodthirst requires Death Wish.
  - **Mage:** Frost Blast removed. Precision in Frost tree now grants 2/4/6% hit with all spells (Arcane Focus removed). Ice Barrier grants +15% Frost damage for 1 min + 5% while held. Ice Lance on 8s CD shared with Fire Blast.
  - **Warlock:** Amplify Curse affects Curse of Exhaustion and Bane of Agony. Wrack spell damage coefficient doubled. Shadow and Flame buffed to 4/8/12/16/20%.
  - **Races:** Dwarf gains *Artisan's Precision* (+1% hit). Orc *Command* re-added (+5% pet dmg). Human *Ruthless* set to 1% crit, *Human Spirit* to 10% Spirit. Tauren *Plainsrunning* buffed to 2% per stack up to 60% max (Hotfix Nov 5: No battleground prep stacking; flag pickup immediately cancels stacks). Undead *Touch of the Grave* ICD reduced to 15s.`
    },
    {
      "id": "news-67",
      "title": "Final Pre-Launch Systems Sync: Client Build 1.60.1.70707 & Hotfixes, Level 60 Talent Trees, 22,493 Item Database Tooltips & Consumables",
      "source": "WoW Forever Systems & Datamining",
      "sourceType": "blizzard",
      "author": "Marcus Owens & Core Data Desk",
      "date": "October 31, 2026",
      "tag": "Launch Readiness & Systems Sync",
      "summary": "Full synchronization as of October 31, 2026: Talent Calculator defaulted to Level 60 cap (51 points), deep dive rotations synchronized with latest hotfixes, complete 22,493-item database integrated with canonical tooltips and consumable Use effects, and Early Name Reservation entering final 72 hours.",
      "content": `All core systems, forensic datasets, and player tools have completed final synchronization as of October 31, 2026:

• **Level 60 Talent Engine Default:**
  - The Interactive Talent Calculator and downranking simulator now initialize at the Level 60 global launch cap (51 points), while retaining full 1–60 interactive adjustment and legacy perk bonuses.
  - Full synchronization with Client Build 1.60.1.70707 and live server hotfixes: Druid Furor / Heart of the Wild placement, Lacerate, Shifting Power 8s cooldown, Paladin Shieldsworn capstone, and Mage Ice Lance 300% frozen burst.

• **Complete Item Database & Consumables Expansion:**
  - Expanded Item DB & Market to 22,493 canonical items across all 29 dungeons, world rares, and outdoor gathering nodes.
  - Added dedicated consumable tooltips with exact Use/Equip effects for all potions, elixirs, flasks, sharpening stones, and scrolls.

• **Pre-Launch Operational Countdown:**
  - Early Name Reservation enters its final weekend across all regional megarealms (closes Nov 3 at 10:00 AM PST).
  - Worldwide Global Launch remains locked for Wednesday, November 4 at 3:00 PM PST.`,
      "url": "https://foreverchanges.pro/patch-notes"
    },
    {
      "id": "news-66",
      "title": "Massive Talent Tree Overhauls for Druids & Paladins, Pre-Launch Class Tuning in Build 1.60.1.70707 & October 30 Live Hotfix",
      "source": "Wowhead & ForeverChanges Datamining",
      "sourceType": "blizzard",
      "author": "Systems Balance & Theorycraft Desk",
      "date": "October 30, 2026",
      "tag": "Class Balancing & Datamining",
      "summary": "Forensic telemetry and Wowhead's October 30 report reveal sweeping talent redesigns for Druids and Paladins, baseline trainer expansions (Voice of Truth L20, Righteous Fury L10 +33% all threat), and wide class tuning for Mages, Priests, Hunters, Warlocks, and Warriors ahead of launch.",
      "content": `Massive pre-launch class tuning and talent tree restructuring have arrived in client Build 1.60.1.70707 and the October 30 server hotfix:

• **Druid Massive Talent Tree Overhaul:**
  - **Feral & Resto Tree Swap:** Furor moved to Feral Row 1 Col 3 (Bear Rage + Cat energy decay scaling), while Heart of the Wild moved to Restoration Row 1 Col 3.
  - **New Feral Abilities:** Added **Lacerate** at Row 4 Col 2 (bleed stacking up to 5 times for high threat, requires Savage Fury) and **Predatory Discipline** at Row 4 Col 3 (Ferocious Bite no longer converts extra energy into damage, but deals bonus damage based on excess energy).
  - **Primal Bite & Shifting Power:** Primal Bite moved to Row 7 Col 2 (requires Leader of the Pack; deals 42/62/77 bonus damage). Shifting Power moved to Row 7 Col 3 (requires Predatory Discipline) with cooldown slashed to 8 seconds (was 16s). Berserk and Improved Shifting Power removed.
  - **Crit Aura Unification:** Moonkin Form and Leader of the Pack now increase **all** Critical Strike chance (melee, ranged, and spell) of party/raid members by 3%.
  - **Restoration Upgrades:** Added **Bloom** at Row 3 Col 4 (target healed for 100% of your Spirit when Rejuvenation or Regrowth expires, or 50% if dispelled). Naturalist now reduces cast time of both Healing Touch and Wild Growth by up to 0.5 sec, while increasing damage by 2–10%. Wild Growth base heal increased to 336 over 7 sec (3 sec base cast).

• **Paladin Massive Talent Tree Overhaul:**
  - **Baseline Expansion:** Righteous Fury is now learned at Level 10 and increases all threat by 33% plus 90% additional on Holy attacks. Voice of Truth is now a baseline trainer ability at Level 20.
  - **Holy Tree Rework:** Spiritual Focus expanded to 5 ranks at Row 1 Col 2 (14/28/42/56/70% pushback protection). Added **Oath of Light** at Row 4 Col 3 (oath buff increasing Holy Light, Flash of Light, and Holy Shock). Added **Boundless Light** at Row 5 Col 3 (+15/30% Holy Shock crit on non-Oath allies). Holy Power reworked to grant +10/20/30/40/50% critical strike healing bonus. Light's Vigil is now friendly-target only (40 yd range).
  - **Protection Tree Rework:** Redoubt buffed to 6/12/18/24/30% block chance. Sacred Duty reduces Forbearance duration by 5/10 sec. Shield Specialization compressed to 2 ranks (15/30% block value & mana restore). Swift Judgement is now an active 1-min cooldown ability triggering Judgement without consuming seals. Added **Stoicism** at Row 5 Col 1 (-10/20% Stun/Charm duration). Holy Shield moved to Row 5 Col 2. Added new capstone **Shieldsworn** at Row 7 Col 2 (-4s Holy Strike CD, triggers active Holy Shield/Shield Specialization on strike, and enables spell blocking for 6 sec).
  - **Retribution Tree Rework:** Conviction compressed to 3 ranks at Row 2 Col 2 (+2/4/6% crit on all spells and attacks). Two-Handed Weapon Specialization at Row 4 Col 4 grants +2/4/6% physical damage and reduces all threat by 7/14/20%. Added **Turn Evil** at Row 5 Col 1 (reduces Turn Undead cast/CD and allows it to affect Demons). Champion of the Light expanded to 5 ranks (+60% Int as Spell Damage, -1.0s Hammer of Wrath cast). Renamed capstone to **Unsealed Wrath** (melee attacks cache copies of active seals up to 3 stacks, triggered by swapping seals).

• **Other Class Tuning & Balance:**
  - **Mage:** Arcane Blast stacks 12% Int as Spell Damage (was 15%), mana cost increase reduced to 100% per stack, duration 18s. Arcane Resilience expanded to 3 ranks (+75% Int as Armor). Ice Barrier increases Frost damage done by 15% (plus 5% while shielded). Winter's Chill increases next Cone of Cold by 20% per stack. Ice Lance deals 300% bonus damage to frozen targets with 8s CD on all ranks.
  - **Priest:** Shadow Word: Death backlash on non-kill increased to 30% max HP. Binding Heal moved to baseline trainer (level 25). Added **Holy Binding** at Row 4 Col 4 (healing allies with Flash Heal heals you for 50% as much for zero threat). Cure Disease and Abolish Disease now castable in Shadowform.
  - **Hunter:** Pathfinding moved to Row 3 Col 1; Improved Revive Pet moved to Row 2 Col 3.
  - **Warlock:** Improved Drains now increases Mana drained by Drain Mana by 7/14/20%.
  - **Warrior:** Revenge now scales with 22.5% / 25% Attack Power at all ranks.
  - **Adventurer's Tent:** Reverted in client files to a cosmetic miniature tent.`,
      "url": "https://www.wowhead.com/forever/news/massive-talent-tree-changes-to-druids-and-paladins-class-tuning-for-wow-forever-383670"
    },
    {
      "id": "news-65",
      "title": "Over 8.86 Million Characters Created: Blizzard Releases Official WoW: Forever Beta Statistics & Infographic",
      "source": "Blizzard Official / Wowhead",
      "sourceType": "blizzard",
      "author": "Blizzard Community Team",
      "date": "October 30, 2026",
      "tag": "Community & Infographics",
      "summary": "Blizzard publishes final Beta test telemetry: 8,862,354 characters created, 9.96M PvP kills, The Hall of Thanes crowned deadliest dungeon, 612k Forsaken Paladins rolled, and Kobold Miners claim the title of deadliest open-world creature.",
      "content": `Blizzard Entertainment has published the official *World of Warcraft: Forever* Beta Infographic, revealing extraordinary player participation across the 37-day testing phase ahead of global launch on November 4:

• **Key Beta Telemetry Highlights:**
  - **Total Characters Created:** **8,862,354** adventurers entered Azeroth during the closed beta and open stress tests.
  - **Deadliest Dungeon:** **The Hall of Thanes** claimed more player lives than any other instanced encounter in the beta, cementing its status as a punishing new Classic+ five-player experience.
  - **Total PvP Kills:** **9,959,014** honorable (and dishonorable) kills logged across Battlegrounds and contested territories.
  - **Top Open World PvP Zone:** **Hillsbrad Foothills** reigned supreme as the primary theater of faction conflict, driven by nonstop skirmishes between Southshore and Tarren Mill.
  - **Skyborne Race Adoption:** **1,889,084** Skyborne characters created, making the newly revealed winged race one of the most popular character choices in beta testing.
  - **Forsaken Paladins:** **612,096** Undead Paladins created, confirming massive community engagement with the newly introduced Horde holy warriors.
  - **Deadliest Creature:** **Kobold Miner** (*"You no take candle!"*) in Elwynn Forest and Jasperlode Mine took down more unwary low-level adventurers than any other mob in Azeroth.
  - **Duels Fought:** **1,248,125** formal duels contested outside the gates of Orgrimmar and Ironforge.
  - **Deaths from Falling:** **1,157,204** fatalities caused by gravity, cliffs, and the notorious Undercity elevator boss.

These metrics reflect unprecedented engagement as players finalize their rosters during Early Name Reservation ahead of the global launch on Wednesday, November 4!`,
      "url": "https://www.wowhead.com/forever/news/over-8-million-characters-were-created-in-the-wow-forever-beta-383669"
    },
    {
      "id": "news-64",
      "title": "World of Warcraft: Forever Goes Live Globally November 4 at 3:00 PM PST",
      "source": "Blizzard Official / Blue Post",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "October 29, 2026",
      "tag": "Launch & Schedule",
      "summary": "Blizzard confirms simultaneous worldwide launch schedule for World of Warcraft: Forever on Wednesday, November 4, 2026 at 3:00 PM PST (6:00 PM EST / 11:00 PM GMT), with realm layering optimizations and final character reservation reminders.",
      "content": `Blizzard Entertainment has published the global release schedule for *World of Warcraft: Forever*. The living Classic+ adventure goes live simultaneously worldwide on Wednesday, November 4, 2026:

**Global Launch Times:**
• Americas (PST): November 4 at 3:00 PM PST
• Americas (EST): November 4 at 6:00 PM EST
• Western Europe (GMT/UTC): November 4 at 11:00 PM GMT
• Central Europe (CET): November 5 at 12:00 AM CET
• Taiwan / Asia (CST): November 5 at 7:00 AM CST
• Korea / Japan (KST/JST): November 5 at 8:00 AM KST
• Australia (AEDT): November 5 at 10:00 AM AEDT

**Pre-Launch Checklist:**
- Early Name Reservation remains active until launch: ensure you have locked in your 3 character names per account.
- Addon suites will update to Build 16001 TOC standards on launch day.
- Tier 1 Raids (Barrow Deeps 10m, Hyjal Summit 20m, and Onyxia's Lair 40m) will unlock 5 weeks after launch on December 9, 2026.`,
      "url": "https://foreverchanges.pro/patch-notes"
    },
    {
      "id": "news-63",
      "title": "Datamined October 28 Build: Mage Talent Tree Overhaul (Accelerant, Precision Hit All Spells, Incineration 5 Ranks, Arcane Focus Removed), Adventurer's Tent & Consumable Rebalances",
      "source": "ForeverChanges & Community Datamining",
      "sourceType": "blizzard",
      "author": "Systems Balance & Theorycraft Desk",
      "date": "October 28, 2026",
      "tag": "Class Balancing & Datamining",
      "summary": "Forensic telemetry from pre-launch client builds reveals substantial Mage talent reworks: Arcane Focus removed with Precision now granting spell hit to all schools, Improved Fireball reworked into Accelerant (cutting Arcane Wrath cast time), Incineration rescaled to 5 ranks, and Adventurer's Tent rested experience aura redesigned.",
      "content": `Datamined client files and server telemetry from the October 28 pre-launch build reveal sweeping adjustments to Mage specialization trees, camping consumables, and combat utilities ahead of worldwide launch:

• **Mage Talent Specialization Rework:**
  - **Accelerant (was Improved Fireball):** Reduces cast time of Fireball, Frostfire Bolt, and now also Arcane Wrath by 0.1 to 0.5 sec.
  - **Precision (was Elemental Precision):** Its 2/4/6% hit chance now covers all spell schools (not only Frost and Fire), unifying spell hit across Arcane, Fire, and Frost.
  - **Incineration Expanded:** Rescaled to 5 ranks (was 3), granting up to +10% critical strike chance for Fire Blast, Ice Lance, Arcane Blast, and Scorch (was 6%).
  - **Critical Mass Compressed:** Rescaled to 3 ranks (was 5), granting up to +6% critical strike chance for Fire spells (was 10%).
  - **Ice Lance Cooldown:** Now carries an 8-second cooldown (deals 200% increased damage to frozen targets).
  - **Arcane Focus Removed:** Removed from Tier 1 of the Arcane tree (spell hit unified under Precision in the Frost tree).
  - **Frost Blast Deprecated:** Removed from spellbook trainers (spell remains in client data for legacy compatibility).
  - **Talent Node Relocations:**
    • Improved Fire Blast moves from Row 1 Col 1 to Row 3 Col 4.
    • Arcane Resilience moves from Row 2 Col 4 to Row 1 Col 3.
    • Improved Channeling moves from Row 1 Col 3 to Row 1 Col 2.
    • Missile Barrage moves from Row 1 Col 4 to Row 2 Col 4.

• **Item & Consumable Rebalances:**
  - **Adventurer’s Tent (Item 288185):** Now builds a tent next to a Campfire that raises the Rested experience of you and nearby party members to 20% of a level (10 sec cast, 1 hour cooldown).
  - **Ultralight Goblin Glider (Item 260825):** Cooldown adjusted to 5 minutes (was 3 minutes).
  - **Elixir of Wisdom (Item 3383):** Provides +3 Intellect for 30 minutes (was +6 for 1 hour).
  - **Corrupted Gemstone (Item 277154):** Now requires Level 60.

• **October 28 Hotfix Telemetry:**
  - Aspect of the Hawk and Trueshot Aura ranged attack power reduced by ~50%.
  - Blood Fury 2-minute cooldown active in server data.
  - Entrapment, Counterattack, Improved Wing Clip, Improved Hamstring, and Frostbite share one diminishing returns group.
  - Paladins retain Righteous Fury at Level 10.`,
      "url": "https://foreverchanges.pro/patch-notes"
    },
    {
      "id": "news-62",
      "title": "Blizzard Premieres 'Planet Azeroth' Nature Mockumentary Starring Bill Bailey Ahead of Worldwide Launch",
      "source": "Blizzard Official / Media Spotlight",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "October 28, 2026",
      "tag": "Media & Community",
      "summary": "Blizzard releases 'Planet Azeroth', a comedic three-part mockumentary hosted by British comedian Bill Bailey in classic wildlife documentary style, exploring original Azeroth's wildlands, murlocs, and fauna before the November 4 launch.",
      "content": `Blizzard Entertainment has unveiled *World of Warcraft: Planet Azeroth*, an official three-part comedic wildlife mockumentary created to celebrate the countdown to the November 4 global launch of *World of Warcraft: Forever*.

Narrated by celebrated British comedian and actor Bill Bailey appearing as a bearded Dwarven naturalist, the series adopts the earnest, dramatic tone of classic nature documentaries (such as *Planet Earth*) while exploring the perilous and quirky ecosystems of original 2004-era Azeroth.

**Series Highlights:**
• **Episode 1: The Grasslands of Elwynn & Durotar** — An intrepid exploration of indigenous kobold packs ("You no take candle"), territorial Defias thieves, and the solitary lifestyle of the Durotar mottled boar.
• **Episode 2: Beasts of the Barrens & Darkshore** — An observational study of migrating Kodo herds, aggressive Plainstriders, and stealthy Ghostpaw wolves stalking the foggy coasts.
• **Episode 3: The Depths of Stranglethorn & Wetlands** — Forensic analysis of Murloc tribal vocalizations (*"Aaaaaughibbrgubugbugrguburgle!"*), aggressive crocolisks, and the territorial rivalries of Stranglethorn raptors.

*World of Warcraft: Forever* launches globally on Wednesday, November 4, 2026.`,
      "url": "https://www.icy-veins.com/wow-forever/news/planet-azeroth-episode-1-wow-forever-nature-documentary-trailer/"
    },
    {
      "id": "news-60",
      "title": "Early Character Name Reservation Goes Live Across Regional Megarealms: Rulesets, Faction Locks & 3-Character Cap",
      "source": "Blizzard Official / Launch Operations",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "October 27, 2026",
      "tag": "Launch Operations & Megarealms",
      "summary": "Early name reservation is officially live for Skyborne Heroic/Epic and Collector's Edition pre-orders. Players can reserve up to 3 character names per account across Normal, PvP, RP, and RP-PvP megaservers utilizing the region-wide first-and-last name architecture.",
      "content": `Early Character Name Reservation for *World of Warcraft: Forever* is now live worldwide! Eligible players who have pre-purchased the *Skyborne Heroic Pack*, *Skyborne Epic Pack*, or the *Warcraft Forever Collection* can log into the client, choose their ruleset, and lock in their names and character appearances ahead of launch.

**Key Reservation Guidelines:**
• **Reservation Cap:** You may reserve up to **3 character names** total per Battle.net account across all available rulesets.
• **First and Last Name Architecture:** Character creation requires a First Name and Last Name combination. The full combination is unique region-wide and locks out across all rulesets (Normal, PvP, RP, RP-PvP) within your region.
• **PvP Faction Restrictions:** In keeping with authentic classic design, players who create a character on a PvP or RP-PvP ruleset are restricted to choosing a single faction (Alliance or Horde) for all characters created on that ruleset.
• **Ruleset Lock:** Characters cannot be transferred between different rulesets at launch.
• **Reservation Window:** Live now through Tuesday, November 3, 2026 at 10:00 AM PST (18:00 UTC).

Global Launch officially takes place on Wednesday, November 4, 2026 at 3:00 PM PST.`,
      "url": "https://worldofwarcraft.blizzard.com/en-us/news"
    },
    {
      "id": "news-59",
      "title": "Community Manager Kaivax Shares Additional Racial Updates: Blood Fury Reduced to 2m, Berserking Extended to 15s & Touch of the Grave 15s ICD",
      "source": "Blizzard Official / Community Manager Blue Post",
      "sourceType": "blizzard",
      "author": "Community Manager Kaivax",
      "date": "October 27, 2026",
      "tag": "Racial Abilities & Traits",
      "summary": "Kaivax details follow-up adjustments to racial abilities: Orc Blood Fury cooldown reduced to 2 minutes, Troll Berserking duration buffed to 15 seconds, Undead Touch of the Grave internal cooldown slashed to 15 seconds, and clarification on Skyborne Charged and Attuned raid behavior.",
      "content": `We’ve updated the previous post in this thread with some additions that were intended to be listed.

Additional updates to Racial Abilities and Talents include:

• Orc:
  - Blood Fury’s cooldown reduced to 2 minutes (was 3 minutes).

• Troll:
  - Berserking duration increased to 15 seconds (was 10 seconds).

• Undead:
  - Touch of the Grave internal cooldown reduced to 15 seconds (was 25 seconds).

• Skyborne Clarification:
  - Charged persists through death, and is removed upon entering a raid.
  - Attuned persists through death, and is removed upon entering a raid.`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-58",
      "title": "WoW Forever Racials Overhaul: Community Manager Tuning Pass Prioritizes Racial Identity, Re-adds Orc Command & Introduces Dwarf Artisan's Precision",
      "source": "Blizzard Official / Community Manager Blue Post",
      "sourceType": "blizzard",
      "author": "Community Management & Systems Design",
      "date": "October 26, 2026",
      "tag": "Racial Abilities & Traits",
      "summary": "As WoW Forever approaches launch, a final tuning pass refines racial identities: Human Ruthless tuned to 1% crit and Spirit to 10%, Dwarf adds Artisan's Precision (+1% Hit), Tauren Plainsrunning overhauled to 2%/stack (max 60%), Orc re-adds Command (+5% pet damage), and Skyborne racials retuned.",
      "content": `As we approach the launch of WoW Forever, we've been reflecting on feedback we've heard on racial abilities and passive traits: Some players have expressed that some of the new racial traits feel too generic, while others have raised concerns that some are objectively stronger than others.

In taking a final pass on these, we've prioritized racial identity, which means that some races will naturally be slightly more effective than others at certain combat roles. In some places where we had replaced role- or class-focused racials with generic ones, we're rolling those changes back. One exception to this is the weapon specialization racials, like humans' Sword Specialization or orcs' Axe Specialization. While those have a strong fantasy component to them, it is not healthy in the long run for future raid and dungeon loot tables to be evaluated through the lens of "required" weapon types.

At the same time, we're doing a tuning pass on some of the remaining passive bonuses to help ensure that they aren't skewing outcomes in a way that limits player preferences.

• Human:
  - Ruthless now increases critical chance by 1% (was 2%).
  - Human Spirit now increases Spirit by 10% (was 5%).
• Dwarf:
  - Earth Fury (2% increased critical strike damage and healing) removed.
  - Added: Artisan's Precision - Increases hit chance with spells and attacks by 1%.
• Tauren:
  - Plainsrunning now grants 2% movement speed per stack (was 1%), for a total max increase of 60% (was 30%).
  - Plainsrunning no longer increases mounted movement speed.
  - Endurance no longer provides any modifiers beyond 5% increased Health (no hit chance or critical damage modifiers).
• Orc:
  - Savage removed (1% increased critical strike chance).
  - Command re-added, increasing Warlock and Hunter pet damage by 5%.
• Skyborne:
  - Wind-Blessed Haste bonus reduced to 2% (was 3%).
  - Read Leyline now increases Mana and Health regeneration by 50% (was 100%), with a 15-second duration. This ability cannot be used while Innervate is active, and will be replaced by Innervate as a more powerful effect.
  - Using Read Leyline at a Ley Line now also grants "Attuned" for 1 hour. While Attuned, the benefit of Read Leyline is increased to 100% regeneration increase. Attuned persists through death.
  - Skysight is now a 15% increased movement speed (was 10%), with a 15-second duration.
  - Using Skysight at an elemental convergence now also grants "Charged" for 1 hour. While Charged, the benefit of Skysight is a 30% movement speed increase. Charged persists through death.`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-57",
      "title": "WoW: Forever Closed Beta Ends with a 24-Hour Finale Celebration; All Characters Wiped",
      "source": "Warcraft Tavern",
      "sourceType": "tavern",
      "author": "Warcraft Tavern",
      "date": "October 23, 2026",
      "tag": "Beta Concluded",
      "summary": "The closed beta shut down at 10:00 AM PDT on October 23 after a 24-hour finale that filled the starting zones with beta-only bosses, NPCs and loot.",
      "content": `The WoW: Forever closed beta closed for good on Friday, October 23, 2026 at 10:00 AM PDT.

• **Finale:** For the final 24 hours, Blizzard pushed a beta-only update to the starting zones — Zephras Isle, Dun Morogh, Elwynn Forest, Teldrassil, Durotar, Tirisfal Glades and Mulgore — with new items, NPCs and bosses that will not appear in the live game.
• **Wipe:** All beta characters and progress were deleted ahead of launch.
• **Your stats:** Blizzard published a Beta recap page where testers could view stats from their time in the beta.
• **Next up:** Early name reservation on October 27, then launch on November 4.`,
      "url": "https://www.warcrafttavern.com/forever/news/shenanigans-are-ensuing-in-the-wow-forever-beta-finale-celebration/"
    },
    {
      "id": "news-56",
      "title": "Three Launch Raids Revealed for December 9: The Barrow Deeps, Hyjal Summit & Onyxia's Lair Attunement Details",
      "source": "Warcraft Tavern & Wowhead Raid Desks",
      "sourceType": "tavern",
      "author": "Raid Theorycraft & Blizzard Encounters Desk",
      "date": "October 20, 2026 (21:19 UTC)",
      "tag": "Raids & Endgame Milestones",
      "summary": "Blizzard officially reveals the trio of launch-window endgame raids unlocking on December 9: The Barrow Deeps (10-player, 8 bosses), Hyjal Summit (20-player, 13 bosses), and Onyxia's Lair (40-player) with full Drakefire Amulet attunements.",
      "content": `Blizzard and community data desks have officially unveiled the three launch-window raid instances unlocking on Wednesday, December 9, 2026 across all World of Warcraft: Forever live realms:
• 1. The Barrow Deeps (10-Player / 8 Bosses):
  - Situated deep within the subterranean roots of Mount Hyjal, with primary instance portals accessible via Blackmaw Hold and Winterspring barrows.
  - Lore anchors around the ancient subterranean prison of Illidan Stormrage, featuring 8 encounter chambers, night elf wardens, and twisted shadowsatyr lieutenants.
• 2. Hyjal Summit (20-Player / 13 Bosses):
  - Ascends the majestic peaks of Mount Hyjal directly surrounding Nordrassil, the World Tree.
  - Features 13 expansive raid bosses including demonic commanders of the Archimonde advance guard and primal elemental guardians.
• 3. Onyxia's Lair (40-Player / Dustwallow Marsh):
  - Re-tuned with classic high-tier mechanics, strict fire resistance thresholds, and revised Deep Breath threat dynamics.
  - Requires completing the classic dual-faction Drakefire Amulet attunement questlines across Alliance and Horde.
• Winter 2026 & Hardcore Launch:
  - Following the December 9 raid unlock, the official WoW: Forever Hardcore ruleset is scheduled to deploy in late Winter 2026.`,
      "url": "https://www.warcrafttavern.com/forever/news/three-new-raids-coming-to-world-of-warcraft-forever/"
    },
    {
      "id": "news-55",
      "title": "October 20 Hotfix Telemetry: Mage Frost Tree Reshuffled (Piercing Ice Removed, Elemental Precision Buffed to 2%/Rank), Paladin Champion of the Light Reverted",
      "source": "ForeverChanges & Community Theorycraft Desks",
      "sourceType": "blizzard",
      "author": "Systems Balance & Datamining Desk",
      "date": "October 20, 2026",
      "tag": "Class Balancing & Hotfixes",
      "summary": "Undocumented hotfixes deployed on October 18-20 adjust class kits: Mage Frost tree removes Piercing Ice with 10% absorb boost on Ice Barrier, Elemental Precision compressed into 3 ranks of 2% hit, and Paladin Champion of the Light restored to 20/40/60% Intellect scaling.",
      "content": `Community telemetry and forensic client diffs have cataloged live server hotfixes deployed between October 16 and October 20:
• Mage Frost Specialization Reshuffle:
  - Piercing Ice Removed: Flat +2/4/6% Frost damage removed from Frost Tier 3.
  - Elemental Precision Buffed: Compressed from 5 ranks (1% each) to 3 ranks granting 2% spell hit each (up to 6% hit for 3 talent points).
  - Ice Barrier & Frost Ward Enhanced: Rank 1 Ice Barrier absorb increased to 493 (was 448) and grants +3% Frost damage for 1 min (+3% more while shield holds). Frost Ward absorbs 178 + 10% spell power.
  - Frost Warding Redesigned: Increases Ice Barrier & Frost Ward absorb by 10/20%, and Frost Ward negates instead of reflecting incoming frost effects.
  - Frost Channeling (col 1) and Improved Blizzard (col 2) repositioned on Tier 3.
  - Missile Barrage: Frost Blast added as a valid trigger alongside Fireball, Frostbolt, and Frostfire Bolt.
• Paladin Champion of the Light Restored:
  - Champion of the Light restored to 20/40/60% Intellect-to-spell-damage scaling (reverting the temporary 10/20/30% reduction from Build 70425).
• Priest Holy Fire Tuning:
  - Holy Fire Rank 1 base damage tuned to 53–65 (was 57–70) for smoother early-game bracket balance.`,
      "url": "https://foreverchanges.pro/buffs-and-nerfs"
    },
    {
      "id": "news-54",
      "title": "Closed Beta Extended Through Friday, October 23 at 10:00 AM PDT; Name Reservations Open October 27",
      "source": "Blizzard Official",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "October 21, 2026",
      "tag": "Beta Schedule",
      "summary": "Blizzard extended the WoW: Forever closed beta so it now closes Friday, October 23 at 10:00 AM PDT, and announced early character name reservations for October 27.",
      "content": `Blizzard announced on X that the closed beta would stay open longer than planned:

• **New end time:** Friday, October 23 at 10:00 AM PDT (1:00 PM EDT / 6:00 PM BST).
• **Name reservation:** Early character name reservation opens October 27 and runs until November 3, ahead of the November 4 launch.`,
      "url": "https://www.techradar.com/gaming/good-news-for-world-of-warcraft-forever-players-blizzard-has-extended-the-beta-and-is-opening-wow-name-reservations-ahead-of-the-games-november-launch"
    },
    {
      "id": "news-52",
      "title": "Warlockguy Wins The Forever Open 1v1 Dueling Tournament; Warlocks Take First and Second",
      "source": "Warcraft Tavern",
      "sourceType": "tavern",
      "author": "Warcraft Tavern",
      "date": "October 19, 2026",
      "tag": "Esports & PvP",
      "url": "https://www.warcrafttavern.com/forever/news/warlockguy-wins-the-wow-forever-open-1v1-dueling-tournament/",
      "summary": "Warlockguy won The Forever Open, the community 1v1 dueling tournament held on the WoW: Forever beta, taking the $50,000 grand prize after a best-of-five final against fellow Warlock Neepzen.",
      "content": `The Forever Open — a community-run 1v1 dueling tournament played on the WoW: Forever beta — wrapped up on October 19, 2026.

• **Champion:** Warlockguy (Warlock) won the $50,000 grand prize in a best-of-five final.
• **Runner-up:** Neepzen (Warlock), who also took the Warlock class prize.
• **Class prizes ($5,555 each):** Minpojke (Druid), Fvp (Hunter), Azzu (Paladin), Nieze (Priest), Justwoo (Rogue), Cdew (Shaman), Mag (Warrior). The Mage prize ended in a four-way tie between Allyana, Teleporter, Venruk and Yonezka.
• The event began with a $50,000 prize pool that later grew to roughly $100,000 in total. It drew thousands of sign-ups, and its consumable-heavy ruleset was debated by well-known PvP players during the event.
• Full results are posted on the Raider.IO tournament page.`
    },
    {
      "id": "news-50",
      "title": "Client Engine Build 1.60.1.70450 Deployed: Stability & Crash Hotfix, All Level 30 Talents & BiS Data 100% Unchanged",
      "source": "Blizzard Entertainment & Community Reverse-Engineering",
      "sourceType": "blizzard",
      "author": "Kaivax & Systems Engineering Desk",
      "date": "October 16, 2026",
      "tag": "Client Patch & Stability",
      "summary": "Blizzard deployed client hotfix build 1.60.1.70450 addressing memory leaks, ray-traced shadow crashes, and input buffering on modern GPUs. Zero game data, talent nodes, or item tables were altered.",
      "content": `Blizzard pushed client executable hotfix build 1.60.1.70450 to the Battle.net launcher on Friday evening. Community reverse-engineers and our data desk immediately performed a full DBC and memory diff:
• Client Stability & Crash Mitigations Only:
  - Fixed an unhandled exception crash when DirectX 12 ray-traced shadows interacted with dense water geometry in Wetlands and Alterac Mountains.
  - Resolved an engine memory leak affecting high-refresh-rate displays during rapid cross-zone flight master transitions.
  - Input buffering and spell queue latency smoothed on high-polling-rate gaming mice (2000Hz+).
• Zero DBC or Game Balancing Alterations:
  - Binary diff confirmed 0 changes to spells, talent nodes, base attributes, or dungeon boss encounter scripts.
  - All Phase 2 Level 30 talent trees, racial rebalances, and curated Level 30 BiS datasets compiled under Beta Build 1.60.1.70425 remain 100% accurate and authoritatively valid.`,
      "url": "https://wowforevertools.com/news/beta-build-70450-stability-hotfix/"
    },
    {
      "id": "news-46",
      "title": "In-Game Companion Addon Suite Maintenance Update: ForeverPlates v2.1.1, ForeverLiquid v1.3.1 & ForeverDungeonJournal v1.6.2 Released",
      "source": "WoW Forever Portal — Addon Suite",
      "sourceType": "custom",
      "author": "Lead UI Architect Exehn & Marcus",
      "date": "October 16, 2026",
      "tag": "Addon Development & UI Tools",
      "summary": "Maintenance update for the official companion addon suite rolling out for Camelot 12.0 engine and TOC 16001 standards, delivering combat nameplate stability, rested XP velocity calibration, and modularized dungeon journal maps.",
      "content": `A synchronized maintenance update has been packaged and published for the official WoW Forever companion addon suite:
• ForeverPlates (v2.1.1):
  - Calibrated unit nameplate anchoring to prevent micro-stutter during high-density AoE trash packs in Excavation Site: Wetlands and City of Dalaran.
  - Refined threat boundary coloring and off-screen clamping vectors.
• Foreverplatescastbars (v2.2.1):
  - Fixed sub-pixel castbar border clipping and aligned target spell icons with classic 1px borders.
• ForeverLiquid (v1.3.1):
  - Updated the Obsidian Drawer rested XP projection curve for Level 20–30 leveling velocity.
  - Mount Savings Fund countdown updated to track 100g and 1000g milestone targets simultaneously.
• ForeverDungeonJournal (v1.6.2):
  - Verified modular 64-file architecture with TOC 16001 compatibility for the Camelot 12.0 client engine.
  - Updated sub-pixel map coordinates for the Dalaran Underbelly entrance and Relic Guardian encounter in Excavation Site: Wetlands.
• Compliance & Verification:
  - 100% pass on all 120 automated TOC, Lua syntax, and FrameXML integrity audits, ensuring zero combat taint under 12.0 secret value constraints.`,
      "url": ""
    },
    {
      "id": "news-45",
      "title": "Beta Development Notes (Oct 16): Weapon-Skill Racials Replaced, Tauren & Skyborne Reworked, 0.5s Wand Windup",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Kaivax (Community Manager)",
      "date": "October 16, 2026",
      "tag": "Development Notes",
      "summary": "A sweeping racial pass: Human Sword Specialization became Ruthless, Dwarf Mace Specialization became Earth Fury, Orc Axe Specialization became Savage, and Tauren, Troll, Gnome and Skyborne racials were retuned.",
      "content": `Highlights from the October 16, 2026 development-notes update:

• **Weapon-skill racials replaced:** Human *Sword Specialization* → *Ruthless* (+2% crit). Dwarf *Mace Specialization* → *Earth Fury* (+2% crit damage and healing). Orc *Axe Specialization* → *Savage* (+1% crit).
• **Orc:** *Blood Fury* cooldown raised to 3 min (was 2). *Shatter Curse* reduces magic damage taken by 5% (was 15%).
• **Tauren:** *Endurance* now +2% crit damage/healing (was 1% hit). *Cultivation* cooldown 15 min (was 60). *War Stomp* 90 sec (was 2 min).
• **Others:** Troll *Regeneration* 20% (was 10%). Gnome *Eureka!* became an 8-second buff. Night Elf *Quickness* now stacks with other speed effects. Skyborne *Wind Blessed* haste 3% (was 1%) and *Walk on Air* 90 sec cooldown.
• **Ranged:** Wands and Auto Shot now need 0.5 sec of standing still before firing.

Several of these were walked back in the October 26 racial pass.`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-44",
      "title": "Open Stress Test Set for October 21; Closed Beta Closes October 23",
      "source": "Warcraft Tavern",
      "sourceType": "tavern",
      "author": "Warcraft Tavern",
      "date": "October 20, 2026",
      "tag": "Beta Schedule",
      "summary": "Any WoW account can join a four-hour stress test on October 21 on the launch hardware; the closed beta returns afterwards and shuts down for good on October 23 at 10:00 AM PDT.",
      "content": `Blizzard set the final pre-launch test schedule:

• **Stress test:** October 21 from 2:00 PM PDT for about four hours, running on the regional hardware planned for launch. Any player with a WoW account could join — no subscription required.
• The closed beta went offline during the stress test, and stress-test characters were deleted afterwards.
• **Beta end:** The beta came back for a few more days and closed at 10:00 AM PDT on Friday, October 23. All characters and progress were wiped before launch.`,
      "url": "https://www.warcrafttavern.com/forever/news/wow-forever-stress-test-times-beta-end-date-announced/"
    },
    {
      "id": "news-36",
      "title": "Beta Development Notes (Oct 8): Dungeon Creature XP +20%, Classic-Style Party XP & 16 Legacy Points for All Testers",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Kaivax (Community Manager)",
      "date": "October 8, 2026",
      "tag": "Development Notes",
      "summary": "Creature XP in dungeons raised about 20%, party XP reverted to the Classic Era formula, and every beta tester granted the Legacy Challenge (16 Legacy Points).",
      "content": `Highlights from the October 8, 2026 development-notes update:

• **Dungeon XP:** Creature experience inside dungeons increased by roughly 20%.
• **Party XP:** Reverted to the Classic Era calculation, where only each player's own level matters — fixing mixed-level groups earning very little per kill.
• **Legacy:** The Legacy Challenge was granted to all beta players (16 Legacy Points). Legacy respecs cost 1 silver, with the price dropping by one respec per hour.
• **Rage:** Rage gained from damage taken was rebalanced.`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-35",
      "title": "Companion Addon Suite Expansion: ForeverLiquid (Liquid XP/Rep/Ledger HUD) & ForeverDungeonJournal v1.0.7 Released for Beta",
      "source": "WoW Forever Portal — Addon Suite",
      "sourceType": "custom",
      "author": "Lead UI Architect Exehn & Marcus",
      "date": "October 5, 2026",
      "tag": "Addon Development & UI Tools",
      "summary": "Official release of ForeverLiquid v1.3.0 featuring a 20-bubble Classic liquid reservoir HUD, 6 selectable cyberpunk themes, real-time gold cashflow ledger, mount savings fund countdown, and Blizzard 5/hr lockout monitor alongside the modular ForeverDungeonJournal v1.0.7 with 5 dungeon routes & boss tactics.",
      "content": `A major companion addon expansion has arrived for WoW Forever Beta Phase 2 players with the release of ForeverLiquid v1.3.0 and the modular ForeverDungeonJournal v1.0.7:
• ForeverLiquid (v1.3.0): The ultimate cyberpunk liquid HUD engineered specifically for WoW Forever (Camelot 12.0 engine, TOC 16001). Features include:
  - Classic 20-Bubble (5%) Liquid Reservoir: Fluid status bar with animated wave shimmer, rested XP overlay, and glowing 5% divider ticks.
  - 6 Selectable Cyberpunk Themes: Matrix (Emerald), Cyber Void (Violet), Sunwell Core (Gold), Blood Knight (Crimson), Glacial Frost (Cyan), Carbon Minimal (Titanium).
  - Obsidian Drawer (4 Tabs): Live Leveling/Rep Velocity, Mount Savings Fund Tracker (100g/1000g goals with live ETA countdown), Cashflow Ledger (Gross Income vs Repairs/Flight/Vendor expenses), Recent Loot Feed, Blizzard 5-Instance/Hour Lockout Monitor, and Alt Roster 2.0 with dynamic offline rested XP prediction.
  - Camelot 12.0 Engine Guard: Completely eliminates the 12.0 FrameXML <secret number> comparison bug in TextStatusBar.lua:110 via recursive tree guarding and CharacterMicroButton delegation.
• ForeverDungeonJournal (v1.0.7 / v1.3.0 Architecture): Fully modularized into specialized runtime components, adding full boss tactics, spell IDs, role-specific guidance (Tank/Healer/DPS), announcement macros, and cross-faction travel routes for all 5 leveling dungeons (Deadmines, Wailing Caverns, Shadowfang Keep, Blackfathom Deeps, The Stockade) alongside Excavation Site: Wetlands, City of Dalaran, Hall of Thanes, and Ruins of Lordaeron.`,
      "url": ""
    },
    {
      "id": "news-32",
      "title": "Beta Phase 2 Begins October 1: Level Cap Raised to 30, Excavation Site: Wetlands, Razorfen Downs & Uldaman",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Kaivax (Community Manager)",
      "date": "October 1, 2026",
      "tag": "Beta Phase 2",
      "summary": "Following maintenance on October 1, the beta level cap rose to 30 and the new dungeon Excavation Site: Wetlands opened alongside Razorfen Downs and Uldaman.",
      "content": `Beta Phase 2 went live with the October 1, 2026 maintenance (European testers saw realms return early on October 2):

• **Level cap:** Raised to 30.
• **Dungeons:** New *Excavation Site: Wetlands* (26–31) added; Razorfen Downs (25+) and Uldaman (30+) opened for testing.
• **Experience:** Dungeon quests now grant 50% less bonus experience beyond normal quest values.
• **PvP:** Honor costs for PvP gear raised ~50%; Honor cap raised from 15,000 to 25,000.
• **Classes:** Feral Druid and Warrior talent trees reworked. *Hot Streak* renamed *Heating Up*; *Combustion* returned to 3 charges (was 4).`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-19",
      "title": "Beta Development Notes (Sept 24): Racial Fixes, Hot Streak & Wake of Fire Durations, 1-Silver Talent Respecs",
      "source": "Blizzard Official Forums",
      "sourceType": "blizzard",
      "author": "Kaivax (Community Manager)",
      "date": "September 24, 2026",
      "tag": "Development Notes",
      "summary": "Kaivax's first beta development-notes update: Gnome Eureka! reworked, Touch of the Grave no longer breaks crowd control, Hot Streak and Wake of Fire last longer, and talent respecs cost 1 silver for the beta.",
      "content": `Highlights from the September 24, 2026 update to the WoW Forever Beta Development Notes:

• **Racials:** Gnome *Eureka!* became a 10% discount on Mana, Rage or Energy abilities. Tauren *Cultivation* now has a level requirement per herb. Undead *Touch of the Grave* no longer breaks crowd control and no longer triggers from spells without a damage component.
• **Durations:** *Wake of Fire* raised to 30 sec (was 20). *Hot Streak* raised to 20 sec (was 15).
• **Cooldowns:** Paladin *Holy Strike* lowered to 10 sec (was 12). Warrior *Slam* raised to 18 sec (was 15).
• **Beta QoL:** Talent respecs temporarily cost 1 silver. Gamepad flyouts and options were added.`,
      "url": "https://us.forums.blizzard.com/en/wow/t/2360696"
    },
    {
      "id": "news-20",
      "title": "Brewfest 2026 Hits Classic+ Beta: Festival Camps, Ram Racing & Level 20 Festivities Live",
      "source": "Wowhead / Community Playtest",
      "sourceType": "wowhead",
      "author": "Wowhead News Team",
      "date": "September 22, 2026",
      "tag": "World Events",
      "summary": "Brewfest officially opens outside Ironforge and Orgrimmar, featuring keg delivery runs, Ram Racing, Wolpertinger pets, and festival grounds adapted for Level 20 beta characters.",
      "content": `Following the conclusion of Pirates' Day on September 20, the annual Brewfest celebration is now fully active across all WoW Forever beta megarealms from September 20 through October 6:
• Festival Grounds: Alliance players can visit the festival grounds outside the gates of Ironforge, while Horde players celebrate outside Orgrimmar in Durotar.
• Ram Racing & Barking: Daily quests for Barking for Brewfest and keg courier runs with rental rams are fully testable, rewarding Brewfest Prize Tokens.
• Collectibles & Toys: Beta testers are farming tokens for the Wolpertinger pet, Brewfest Steins, and seasonal holiday clothing.
• Level 20 Scaling Discussions: Blizzard is monitoring whether special holiday encounter scaling will be enabled for Coren Direbrew or if high-level boss drops will remain locked until Phase 2/3.`,
      "url": "https://www.wowhead.com/forever/news"
    },
    {
      "id": "news-16",
      "title": "Beta Weekend Surge: Aggrend Reports Record Turnout as Rolling Megarealm Restarts & EU Routing Deploy",
      "source": "Blizzard Official / GamesRadar",
      "sourceType": "blizzard",
      "author": "Lead Designer Josh \"Aggrend\" Greenfield",
      "date": "September 21, 2026",
      "tag": "Beta Operations",
      "summary": "Aggrend reports player turnout has been the \"craziest in 17 years at Blizzard\" as engineering teams deploy rolling restarts to stabilize megarealms and release EU cross-region latency routing.",
      "content": `Following the first weekend of the World of Warcraft: Forever closed beta, lead producer and designer Josh "Aggrend" Greenfield addressed the community regarding unprecedented participation numbers:
• "Craziest Turnout in 17 Years": Aggrend confirmed that player concurrency and login volume shattered all internal forecasts, creating heavy demand on the realmless megarealm infrastructure.
• Rolling Server Restarts: Blizzard operations deployed rolling server restarts on September 21 (including quick 15-minute maintenance windows) to recalibrate dynamic sharding boundaries, flush memory caches, and relieve congestion in starting hubs.
• EU Routing Optimization: A dedicated blue post confirmed European routing enhancements, optimizing network packet flow for EU players connecting to North American beta megarealms with reduced latency and packet drop.
• Test Window Progression: Phase 1 continues with the Level 20 cap until October 1, when Phase 2 raises the cap to 30.`,
      "url": "https://www.gamesradar.com/games/world-of-warcraft/the-craziest-numbers-ive-seen-in-17-years-working-at-blizzard-wow-forever-devs-seem-genuinely-shocked-the-beta-is-so-popular-as-they-explain-why-their-mmo-servers-keep-breaking/"
    },
    {
      "id": "news-12",
      "title": "Inventory Quality of Life: Reagent-Free Spells & 50% Longer Raid Buffs Confirmed",
      "source": "Blizzard Official",
      "sourceType": "blizzard",
      "author": "Lead Systems Designer",
      "date": "September 18, 2026",
      "tag": "Quality of Life",
      "summary": "Vendor-bought reagents are removed from class abilities, and long-duration stat buffs (Fortitude, Divine Spirit, Arcane Intellect, Mark of the Wild) last 1 hour instead of 30 minutes.",
      "content": `Blizzard has announced two massive quality-of-life changes arriving in WoW: Forever:
• Reagent-Free Class Abilities: Abilities that historically required vendor-bought reagents no longer require them. Shamans cast Reincarnation without Ankhs; Warlocks don't need bags clogged with 28 Soul Shards; Rogues use Blind and Vanish without buying powder; Paladins buff without Symbols of Kings; Druids rebirth without seeds; Mages and Priests cast without feathers, runes, or fish oil.
• 50% Longer Buff Durations: All long-duration group and raid buffs (Arcane Intellect, Mark of the Wild, Power Word: Fortitude, Class Blessings) now last 1 hour instead of 30 minutes, so groups refresh them far less often.`,
      "url": "https://worldofwarcraft.blizzard.com/en-us/news"
    },
    {
      "id": "news-14",
      "title": "Game Editions & Pricing: Included with a WoW Subscription; Skyborne Requires a Pack",
      "source": "Warcraft Tavern",
      "sourceType": "tavern",
      "author": "Warcraft Tavern",
      "date": "September 12, 2026",
      "tag": "Editions",
      "summary": "WoW: Forever is included with any WoW subscription or Game Time. The Skyborne race needs the Skyborne Heroic Pack ($29.99) or higher; guaranteed beta access came with the Epic Pack ($59.99) and Warcraft Forever Collection ($79.99).",
      "content": `Edition breakdown announced alongside the BlizzCon reveal:

• **Base game:** Included with an active WoW subscription or Game Time (PC and Mac).
• **Skyborne Heroic Pack ($29.99):** Unlocks the Skyborne race and the Zephras Isle starting experience. No beta access.
• **Skyborne Epic Pack ($59.99):** Everything in Heroic plus guaranteed beta access.
• **Warcraft Forever Collection ($79.99):** Top digital tier, including guaranteed beta access. Available in the Battle.net Shop until January 11, 2027.`,
      "url": "https://www.warcrafttavern.com/forever/news/world-of-warcraft-forever-editions-skyborne-race-unlock-beta-access/"
    },
    {
      "id": "news-11",
      "title": "WoW: Forever Closed Beta Opens September 17 with a Level 20 Cap",
      "source": "Blizzard Official",
      "sourceType": "blizzard",
      "author": "Blizzard Entertainment",
      "date": "September 17, 2026",
      "tag": "Beta Schedule",
      "summary": "The closed beta opened September 17 with a Level 20 cap, Hall of Thanes and Ruins of Lordaeron as the new dungeons, and the Skyborne starting zone on Zephras Isle.",
      "content": `The WoW: Forever closed beta opened on September 17, 2026, five days after the BlizzCon reveal.

• **Phase 1 (Sept 17 – Oct 1):** Level 20 cap. New dungeons Hall of Thanes (13–18) and Ruins of Lordaeron (15–20) were available to test.
• **Phase 2 (from Oct 1):** Level cap raised to 30 (see the October 1 entry).
• **Access:** Guaranteed beta access came with the Skyborne Epic Pack and Warcraft Forever Collection; additional invites went out in waves.
• The beta ultimately closed on October 23 at 10:00 AM PDT after a short extension.`,
      "url": "https://warcraft.wiki.gg/wiki/World_of_Warcraft:_Forever"
    },
    {
      "id": "news-01",
      "title": "Wowhead Compendium: Everything We Know About World of Warcraft: Forever",
      "source": "Wowhead",
      "sourceType": "wowhead",
      "author": "Wowhead Staff",
      "date": "September 16, 2026",
      "tag": "Comprehensive Guide",
      "summary": "Full compendium of all confirmed features: Nov 4 launch, Skyborne race, 9 dungeons, Dual Talents, 16 Legacy Points, anti-dungeon-spam XP curve, and world buff raid restrictions.",
      "content": `Here is the master summary of everything Blizzard has confirmed for WoW: Forever:
• Launch: November 4, 2026. Permanent level 60 cap with horizontal progression and 1,000+ new quests.
• No Server Barriers: Choose a Ruleset (PvE, PvP, Roleplay, or Hardcore in late winter). No dead servers.
• Quality of Life: Dual Talent Specialization at Level 40, Barbershop (hair, beard, skin color), In-game Damage Meter, Retail Ping System, and Native Controller Support right out of the gate.
• Economy & Integrity: NO WoW Tokens. NO character level boosts. Guild banks ready on Day 1.
• World Buff Overhaul: World buffs function out in the open world, but are disabled inside raids. No Chronoboons or 2-hour pre-buff routes required!
• Dungeon XP vs Open World: Dungeon mob XP is drastically lowered to kill dungeon spamming. First-time dungeon quests yield massive rewards, with repeatable weekly boss 'chase drops' to keep dungeons exciting.
• Raids at Launch: Molten Core is replaced by Barrow Deeps (10-man) and Hyjal Summit (20-man), alongside Onyxia's Lair.`,
      "url": "https://www.wowhead.com/forever/news/everything-we-know-about-wow-forever-382827"
    },
    {
      "id": "news-08",
      "title": "Blizzard Engine Tech Deep Dive: Custom Ray-Tracing & Visual Toggles",
      "source": "Blizzard Official",
      "sourceType": "blizzard",
      "author": "Lead Engine Programmer",
      "date": "September 15, 2026",
      "tag": "Engine & Graphics",
      "summary": "Blizzard built its own ray-traced global illumination for Forever and added an SD/HD character model choice. Ray-traced shadows were pulled during the beta to return later, and minimum GPU requirements rose.",
      "content": `World of Warcraft: Forever upgrades the classic world with a modernized graphics engine while preserving the 2004 aesthetic soul:
• Custom Ray-Traced Global Illumination: Real-time environmental lighting and shifting mountain shadows based on sun height without requiring high-end DXR cards.
• Atmospheric Enhancements: Volumetric ground fog, extended draw distance (bye-bye flat fog wall), and fluid water foam physics in Elwynn and Loch Modan.
• Visual Freedom Toggles: In System Options, players can freely toggle between 'Classic 2004 Visuals' and 'Forever Ray-Traced Modern', as well as mix-and-match SD character models with modern spell effects or HD models with classic animations!
• SSD Requirement: A Solid State Drive is mandatory for seamless asset streaming.`,
      "url": "https://worldofwarcraft.blizzard.com/en-us/news"
    },
    {
      "id": "news-09",
      "title": "Addon Policy Clarification: In-Combat Addon Disarmament Explained",
      "source": "Method.gg",
      "sourceType": "method",
      "author": "Scrype",
      "date": "September 15, 2026",
      "tag": "Addons & Combat",
      "summary": "Blizzard confirms computational combat-solver addons and automated WeakAuras scripts will be disabled during boss fights to preserve player execution.",
      "content": `Blizzard has taken a firm stance on addon bloat in WoW: Forever:
• In-Combat Disarmament: Addons that perform complex combat calculations, auto-assign raid markers, decipher encrypted boss telegraphs, or auto-cleanse debuffs will have their Lua APIs restricted during encounter combat.
• Built-In Replacements: To ensure a clean experience, Blizzard built native tools directly into the UI: an in-game Damage/Healing meter, cooldown trackers, modern raid frames, and the retail Ping wheel.
• Permitted Addons: Standard UI skinning, bag reorganizers, auction house helpers, and chat mods continue to function normally outside and inside combat.`,
      "url": "https://www.method.gg/news/addon-disarmament-wow-forever"
    },
    {
      "id": "news-02",
      "title": "Method.gg Breakdown: All-New Racial Abilities Overhaul",
      "source": "Method.gg",
      "sourceType": "method",
      "author": "Method Theorycrafting",
      "date": "September 16, 2026",
      "tag": "Racials & Balance",
      "summary": "Method evaluates the complete rework of racial abilities across all races, removing the mandatory Human sword/mace supremacy and adding unique perks.",
      "content": `Blizzard has completely redone racial abilities for World of Warcraft: Forever:
• Human: The old +5 Sword/Mace skill is gone, replaced by 'Diplomatic Resolve' (+Spirit, +Reputation, and +Expertise rating regardless of weapon type).
• Undead: Paladins unlock a unique custom spectral warhorse mount ('Forsaken Charger'), while Will of the Forsaken and Cannibalize receive updated visual animations.
• Dwarf: Wildhammer shamans gain 'Earthen Resilience', while Stoneform now scales with Stamina.
• Gnome: 'Expansive Mind' now grants +5% Intellect AND +3% Spell Critical Strike chance.
• Orc: Blood Fury no longer inflicts a healing debuff, granting +Spell Damage alongside Attack Power.
• Troll: Berserking has been normalized to a flat haste bonus that scales gracefully without requiring 1% health gaming.
• Skyborne: Features 'Gale Step' (10-yard forward dash clearing roots), 'Windborne Grace' (slow fall), and 'Zephyr Attunement' (+Nature/Arcane res).`,
      "url": "https://www.method.gg/wow-classic/all-new-racial-abilities-in-world-of-warcraft-forever"
    },
    {
      "id": "news-03",
      "title": "Method.gg Itemization Deep Dive: Expertise, Spell Damage & Unified Stats",
      "source": "Method.gg",
      "sourceType": "method",
      "author": "Kuriisu",
      "date": "September 16, 2026",
      "tag": "Itemization",
      "summary": "How Blizzard solved Classic's itemization rot: Bonus spell damage on hybrid gear, weapon skill converted to Expertise, and melee/spell hit rating streamlined.",
      "content": `In WoW Forever, gear itemization has undergone a comprehensive renaissance:
1. Expertise System: Weapon skill bonuses from gear (like Edgemaster's Handguards) now grant universal Expertise Rating, allowing any race to wield any weapon class effectively.
2. Unified Spell Power: 'Healing Spells' and 'Damage Spells' have been merged into unified Spell Power on pre-60 items, revitalizing hybrid leveling.
3. Every Boss Has Chase Drops: Every dungeon and raid boss drops rare, specialized utility items or crafting blueprints, guaranteeing long-term replay value.`,
      "url": "https://www.method.gg/wow-classic/itemization-updates-in-world-of-warcraft-forever-expertise-spell-damage-more"
    },
    {
      "id": "news-04",
      "title": "MrGM Video Reveal: In-Game Ping System & Native Controller Support",
      "source": "MrGM Coverage",
      "sourceType": "blizzard",
      "author": "MrGM (@MrGMYT)",
      "date": "September 13, 2026",
      "tag": "QoL Features",
      "summary": "Video demonstration of the retail ping system functioning inside the Classic+ client, allowing effortless non-verbal party callouts and marker pings.",
      "content": `Content creator MrGM shared exclusive footage of World of Warcraft: Forever's accessibility and UI modernizations:
• Ping System: Pressing the ping hotkey brings up the radial wheel (Attack, Assist, On My Way, Danger) that places real-time 3D markers in the game world and minimap.
• Native Controller Support: Full plug-and-play Xbox, PlayStation, and Steam Deck controller keybinding layout right from character creation.
• Built-in Damage & Healing Meter: Blizzard has integrated an official, lightweight combat log parser into the default interface.
• Discord Integration: Connects directly with Discord to display party status, rich presence, and voice channel overlays.`,
      "url": "https://x.com/MrGMYT/status/2099139797524902295/video/1"
    },
    {
      "id": "news-05",
      "title": "Icy Veins: WoW Forever Talent Calculator & Dual Spec Confirmed",
      "source": "Icy Veins",
      "sourceType": "wowhead",
      "author": "Icy Veins Team",
      "date": "September 14, 2026",
      "tag": "Talents",
      "summary": "Icy Veins launches their 60-point talent calculator for WoW: Forever. Dual Talent Specialization confirmed to be unlocked at Level 40 for a one-time gold fee.",
      "content": `Dual Talent Specialization is officially confirmed for World of Warcraft: Forever!
• Availability: Unlocks at Level 40 from your class trainer for a reasonable one-time gold fee.
• Swap Mechanics: Switch specs in any rest area or while resting at a player campfire.
• Hybrid Viability: Makes switching between Tank/DPS (Paladins, Warriors, Druids) and Healer/DPS (Priests, Shamans, Paladins) effortless without paying 50g per respec.
• Revamped Trees: Full 31-point cap trees reimagined with new defensive passives, mana sustain talents, and hybrid scaling.`,
      "url": "https://www.icy-veins.com/wow-forever/talent-calculator"
    },
    {
      "id": "news-06",
      "title": "Wowhead Legacy Calculator: 16 Points Available at Launch Across 3 Trees",
      "source": "Wowhead",
      "sourceType": "wowhead",
      "author": "Simaia",
      "date": "September 15, 2026",
      "tag": "Legacy System",
      "summary": "Wowhead unveils the 16-point Legacy Calculator. Account-wide progression points spent across Professions, Adventure, and Resourcefulness perk trees.",
      "content": `The Legacy System provides permanent horizontal account value:
• 16 Points at Launch: Earned through leveling alts, completing zone storylines, mastering professions, exploration milestones, and PvP ranks.
• Three Perk Trees:
  1. Professions: Yield bonuses, skill book discovery rates, reduced failure chances on engineering.
  2. Adventure: Rested XP accumulation speed (+25%), flight path travel speed (+15%), rare mob tracking.
  3. Resourcefulness: Vendor repair discounts, +2 bank bag slots, campfire duration extension.
• Points are shared account-wide, but each character customizes their allocation independently.`,
      "url": "https://www.wowhead.com/forever/legacy-calculator"
    },
    {
      "id": "news-07",
      "title": "Blizzard Game Rules: No World Buffs in Raids, No Boosting, Stormwind Harbor Returns",
      "source": "Blizzard Official",
      "sourceType": "blizzard",
      "author": "Community Manager Kaivax",
      "date": "September 14, 2026",
      "tag": "Game Rules",
      "summary": "Radical community-first design decisions: World buffs disabled in raids, dungeon XP nerfed to encourage questing, and Stormwind Harbor reinstated.",
      "content": `Key design pillars detailed by the game directors:
1. No World Buffs in Raids: Rallying Cry of the Dragonslayer, Fengus' Ferocity, and Songflower work exclusively OUTSIDE of raid instances. You no longer need to spend 2 hours gathering buffs or fear dying and losing damage.
2. Anti-Dungeon Boosting: Mob kill XP inside instances is significantly lower. Players are incentivized to quest through the 1,000+ new quests in revamped zones.
3. Meeting Stones as LFG Hubs: Meeting stones do not summon players (preserving travel immersion), but clicking them opens the built-in LFG tool to find or form a group.
4. Stormwind Harbor: The harbor has been backported, providing a direct ferry route to Darkshore and Auberdine, ending the painful 30-minute swim or Menethil run for low-level night elves and humans.
5. Gathering Skill Books: Discoverable skill tomes drop from world quests and rare mobs that permanently grant +5 to +15 skill in Mining, Herbalism, and Skinning.`,
      "url": "https://worldofwarcraft.blizzard.com/en-us/news"
    }
  ],
  "gameplayRulesAndQoL": [
    {
      "id": "no-worldbuff-raids",
      "title": "No World Buffs in Raids",
      "icon": "⚡",
      "badge": "Raid Integrity",
      "desc": "World buffs work out in the open world but have no effect inside raid instances, so there is no pre-raid world-buff routing."
    },
    {
      "id": "no-tokens-no-boosts",
      "title": "No WoW Tokens or Boosts",
      "icon": "🚫",
      "badge": "Economy Protection",
      "desc": "100% pure gameplay progression. Zero paid level boosts, zero gold buying via WoW Tokens. All wealth and gear is earned in-game."
    },
    {
      "id": "dual-spec",
      "title": "Dual Talent Specialization",
      "icon": "🔄",
      "badge": "Confirmed at Lvl 40",
      "desc": "Unlocked at Level 40 from your class trainer for 50 gold. Swap specs any time outside combat and battlegrounds; each spec's respec fee slowly drops toward 1 gold over time."
    },
    {
      "id": "anti-dungeon-spam",
      "title": "Anti-Dungeon Spam XP",
      "icon": "📜",
      "badge": "World Questing",
      "desc": "Forever is tuned around open-world questing. Dungeon quests grant less bonus XP than in the beta, but dungeon kill XP has been raised twice (about +20% on Oct 8, then +50% on Nov 9)."
    },
    {
      "id": "in-combat-disarmament",
      "title": "In-Combat Addon Disarmament & Native UI Suite",
      "icon": "🛡️",
      "badge": "Skill & Execution",
      "desc": "Computational WeakAuras and solver addons are disabled in combat due to 12.0 secret value restrictions. Blizzard provides native replacements directly in the UI & Edit Mode: an in-game Damage/Healing meter, modern raid frames, and the newly expanded Native Cooldown Manager for tracking rotational spells, defensives, and buff procs with zero UI taint."
    },
    {
      "id": "rank14-seasonal",
      "title": "Seasonal Rank 14 Track",
      "icon": "⚔️",
      "badge": "Healthy PvP",
      "desc": "Rank Points no longer decay: Rank 14 needs 24,750 total Rank Points, with a weekly cap that makes it reachable from week 10 of a season. Honor is a separate currency for gear (cap 25,000)."
    },
    {
      "id": "hardcore-transfer",
      "title": "Hardcore & Mortal Safety Net",
      "icon": "💀",
      "badge": "Launches Feb 4, 2027",
      "desc": "Launches globally February 4, 2027 at 3:00 PM PST (playable now on Patch 1.60.2 PTR!). Features permanent death, Free Mortal Transfers to non-Hardcore realms, optional Self-Found mode, Mak'gora, 24h sub-60 dungeon lockouts, and 12 Hardcore-only Legacy Point achievements with 'the Undying' & 'the Lone Survivor' titles."
    },
    {
      "id": "ray-tracing-graphics",
      "title": "Custom Ray-Tracing Engine",
      "icon": "✨",
      "badge": "Visual Overhaul",
      "desc": "Blizzard's own ray-traced global illumination relights Azeroth. Choose SD (Classic) or HD character models, both using Classic animations. Ray-traced shadows were pulled during the beta to return later."
    },
    {
      "id": "sw-harbor",
      "title": "Stormwind Harbor Active",
      "icon": "⛵",
      "badge": "Travel Quality of Life",
      "desc": "Connects Stormwind directly to Auberdine and Darnassus. Night elves and humans no longer need to brave the Wetlands death run."
    },
    {
      "id": "ping-system",
      "title": "Retail Ping System",
      "icon": "🎯",
      "badge": "Modern Communication",
      "desc": "Non-verbal context pinging (Attack, Assist, On My Way, Danger) directly in 3D world space and minimap."
    },
    {
      "id": "built-in-meter",
      "title": "Built-In Damage Meter",
      "icon": "📊",
      "badge": "Native UI Tool",
      "desc": "Integrated lightweight combat log parser. See whether you're pumping DPS or healing without needing third-party addons."
    },
    {
      "id": "controller-barbershop",
      "title": "Controller Support & Barbershop",
      "icon": "🎮",
      "badge": "Accessibility",
      "desc": "Native controller support for cozy handheld/couch leveling. Barbershop available in major capitals for hairstyle, beard, and skin tones."
    },
    {
      "id": "reagent-free-spells",
      "title": "Reagent Economy (Legacy Perk)",
      "icon": "🎒",
      "badge": "Bag Space Overhaul",
      "desc": "The Reagent Economy Legacy perk makes your class abilities stop requiring vendor-bought reagents (Ankhs, Flash Powder, Symbols of Kings, Teleport Runes and similar)."
    },
    {
      "id": "buff-duration-50",
      "title": "Longer Group Buffs",
      "icon": "⏳",
      "badge": "Group Quality of Life",
      "desc": "Power Word: Fortitude and Arcane Intellect now last 1 hour. The Permanence Legacy perk makes long party/raid buffs last up to 100% longer and camp resting benefits 50% longer."
    },
    {
      "id": "profession-passives",
      "title": "Profession Camp Objects",
      "icon": "⚒️",
      "badge": "Tradeskill Power",
      "desc": "At skill 20 every profession unlocks a camp object that buffs everyone sitting at your campfire: Lodestone (Attack Power), Incense Candle (Intellect), Camp Chair (+2% crit), Fish Bowl (+8% stats) and more."
    },
    {
      "id": "legacy-cosmetics-track",
      "title": "65-Point Legacy Cosmetics Track",
      "icon": "🏆",
      "badge": "Account Progression",
      "desc": "Allocate 16 points per character into talent trees, while earning up to 65 total Legacy Points on your account to unlock exclusive heritage mounts, tabards, and pets."
    }
  ],
  "gameEditions": {
    "standard": {
      "name": "Standard Edition",
      "badge": "Included with WoW Sub",
      "cost": "$0 Box Price",
      "description": "Full access to World of Warcraft: Forever on launch day (Nov 4, 2026) for anyone with an active World of Warcraft monthly subscription or game time.",
      "perks": [
        "Full access to all Level 1–60 content, dungeons, and raids",
        "Full access to all 6 new classic race/class combinations",
        "Permanent horizontal progression & realmless rulesets",
        "Zero token / zero paid boost environment"
      ]
    },
    "heroicPack": {
      "name": "Skyborne Heroic Pack",
      "badge": "Digital Expansion",
      "cost": "$29.99 USD",
      "description": "Expansion pack unlocking the playable Skyborne race, Zephras Isle starting zone, exclusive mount, and cosmetic transmog set.",
      "perks": [
        "Playable Skyborne race: Alliance-aligned High Order and Horde-aligned Windshapers (Levels 1–60)",
        "Zephras Isle starting zone access (Levels 1–12)",
        "Ground Mount: Cerulean Prideclaw (WoW: Forever & Modern WoW)",
        "Transmog: Shen'dorei Skyseer's Garb + Veteran Adventurer's Rucksack (back)",
        "Toy: Shen'dorei Windwell",
        "Skyborne Housing Decor (Modern WoW, requires Midnight)",
        "Early Name Reservation access",
        "1 Invite-A-Friend Launch Code (no beta access or game time)"
      ]
    },
    "epicPack": {
      "name": "Skyborne Epic Pack",
      "badge": "Includes Beta Access",
      "cost": "$59.99 USD",
      "description": "Everything in the Heroic Pack plus closed beta access, 30 days of game time, an extra mount, a transmog set, four pets and two tabards.",
      "perks": [
        "Includes everything in the Skyborne Heroic Pack",
        "WoW: Forever closed beta access (Sept 17 – Oct 23, 2026)",
        "30 Days of World of Warcraft Game Time",
        "Ground Mount: Veteran Adventurer's Loyal Companion",
        "Transmog: Veteran Adventurer's Outdoor Wear",
        "Pets (WoW: Forever only): Zergling, Panda, Diablo, and Pachimari",
        "Tabards (WoW: Forever only): Lordaeron and Shen'dorei",
        "3 Invite-A-Friend Launch Codes total"
      ]
    },
    "collection": {
      "name": "Warcraft Forever Collection",
      "badge": "Limited — until Jan 11, 2027",
      "cost": "$79.99 USD",
      "description": "Everything in the Epic Pack plus Warcraft III: Reforged and its Forsaken Kingdom expansion. A limited BlizzCon 2026 edition sold through January 11, 2027.",
      "perks": [
        "Includes everything in the Skyborne Epic Pack",
        "Warcraft III: Reforged + Forsaken Kingdom expansion",
        "Forsaken & Human Figurine Decor (Modern WoW housing, requires Midnight)",
        "3 Invite-A-Friend Launch Codes total"
      ]
    }
  },
  "engineSpecs": {
    "minimum": {
      "os": "Windows 10 64-bit",
      "cpu": "See Blizzard's Battle.net Shop listing for exact CPU models",
      "ram": "8 GB RAM",
      "gpu": "DirectX 12 GPU with 4 GB VRAM — NVIDIA GTX 10 series / AMD RDNA 1 or newer (older architectures are no longer supported)",
      "storage": "128 GB free space on an SSD",
      "target": "Official minimum spec"
    },
    "recommended": {
      "os": "Windows 11 64-bit",
      "cpu": "8 performance cores with 5.2 GHz boost (e.g. Intel Core Ultra Series 2 / AMD Ryzen Zen 5)",
      "ram": "16 GB RAM",
      "gpu": "DirectX 12 GPU with 8 GB VRAM",
      "storage": "128 GB free space on an SSD",
      "target": "Official recommended spec"
    }
  },
  "fullDungeonProgressionCurve": [
    {
      "id": "dungeon-01",
      "level": "13 – 18",
      "name": "Hall of Thanes",
      "zone": "Ironforge",
      "isNew": true,
      "betaActive": true
    },
    {
      "id": "c-rfc",
      "level": "13 – 18",
      "name": "Ragefire Chasm",
      "zone": "Orgrimmar",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "dungeon-02",
      "level": "15 – 20",
      "name": "Ruins of Lordaeron",
      "zone": "Tirisfal Glades",
      "isNew": true,
      "betaActive": true
    },
    {
      "id": "c-dm",
      "level": "17 – 26",
      "name": "The Deadmines",
      "zone": "Westfall",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-wc",
      "level": "17 – 24",
      "name": "Wailing Caverns",
      "zone": "The Barrens",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-sfk",
      "level": "22 – 30",
      "name": "Shadowfang Keep",
      "zone": "Silverpine Forest",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-bfd",
      "level": "24 – 32",
      "name": "Blackfathom Deeps",
      "zone": "Ashenvale",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-stocks",
      "level": "24 – 32",
      "name": "The Stockade",
      "zone": "Stormwind City",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "dungeon-03",
      "level": "26 – 31",
      "name": "Excavation Site: Wetlands",
      "zone": "Wetlands",
      "isNew": true,
      "betaActive": true
    },
    {
      "id": "dungeon-04",
      "level": "28 – 33",
      "name": "City of Dalaran (Under Siege)",
      "zone": "Alterac Mountains",
      "isNew": true,
      "betaActive": true
    },
    {
      "id": "c-gnomer",
      "level": "29 – 38",
      "name": "Gnomeregan",
      "zone": "Dun Morogh",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-rfk",
      "level": "29 – 38",
      "name": "Razorfen Kraul",
      "zone": "The Barrens",
      "isNew": false,
      "betaActive": true
    },
    {
      "id": "c-sm",
      "level": "30 – 45",
      "name": "Scarlet Monastery (All 4 Wings)",
      "zone": "Tirisfal Glades",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "dungeon-05",
      "level": "35 – 42",
      "name": "The Drowned City",
      "zone": "Stranglethorn Vale",
      "isNew": true,
      "betaActive": false
    },
    {
      "id": "c-rfd",
      "level": "37 – 46",
      "name": "Razorfen Downs",
      "zone": "The Barrens",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "dungeon-06",
      "level": "40 – 45",
      "name": "Krol'dok Stronghold",
      "zone": "Riverglades (New Zone)",
      "isNew": true,
      "betaActive": false
    },
    {
      "id": "c-ulda",
      "level": "41 – 51",
      "name": "Uldaman",
      "zone": "Badlands",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-zf",
      "level": "44 – 54",
      "name": "Zul'Farrak",
      "zone": "Tanaris",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-mara",
      "level": "46 – 55",
      "name": "Maraudon",
      "zone": "Desolace",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "dungeon-07",
      "level": "48 – 54",
      "name": "Alcaz Prison",
      "zone": "Dustwallow Marsh",
      "isNew": true,
      "betaActive": false
    },
    {
      "id": "c-st",
      "level": "50 – 60",
      "name": "Sunken Temple (Temple of Atal'Hakkar)",
      "zone": "Swamp of Sorrows",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-brd",
      "level": "52 – 60",
      "name": "Blackrock Depths",
      "zone": "Blackrock Mountain",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-dm-all",
      "level": "54 – 60",
      "name": "Dire Maul (East, West, North)",
      "zone": "Feralas",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "dungeon-08",
      "level": "55 – 60",
      "name": "Blackmaw Hold",
      "zone": "Azshara",
      "isNew": true,
      "betaActive": false
    },
    {
      "id": "c-lbrs",
      "level": "55 – 60",
      "name": "Lower Blackrock Spire (LBRS)",
      "zone": "Blackrock Mountain",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "dungeon-09",
      "level": "58 – 60",
      "name": "Shaper's Terrace",
      "zone": "Un'Goro Crater",
      "isNew": true,
      "betaActive": false
    },
    {
      "id": "c-strat",
      "level": "58 – 60",
      "name": "Stratholme (Live & Dead)",
      "zone": "Eastern Plaguelands",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-scholo",
      "level": "58 – 60",
      "name": "Scholomance",
      "zone": "Western Plaguelands",
      "isNew": false,
      "betaActive": false
    },
    {
      "id": "c-ubrs",
      "level": "58 – 60",
      "name": "Upper Blackrock Spire (UBRS 10m)",
      "zone": "Blackrock Mountain",
      "isNew": false,
      "betaActive": false
    }
  ],
  "legacyTreesData": {
    "seasonalCap": 65,
    "treeCap": 25,
    "totalPointsAtLaunch": 16,
    "trees": [
      {
        "id": "professions",
        "name": "Tradeskill Mastery",
        "icon": "⚒️",
        "color": "#f59e0b",
        "description": "Enhance your crafting and gathering with rare recipe drops, extra yields, and vendor savings.",
        "perks": [
          {
            "id": "prof-1",
            "name": "Working Overtime",
            "max": 5,
            "desc": "Increases your chance to gain a skill increase from using any primary, secondary, or class-based tradeskill by 4% per rank (up to 20% at 5/5)."
          },
          {
            "id": "prof-2",
            "name": "Bountiful Harvest",
            "max": 5,
            "desc": "You are 20% more likely per rank (up to 100% at 5/5) to discover Scarce materials from Mining, Herbalism, and Skinning."
          },
          {
            "id": "prof-3",
            "name": "Luremaster",
            "max": 2,
            "desc": "While fishing with a Lure active, you have a 25% chance per rank (up to 50% at 2/2) to catch an extra fish."
          },
          {
            "id": "prof-4",
            "name": "Performance Bonus",
            "max": 3,
            "desc": "You have a 5% chance per rank (up to 15% at 3/3) to receive 100% increased Merchant's Favor when you turn in a crate to the Azeroth Commerce Authority or Durotar Supply and Logistics."
          },
          {
            "id": "prof-5",
            "name": "Bartering",
            "max": 2,
            "desc": "Reduces the gold price of items from all vendors by 5% per rank (up to 10% at 2/2)."
          },
          {
            "id": "prof-6",
            "name": "Master Chef",
            "max": 5,
            "desc": "Your cooking recipes have a 10% chance per rank (up to 50% at 5/5) to create an extra result."
          },
          {
            "id": "prof-7",
            "name": "Dedicated Study",
            "max": 1,
            "desc": "Increases your skill by 1 in your lowest tradeskill among your Primary and Secondary tradeskills. If all 5 tradeskills are at 300, you will gain 2 to 4 of a random Elemental Essence."
          }
        ]
      },
      {
        "id": "adventure",
        "name": "World Explorer",
        "icon": "🧭",
        "color": "#38bdf8",
        "description": "Thrive in the open world with rested XP, faster travel, early talents, and survival perks.",
        "perks": [
          {
            "id": "adv-1",
            "name": "Well Rested",
            "max": 5,
            "desc": "Your rested experience accumulates 4% faster and your rested experience cap is increased by 4% per rank (up to 20% at 5/5)."
          },
          {
            "id": "adv-2",
            "name": "Thrill of Adventure",
            "max": 5,
            "desc": "You gain 1% per rank (up to 5% at 5/5) of your maximum Health and Mana over 10 sec each time you deliver the killing blow to a non-trivial enemy (open world only)."
          },
          {
            "id": "adv-3",
            "name": "Field Medicine",
            "max": 2,
            "desc": "Reduces the duration of the Recently Bandaged effect by 5 sec per rank (up to 10 sec at 2/2) when you use a bandage (open world only)."
          },
          {
            "id": "adv-4",
            "name": "Field Guide",
            "max": 3,
            "desc": "Reduces your cooldown on adding Camp features by 8% / 17% / 25% across 3 ranks."
          },
          {
            "id": "adv-5",
            "name": "Talented",
            "max": 5,
            "desc": "You gain talent points every level starting 1 level earlier per rank (down to level 5 at 5/5 instead of level 10, still capped at 51 total talent points)."
          },
          {
            "id": "adv-6",
            "name": "High Alert",
            "max": 2,
            "desc": "Increases your ability to detect nearby targets with Stealth as if your level were increased by 1 per rank (up to +2 at 2/2, open world only)."
          },
          {
            "id": "adv-7",
            "name": "Frequent Flier",
            "max": 1,
            "desc": "You receive a 50% discount on all flight paths, and your flight path mount flies 20% faster."
          }
        ]
      },
      {
        "id": "resourcefulness",
        "name": "Resourcefulness & Economy",
        "icon": "💰",
        "color": "#10b981",
        "description": "Buff endurance, reagent elimination, reduced death penalties, and bonus Honor gains.",
        "perks": [
          {
            "id": "res-1",
            "name": "Gourmand",
            "max": 3,
            "desc": "Increases the duration of beneficial effects from eating food by 33% / 67% / 100% across 3 ranks."
          },
          {
            "id": "res-2",
            "name": "The Quick and the Dead",
            "max": 2,
            "desc": "Increases movement speed while dead by 5% per rank (up to 10% at 2/2) and your helpful spells and abilities cost no resources for 1 min per rank (up to 2 min at 2/2) after being resurrected or until entering combat."
          },
          {
            "id": "res-3",
            "name": "Reinforce",
            "max": 5,
            "desc": "You take 8% less durability loss when you die per rank (up to 40% at 5/5)."
          },
          {
            "id": "res-4",
            "name": "Diplomat",
            "max": 5,
            "desc": "Increases your reputation gains by 2% per rank (up to 10% at 5/5)."
          },
          {
            "id": "res-5",
            "name": "Permanence",
            "max": 2,
            "desc": "Your class abilities granting long-duration party/raid stat buffs last 50% longer per rank (up to 100% at 2/2), and camp resting benefits last 50% longer per rank (up to 100% at 2/2)."
          },
          {
            "id": "res-6",
            "name": "For Great Honor",
            "max": 5,
            "desc": "Increases Honor Points gained by 2% per rank (up to 10% at 5/5)."
          },
          {
            "id": "res-7",
            "name": "Reagent Economy",
            "max": 1,
            "desc": "Your class abilities no longer require reagents purchaseable from vendors."
          }
        ]
      }
    ]
  },
  "legacyMilestoneRewards": [
    {
      "points": 15,
      "name": "Holstered Replica Ironforge Air Rifle",
      "type": "Toy",
      "icon": "🎯",
      "desc": "A fun toy that lets you stun other players and keeps score of your successful marksman shots.",
      "vendor": "Innkeeper Wiley (Ratchet)"
    },
    {
      "points": 25,
      "name": "Spectral Bear Cub",
      "type": "Companion Pet",
      "icon": "🐻",
      "desc": "A tiny ghostly bear cub companion that follows you on your adventures throughout Azeroth.",
      "vendor": "Innkeeper Wiley (Ratchet)"
    },
    {
      "points": 40,
      "name": "Spectral Bear Tabard",
      "type": "Cosmetic Tabard",
      "icon": "🥋",
      "desc": "An ornate tabard emblazoned with the glowing insignia of the celestial spectral bear.",
      "vendor": "Innkeeper Wiley (Ratchet)"
    },
    {
      "points": 55,
      "name": "Reins of the Spectral Bear",
      "type": "100% Speed Mount",
      "icon": "🐻‍❄️",
      "desc": "The ultimate Season 1 prestige mount: a translucent spectral bear charging at 100% ground speed.",
      "vendor": "Innkeeper Wiley (Ratchet)"
    }
  ],
  "legacyChallenges": [
    {
      "category": "Classes (27 Points)",
      "desc": "Earn 1 Legacy Point at levels 25 (Novice), 45 (Experienced), and 60 (Master) on all 9 classes (Druid, Hunter, Mage, Paladin, Priest, Rogue, Shaman, Warlock, Warrior)."
    },
    {
      "category": "Tradeskills (18 Points)",
      "desc": "Earn 1 Legacy Point at 150 (Journeyman), 225 (Expert), and 300 (Artisan) skill across 6 professions: Alchemy, Blacksmithing, Enchanting, Engineering, Leatherworking, Tailoring."
    },
    {
      "category": "Player vs. Player (12 Points)",
      "desc": "Earn 1 point at PvP Ranks 3, 7, 10, 13, and 14; 1 point for Exalted with each BG faction (AV, AB, WSG, Darkspear Islands); 1 point for weeks 4, 7, 10 of Field of Honor."
    },
    {
      "category": "Adventure (2 Points)",
      "desc": "1 point for Explorer (Explore Azeroth achievement); 1 point for Lord Valthalak Laid to Rest (Tier 0.5 questline)."
    },
    {
      "category": "Dungeons (3 Points)",
      "desc": "Novice Spelunker (Ruins of Lordaeron & Excavation: Wetlands), Experienced Spelunker (City of Dalaran, Drowned City & Krol'Dok Stronghold), Master Spelunker (Alcaz Island, Timbermaw Hold & Shaper's Terrace)."
    },
    {
      "category": "Raids (3 Points)",
      "desc": "Conqueror of the Lair (Onyxia's Lair), Conqueror of the Wilds (Hyjal Summit), Conqueror of the Deeps (Barrow Deeps)."
    }
  ],
  "squadRosterPresets": [
    {
      "id": "roster-1",
      "name": "Thadd - Chimes on disc",
      "faction": "Horde",
      "race": "Troll",
      "className": "Shaman",
      "role": "Melee DPS",
      "spec": "Enhancement",
      "prof1": "",
      "prof2": "",
      "notes": "Thadd is a rascal"
    },
    {
      "id": "roster-2",
      "name": "Kaboomson aka Marcus",
      "faction": "Horde",
      "race": "Orc",
      "className": "Mage",
      "role": "Ranged DPS",
      "spec": "Frost mage unless arcane is better",
      "prof1": "Tailoring",
      "prof2": "",
      "notes": "I'm on a lot, I will def go tailor at least."
    },
    {
      "id": "roster-3",
      "name": "BigRed",
      "faction": "Horde",
      "race": "Undead",
      "className": "Paladin",
      "role": "Tank",
      "spec": "Protection spec? lol",
      "prof1": "",
      "prof2": "",
      "notes": "A bad ass."
    },
    {
      "id": "roster-4",
      "name": "Bigred",
      "faction": "Horde",
      "race": "Tauren",
      "className": "Druid",
      "role": "Healer",
      "spec": "Restoration",
      "prof1": "",
      "prof2": "",
      "notes": "Played with us in SOD, great guy, very elite."
    },
    {
      "id": "roster-5",
      "name": "AndrewM",
      "faction": "Horde",
      "race": "Undead",
      "className": "Paladin",
      "role": "Melee DPS",
      "spec": "Retribution",
      "prof1": "",
      "prof2": "",
      "notes": "He will main two chars."
    },
    {
      "id": "roster-6",
      "name": "AndrewM",
      "faction": "Horde",
      "race": "Troll",
      "className": "Mage",
      "role": "Ranged DPS",
      "spec": "Frost",
      "prof1": "",
      "prof2": "",
      "notes": "He will main two chars."
    },
    {
      "id": "roster-7",
      "name": "Brody - Futtsnbarts on disc",
      "faction": "Horde",
      "race": "Undead",
      "className": "Paladin",
      "role": "Tank / DPS",
      "spec": "Protection / Retribution",
      "prof1": "",
      "prof2": "",
      "notes": "Brodyyyyyyyyy - Tank & DPS Paladin"
    },
    {
      "id": "roster-8",
      "name": "Con aka Congirl on disc",
      "faction": "Horde",
      "race": "Tauren",
      "className": "Shaman",
      "role": "Melee DPS",
      "spec": "enh sham towards the end, but early/mid levels gonna util. tank/heals/dps",
      "prof1": "",
      "prof2": "",
      "notes": "ITS MF CON"
    },
    {
      "id": "roster-9",
      "name": "Burk",
      "faction": "Horde",
      "race": "Undead",
      "className": "Warrior",
      "role": "Melee DPS",
      "spec": "Arms",
      "prof1": "",
      "prof2": "",
      "notes": "ITS MF BURK"
    },
    {
      "id": "roster-10",
      "name": "Sploodge",
      "faction": "Horde",
      "race": "Undead",
      "className": "Warlock",
      "role": "Ranged DPS",
      "spec": "Demonology",
      "prof1": "",
      "prof2": "",
      "notes": "Sploodge - Demonology Warlock"
    }
  ],
  "skyborneRace": {
    "name": "The Skyborne",
    "origin": "Zephras Isle (linked to both factions by the Valanaar Skydocks)",
    "factionOption": "Chosen at character creation: High Order (Alliance) or Windshaper (Horde)",
    "allianceTitle": "High Order Skyborne",
    "hordeTitle": "Windshaper Skyborne",
    "classes": [
      "Warrior (Universal)",
      "Hunter (Universal)",
      "Rogue (Universal)",
      "Druid (Universal)",
      "Mage (Alliance High Order Exclusive)",
      "Shaman (Horde Windshaper Exclusive)"
    ],
    "lore": "A brand-new playable race whose story begins on Zephras Isle. Requires the Skyborne Heroic Pack or higher.",
    "racialsAlliance": [
      {
        "name": "Walk on Air",
        "type": "Active • 10s • 90s CD",
        "effect": "Glide downward through the air for 10 sec. 90 sec cooldown."
      },
      {
        "name": "Read Leyline",
        "type": "Active • 15s • 2m CD",
        "effect": "Increases Mana and Health regeneration by 50% for 15 sec (2 min cooldown). Cannot be used alongside Innervate. Using at a Ley Line grants Attuned for 1 hour, boosting the benefit to 100% regeneration (persists through death, removed upon entering a raid)."
      },
      {
        "name": "Wind Blessed",
        "type": "Passive",
        "effect": "2% increased melee, ranged, and spellcasting Haste."
      },
      {
        "name": "Elemental Insight",
        "type": "Passive",
        "effect": "Damage to Elementals increased by 5%."
      }
    ],
    "racialsHorde": [
      {
        "name": "Walk on Air",
        "type": "Active • 10s • 90s CD",
        "effect": "Glide downward through the air for 10 sec. 90 sec cooldown."
      },
      {
        "name": "Skysight",
        "type": "Active • 15s",
        "effect": "Increases movement speed by 15% for 15 sec. Using at an elemental convergence grants Charged for 1 hour, increasing speed bonus to 30% (persists through death, removed upon entering a raid)."
      },
      {
        "name": "Wind Blessed",
        "type": "Passive",
        "effect": "2% increased melee, ranged, and spellcasting Haste."
      },
      {
        "name": "Elemental Insight",
        "type": "Passive",
        "effect": "Damage to Elementals increased by 5%."
      }
    ],
    "racials": [
      {
        "name": "Walk on Air",
        "type": "Active • 10s • 90s CD",
        "effect": "Glide downward through the air for 10 sec. 90 sec cooldown."
      },
      {
        "name": "Read Leyline / Skysight",
        "type": "Active (Faction Dependent)",
        "effect": "Alliance: Read Leyline (50% mana/health regen for 15s; 100% when Attuned) • Horde: Skysight (15% run speed for 15s; 30% when Charged). Both persist through death and are removed upon entering a raid."
      },
      {
        "name": "Wind Blessed",
        "type": "Passive",
        "effect": "2% increased melee, ranged, and spellcasting Haste."
      },
      {
        "name": "Elemental Insight",
        "type": "Passive",
        "effect": "Damage to Elementals increased by 5%."
      }
    ]
  },
  "priestRacials": {
    "baseline": {
      "name": "Fear Ward",
      "desc": "Wards the friendly target against Fear. The next Fear effect used against the target will fail, using up the ward. Lasts 3 min, 3 min cooldown. (✦ Baseline for ALL Priests in WoW: Forever!)"
    },
    "races": [
      {
        "race": "Dwarf",
        "faction": "Alliance",
        "icon": "⛏️",
        "spells": [
          {
            "name": "Chastise",
            "type": "Active (Instant)",
            "desc": "Deals Holy damage and immobilizes the target for up to 2 sec. Only works against Humanoids. Very low threat. 2 min cooldown."
          },
          {
            "name": "Desperate Prayer",
            "type": "Active (Instant)",
            "desc": "Instantly heals the caster. 10 min cooldown."
          }
        ]
      },
      {
        "race": "Gnome",
        "faction": "Alliance",
        "icon": "⚙️",
        "spells": [
          {
            "name": "Confounding Flash",
            "type": "Active (Instant)",
            "desc": "Confuses nearby enemies for 3 sec. Any damage breaks the effect. 2 min cooldown. Works in Shadowform (Nov 11 hotfix)."
          },
          {
            "name": "Contingency Plan",
            "type": "Active (Ally Ward)",
            "desc": "Places a Holy ward on an ally for 30 sec. The next time they drop below 35% Health they gain an absorb shield and a heal over 15 sec. 10 min cooldown."
          }
        ]
      },
      {
        "race": "Human",
        "faction": "Alliance",
        "icon": "👤",
        "spells": [
          {
            "name": "Divine Grace",
            "type": "Active (Instant Heal)",
            "desc": "Instantly heals a friendly target below 50% Health and removes Weakened Soul. Cannot be cast on yourself. 10 min cooldown."
          },
          {
            "name": "Feedback",
            "type": "Active (15s)",
            "desc": "For 15 sec, any spell cast successfully against you burns the attacker's Mana and deals Shadow damage equal to the Mana burned. 3 min cooldown."
          }
        ]
      },
      {
        "race": "Night Elf",
        "faction": "Alliance",
        "icon": "🌙",
        "spells": [
          {
            "name": "Elune's Grace",
            "type": "Active (5 min CD)",
            "desc": "Reduces the chance you are hit by melee and ranged attacks by 50% for 15 sec or until you are missed 3 times. 5 min cooldown."
          },
          {
            "name": "Starshards",
            "type": "Channeled (6s)",
            "desc": "Rains starshards on the target, dealing Arcane damage over 6 sec. 30 sec cooldown."
          }
        ]
      },
      {
        "race": "Troll",
        "faction": "Horde",
        "icon": "🏹",
        "spells": [
          {
            "name": "Hex of Weakness",
            "type": "Active Curse",
            "desc": "Reduces the target's melee attack power and the effectiveness of healing on it by 20% for 2 min."
          },
          {
            "name": "Shadowguard",
            "type": "Active (Instant)",
            "desc": "Surrounds the caster with shadows (3 charges, 10 min). Spell, melee, or ranged attacks that hit you strike the attacker for Shadow damage."
          }
        ]
      },
      {
        "race": "Undead",
        "faction": "Horde",
        "icon": "💀",
        "spells": [
          {
            "name": "Dark Sacrifice",
            "type": "Active",
            "desc": "Drains your own Health over 15 sec to restore Mana. 10 min cooldown."
          },
          {
            "name": "Touch of Weakness",
            "type": "Active Buff",
            "desc": "The next melee attack against you deals Shadow damage to the attacker and reduces their melee attack power for 2 min."
          }
        ]
      }
    ]
  },
  "campingKits": [
    {
      "name": "Basic Campfire",
      "desc": "Builds a basic campfire that allows cooking and the placement of up to 3 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features.",
      "levelReq": 1,
      "maxStations": 3
    },
    {
      "name": "Journeyman Campfire",
      "desc": "Builds a journeyman campfire that allows cooking and the placement of up to 5 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features. Requires Cooking 90 (lowered from 140 on Nov 10).",
      "levelReq": 20,
      "maxStations": 5
    },
    {
      "name": "Expert Campfire",
      "desc": "Builds an expert campfire that allows cooking and the placement of up to 10 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features.",
      "levelReq": 25,
      "maxStations": 10
    }
  ],
  "campingObjects": [
    {
      "profession": "Alchemy",
      "type": "Primary",
      "icon": "🧪",
      "mirroredBuff": "Mana Well: up to 29 Mana every 5 sec",
      "mirroredClass": "Does not stack with Blessing of Wisdom",
      "objects": [
        {
          "name": "Mana Well",
          "tier": 1,
          "desc": "Constructs a mana well that allows you and others sitting nearby to regenerate 29 Mana every 5 sec, mutually exclusive with Blessing of Wisdom."
        },
        {
          "name": "Fermenter",
          "tier": 2,
          "desc": "Places a fermenter that allows the creation of certain reagents, and provides all of the benefits of a Mana Well."
        },
        {
          "name": "Alchemy Laboratory",
          "tier": 3,
          "desc": "Places an Alchemy Laboratory usable for recipes that require it, and provides all of the benefits of a Mana Well."
        }
      ]
    },
    {
      "profession": "Blacksmithing",
      "type": "Primary",
      "icon": "🔨",
      "mirroredBuff": "Sharpening Wheel: up to +34 Strength",
      "mirroredClass": "Does not stack with Strength of Earth Totem",
      "objects": [
        {
          "name": "Sharpening Wheel",
          "tier": 1,
          "desc": "Constructs a sharpening wheel that grants you and others sitting nearby 34 increased Strength, mutually exclusive with Strength of Earth Totem."
        },
        {
          "name": "Anvil",
          "tier": 2,
          "desc": "Places an anvil, and provides all of the benefits of a Sharpening Wheel."
        },
        {
          "name": "Master Forge",
          "tier": 3,
          "desc": "Places a Master Forge usable for recipes that require it, and provides all of the benefits of a Sharpening Wheel."
        }
      ]
    },
    {
      "profession": "Enchanting",
      "type": "Primary",
      "icon": "✨",
      "mirroredBuff": "Enchanted Lute: up to +308 Armor, +13 all stats, +22 all resistances",
      "mirroredClass": "Does not stack with Mark of the Wild",
      "objects": [
        {
          "name": "Enchanted Lute",
          "tier": 1,
          "desc": "Summons an enchanted lute that allows you and others sitting nearby to gain 308 Armor, 13 to all stats, and 22 to all resistances (level 60 values), mutually exclusive with Mark of the Wild."
        },
        {
          "name": "Arcane Salvager",
          "tier": 2,
          "desc": "Places an Arcane Salvager that enables more efficient disenchanting, and provides all the benefits of an Enchanted Lute."
        },
        {
          "name": "Arcane Forge",
          "tier": 3,
          "desc": "Places an Arcane Forge usable for recipes that require it, and provides all the benefits of an Enchanted Lute."
        }
      ]
    },
    {
      "profession": "Engineering",
      "type": "Primary",
      "icon": "⚙️",
      "mirroredBuff": "Reagent Bot: buy reagents (Repair Bot also repairs gear)",
      "mirroredClass": "Unique",
      "objects": [
        {
          "name": "Reagent Bot",
          "tier": 1,
          "desc": "Summons a Reagent Bot that allows you and others nearby to purchase reagents."
        },
        {
          "name": "Repair Bot",
          "tier": 2,
          "desc": "Summons a Repair Bot that allows you and others nearby to buy reagents and repair gear."
        },
        {
          "name": "Anarchist's Workbench",
          "tier": 3,
          "desc": "Places an Anarchist's Workbench usable for recipes that require it."
        }
      ]
    },
    {
      "profession": "First Aid",
      "type": "Secondary",
      "icon": "🩹",
      "mirroredBuff": "First Aid Kit: up to +56 Stamina",
      "mirroredClass": "Does not stack with Power Word: Fortitude",
      "objects": [
        {
          "name": "First Aid Kit",
          "tier": 1,
          "desc": "Unpacks a first aid kit that allows you and others sitting nearby to gain 56 increased Stamina, mutually exclusive with Power Word: Fortitude."
        },
        {
          "name": "Toxin Study",
          "tier": 2,
          "desc": "Places a Toxin Study that contains healing potions and anti-venom, and provides all of the benefits of a First Aid Kit."
        },
        {
          "name": "Plague Doctor's Laboratory",
          "tier": 3,
          "desc": "Places a Plague Doctor's Laboratory that contains healing potions and poultices, and provides all of the benefits of a First Aid Kit."
        }
      ]
    },
    {
      "profession": "Fishing",
      "type": "Secondary",
      "icon": "🎣",
      "mirroredBuff": "Fish Bowl: +8% all stats",
      "mirroredClass": "Does not stack with Blessing of Kings",
      "objects": [
        {
          "name": "Fish Bowl",
          "tier": 1,
          "desc": "Places a small fish bowl that allows you and others sitting nearby to gain 8% increased stats, mutually exclusive with Blessing of Kings."
        },
        {
          "name": "Fishing Rack",
          "tier": 2,
          "desc": "Places a Fishing Rack that grants the ability to catch uncommon fish for 1 hour, provides Fishing Skill lures, and provides all of the benefits of a Fish Bowl."
        },
        {
          "name": "Fishing Hut",
          "tier": 3,
          "desc": "Places a Fishing Hut that grants the ability to catch rare fish for 1 hour, provides Fishing Skill lures, and provides all of the benefits of a Fish Bowl."
        }
      ]
    },
    {
      "profession": "Herbalism",
      "type": "Primary",
      "icon": "🌿",
      "mirroredBuff": "Incense Candle: up to +25 Intellect",
      "mirroredClass": "Does not stack with Arcane Intellect",
      "objects": [
        {
          "name": "Incense Candle",
          "tier": 1,
          "desc": "Ignites an incense candle that allows you and others sitting nearby to gain 25 increased Intellect, mutually exclusive with Arcane Intellect."
        },
        {
          "name": "Greenhouse",
          "tier": 2,
          "desc": "Places a Greenhouse that will grow herbs over time from seeds planted, and provides all of the benefits of an Incense Candle."
        },
        {
          "name": "Seed Hybridizer",
          "tier": 3,
          "desc": "Places a Seed Hybridizer that allows seeds to be multiplied or combined into rarer tiers, and provides all of the benefits of an Incense Candle."
        }
      ]
    },
    {
      "profession": "Leatherworking",
      "type": "Primary",
      "icon": "🛡️",
      "mirroredBuff": "Camp Tent: Rested XP raised to 5% of a level",
      "mirroredClass": "Unique",
      "objects": [
        {
          "name": "Camp Tent",
          "tier": 1,
          "desc": "Builds a tent that allows you and others sitting nearby to increase Rested experience to 5% of a level. No effect if Rested experience already exceeds that value."
        },
        {
          "name": "Tanning Rack",
          "tier": 2,
          "desc": "Places a Tanning Rack that allows the creation of certain reagents, and provides all of the benefits of a Camp Tent."
        },
        {
          "name": "Sewing Machine",
          "tier": 3,
          "desc": "Places a Sewing Machine usable for recipes that require it, and provides all of the benefits of a Camp Tent."
        }
      ]
    },
    {
      "profession": "Mining",
      "type": "Primary",
      "icon": "⛏️",
      "mirroredBuff": "Lodestone: up to +90 melee Attack Power",
      "mirroredClass": "Does not stack with Blessing of Might",
      "objects": [
        {
          "name": "Lodestone",
          "tier": 1,
          "desc": "Erects a lodestone that allows you and others sitting nearby to gain 90 increased melee Attack Power, mutually exclusive with Blessing of Might."
        },
        {
          "name": "Rock Garden",
          "tier": 2,
          "desc": "Places a Rock Garden that spawns a common mining node over time, and provides all the benefits of a Lodestone."
        },
        {
          "name": "Molten Foundry",
          "tier": 3,
          "desc": "Places a Molten Foundry usable for recipes that require it, and provides all the benefits of a Lodestone."
        }
      ]
    },
    {
      "profession": "Skinning",
      "type": "Primary",
      "icon": "🔪",
      "mirroredBuff": "Camp Chair: +2% crit with spells and attacks",
      "mirroredClass": "Does not stack with Moonkin Aura",
      "objects": [
        {
          "name": "Camp Chair",
          "tier": 1,
          "desc": "Assembles a camp chair that allows you and others sitting nearby to gain 2% increased critical strike chance with all spells and attacks, mutually exclusive with Moonkin Aura."
        },
        {
          "name": "Field Guide",
          "tier": 2,
          "desc": "Places a Field Guide that allows players to read it and gain Track Beasts, and provides all the benefits of a Camp Chair."
        },
        {
          "name": "Trapper's Workbench",
          "tier": 3,
          "desc": "Places a Trapper's Workbench containing 1 trap, and provides all the benefits of a Camp Chair."
        }
      ]
    },
    {
      "profession": "Tailoring",
      "type": "Primary",
      "icon": "🧵",
      "mirroredBuff": "Faction Banner: up to +32 Spirit (your faction only)",
      "mirroredClass": "Does not stack with Divine Spirit",
      "objects": [
        {
          "name": "Faction Banner",
          "tier": 1,
          "desc": "Unrolls a banner that allows you and other members of your faction sitting nearby to gain 32 increased Spirit, mutually exclusive with Divine Spirit."
        },
        {
          "name": "Spinning Wheel",
          "tier": 2,
          "desc": "Places a Spinning Wheel that allows the creation of certain reagents, and provides all the benefits of a Faction Banner."
        },
        {
          "name": "Loom",
          "tier": 3,
          "desc": "Places a Loom usable for recipes that require it, and provides all the benefits of a Faction Banner."
        }
      ]
    },
    {
      "profession": "Cooking",
      "type": "Secondary",
      "icon": "🍳",
      "mirroredBuff": "Campfire + Cookie's Feast (Stamina food)",
      "mirroredClass": "Unique",
      "objects": [
        {
          "name": "Basic Campfire",
          "tier": "Basic",
          "desc": "Builds a basic campfire that allows cooking and the placement of up to 3 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features."
        },
        {
          "name": "Journeyman Campfire",
          "tier": "Journeyman (Cooking 90)",
          "desc": "Builds a journeyman campfire that allows cooking and the placement of up to 5 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features."
        },
        {
          "name": "Expert Campfire",
          "tier": "Expert",
          "desc": "Builds an expert campfire that allows cooking and the placement of up to 10 additional camp features. Players sitting or crafting nearby for 1 min will gain benefits from other camp features."
        },
        {
          "name": "Cookie's Feast",
          "tier": "Feast",
          "desc": "Lay out Cookie's Feast that contains Stamina-boosting food."
        }
      ]
    }
  ],
  "professionPassives": [
    {
      "name": "Mining",
      "type": "Gathering",
      "icon": "⛏️",
      "passiveName": "Lodestone — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains up to +90 melee Attack Power (scales with level; does not stack with Blessing of Might).",
      "campBonus": "Upgrade: Rock Garden — keeps the Lodestone bonus and spawns a common mining node over time."
    },
    {
      "name": "Herbalism",
      "type": "Gathering",
      "icon": "🌿",
      "passiveName": "Incense Candle — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains up to +25 Intellect (scales with level; does not stack with Arcane Intellect).",
      "campBonus": "Tauren can also use Cultivation to duplicate herb nodes without Herbalism."
    },
    {
      "name": "Skinning",
      "type": "Gathering",
      "icon": "🔪",
      "passiveName": "Camp Chair — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains +2% critical strike chance with spells and attacks (does not stack with Moonkin Aura).",
      "campBonus": "Skinning also feeds Leatherworking camp upgrades such as the Tanning Rack."
    },
    {
      "name": "Blacksmithing",
      "type": "Production",
      "icon": "🔨",
      "passiveName": "Sharpening Wheel — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains up to +34 Strength (scales with level; does not stack with Strength of Earth Totem).",
      "campBonus": "All camp features share a 1-hour cooldown and need a Campfire nearby."
    },
    {
      "name": "Alchemy",
      "type": "Production",
      "icon": "🧪",
      "passiveName": "Mana Well — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp regenerates up to 29 Mana every 5 sec (scales with level).",
      "campBonus": "All camp features share a 1-hour cooldown and need a Campfire nearby."
    },
    {
      "name": "Tailoring",
      "type": "Production",
      "icon": "🧵",
      "passiveName": "Faction Banner — camp object at skill 20",
      "passiveEffect": "Everyone of your faction sitting at your camp gains up to +32 Spirit (scales with level).",
      "campBonus": "Upgrade: Spinning Wheel — keeps the Faction Banner bonus and lets you create certain reagents."
    },
    {
      "name": "Leatherworking",
      "type": "Production",
      "icon": "🛡️",
      "passiveName": "Camp Tent — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp has Rested experience raised to 5% of a level (no effect if already higher).",
      "campBonus": "Upgrade: Tanning Rack (Leatherworking 125) — keeps the Camp Tent bonus and lets you create certain reagents."
    },
    {
      "name": "Enchanting",
      "type": "Production",
      "icon": "✨",
      "passiveName": "Enchanted Lute — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains up to +308 Armor plus bonus stats and resistances (scales with level; does not stack with Mark of the Wild).",
      "campBonus": "All camp features share a 1-hour cooldown and need a Campfire nearby."
    },
    {
      "name": "Engineering",
      "type": "Production",
      "icon": "⚙️",
      "passiveName": "Reagent Bot — camp object at skill 20",
      "passiveEffect": "Summons a Reagent Bot at camp so you and others nearby can buy reagents.",
      "campBonus": "All camp features share a 1-hour cooldown and need a Campfire nearby."
    },
    {
      "name": "Cooking",
      "type": "Secondary",
      "icon": "🍖",
      "passiveName": "Cookie's Feast — camp object at skill 20",
      "passiveEffect": "Lays out Stamina-boosting food for everyone at camp. Cooking also provides the campfire itself.",
      "campBonus": "Journeyman Campfire Kit needs Cooking 90 (lowered from 140 on Nov 10)."
    },
    {
      "name": "First Aid",
      "type": "Secondary",
      "icon": "🩹",
      "passiveName": "First Aid Kit — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains up to +56 Stamina (scales with level; does not stack with Power Word: Fortitude).",
      "campBonus": "Upgrade: Toxin Study — keeps the First Aid Kit bonus and holds healing potions and anti-venom."
    },
    {
      "name": "Fishing",
      "type": "Secondary",
      "icon": "🎣",
      "passiveName": "Fish Bowl — camp object at skill 20",
      "passiveEffect": "Everyone sitting at your camp gains +8% to all stats (does not stack with Blessing of Kings).",
      "campBonus": "All camp features share a 1-hour cooldown and need a Campfire nearby."
    }
  ],
  "statCapsAndMechanics": {
    "title": "Endgame Stat Caps & Combat Formulas",
    "subtitle": "Verified raid boss caps and formula coefficients for Level 60 content",
    "caps": [
      {
        "name": "Defense Cap",
        "value": "440 Defense",
        "target": "Bosses (L63)",
        "desc": "Renders tanks completely uncrittable by Level 63 raid bosses (eliminates deadly 200% damage spikes).",
        "icon": "🛡️"
      },
      {
        "name": "Magic Resistance Cap",
        "value": "315 Resistance",
        "target": "75% Reduction",
        "desc": "Achieves maximum 75% magic damage reduction against Level 63 raid bosses across Fire, Frost, Nature, Shadow, Arcane.",
        "icon": "✨"
      },
      {
        "name": "Armor Cap",
        "value": "17,265 Armor",
        "target": "75% Mitigation",
        "desc": "Achieves maximum 75% physical damage reduction against Level 63 raid bosses.",
        "icon": "🦺"
      },
      {
        "name": "Melee Hit Cap",
        "value": "9% Hit (Bosses)",
        "target": "Zero Miss",
        "desc": "5% required vs equal-level targets; 9% required to eliminate all misses on special yellow attacks against Level 63 raid bosses.",
        "icon": "🎯"
      },
      {
        "name": "Spell Hit Cap",
        "value": "16% Spell Hit",
        "target": "Zero Miss",
        "desc": "3% required vs equal-level targets; 16% required against Level 63 raid bosses (note: 1% innate miss chance may remain).",
        "icon": "🔮"
      },
      {
        "name": "Attack Power Ratio",
        "value": "14 AP = 1 DPS",
        "target": "Melee & Ranged",
        "desc": "Unified across melee and ranged weapons. Derived from Strength and Agility depending on class proficiencies.",
        "icon": "⚔️"
      }
    ],
    "rules": [
      {
        "title": "Healing Gear Also Has Spell Power",
        "desc": "In Forever, Bonus Healing gear also carries Spell Power, so healers can deal reasonable damage while leveling and farming without a second gear set. Blizzard has not published an exact ratio."
      },
      {
        "title": "Unified Critical Strike",
        "desc": "Critical strike on gear is no longer split between melee and spell crit. Items grant unified 'Critical Strike Chance' that enhances both physical hits (100% bonus damage) and spell hits (50% bonus damage)."
      },
      {
        "title": "Unified Hit & Spell Hit Scaling",
        "desc": "Hit chance (melee, ranged, and spell) is consolidated on itemization. Gear granting +Hit applies uniformly across physical attacks (9% cap vs L63 raid bosses) and spell attacks (16% cap vs L63 raid bosses)."
      },
      {
        "title": "Spell Downranking Threshold",
        "desc": "Spell coefficients plateau after the spell rank learned at Level 20. Downranking spells learned at or after Level 20 retains high spell power scaling, but ranks learned prior to Level 20 suffer heavy coefficient penalties."
      },
      {
        "title": "Transmog Included",
      "desc": "Forever includes the modern transmog system: appearances you collect are saved to your account collection."
      }
    ]
  },
  "classStatConversions": {
    "warrior": {
      "name": "Warrior",
      "icon": "⚔️",
      "color": "#c79c6e",
      "role": "Tank / Melee DPS",
      "strength": "1 Str = 2 Melee AP • 20 Str = 1 Block Value",
      "agility": "20 Agi = 1% Crit • 20 Agi = 1% Dodge • 1 Agi = 1 Ranged AP • 1 Agi = 2 Armor",
      "intellect": "No direct benefit (weapon skill was replaced by Expertise in Forever)",
      "stamina": "1 Sta = 10 Health",
      "spirit": "Out-of-combat Health regen",
      "highlights": [
        "2 Melee Attack Power per 1 Strength",
        "20 Strength = 1 Shield Block Value",
        "20 Agility = 1% Critical Strike chance",
        "20 Agility = 1% Dodge chance"
      ],
      "summary": "Strength is the primary DPS and Threat engine (2 AP per point). Agility provides efficient 20:1 Crit and Dodge scaling, while 20 Strength adds 1 Block Value to shields."
    },
    "paladin": {
      "name": "Paladin",
      "icon": "🛡️",
      "color": "#f58cba",
      "role": "Tank / Healer / Melee DPS",
      "strength": "1 Str = 2 Melee AP • 20 Str = 1 Block Value",
      "agility": "20 Agi = 1% Melee Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana • ~54 Int = 1% Spell Crit (Lowest threshold of all casters!)",
      "stamina": "1 Sta = 10 Health",
      "spirit": "In-combat Mana regen enabled via Holy talent tree; out-of-combat HP/Mana recovery",
      "highlights": [
        "2 Melee Attack Power per 1 Strength",
        "~54 Intellect = 1% Spell Critical Strike (Easiest Spell Crit in game!)",
        "20 Strength = 1 Shield Block Value",
        "20 Agility = 1% Critical Strike & Dodge"
      ],
      "summary": "Gets maximum Melee AP from Strength (2:1) and the most efficient Spell Crit from Intellect (~54:1). Shield blocks scale with Strength (20:1)."
    },
    "hunter": {
      "name": "Hunter",
      "icon": "🏹",
      "color": "#abd473",
      "role": "Ranged Physical DPS",
      "strength": "1 Str = 1 Melee AP",
      "agility": "1 Agi = 2 Ranged AP • 1 Agi = 1 Melee AP • 53 Agi = 1% Crit • 26 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana",
      "stamina": "1 Sta = 10 Health (and scales pet Health pool)",
      "spirit": "Out-of-combat Health & Mana regen",
      "highlights": [
        "2 Ranged Attack Power + 1 Melee AP per 1 Agility",
        "53 Agility = 1% Critical Strike chance",
        "26 Agility = 1% Dodge chance",
        "Stamina scales both Hunter and Pet max health"
      ],
      "summary": "Agility is king: grants 2 Ranged AP + 1 Melee AP + 2 Armor per point! Requires 53 Agility per 1% Crit and 26 Agility per 1% Dodge."
    },
    "rogue": {
      "name": "Rogue",
      "icon": "🗡️",
      "color": "#fff569",
      "role": "Melee Physical DPS",
      "strength": "1 Str = 1 Melee AP",
      "agility": "1 Agi = 1 Melee AP • 1 Agi = 1 Ranged AP • 29 Agi = 1% Crit • 14.5 Agi = 1% Dodge (Best Dodge in game!) • 1 Agi = 2 Armor",
      "intellect": "No direct benefit (weapon skill was replaced by Expertise in Forever)",
      "stamina": "1 Sta = 10 Health",
      "spirit": "Out-of-combat Health regen",
      "highlights": [
        "14.5 Agility = 1% Dodge (Highest Dodge yield of any class)",
        "29 Agility = 1% Critical Strike chance",
        "1 Melee Attack Power & 1 Ranged AP per 1 Agility",
        "1 Agility = 2 Armor"
      ],
      "summary": "Best Dodge return in the entire game (14.5 Agi = 1% Dodge!) and rapid Critical Strike conversion (29 Agi = 1% Crit). 1 Agility provides 1 Melee AP and 2 Armor."
    },
    "priest": {
      "name": "Priest",
      "icon": "✨",
      "color": "#ffffff",
      "role": "Healer / Ranged Magic DPS",
      "strength": "1 Str = 1 Melee AP",
      "agility": "20 Agi = 1% Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana • ~59.5 Int = 1% Spell Crit",
      "stamina": "1 Sta = 10 Health",
      "spirit": "Meditation lets 50% of Mana regen continue while casting; Spiritual Guidance adds spell healing (up to 25% of Spirit) and spell damage from Spirit.",
      "highlights": [
        "Spirit fuels in-combat Mana regeneration & bonus Spell Power",
        "15 Mana per 1 Intellect",
        "~59.5 Intellect = 1% Spell Critical Strike",
        "Healing gear in Forever also carries Spell Power"
      ],
      "summary": "Spirit is premier: fuels in-combat mana regeneration and spell power conversion. Intellect provides base mana pool and spell crit (~59.5 Int per 1% Spell Crit)."
    },
    "shaman": {
      "name": "Shaman",
      "icon": "⚡",
      "color": "#0070de",
      "role": "Healer / Ranged & Melee DPS / Off-Tank",
      "strength": "1 Str = 2 Melee AP • 20 Str = 1 Block Value",
      "agility": "20 Agi = 1% Melee Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana • ~59.5 Int = 1% Spell Crit",
      "stamina": "1 Sta = 10 Health",
      "spirit": "In-combat Mana regen enabled via Restoration talents; rapid out-of-combat recovery",
      "highlights": [
        "2 Melee Attack Power per 1 Strength (Enhancement)",
        "20 Strength = 1 Shield Block Value (Shield tanking/off-hand)",
        "15 Mana per 1 Intellect & ~59.5 Int = 1% Spell Crit",
        "Spirit scales in-combat Mana regeneration"
      ],
      "summary": "Dual hybrid scaling: Strength yields 2 Melee AP and shield Block Value (Enhancement/Tanking), while Intellect yields 15 Mana and Spell Crit (Elemental/Restoration)."
    },
    "mage": {
      "name": "Mage",
      "icon": "🔥",
      "color": "#69ccf0",
      "role": "Ranged Magic DPS",
      "strength": "1 Str = 1 Melee AP",
      "agility": "20 Agi = 1% Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana • ~59.5 Int = 1% Spell Crit",
      "stamina": "1 Sta = 10 Health",
      "spirit": "In-combat Mana regen boosted by Mage Armor and Arcane Meditation",
      "highlights": [
        "15 Mana per 1 Intellect",
        "~59.5 Intellect = 1% Spell Critical Strike",
        "Spirit synergizes with Mage Armor & Arcane Meditation",
        "Unified Critical Strike applies to all spell schools"
      ],
      "summary": "Intellect expands mana pool and spell critical chance. Spirit is enhanced by Mage Armor and Arcane Meditation to maintain casting endurance in long raid encounters."
    },
    "warlock": {
      "name": "Warlock",
      "icon": "🔮",
      "color": "#9482c9",
      "role": "Ranged Magic DPS",
      "strength": "1 Str = 1 Melee AP",
      "agility": "20 Agi = 1% Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana (and scales pet Mana) • ~60.6 Int = 1% Spell Crit",
      "stamina": "1 Sta = 10 Health (and scales pet Health; fuels Life Tap)",
      "spirit": "Out-of-combat Health/Mana regen; Fel Armor synergy",
      "highlights": [
        "Stamina fuels unlimited Mana via Life Tap conversion",
        "Intellect grants 15 Mana to both Warlock & summoned demon",
        "~60.6 Intellect = 1% Spell Critical Strike",
        "DoTs gain full Spell Damage scaling over their duration"
      ],
      "summary": "Stamina is directly convertible into Mana via Life Tap! Intellect grants 15 Mana to both the Warlock and summoned demons, requiring ~60.6 Int per 1% Spell Crit."
    },
    "druid": {
      "name": "Druid",
      "icon": "🌿",
      "color": "#ff7d0a",
      "role": "Tank / Healer / Melee & Ranged DPS",
      "strength": "1 Str = 2 Melee AP (All Forms)",
      "agility": "1 Agi = 1 Melee AP (Cat Form) • 20 Agi = 1% Crit • 20 Agi = 1% Dodge • 1 Agi = 2 Armor",
      "intellect": "1 Int = 15 Mana • ~60 Int = 1% Spell Crit",
      "stamina": "1 Sta = 10 Health (drastically multiplied by Bear Form modifiers)",
      "spirit": "In-combat Mana regen via Reflection/Restoration; Innervate pooling",
      "highlights": [
        "2 Melee Attack Power per 1 Strength across ALL forms",
        "+1 Melee Attack Power per 1 Agility in Cat Form",
        "20 Agility = 1% Critical Strike & Dodge",
        "Bear Form multiplies flat Armor & Stamina bonuses"
      ],
      "summary": "Unmatched shapeshifting flexibility: Strength gives 2 Melee AP across all forms, Cat Form gains +1 Melee AP per Agility, and Bear Form drastically multiplies Armor and Stamina."
    }
  },
  "statsOverviewGuide": {
    "primaryStats": [
      {
        "name": "Strength",
        "icon": "💪",
        "role": "Primary Stat",
        "bullets": [
          "<strong>Melee Attack Power:</strong> Melee DPS classes (Warriors, Paladins, Shamans, and Druids) gain <strong>2 Attack Power</strong> per point of Strength. All other classes gain 1 Attack Power per point.",
          "<strong>Shield Block Value:</strong> Warriors, Paladins, and Shamans gain <strong>1 Block Value per 20 points</strong> of Strength, directly increasing the physical damage absorbed by equipped shields.",
          "Found heavily on Mail and Plate armor, two-handed weapons, and melee accessories."
        ]
      },
      {
        "name": "Agility",
        "icon": "🏃",
        "role": "Primary Stat",
        "bullets": [
          "<strong>Attack Power:</strong> Hunters gain <strong>2 Ranged AP</strong> per point. Rogues and Warriors gain 1 Ranged AP per point. Hunters, Rogues, and Cat Form Druids gain <strong>1 Melee AP</strong> per point.",
          "<strong>Armor:</strong> All classes gain a flat <strong>2 Armor per point</strong> of Agility.",
          "<strong>Critical Strike:</strong> Rogues gain 1% Crit per <strong>29 Agility</strong>; Hunters gain 1% Crit per <strong>53 Agility</strong>; Warriors, Paladins, Shamans, and Druids gain 1% Crit per <strong>20 Agility</strong>.",
          "<strong>Dodge Chance:</strong> Rogues gain 1% Dodge per <strong>14.5 Agility</strong> (highest in game!); Hunters gain 1% Dodge per <strong>26 Agility</strong>; all other classes gain 1% Dodge per <strong>20 Agility</strong>."
        ]
      },
      {
        "name": "Intellect",
        "icon": "🧠",
        "role": "Primary Stat",
        "bullets": [
          "<strong>Maximum Mana:</strong> Each point of Intellect grants <strong>15 additional Mana</strong>. Summoned Warlock pets also receive this bonus.",
          "<strong>Spell Critical Strike:</strong> Caster classes gain 1% Spell Crit per <strong>54–60 Intellect</strong>. Paladins require the least (~54), while Warlocks require the most (~60.6).",
          "<strong>Weapon Skill → Expertise:</strong> In Forever, Weapon Skill items were heavily reduced and racial weapon-skill bonuses removed; Expertise works much like it did in The Burning Crusade."
        ]
      },
      {
        "name": "Stamina",
        "icon": "❤️",
        "role": "Primary Stat",
        "bullets": [
          "<strong>Maximum Health:</strong> All classes gain a flat <strong>10 Health per point</strong> of Stamina.",
          "<strong>Pet Scaling:</strong> Hunter beasts and Warlock demons receive scaled health bonuses based on their master's Stamina.",
          "Vital for all classes, especially tanks pushing raid survival and PvP resilience."
        ]
      },
      {
        "name": "Spirit",
        "icon": "✨",
        "role": "Primary Stat",
        "bullets": [
          "<strong>Health & Mana Regeneration:</strong> Governs out-of-combat regeneration and regeneration outside the 5-second casting rule.",
          "<strong>In-Combat Regen:</strong> Talents such as Priest <em>Meditation</em>, Mage <em>Arcane Meditation</em> and Druid <em>Reflection</em> let 50% of Spirit-based Mana regeneration continue while casting.",
          "Priests gain direct Bonus Spell Damage & Healing from Spirit via Spiritual Guidance."
        ]
      }
    ],
    "secondaryStats": [
      {
        "name": "Critical Strike Chance",
        "icon": "🎯",
        "bullets": [
          "<strong>Unified on Gear:</strong> In Forever, Hit and Critical Strike chance on items apply to melee, ranged, and spells alike.",
          "<strong>Bonus Damage Multipliers:</strong> By default, melee Critical Strikes deal <strong>100% bonus damage</strong> (2x), and spell Critical Strikes deal <strong>50% bonus damage</strong> (1.5x).",
          "<strong>Talent Overrides:</strong> Talents such as Druid <em>Vengeance</em>, Priest <em>Shadowform</em>, and Paladin <em>Conviction / Holy Power</em> modify and amplify critical strike damage."
        ]
      },
      {
        "name": "Hit Chance",
        "icon": "🏹",
        "bullets": [
          "<strong>Melee Hit Caps:</strong> Base miss rate is <strong>5%</strong> against equal-level targets and <strong>9%</strong> against Level 63 raid bosses (special yellow attacks). Dual-wielding white auto-attacks suffer a higher 27% miss penalty.",
          "<strong>Spell Hit Caps:</strong> Base spell miss is <strong>3%</strong> against equal-level targets and <strong>16%</strong> against Level 63 raid bosses.",
          "Consolidated Hit on gear applies uniformly to eliminate misses and resists."
        ]
      },
      {
        "name": "Haste",
        "icon": "⚡",
        "bullets": [
          "<strong>Effect:</strong> Reduces melee and ranged swing timers and spell cast times.",
          "<strong>Racial & Passive Sources:</strong> Skyborne passive <em>Wind Blessed</em> (+2% Haste), Troll racial <em>Berserking</em>, and select enchants and trinkets.",
          "<strong>Talent Synergies:</strong> Stacks with attack-speed talents such as Warrior/Shaman <em>Flurry</em> and Rogue <em>Blade Flurry</em>."
        ]
      }
    ],
    "defensiveStats": [
      {
        "name": "Armor & Mitigation",
        "icon": "🦺",
        "bullets": [
          "<strong>Physical Damage Reduction:</strong> Reduces physical damage taken based on attacker level and armor value. Increased by Agility (2 Armor per point).",
          "<strong>75% Hard Mitigation Cap:</strong> Physical damage reduction caps at <strong>75%</strong>, requiring approximately <strong>17,265 Armor</strong> against Level 63 raid bosses."
        ]
      },
      {
        "name": "Defense (The 440 Cap)",
        "icon": "🛡️",
        "bullets": [
          "<strong>Smoothed Damage Profile:</strong> Defense increases Dodge, Block, and Parry while decreasing the enemy's chance to hit or critically strike you.",
          "<strong>Uncrittable at 440:</strong> Reaching <strong>440 Defense</strong> eliminates critical strikes from Level 63 raid bosses, preventing fatal 200% spike damage on tanks."
        ]
      },
      {
        "name": "Shield Block & Block Value",
        "icon": "🧱",
        "bullets": [
          "<strong>Shield Requirement:</strong> Exclusive to Warriors, Paladins, and Shamans with a shield equipped.",
          "<strong>Flat Mitigation:</strong> Blocks mitigate damage equal to your <strong>Block Value</strong> (increased by Strength at 20:1 and gear). Can block both melee and ranged physical hits."
        ]
      },
      {
        "name": "Dodge, Parry & Parry Haste",
        "icon": "⚔️",
        "bullets": [
          "<strong>Frontal Nullification:</strong> Dodge and Parry grant a chance to completely negate incoming frontal attacks (cannot dodge or parry from behind!).",
          "<strong>⚠️ Parry Haste Warning:</strong> When a combatant parries an attack, their next swing occurs <strong>40% faster</strong>! If a raid boss parries, it can trigger sudden, lethal double-hit bursts on the tank."
        ]
      },
      {
        "name": "Magic Resistances",
        "icon": "🔮",
        "bullets": [
          "<strong>Five Magic Schools:</strong> Arcane, Fire, Frost, Nature, and Shadow (Holy damage cannot be resisted).",
          "<strong>75% Damage Cap:</strong> Mitigates up to <strong>75% magic damage</strong>, reached at <strong>315 Resistance</strong> against Level 63 raid bosses."
        ]
      }
    ],
    "modifiersAndRules": [
      {
        "name": "Spell Damage & Spell Healing Coefficients",
        "icon": "✨",
        "bullets": [
          "Each spell has an internal coefficient deciding what percentage of your bonus Spell Power it receives.",
          "<strong>Long Cast Spells:</strong> Direct spells like <em>Frostbolt</em> and <em>Fireball</em> have high coefficients (~80%–100%).",
          "<strong>Instant & AoE Spells:</strong> Spells like <em>Arcane Explosion</em> receive ~15% per hit, while DoTs (like <em>Shadow Word: Pain</em>) spread high coefficients across their full duration."
        ]
      },
      {
        "name": "Level 20 Downranking Threshold",
        "icon": "📉",
        "bullets": [
          "Spell coefficients plateau for ranks learned at or after <strong>Level 20</strong>.",
          "<strong>Downranking Warning:</strong> Avoid downranking to spell ranks learned prior to Level 20, as they suffer severe sub-20 coefficient penalties that gut bonus spell power scaling."
        ]
      },
      {
        "name": "Attack Power Ratio (14 AP = 1 DPS)",
        "icon": "🗡️",
        "bullets": [
          "Every <strong>14 points of Attack Power</strong> grants exactly <strong>1 weapon Damage Per Second (DPS)</strong>.",
          "Unified Attack Power on gear increases both melee and ranged weapon damage equally."
        ]
      },
      {
        "name": "Healing-to-Spell Damage (+33.3%)",
        "icon": "☀️",
        "bullets": [
          "In WoW Forever, all gear granting Bonus Healing automatically converts <strong>+33.3% (+1/3)</strong> of its value into Bonus Spell Damage.",
          "Enables healers to farm and level outdoors effectively without carrying a dedicated DPS gear set."
        ]
      }
    ]
  },
  "dataminedMounts": [
    {
      "category": "Skyborne Racial Mounts (Galestriders)",
      "icon": "🦅",
      "badge": "Skyborne Race",
      "mounts": [
        "Empyrean Galestrider (Level 40)",
        "Regal Galestrider (Level 40)",
        "Stormy Galestrider (Level 40)",
        "Umber Galestrider (Level 40)",
        "Swift Empyrean Galestrider (Level 60)",
        "Swift Regal Galestrider (Level 60)",
        "Swift Stormy Galestrider (Level 60)",
        "Swift Umber Galestrider (Level 60)"
      ]
    },
    {
      "category": "Paladin Class Mount",
      "icon": "🛡️",
      "badge": "Class Identity",
      "mounts": [
        "Summon Forsaken Charger (Undead Paladin unique skeletal warhorse)"
      ]
    },
    {
      "category": "Legacy & Seasonal Rewards",
      "icon": "🏆",
      "badge": "Account Progression",
      "mounts": [
        "Reins of the Spectral Bear (55 Legacy Points)",
        "Swift Hyjal Stag (Mount Hyjal open world explorer)",
        "Veteran Adventurer's Loyal Companion (Skyborne Epic Pack hound)"
      ]
    },
    {
      "category": "Warden Sabers & Prideclaws",
      "icon": "🐆",
      "badge": "Reputation & Drops",
      "mounts": [
        "Cerulean Prideclaw",
        "Black Warden Saber",
        "Brown Warden Saber",
        "Gray Warden Saber",
        "White Warden Saber"
      ]
    },
    {
      "category": "Devilsaurs & Druid Moose Mounts",
      "icon": "🦖",
      "badge": "Endgame Beasts",
      "mounts": [
        "Devilsaur Mounts (Black, Blue, Green, Purple, White)",
        "Druid Moose Mounts (Black, White, Green, Gray)"
      ]
    },
    {
      "category": "Classic Faction Recolors",
      "icon": "🐎",
      "badge": "Faction Mounts",
      "mounts": [
        "Ochre Skeletal Warhorse",
        "Black Skeletal Horse",
        "Caravan Kodo",
        "Lavender Kodo",
        "Pack Kodo",
        "White Kodo"
      ]
    }
  ],
  "dungeonsAndRaids": [
    {
      "id": "dungeon-01",
      "name": "Hall of Thanes",
      "type": "5-Man Dungeon",
      "levelRange": "13 – 18",
      "zone": "Ironforge Depths (Khaz Modan)",
      "status": "Available at Launch (Level 13–18)",
      "playableNow": true,
      "description": "Subterranean crypts beneath the High Seat of Ironforge, breached by troggs, fire elementals, and a disgraced thane.",
      "bosses": [
        "Faldrim Anvilmar",
        "Magmatus",
        "Plunder",
        "Durgen Dirgehammer"
      ],
      "lootHighlights": [
        "Durgen's Crescent Axe",
        "Fang of Magmatus",
        "Kindlegem Girdle",
        "Ephemeral Choker"
      ]
    },
    {
      "id": "dungeon-02",
      "name": "Ruins of Lordaeron",
      "type": "5-Man Dungeon",
      "levelRange": "15 – 20",
      "zone": "Tirisfal Glades (Eastern Kingdoms)",
      "status": "Available at Launch (Level 15–20)",
      "playableNow": true,
      "description": "The haunted ruins of Lordaeron's capital city above the Undercity, occupied by Scourge abominations, spiders, and the necromancer Rath'mael.",
      "bosses": [
        "The Baron",
        "Witherfang",
        "The Abandoned",
        "Bjork",
        "Rath'mael",
        "Viktor the Vile",
        "Lordaeron Captain"
      ],
      "lootHighlights": [
        "Mirror of Rath'mael",
        "Corpse Chopper",
        "Coldspire Staff",
        "Meathook Slicer"
      ]
    },
    {
      "id": "dungeon-03",
      "name": "Excavation Site: Wetlands",
      "type": "5-Man Dungeon",
      "levelRange": "26 – 31",
      "zone": "Wetlands (Eastern Kingdoms)",
      "status": "Available at Launch (Level 26–31)",
      "playableNow": true,
      "description": "An ancient Titan archaeological dig site above Whelgar's Excavation in the Wetlands marshes, overrun by prehistoric beasts, Dragonmaw vanguards, and awakened Titan sentinels.",
      "bosses": [
        "Saltspine",
        "Shadetooth",
        "Relic Guardian",
        "Highland Horror"
      ],
      "lootHighlights": [
        "Reliquary Mantle",
        "Ring of Power Regulation",
        "Blueprint: Greenhouse",
        "Glinteye Slippers"
      ]
    },
    {
      "id": "dungeon-04",
      "name": "City of Dalaran (Under Siege)",
      "type": "5-Man Dungeon",
      "levelRange": "28 – 33",
      "zone": "Alterac Mountains",
      "status": "Available at Launch (Level 28–33)",
      "playableNow": true,
      "entrance": "Enter via sewers into the Underbelly, fight through Kirin Tor necromancers, then break out into the open streets of Dalaran.",
      "description": "Before the violet dome was erected, Dalaran is plagued by Arcane Anomalies, unstable constructs, and rogue Kirin Tor Necromancers ravaging the streets with undead minions.",
      "bosses": [
        "Atrexis the Grave Knight",
        "Arcane Anomaly",
        "Fel Ancient",
        "Unstable Sentinel",
        "Mana Devourer",
        "Arcanic Enigma",
        "Lyn the Ignored",
        "Shade of the Archmage"
      ],
      "mobPacks": [
        "Skeleton Variants",
        "Kirin Tor Necromancers",
        "Fragmented Sentries",
        "Mana Fiends",
        "Arcane Elementals"
      ],
      "lootHighlights": [
        "Archmagister's Faceted Pendant",
        "Violet Sorcerer's Mantle",
        "Guardian's Dualblade",
        "Ponderous Orb"
      ]
    },
    {
      "id": "dungeon-05",
      "name": "The Drowned City",
      "type": "5-Man Dungeon",
      "levelRange": "35 – 42",
      "zone": "Stranglethorn Vale (west coast)",
      "status": "Available at Launch (Level 35–42)",
      "playableNow": true,
      "description": "The lost Gurubashi city of I'lalai has surfaced off the Stranglethorn coast, held by trolls, Brinescale naga and the undead Saltseer pirates. Part of the route is underwater.",
      "bosses": [
        "Zul'Alai",
        "Var'Taka",
        "Primeval Elemental (optional)",
        "Captain Dreadrise",
        "Deathless Marrow",
        "Min'loth the Serpent"
      ],
      "lootHighlights": [
        "Berserker Shackles",
        "Brinebelly Leggings",
        "Waterlogged Burial Shroud",
        "Briny Sash"
      ]
    },
    {
      "id": "dungeon-06",
      "name": "Krol'dok Stronghold",
      "type": "5-Man Dungeon",
      "levelRange": "40 – 45",
      "zone": "The Riverglades (north)",
      "status": "Available at Launch (Level 40–45)",
      "playableNow": true,
      "description": "The Krol'dok ogres have joined the Twilight's Hammer and the Shadowhide gnolls. Their fortress is one of the biggest of the new dungeons; enter by the small cave beside the main gates.",
      "bosses": [
        "Slavecrusher Grox",
        "Twilight Commander Zarmok",
        "War Handler Ashka",
        "Nar'gurk",
        "Bossman Toof",
        "Overlord Mugg"
      ],
      "lootHighlights": [
        "Resistance Breaker Spaulder",
        "Shadecaster's Leggings",
        "War Handler's Gaze",
        "Krol'dok Warplate Helmet"
      ]
    },
    {
      "id": "dungeon-07",
      "name": "Alcaz Prison",
      "type": "5-Man Dungeon",
      "levelRange": "48 – 54",
      "zone": "Dustwallow Marsh (Alcaz Island)",
      "status": "Available at Launch (Level 48–54)",
      "playableNow": true,
      "description": "A short, Stockade-style prison where the Defias and the Strashaz naga fight each other while both factions look for the missing King Varian Wrynn.",
      "bosses": [
        "Tidemistress Ca'zass",
        "Overseer Wrex",
        "Katerina the Cleaner",
        "Zarla Ober / Blazeroar",
        "The Questioner"
      ],
      "lootHighlights": [
        "Cloak of the Tidemistress",
        "Grips of Control",
        "Cutthroat Chestguard",
        "Beastbond Robe"
      ]
    },
    {
      "id": "dungeon-08",
      "name": "Blackmaw Hold",
      "type": "5-Man Dungeon",
      "levelRange": "55 – 60",
      "zone": "Azshara (north)",
      "status": "Available at Launch (Level 55–60)",
      "playableNow": true,
      "description": "The city of the Blackmaw furbolgs, corrupted by the Legashi satyrs. It has outdoor groves, several branches and four rare spawns, plus an entrance to the Barrow Deeps raid.",
      "bosses": [
        "Withermaw",
        "Bonesnout the Unbroken",
        "Impaan the Imprisoner",
        "Unbound Spirit",
        "Elder Shaman Bloodmane",
        "Clawbert & the Blackmaw Behemoth",
        "Varrox Bleakhoof"
      ],
      "lootHighlights": [
        "Withering Grips",
        "Spike Crested Bracers",
        "Impish Chain Hood",
        "Cowl of Dark Ambition"
      ]
    },
    {
      "id": "dungeon-09",
      "name": "Shaper's Terrace",
      "type": "5-Man Dungeon",
      "levelRange": "58 – 60",
      "zone": "Un'Goro Crater (northern rim)",
      "status": "Available at Launch (Level 58–60)",
      "playableNow": true,
      "description": "A titan facility overrun by Un'Goro's wildlife, and the hardest of the new five-player dungeons. Four of its ten bosses are summoned from crystal consoles.",
      "bosses": [
        "Titanosaur",
        "Snowtalon (blue console)",
        "Cinder (red console)",
        "Venomridge",
        "Bolt (yellow console)",
        "Thunderhoof",
        "Vitrix (green console)",
        "Izha'Rel & Tor'Rel",
        "Direhorn Matriarch",
        "Nanaya"
      ],
      "lootHighlights": [
        "Gargantuan Wristguards",
        "Albinofur Grips",
        "Heartflame Gauntlets",
        "Spiderchitin Wrap"
      ]
    },
    {
      "id": "raid-01",
      "name": "Barrow Deeps (Tier 1 Raid)",
      "type": "10-Player Raid",
      "levelRange": "Level 60 (Tier 1)",
      "zone": "Mount Hyjal (also entered from Winterspring & Blackmaw Hold)",
      "status": "LIVE NOW (Opened Dec 9, 2026)",
      "playableNow": true,
      "description": "The former prison of Illidan Stormrage with 8 standard bosses plus Secret 9th Boss Umbrinoth (resurrect Sonya Darkhallow's corpse). Opened Dec 9 with entrances in Mount Hyjal, Winterspring (Fallen Warden spirit teleport added Dec 17), and Blackmaw Hold. Dec 16 nerfs cut trash -15% HP / -10% melee and heavily tuned Bosses 1–5 (Amethrax -20% HP/melee, Jagged Wounds 15s) while leaving Umbrinoth unnerfed.",
      "bosses": [
        "Chillhowl",
        "Khalith the Dreadspinner",
        "Amethrax",
        "Elder Tangleclaw",
        "Well of Sorrow",
        "Ravus and Darlissa",
        "Del'lynar Songwood",
        "Sonya Darkhallow",
        "Umbrinoth (Secret 9th Boss)"
      ],
      "lootHighlights": [
        "Armplates of Dominion (iLvl 75)",
        "Umbrinoth's Heart (iLvl 75)",
        "Quel'Shalla Questline",
        "Eskhandar's Pelt",
        "Crystalstring Hornbow",
        "Locket of Forbidden Love"
      ]
    },
    {
      "id": "raid-02",
      "name": "Hyjal Summit (Tier 1 Raid)",
      "type": "20-Player Raid",
      "levelRange": "Level 60 (Tier 1)",
      "zone": "Mount Hyjal",
      "status": "LIVE NOW (Opened Dec 9, 2026)",
      "playableNow": true,
      "description": "The summit of Mount Hyjal beside Nordrassil with 13 bosses across upper and underground paths after Bandalar. Dec 14 Loot Overhaul upgraded 159 drops & all 18 Tier 1 sets to iLvl 68–72; Dec 15 added the 22-slot Big Bauble Bag to 'The Wild King Must Die'; Dec 16–18 nerfs cut trash -15% HP, Wild King -40% HP / -60% Dreamfall, Vaelorian -40% HP, and Nythus -20% HP.",
      "bosses": [
        "Bandalar",
        "Ancient of Decay",
        "Time-Lost Battalion",
        "Sylvestris Dusksong",
        "Old Gloomlurker",
        "Gharalis the Abyssal",
        "Kathris the Haunted",
        "Anara Chillwind",
        "Elder Minderel",
        "Tracker Stillwind",
        "Council of Thorns",
        "Nythus the Dreambound",
        "The Wild King"
      ],
      "lootHighlights": [
        "Tier 1 Shoulders, Boots & Chest Tokens",
        "Taldramir (Legendary Staff Chain)",
        "Big Bauble Bag (22-Slot Quest Reward)",
        "Thaloruun, Crown of the Wild King",
        "Mortal King Legguards"
      ]
    },
    {
      "id": "raid-03",
      "name": "Onyxia's Lair (Forever Edition)",
      "type": "40-Player Raid",
      "levelRange": "Level 60 (Tier 1)",
      "zone": "Dustwallow Marsh",
      "status": "LIVE NOW (Opened Dec 9, 2026)",
      "playableNow": true,
      "description": "Onyxia's 40-player three-phase fire encounter (12-min Enrage as of Dec 10; Dec 16 nerfs cut Onyxia HP -33% and Onyxian Lair Guards & Whelps HP -30%; Dec 14 buffed 19 drops to iLvl 68–72 + 6 new Forever epics). Every raider must carry the Drakefire Amulet.",
      "bosses": [
        "Onyxia"
      ],
      "lootHighlights": [
        "Tier 1 Helm Tokens (All Classes)",
        "Head of Onyxia (Onyxia Tooth Pendant)",
        "Matron's Call & Regent's Veil",
        "Black Court Bindings",
        "Sash of the Broodmother"
      ]
    }
  ],
  "newZones": [
    {
      "name": "Zephras Isle",
      "level": "1 – 12",
      "continent": "Zephras Isle (its own landmass)",
      "description": "The Skyborne starting zone. The Valanaar Skydocks link it to Alliance and Horde lands.",
      "features": "Valanaar and the Valanaar Skydocks, Shen'dar Village, Thendal Village, Falaath Village, Windsong Lake, Shadowgale Forest, the Skywall and the Sanctum of Storms."
    },
    {
      "name": "Riverglades",
      "level": "36 – 45",
      "continent": "Eastern Kingdoms",
      "description": "A new Eastern Kingdoms zone on the east coast, bordering the Burning Steppes, Redridge Mountains, Swamp of Sorrows and Badlands. Reached by the Steamwheedle sea route from Tanaris to Powderfuse Port; home to the Krol'dok Stronghold dungeon.",
      "features": "Farholde Keep, Powderfuse Port, Terral's Watch, Windstead, Turner's Logging Camp, Twilight's Shroud and Krol'dok Stronghold."
    },
    {
      "name": "Shen'dralas",
      "level": "38 – 49",
      "continent": "Kalimdor",
      "description": "A long-hidden region south of Desolace through the Valley of Bones, tied to the Shen'dralar, Eldre'Thalas (Dire Maul) and the centaur tribes of Desolace.",
      "features": "30 new quests; the Valley of Bones approach; Shen'dralar and centaur storylines that lead toward Dire Maul."
    },
    {
      "name": "Mount Hyjal",
      "level": "55 – 60",
      "continent": "Kalimdor",
      "description": "The night elves' sacred mountain, opened as a level 55–60 zone and home to the Barrow Deeps and Hyjal Summit raids.",
      "features": "Summit of Eternity, Shrine of Aviana, Cradle of Tranquility, Malorne's Retreat, Elderwild and Felblood Scar."
    }
  ],
  "gameSystems": [
    {
      "id": "camping",
      "name": "The Camping & Campfire System",
      "icon": "🔥",
      "summary": "Rest, repair, gain 1-hour buffs, and foster social cooperation in the open world.",
      "details": [
        "Evolves the basic Cooking Fire into a cooperative hub in any outdoor zone.",
        "A Basic Campfire Kit has room for 3 camp objects. All camp features share a 1-hour cooldown.",
        "Buff examples: Lodestone (Mining, up to +90 Attack Power), Sharpening Wheel (Blacksmithing, up to +34 Strength), First Aid Kit (up to +56 Stamina).",
        "Camp objects do not stack with the matching class buff (e.g. Fish Bowl vs Blessing of Kings)."
      ]
    },
    {
      "id": "legacy",
      "name": "Account-Wide Legacy Progression",
      "icon": "🏆",
      "summary": "A non-power progression system rewarding alt-leveling and completionist achievements.",
      "details": [
        "Earn up to 65 Legacy Points from account challenges: leveling each class, profession milestones, PvP, dungeons, raids and exploration.",
        "Legacy Points are account-wide, but each character customizes their own perk allocation.",
        "Three trees: Tradeskill Mastery (skill-ups, yields, vendor discounts), World Explorer (rested XP, cheaper and faster flights, earlier talents) and Resourcefulness (longer food and group buffs, Reagent Economy, reputation and Honor gains)."
      ]
    },
    {
      "id": "realmless",
      "name": "Realmless Ruleset Engine",
      "icon": "🌐",
      "summary": "No locked server dead-ends: Pick your gameplay ruleset and play with the entire region.",
      "details": [
        "Instead of locking into servers like 'Faerlina' or 'Whitemane', players select a Ruleset: Normal (PvE), PvP, Roleplay (RP), or Roleplay-PvP (RP-PvP), with Hardcore arriving in the winter update.",
        "Dynamic seamless layering preserves local world density while preventing dead servers or 5-hour queues.",
        "Guilds and world economy operate across unified ruleset regional fabrics."
      ]
    },
    {
      "id": "presets",
      "name": "Experience Presets & Native Controller 1.0",
      "icon": "🎮",
      "summary": "Toggle modern conveniences or authentic 2004 vanilla purism at character creation.",
      "details": [
        "Enhanced Preset: Built-in quest guidance and marked objective POIs, consolidated One-Bag view, Transmog wardrobe, modern strafe keybinds, and modern HD character models.",
        "Classic Preset: Authentic 2004 UI, original standard-definition models, traditional keyboard turning, with quest markers and transmog disabled by default.",
        "Full Flexibility: All individual features can be toggled on or off at any time in the Interface options.",
        "Native Gamepad 1.0: Full controller support with radial action wheels, contextual looting, and smooth target acquisition."
      ]
    },
    {
      "id": "addon-policy",
      "name": "In-Combat Addon Disarmament",
      "icon": "🛡️",
      "summary": "Combat calculations and automated solver macros disabled during boss fights.",
      "details": [
        "Heavy computational WeakAuras and auto-assignment scripts are blocked in combat to preserve genuine execution skill.",
        "Blizzard provides native UI tools: Built-in Damage/Healing Meter, Ping System, and Cooldown Trackers.",
        "Cosmetic and inventory addons outside combat remain fully functional."
      ]
    },
    {
      "id": "pvp-season",
      "name": "Seasonal Rank 14 Progression",
      "icon": "⚔️",
      "badge": "PvP Overhaul",
      "summary": "Rank Points no longer decay; Rank 14 needs 24,750 Rank Points with a weekly cap.",
      "details": [
        "Honor and Rank are separate: Honor buys gear (cap 25,000) and spending it never lowers your rank.",
                "New Darkspear Islands battleground (levels 30–60) off the coast of Dustwallow Marsh."
      ]
    },
    {
      "id": "hardcore-ruleset",
      "name": "Hardcore Ruleset & Safety Net",
      "icon": "💀",
      "summary": "Launches globally February 4, 2027 (3:00 PM PST) — live now on the Patch 1.60.2 PTR with Self-Found mode, Free Mortal Transfers & 12 Hardcore Legacy Points.",
      "details": [
        "Permanent character death with Free Mortal Transfers to non-Hardcore realms, optional Self-Found toggle (no trade/AH/mail), 24h sub-60 dungeon lockouts, no BGs, no bubble-hearth, and Mak'gora.",
        "Dedicated Hardcore Legacy track with 12 Hardcore-only Legacy Point achievements and exclusive Level 60 titles ('the Undying' and 'the Lone Survivor')."
      ]
    }
  ],
  "megarealmsAndRulesets": [
    {
      "id": "normal",
      "name": "Normal (PvE) Megarealm",
      "badge": "Standard Adventuring",
      "icon": "🌍",
      "status": "Available at Launch (Nov 4, 2026)",
      "rules": [
        "Unrestricted open-world questing and exploration without forced faction PvP flags.",
        "Opt-in PvP enabled via /pvp flag or entering enemy capitals/territories.",
        "Full access to Warsong Gulch, Arathi Basin, and Alterac Valley battlegrounds.",
        "Guaranteed persistent server population through seamless megarealm sharding.",
        "First & Last Name (Surname) architecture: Region-wide uniqueness required for full two-word combinations; shared first names supported."
      ]
    },
    {
      "id": "pvp",
      "name": "PvP Megarealm",
      "badge": "Faction Warfare",
      "icon": "⚔️",
      "status": "Available at Launch (Nov 4, 2026)",
      "rules": [
        "Contested zones are permanently PvP-flagged for authentic open-world warfare.",
        "Strict single-faction account restriction: an account can only create characters of one faction on this ruleset.",
        "Reworked Rank 14: Rank Points no longer decay (24,750 RP for Rank 14, with a weekly cap).",
        "Faction balance: since Nov 10, Blizzard limits the larger faction on some PvP rulesets (Horde on NA PvP)."
      ]
    },
    {
      "id": "rp",
      "name": "Roleplay (RP) Megarealm",
      "badge": "Immersive Lore",
      "icon": "📜",
      "status": "Available at Launch (Nov 4, 2026)",
      "rules": [
        "Strict character naming rules and immersive community guidelines enforced.",
        "Same region-wide megarealm structure as the other rulesets, with an RP-focused community.",
        "Open-world adventuring with opt-in PvP rules similar to Normal megarealms."
      ]
    },
    {
      "id": "rp-pvp",
      "name": "Roleplay-PvP (RP-PvP) Megarealm",
      "badge": "Faction War & Immersion",
      "icon": "⚔️📜",
      "status": "Available at Launch (Nov 4, 2026)",
      "rules": [
        "Combines strict immersive roleplay naming conventions with permanent contested zone PvP flagging.",
        "Strict single-faction account restriction: an account can only create characters of one faction on this ruleset.",
        "Since Nov 10, Blizzard limits new Alliance characters on the EU Roleplay-PvP ruleset to improve faction balance.",
        "Reworked Rank 14: Rank Points no longer decay."
      ]
    },
    {
      "id": "hardcore",
      "name": "Hardcore Megarealm",
      "badge": "Permadeath • Feb 4, 2027",
      "icon": "💀",
      "status": "Launches Feb 4, 2027 (1.60.2 PTR Live Now!)",
      "rules": [
        "Permanent death: Dying means your character cannot resurrect on Hardcore — Free Mortal Transfers move fallen characters to non-Hardcore realms.",
        "Optional Self-Found mode disables trading, Auction House, and player mail for pure self-earned progression.",
        "24-hour sub-60 dungeon lockouts, disabled Battlegrounds, anti-kiting leashing, no bubble-hearth escapes, and Mak'gora (Duel to the Death).",
        "Dedicated Hardcore Legacy track with 12 Hardcore-only Legacy Point achievements and exclusive Level 60 titles ('the Undying' / 'the Lone Survivor')."
      ]
    }
  ],
  "classTalentOverhauls": {
    "title": "Class Talent Milestones & Global Reworks",
    "milestones": [
      {
        "pts": 11,
        "label": "11-Point Tier",
        "desc": "Classic utility or signature early-spec active ability."
      },
      {
        "pts": 16,
        "label": "16-Point Tier (✦ New in Forever)",
        "desc": "Build-defining hybrid milestone talent. Unlocks major spec mechanics without deep 21+ point investment, enabling 31/16/4 or 16/16/19 hybrid configurations at Level 60."
      },
      {
        "pts": 21,
        "label": "21-Point Tier",
        "desc": "Mid-tree core power spike (e.g. Consecration was moved baseline, freeing 21-pt holy slot)."
      },
      {
        "pts": 31,
        "label": "31-Point Capstone",
        "desc": "Ultimate specialization capstone defining deep-tree mastery."
      }
    ],
    "baselineAbilities": [
      {
        "cls": "Priest",
        "name": "Divine Spirit",
        "desc": "Trained baseline from level 30 instead of being a Discipline talent."
      },
      {
        "cls": "Priest",
        "name": "Fear Ward",
        "desc": "Baseline for ALL Priests across all races."
      },
      {
        "cls": "Paladin",
        "name": "Blessing of Kings",
        "desc": "Trained baseline from level 20 instead of being a Protection talent."
      },
      {
        "cls": "Paladin",
        "name": "Blessing of Might",
        "desc": "Baseline attack power blessing available to all specs."
      },
      {
        "cls": "Paladin",
        "name": "Consecration",
        "desc": "Baseline Holy AoE ability trained from level 1, no longer a Holy talent."
      },
      {
        "cls": "Paladin",
        "name": "Seal of Fury & Judgement Taunt",
        "desc": "Seal of Fury generates high Holy threat, and Judgement serves as a 10-yard ranged taunt when used with tanking seals."
      },
      {
        "cls": "Druid",
        "name": "Improved Mark of the Wild",
        "desc": "Baseline maximum stat and resistance buff scaling without talent point taxes."
      },
      {
        "cls": "Druid",
        "name": "Poised",
        "desc": "Baseline level 32 passive reducing Energy cost of next ability by 10 when out of combat at maximum Energy."
      },
      {
        "cls": "Rogue",
        "name": "Shank",
        "desc": "Baseline off-hand strike learned at level 24 (5 Energy, 10s CD) generating 15 Energy (25 at level 44). Cannot miss."
      },
      {
        "cls": "Rogue",
        "name": "Poised",
        "desc": "Baseline level 18 passive reducing Energy cost of next ability by 10 when out of combat at maximum Energy."
      },
      {
        "cls": "Paladin",
        "name": "Righteous Fury (Level 10)",
        "desc": "Trained at level 10 (was 16) to mirror other tank stances; generates 33% increased threat and +90% Holy threat (Blessing of Salvation removed)."
      },
      {
        "cls": "Shaman",
        "name": "Totemic Call",
        "desc": "Trained at level 22. Instantly moves your active totems to your location."
      }
    ]
  },
  "betaLevel20Checklist": [
    {
      "id": "step-1",
      "text": "Create your first WoW: Forever character (Try Skyborne or new class combo)",
      "cat": "Character"
    },
    {
      "id": "step-2",
      "text": "Reach Level 10 and unlock the revamped 1.60.1 Talent Tree",
      "cat": "Leveling"
    },
    {
      "id": "step-3",
      "text": "Explore starting zone & locate first Camping campfire Blueprint",
      "cat": "Camping"
    },
    {
      "id": "step-4",
      "text": "Enter Ironforge depths & complete Level 13-18 Dungeon: Hall of Thanes",
      "cat": "Dungeons"
    },
    {
      "id": "step-5",
      "text": "Travel to Tirisfal Glades & defeat bosses in Level 15-20 Dungeon: Ruins of Lordaeron",
      "cat": "Dungeons"
    },
    {
      "id": "step-6",
      "text": "Run classic low-level staples: Deadmines, Wailing Caverns, or Shadowfang Keep",
      "cat": "Dungeons"
    },
    {
      "id": "step-7",
      "text": "Deploy a player-crafted campfire item and share a 1-hour buff with your party",
      "cat": "Camping"
    },
    {
      "id": "step-8",
      "text": "Utilize the modern in-game ping system for smooth dungeon callouts and target marking",
      "cat": "QoL"
    },
    {
      "id": "step-9",
      "text": "Queue for the Level 10-19 bracket in Warsong Gulch",
      "cat": "PvP"
    },
    {
      "id": "step-10",
      "text": "Hit Level 20! Complete class weapon quests and unlock essential abilities",
      "cat": "Leveling Milestone"
    },
    {
      "id": "step-11",
      "text": "Enter Wetlands and conquer Level 24–30 Dungeon: Excavation Site: Wetlands",
      "cat": "Dungeons"
    },
    {
      "id": "step-12",
      "text": "Infiltrate Alterac Mountains and defeat Kirin Tor rogues in Level 28–34 Dungeon: City of Dalaran",
      "cat": "Dungeons"
    },
    {
      "id": "step-13",
      "text": "Unlock Tier 2 Camping: Craft an Ironwood Campfire (+10% stat boost) and Silk Tent",
      "cat": "Camping"
    },
    {
      "id": "step-14",
      "text": "Queue for the Level 20–29 Warsong Gulch battleground bracket",
      "cat": "PvP"
    },
    {
      "id": "step-15",
      "text": "Participate in contested open-world PvP skirmishes across Hillsbrad Foothills & Ashenvale",
      "cat": "World PvP"
    },
    {
      "id": "step-16",
      "text": "Advance primary professions past 150 & craft Level 25–30 weapons/armor",
      "cat": "Professions"
    },
    {
      "id": "step-17",
      "text": "Hit the Midway Milestone: Level 30! Unlock key 21-point talent capstones",
      "cat": "Midway Milestone"
    },
    {
      "id": "step-18",
      "text": "Equip & configure ForeverLiquid (v1.4.1) HUD to track XP velocity, Mount Fund ETA & 5/hr lockouts",
      "cat": "Addons & Tools"
    },
    {
      "id": "step-19",
      "text": "Open ForeverDungeonJournal (v1.8.3) to review cross-faction routes & boss tactics for your next run",
      "cat": "Addons & Tools"
    },
    {
      "id": "step-20",
      "text": "Acquire the Cozy Sleeping Bag in Westfall / Barrens (+3% XP leveling buff) to accelerate your road to 60",
      "cat": "World Events & QoL"
    },
    {
      "id": "step-21",
      "text": "Configure Blizzard's new Native Cooldown Manager in Edit Mode for your class's essential rotation and proc tracking",
      "cat": "Combat & UI"
    },
    {
      "id": "step-22",
      "text": "Reach Level 60 (Legacy class milestones at Levels 25, 45 and 60)",
      "cat": "Leveling Milestone"
    },
    {
      "id": "step-23",
      "text": "Clear 6, then 10, then 17 different dungeons for the Novice, Experienced and Master Spelunker Legacy achievements",
      "cat": "Dungeons"
    },
    {
      "id": "step-24",
      "text": "Take primary professions to 225, then 300 (Artisan) - Legacy tradeskill goals sit at 150, 225 and 300",
      "cat": "Professions"
    },
    {
      "id": "step-25",
      "text": "Queue Darkspear Islands (15v15, Level 30+) and Alterac Valley (40v40, Level 51-60)",
      "cat": "PvP"
    },
    {
      "id": "step-26",
      "text": "Start the Honor climb: Rank 1 (Private / Scout) needs 750 RP",
      "cat": "PvP"
    },
    {
      "id": "step-27",
      "text": "Gear up for Tier 1 raids opening December 9: Barrow Deeps (10-player) and Hyjal Summit (20-player)",
      "cat": "Raid Prep"
    },
    {
      "id": "step-28",
      "text": "Earn the Drakefire Amulet (Onyxia attunement) - every raider needs it in their bags for Onyxia's Lair (40-player) on December 9",
      "cat": "Raid Prep"
    }
  ],
  "classDeepDives": {}
};

if (typeof window !== 'undefined') {
  window.WOW_FOREVER_DATA = WOW_FOREVER_DATA;
}
