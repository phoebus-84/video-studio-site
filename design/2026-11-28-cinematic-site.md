# The site of a production house — design

Approved by the operator on 2026-11-28 (conversation). Not published: `design/` is outside `docs/`.

## Intent

The site reads like a film production house's, not an AI tool's. The home has too much on it: it should
open on a film, touch the best features briefly and well, and send people to a few separate, very good
pages. Copy leans towards where Sergio is going rather than what it lacks: no "Not built yet" boxes, no
"use something else", limits kept in the documentation, not on the showcase. Documentation keeps its look;
its content is brought up to date.

## Goals

- Home: **Meet Sergio** (the 2:19 film Sergio made of itself for the launch) as a full-bleed hero, then a
  short positioning line, one "chapter" per feature page, a strip of films, a short install call, footer.
- Five feature pages, few and beautiful, on the same dark screening ground as the home:
  1. **The Studio** (`/the-studio`) — the whole browser GUI. Centre: the 95 s cut-editor screen demo.
     Around it: screenshots of the other workspaces (library, film, storyboard, episode, narration, music,
     audio, style, review, render, agent).
  2. **Characters & Locations** (`/characters-and-locations`) — a character from one picture to two people
     in a place; a location made once (World Labs Atlas, PR #126) and filmed from any angle.
  3. **Films, Series & Style** (`/films-series-style`) — the film at three levels with its cut; the series
     whose twentieth episode matches its first; a look carried as a template.
  4. **The Crew** (`/the-crew`) — what Sergio shoots with: Blender, stock archives, Codex images, MiniMax
     video, Wan / Z-Image / FLUX through ComfyUI, Remotion, local voice, music as code.
  5. **The Lot** (`/the-lot`) — renders that redo only what changed, spread over your machines; Git for the
     text and S3 for the media: the studio is yours, in files.
- Navigation: Films · Studio · Characters · Series · Crew · Lot · Docs · Install. Limits, Compare, Retake
  stay in the documentation sidebar and footer, not the top nav.
- Documentation content: site-owned pages updated for what landed after 20 November (machines declared
  once, remote Blender, any ComfyUI workflow, generated music, style templates). The imported reference is
  already at sergio `3dee4dc` (= main); it is refreshed again only when new docs land on main.

## Non-goals / anti-goals

- No mock-ups of UI that does not exist: screenshots are of the real studio. Aspiration lives in the words.
- No invented numbers or results. Captions state what is real; headlines may point further.
- No redesign of the documentation pages.
- Not publishing media to a GitHub Release without the operator's word (outward-facing).
- The shorter, ultra-cinematic reel for the hero is a later, separate film. Meet Sergio holds the place.

## Constraints

- VitePress 1.6.4, Vue SFCs in `docs/.vitepress/theme/components`, one `style.css`. Existing tokens and
  fonts (Fraunces, Inter; `--screen`, `--screen-accent`…) are reused.
- Media stays out of Git (`docs/public/showcase/`, ignored). A clone without it must build with text
  fallbacks. New media: `docs/public/showcase/meet-sergio.{mp4,jpg}`, `cut-editor.{mp4,jpg}`,
  `docs/public/studio/*.jpg` (screenshots) — check what `.gitignore` covers and extend it.
- `npm run check` (tests, reference receipt, build with dead-link checking) must pass; the browser smoke
  test is updated to the new home.
- `/studio/*` is already the imported reference for the studio's packages: the GUI page is `/the-studio`.

## Approaches considered

1. **One long home, trimmed** — keep everything on the home, shorten each section. Rejected: still a
   tool's page; the operator asked for content off the home.
2. **Home + many feature pages (one per capability)** — ten thin pages. Rejected: "not many, but very
   beautiful".
3. **Home as a programme + five chapter pages (chosen).** Each chapter page is a single long-form,
   image-led page with a few strong sections; the home links to each with one image and one line.

## Decided by the operator

- Hero: Meet Sergio for now. The GUI page is about the whole interface; the editor video goes in it, with
  screenshots of other workspaces. Characters and locations (Atlas, imagined big). Then films, series,
  GitHub + S3, optimised renders, capabilities (Blender, stock, Codex, MiniMax, Wan, Remotion), style
  templating. Organisation left to the builder.

## Builder's calls

- Screenshots: run the web studio locally against the real library, dark theme, 1920×1080 captures via
  Playwright (same approach as `library/cut-editor-demo/production/recorder`).
- Atlas has never run live: the locations section uses real stills (Blender sets, the two-figure scene,
  Kowloon's room) and copy about the direction. Swap in real set renders when Atlas runs.
- Hero video: a web derivative of `library/meet-sergio/delivery/meet-sergio-1080p.mp4` (H.264, ≤1080p,
  faststart), autoplay muted loop of an opening stretch; "Watch with sound" plays the whole film.
- The existing showcase components (MediaFrame, TakeStrip, ModelStrip, RigStrip, ShotFilm) are reused on
  the chapter pages; the home's former sections move there, rewritten.
