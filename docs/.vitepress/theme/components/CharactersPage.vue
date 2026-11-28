<script setup>
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import ChapterHero from './ChapterHero.vue';
import Frame from './Frame.vue';
import ModelStrip from './ModelStrip.vue';
import RigStrip from './RigStrip.vue';
import ShotFilm from './ShotFilm.vue';
import NextChapter from './NextChapter.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

const cast = [
  { still: 'pastel-snow', title: 'Bruna', text: 'Oil pastel. One character sheet, then any scene: snow, sea, a lighthouse at dusk.', alt: 'A small bear in a red cap and a yellow scarf knocks at a snowy cottage door, drawn in oil pastel.' },
  { still: 'tobia-street', title: 'Tobia', text: 'Cut paper. One puppet, every episode of a series about the seasons.', alt: 'A paper-puppet man in a hat sweeps a city street while neighbours pass, in muted cut-paper colours.' },
  { still: 'riparo-close', title: 'Tic', text: 'A brass automaton who keeps a rose dry. Pictures first, then brought to life shot by shot.', alt: 'A small brass robot in a top hat among red roses.' },
  { still: 'jaro-diagram', title: 'The Dyne crew', text: 'Pixels. The same faces in every software film: same cast, same look, next week.', alt: 'Three pixel-art characters beneath the JaroMail logo on a starry indigo sky.' },
];
const places = [
  { still: 'kowloon', clip: 'kowloon', title: 'Kowloon, 1987', text: 'A room above the rain, for an hour.', alt: 'A warm room above a rainy city at night, neon through the windows.' },
  { still: 'ny1958', title: 'New York, 1958', text: 'The same window, another city, another decade.', alt: 'A 1950s living room at dusk with a television and a city through tall windows.' },
  { still: 'nebula', clip: 'nebula', title: 'Deep space', text: 'An observation deck that drifts for an hour past a nebula.', alt: 'A spaceship observation deck with a garden, before a vast purple nebula.' },
  { still: 'lh-corridor', title: 'The Little Bear', text: 'A ship built in Blender, walked from end to end.', alt: 'A figure in an amber suit walks down a white spaceship corridor.' },
  { still: 'neon', clip: 'neon', title: 'The neon city', text: 'A street that is only code, flown through at night.', alt: 'A canyon of buildings with pink and cyan neon signs reflected in a wet street.' },
  { still: 'rublev', title: 'The river', text: 'A homage, in black and white, from a balloon.', alt: 'A black-and-white aerial view of a winding river and a white church.' },
];
</script>
<template>
  <div class="site-page home-page chapter-page">
    <ChapterHero slug="characters-and-locations">
      <template #title>Characters &amp; Locations.<br><em>Who, and where.</em></template>
      A character is not a prompt you hope comes back the same. It is a record — who it is, and every form it takes — and it is the same file in every episode. A place is the same: scouted once, kept, and returned to.
    </ChapterHero>

    <section class="screen" aria-labelledby="cast-title">
      <div class="page-width">
        <p class="screen-label">It remembers</p>
        <h2 id="cast-title">Characters who<br><em>stay themselves.</em></h2>
        <p class="screen-lede">A drawing, a puppet, a pixel sprite, a 3D actor, a photograph, a voice and nothing else: a character takes any form, and each form is released in a folder that is never edited. A series casts it in a role and pins the release it wears, so episode twelve meets the same face as episode one.</p>
        <div class="gallery four">
          <Frame v-for="item in cast" :key="item.still" :still="item.still" :alt="item.alt"><b>{{ item.title }}.</b> {{ item.text }}</Frame>
        </div>
      </div>
    </section>

    <section class="screen" aria-labelledby="actor-title">
      <div class="page-width">
        <p class="screen-label">From one picture to a performance</p>
        <h2 id="actor-title">One picture in.<br><em>An actor out.</em></h2>
        <p class="screen-lede">A drawing becomes a model with its textures. The model is given a skeleton, posed and examined pose by pose. Then it moves — a walk from a catalogue, a motion carried over from another skeleton, or one asked for in a sentence — and it is filmed, by a camera you describe in a shot’s words.</p>
        <div class="ch-steps">
          <h3>A model, from one picture</h3>
          <ModelStrip />
          <p class="take-caption">Two minutes and twenty seconds from a single picture to a model with its textures, ready to be placed, turned and lit.</p>
          <h3>A skeleton, and the poses that test it</h3>
          <RigStrip show="poses" />
          <p class="take-caption">A skeleton in about twenty seconds, then seven known poses on your own machine, each measured for how far it pulls the surface out of shape. The rig that bends best is the one that plays the part.</p>
          <h3>Then it moves, and it is filmed</h3>
          <ShotFilm />
          <p class="take-caption">Three seconds of film from one request, rendered locally in about twenty seconds: three-quarter, the whole figure, the camera following. No script written by hand.</p>
        </div>
        <a class="text-link" :href="withBase('/recipes/create-a-character')">Give a series its cast <ArrowIcon /></a>
      </div>
    </section>

    <section class="screen" aria-labelledby="places-title">
      <div class="page-width">
        <p class="screen-label">It builds the world</p>
        <h2 id="places-title">Scout the location.<br><em>Dress the set.</em></h2>
        <p class="screen-lede">Every film has its places, and {{ brand.name }} keeps them: the same room in the first episode and the twelfth, the same corridor seen from its other end, the same street by day and by night.</p>
        <div class="gallery three">
          <Frame v-for="item in places" :key="item.still" :still="item.still" :clip="item.clip" :alt="item.alt"><b>{{ item.title }}.</b> {{ item.text }}</Frame>
        </div>
      </div>
    </section>

    <section class="screen atlas" aria-labelledby="atlas-title">
      <div class="page-width ch-split">
        <div>
          <p class="screen-label">A place, built once</p>
          <h2 id="atlas-title">Walk into<br><em>the picture.</em></h2>
        </div>
        <div>
          <p class="screen-lede">Give it a handful of pictures of a place. With World Labs Atlas, {{ brand.name }} works out where each camera stood and how deep everything is, builds the place in three dimensions — a Gaussian splat, then a mesh — and keeps it as the film’s set.</p>
          <p class="screen-lede">From then on every angle is taken from the same place, so it stops drifting between shots: the window stays where it was, the light falls the same way, the door is still on the left. Characters walk in on their marks, and the camera goes wherever the story needs it — a view from the doorway, a crane over the roofs, a path around the room.</p>
          <p class="screen-lede">A draft first, cheap and quick, to look at. The refined set only when you say so.</p>
        </div>
      </div>
      <div class="page-width ch-feature">
        <ShotFilm show="meeting" />
        <div>
          <h3>Put your actors on their marks.</h3>
          <p>One request names the set, who stands on which mark and what each does: walk to the lamp, wait, run over, turn, wave. Each walk takes the time its own steps say, and the camera comes nearer as they meet. Described, not scripted — ten seconds, rendered on your own machine.</p>
          <a class="text-link" :href="withBase('/recipes/create-a-character') + '#_9-put-two-of-them-in-a-place'">Put two of them in a place <ArrowIcon /></a>
        </div>
      </div>
    </section>

    <NextChapter slug="characters-and-locations" />
    <SiteFooter />
  </div>
</template>
