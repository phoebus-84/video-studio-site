<script setup>
import { withBase } from 'vitepress';
import { brand } from '../brand.mjs';
import ChapterHero from './ChapterHero.vue';
import Frame from './Frame.vue';
import NextChapter from './NextChapter.vue';
import ArrowIcon from './ArrowIcon.vue';
import SiteFooter from './SiteFooter.vue';

const machines = `{
  "machines": {
    "gpu-box": {
      "ssh": "gpu-box",
      "roles": {
        "remotion": {},
        "blender":  { "gpuLock": "~/ai/generation.lock" },
        "comfyui":  { "port": 8188, "gpuLock": "~/ai/generation.lock" }
      }
    }
  },
  "prefer": {
    "remotion": ["local", "gpu-box"],
    "blender":  ["gpu-box", "local"],
    "comfyui":  ["gpu-box"]
  }
}`;
</script>
<template>
  <div class="site-page home-page chapter-page">
    <ChapterHero slug="the-lot">
      <template #title>The Lot.<br><em>Where the work is kept.</em></template>
      Your agent makes the film. You keep the studio: every take, every decision, every licence and every receipt, in files on machines you own — and nothing is made twice.
    </ChapterHero>

    <section class="screen" aria-labelledby="render-title">
      <div class="page-width ch-split">
        <div>
          <p class="screen-label">Renders</p>
          <h2 id="render-title">Render only<br><em>what changed.</em></h2>
        </div>
        <div>
          <p class="screen-lede">Picture is cached by the second. Change one shot of a film and only that shot, and the joins around it, are rendered again; the version you delivered is kept, not overwritten.</p>
          <p class="screen-lede">Long films cost what their short parts cost: an hour of a rainy room is a reviewed master, repeated on your machine without encoding the picture again. The soundtrack is readied while the picture is drawn.</p>
          <a class="text-link" :href="withBase('/recipes/revise-with-confidence')">Change the line, keep the film <ArrowIcon /></a>
        </div>
      </div>
    </section>

    <section class="screen" aria-labelledby="machines-title">
      <div class="page-width ch-feature">
        <div>
          <p class="screen-label">Your machines</p>
          <h2 id="machines-title">Every machine<br><em>you own, at work.</em></h2>
          <p class="screen-lede">Declare your machines once — the laptop, the GPU box, the render server — and what each is good for. Remotion renders where it is fastest; Blender runs where Blender lives; ComfyUI works on the GPU, holding its lock so two jobs never fight over it. The seconds of a long film are shared among engines, and every file comes back checked byte for byte.</p>
          <p class="screen-lede">No “connect to that machine with ssh…”: you say what you want made, and the work goes where it should.</p>
          <a class="text-link" :href="withBase('/running') + '#your-other-machines'">Your other machines <ArrowIcon /></a>
        </div>
        <div class="copy-command"><div class="command-bar"><span>library/.render/machines.json</span></div><pre><code>{{ machines }}</code></pre></div>
      </div>
    </section>

    <section class="screen keep" aria-labelledby="keep-title">
      <div class="page-width">
        <p class="screen-label">Git &amp; S3</p>
        <h2 id="keep-title">Text in Git.<br><em>Media in S3.</em></h2>
        <p class="screen-lede">A channel is its own repository. Its scripts, episode data, formats, cuts and production records are text — commit, branch, review, merge. Its pictures, voices, footage and masters go to any S3-compatible bucket, once, and a collaborator restores exactly what the work needs.</p>
        <ol class="ruled-three">
          <li><h3>Git</h3><p>Every decision is versioned, not just the final MP4. Two people can work on one channel and see who changed what.</p></li>
          <li><h3>S3-compatible storage</h3><p>Upload once; restore on any machine. Media is stored by its content, so nothing is uploaded twice.</p></li>
          <li><h3><code>media.lock.jsonl</code></h3><p>Paths and SHA-256 hashes tie the cut to the exact media. Clone the channel, restore the files, verify the match.</p></li>
        </ol>
        <a class="text-link" :href="withBase('/collaboration')">How two people share a channel <ArrowIcon /></a>
      </div>
    </section>

    <section class="screen" aria-labelledby="books-title">
      <div class="page-width ch-feature reverse">
        <Frame still="nebula" clip="nebula" alt="A spaceship observation deck with a garden, before a vast purple nebula." />
        <div>
          <p class="screen-label">The books</p>
          <h2 id="books-title">Every film says<br><em>what it spent.</em></h2>
          <p class="screen-lede">A budget for each film, reserved before a paid call is made. A licence and its evidence for every borrowed file. An approval only you can give. The two minutes of <a :href="withBase('/')">Meet {{ brand.name }}</a> cost $0.50 of paid generation — every cent of it written in the film’s journal.</p>
          <a class="text-link" :href="withBase('/how-it-works')">How it works <ArrowIcon /></a>
        </div>
      </div>
    </section>

    <NextChapter slug="the-lot" />
    <SiteFooter />
  </div>
</template>
