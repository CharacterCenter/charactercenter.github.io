<script setup>
import DefaultTheme from 'vitepress/theme'
import HeroMock from './components/HeroMock.vue'
import HomeExtra from './components/HomeExtra.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #home-hero-image>
      <HeroMock />
    </template>
    <template #home-features-after>
      <HomeExtra />
    </template>
  </Layout>
</template>
