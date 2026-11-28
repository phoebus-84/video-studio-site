---
title: Website maintenance
description: Build this independent %product% website, refresh its explicit technical-reference snapshot and prepare selected preview media safely.
---
# Maintaining this website

The website has its own Git repository, dependency lockfile and test suite. It
is not a workspace of the production application. A build does not need an
agent, gateway, production library or neighbouring studio checkout.

## Run and build

Use Node 22+ and npm **in the website repository**:

```bash
npm ci
npm run dev
npm run check
npm run preview
```

`check` runs the website tests, verifies imported-reference hashes and builds
VitePress with internal-link checking. Output is `docs/.vitepress/dist/`.

The installation commands elsewhere on this site, including `demo:render`,
are for the **%product% application**, not this repository.

## Prepare selected previews

`docs/showcase.mjs` holds editorial metadata. `tools/prepare-site-media.mjs`
reads eleven explicitly selected originals. Nine are on the Films page,
in the sections and order `programmes` and each film's `programme` and `order`
give: Light Hours, Il soffione, Lontano v03; La nuvola nel secchio, JaroMail
pixel v4, Sonnet 18; Kowloon's one-hour film; Meet Sergio and Nine Worlds. Two more — Nothing Is Only One Thing V006 and the
underwater Blender study — have no programme and are shown only by the recipes
that name them. Selection is not production approval: none of the five films
added on 28 November 2026 has an approval on record yet.

The preview bundle in `docs/public/showcase/` is ignored by Git. A clone
without it still builds and shows deliberate text fallbacks with recipe links.
To prepare the bundle, install FFmpeg/ffprobe and provide source roots
explicitly—there is no default sibling checkout or implicit library scan:

```bash
SITE_TESTS_ROOT=/path/to/experiments \
SITE_LIBRARY_ROOT=/path/to/library \
npm run media:prepare -- --dry-run
```

Inspect the printed selection, then run the same command without `--dry-run`.
Finally:

```bash
npm run media:check
npm run build
```

The tool prepares bounded H.264 excerpts at no more than 1280×720, preserves
aspect ratio, strips embedded metadata and verifies full decoding, codecs,
dimensions and duration. Five films retain audio with short edge fades;
only the naturally silent Blender study has no audio. Narrated excerpts get retimed English
captions; instrumental excerpts get non-speech captions. Posters, credit files
and SHA-256 receipts accompany the videos. Originals are never overwritten.

For the published selection, run `npm run media:restore-public` instead of
supplying production sources. It verifies the SHA-256-pinned release archive,
checks the filename allowlist and replaces the preview folder. The
`showcase-v4` release carries an excerpt of every film in the selection, and
the extras named in the policy’s `extras` list (below). A film marked
`pending` is prepared locally but not released: the public site shows its
text fallback until a release carries it. The
public archive omits the local review receipts checked by `media:check`. Never make the whole
library a public folder.

::: warning Publication remains a separate decision
A local preview or a Git commit does not grant publication rights. Retain
soundtrack/footage credits and applicable licence terms. For Nothing Is Only
One Thing, the operator confirmed permission for public playback and full-film
downloads with “Acid In My Lounge” by Simio Sakrecoer, identified as **CC BY-NC-SA**.
The licence version has not been specified; do not invent a version or licence
URL. Retain attribution, non-commercial and share-alike terms, and identify
soundtrack edits. This licence applies to the soundtrack, not automatically to
the entire film. Distribution does not change V006’s review-candidate status.
Future selections, including silent excerpts, still require a rights check.
:::

## The hero film, the editor demo and the loops

Five more files live in `docs/public/showcase/`, out of Git like the previews,
and `theme/media.data.ts` says at build time which of them are present:

| File | What it is | Without it |
|---|---|---|
| `meet-sergio-full.mp4`, `.jpg`, `.vtt` | The 2 min 13 s film the studio made of itself, played with sound from the home | No “Watch the film” button |
| `meet-sergio-loop.mp4` | A silent 26-second reel of shots from films made with the studio, under the home’s title | The first still stays |
| `cut-editor.mp4`, `.jpg`, `.vtt` | The 95-second screen demo of the cut editor, on the Studio page | A screenshot of the cut, and a line saying the film is missing |
| `clips/<still>.mp4` | Silent loops that play over a chapter’s still | The still |

They are made from the library’s `meet-sergio` and `cut-editor-demo` films with
FFmpeg (H.264, faststart, loops without sound). The release carries each one
named in `extras.files` of `data/public-media.json`, and the restore refuses
any other; a file a page asks for but the release lacks falls back as above.
A loop never plays for a visitor who asked for reduced
motion. Meet Sergio carries NASA footage in the public domain and a CC0
keyboard recording (stu556, Freesound); its credits go with it in
`media-credits.txt`.

To retake the studio screenshots, run the studio and then, for example:

```bash
STUDIO_URL=http://localhost:5173/ node tools/capture-studio.mjs board.png '[{"click":"Light Hours"}]'
```

## Technical reference snapshot

Technical source documentation stays with the application. This repository
commits a selected snapshot so visitors can read it and builds can run offline
without a studio checkout. `data/studio-reference.json` records the source
revision, whether local edits were present, the component catalog, registered
command names and exact file hashes. Imported pages identify themselves.

Refresh deliberately, not as an install/build side effect:

```bash
# First, in the selected %product% checkout:
npm run docs:generate
# Then, in this website repository:
npm run reference:sync -- --from /path/to/the-application
npm run check
```

Review and commit the diff. The importer reads but does not execute or change
the application. It preserves edited local snapshot files by refusing to
replace them. Internal implementation reviews, planning archives, module trackers,
hidden caches, production media and application source are not copied. References
to excluded material go to the pinned upstream source instead. Previously imported
pages that are now excluded are removed only after their recorded hashes are checked.

To fix a technical claim, change its authoritative source first: schemas,
registrations, composition manifest and implementation—not a historical plan
or one library project. The import is explicit evidence of a particular
checkout, not a claim to follow the newest upstream commit automatically.

Named case studies belong to this website. The production repository's
library-name boundary check no longer needs to exempt marketing examples.

## Where to edit

| Surface | Website source |
|---|---|
| Homepage | `HomePage.vue`, the hero in `HeroReel.vue` |
| The five chapters | `theme/chapters.mjs` (order, titles, pictures); one page each: `TheStudioPage.vue`, `CharactersPage.vue`, `FilmsSeriesPage.vue`, `CrewPage.vue`, `LotPage.vue`; shared `ChapterHero.vue`, `NextChapter.vue`, `Frame.vue`, `Screening.vue` |
| Stills and studio screenshots | `docs/public/stills/` (frames from films made with the studio), `docs/public/studio/` (screenshots of the real browser studio, taken with `tools/capture-studio.mjs`) |
| Films and their receipts | `ExamplesPage.vue`, `FilmReceipt.vue` and `docs/showcase.mjs` |
| The product's name | `docs/.vitepress/theme/brand.mjs`; site-owned Markdown writes `%product%` |
| Limits, comparison, benchmark, licence | `docs/limits.md`, `docs/compare.md`, `docs/retake.md`, `docs/licence.md` |
| The six-second correction | `docs/correction-shown.md`, `TakeStrip.vue`, stills in `docs/public/proof/` |
| Recipes | `docs/recipes/` and the theme’s `recipes.mjs` |
| Collaboration / onboarding | `docs/collaboration.md`, `docs/quick-start.md` |
| Typography, colour and layout | `docs/.vitepress/theme/style.css` |
| Navigation and metadata | `docs/.vitepress/config.mts` |
| Media preparation | `tools/prepare-site-media.mjs` |
| Imported documentation, the changelog included | Original studio sources; then `reference:sync` |

Fraunces and Inter are self-hosted with their licences. No analytics, external
font requests or third-party video embeds are added.

## Browser checks

With a built site, local preview server and prepared media:

```bash
npx playwright install chromium
npm run test:browser
```

Playwright is a dependency of this repository. `SITE_URL` overrides the default
`http://127.0.0.1:4173/`. The test covers playback, captions, pause-on-switch,
retry, filters, searches, clipboard fallback, navigation, recipes, reduced
motion and 320/390px overflow. Results and screenshots stay ignored in
`.impeccable/review/`.

## Static hosting

The source is public, in [the website's repository](https://github.com/phoebus-84/video-studio-site).
The site is [hosted on GitHub Pages](https://phoebus-84.github.io/video-studio-site/).
Pushes to `main` run `.github/workflows/pages.yml`: install, test, explicitly
restore the public media archive, build for the Pages path, then deploy
only `docs/.vitepress/dist/`. Pull requests cannot deploy. Pages uses the
workflow's short-lived token, not a committed credential.

Full-length files are hosted separately in the `showcase-v4` GitHub Release,
not in Git or the Pages artifact. `data/public-media.json` pins their URLs,
sizes, durations and hashes. The gallery provides download buttons and a
credits/licences download. Lontano and JaroMail retain audio; the hour-long
Kowloon web edition is 720p to stay below GitHub’s 2 GB asset limit. Blender
is silent. Sonnet 18 retains its **original recital, music and effects** in both
the excerpt and complete film. Its declared music is “Reverie (small theme)”
by _ghost ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/),
[source](https://ccmixter.org/files/_ghost/25389)); archive effects are declared
CC0. Source-owned captions in `data/sonnet-18.en.srt` follow the source word
timings plus the final timeline’s 16/30-second audio offset. They are retimed
for the excerpt and embedded in the complete download. No audio is regenerated.
These are component licences, not a blanket licence for the entire film.
V006 has a sound-enabled excerpt with English captions
and a complete 1080p download retaining audio and embedded English/Italian
captions. Its soundtrack permission and CC BY-NC-SA attribution are recorded
in `data/public-media.json`, the gallery and the downloadable credits.

The explicit `media:stage-public` command prepares future release derivatives
from the named sources with both source-root variables set. It writes only
ignored `.site-media/` files and publication receipts; it never uploads.
Review rights, full-film credits and derivatives before uploading to a new
release and updating the pinned policy. Never overwrite an existing asset
silently; a changed preview checksum fails the deployment.

For a subdirectory:

```bash
npm run media:restore-public
DOCS_BASE=/video-studio-site/ npm run build
DOCS_BASE=/video-studio-site/ npm run preview
```

Verify extensionless routes, direct `.html` routes and media under that base.
Test a clean clone without media as well as the public media bundle. Never
publish the source library, local release staging or a development server.
