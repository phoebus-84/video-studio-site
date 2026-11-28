# Sergio website

The English-language product website of Sergio, a video production studio your agent can run ([the application's repository](https://github.com/phoebus-84/sergio)): a first page that opens on a film, five chapters (the Studio, Characters & Locations, Films, Series & Style, the Crew, the Lot), eleven films in four sections with their receipts, recipes, limits, an honest comparison, the benchmark's specification and the technical reference.

**This is an independent Git project, not a studio workspace.** It needs Node 22+ and npm. Building it does not require the studio, a production library, FFmpeg, an agent, provider credentials or a sibling directory.

## Develop

```bash
npm ci
npm run dev             # local VitePress server
npm run check           # unit tests, reference receipts and static build
npm run preview         # serve the built site on port 4173
```

The output is `docs/.vitepress/dist/`. Source: https://github.com/phoebus-84/video-studio-site. Public site: https://phoebus-84.github.io/video-studio-site/.

Pushes to `main` deploy through `.github/workflows/pages.yml`. The workflow tests the source, restores only the checksum-pinned public preview bundle from GitHub Releases, builds for the Pages path set as `DOCS_BASE` in the workflow, and deploys the static output using GitHub Pages’ short-lived token. Pull requests only run checks; they do not deploy.

## Test in a browser

```bash
npx playwright install chromium
npm run build
npm run preview         # leave running in another terminal
npm run test:browser
```

Playwright is declared here, not borrowed from the studio. Restore the public preview bundle with `npm run media:restore-public` before the full browser test; a normal clone without that bundle builds with useful text fallbacks. `SITE_URL` overrides the test URL. Review captures remain ignored in `.impeccable/review/`.

## Selected films

`docs/showcase.mjs` and `tools/prepare-site-media.mjs` are the explicit selection, not a recursive export. Prepared excerpts have been moved here locally under `docs/public/showcase/`, which stays **out of Git**. Production originals remain wherever the operator keeps them.

To regenerate, explicitly provide both source roots:

```bash
SITE_TESTS_ROOT=/path/to/experiments \
SITE_LIBRARY_ROOT=/path/to/production-library \
npm run media:prepare -- --dry-run
# Use the same environment without --dry-run after checking the selection.
npm run media:check
npm run build
```

Preparation/checking requires FFmpeg and ffprobe. No uploads or paid generation occur. The local review bundle includes receipts that are not part of the public archive. The six films of the `showcase-v3` release have public excerpts and full-length download editions; the seven added on 28 November 2026 (Light Hours, Un piccolo riparo, Il soffione, Julius Caesar, La nuvola nel secchio, Meet Sergio, Nine Worlds) are prepared locally and await a release. The operator confirmed permission to publish the V006 soundtrack, identified as CC BY-NC-SA (version unspecified); retain its attribution, non-commercial and share-alike terms.

## Published media

`data/public-media.json` pins the public selection, release URLs, sizes, durations and SHA-256 hashes. Preview derivatives and full films remain outside Git. The gallery offers six full-length downloads from the `showcase-v3` GitHub Release, with a separate credits file:

- Lontano v03 and JaroMail pixel v4: 1080p, original audio; JaroMail retains embedded captions.
- Kowloon: the complete hour at 720p, original audio. The 3.4 GB original exceeds GitHub’s per-asset limit; the web derivative stays below 2 GB. Full soundtrack and embedded-footage attributions accompany it.
- Nothing Is Only One Thing V006: complete 1080p review candidate, original audio and embedded English/Italian captions. Music: Simio Sakrecoer, “Acid In My Lounge” — CC BY-NC-SA, version unspecified; publication permission confirmed by the operator. This soundtrack licence does not automatically license the whole film.
- Underwater: the complete 15-second silent study.
- Sonnet 18: the complete 54-second vertical film with the original English recital, music and effects, plus embedded English captions. Its excerpt also retains audio. Music: “Reverie (small theme)” by _ghost, CC BY 3.0; archive effects are declared CC0. Credits and links are in the gallery and release credits. The earlier silent derivative is superseded, not the source original.

To restore only public excerpts (no FFmpeg or production sources needed):

```bash
npm run media:restore-public
DOCS_BASE=/video-studio-site/ npm run build
DOCS_BASE=/video-studio-site/ npm run preview
SITE_URL=http://127.0.0.1:4173/video-studio-site/ npm run test:browser
```

The restore verifies the archive checksum and filename allowlist, and replaces the local preview folder so only the explicit public selection can enter a deployment. A build itself never fetches or refreshes media.

For a future media release, explicitly prepare the local excerpts, review the selection and rights, then stage derivatives:

```bash
SITE_TESTS_ROOT=/path/to/experiments \\
SITE_LIBRARY_ROOT=/path/to/production-library \\
npm run media:stage-public
```

This website utility reads only named sources, strips container metadata, checks complete duration and decoding, confirms source hashes are unchanged, and writes ignored `.site-media/` files plus updated receipts. It does **not** upload. Review the files and credits before explicitly uploading to a new GitHub Release and committing the matching policy. Do not silently replace existing release assets: the Pages workflow intentionally rejects checksum mismatches.

Public distribution is not production approval. V006 remains a review candidate even though the operator has permitted its website distribution. The initial public commit is a clean snapshot; pre-publication local history containing the removed internal review is not pushed.

## Technical reference snapshot

Technical documentation remains owned by the studio. This site commits an explicit snapshot, with source revision, file hashes and a local-edit flag in `data/studio-reference.json`. A regular build checks only those local files. It neither fetches nor executes studio code.

To refresh deliberately:

```bash
# In the chosen studio checkout first:
npm run docs:generate
# Then in THIS repository:
npm run reference:sync -- --from /path/to/the-application
npm run check
```

Review and commit the imported diff. The importer never changes the source checkout. Historical plans, module trackers, hidden caches, application code, private library files and secrets are not imported. Links to excluded historical material point to the pinned source on GitHub. Local modifications to an imported copy are refused rather than overwritten.

Homepage, gallery, recipes, collaboration, onboarding and maintenance pages belong here. Edit imported technical pages in their original repository, then refresh. See [website maintenance](docs/site-maintenance.md).

## The first-render recipe is a studio command

`npm run demo:render` and `tools/first-render.mjs` belong to the application's repository, where the compositor is installed. They are intentionally not dependencies or scripts of this website. Product-install commands shown on the site are for that repository, not this one.

## Dependencies and rights

Dependencies are locked in `package-lock.json`. Fraunces and Inter are self-hosted with their licence files in `docs/public/fonts/`. Run `npm audit` when updating dependencies; stable VitePress 1.6 currently carries upstream Vite/esbuild development-server advisories. Keep development servers private; do not serve untrusted projects or treat the development server as a production host. No unsupported major-version override is applied just to hide those advisories.

## Licence

The code and the text of this website are licensed under the GNU Affero
General Public License, version 3: see [`LICENSE`](LICENSE).

**The films, their stills and their music are not covered by that licence.**
Every film, excerpt, poster frame, caption file and soundtrack shown on the
site keeps its own credits and licence, listed with each film on the films
page and in the release's credits file. Some may be used only under
conditions (one soundtrack is CC BY-NC-SA). The preview media is not in this
repository.

The fonts keep their own licences, in `docs/public/fonts/`. The imported
technical reference under `docs/` is a snapshot of the application's
documentation and carries the application's licence.

## Where the name comes from

The product's name is one constant, `brand.name` in
`docs/.vitepress/theme/brand.mjs`. Site-owned Markdown writes it as
`%product%`; the navigation, titles, home page and footer read the constant.
The two GitHub addresses (the application's and this site's, with its Pages
path) stay as they are until the repositories move; they are in `brand.mjs`,
`data/public-media.json`, `tools/sync-reference.mjs`, the Pages workflow and
the commands of this README. Tool and package names (`pva_*`, `@av/*`,
`@studio/*`) are identifiers and are not renamed. The imported reference
takes the name from the application.
