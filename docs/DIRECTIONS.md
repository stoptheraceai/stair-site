# Design directions

During the design phase the site holds several complete mockups side by side, each at `/mockups/<id>/`, all rendering the **same content** from `src/content/`. That makes them comparable like for like, and lets the chosen direction become the real site without rewriting content.

The gallery at `/` lists every direction in `src/directions/registry.ts`.

## A direction is

```
src/directions/<id>/          everything visual: Layout.astro, components, CSS
src/pages/mockups/<id>/       one file per page (thin: query content, render with your components)
  index.astro                 home
  about.astro
  news/index.astro
  news/[slug].astro           one page per post (copy getStaticPaths from the wireframe)
  events.astro
  join.astro
  press.astro
  jobs.astro
  contact.astro
  style.astro                 this direction's own style sheet (see below)
```

Start from the wireframe (`src/pages/mockups/wireframe/`, `src/directions/wireframe/`): it has every page and section with the queries already written. **Every section in the wireframe must exist in your direction** (reorder, merge, restyle and rename freely); add sections if the idea needs them.

## Brand territories

A territory (`kind: 'territory'` in the registry) is a brand spike rather than a page set: a distinct identity with its own palette, type and logo sketches, which may depart from `@stair/brand`. It has three pages:

```
src/pages/mockups/<id>/brand.astro    the brand board: idea, principles, palette, type, logo sketches, motifs, photo treatment, voice, risks
src/pages/mockups/<id>/index.astro    the live homepage's sections, in its order, re-skinned
src/pages/mockups/<id>/events.astro   one inner page, to show what new pages look like
```

Logo sketches live in `src/directions/<id>/logo/`. The chosen territory's logo and tokens move to `@stair/brand` as a new release; the other territories are deleted.

## Data you can use (read-only)

| Import | Gives you |
|---|---|
| `src/lib/content.ts` | `getNews(kind?)`, `getEvents()` → `{ upcoming, past }`, `getPress()`, `getJobs()`, `fmtDate`, `fmtDay`, `fmtRange`, `fmtPressDate`, `kindLabel`, `isOngoing` |
| `astro:content` | `getEntry('pages', 'about')` + `render()` for long-form copy; `getEntry('events', id)` |
| `src/data/site.ts` | `site` (name, email, mailing list URL, calendar), `socials`, `nav`, `cta`, `demands` |
| `src/data/photos.ts` | `photos`, `photo(key)` → `{ src, alt, credit, caption }` |
| `src/lib/url.ts` | `linker('<id>')` for links inside your direction, `url()` for site-level links |
| `src/components/Head.astro` | the shared `<head>` contents (title, description, noindex, icons, OG) |

## Rules

- **Brand.** Import `@stair/brand/fonts.css` and `@stair/brand/tokens.css` in your Layout and build on the `--stair-*` variables. You may define your own variables on top. A direction may explore beyond the brand (a new color, a different weight, a texture), but it must say so on its style page. No external fonts, CDNs or other network requests.
- **Scope.** Only create or edit files in your two folders, plus your own entry in `src/directions/registry.ts`. Don't edit `src/lib`, `src/data`, `src/content`, `src/components` or another direction. If you need a helper, put it in your direction folder.
- **CSS.** Put global styles in a CSS file imported by your Layout (it only loads on your pages). Component `<style>` blocks are fine. Never hard-code a color outside your variables.
- **Links.** Never write `href="/..."`. Use `const link = linker('<id>')` and `link('news/')`, so the site works under a base path.
- **Images.** `<Picture>` from `astro:assets` with `widths`, `sizes` and `formats={['avif', 'webp']}`. Always show the photographer credit. Use only photos in `src/data/photos.ts`.
- **Copy.** Headlines, labels and microcopy are yours to write. Facts (numbers, names, dates, quotes, claims about what happened) must come from `src/content/` or `src/data/site.ts`. Don't invent new ones.
- **JavaScript.** None by default. A small inline `<script>` is fine for a menu toggle or similar; no frameworks.
- **Accessibility.** Text contrast ≥ 4.5:1 (≥ 3:1 for large type), visible `:focus-visible`, one `<h1>` per page, sensible heading order, real alt text, and `prefers-reduced-motion` respected.
- **Mobile.** Works at 375 px wide with a 16 px gutter and no horizontal scroll; tap targets ≥ 44 px.

## The style page

`/mockups/<id>/style/` documents the direction so it can be judged and, if chosen, extended:

1. The idea in two or three sentences, and 3–5 principles.
2. Palette (swatches with the variable names), noting anything beyond `@stair/brand`.
3. Type: each role with a specimen, and the scale in use.
4. Components: buttons, links, labels, cards, the event row, the news item, the photo with credit, the sign-up form.
5. What it's good at and where it's weak.

## Choosing

When a direction is picked: move its Layout and components to `src/layouts/` and `src/components/`, promote its pages from `src/pages/mockups/<id>/` to `src/pages/`, delete the other directions, remove `noindex`, and tighten `public/robots.txt`.
