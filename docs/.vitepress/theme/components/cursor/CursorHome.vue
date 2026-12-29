<script setup>
/**
 * cursor.com 首页复刻模板 · 页面根组件
 * 通过 docs/index.md 的 frontmatter `layout: cursor-home` 启用。
 * 文案在 content.ts，基础样式在 cursor.css，各界面的示意画在 mocks/ 下。
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import './cursor.css'
import CursorNav from './CursorNav.vue'
import CursorAnnounce from './CursorAnnounce.vue'
import CursorHero from './CursorHero.vue'
import CursorLogos from './CursorLogos.vue'
import CursorFeatures from './CursorFeatures.vue'
// 用户评价(CursorVoices)、「始终站在前沿」(CursorFrontier)、团队条(CursorTeam)暂不上线，组件文件保留
import CursorCta from './CursorCta.vue'
import CursorFooter from './CursorFooter.vue'

const root = ref(null)
let io = null

onMounted(() => {
  const el = root.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  el.classList.add('cx-anim')
  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
  )
  el.querySelectorAll('[data-reveal]').forEach((node) => io.observe(node))
})

onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <div ref="root" class="cx-root">
    <CursorNav />
    <main>
      <CursorAnnounce />
      <CursorHero />
      <CursorLogos />
      <CursorFeatures />
      <CursorCta />
    </main>
    <CursorFooter />
  </div>
</template>
