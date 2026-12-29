<script setup>
import FitBox from './FitBox.vue'
import { features } from './content'

// 四行均已换成实拍截图；FitBox + mockMap 作为后续新增行的示意画盒兜底
const mockMap = {}

// 各示意画盒的设计稿尺寸（与 mock 组件内部一致）
const sizeMap = {
  presets: [840, 680],
  poses: [840, 680],
  gal: [840, 530],
  decompose: [840, 530]
}

const isExt = (href) => /^https?:\/\//.test(href || '')
</script>

<template>
  <section class="cx-features" aria-label="产品特性">
    <div
      v-for="f in features"
      :key="f.title"
      class="cx-feature-row"
      :class="[`m-${f.mock}`, { 'is-flipped': f.flipped }]"
    >
      <div class="cx-container cx-feature-grid">
        <div class="cx-feature-copy" data-reveal>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
          <a
            v-if="f.link"
            class="cx-arrow-link"
            :href="f.href || '#'"
            :target="isExt(f.href) ? '_blank' : undefined"
            :rel="isExt(f.href) ? 'noopener noreferrer' : undefined"
          >
            {{ f.link }} <span aria-hidden="true">→</span>
          </a>

          <!-- 第二行：动作库面板小图占据原链接位置 -->
          <figure v-if="f.shot" class="cx-feature-shot">
            <img
              :src="f.shot.src"
              :alt="f.shot.alt"
              :width="f.shot.width"
              :height="f.shot.height"
              loading="lazy"
            />
          </figure>

        </div>
        <div
          class="cx-feature-media cx-media"
          :class="{ 'is-presets': f.mock === 'presets' }"
          data-reveal
          style="--d: 90ms"
        >
          <div v-if="f.mock === 'presets'" class="cx-preset-shots">
            <figure class="cx-preset-shot cx-preset-shot--lg">
              <img
                src="/feature-preset-lib.jpg"
                alt="预设管理界面：真人 person 与 CG 的服装预设库"
                width="1200"
                height="754"
                loading="lazy"
              />
            </figure>
            <figure class="cx-preset-shot cx-preset-shot--sm">
              <img
                src="/feature-preset-param.png"
                alt="角色参数配置中的上身服装参考图选择面板"
                width="443"
                height="676"
                loading="lazy"
              />
            </figure>
          </div>
          <figure v-else-if="f.mock === 'poses'" class="cx-pose-shot">
            <img
              src="/feature-pose-editor.png"
              alt="动作编辑界面：左侧 3D 人体模型实时摆姿，右侧为镜头控制与关节旋转面板"
              width="1460"
              height="920"
              loading="lazy"
            />
          </figure>
          <figure v-else-if="f.mock === 'gal'" class="cx-gal-shot">
            <img
              src="/hero-turnaround-cg.jpg"
              alt="CharacterCenter 角色卡生成结果：CG 角色“星野”的三视图，含正面、侧面、背面三种姿势"
              width="1100"
              height="693"
              loading="lazy"
            />
          </figure>
          <figure v-else-if="f.mock === 'decompose'" class="cx-decompose-shot">
            <img
              src="/feature-ai-decompose.png"
              alt="图片逆向生成角色参数界面：从真人穿搭照中识别角色属性，并拆分出发型、脸、上衣、裙子、腿部穿搭、鞋子等素材"
              width="1460"
              height="920"
              loading="lazy"
            />
          </figure>
          <FitBox v-else :w="sizeMap[f.mock][0]" :h="sizeMap[f.mock][1]">
            <component :is="mockMap[f.mock]" />
          </FitBox>
        </div>
      </div>
    </div>
  </section>
</template>
