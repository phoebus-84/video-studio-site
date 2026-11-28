<script setup>
// The last screen of a chapter: the next one, as a door.
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { nextChapter } from '../chapters.mjs';
import Frame from './Frame.vue';
import ArrowIcon from './ArrowIcon.vue';

const props = defineProps({ slug: { type: String, required: true } });
const next = computed(() => nextChapter(props.slug));
</script>
<template>
  <a class="ch-next" :href="withBase('/' + next.slug)">
    <Frame :still="next.still" :alt="next.alt" />
    <span class="ch-next-copy page-width">
      <span class="ch-kicker"><span>{{ next.number }}</span>Next</span>
      <strong>{{ next.title }}</strong>
      <span class="ch-next-line">{{ next.line }} <ArrowIcon /></span>
    </span>
  </a>
</template>
