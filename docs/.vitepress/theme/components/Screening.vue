<script setup>
// A film shown on a chapter page, played only when asked. Without the file (a clone without the showcase
// bundle) its still stays, with a line saying so.
import { ref } from 'vue';
import { withBase } from 'vitepress';

const props = defineProps({
  file: { type: String, required: true },       // docs/public/showcase/<file>.mp4 and .jpg
  still: { type: String, required: true },      // a committed fallback, as Frame.vue names it
  label: { type: String, required: true },
  length: { type: String, required: true },
  available: { type: Boolean, default: false },
  captions: { type: Boolean, default: false },
});
const playing = ref(false);
const video = ref(null);
const fallback = () => {
  const [kind, name] = props.still.includes(':') ? props.still.split(':') : ['stills', props.still];
  return withBase(`/${kind}/${name}.jpg`);
};
async function play() {
  playing.value = true;
  try { await video.value?.play(); } catch { /* the controls are there */ }
}
</script>
<template>
  <div class="screening" :class="{ playing }">
    <template v-if="available">
      <video ref="video" :src="withBase('/showcase/' + file + '.mp4')" :poster="withBase('/showcase/' + file + '.jpg')"
        preload="none" playsinline :controls="playing" :aria-label="label" @play="playing = true">
        <track v-if="captions" kind="captions" :src="withBase('/showcase/' + file + '.vtt')" srclang="en" label="English">
      </video>
      <button v-if="!playing" type="button" class="play-button" @click="play">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg>
        <span>Play <small>{{ length }}</small></span>
      </button>
    </template>
    <template v-else>
      <img :src="fallback()" :alt="label" width="1920" height="1080" loading="lazy" decoding="async">
      <p class="screening-missing">This build does not include the film.</p>
    </template>
  </div>
</template>
