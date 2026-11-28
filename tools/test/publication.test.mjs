import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { showcase } from '../../docs/showcase.mjs';
import { brand } from '../../docs/.vitepress/theme/brand.mjs';
const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');

test('public selection records soundtrack permission and pins every full download', async () => {
  const policy = JSON.parse(await read('data/public-media.json'));
  assert.equal('https://github.com/' + policy.repository, brand.siteRepository);
  assert.match(policy.previews.sha256, /^[a-f0-9]{64}$/);
  assert.deepEqual(Object.keys(policy.items).sort(), showcase.map(p => p.id).sort());
  const essay = policy.items['nothing-is-only-one-thing'];
  assert.equal(essay.preview, true);
  assert.match(essay.download.asset, /v006-full\.mp4$/);
  assert.equal(essay.soundtrack.license, 'CC BY-NC-SA');
  assert.equal(essay.soundtrack.version, null, 'Do not invent an unspecified licence version');
  assert.match(essay.soundtrack.permission, /operator confirmed permission/);
  assert.match(essay.soundtrack.scope, /Soundtrack only/);
  assert.equal(Object.values(policy.items).filter(item => item.download).length, 6);
  for (const [id, item] of Object.entries(policy.items)) {
    if (!item.download) continue;
    assert.equal(item.preview, true);
    assert.match(item.download.asset, /^[a-z0-9-]+\.mp4$/);
    assert.match(item.download.sha256, /^[a-f0-9]{64}$/);
    assert.ok(item.download.bytes > 0 && item.download.bytes < 2 ** 31);
    assert.ok(item.download.duration >= showcase.find(p => p.id === id).duration);
    assert.equal(item.download.hasAudio, showcase.find(p => p.id === id).hasAudio);
  }
  for (const [id, item] of Object.entries(policy.items)) {
    // A pending preview is never in the released archive, or the restore would refuse it as incomplete.
    if (item.pending) assert.ok(item.preview === false && !item.download && item.reason, id);
  }
  assert.ok(policy.items['ambient-kowloon'].download.duration >= 3600);
  assert.equal(policy.items.sonnet.download.asset, 'sonnet-full.mp4');
  assert.match(policy.items.sonnet.download.edition, /original sound/);
  assert.equal(policy.items.sonnet.soundtrack.license, 'CC BY 3.0');
  assert.equal(policy.items.sonnet.soundtrack.creator, '_ghost');
});

test('Pages deploy restores pinned media, uses the repository base and least-privilege deployment', async () => {
  const workflow = await read('.github/workflows/pages.yml');
  assert.match(workflow, /npm ci/);
  assert.match(workflow, /npm test/);
  assert.match(workflow, /npm run media:restore-public/);
  assert.ok(workflow.includes(`DOCS_BASE: /${brand.siteRepository.split('/').pop()}/`), 'the Pages path follows the repository');
  assert.match(workflow, /actions\/deploy-pages@v4/);
  const restore = await read('tools/restore-public-media.mjs');
  assert.match(restore, /createHash\('sha256'\)/);
  assert.match(restore, /Unexpected archive entry/);
  assert.match(restore, /rm\(output, \{ recursive: true, force: true \}\)/);
  assert.match(await read('.gitignore'), /\.site-media\//);
});

test('the released bundle carries the first page’s film, the editor demo and every loop a page asks for', async () => {
  const policy = JSON.parse(await read('data/public-media.json'));
  const files = new Set(policy.extras.files);
  for (const name of ['meet-sergio-full.mp4', 'meet-sergio-full.jpg', 'meet-sergio-full.vtt', 'meet-sergio-loop.mp4', 'cut-editor.mp4', 'cut-editor.jpg', 'cut-editor.vtt'])
    assert.ok(files.has(name), name);
  const { readdir } = await import('node:fs/promises');
  const dir = new URL('../../docs/.vitepress/theme/components/', import.meta.url);
  const sources = [await read('docs/.vitepress/theme/chapters.mjs'), ...await Promise.all((await readdir(dir)).map(f => readFile(new URL(f, dir), 'utf8')))];
  const asked = new Set(sources.flatMap(s => [...s.matchAll(/(?:\bclip: '([a-z-]+)'|[\s]clip="([a-z-]+)")/g)].map(m => m[1] || m[2])));
  assert.ok(asked.size >= 5);
  for (const clip of asked) assert.ok(files.has('clips/' + clip + '.mp4'), clip);
  for (const name of files) assert.match(name, /^(clips\/)?[a-z0-9-]+\.(mp4|jpg|vtt)$/);
  assert.ok(policy.extras.credits.includes('Kowloon'));
});
