<script setup>
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import { data as media } from '../media.data';
import ChapterHero from './ChapterHero.vue';
import Screening from './Screening.vue';
import Frame from './Frame.vue';
import NextChapter from './NextChapter.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

// Screenshots of the real browser studio (tools/capture-studio.mjs), in the order a film is made.
const rooms = [
  { still: 'studio:board', title: 'The board', text: 'A film at a glance: its scenes in order, every shot with its length, its picture and whether it is current. Move a scene, add a shot, open the cut.',
    alt: 'The film board of Light Hours: a synopsis, then scenes with their shots as thumbnails, each marked current.' },
  { still: 'studio:shot', title: 'The shot', text: 'What it shows, its size, angle and movement, and its takes side by side. Choose one and it goes into the cut.',
    alt: 'A shot of Light Hours, Down the corridor: the rendered take, the shot’s description, size and angle, and its takes.' },
  { still: 'studio:storyboard', title: 'The storyboard', text: 'Every still of an episode, timed, before a frame of video is rendered. Approve the sheet and the render follows from it.',
    alt: 'The layout sheet of a poetry episode: rows of timed stills of a Shakespeare room with a guide character.' },
  { still: 'studio:narration', title: 'The voice', text: 'Every take of every line, the words aligned to the voice. Listen, compare, ask for a slower read.',
    alt: 'Narration takes of Sonnet 18: each line with a play button, its length, the voice it was made with and its aligned words.' },
  { still: 'studio:music', title: 'The score', text: 'Music written as code, played on the same engine it renders with, with the measurements of every render beside it.',
    alt: 'The music view of Light Hours: several Strudel pieces, each with a player and loudness readings by band.' },
  { still: 'studio:style', title: 'The look', text: 'A style in files: named colours with a picker, the values each part reads, and the work that saving would make stale.',
    alt: 'The style panel of a neon city scene: five named colours with swatches, then lens, camera and sound parameters.' },
  { still: 'studio:stages', title: 'The pipeline', text: 'Every stage, what it reads and what it feeds, every attempt kept — and what a rerun would touch, before it runs.',
    alt: 'The stages of Light Hours as a row of pills, with the development stage open and what rerunning it would make stale.' },
  { still: 'studio:render', title: 'The screening room', text: 'The finished film, with its captions and its quality report. The version it replaced is kept, not overwritten.',
    alt: 'The render view of Sonnet 18: a guide character in a gallery beside a portrait of Shakespeare, under the title Sonnet 18.' },
];
</script>
<template>
  <div class="site-page home-page chapter-page">
    <ChapterHero slug="the-studio">
      <template #title>The Studio.<br><em>A cutting room in your browser.</em></template>
      Your agent works in the terminal. Everything it makes lands here — the film, its scenes and shots, the takes, the voice, the score, the cut — laid out like a production office. Look at any of it, change any of it, and the agent picks up from what you did.
    </ChapterHero>

    <section class="screen" aria-labelledby="editor-title">
      <div class="page-width">
        <p class="screen-label">{{ brand.name }} — the cut editor</p>
        <h2 id="editor-title">A real editor.<br><em>Not a preview.</em></h2>
        <p class="screen-lede">Sources, monitor, timeline, inspector. Trim, split and snap; transitions; a grade built as a chain of effects; undo, redo, save. Compare two versions of the cut, then render only the part that changed. The same cut works at every level: the film, each scene, each shot.</p>
        <Screening class="ch-wide" file="cut-editor" still="studio:cut" :available="media.editor.film" :captions="media.editor.captions" length="1 min 35 s"
          label="A screen recording of the cut editor: a scene of Lontano, a dicembre trimmed, split, graded and compared, then partly rendered again." />
        <p class="take-caption">Recorded in the studio, on a scene of <a :href="withBase('/examples#lontano')">Lontano, a dicembre</a>: every key shown on screen was pressed.</p>
      </div>
    </section>

    <section class="screen" aria-labelledby="rooms-title">
      <div class="page-width">
        <p class="screen-label">Every room of the house</p>
        <h2 id="rooms-title">From the first page<br><em>to the last frame.</em></h2>
        <div class="rooms">
          <article v-for="room in rooms" :key="room.still" class="room">
            <Frame :still="room.still" :alt="room.alt" :width="1920" :height="1080" />
            <h3>{{ room.title }}</h3>
            <p>{{ room.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="screen" aria-labelledby="director-title">
      <div class="page-width ch-split">
        <div>
          <p class="screen-label">You stay the director</p>
          <h2 id="director-title">Automate only<br><em>what bores you.</em></h2>
        </div>
        <div>
          <p class="screen-lede">For every stage you choose who decides: {{ brand.name }}, or you. Let it write the script and keep the casting; let it make every shot and keep the final review. Change your mind halfway through a film.</p>
          <p class="screen-lede">Beside every view there is the conversation. Ask for what you want in a sentence, or point at what is wrong. Each view also offers the next sensible step — <i>render everything that is out of date</i>, <i>break this scene into shots</i> — as a single button.</p>
          <p class="screen-lede">And beside every piece of work, its history: where it came from, its versions, its logs, the comments on it.</p>
          <a class="text-link" :href="withBase('/running')">How the agent runs the studio <ArrowIcon /></a>
        </div>
      </div>
    </section>

    <NextChapter slug="the-studio" />
    <SiteFooter />
  </div>
</template>
