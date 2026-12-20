# Project notes for Claude / contributors

Personal site for Brett Pollak. Next.js (App Router) + Tailwind.

## Hosting: GitHub Pages (this is the production host)

**`brettcpollak.com` is served by GitHub Pages, fronted by Cloudflare.** Nothing
else publishes this site. Treat that as the fact to reason from.

- **How a deploy happens:** push to `main` → `.github/workflows/deploy.yml`
  runs `npm run build` → uploads `out/` via `actions/upload-pages-artifact` →
  `actions/deploy-pages` publishes it. There is no other trigger; merging a PR
  is what ships.
- **`next.config.ts` sets `output: 'export'`** because Pages serves static files
  only. No SSR, no API routes, no Next image optimization at request time — that
  is why `images.unoptimized` is set and why route handlers are
  `dynamic = "force-static"`.
- **`npm run postbuild`** runs `scripts/emit-directory-aliases.mjs`, which writes
  each page to `<route>/index.html` as well as the flat `<route>.html` Next
  emits, so trailing-slash URLs do not 404 on Pages. Keep it wired to `build`.
- **`npm run prebuild`** runs `scripts/generate-image-variants.mjs`. Pages has
  no request-time image optimizer, so this writes resized WebP variants to
  `public/img-opt/` (gitignored build output) and `lib/imageLoader.ts` maps every
  `next/image` srcset width to one of them. Originals in `public/` are never
  modified. `lib/imageVariantManifest.json` is committed so lint and typecheck
  pass without a build; the build rewrites it, so adding an image needs no manual
  step. Give each new `<Image>` a `sizes` prop, and never `w-auto` without an
  explicit width — with a srcset the browser sizes the image from `sizes`, not
  from the file.
- **`public/404.html`** — Pages serves `out/404.html` for unmatched paths, so
  `app/not-found.tsx` must keep exporting to that exact filename.
- **`public/.nojekyll`** must stay: without it Pages runs the content through
  Jekyll and drops `_next/` (underscore-prefixed) asset directories.
- **Cloudflare sits in front and modifies responses.** It prepends a managed
  block to `robots.txt` (see the comments in `public/robots.txt`). Anything that
  looks wrong in the *served* headers or `robots.txt` but is absent from this
  repo is a Cloudflare dashboard setting, not a code change.

A Vercel project is also connected to this repo and builds previews on pull
requests. **Those previews are not production and do not serve the custom
domain** — do not treat a green Vercel deployment as "it shipped", and do not
reintroduce Vercel-specific config.

## Data-driven pages — update the data, not the markup

Several pages render their stats and graphics **from a data file at build time**.
When the underlying data changes, the visuals recompute automatically on the next
deploy. Never hand-edit the computed numbers or SVG geometry — edit the source
array and let the page derive everything.

### Media page (`/media`)

- **Source of truth:** `lib/mediaData.ts` (the `mediaItems` array).
- **To update:** add/edit an entry. Each item needs `publication`, `title`,
  `url`, `date` (ISO `YYYY-MM-DD`), and `category` (one of:
  `article`, `interview`, `whitepaper`, `speaking`, `award`).
- **What recomputes automatically** from that array (in `app/media/page.tsx`):
  - hero stats — indexed items, talks/sessions, coverage span;
  - the `MediaArchiveChart` graphic — the "record by format" bars and the
    "activity by year" timeline (counts, year range, and bar scaling);
  - the filter chips and per-year groupings in `MediaContent.tsx`;
  - the SEO `ItemList` JSON-LD.
- **Gotchas:** keep `date` a real ISO date (the year drives the timeline) and
  `category` to one of the five allowed values (it drives the format chart and
  the colored chips). Adding a brand-new category means also adding it to
  `FORMAT_META` in `app/media/page.tsx` and `categoryStyles`/`categoryLabels`
  in `MediaContent.tsx`.
- **Publication icons:** each row shows the favicon of the linked domain,
  served from `public/media-icons/` via `lib/mediaIconManifest.json` (both
  committed). If a new item links to a domain not yet in the manifest, run
  `node scripts/fetch-media-icons.mjs` and commit the new icon + manifest.
  This is optional — unknown domains gracefully fall back to a category-colored
  monogram tile, so skipping it never breaks the page.

### Other generated/archive pages

`/ai-digest` shows the latest week of editions in full (`RECENT_EDITION_COUNT`
in `app/ai-digest/page.tsx`) and groups everything older by month in collapsed
sections, so the index stays a fixed length as the archive grows. Edition links
in long lists use `prefetch={false}`; keep that, or scrolling the page fetches
every edition.

- `/ai-digest` ← `lib/weeklyAiDigestData.ts`
- `/ucsd-ai-news` ← `lib/ucsdAiNewsletterData.ts`
- `/now` ← `lib/nowData.ts`

These follow the same principle: edit the data module; the page stats and copy
follow.

## SEO & AI discoverability — also derived at build time

The sitemap, RSS feeds, and the LLM brief are generated from the **same data
modules the Hermes content crons already update**. If a job only changed a
data file (`mediaData`, `weeklyAiDigestData`, `ucsdAiNewsletterData`,
`nowData`), there is **nothing extra to do** — all of this recomputes on the
next deploy:

- **Sitemap** (`app/sitemap.ts`): `<lastmod>` per route comes from
  `lib/seoDates.ts`. Data-backed routes (`/media`, `/ai-digest`,
  `/ucsd-ai-news`, `/now`) derive their date from their data module.
- **RSS feeds**: `/media/feed.xml`, `/ai-digest/feed.xml`,
  `/ucsd-ai-news/feed.xml` (route handlers at `app/**/feed.xml/route.ts`,
  built from the data modules).
- **`/llms-full.txt`** is generated by `app/llms-full.txt/route.ts` — it is
  **no longer a static file in `public/`**. Its "Last updated" line and the
  Current Activity Snapshot derive from the data modules; edit the prose
  template in the route file for evergreen changes.
- **Per-page JSON-LD** on `/ai-digest`, `/ucsd-ai-news`, `/media`, and
  `/products` also derives from the data modules.

Manual steps that DO apply:

- **Hand-editing page copy** in `app/<page>/page.tsx` (home, about, tritongpt,
  speaking, products, ai-agent-architecture, podcasts, linkedin, contact):
  bump that page's entry in `staticPageDates` in `lib/seoDates.ts` so the
  sitemap `<lastmod>` stays honest. Skip the bump for pure styling/refactors.
  **This includes the sibling `*Content.tsx` component where one exists** —
  `/tritongpt`, `/podcasts`, `/contact`, and `/linkedin` keep most of their
  copy in `TritonGPTContent.tsx`, `PodcastsContent.tsx`, etc. Editing those is
  a content change to that route and needs the same bump.
- **Adding a brand-new public page**: add it to `app/sitemap.ts` +
  `staticPageDates`, list it in `public/llms.txt` and the page list in
  `app/llms-full.txt/route.ts`, and give it metadata with a canonical URL
  (plus `robots: { index: false }` if it's internal-only — see
  `app/preview/page.tsx` for the pattern).
- `public/llms.txt` stays hand-maintained (a stable, short site map for LLMs).

## Visual language

- Palette: blue `#1f5a8a`, gold `#c97712`, green `#366c5a`, coral `#b8503f`,
  ink `#17201b`, paper `#fffef9`, base `#f7f9f5`, line `#d9dfd3`.
- Diagrams use the "flowing dotted line" kit (`.flow-path`) and fade in on scroll
  (`.diagram` + JS arming). Data-chart bars use `.grow-bar`. All motion is gated
  behind `prefers-reduced-motion`.

## Before committing

- Run `npm run check` (ESLint `--max-warnings=0` + `tsc --noEmit`). Must pass.
- `npm run build` also fetches Google Fonts; that step can fail in sandboxes
  without network but succeeds in CI.
