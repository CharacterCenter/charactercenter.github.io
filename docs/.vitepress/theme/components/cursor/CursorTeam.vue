<script setup>
import { team } from './content'
</script>

<template>
  <section class="cx-team" aria-label="团队介绍">
    <div class="cx-container">
      <div class="cx-team-panel" data-reveal>
        <div class="cx-team-copy">
          <h2>{{ team.text }}</h2>
          <a class="cx-arrow-link" href="#">{{ team.link }}</a>
        </div>
        <!-- 团队照片占位：替换为 <img src="…" alt="…" class="cx-team-photo" /> 即可 -->
        <div class="cx-team-photo" role="img" aria-label="团队照片占位">
          <i class="tp tp1"></i>
          <i class="tp tp2"></i>
          <i class="tp tp3"></i>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cx-team-photo {
  position: relative;
  width: 100%;
  aspect-ratio: 840 / 525;
  border-radius: 4px;
  overflow: hidden;
  background: radial-gradient(42% 70% at 78% 36%, rgba(240, 200, 186, 0.85), transparent 70%),
    radial-gradient(50% 70% at 54% 70%, rgba(120, 132, 138, 0.7), transparent 72%),
    radial-gradient(42% 66% at 20% 44%, rgba(214, 200, 174, 0.9), transparent 72%),
    linear-gradient(112deg, #cfc6b6 0%, #a8a894 42%, #6f7a6c 76%, #59624f 100%);
}

.cx-team-photo .tp {
  position: absolute;
  border-radius: 50%;
  filter: blur(18px);
  mix-blend-mode: soft-light;
}

.tp1 {
  left: 6%;
  top: 18%;
  width: 34%;
  height: 64%;
  background: #f0e5cf;
}

.tp2 {
  left: 44%;
  top: 30%;
  width: 26%;
  height: 56%;
  background: #4f5a48;
}

.tp3 {
  right: 4%;
  bottom: 6%;
  width: 30%;
  height: 44%;
  background: #d8a58c;
}
</style>
