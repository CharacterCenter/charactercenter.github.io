<script setup>
import { voices } from './content'

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
</script>

<template>
  <section class="cx-voices" aria-label="用户评价">
    <div class="cx-container">
      <h2 class="cx-voices-title" data-reveal>{{ voices.title }}</h2>
      <ul class="cx-voices-grid">
        <li
          v-for="(v, i) in voices.items"
          :key="v.name"
          class="cx-quote"
          data-reveal
          :style="{ '--d': (i % 3) * 70 + 'ms' }"
        >
          <figure>
            <blockquote>“{{ v.quote }}”</blockquote>
            <figcaption class="cx-quote-person">
              <span class="cx-avatar" :style="{ background: v.tint }" aria-hidden="true">
                {{ initials(v.name) }}
              </span>
              <span class="cx-quote-meta">
                <b>{{ v.name }}</b>
                <em>{{ v.role }}</em>
              </span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
