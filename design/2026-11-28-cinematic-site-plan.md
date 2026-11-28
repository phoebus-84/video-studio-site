# Production-house site — implementation plan

> For agentic workers: executed natively (superpowers:executing-plans) on branch `content/production-house`.

**Goal:** a cinematic home on Meet Sergio, five chapter pages, a lighter nav, and site-owned docs brought up to date.
**Architecture:** VitePress pages with `layout: page`, each mounting one Vue chapter component that reuses the
home's dark "screening" styles. Media out of Git, loaded with `withBase`, with text fallbacks.
**Tech stack:** VitePress 1.6.4, Vue 3.5, node:test, Playwright 1.62.1, FFmpeg.
**Spec:** `design/2026-11-28-cinematic-site.md`

## Global constraints

- Site-owned Markdown writes the name as `%product%`; components take it from `brand.mjs`.
- No `src="/…"` in site Markdown; media through `withBase`.
- No mock-up screenshots; captions state facts; headlines may point further. No "Not built yet" on showcase pages.
- Banned words stay banned: revolutionary, magic, powerful, seamless, effortless.
- `npm run check` passes; browser smoke passes against `npm run preview`.

## Review focus

1. A clone with no `docs/public/showcase/` → every page builds and shows a fallback, no broken `<video>`.
2. Hero autoplay is muted, `playsinline`, and respects `prefers-reduced-motion` (no autoplay then).
3. Phone width (375 px): no horizontal scroll on any new page (smoke `overflow()` on each).
4. Every internal link on the new pages answers 200 (smoke crawl extended to chapter pages).
5. Screenshot images have real `alt` text and explicit width/height (no layout shift).

---

### Task 1: Media
- Create (ignored): `docs/public/showcase/meet-sergio.{mp4,jpg}`, `meet-sergio-loop.mp4`, `cut-editor.{mp4,jpg,vtt}`.
- Create (committed, small JPEG ≤ 250 KB each): `docs/public/studio/<workspace>.jpg` from the real web studio,
  captured by `tools/capture-studio.mjs` (Playwright, 1920×1080, dark theme) against a running local studio.
- Verify: ffprobe shows H.264/AAC, faststart; files load at `http://localhost:5180/showcase/…`.

### Task 2: Shared pieces
- Create `components/ChapterHero.vue` (`label`, `title`, `lede`, optional `still`/`video`),
  `components/StudioShot.vue` (`file`, `alt`, `caption`, fallback), `components/HeroReel.vue`
  (loop muted; "Watch with sound" plays `meet-sergio.mp4` with controls; reduced motion → poster only).
- Styles appended to `style.css` under `/* Chapters */`.

### Task 3: Home
- Rewrite `HomePage.vue`: HeroReel → positioning → five chapter cards (`/the-studio`, `/characters-and-locations`,
  `/films-series-style`, `/the-crew`, `/the-lot`) → film strip (six stills → `/examples`) → install → footer.
- Test (`website-content.test.mjs`): order `Meet ${brand.name}` → chapters → `Your first render`; no `Not built yet`;
  all five chapter links present.

### Task 4: Five chapter pages
- `docs/the-studio.md` + `TheStudioPage.vue`: cut-editor film (MediaFrame-like), then a gallery of StudioShot.
- `docs/characters-and-locations.md` + `CharactersPage.vue`: ModelStrip, RigStrip, ShotFilm walk + meeting; locations.
- `docs/films-series-style.md` + `FilmsSeriesPage.vue`: three levels of a cut, TakeStrip (second 47), style templates.
- `docs/the-crew.md` + `CrewPage.vue`: the capabilities, with the score sting and code.
- `docs/the-lot.md` + `LotPage.vue`: renders (segments, machines), Git + S3 + media.lock.
- Tests: move the home's assertions about ModelStrip/RigStrip/ShotFilm/sting/Git-S3 to the pages that now hold them.

### Task 5: Navigation, footer, docs content
- `config.mts` nav: Films · Studio · Characters · Series · Crew · Lot · Docs · Install. Sidebar keeps Limits etc.
- Footer adds Limits/Compare in small type (already Limits).
- Update `how-it-works.md`, `guide.md`, `quick-start.md`, `collaboration.md`, `limits.md`, recipes `blender-scene`,
  `team-handoff`, `music-in-code`, for machines.json, remote Blender, ComfyUI workflows, generated music, styles.

### Task 6: Verify
- `npm run check`; `npm run build && npm run preview` + updated `tools/website-browser-smoke.mjs`; screenshots of
  each page at 1440 and 375 reviewed by eye. Commit per task.
