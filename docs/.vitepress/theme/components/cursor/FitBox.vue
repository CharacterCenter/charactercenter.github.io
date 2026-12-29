<script setup>
/**
 * 等比缩放画盒：
 * 内部按设计稿的固定像素尺寸（如 1300×720）绘制，
 * 外层容器宽度变化时整体等比缩放，避免响应式里逐个改尺寸。
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  w: { type: Number, required: true },
  h: { type: Number, required: true }
})

const box = ref(null)
const scale = ref(0)
let ro = null

onMounted(() => {
  const update = () => {
    if (!box.value) return
    scale.value = box.value.clientWidth / props.w
  }
  update()
  ro = new ResizeObserver(update)
  ro.observe(box.value)
})

onBeforeUnmount(() => {
  ro?.disconnect()
})
</script>

<template>
  <div ref="box" class="cx-fit" :style="{ aspectRatio: `${w} / ${h}` }">
    <div
      class="cx-fit-inner"
      :style="{
        width: `${w}px`,
        height: `${h}px`,
        transform: `scale(${scale})`,
        visibility: scale ? 'visible' : 'hidden'
      }"
    >
      <slot />
    </div>
  </div>
</template>
