<script setup>
// A picture from a film or from the studio. `still` is a committed file: `name` for docs/public/stills/name.jpg,
// `studio:name` for docs/public/studio/name.jpg, `proof:name` for docs/public/proof/name.jpg. When the build has a
// silent loop for `clip` (docs/public/showcase/clips/, out of Git) it plays over the still, unless the visitor
// asked for less motion.
import { computed, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { data as media } from '../media.data';

const props = defineProps({
  still: { type: String, required: true },
  alt: { type: String, required: true },
  clip: { type: String, default: '' },
  caption: { type: String, default: '' },
  width: { type: Number, default: 1440 },
  height: { type: Number, default: 810 },
  eager: { type: Boolean, default: false },
});

const src = computed(() => {
  const [kind, name] = props.still.includes(':') ? props.still.split(':') : ['stills', props.still];
  return withBase(`/${kind}/${name}.jpg`);
});
const motion = ref(false);
onMounted(() => { motion.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches; });
const loop = computed(() => motion.value && props.clip && media.clips.includes(props.clip) ? withBase(`/showcase/clips/${props.clip}.mp4`) : '');
</script>
<template>
  <figure class="frame">
    <div class="frame-picture">
      <img :src="src" :alt="alt" :width="width" :height="height" :loading="eager ? 'eager' : 'lazy'" decoding="async">
      <video v-if="loop" :src="loop" :poster="src" autoplay muted loop playsinline aria-hidden="true" tabindex="-1"></video>
    </div>
    <figcaption v-if="caption || $slots.default"><slot>{{ caption }}</slot></figcaption>
  </figure>
</template>
