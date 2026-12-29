<script setup>
/**
 * 特性 2 视觉：云端 Agent 工作台（840×680，窗口底部裁切）
 */
const tasks = [
  { title: 'Acme 研究数据看板', active: true },
  { title: '实时遥测管道' },
  { title: '零停机部署' }
]

const tasksLater = ['二进制协议解析器', '边缘缓存失效', '认证令牌轮换']
</script>

<template>
  <div class="mc" aria-hidden="true">
    <div class="mc-bg"><i class="b1"></i><i class="b2"></i></div>

    <div class="mc-win">
      <!-- 侧栏 -->
      <aside class="mc-side">
        <div class="mc-side-head">本周</div>
        <div v-for="t in tasks" :key="t.title" class="mc-side-item" :class="{ active: t.active }">
          <i></i><span>{{ t.title }}</span>
        </div>
        <div class="mc-side-head second">本月</div>
        <div v-for="t in tasksLater" :key="t" class="mc-side-item">
          <i></i><span>{{ t }}</span>
        </div>
      </aside>

      <!-- 主区 -->
      <section class="mc-main">
        <div class="mc-bubble">给我们的研究成果做一个可交互的数据看板吧</div>

        <div class="mc-meta">
          <span>已工作 14 分 22 秒</span>
          <span>已处理屏幕录制</span>
        </div>

        <p class="mc-text">
          好的。我会用你的主题配置搭建看板，接入研究数据，
          再加上带公开访问控制的交互式图表。
        </p>

        <p class="mc-text">完成！这是看板的演示视频。</p>

        <div class="mc-video">
          <span class="mc-play">▶</span>
        </div>

        <div class="mc-summary-label">小结</div>
        <p class="mc-text">
          已构建交互式看板：实时图表、取自 Snowflake 的数据、shadcn 组件，
          并通过 Vercel 部署到预发环境。
        </p>

        <div class="mc-composer">
          <div class="mc-ph">继续追问…</div>
          <div class="mc-row">
            <span class="mc-pill">∞ 智能体 ⌄</span>
            <span class="mc-model">Opus 5.5 ⌄</span>
            <span class="mc-grow"></span>
            <span class="mc-send">↑</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.mc {
  position: relative;
  width: 840px;
  height: 680px;
  overflow: hidden;
  color: #2c2b25;
  font-size: 12.5px;
  line-height: 1.5;
  text-align: left;
}

.mc-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(58% 70% at 80% 18%, rgba(226, 230, 236, 0.8), transparent 64%),
    radial-gradient(50% 60% at 10% 88%, rgba(120, 128, 140, 0.55), transparent 68%),
    linear-gradient(142deg, #b9bdc4 0%, #979da6 52%, #7b828c 100%);
}

.mc-bg .b1 {
  position: absolute;
  right: -30px;
  top: 40px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(238, 228, 210, 0.5);
  filter: blur(50px);
}

.mc-bg .b2 {
  position: absolute;
  left: -40px;
  bottom: 40px;
  width: 320px;
  height: 280px;
  border-radius: 50%;
  background: rgba(70, 80, 96, 0.4);
  filter: blur(56px);
}

.mc-grow {
  flex: 1;
}

.mc-win {
  position: absolute;
  left: 56px;
  top: 20px;
  width: 736px;
  height: 840px;
  display: grid;
  grid-template-columns: 186px minmax(0, 1fr);
  border-radius: 12px;
  overflow: hidden;
  background: #fbfaf7;
  box-shadow: 0 36px 60px -30px rgba(20, 22, 26, 0.5), 0 6px 14px -8px rgba(20, 22, 26, 0.16);
}

/* 侧栏 */
.mc-side {
  padding: 22px 12px;
  background: #f0efea;
  border-right: 1px solid rgba(38, 37, 30, 0.07);
}

.mc-side-head {
  padding: 2px 8px 10px;
  font-size: 10.5px;
  color: #8b897e;
}

.mc-side-head.second {
  padding-top: 18px;
}

.mc-side-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px;
  border-radius: 6px;
  font-size: 11.5px;
  color: #4a4941;
  white-space: nowrap;
}

.mc-side-item i {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: #c9c6bc;
  flex: none;
}

.mc-side-item span {
  overflow: hidden;
  text-overflow: ellipsis;
}

.mc-side-item.active {
  background: rgba(38, 37, 30, 0.06);
  color: #26251e;
  font-weight: 550;
}

.mc-side-item.active i {
  background: #f54e00;
}

/* 主区 */
.mc-main {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 26px 28px 24px;
  overflow: hidden;
}

.mc-bubble {
  padding: 11px 14px;
  border-radius: 11px;
  background: #eceae4;
  color: #26251e;
  font-size: 12.5px;
}

.mc-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 10.5px;
  color: #9b998e;
}

.mc-text {
  font-size: 12.5px;
  line-height: 1.55;
  color: #33322b;
  text-wrap: pretty;
}

.mc-video {
  position: relative;
  width: 268px;
  height: 168px;
  border-radius: 9px;
  background: radial-gradient(70% 90% at 72% 22%, #efd6b6, transparent 70%),
    radial-gradient(60% 70% at 20% 80%, #6d7f6e, transparent 70%),
    linear-gradient(150deg, #c9bfae, #8b9187 62%, #5d655c);
  box-shadow: 0 8px 18px -10px rgba(38, 37, 30, 0.4);
}

.mc-play {
  position: absolute;
  left: 50%;
  top: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: rgba(30, 28, 22, 0.55);
  color: #fff;
  font-size: 12px;
  padding-left: 2px;
}

.mc-summary-label {
  margin-top: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #26251e;
}

.mc-composer {
  margin-top: auto;
  padding: 11px 13px 9px;
  border: 1px solid rgba(38, 37, 30, 0.11);
  border-radius: 12px;
  background: #fff;
}

.mc-ph {
  font-size: 12px;
  color: #9b998e;
}

.mc-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.mc-pill {
  padding: 3px 9px;
  border-radius: 999px;
  background: #eceae4;
  font-size: 10.5px;
  color: #4a4941;
}

.mc-model {
  font-size: 10.5px;
  color: #6f6d63;
}

.mc-send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #26261f;
  color: #f7f7f4;
  font-size: 10.5px;
  line-height: 1;
}
</style>
