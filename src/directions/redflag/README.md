# Red Flag (`redflag`)

Brand territory, grown out of Night March. Pages: `/mockups/redflag/` (home), `/mockups/redflag/events/`, `/mockups/redflag/brand/` (brand board).

## The idea

In motor racing, officials stop a race by waving a red flag: every car slows, nobody gains a place, nothing restarts until the track is safe. STAIR is that flag for the AI race. The system borrows race control's kit (flags, lamps, timing boards, painted lines) and never the cars. Five-second logic: *a red flag stops the race; we are the red flag.*

Palette: asphalt `#1C1D1F`, tarmac `#26272A`, pit wall `#121314`, signal white `#F4F4F1`, flag red `#D42A06`, lamp red `#FF6B4A` (red text on dark), caution yellow `#FFD400` (focus, "now", hazards only), gravel `#A7A8A6`, kerb `#5C5D5F`. The registry card's `#E10600` was dropped: it is commonly listed as Formula 1's brand red.

## Fonts added (all SIL OFL 1.1, self-hosted via @fontsource)

| Package | Role | Imported |
|---|---|---|
| `@fontsource-variable/archivo` | Display, at 125% width, sentence case | `wdth.css` (weight + width axes) |
| `@fontsource-variable/atkinson-hyperlegible-next` | Text | `wght.css` |
| `@fontsource-variable/atkinson-hyperlegible-mono` | Labels, dates, timing data | `wght.css` |
| `@fontsource-variable/doto` | LED numerals only (day counter, board) | `wght.css` |

No `@stair/brand` fonts or tokens are loaded on these pages.

## Logo sketches (`logo/`)

- `flag-at-the-line.svg`: red flag on a pole, planted on the stop line. The pick; used in the header and status bar.
- `stop-block.svg`: the flag head-on as a solid block on a stick (signal panel, stop paddle, placard).
- `five-lamps.svg`: race-control light panel, all five lamps held on.
- `stair-flag-wordmark.svg`: STAIR in monoline road-paint letters; the I is the flagpole. Used in the footer.

Colors are `style="fill: var(--logo-ink, …)"` / `var(--logo-flag, …)` with fallbacks, so the files work standalone and inline. `logos.ts` exposes them as raw strings; `components/Logo.astro` inlines them.

## Files

- `Layout.astro`: head, mockup bar, header (details-based mobile menu, no JS needed), footer, floating Join, one inline script (day counters, hero video play/pause, scroll arrows, lamp sequence, floating Join, mockup sign-up).
- `redflag.css`: tokens and components. `brand.css`: brand board only.
- `lib.ts`: helpers, press section labels, press thumbnail alt text (copied from the old homepage), palette and a WCAG contrast function.
- `components/`: `EventRow` (timing-tower row), `DayCounter` (LED counter; static `fmtRange` fallback without JS), `Photo` (credited, true color), `Kicker` (grid-box section opener), `SignUp`, `Logo`.

## Open questions

- Does a lone red flag read as a labour/socialist flag in any of the countries we march in? Needs testing with people outside the movement.
- Five red lamps are a race-start reference (lights out = go). Keep them, or retire the gantry and sketch C?
- Doto is charming at counter sizes; is it too novel for the hunger strike, where tone matters most?
- The wordmark is a sketch drawn from rectangles and arcs. A type designer should redraw it before any real use.
- Physical application: actual red flags or flag panels at marches would make the brand real in photos. Worth a test at the December 17 rally?
