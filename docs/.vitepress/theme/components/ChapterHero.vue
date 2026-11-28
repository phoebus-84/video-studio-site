<script setup>
// The opening screen of a chapter: its picture across the whole width, its number, its title and one paragraph.
import { computed } from 'vue';
import { chapterBySlug } from '../chapters.mjs';
import Frame from './Frame.vue';

const props = defineProps({ slug: { type: String, required: true } });
const chapter = computed(() => chapterBySlug[props.slug]);
</script>
<template>
  <header class="ch-hero">
    <Frame :still="chapter.still" :clip="chapter.clip" :alt="chapter.alt" eager />
    <div class="ch-hero-copy page-width">
      <p class="ch-kicker"><span>{{ chapter.number }}</span>{{ chapter.kicker }}</p>
      <h1><slot name="title">{{ chapter.title }}</slot></h1>
      <p class="ch-lede"><slot /></p>
    </div>
  </header>
</template>
