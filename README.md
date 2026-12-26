# Ballast Bay

A small cargo-stacking balance puzzle for the browser. Load weighted crates into the hold of a small boat, keep the deck level, and hold steady for two seconds while the sea tries to tip you over.

- **Genre:** Puzzle
- **Players:** 1
- **Platform:** any modern browser, desktop or phone (mouse and touch)
- **Price:** free
- **Made by:** Hudson Dukette

## Play

Download `ballast-bay.zip`, unzip it, and open `index.html` in a browser. Nothing to install, no network calls, no external files.

## How it works

Every crate has a weight in tons and a size on the hold grid. The boat tilts toward the side where the weight sits, so the job is to balance the moments on both sides of the mast.

- A level passes when **every crate on the dock** is on board **and** the boat stays inside its tilt limit for **2 seconds**.
- The tilt meter at the top shows the live tilt and the allowed limit.
- Tip past **limit + 8 degrees** and the boat capsizes. On leak levels the limit shrinks over time; if it drops to zero the hull is swamped. Both end the attempt and offer a retry.

### Controls

| Action | Mouse | Touch |
| --- | --- | --- |
| Pick up a crate | Drag it from the dock, or click it | Drag it, or tap it |
| Place a crate | Drop it on a slot, or click a slot | Drop it, or tap a slot |
| Move a crate already on board | Drag it to another slot, or tap it then tap a new slot | Same with touch |
| Deselect | Click empty water | Tap empty water |
| Pause / resume | Pause button or `Esc` / `P` | Pause button |
| Restart (in play) | `R` | Pause, then Restart |
| Mute / unmute | Speaker button or `M` | Speaker button |

Slots snap to the grid. Crates can be moved again at any time before the hold finishes.

### Hazards

Levels add hazards one at a time, and all hazards stack after they appear:

| Levels | Hazard | What it does |
| --- | --- | --- |
| 1-5 | Calm water | Only your cargo balance matters. |
| 6-10 | Swell | A wave rocks the boat back and forth (up to 2.5 degrees). |
| 11-15 | Wind | A steady push from port or starboard (3-5 tons of moment). |
| 16-20 | Dry cargo | Marked DRY crates must stay out of the splash row, above the waterline. |
| 21-25 | Leaking hull | The tilt limit shrinks by 0.06-0.08 degrees every second. |

### Stars

| Star | Earned by |
| --- | --- |
| 1 star | Clearing the level. |
| 2 stars | Clearing **under par time**. The par time is always shown in the HUD. |
| 3 stars | Clearing with **no crate moved twice**: each crate goes from the dock to its final slot in one move. |

Best stars and best times are saved in `localStorage` per level.

### Modes

- **25 campaign levels** across five chapters: First Light to Last Plank.
- **Endless mode** unlocks when level 25 is cleared. Each depth is generated fresh, checked by the built-in solver, and adds hazards and a tighter limit as you climb. Your best depth is saved.

### Levels

| # | Name | Crates | Hazards | Limit | Par |
| --- | --- | --- | --- | --- | --- |
| 1 | First Light | 3 | Calm | 3 deg | 15 s |
| 2 | Steady Hands | 4 | Calm | 3 deg | 18 s |
| 3 | Odd Cargo | 4 | Calm | 2 deg | 20 s |
| 4 | Double Wide | 4 | Calm | 2 deg | 22 s |
| 5 | Tall Order | 5 | Calm | 2 deg | 24 s |
| 6 | Rolling Swell | 4 | Swell 1.5 deg | 4 deg | 22 s |
| 7 | Wave Watch | 5 | Swell 2.0 deg | 4 deg | 24 s |
| 8 | Swell Shift | 5 | Swell 2.0 deg | 4 deg | 26 s |
| 9 | Cross Chop | 5 | Swell 2.5 deg | 5 deg | 28 s |
| 10 | Heavy Swell | 5 | Swell 2.0 deg | 4 deg | 30 s |
| 11 | Windward | 4 | Swell, wind 3 | 5 deg | 24 s |
| 12 | Lee Shore | 5 | Swell, wind 3 other side | 4 deg | 26 s |
| 13 | Gusty | 5 | Swell, wind 4 | 4 deg | 28 s |
| 14 | Sidewinder | 5 | Swell, wind 4 other side | 4 deg | 30 s |
| 15 | Headwind | 6 | Swell, wind 5 | 4 deg | 32 s |
| 16 | Keep Dry | 5 | Swell, wind 3, dry cargo | 5 deg | 26 s |
| 17 | Paper Run | 5 | Swell, wind 3 other side, dry cargo | 4 deg | 28 s |
| 18 | Salt Spray | 5 | Swell, wind 4, dry cargo | 4 deg | 30 s |
| 19 | Dry Dock | 5 | Swell, wind 4 other side, dry cargo | 4 deg | 32 s |
| 20 | Rain Check | 6 | Swell, wind 5, dry cargo | 3 deg | 34 s |
| 21 | Slow Leak | 4 | Swell, wind 3, leak 0.06 deg/s | 7 deg | 26 s |
| 22 | Plank Rotten | 5 | Swell, wind 3 other side, leak 0.07 deg/s | 6 deg | 28 s |
| 23 | Waterline | 5 | Swell, wind 4, dry cargo, leak 0.07 deg/s | 5 deg | 30 s |
| 24 | Spring Tide | 5 | Swell, wind 4 other side, dry cargo, leak 0.08 deg/s | 7 deg | 32 s |
| 25 | Last Plank | 6 | Swell, wind 5, dry cargo, leak 0.08 deg/s | 6 deg | 36 s |

## Files

Game files (all that is inside `ballast-bay.zip`):

- `index.html` - markup for the title, level select and game screens
- `style.css` - all styling, navy and cyan palette, responsive down to 390 px wide phones
- `levels.js` - the 25 levels, the tilt model, the level solver and the endless generator
- `game.js` - rendering (canvas 2D), input, rules, sound (WebAudio), save data and menus

Repository extras (not in the zip, not needed to play):

- `cover.png` - 630x500 cover image, drawn in code
- `screenshots/` - five 1280x720 screenshots from real gameplay

## Art and sound

All art is drawn in code with canvas 2D and inline SVG. There are no image files, fonts, CDNs or network requests. Sound is generated with WebAudio oscillators and filtered noise, starts only after the first click or tap, and has a mute button that remembers its setting.

## Testing

A small solver checks solvability with the real tilt model (crate moments, wind, swell peak and leak at par time plus the 2-second hold). It replays each found placement and checks fit, overlap, the dry rule and the moment sum. All 25 campaign levels pass, and generated endless depths 1-40 were checked too.

Browser tests use Playwright with Chromium installed only for testing:

- loads every level from the level select grid on desktop and checks there are no console errors;
- plays level 1 with mouse drag and drop, levels 3 and 25 with tap-tap, level 21 by touch on a 390x844 phone;
- checks pause and timer stop, restart, dry-crate rejection, moving a placed crate, capsize and retry, stars, endless unlock, endless depth 1 win, and that best scores survive a reload;
- checks the page does not scroll on desktop or a 390x844 phone;
- runs the unzipped `ballast-bay.zip` on its own and checks for no errors and no network requests.

No console errors were found.

## Known limits

- Best scores live in `localStorage`, so they stay on one browser and device.
- The level select shows all 25 levels from the start; Endless needs level 25 cleared.

## Credits

Design, code, art and sound by Hudson Dukette. Built as a daily browser game.
