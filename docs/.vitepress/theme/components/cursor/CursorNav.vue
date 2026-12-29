<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { nav } from './content'

const mobileOpen = ref(false)
const scrolled = ref(false)

const isExt = (href) => /^https?:\/\//.test(href || '')

const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

const closeMobile = () => {
  mobileOpen.value = false
}
</script>

<template>
  <header class="cx-nav" :class="{ 'is-scrolled': scrolled }">
    <div class="cx-nav-inner">
      <a class="cx-brand" href="#top" aria-label="CharacterCenter 首页">
        <img
          class="cx-brand-logo"
          src="/logo-charactercenter.png"
          alt="CharacterCenter"
          width="490"
          height="96"
        />
      </a>

      <nav class="cx-nav-links" aria-label="主导航">
        <div v-for="item in nav.links" :key="item.label" class="cx-nav-item">
          <a :href="item.href">{{ item.label }}</a>
          <div v-if="item.columns" class="cx-menu" role="menu">
            <div v-for="(col, ci) in item.columns" :key="ci" class="cx-menu-col">
              <span v-if="col.title" class="cx-menu-title">{{ col.title }}</span>
              <template v-for="link in col.items" :key="link.label">
                <a
                  v-if="link.href"
                  :href="link.href"
                  role="menuitem"
                  :target="isExt(link.href) ? '_blank' : undefined"
                  :rel="isExt(link.href) ? 'noopener noreferrer' : undefined"
                >
                  {{ link.label }}
                  <span v-if="isExt(link.href) || link.ext" class="ext" aria-hidden="true">↗</span>
                </a>
                <span v-else class="cx-menu-text">{{ link.label }}</span>
              </template>
            </div>
          </div>
        </div>
      </nav>

      <div class="cx-nav-actions">
        <a
          class="cx-nav-signin"
          :href="nav.bilibili"
          target="_blank"
          rel="noopener noreferrer"
        >
          BiliBili
        </a>
        <a
          class="cx-nav-signin"
          :href="nav.github"
          target="_blank"
          rel="noopener noreferrer"
        >
          作者Github
        </a>
        <a
          class="cx-btn cx-btn--sm cx-btn--primary"
          :href="nav.download"
          target="_blank"
          rel="noopener noreferrer"
        >
          下载
        </a>
        <button
          class="cx-nav-burger"
          :class="{ 'is-open': mobileOpen }"
          type="button"
          aria-label="展开或收起菜单"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="cx-nav-panel">
      <div v-for="item in nav.links" :key="item.label" class="cx-nav-panel-group">
        <template v-if="item.columns">
          <span>{{ item.label }}</span>
          <div class="cx-nav-panel-links">
            <template v-for="(col, ci) in item.columns" :key="ci">
              <template v-for="link in col.items" :key="link.label">
                <a
                  v-if="link.href"
                  :href="link.href"
                  :target="isExt(link.href) ? '_blank' : undefined"
                  :rel="isExt(link.href) ? 'noopener noreferrer' : undefined"
                  @click="closeMobile"
                >
                  {{ link.label }}{{ link.ext || isExt(link.href) ? ' ↗' : '' }}
                </a>
                <span v-else class="cx-nav-panel-static">{{ link.label }}</span>
              </template>
            </template>
          </div>
        </template>
        <a v-else :href="item.href" @click="closeMobile">{{ item.label }}</a>
      </div>
      <div class="cx-nav-panel-cta">
        <a
          class="cx-btn cx-btn--sm cx-btn--secondary"
          :href="nav.bilibili"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMobile"
        >
          BiliBili
        </a>
        <a
          class="cx-btn cx-btn--sm cx-btn--secondary"
          :href="nav.github"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMobile"
        >
          作者Github
        </a>
        <a
          class="cx-btn cx-btn--sm cx-btn--primary"
          :href="nav.download"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMobile"
        >
          下载
        </a>
      </div>
    </div>
  </header>
</template>
