# stair-site

The next stoptherace.ai. Astro (static output) on Bun, styled with [`@stair/brand`](https://github.com/stoptheraceai/stair-brand), deployed to GitHub Pages.

**Status: design phase.** The live site is still served from [`stoptheraceai/stoptherace.ai`](https://github.com/stoptheraceai/stoptherace.ai). This repo holds several design directions side by side at `/mockups/<id>/`, all rendering the same content. See [docs/DIRECTIONS.md](docs/DIRECTIONS.md).

```bash
bun install
bun run dev          # http://localhost:4321 → gallery of directions
bun run build        # static site in dist/
bun run check:media  # file-size budget (CI runs it too)
```

## Layout

```
src/content/          the content: news/, events/, pages/, press.json, jobs.json (fallback)
src/content.config.ts collection schemas, and the jobs loader that reads STAIR Admin
src/data/site.ts      names, contact, socials, nav, the demands
src/data/photos.ts    every photo with alt text and credit
src/assets/photos/    web-sized photo sources (Astro makes AVIF/WebP sizes at build)
src/lib/              content queries and formatting, base-aware links
src/components/       shared pieces (Head)
src/directions/<id>/  one design direction: layout, components, CSS
src/pages/mockups/<id>/  that direction's pages
src/pages/index.astro the gallery of directions (until one is chosen)
public/               files served as-is (favicon, robots.txt)
docs/DIRECTIONS.md    how directions work and how to pick one
```

## Content

Everything visible comes from `src/content/` and `src/data/`, so copy can be edited without touching design.

- **News post:** add `src/content/news/YYYY-MM-DD-slug.md` with `title`, `date`, `kind` (`announcement`, `update`, `press-release` or `recap`), `summary`, and optionally `photo` (a key in `src/data/photos.ts`) and `event` (an event file's id). Markdown body below the front matter.
- **Event:** add `src/content/events/YYYY-MM-DD-slug.md` with `title`, `kind`, `start`, `city`, `summary`, and optionally `end` or `ongoing: true`, `time`, `venue`, `address`, `online`, `rsvp`, `stat`, `photo`. Upcoming vs past is decided at build time.
- **Press:** add an entry at the top of `src/content/press.json`.
- **Photo:** put a web-sized JPEG (≤ 1800 px, ≤ 500 KB) in `src/assets/photos/` and add it to `src/data/photos.ts` with alt text and credit. Full-resolution originals go on the shared Drive, not in git.
- **Jobs** come from STAIR Admin. With `STAIR_ADMIN_URL=https://admin.stoptherace.ai` set at build, the jobs collection reads `GET /api/public/jobs`; without it, or if the request fails, it uses `src/content/jobs.json`.

The copy in `src/content/pages/about.md` and the demands in `src/data/site.ts` are draft seed text from the 2026 summary, pending the messaging pass.

## Brand

`@stair/brand` is installed from a tag: `"@stair/brand": "github:stoptheraceai/stair-brand#v0.1.0"`. Layouts import `@stair/brand/fonts.css` and `@stair/brand/tokens.css` and use the `--stair-*` variables. To move to a new brand release: `bun add github:stoptheraceai/stair-brand#v0.2.0`. To try unreleased brand changes, `bun link` in a stair-brand checkout and `bun link @stair/brand` here.

## Media budget

`bun run check:media` (also in CI) fails on files over 500 KB in `src/assets/`, 300 KB in `public/`, 1 MB anywhere else, and on any video file. Video goes on `media.stoptherace.ai` (a Tigris bucket, not set up yet); originals go on Drive.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`, once Pages is enabled for the repo (Settings → Pages → Source: GitHub Actions) and the repository variable `PAGES_ENABLED` is `true`. During the design phase it builds with `BASE_PATH=/stair-site`, so the preview lives at `https://stoptheraceai.github.io/stair-site/`. Every page is `noindex` and `robots.txt` disallows crawling.

### Cutover to stoptherace.ai

1. Pick a direction and promote it (see docs/DIRECTIONS.md); remove `noindex` and open `robots.txt`.
2. Check URL parity: every path on the old site resolves here, as a page or a redirect (`redirects` in `astro.config.mjs`). Emails already sent load `email-icons/*`, `occupy/tweet-photo.jpg` and `media-kit-july/rachel_bujalski_3_web.jpg`, and theprotest.ai hotlinks `media-kit/rachel_shu_5.jpg`, so those paths need files in `public/`.
3. Verify `stoptherace.ai` for the `stoptheraceai` org (Settings → Pages → verified domains; a TXT record at Namecheap).
4. Freeze the old repo, remove its custom domain, add `public/CNAME` here and set the custom domain; build with `BASE_PATH=/`.
5. Point `www` at `stoptheraceai.github.io` (it points at `mtrazzi.github.io` today).
6. Archive `stoptheraceai/stoptherace.ai`.

## Related

- [stair-brand](https://github.com/stoptheraceai/stair-brand): tokens, fonts, logos, style guide
- [stair-admin](https://github.com/stoptheraceai/stair-admin) (private): hiring and CRM at admin.stoptherace.ai; source of the jobs list
