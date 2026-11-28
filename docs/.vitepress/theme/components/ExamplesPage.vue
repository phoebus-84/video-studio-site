<script setup>
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { data as films } from '../showcase.data';
import { brand } from '../brand.mjs';
import { programmes } from '../../../showcase.mjs';
import MediaFrame from './MediaFrame.vue';
import FilmReceipt from './FilmReceipt.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

// The programme: only the films given a `programme` are shown, in the programme's order. Others stay in the
// data for the recipes that show them.
const sections = computed(() => programmes
  .map(section => ({ ...section, films: films.filter(film => film.programme === section.id).sort((a, b) => a.order - b.order) }))
  .filter(section => section.films.length));
const lead = computed(() => sections.value[0]?.films[0]);
const count = computed(() => sections.value.reduce((n, section) => n + section.films.length, 0));
</script>
<template>
  <div class="site-page home-page films-page">
    <header class="films-hero">
      <div class="films-hero-picture">
        <img v-if="lead?.available" :src="withBase('/showcase/' + lead.id + '.jpg')" alt="" width="1280" height="720" fetchpriority="high">
        <img v-else :src="withBase('/stills/lh-console.jpg')" alt="" width="1440" height="810">
      </div>
      <div class="films-hero-copy page-width">
        <p class="ch-kicker"><span>{{ count }}</span>Now showing</p>
        <h1>Films.<br><em>Made with {{ brand.name }}.</em></h1>
        <p class="ch-lede">Short films, series, an hour of rain, and the studio’s own trailers. Every one of them written, cast, shot, scored and cut in conversation — each with what it was made from, what it cost where a cost was recorded, and whose work is in it.</p>
        <nav class="films-index" aria-label="Sections of the programme">
          <a v-for="section in sections" :key="section.id" :href="'#' + section.id">{{ section.label }} <small>{{ section.films.length }}</small></a>
        </nav>
      </div>
    </header>

    <section v-for="section in sections" :id="section.id" :key="section.id" class="screen films-section" :aria-labelledby="section.id + '-title'">
      <div class="page-width">
        <p class="screen-label">{{ section.label }}</p>
        <h2 :id="section.id + '-title'">{{ section.title }}<br><em>{{ section.line }}</em></h2>
        <article v-for="project in section.films" :id="project.id" :key="project.id" class="project-feature">
          <MediaFrame :item="project" />
          <div class="project-story">
            <p class="project-format">{{ project.category }} · {{ project.sourceDuration }}</p>
            <h3>{{ project.title }}</h3>
            <p class="project-logline">{{ project.description }}</p>
            <p v-if="project.status" class="project-status">{{ project.status }}</p>
            <dl>
              <dt>How it was made</dt><dd>{{ project.made }}</dd>
              <dt>What it shows</dt><dd>{{ project.shows }}</dd>
              <template v-if="project.hasAudio"><dt>Sound</dt><dd>{{ project.audioDescription }}</dd></template>
            </dl>
            <h4 class="receipt-title">Receipt</h4>
            <FilmReceipt :film="project" />
            <div v-if="project.download" class="project-download">
              <a class="button on-dark" :href="project.download.url" :aria-label="project.download.label + ': ' + project.title" download>{{ project.download.label }} <ArrowIcon /></a>
              <p>{{ project.download.edition }} · {{ Math.ceil(project.download.bytes / 1000000) }} MB</p>
              <a :href="project.download.creditsUrl">Download credits &amp; licences</a>
            </div>
            <p v-if="project.publicationNote" class="publication-note">{{ project.publicationNote }}</p>
            <a class="text-link" :href="withBase(project.recipe)">How a film like this is made <ArrowIcon /></a>
            <details v-if="project.transcript"><summary>{{ project.narration ? 'Read the excerpt transcript' : 'Audio & visual description' }}</summary><p>{{ project.visual }}</p><p>{{ project.transcript }}</p></details>
            <details>
              <summary>Source &amp; credits</summary>
              <p>{{ project.sourceVersion }} · {{ project.source }}</p><p>{{ project.credit }}</p>
              <ul v-if="project.credits" class="source-credits"><li v-for="credit in project.credits" :key="credit.url"><a :href="credit.url">{{ credit.title }}</a> — <a :href="credit.licenseUrl">{{ credit.license }}</a></li></ul>
              <a v-if="project.creditUrl" :href="project.creditUrl">Source / technique reference</a>
              <p>Excerpt starts at {{ project.start }} seconds. Web compression{{ project.hasAudio ? ' and short audio edge fades' : '; original audio omitted' }}. Source productions are unchanged.</p>
            </details>
          </div>
        </article>
      </div>
    </section>

    <section class="screen" aria-labelledby="receipt-note">
      <div class="page-width editorial-note">
        <h2 id="receipt-note">What a receipt is.</h2>
        <p>A row is a fact read from the film’s files, its credits or its journal. A number nobody recorded is left out. The films, their stills and their music are not covered by this site’s licence: each keeps the credits and licence listed with it.</p>
        <a :href="withBase('/site-maintenance')">How preview media is prepared</a>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
