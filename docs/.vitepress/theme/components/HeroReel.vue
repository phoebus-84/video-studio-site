<script setup>
// The first screen: a silent reel of shots from films made with the studio plays under the title, and
// "Watch the film" plays the film the studio made of itself, with sound and captions, in the same place.
import { nextTick, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import { data as media } from '../media.data';
import ArrowIcon from './ArrowIcon.vue';

const watching = ref(false);
const motion = ref(false);
const film = ref(null);
onMounted(() => { motion.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches; });

async function watch() {
  watching.value = true;
  await nextTick();
  film.value?.focus();
  try { await film.value?.play(); } catch { /* the controls are there */ }
}
function close() {
  film.value?.pause();
  watching.value = false;
}
</script>
<template>
  <section class="hero" :class="{ watching }" aria-label="Meet the studio">
    <div class="hero-picture">
      <img :src="withBase('/stills/anime.jpg')" alt="" width="1920" height="1080" fetchpriority="high">
      <video v-if="media.hero.loop && motion && !watching" :src="withBase('/showcase/meet-sergio-loop.mp4')"
        autoplay muted loop playsinline aria-hidden="true" tabindex="-1"></video>
      <video v-if="watching" ref="film" class="hero-film" :src="withBase('/showcase/meet-sergio-full.mp4')"
        :poster="withBase('/showcase/meet-sergio-full.jpg')" controls playsinline :aria-label="'Meet ' + brand.name + ', the film'" @keydown.esc="close">
        <track v-if="media.hero.captions" kind="captions" :src="withBase('/showcase/meet-sergio-full.vtt')" srclang="en" label="English">
      </video>
    </div>
    <div v-if="!watching" class="hero-copy">
      <p class="hero-kicker">Every frame here was made with {{ brand.name }}</p>
      <h1>Meet <em>{{ brand.name }}.</em></h1>
      <p class="hero-lede">A production studio that lives in your terminal. Any style, any world, any kind of story — written, cast, shot, scored and cut, with you in the director’s chair.</p>
      <div class="hero-actions">
        <button v-if="media.hero.film" type="button" class="button primary" @click="watch">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg>
          Watch the film <small>2 min 19 s · sound on</small>
        </button>
        <a class="text-link" :href="withBase('/the-studio')">Step inside the studio <ArrowIcon /></a>
      </div>
    </div>
    <button v-else type="button" class="hero-close" @click="close">Close the film</button>
  </section>
</template>
