import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { excerptCaptions, sources } from '../prepare-site-media.mjs';
import { showcase } from '../../docs/showcase.mjs';

test('captions are clipped and retimed to the exact excerpt; markup is escaped', () => {
  const srt = '1\n00:00:35,000 --> 00:00:39,000\nFirst & <line>\n\n2\n00:00:40,250 --> 00:00:45,000\nSecond line\n\n3\n00:00:50,000 --> 00:00:52,000\nOutside';
  assert.equal(excerptCaptions(srt, 37, 5), 'WEBVTT\n\n1\n00:00:00.000 --> 00:00:02.000\nFirst &amp; &lt;line&gt;\n\n2\n00:00:03.250 --> 00:00:05.000\nSecond line\n');
  assert.throws(() => excerptCaptions(srt, 60, 3), /No captions/);
  assert.throws(() => excerptCaptions(srt, -1, 2), /range/);
  assert.throws(() => excerptCaptions('1\nbad --> timing\ntext', 0, 2), /Malformed/);
});

test('the programme leads with the new films, keeps the exact versions, and every film on it has a section', async () => {
  const { programmes } = await import('../../docs/showcase.mjs');
  assert.deepEqual(showcase.filter(p => p.featured).map(p => p.id), ['light-hours', 'un-piccolo-riparo', 'giulio-cesare', 'la-nuvola-nel-secchio', 'lontano', 'ambient-kowloon']);
  const ids = new Set(programmes.map(p => p.id));
  for (const film of showcase) if (film.programme) assert.ok(ids.has(film.programme) && Number.isInteger(film.order), film.id);
  assert.deepEqual(showcase.filter(p => !p.programme).map(p => p.id).sort(), ['nothing-is-only-one-thing', 'underwater'], 'kept for the recipes that show them');
  for (const section of programmes) {
    const orders = showcase.filter(p => p.programme === section.id).map(p => p.order);
    assert.equal(new Set(orders).size, orders.length, section.id + ' orders are distinct');
  }
  assert.match(sources['meet-sergio'].captions, /meet-sergio\.en\.srt$/);
  assert.match(sources.lontano.path, /lontano-a-dicembre-v03\.mp4$/);
  assert.match(sources.jaromail.path, /jaromail-pixel-v4\.mp4$/);
  assert.match(sources['ambient-kowloon'].path, /final-1h-20261016-102835\.mp4$/);
  assert.ok(sources.jaromail.captions.endsWith('v4.srt'));
  const essay = showcase.find(p => p.id === 'nothing-is-only-one-thing');
  assert.ok(essay?.hasAudio && essay.narration && essay.transcript);
  assert.match(sources[essay.id].path, /output\/v006\/nothing-is-only-one-thing-v006\.mp4$/);
  assert.match(sources[essay.id].captions, /-v006\.en\.srt$/);
  assert.deepEqual([essay.start, essay.duration], [39, 31]);
  assert.match(essay.status, /not an approved release/);
  assert.match(essay.credit, /CC BY-NC-SA; licence version not specified/);
  assert.match(essay.credit, /operator confirmed permission/);
  assert.match(essay.credit, /not a blanket licence for the entire film/);
  assert.ok(!showcase.some(p => p.id === 'negative-space'));
});

test('collaboration is prominent and its guide distinguishes Git, media and authority', async () => {
  const home = await readFile(new URL('../../docs/.vitepress/theme/components/LotPage.vue', import.meta.url), 'utf8');
  const guide = await readFile(new URL('../../docs/collaboration.md', import.meta.url), 'utf8');
  for (const text of ['Git', 'S3', 'media.lock.jsonl', '/collaboration']) assert.ok(home.includes(text));
  for (const text of ['channel media push', 'channel media pull', '--verify', '--tier all', 'operator HMAC key', 'not a hosted real-time']) assert.ok(guide.includes(text));
});
