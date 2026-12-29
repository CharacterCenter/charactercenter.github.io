<script setup>
import { cta } from './content'
</script>

<template>
  <section class="cx-cta" aria-label="开始使用">
    <h2 data-reveal>{{ cta.title }}</h2>
    <div class="cx-cta-actions" data-reveal style="--d: 80ms">
      <a
        class="cx-btn cx-btn--primary"
        :href="cta.button.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ cta.button.label }}
        <span class="cx-btn-icon" aria-hidden="true">{{ cta.button.icon }}</span>
      </a>
    </div>
  </section>
</template>
