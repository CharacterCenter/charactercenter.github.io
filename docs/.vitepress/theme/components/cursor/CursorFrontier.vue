<script setup>
import FitBox from './FitBox.vue'
import { frontier } from './content'
import MockModels from './mocks/MockModels.vue'
import MockMobile from './mocks/MockMobile.vue'
import MockCode from './mocks/MockCode.vue'

const visualMap = {
  models: MockModels,
  mobile: MockMobile,
  code: MockCode
}

const sizeMap = {
  models: [392, 392],
  mobile: [392, 378],
  code: [392, 220]
}
</script>

<template>
  <section class="cx-frontier" aria-label="保持前沿">
    <div class="cx-container">
      <h2 class="cx-frontier-title" data-reveal>{{ frontier.title }}</h2>
      <div class="cx-frontier-grid">
        <article
          v-for="(c, i) in frontier.cards"
          :key="c.title"
          class="cx-frontier-card"
          data-reveal
          :style="{ '--d': i * 80 + 'ms' }"
        >
          <h3>{{ c.title }}</h3>
          <p>{{ c.desc }}</p>
          <a class="cx-arrow-link" href="#">{{ c.link }}</a>
          <div class="cx-frontier-visual">
            <FitBox :w="sizeMap[c.visual][0]" :h="sizeMap[c.visual][1]">
              <component :is="visualMap[c.visual]" />
            </FitBox>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
