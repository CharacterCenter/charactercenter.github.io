<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HeroMock from './components/HeroMock.vue'
import HomeExtra from './components/HomeExtra.vue'
import CursorHome from './components/cursor/CursorHome.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <!-- 首页：cursor.com 复刻模板（docs/index.md 里 layout: cursor-home） -->
  <CursorHome v-if="frontmatter.layout === 'cursor-home'" />

  <!-- 其余页面：保持 VitePress 默认文档布局 -->
  <Layout v-else>
    <template #home-hero-image>
      <HeroMock />
    </template>
    <template #home-features-after>
      <HomeExtra />
    </template>
  </Layout>
</template>
