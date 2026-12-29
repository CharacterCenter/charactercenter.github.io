<script setup>
import { footer } from './content'
</script>

<template>
  <footer class="cx-footer">
    <div class="cx-container">
      <div class="cx-footer-cols">
        <div v-for="col in footer.columns" :key="col.title" class="cx-footer-col">
          <h3>{{ col.title }}</h3>
          <ul>
            <li v-for="link in col.links" :key="link.label">
              <a
                v-if="link.href"
                :href="link.href"
                :target="link.ext ? '_blank' : undefined"
                :rel="link.ext ? 'noopener noreferrer' : undefined"
              >
                {{ link.label }}
                <span v-if="link.ext" class="ext" aria-hidden="true">↗</span>
              </a>
              <span v-else class="cx-footer-text">{{ link.label }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="cx-footer-bottom">
        <div class="cx-footer-legal">
          <span class="cx-footer-brand">
            <img
              class="cx-footer-icon"
              src="/icon.png"
              alt=""
              width="182"
              height="180"
              aria-hidden="true"
            />
            {{ footer.product }}
          </span>
          <span class="sep" aria-hidden="true">·</span>
          <span class="cx-footer-author">{{ footer.brand }}</span>
        </div>
        <p class="cx-footer-note">{{ footer.note }}</p>
      </div>
    </div>
  </footer>
</template>
