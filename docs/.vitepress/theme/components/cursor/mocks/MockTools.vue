<script setup>
/**
 * 特性 3 视觉：Slack 协作 + 终端 CLI（840×650）
 */
const messages = [
  { from: 'swhithmore', time: '5 分钟', text: '要是能从这里直接跳到 1.0 的更新日志就好了。' },
  { from: 'eric', time: '4 分钟', text: '没问题' },
  { from: 'cursor', time: '3 分钟', text: '我正在更新文档和示例，完成后会提一个 PR。', app: true }
]
</script>

<template>
  <div class="mt" aria-hidden="true">
    <div class="mt-bg"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>

    <!-- Slack 窗口 -->
    <div class="mt-slack">
      <div class="mt-titlebar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="mt-title">Slack</span>
      </div>
      <div class="mt-slack-body">
        <div class="mt-slack-head">
          <div>
            <b>#feature-realtime-sync</b>
            <span>8 位成员</span>
          </div>
          <span class="mt-slack-btn"></span>
        </div>
        <div v-for="m in messages" :key="m.from" class="mt-msg">
          <div class="mt-msg-head">
            <b>{{ m.from }}</b>
            <em>{{ m.time }}</em>
          </div>
          <p>{{ m.text }}</p>
          <span v-if="m.app" class="mt-app-tag">应用</span>
          <span v-if="m.app" class="mt-pr">查看 PR</span>
        </div>
      </div>
    </div>

    <!-- CLI 窗口 -->
    <div class="mt-cli">
      <div class="mt-titlebar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="mt-title">cursor-agent</span>
      </div>
      <div class="mt-cli-body">
        <div class="mt-cli-head">
          <span class="prompt">&gt; agent</span>
          <b>Cursor 智能体</b>
          <span class="path">~/workspace/research · main</span>
        </div>
        <div class="mt-cli-input">
          <span class="plus">+</span>
          <span>规划、搜索、构建任何东西</span>
        </div>
        <div class="mt-cli-model">GPT-5.6 Sol Extra High Fast</div>
        <div class="mt-cli-hint">/ 命令 · @ 文件 · ! 终端</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mt {
  position: relative;
  width: 840px;
  height: 650px;
  overflow: hidden;
  color: #2c2b25;
  font-size: 11.5px;
  line-height: 1.5;
  text-align: left;
}

.mt-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 44% at 50% 6%, rgba(214, 222, 222, 0.9), transparent 70%),
    radial-gradient(70% 46% at 22% 78%, rgba(88, 102, 78, 0.75), transparent 72%),
    radial-gradient(60% 40% at 84% 66%, rgba(150, 146, 110, 0.7), transparent 70%),
    linear-gradient(178deg, #c9cfcb 0%, #a9b2a8 34%, #7d8a76 62%, #5d6a58 100%);
}

.mt-bg .b1 {
  position: absolute;
  left: 10%;
  top: 46%;
  width: 70%;
  height: 150px;
  background: rgba(236, 230, 214, 0.35);
  filter: blur(50px);
  border-radius: 50%;
}

.mt-bg .b2 {
  position: absolute;
  right: -6%;
  bottom: 6%;
  width: 46%;
  height: 180px;
  background: rgba(44, 56, 40, 0.5);
  filter: blur(46px);
  border-radius: 50%;
}

.mt-bg .b3 {
  position: absolute;
  left: -4%;
  top: -4%;
  width: 40%;
  height: 140px;
  background: rgba(226, 232, 234, 0.6);
  filter: blur(44px);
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

.mt-titlebar {
  position: relative;
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 13px;
  background: #f0efea;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
  flex: none;
}

.mt-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11.5px;
  color: #6f6d63;
  white-space: nowrap;
}

/* Slack 窗口 */
.mt-slack {
  position: absolute;
  left: 77px;
  top: 43px;
  width: 547px;
  height: 338px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: #fdfcf9;
  box-shadow: 0 28px 48px -24px rgba(24, 30, 22, 0.5), 0 6px 14px -8px rgba(24, 30, 22, 0.18);
}

.mt-slack-body {
  flex: 1;
  padding: 14px 20px;
  overflow: hidden;
}

.mt-slack-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
}

.mt-slack-head b {
  display: block;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #1c1b16;
}

.mt-slack-head span {
  font-size: 10.5px;
  color: #8b897e;
}

.mt-slack-btn {
  width: 64px;
  height: 24px;
  border: 1px solid rgba(38, 37, 30, 0.18);
  border-radius: 6px;
}

.mt-msg {
  padding-top: 12px;
}

.mt-msg-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 2px;
}

.mt-msg-head b {
  font-size: 12px;
  font-weight: 650;
  color: #1c1b16;
}

.mt-msg-head em {
  font-style: normal;
  font-size: 10px;
  color: #9b998e;
}

.mt-msg p {
  font-size: 12px;
  line-height: 1.5;
  color: #33322b;
}

.mt-app-tag {
  display: inline-block;
  margin-top: 6px;
  margin-right: 6px;
  padding: 1px 5px;
  border-radius: 3px;
  background: #e8e6df;
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #6f6d63;
  vertical-align: middle;
}

.mt-pr {
  display: inline-block;
  margin-top: 6px;
  padding: 3px 9px;
  border-radius: 5px;
  background: #1f7a54;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  vertical-align: middle;
}

/* CLI 窗口 */
.mt-cli {
  position: absolute;
  left: 214px;
  top: 248px;
  width: 580px;
  height: 430px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: #faf9f5;
  box-shadow: 0 34px 58px -26px rgba(20, 24, 16, 0.55), 0 8px 16px -8px rgba(20, 24, 16, 0.2);
}

.mt-cli-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 22px 18px;
  overflow: hidden;
}

.mt-cli-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 24px;
  line-height: 1.45;
}

.mt-cli-head .prompt {
  font-family: var(--cx-mono);
  font-size: 11px;
  color: #8b897e;
}

.mt-cli-head b {
  font-size: 13.5px;
  font-weight: 550;
  color: #26251e;
}

.mt-cli-head .path {
  font-family: var(--cx-mono);
  font-size: 10.5px;
  color: #9b998e;
}

.mt-cli-input {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  margin-top: 18px;
  padding: 0 12px;
  border: 1px solid rgba(38, 37, 30, 0.14);
  border-radius: 8px;
  background: #fff;
  font-size: 12px;
  color: #4a4941;
}

.mt-cli-input .plus {
  color: #9b998e;
  font-size: 15px;
  line-height: 1;
}

.mt-cli-model {
  margin-top: 14px;
  font-family: var(--cx-mono);
  font-size: 11px;
  color: #6f6d63;
}

.mt-cli-hint {
  margin-top: 8px;
  font-family: var(--cx-mono);
  font-size: 11px;
  color: #9b998e;
}
</style>
