<script setup>
/**
 * 特性 4 视觉：Grok Bot 桌面窗口（840×650）
 * 原站此处为自动播放的视频；模板用静态界面占位，可替换为 <video>。
 */
const skills = ['Slack', '浏览器', '日历', 'Stripe', 'Linear']
</script>

<template>
  <div class="mb" aria-hidden="true">
    <div class="mb-bg"><i class="c1"></i><i class="c2"></i><i class="c3"></i></div>

    <div class="mb-win">
      <div class="mb-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="mb-title">Grok Bot</span>
      </div>
      <div class="mb-body">
        <div class="mb-center">
          <div class="mb-badge">Grok Bot</div>
          <p class="mb-lead">给它一个任务。它会登录你的工具，最后带着完成的成果回来。</p>
          <ul class="mb-skills">
            <li v-for="s in skills" :key="s">{{ s }}</li>
          </ul>
        </div>
        <div class="mb-composer">
          <span class="mb-ph">让 Grok Bot 做点什么…</span>
          <span class="mb-send">↑</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mb {
  position: relative;
  width: 840px;
  height: 650px;
  overflow: hidden;
  text-align: left;
}

.mb-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(70% 42% at 50% 12%, rgba(244, 214, 190, 0.9), transparent 68%),
    radial-gradient(46% 34% at 16% 30%, rgba(208, 198, 220, 0.65), transparent 70%),
    radial-gradient(40% 30% at 86% 24%, rgba(246, 222, 176, 0.7), transparent 70%),
    linear-gradient(180deg, #d7d3cc 0%, #cdc7bd 34%, #b9ad97 58%, #a8976f 80%, #7e7a55 100%);
}

.mb-bg .c1 {
  position: absolute;
  left: 4%;
  bottom: 10%;
  width: 46%;
  height: 160px;
  background: rgba(70, 78, 48, 0.55);
  filter: blur(44px);
  border-radius: 50%;
}

.mb-bg .c2 {
  position: absolute;
  right: 6%;
  bottom: 4%;
  width: 44%;
  height: 150px;
  background: rgba(214, 178, 96, 0.55);
  filter: blur(46px);
  border-radius: 50%;
}

.mb-bg .c3 {
  position: absolute;
  left: 30%;
  top: 2%;
  width: 44%;
  height: 150px;
  background: rgba(250, 228, 208, 0.7);
  filter: blur(48px);
  border-radius: 50%;
}

.dots {
  display: inline-flex;
  gap: 6px;
}

.dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cfcdc5;
}

.mb-win {
  position: absolute;
  left: 29px;
  top: 72px;
  width: 784px;
  height: 504px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: #f7f6f2;
  box-shadow: 0 34px 60px -30px rgba(30, 24, 12, 0.5), 0 6px 14px -8px rgba(30, 24, 12, 0.16);
}

.mb-bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 13px;
  background: #f0efea;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
  flex: none;
}

.mb-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11.5px;
  color: #6f6d63;
}

.mb-body {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 0 40px 26px;
  background: #f9f8f4;
}

.mb-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 380px;
  text-align: center;
}

.mb-badge {
  margin-bottom: 12px;
  padding: 4px 11px;
  border: 1px solid rgba(38, 37, 30, 0.14);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.6);
  font-size: 10.5px;
  font-weight: 550;
  letter-spacing: 0.02em;
  color: #4a4941;
}

.mb-lead {
  margin-bottom: 16px;
  font-size: 15px;
  line-height: 1.55;
  color: #3c3b33;
  text-wrap: balance;
}

.mb-skills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.mb-skills li {
  padding: 4px 10px;
  border: 1px solid rgba(38, 37, 30, 0.1);
  border-radius: 7px;
  background: #fff;
  font-size: 10.5px;
  color: #55544b;
  box-shadow: 0 2px 4px -2px rgba(38, 37, 30, 0.12);
}

.mb-composer {
  position: absolute;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 420px;
  max-width: calc(100% - 60px);
  height: 42px;
  padding: 0 8px 0 16px;
  border: 1px solid rgba(38, 37, 30, 0.11);
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 10px 22px -14px rgba(38, 37, 30, 0.3);
}

.mb-ph {
  font-size: 12px;
  color: #9b998e;
}

.mb-send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #26251e;
  color: #f7f7f4;
  font-size: 12px;
  line-height: 1;
  flex: none;
}
</style>
