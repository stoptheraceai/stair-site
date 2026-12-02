# Made by Hand (`handmade`)

A brand territory: brand board, home page and events page.

- `/mockups/handmade/brand/`: the brand board
- `/mockups/handmade/`: the home page
- `/mockups/handmade/events/`: the events page

## The idea

An AI race, answered by people with cardboard and markers. The brand is built from STAIR's own handmade signs: white poster board, marker black, sign-paint red, masking tape, the BAN RSI tape letters and the hunger strike's chalkboard. All of it sits on a strict 12-column grid, so the handmade reads as resolve, not craft.

It grows out of Placard but drops Placard's condensed capitals and red duotone. It departs from `@stair/brand` on purpose: it has its own palette, fonts and marks, and it does not import the brand's tokens or fonts.

## Rules in one breath

- **One hand font, at most once per screen:** the wordmark, page titles, quoted signs and the chalk day count.
- **Everything else in Atkinson Hyperlegible Next.**
- **Nothing tilts except tape and the hero sign.**
- **Full-color photos,** held up with tape and always credited.
- **One red marker stroke per view.**
- **Cardboard carries ink text only.**

## Fonts added

| Package | Family | License | Use |
|---|---|---|---|
| `@fontsource/permanent-marker` | Permanent Marker 400 | Apache 2.0 | The hand. A stand-in until a member letters the wordmark. |
| `@fontsource-variable/atkinson-hyperlegible-next` | Atkinson Hyperlegible Next, variable weight | OFL 1.1 | Everything else. |

Both are imported once, in `Layout.astro`.

## Palette (`handmade.css`, mirrored in `lib.ts`)

| Token | Value | Use |
|---|---|---|
| board | `#f4efe4` | The page ground |
| paper | `#fffdf8` | The surface of a fresh sign |
| ink | `#1a1a1a` | Marker black |
| red | `#c4261d` | Sign paint: 5.0:1 on board, and paper text on it is 5.7:1 |
| kraft | `#c8a46e` | Cardboard, ink text only |
| tape | `#e8dcb5` | Masking tape |
| graphite | `#5c574f` | Secondary text |
| chalkboard | `#262b28` | Chalkboard |
| chalk | `#efece3` | Chalk |
| chalk yellow | `#e9d27c` | Chalk |

The registry card's red, `#d62828`, measures 4.48:1 on board, so this territory uses `#c4261d` instead.

## Files

- `Layout.astro`: fonts, the SVG filters (`#hm-rough`, `#hm-chalk`), the nav, the footer, the floating Join button and the inline day-count script
- `handmade.css`: tokens, surfaces and all components
- `lib.ts`: date and where helpers, `splitOngoing`, `creditLine`, `contrast()` and the `palette` data
- `Wordmark.astro`: **the swap point** for the wordmark (see below)
- `Mark.astro`: inlines a logo SVG so it can be recolored with `--mk-ink`, `--mk-red`, `--mk-board`, `--mk-edge`, `--mk-onboard` and `--mk-stroke`
- `Marker.astro`: a marker underline or circle drawn around a word
- `Chalkboard.astro`: the hunger strike's day count. It renders `fmtRange` ("Since Nov 23"), and JavaScript upgrades it to "Day N" in Pacific time.
- `EventRow.astro`, `PressCard.astro`, `Photo.astro`, `Signup.astro`

### Logo sketches (`logo/`)

- `hand.svg`: the traced hand, red fill under an ink trace. This is the lead mark.
- `tape.svg`: an S built from black tape strips on a board, after the BAN RSI letters.
- `sign.svg`: a hand-cut placard, lettered with black lines and then a red one, like the cliff sign.
- `octagon.svg`: a drawn stop sign with STOP lettered in marker.

## Swapping in the real wordmark

1. A member letters "Stop the AI race" with a chisel marker.
2. Scan it at 600 dpi and vectorize it.
3. Save it as `logo/wordmark-lettered.svg`. Use `fill="currentColor"` for the black and `style="fill: var(--mk-red, #c4261d)"` for the red.

`Wordmark.astro` picks the file up through `import.meta.glob` and uses it in the nav, hero, footer and brand board, with no other code changes.

## What a person should make

- **The lettered wordmark**, in two lockups: one line and stacked.
- **A traced hand** from a real member, scanned and vectorized to replace `hand.svg`.
- **A real tape-built S**, photographed flat, if the tape mark wins.
- **Flat scans of 10 to 20 real signs**, including the cliff sign and the Let's Stop sign, so quoted slogans can use the original lettering instead of the font.

## Open questions

- **Which mark?** The traced hand reads best. The tape S is the most STAIR-specific and works better as a favicon.
- **Atkinson's slashed zero** makes "1,000" look technical at display sizes. Keep it, or set big figures in another face?
- **The hero video** still needs a dark veil, which is the one place this design touches the black-and-red genre. Is a lighter veil enough when the title sits on a sign?
- **The chalk filter** rasterizes the day count. Check it on low-end Android.
- **Is a sign-up "sheet" worth building as a real form** that posts to the mailing list? On the mockup it does not submit.
