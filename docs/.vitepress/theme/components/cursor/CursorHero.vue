<script setup>
import { hero } from './content'
</script>

<template>
  <section class="cx-hero">
    <div class="cx-container">
      <h2 class="cx-hero-title" data-reveal>{{ hero.title }}</h2>

      <div class="cx-hero-media cx-media" data-reveal style="--d: 140ms">
        <div class="cx-shots">
          <div class="cx-shots-scene" aria-hidden="true">
            <i class="cx-blob b1"></i>
            <i class="cx-blob b2"></i>
            <i class="cx-blob b3"></i>
          </div>
          <figure class="cx-shot cx-shot--lg">
            <img
              src="/hero-turnaround-real.jpg"
              alt="写实风格人设外观三视图生成结果"
              width="1280"
              height="806"
            />
          </figure>
          <figure class="cx-shot cx-shot--sm">
            <img
              src="/hero-turnaround-cg.jpg"
              alt="CG 影视角色卡三视图生成结果"
              width="1100"
              height="693"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
