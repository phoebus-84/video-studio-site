<script setup>
import { withBase } from 'vitepress';
import { data as films } from '../showcase.data';
import { brand } from '../brand.mjs';
import { chapters } from '../chapters.mjs';
import HeroReel from './HeroReel.vue';
import Frame from './Frame.vue';
import CopyCommand from './CopyCommand.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

const installation = `git clone ${brand.repository}.git ${brand.directory}\ncd ${brand.directory}\nmise install\nbun install\nnpm run compose -- --profile=studio\nnpm run doctor\nnpm run demo:render`;
</script>
<template>
  <div class="site-page home-page">
    <HeroReel />

    <section class="screen manifesto" aria-labelledby="manifesto-title">
      <div class="page-width manifesto-grid">
        <h2 id="manifesto-title">A production house<br><em>that fits in a terminal.</em></h2>
        <div>
          <p class="screen-lede">You say what you want to see. {{ brand.name }} writes it, casts it, shoots it, scores it and cuts it — and remembers all of it: the characters, the places, the formats, every take and every decision.</p>
          <p class="screen-lede">Nothing is a black box. Every shot, every cut and every sound is a file you can open, change and keep. You decide how much it decides.</p>
        </div>
      </div>
    </section>

    <section class="programme-chapters" aria-label="Five chapters">
      <a v-for="chapter in chapters" :key="chapter.slug" class="chapter-band" :href="withBase('/' + chapter.slug)">
        <Frame :still="chapter.still" :clip="chapter.clip" :alt="chapter.alt" />
        <span class="chapter-band-copy page-width">
          <span class="ch-kicker"><span>{{ chapter.number }}</span>{{ chapter.kicker }}</span>
          <strong>{{ chapter.title }}</strong>
          <span class="chapter-band-line">{{ chapter.line }}</span>
          <span class="text-link">Enter <ArrowIcon /></span>
        </span>
      </a>
    </section>

    <section id="films" class="screen made-with" aria-labelledby="films-title">
      <div class="page-width">
        <p class="screen-label">Made with {{ brand.name }}</p>
        <h2 id="films-title">Now showing.</h2>
        <ul class="film-strip">
          <li v-for="film in films.filter(f => f.featured)" :key="film.id">
            <a :href="withBase('/examples') + '#' + film.id">
              <img v-if="film.available" :src="withBase('/showcase/' + film.id + '.jpg')" :alt="film.visual" width="1280" height="720" loading="lazy" decoding="async">
              <span v-else class="film-still-missing">{{ film.title }}</span>
              <span class="film-strip-kind">{{ film.category }}</span>
              <strong>{{ film.title }}</strong>
            </a>
          </li>
        </ul>
        <a class="button on-dark" :href="withBase('/examples')">Every film, with its credits <ArrowIcon /></a>
      </div>
    </section>

    <section id="install" class="screen install" aria-labelledby="install-title">
      <div class="page-width install-grid">
        <div>
          <p class="screen-label">Open the studio</p>
          <h2 id="install-title">Your first render<br><em>needs no key.</em></h2>
          <p class="screen-lede">The last line renders six seconds of titles on your machine and checks the file. Then bring your agent — Claude Code or Pi — and tell it what to make.</p>
          <p class="install-needs">Needs Git, mise and FFmpeg. Open source: the tools are Apache-2.0, the studio AGPL-3.0.</p>
          <div class="install-links"><a class="button primary" :href="withBase('/quick-start')">Follow the quick start <ArrowIcon /></a><a class="text-link" :href="brand.repository">Read the code <ArrowIcon /></a></div>
        </div>
        <CopyCommand :command="installation" label="Install the studio" />
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
