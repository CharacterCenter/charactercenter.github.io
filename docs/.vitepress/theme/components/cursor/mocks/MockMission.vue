<script setup>
/**
 * 特性 1 视觉：对话式规划 + PRD 文档（840×680）
 */
const questions = [
  '手势（三指上滑）',
  '键盘快捷键（如 F3 或 Cmd+F3）',
  '键盘和按钮都可以'
]

const tasks = [
  '在 useAppStore.ts 中新增多人模式',
  '新建 MissionControlView.tsx 组件',
  '更新 AppManager.tsx 以应用 expose 模式。'
]
</script>

<template>
  <div class="mm" aria-hidden="true">
    <div class="mm-bg"></div>

    <div class="mm-win">
      <!-- 左：对话 -->
      <div class="mm-chat">
        <span class="dots"><i></i><i></i><i></i></span>
        <div class="mm-chat-title">任务控制台</div>

        <div class="mm-bubble">帮我规划一个 Mission Control 界面，类似 macOS 的调度中心。</div>

        <div class="mm-lines">
          <span>思考 4 秒</span>
          <span>读取 AppManager.swift</span>
          <span>搜索窗口管理相关代码</span>
        </div>

        <div class="mm-file"><b>feature-prd.md</b><span class="add">+68</span></div>

        <p class="mm-text">
          我已在 feature-prd.md 中起草了 PRD。开始动手前，先确认几个问题：
        </p>

        <div class="mm-card">
          <div class="mm-card-label">待确认问题</div>
          <div class="mm-card-q">Mission Control 用什么方式触发？</div>
          <ol class="mm-options">
            <li v-for="(q, i) in questions" :key="q">
              <span class="num">{{ i + 1 }}</span>{{ q }}
            </li>
          </ol>
          <div class="mm-card-foot">
            <span class="skip">跳过</span>
            <span class="cont">继续</span>
          </div>
        </div>

        <div class="mm-grow"></div>

        <div class="mm-composer">
          <div class="mm-ph">继续补充说明…</div>
          <div class="mm-composer-row">
            <span class="mm-pill">∞ 规划 ⌄</span>
            <span class="mm-model">Grok 4.7 ⌄</span>
            <span class="mm-grow"></span>
            <span class="mm-send">↑</span>
          </div>
        </div>
      </div>

      <!-- 右：文档 -->
      <div class="mm-doc">
        <div class="mm-tabs">
          <span class="tab active">feature-prd.md <i>×</i></span>
          <span class="tab">preview.ts</span>
        </div>
        <div class="mm-crumb">规划 › feature-prd.md</div>
        <h4>Mission Control 界面</h4>
        <p>把所有已打开的窗口缩放成预览网格，点选即可把任意窗口调到最前。</p>

        <h5>触发方式</h5>
        <p>菜单栏 MenuBar.tsx 中的菜单项（显示 › Mission Control）、快捷键 F3，或双击桌面。</p>

        <h5>视图行为</h5>
        <p>把现有窗口以弹性动画叠成实时预览网格，并带共享元素过渡。</p>

        <div class="mm-tasks-label">3 项任务</div>
        <ul class="mm-tasks">
          <li v-for="(t, i) in tasks" :key="t">
            <i :class="{ done: i === 2 }"></i>{{ t }}
          </li>
          <li class="ghost"><i></i>添加任务，或按 ⌘K 生成…</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mm {
  position: relative;
  width: 840px;
  height: 680px;
  overflow: hidden;
  color: #2c2b25;
  font-size: 11.5px;
  line-height: 1.5;
  text-align: left;
}

.mm-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 70% at 82% 16%, rgba(244, 232, 214, 0.85), transparent 64%),
    radial-gradient(52% 64% at 12% 86%, rgba(180, 168, 148, 0.6), transparent 68%),
    linear-gradient(136deg, #dedad1 0%, #cbc7bd 48%, #b9b5aa 100%);
}

.dots {
  display: inline-flex;
  gap: 6px;
  margin-bottom: 10px;
}

.dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #cfcdc5;
}

.add {
  color: #1f8a65;
}

.mm-grow {
  flex: 1;
}

.mm-win {
  position: absolute;
  inset: 22px;
  display: grid;
  grid-template-columns: 318px minmax(0, 1fr);
  border-radius: 11px;
  overflow: hidden;
  background: #fbfaf7;
  box-shadow: 0 36px 60px -30px rgba(32, 26, 16, 0.45), 0 6px 14px -8px rgba(32, 26, 16, 0.15);
}

/* 左：对话 */
.mm-chat {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 16px 14px;
  border-right: 1px solid rgba(38, 37, 30, 0.08);
  overflow: hidden;
}

.mm-chat-title {
  font-size: 12px;
  font-weight: 550;
  color: #26251e;
}

.mm-bubble {
  padding: 9px 12px;
  border-radius: 10px;
  background: #eceae4;
  color: #26251e;
  font-size: 11.5px;
}

.mm-lines {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 10.5px;
  color: #9b998e;
}

.mm-file {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  padding: 6px 10px;
  border: 1px solid rgba(38, 37, 30, 0.08);
  border-radius: 7px;
  background: #f1efea;
  font-family: var(--cx-mono);
  font-size: 10.5px;
}

.mm-file b {
  font-weight: 550;
  color: #26251e;
}

.mm-text {
  font-size: 11.5px;
  line-height: 1.5;
  color: #33322b;
  text-wrap: pretty;
}

.mm-card {
  padding: 10px 11px 9px;
  border: 1px solid rgba(38, 37, 30, 0.09);
  border-radius: 9px;
  background: #f5f3ee;
}

.mm-card-label {
  margin-bottom: 3px;
  font-size: 9.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9b998e;
}

.mm-card-q {
  margin-bottom: 7px;
  font-size: 11px;
  font-weight: 550;
  color: #26251e;
}

.mm-options {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mm-options li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  color: #4a4941;
}

.mm-options .num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: #e7e4dd;
  font-size: 9px;
  color: #6f6d63;
  flex: none;
}

.mm-card-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
  font-size: 10px;
}

.mm-card-foot .skip {
  color: #8b897e;
}

.mm-card-foot .cont {
  padding: 3px 9px;
  border-radius: 999px;
  background: #26251e;
  color: #f7f7f4;
}

.mm-composer {
  padding: 9px 11px 8px;
  border: 1px solid rgba(38, 37, 30, 0.11);
  border-radius: 11px;
  background: #fff;
}

.mm-ph {
  font-size: 11px;
  color: #9b998e;
}

.mm-composer-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
}

.mm-pill {
  padding: 3px 8px;
  border-radius: 999px;
  background: #eceae4;
  font-size: 10px;
  color: #4a4941;
}

.mm-model {
  font-size: 10px;
  color: #6f6d63;
}

.mm-send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #26251e;
  color: #f7f7f4;
  font-size: 10px;
  line-height: 1;
}

/* 右：文档 */
.mm-doc {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0 24px 16px;
  background: #fdfcf9;
  overflow: hidden;
}

.mm-tabs {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 34px;
  margin: 0 -24px;
  padding: 0 20px;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
  font-size: 10.5px;
  color: #8b897e;
  flex: none;
}

.mm-tabs .tab.active {
  color: #26251e;
  font-weight: 500;
}

.mm-tabs .tab i {
  font-style: normal;
  margin-left: 4px;
  color: #9b998e;
}

.mm-crumb {
  margin: 14px 0 14px;
  font-size: 10px;
  color: #9b998e;
}

.mm-doc h4 {
  margin-bottom: 10px;
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: #1c1b16;
}

.mm-doc h5 {
  margin: 14px 0 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: #26251e;
}

.mm-doc p {
  font-size: 11.5px;
  line-height: 1.6;
  color: #4a4941;
  text-wrap: pretty;
}

.mm-tasks-label {
  margin: 18px 0 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(38, 37, 30, 0.08);
  font-size: 10.5px;
  font-weight: 550;
  color: #6f6d63;
}

.mm-tasks {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mm-tasks li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #33322b;
}

.mm-tasks li i {
  width: 13px;
  height: 13px;
  border: 1.2px solid #c2c0b5;
  border-radius: 50%;
  flex: none;
}

.mm-tasks li i.done {
  background: #26251e;
  border-color: #26251e;
  box-shadow: inset 0 0 0 2.5px #fdfcf9;
}

.mm-tasks li.ghost {
  color: #b0aea3;
}

.mm-tasks li.ghost i {
  border-style: dashed;
  border-color: #d5d3ca;
}
</style>
