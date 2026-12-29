<script setup>
import { logos } from './content'
</script>

<template>
  <section class="cx-logos" aria-label="适用领域">
    <div class="cx-container">
      <h2 class="cx-logos-title" data-reveal>{{ logos.title }}</h2>
      <ul class="cx-logos-grid">
        <li v-for="(logo, i) in logos.items" :key="logo.name" class="cx-logo-box" data-reveal :style="{ '--d': i * 40 + 'ms' }">
          <span class="cx-wordmark" :class="logo.style ? `wm-${logo.style}` : null">{{ logo.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
