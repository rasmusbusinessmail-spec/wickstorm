# Wickstorm: guide for Claude sessions

Read this first. It tells you what the game is and where things live, so you can open only the files a task needs.

## Save tokens: read as little as possible
- Never read a whole large file, and never read every file "to get context". Use this map, then `grep -n` for the name you need and read a small line range around it.
- Many lines are very long (minified style). Use `grep -o '.\{0,120\}NAME.\{0,200\}'` or `cut -c1-200` to see only part of a line.
- Don't read CSS files to change logic. For a style change, grep the class name first.
- Each file starts with a one-line comment that says what it owns.

## What the game is
- Wickstorm is an original tap/idle RPG for phones (portrait first, works on desktop). It competes with Tap Titans 2 and Slayer Legend, borrows their genre patterns, and uses only our own names, art and lore.
- Fantasy: you are the Lantern Warden, burning back the dark with flame, a team of companions (the Kindred) and spells.
- It is live at https://rasmusbusinessmail-spec.github.io/wickstorm/ (GitHub Pages from `main`). Every push to `main` goes live to all players within about a minute.
- Vision: deep progression that lasts months, a premium hand-made fantasy look (carved wood, parchment, dark premium cards with glowing rarity rims, animated SVG art), and reasons to come back daily (quests, seasons, Orders, Nightfall, push reminders). No real-money shop: Starglass is earned in play.

## Core loop
1. Tap the enemy (Gold, crits, glints) while companions deal damage per second.
2. Spend Gold on Warden levels (tap damage), companion levels and spell levels.
3. Each stage needs a number of kills, then a boss with a timer. Higher stages give more Gold.
4. Rekindle (prestige): restart at a lower stage for Embers, and spend them on Heirlooms (permanent multipliers).
5. Long-term layers: skill trees (points per 50 best stages), gear and sets, companion stars, eggs, seasons, the Wick Ledger, Orders (guilds) and the weekly Nightfall boss.
Numbers grow without limit: use the big-number helpers (below), never plain floats for Gold, damage, HP or Embers.

## How the code is built
- No build step. `index.html` holds the HTML markup and loads plain CSS and JS files with `<link>` and `<script src>` tags.
- All JS files are classic scripts sharing ONE global scope, in the order index.html lists them. A name declared in one file (`const`, `let`, `function`) is visible in all of them.
- Load order rule: code that runs at load time (top-level statements, `const X = f()`) may only use names from the same or earlier files. Function bodies run later and can use anything. `js/boot.js` loads last and starts the game.
- Screens: `renderPanel0()` in `js/ui.js` checks `tab` and calls one screen function per tab, `pnX(P, h)`, which adds HTML to `h` and returns it. Those live in `js/screens/`.
- Clicks in panels go through ONE listener on `#panel` in `js/ui.js` (data attributes like `data-qc`, `data-mc`), and many buys go through `doBuy`.
- Game state is the global `S` (made by `fresh()` in `js/state.js`, saved to localStorage key `wickstorm-save-v1`). `dirty=true` makes the panel re-render. `tick()` updates numbers in place.

## File map
| File | Owns |
|---|---|
| `index.html` | HTML markup, script/style tags (with `?v=NN`) |
| `css/base.css` | Base look, portrait layout, battle HUD, skill tree map |
| `css/gear-summons.css` | Gear, summons, quests, Starglass |
| `css/companions.css` | Companions, hero, heirlooms, finding, gear v2, readability pass |
| `css/screens.css` | Title/login, unlocks, seasons, Kindred, Wick Ledger |
| `css/redesign.css` | Redesigns v56+ (loads last, overrides older rules) |
| `js/lib/break_infinity.js` | `Decimal` big-number library |
| `js/core.js` | `$`, `rnd`, `clamp`, `fmt`, `D()`, balance curves `HP()`, `GOLD()` |
| `js/changelog.js` | `CHANGELOG` list and `clMail()` (update letters) |
| `js/data.js` | `COMPS`, `SKILLS`, Warden skill `TREES` / `NODE` |
| `js/heirlooms.js` | `HEIR` list, heirloom levels, costs, effects (`hm`, `hx`, `hs`) |
| `js/gear.js` | Gear slots, stats, sets, crafting, boss drops, loot on the floor |
| `js/quests.js` | Summons, daily/weekly quests, Goals, `mail()`, login calendar, free chest |
| `js/shop.js` | Shop (Lantern Bazaar): chests and rotating deals |
| `js/companions.js` | Companion stars, traits, specials, bond, expeditions |
| `js/pond-eggs.js` | Pond fishing, eggs and nests |
| `js/state.js` | `S` / `fresh()`, spell power, derived stats (`dps`, `tapDmg`, multipliers) |
| `js/kindred.js` | Kindred 2.0: roles, Leader, synergies, presets, awakening, egg pity |
| `js/battle.js` | Canvas scene and `update()`: enemies, taps, kills, bosses, overkill |
| `js/draw.js` | Drawing (background, Warden, companions, enemies, effects), input, sound |
| `js/icons.js` | SVG icon sets (`IC`, `ICO`, `NIC`), `FEAT`, `tab` / `treeTab` vars |
| `js/seasons.js` | Seasons: 4-week themes, XP, reward track |
| `js/ledger.js` | Wick Ledger: Deeds, levels, titles, frames, collection book |
| `js/ui.js` | Unlocks (`UNL`), tabs, sheet, `renderPanel`, panel clicks, `doBuy`, `rekindle`, feedback, `tick`, `GAME_V` |
| `js/online.js` | Supabase client, title screen + attract mode, accounts, cloud save, leaderboard |
| `js/push.js` | Install as app (PWA) and push reminders |
| `js/nightfall.js` | Nightfall weekly boss: bosses, Wicks, fight, relics |
| `js/orders.js` | Orders (guilds): RPC calls, chat, membership |
| `js/screens/*.js` | One file per tab: warden, team, tree, gear, shop, quest, rekindle, orders, season, ledger, ranks, menu |
| `js/boot.js` | `save`, `load` (save migrations), `offline`, start-up, main loop, test hooks. Loads LAST |
| `sw.js` | Service worker: network-first cache, offline, push notifications |
| `supabase/functions/push-send/` | Edge function that sends push reminders |
| `sim/pace.js` | Headless pacing simulator (plays many Rekindle runs) |

## Rules for every update
1. Add an entry at the TOP of `CHANGELOG` in `js/changelog.js`: `{v:'v78',d:'YYYY-MM-DD',t:'Title',i:['player-facing bullet', ...]}`. Players get it as a Mail letter. Use whole version numbers.
2. Set `GAME_V` in `js/ui.js` to the same version.
3. Bump the cache-buster on every tag in index.html so players never mix old and new files: `sed -i 's/?v=[0-9]*/?v=78/g' index.html`.
4. Old saves must keep working: add migrations in `load()` (`js/boot.js`) behind a flag on `S`, never rename save fields without one.
5. Fix issues completely. Don't ship known leftovers.
6. Test (below), commit with a message like `v78: what changed`, push to `main`.

## Code conventions
- Big numbers: Gold, damage, HP, Embers and their costs are `Decimal`. Wrap with `D(x)`, use `.add/.mul/.gt`, show with `fmt()`.
- New CSS uses a feature prefix (`bz-` shop, `tm-` team, `sz-` season, `lg-` ledger, `rk-` rekindle). Avoid generic class names: `.me`, `.nm`, `.cc`, `.sp` already clash.
- UI style: dark premium cards (`.card.dk`), no explanation paragraphs in cards. Put help behind `hw(title, text)`, which becomes a small (i) icon.
- Keep the file map above accurate when you add a file or move a feature.

## Online (Supabase)
- Project id `csgpsmyesxxqftpybjto` (EU). The client has only the publishable key, and every table uses row-level security.
- Tables: `profiles`, `saves` (cloud save, best, week best), `feedback`, `orders`, `order_members`, `order_requests`, `order_chat`, `nf_players`, `nf_raids`, `nf_attacks`, `push_cfg`, `push_devices`, `push_queue`.
- Writes go through security-definer RPCs (`order_*`, `nf_*`, `ranks2`, `push_sync`, ...). New tables get no automatic grants: add `grant` lines (also to `service_role` for edge functions).
- The test sandbox can't reach supabase.co. Block it in tests and test online features on the live site.

## Testing
- Serve the folder (`python3 -m http.server`) or open `index.html` from disk. Playwright and Chromium are pre-installed.
- Skip the title screen with `sessionStorage.setItem('ws-go','1')` or the `#play` hash. Abort `supabase|jsdelivr` requests.
- Test hooks: `window.WS` (state `S`, `update`, `tapAt`, ...), `window.WT` (formulas), `window.WEV(code)` (evaluate any expression in the game scope).
- Check for page errors, open each changed tab, and load an older save to check migrations.
- Pacing: `node sim/pace.js index.html [runs] [seconds]`.
