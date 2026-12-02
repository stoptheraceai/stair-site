# Treaty

A brand territory for Stop The AI Race. Pages: `/mockups/treaty/` (home), `/mockups/treaty/events/`, `/mockups/treaty/brand/` (brand board).

## The idea

The treaty is the demand, so the brand is the treaty. The site reads as that treaty in draft and open for signature. The demands are numbered articles, the history is the preamble's recitals, the press is filed in annexes, and every action is signed with a place and a date. The only red is sealing wax, used on calls to act and on whatever is happening now (the hunger strike's day count). It is the calm, institutional end of the range, and its urgency comes from facts, not volume.

## Palette

Ink `#1d2b4f`, night ink `#131c35`, vellum `#f3efe6`, vellum shade `#e7e0d0`, sealing wax `#b3261e`, pressed wax `#8f1d17`, wax on night `#f2907f`, graphite `#8a8577`, lead `#5d594f`, mist `#b9bfd0`. The registry's four colors are kept. The brand board lists AA pairs.

## Fonts added

All are SIL OFL 1.1, self-hosted through fontsource, and imported in `Layout.astro`:

- `@fontsource-variable/eb-garamond`: display and text, roman and italic, weights 400 to 800.
- `@fontsource/courier-prime`: weight 400 only, for clause numbers, dates and typed captions.
- `@fontsource/mrs-saint-delafield`: weight 400 only, for the visitor's own name in the sign-up field. Nothing else uses it.

The fontsource build of EB Garamond has no `smcp` or `onum` features, so labels are set in spaced capitals.

`@stair/brand/tokens.css` is imported for the spacing scale. Brand fonts, colors and logos are not used.

## Logo sketches (`logo/`)

The type in each mark is EB Garamond, outlined. Colors are read from `--treaty-logo-ink` and `--treaty-logo-wax`, so one file works on light, on dark and in one color.

- `seal.svg`: a wax seal with an irregular edge. Stop The AI Race and STAIR run around the rim, with the pause in brackets at the centre. It is round but has no slash.
- `bracket.svg`: two pause bars inside square brackets. In treaty drafting, brackets mark text that is not yet agreed. This is the recommended primary mark.
- `title.svg`: the name set as an instrument's title between thick-and-thin rules, with a small seal on the lower rule.
- `signature.svg`: the name written on a signature line, STAIR beneath, closed by a seal.

The small seal glyph used on buttons, and the blob behind the round Sign and Join seals, are in `shapes.ts`.

## Files

- `Layout.astro`: fonts, nav, footer and floating Join. It also holds the inline scripts for the day count, track arrows and floating Join visibility.
- `treaty.css`: tokens, base styles, motifs and the home and events sections.
- `brand.css`: styles for the brand board only.
- Components: `Nav`, `Footer`, `FloatingJoin`, `Seal`, `SealButton`, `EventBlock` (signature-line event), `DayCount`, `Plate` (photo), `Guilloche` (SVG rosette and band).
- `lib.ts`: helpers, plus the timeline recitals and press alt text copied from the old homepage.

## Open questions

- Is it too calm? Urgency rests on the In progress line and the wax day count. Is that enough for a protest movement?
- Navy, cream and red can read as American. Is that a problem for an international treaty campaign?
- Should treaty vocabulary (recitals, annex, "in witness whereof") stay, or should the structure stay while the words go plain?
- Which mark: the Bracket, or the Seal as the primary mark? The pause bars can read as a media pause icon at small sizes.
- Keep the script font for the visitor's name, or drop it?
- To make for real: a seal die engraved by a lettering artist and photographed in real wax, a hand-drawn bracket glyph, and a proper guilloche from a security-print tool.
