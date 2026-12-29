<script setup>
import { announce } from './content'
</script>

<template>
  <section class="cx-announce" aria-label="品牌公告">
    <div class="cx-announce-inner">
      <h1 class="cx-announce-brand">
        <span>{{ announce.brand }}</span>
      </h1>
      <p class="cx-announce-lines">
        <template v-for="(line, i) in announce.lines" :key="i">
          {{ line }}<br v-if="i < announce.lines.length - 1" />
        </template>
      </p>
      <p class="cx-announce-note">{{ announce.note }}</p>
    </div>
  </section>
</template>
