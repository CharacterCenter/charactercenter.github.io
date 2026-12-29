<script setup>
defineProps({
  size: { type: [Number, String], default: 22 }
})
</script>

<template>
  <svg
    class="cx-mark"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M12 1.6 21.4 7v10L12 22.4 2.6 17V7L12 1.6Z" fill="currentColor" />
    <path d="M12 5.1 18 9.2v5.6L12 18.9 6 14.8V9.2L12 5.1Z" fill="var(--cx-bg, #f7f7f4)" />
    <path d="M12 8.4 15.3 10.9v2.4L12 15.7 8.7 13.3v-2.4L12 8.4Z" fill="currentColor" />
  </svg>
</template>

<style scoped>
.cx-mark {
  display: block;
  flex: none;
}
</style>
