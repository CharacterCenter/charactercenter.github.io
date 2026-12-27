<template>
  <div class="home-extra">
    <section class="flow">
      <div class="sec-head">
        <span class="sec-kicker">WORKFLOW</span>
        <h2>从灵感到成图，只需四步</h2>
        <p>所有操作都在一个工程内完成，参数、参考图与生成记录井然有序。</p>
      </div>
      <div class="steps">
        <div v-for="(s, i) in steps" :key="i" class="step">
          <div class="step-no">{{ String(i + 1).padStart(2, '0') }}</div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
        </div>
      </div>
    </section>

    <section class="cta">
      <div class="cta-glow"></div>
      <div class="cta-text">
        <div class="cta-kicker">OPEN SOURCE · FREE FOREVER</div>
        <h2>开源免费，即刻开始创作你的角色</h2>
        <p>本软件基于 GPL-3.0 协议开源，请勿相信任何收费行为。</p>
      </div>
      <div class="cta-actions">
        <a class="cta-btn primary" href="/guide/">快速开始</a>
        <a class="cta-btn" href="/download">下载软件</a>
      </div>
    </section>
  </div>
</template>

<script setup>
const steps = [
  {
    title: '新建角色工程',
    desc: '填写角色名并选择类型（真人 / CG），为每个角色建立独立的工作目录。'
  },
  {
    title: '选择参考图与参数',
    desc: '从预设库或我的上传中挑选参考图，再按角色属性与参数逐项搭配外观。'
  },
  {
    title: '预览实时提示词',
    desc: '随时打开提示词面板，确认当前参数生成的完整提示词与参考图顺序。'
  },
  {
    title: '生成并回溯',
    desc: '选择 2K / 1K 输出与动作，生成后可查看耗时、尺寸与历史记录。'
  }
]
</script>

<style scoped>
.home-extra {
  max-width: 1152px;
  margin: 0 auto;
  padding: 24px 24px 0;
}
.sec-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 36px;
}
.sec-kicker {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 2.2px;
  color: var(--vp-c-brand-1);
  margin-bottom: 12px;
}
.sec-head h2 {
  margin: 0 0 12px;
  font-size: 30px;
  line-height: 1.3;
  font-weight: 700;
  letter-spacing: 0.2px;
  color: var(--vp-c-text-1);
}
.sec-head p {
  margin: 0;
  font-size: 15px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
}
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.step {
  position: relative;
  padding: 24px 22px 26px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.012));
  overflow: hidden;
  transition: border-color 0.25s ease, transform 0.25s ease;
}
.step::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  background: linear-gradient(90deg, #0078d4, #4fc1ff 50%, transparent);
  opacity: 0.75;
}
.step:hover {
  border-color: rgba(79, 193, 255, 0.42);
  transform: translateY(-3px);
}
.step-no {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.4px;
  color: var(--vp-c-brand-1);
  margin-bottom: 14px;
}
.step h3 {
  margin: 0 0 9px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.step p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.cta {
  position: relative;
  margin-top: 56px;
  padding: 38px 40px;
  border-radius: 14px;
  border: 1px solid rgba(79, 193, 255, 0.24);
  background:
    radial-gradient(520px 260px at 0% 0%, rgba(0, 120, 212, 0.28), transparent 70%),
    radial-gradient(420px 240px at 100% 100%, rgba(123, 93, 220, 0.24), transparent 70%),
    #1c1e22;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  overflow: hidden;
}
.cta-glow {
  position: absolute;
  right: 18%;
  top: -80px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: rgba(0, 120, 212, 0.28);
  filter: blur(70px);
  pointer-events: none;
}
.cta-text {
  position: relative;
  z-index: 1;
}
.cta-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
  color: var(--vp-c-brand-1);
  margin-bottom: 10px;
}
.cta-text h2 {
  margin: 0 0 8px;
  font-size: 24px;
  line-height: 1.35;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border-top: none;
}
.cta-text p {
  margin: 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.cta-actions {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 10px;
  flex: none;
}
.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 22px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  color: var(--vp-c-text-1);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--vp-c-divider);
  transition: background 0.2s ease, border-color 0.2s ease;
}
.cta-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.24);
}
.cta-btn.primary {
  background: #0078d4;
  border-color: #0078d4;
  color: #fff;
}
.cta-btn.primary:hover {
  background: #1a8ce8;
  border-color: #1a8ce8;
}
@media (max-width: 960px) {
  .steps {
    grid-template-columns: repeat(2, 1fr);
  }
  .cta {
    flex-direction: column;
    align-items: flex-start;
  }
}
@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }
  .cta {
    padding: 28px 22px;
  }
  .cta-actions {
    width: 100%;
  }
  .cta-btn {
    flex: 1;
  }
}
</style>
