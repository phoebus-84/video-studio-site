<script setup>
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import ChapterHero from './ChapterHero.vue';
import Frame from './Frame.vue';
import TakeStrip from './TakeStrip.vue';
import NextChapter from './NextChapter.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

const series = [
  { still: 'tyger', clip: 'tyger', title: 'Poems in a museum', text: 'One host, one gallery, a new poem every week — in English and Italian, long and short.', alt: 'A guide stands in a gallery under a projected painting of a winged figure seizing fire.' },
  { still: 'poe', title: 'The poet’s room', text: 'An author series: the same hall, the same host, a new writer’s life each time.', alt: 'A guide in a museum hall beside a framed picture captioned with a debt of two thousand dollars.' },
  { still: 'dyne-screen', title: 'Software, explained', text: 'Pixel characters walk through free software, one program at a time.', alt: 'A pixel-art character beside a large window showing a desktop application.' },
  { still: 'tobia-ep1', title: 'The seasons', text: 'A cut-paper puppet and his city, episode after episode.', alt: 'A paper-puppet man at a station platform with passengers and a dandelion.' },
  { still: 'vapor-sr', title: 'Space sessions', text: 'An hour of music in a ship’s lounge, one film for each record.', alt: 'A skeleton astronaut relaxes in a hammock inside a neon-lit spaceship lounge.' },
  { still: 'ozy', title: 'Long readings', text: 'A poem read in full, line by line, in the room where it lives.', alt: 'A desert sunset with a ruined statue’s legs, beside a guide in a gallery.' },
];
const styles = [
  ['st-woodblock', 'Woodblock print', 'A great wave in a woodblock print.'],
  ['st-riso', 'Risograph', 'Pink hills and a yellow sun in risograph print.'],
  ['st-flat', 'Flat minimal', 'A boat on a still green sea, flat and minimal.'],
  ['st-pastel', 'Oil pastel', 'A sea at night in oil pastel.'],
  ['st-cutpaper', 'Cut paper', 'A town of cut-paper roofs under a dusk sky.'],
  ['st-storybook', 'Storybook cel', 'A fox leaping in a moonlit meadow, painted like a storybook.'],
  ['st-neon', 'Neon city', 'Dark towers with lit windows at night.'],
  ['st-chalk', 'Chalkboard explainer', 'A chalkboard diagram of a palette and its values.'],
];
</script>
<template>
  <div class="site-page home-page chapter-page">
    <ChapterHero slug="films-series-style">
      <template #title>Films, Series &amp; Style.<br><em>One film, or a hundred.</em></template>
      A short film made with the care of a feature. A series whose fiftieth episode is made as carefully as its first. And a look you can name, change and carry from one to the other.
    </ChapterHero>

    <section class="screen" aria-labelledby="film-title">
      <div class="page-width ch-feature reverse">
        <Frame still="lh-coast" alt="A coastline at night with a road of small lights curving along the shore." />
        <div>
          <p class="screen-label">Make a film</p>
          <h2 id="film-title">Scene by scene.<br><em>Shot by shot.</em></h2>
          <p class="screen-lede">A treatment, a bible, a screenplay; a breakdown into scenes and shots; a cast and its places; pictures, motion, voice and score; then the cut. A film is made at three levels — the film, each scene, each shot — and each level has its own cut and its own render.</p>
          <a class="text-link" :href="withBase('/recipes/existing-media')">A film from the footage you have <ArrowIcon /></a>
        </div>
      </div>
    </section>

    <section class="screen" aria-labelledby="take-title">
      <div class="page-width">
        <p class="screen-label">The second take</p>
        <h2 id="take-title">Change one shot.<br><em>Keep the film.</em></h2>
        <p class="screen-lede">It knows what depends on what. Change a line and the stages downstream are marked stale; the rerun is planned before anything is spent. Picture is cached by the second, so only the part you changed is made again — and the old and new renders are compared frame by frame to show that nothing else moved.</p>
        <TakeStrip />
        <p class="take-caption">A six-second film rendered twice with one title changed: two seconds were rendered again, and the 96 frames of the other four are identical in both takes. <a :href="withBase('/correction-shown')">Run it yourself</a></p>
      </div>
    </section>

    <section class="screen" aria-labelledby="series-title">
      <div class="page-width">
        <p class="screen-label">It scales</p>
        <h2 id="series-title">Build a format once.<br><em>Then make fifty.</em></h2>
        <p class="screen-lede">A series is a format with its rules pinned: a template, a kit of titles and graphics, a validator. An episode is a data file checked against it, so episode fifty goes through the same code as episode one — the same cast, the same voice, the same look, the same standard.</p>
        <div class="gallery three">
          <Frame v-for="item in series" :key="item.still" :still="item.still" :clip="item.clip" :alt="item.alt"><b>{{ item.title }}.</b> {{ item.text }}</Frame>
        </div>
        <a class="text-link" :href="withBase('/recipes/repeatable-series')">A format worth repeating <ArrowIcon /></a>
      </div>
    </section>

    <section class="screen" aria-labelledby="style-title">
      <div class="page-width">
        <p class="screen-label">Any style</p>
        <h2 id="style-title">Name the look.<br><em>Keep it.</em></h2>
        <p class="screen-lede">Nine ready-made styles come with the studio, and your own sit beside them. A style is a brief whose every value lives in a file: a palette of named colours, the lens, the camera, the sound. Ask for “the risograph look” for a whole channel, or for one scene in a different light. Change a colour, and {{ brand.name }} knows every shot that read it.</p>
        <div class="gallery four styles">
          <Frame v-for="[still, title, alt] in styles" :key="still" :still="still" :clip="still === 'st-woodblock' ? 'st-woodblock' : ''" :alt="alt"><b>{{ title }}</b></Frame>
        </div>
        <a class="text-link" :href="withBase('/recipes/make-it-in-a-style')">Make it in a style <ArrowIcon /></a>
      </div>
    </section>

    <NextChapter slug="films-series-style" />
    <SiteFooter />
  </div>
</template>
