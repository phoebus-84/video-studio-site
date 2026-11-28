import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { showcase } from '../../docs/showcase.mjs';
import { brand } from '../../docs/.vitepress/theme/brand.mjs';
import { ownedPath } from '../sync-reference.mjs';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const component = name => read(`docs/.vitepress/theme/components/${name}.vue`);
const chapterPages = ['TheStudioPage', 'CharactersPage', 'FilmsSeriesPage', 'CrewPage', 'LotPage'];

test('what a visitor reads about a film is about the film, not about which file was selected', () => {
  // Version bookkeeping lives in sourceVersion, source and status; prose that says
  // "v03, not the earlier…" reads as noise to anyone who was not in the edit.
  const bookkeeping = /\bv\d{1,3}\b|\bV\d{3}\b|pointer|latest (?:candidate|delivery|render)|earlier (?:master|test)/i;
  for (const film of showcase) {
    for (const field of ['description', 'made', 'shows']) {
      assert.ok(film[field]?.length > 40, `${film.id}.${field}`);
      assert.doesNotMatch(film[field], bookkeeping, `${film.id}.${field}`);
    }
    assert.ok(film.sourceVersion && film.source, film.id + ' keeps its bookkeeping as data');
  }
});

test('a receipt states facts on record and never a figure nobody recorded', () => {
  for (const film of showcase) {
    assert.ok(film.receipt.length >= 3, film.id);
    for (const row of film.receipt) {
      assert.ok(row.label && row.value, film.id);
      // The studio measures neither; a row for them would be invented.
      assert.doesNotMatch(row.label, /human time|machine time|made by/i, film.id);
    }
    assert.equal(film.receipt[0].label, 'Length', film.id);
  }
  const spend = film => film.receipt.find(row => row.label === 'Paid generation')?.value;
  assert.match(spend(showcase.find(f => f.id === 'ambient-kowloon')), /\$1\.50 recorded in the episode’s journal/);
  assert.match(spend(showcase.find(f => f.id === 'nothing-is-only-one-thing')), /\$1\.60 recorded in the episode’s journal/);
});

test('the product is named in one place', async () => {
  assert.ok(brand.name && brand.descriptor && brand.repository.startsWith('https://github.com/'));
  const config = await read('docs/.vitepress/config.mts');
  assert.match(config, /title: brand\.name/);
  assert.match(config, /siteTitle: brand\.name/);
  const owned = ['docs/index.md', 'docs/examples.md', 'docs/the-studio.md', 'docs/characters-and-locations.md', 'docs/films-series-style.md', 'docs/the-crew.md', 'docs/the-lot.md', 'docs/quick-start.md', 'docs/how-it-works.md', 'docs/collaboration.md',
    'docs/limits.md', 'docs/compare.md', 'docs/retake.md', 'docs/licence.md', 'docs/correction-shown.md',
    ...(await readdir(new URL('../../docs/recipes/', import.meta.url))).map(file => 'docs/recipes/' + file)];
  for (const path of owned) {
    assert.equal(ownedPath(path), false, path + ' is the website’s own page');
    const text = await read(path);
    assert.doesNotMatch(text, new RegExp(`\\b${brand.name}\\b`), path + ' writes the name as %product%');
  }
  for (const path of ['HomePage.vue', 'HeroReel.vue', 'SiteFooter.vue', 'ExamplesPage.vue', 'RecipesPage.vue', ...chapterPages.map(name => name + '.vue')]) {
    const text = await read('docs/.vitepress/theme/components/' + path);
    assert.doesNotMatch(text, new RegExp(`>[^<{]*\\b${brand.name}\\b`), path + ' takes the name from brand.mjs');
  }
});

test('the first page opens on the film, then the five chapters, the films and the install', async () => {
  const home = await read('docs/.vitepress/theme/components/HomePage.vue');
  const hero = await component('HeroReel');
  assert.match(hero, /Meet <em>\{\{ brand\.name \}\}\.<\/em>/);
  assert.match(hero, /meet-sergio-loop\.mp4/);
  assert.match(hero, /muted loop playsinline/);
  assert.match(hero, /prefers-reduced-motion/);
  const order = ['<HeroReel />', 'A production house', 'v-for="chapter in chapters"', 'Now showing.', 'Your first render'];
  let at = -1;
  for (const phrase of order) {
    const next = home.indexOf(phrase, at + 1);
    assert.ok(next > at, phrase);
    at = next;
  }
  for (const page of ['HomePage', 'HeroReel', ...chapterPages]) {
    const text = await component(page);
    assert.doesNotMatch(text, /Not built yet|When you should use|something else\./, page);
    assert.doesNotMatch(text, /\b(?:revolutionary|magic|powerful|seamless|effortless)\b/i, page);
    assert.doesNotMatch(text, /npx create-|first-video/, page);
  }
});

test('five chapters, each a page with its picture, in the navigation and linked from the first page', async () => {
  const { chapters, nextChapter } = await import('../../docs/.vitepress/theme/chapters.mjs');
  assert.deepEqual(chapters.map(c => c.slug), ['the-studio', 'characters-and-locations', 'films-series-style', 'the-crew', 'the-lot']);
  const config = await read('docs/.vitepress/config.mts');
  const theme = await read('docs/.vitepress/theme/index.ts');
  for (const [index, chapter] of chapters.entries()) {
    const page = await read(`docs/${chapter.slug}.md`);
    const name = chapterPages[index];
    assert.match(page, new RegExp(`<${name} />`), chapter.slug);
    assert.match(theme, new RegExp(`app\\.component\\('${name}', ${name}\\)`), name);
    assert.ok(config.includes(`link: "/${chapter.slug}"`), chapter.slug + ' is in the navigation');
    assert.match(await component(name), new RegExp(`<NextChapter slug="${chapter.slug}" />`), name);
    const [kind, file] = chapter.still.includes(':') ? chapter.still.split(':') : ['stills', chapter.still];
    await read(`docs/public/${kind}/${file}.jpg`);
    assert.ok(chapter.alt.length > 20, chapter.slug + ' describes its picture');
  }
  assert.equal(nextChapter('the-lot').slug, 'the-studio');
  assert.doesNotMatch(config, /\{ text: "Limits", link: "\/limits" \},\n\s+\{ text: "Changelog"/, 'limits live in the documentation, not the top navigation');
});

test('every picture a chapter names is committed, and every film it plays has a still to fall back on', async () => {
  const names = new Set();
  for (const page of ['HomePage', ...chapterPages]) {
    const text = await component(page);
    for (const [, a, b] of text.matchAll(/\bstill: '([a-z0-9:-]+)'|(?<!:)\bstill="([a-z0-9:-]+)"/g)) names.add(a ?? b);
  }
  assert.ok(names.size > 20, 'found the pictures');
  for (const still of names) {
    const [kind, file] = still.includes(':') ? still.split(':') : ['stills', still];
    await read(`docs/public/${kind}/${file}.jpg`);
  }
  const frame = await component('Frame');
  assert.match(frame, /media\.clips\.includes\(props\.clip\)/, 'a loop plays only where the build has it');
  assert.match(frame, /prefers-reduced-motion/);
  const screening = await component('Screening');
  assert.match(screening, /This build does not include the film\./);
});

test('the benchmark page is a specification and the comparison is dated and sourced', async () => {
  const retake = await read('docs/retake.md');
  assert.match(retake, /Nothing on this page is a result/);
  assert.match(retake, /does not exist yet/);
  assert.doesNotMatch(retake, /\d+(?:\.\d+)?\s?%\s+(?:better|faster|cheaper)|we measured/i);
  const compare = await read('docs/compare.md');
  assert.match(compare, /16 November 2026/);
  for (const source of ['github.com/OpenMontageInc/OpenMontage', 'github.com/TensaikunYT/Videohub', 'github.com/invideoio/cli', 'github.com/higgsfield-ai/skills']) {
    assert.ok(compare.includes(source), source);
  }
  assert.match(compare, /vendor’s claims|vendor's claims/);
  assert.match(compare, /specified and not run/);
  const limits = await read('docs/limits.md');
  for (const text of ['It is not unattended', 'Receipts are assembled by hand', 'Nothing is measured yet', 'Remotion is not free software']) {
    assert.ok(limits.includes(text), text);
  }
});

test('the site is licensed, and its licence does not reach the films', async () => {
  assert.match(await read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3/);
  const page = await read('docs/licence.md');
  assert.match(page, /films, their stills and their music are not covered/);
  assert.match(await read('README.md'), /films, their stills and their music are not covered/);
  assert.match(await read('docs/.vitepress/theme/components/SiteFooter.vue'), /films, their stills and their music are not covered/);
});

test('recipes name real tools and say where they go wrong', async () => {
  const receipt = JSON.parse(await read('data/studio-reference.json'));
  const running = await read('docs/running.md');
  const changelog = await read('docs/changelog.md');
  const files = (await readdir(new URL('../../docs/recipes/', import.meta.url))).filter(file => file !== 'index.md' && file !== 'poetry-lesson.md');
  for (const file of files) {
    const text = await read('docs/recipes/' + file);
    assert.match(text, /^\*\*You end with:\*\*/m, file);
    assert.match(text, /^## Where it goes wrong$/m, file);
    for (const [tool] of text.matchAll(/\bpva_[a-z0-9_]+/g)) {
      assert.ok(running.includes(tool) || changelog.includes(tool) || receipt.gatewayTools.includes(tool), `${file}: ${tool} is not a tool of the imported reference`);
    }
  }
});

test('a generated 3D model is shown with the skeleton it can be given, the motion it plays and the shot it is filmed in', async () => {
  const page = await component('CharactersPage');
  assert.match(page, /<ModelStrip \/>/);
  assert.match(page, /<RigStrip show="poses" \/>/);
  assert.match(page, /Then it moves, and it is filmed/);
  assert.match(page, /<ShotFilm \/>/);
  assert.match(page, /<ShotFilm show="meeting" \/>/);
  assert.match(page, /World Labs Atlas/);
  const recipe = await read('docs/recipes/create-a-character.md');
  assert.match(recipe, /pva_generate_model/);
  assert.match(recipe, /No skeleton, no motion/);
  assert.match(recipe, /quad: true, faceLimit: 20000/);
  for (const figure of ['1,434,958 triangles', '18,889 quads', '28,986 triangles', '$0.30', '$0.35', '$0.20']) assert.ok(recipe.includes(figure), figure);
  // The rig: both tools, the six runs with their figures, and what is still missing.
  for (const tool of ['pva_rig_model', 'pva_rig_sheet']) assert.ok(recipe.includes(tool), tool);
  for (const show of ['poses', 'drawn', 'walk', 'wave']) assert.ok(recipe.includes(`<RigStrip show="${show}" />`), show);
  for (const figure of ['| 810 | 685 | 27 | 19 | 40 | 16 |', '| 3 | 1 | 0 | 0 | 40 | 0 |', '| 19 | 2 | 4 | 9 | 1 | 0 |', 'tear at most 26', '$1.40']) assert.ok(recipe.includes(figure), figure);
  assert.match(recipe, /All\s+six passed the examination at rest/);
  // Motion and the shot: the four tools, what the real runs gave, and what is still missing.
  for (const tool of ['pva_stock_clips', 'pva_retarget_clip', 'pva_generate_motion', 'pva_rig_shot', 'pva_release_model', 'pva_stage_shot']) assert.ok(recipe.includes(tool), tool);
  // The release and the scene: what the real runs gave.
  for (const figure of ['79 milliseconds', '0.95 metres tall', '5.96 seconds here, 0.83 m/s', '89% of the shot']) assert.ok(recipe.includes(figure), figure);
  // A player stands between clips, and a hand in a head is found, with what the real run measured.
  for (const figure of ['A player with nothing to do stands', '10.7 cm into his head', '8.9% of his height']) assert.ok(recipe.includes(figure), figure);
  assert.doesNotMatch(recipe, /A hand through the head, a body that sinks|They are not measured\./);
  assert.match(recipe, /<ShotFilm show="meeting" \/>/);
  assert.match(recipe, /Nobody touches anything/);
  assert.doesNotMatch(recipe, /Releasing a rig takes more than one step|It does not build a set/);
  for (const figure of ['113 clips', '$0.08', '$0.28', '3.08\nseconds of film', 'byte for byte']) assert.ok(recipe.includes(figure), figure);
  assert.match(recipe, /The wave came\. In those six moments no bow can be seen/);
  assert.match(recipe, /<ShotFilm \/>/);
  assert.match(recipe, /one character on an empty stage/);
  assert.match(recipe, /It does not animate by hand/);
  assert.match(recipe, /A generated rig has no face/);
  assert.doesNotMatch(recipe, /no clip chosen by name|It is the only\s+motion there is|textures are untried/);
  const limits = await read('docs/limits.md');
  assert.match(limits, /A generated character has no face, and touches nothing/);
  assert.match(limits, /no contact between a body and the set/);
  assert.doesNotMatch(limits, /barely moves|no motion from\s+words|Whether\s+a model's textures come back intact|acts alone|A release in one step/);
  assert.doesNotMatch(limits, /Rigging and motion are named in the design and not built/);
  assert.doesNotMatch(limits, /returns to the pose it was rigged in|It needs a standing clip|and\s+nothing corrects it/);
  assert.match(limits, /nothing keeps the hand out/);
  const strip = await read('docs/.vitepress/theme/components/RigStrip.vue');
  for (const [, file] of strip.matchAll(/file: '([a-z]+(?:-[a-z]+)*)'/g)) await read(`docs/public/proof/${file}.jpg`);
  for (const moment of [0, 1, 2, 3, 4, 5]) await read(`docs/public/proof/walk-${moment}.jpg`);
  for (const moment of [0, 1, 2, 3]) await read(`docs/public/proof/motion-wave-${moment}.jpg`);
  const shot = await read('docs/.vitepress/theme/components/ShotFilm.vue');
  assert.match(shot, /withBase\('\/proof\/' \+ film\.file \+ '\.mp4'\)/);
  for (const [, file] of shot.matchAll(/file: '([a-z]+(?:-[a-z]+)*)'/g)) for (const kind of ['mp4', 'jpg']) await read(`docs/public/proof/${file}.${kind}`);
  assert.equal([...shot.matchAll(/file: '/g)].length, 2);
});

test('music written as code is shown with a piece, its measurements and what nobody has judged', async () => {
  const page = await component('CrewPage');
  assert.match(page, /The score is<br><em>a text file/);
  assert.match(page, /\/proof\/sting\.mp3/);
  assert.match(page, /Strudel/);
  await read('docs/public/proof/sting.mp3');
  const recipe = await read('docs/recipes/music-in-code.md');
  for (const tool of ['pva_music_check', 'pva_music_render', 'pva_music']) assert.ok(recipe.includes(tool), tool);
  // The site is served under a base path: a player written into Markdown with a root address plays nothing.
  assert.match(recipe, /<ScoreAudio \/>/);
  assert.match(await read('docs/.vitepress/theme/components/ScoreAudio.vue'), /withBase\('\/proof\/sting\.mp3'\)/);
  assert.match(await read('docs/how-it-works.md'), /writes them as code\]\(\.\/recipes\/music-in-code\)/);
  for (const figure of ['-18.0 LUFS', 'peak -3.0 dBFS at 1.02 s', '18 events']) assert.ok(recipe.includes(figure), figure);
  assert.match(recipe, /Nobody has judged the music/);
  assert.match(recipe, /no piano, no drum kit/i);
  assert.match(recipe, /AGPL-3\.0-or-later/);
  const limits = await read('docs/limits.md');
  assert.match(limits, /Music is written by something that cannot hear/);
});

test('no site-owned page names a media file from the root: the site is served under a base path', async () => {
  const pages = [
    ...(await readdir(new URL('../../docs/', import.meta.url))).filter(file => file.endsWith('.md')).map(file => `docs/${file}`),
    ...(await readdir(new URL('../../docs/recipes/', import.meta.url))).filter(file => file.endsWith('.md')).map(file => `docs/recipes/${file}`),
  ];
  assert.ok(pages.length > 20);
  for (const file of pages) assert.doesNotMatch(await read(file), /<(?:audio|video|source|img)\b[^>]*\s(?:src|poster)="\//, file);
});

test('what changed is in the documentation and the footer, and points at the imported changelog', async () => {
  assert.match(await component('SiteFooter'), /withBase\('\/changelog'\)/);
  assert.match(await read('docs/.vitepress/config.mts'), /\{ text: "Changelog", link: "\/changelog" \}/);
  const changelog = await read('docs/changelog.md');
  for (const entry of ['Music written as code', 'A skeleton for a 3D model', 'A rig posed and looked at', 'Motion for a rig', 'A rigged character, filmed', 'released as a character\'s form in one step', 'Characters in one picture, and in a place', 'Style templates', 'Your other machines, declared once', 'Any ComfyUI workflow']) assert.ok(changelog.includes(entry), entry);
});

test('the old name is gone from every tracked file, the imported reference included, outside the GitHub addresses that have to work', async () => {
  const { execFileSync } = await import('node:child_process');
  const root = new URL('../../', import.meta.url);
  let lines = [];
  try {
    lines = execFileSync('git', ['grep', '-I', '-i', '-n', '-E', 'video[ _-]?studio'], { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }).trim().split('\n');
  } catch (error) {
    if (error.status !== 1) throw error; // 1: nothing found
  }
  // Where the repositories are today: the application's, this site's, and its Pages path.
  const literal = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const site = brand.siteRepository.replace('https://', '');
  const application = brand.repository.replace('https://', '');
  const [owner, name] = site.split('/').slice(1);
  const addresses = new RegExp([site, application, `${owner}.github.io/${name}`, `${owner}/${name}`, `/${name}/`].map(literal).join('|'), 'g');
  const left = lines.filter(Boolean).filter(line => {
    const [path] = line.split(':');
    return /video[ _-]?studio/i.test(line.slice(line.indexOf(':', path.length + 1) + 1).replace(addresses, ''));
  });
  assert.deepEqual(left, []);
});
