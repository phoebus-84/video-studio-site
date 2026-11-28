<script setup>
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import ChapterHero from './ChapterHero.vue';
import Frame from './Frame.vue';
import NextChapter from './NextChapter.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

// Each department: who does the work, and a picture it made for a film in the library.
const departments = [
  { dept: 'Sets & actors', who: 'Blender', still: 'street-meeting', clip: 'street-meeting',
    text: 'Editable 3D scenes built by script: sets, lights, rigged actors on their marks, rendered with Eevee or Cycles on whichever machine has Blender. You keep the scene file, not only the video.',
    alt: 'Two small figures in grey caps meet under a lamppost on a pale street.', link: '/recipes/blender-scene' },
  { dept: 'Motion', who: 'Wan · MiniMax', still: 'riparo-wide',
    text: 'A key frame brought to life with Wan 2.2 — on your own GPU through ComfyUI, or as a service — or a scene from a sentence and a photograph that speaks, with MiniMax H3.',
    alt: 'A small brass robot holds an umbrella over a single rose in a bed of red roses.', link: '/recipes/illustrated-story' },
  { dept: 'Pictures', who: 'Codex · fal · ComfyUI', still: 'hands',
    text: 'Key frames, character sheets and edits through your ChatGPT plan with Codex, per image through fal, or free on your own GPU with Z-Image and FLUX.2 — any workflow your ComfyUI server can run.',
    alt: 'A woodcut-style drawing of giant hands cupping a stone house, with many smaller hands reaching up.', link: '/recipes/illustrated-story' },
  { dept: 'Titles & graphics', who: 'Remotion', still: 'jaro-diagram',
    text: 'Frame-accurate titles, captions, diagrams and infographics, keyed to the measured time of each spoken word, from kits a whole series shares.',
    alt: 'The JaroMail title in orange on a starry sky, with three pixel characters.', link: '/recipes/software-explainer' },
  { dept: 'Worlds in code', who: 'three.js · code', still: 'blackhole',
    text: 'Places that are only code: a neon street flown through at night, a black hole seen from a ship’s window, an orbit in the manner of 1968.',
    alt: 'A black hole with a glowing ring, seen through the hexagonal window of a dark ship.', link: '/recipes/blender-scene' },
  { dept: 'The real world', who: 'Archives', still: 'archive-3',
    text: 'Footage, pictures, music and sound from Wikimedia Commons, NASA, Freesound, Poly Haven and more — each file arriving with its licence, its credit and the evidence for both.',
    alt: 'Archive footage: a Saturn rocket rising on a column of flame into a blue sky.', link: '/recipes/research-and-materials' },
];
</script>
<template>
  <div class="site-page home-page chapter-page">
    <ChapterHero slug="the-crew">
      <template #title>The Crew.<br><em>Everything it shoots with.</em></template>
      {{ brand.name }} is the producer. The crew is the best tool for each job — on your own machine where it can be, a service where it must — and every paid call goes on the budget before it is made.
    </ChapterHero>

    <section class="screen" aria-labelledby="departments-title">
      <div class="page-width">
        <p class="screen-label">Departments</p>
        <h2 id="departments-title">A hundred tools.<br><em>A thousand possibilities.</em></h2>
        <div class="departments">
          <article v-for="item in departments" :key="item.dept" class="department">
            <Frame :still="item.still" :clip="item.clip" :alt="item.alt" />
            <p class="department-who">{{ item.who }}</p>
            <h3>{{ item.dept }}</h3>
            <p>{{ item.text }}</p>
            <a class="text-link" :href="withBase(item.link)">See it made <ArrowIcon /></a>
          </article>
        </div>
      </div>
    </section>

    <section class="screen" aria-labelledby="voice-title">
      <div class="page-width ch-feature">
        <Frame still="studio:narration" :width="1920" :height="1080" alt="Narration takes in the studio: each line with its player, its voice and its aligned words." />
        <div>
          <p class="screen-label">Voice</p>
          <h2 id="voice-title">A voice from<br><em>a sentence.</em></h2>
          <p class="screen-lede">Describe a voice and it is made; clone one you have the right to use, and it is kept under that consent. Speech is synthesised on your own machine with Qwen3-TTS, on your GPU server, or with ElevenLabs — and every word comes back with its time, so pictures and captions land on it.</p>
        </div>
      </div>
    </section>

    <section class="screen score" aria-labelledby="score-title">
      <div class="page-width score-grid">
        <div>
          <p class="screen-label">Music</p>
          <h2 id="score-title">The score is<br><em>a text file.</em></h2>
          <p class="screen-lede">The composer writes in <a href="https://strudel.cc">Strudel</a> code, and your machine renders it, at no cost. A bed under a voice, a cue on a cut, a loop for an hour, a riser into a title. Each part has a name, so “the bass is too loud after the second chorus” is a change to one line. A cue can also be generated with a music model, licensed from an archive, or brought in.</p>
          <a class="text-link" :href="withBase('/recipes/music-in-code')">Write a score in code <ArrowIcon /></a>
        </div>
        <div>
          <pre class="score-code" aria-label="Three of the six parts of a five-second piece written as code"><code><i>// A logo sting: a one-second rising run into a chord that lands at 1.0 s.</i>
setcpm(120/4)
run:   n("0 2 4 7 9 11 14 16").scale("D4:major").fast(2).mask("1 0")
         .s("triangle").lpf(3000).decay(.12).sustain(.2).release(.1)
chord: n("[0,4,7,9,11]").scale("D3:major").struct("~ x")
         .s("supersaw").lpf(4000).attack(.005).decay(2).room(.5)
low:   note("d2").struct("~ x").s("sine").decay(1.8).gain(.42)
<i>// and three more: a whoosh, a thump, a bell.</i></code></pre>
          <figure class="score-play">
            <audio controls preload="none" :src="withBase('/proof/sting.mp3')">The five-second piece, as an MP3.</audio>
            <figcaption>That piece, rendered: five seconds, brought to −18 LUFS. The code says the chord lands at one second; the measurement puts the peak at 1.02 s.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <NextChapter slug="the-crew" />
    <SiteFooter />
  </div>
</template>
