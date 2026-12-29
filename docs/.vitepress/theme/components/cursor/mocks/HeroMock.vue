<script setup>
/**
 * Hero 主视觉：桌面端 Cursor 窗口 + 浮动 CLI 窗口（1300×720 设计稿）
 * 纯 HTML/CSS 绘制的界面示意，用作模板占位，可整块替换为真实截图。
 */
const tasks = [
  { title: '任务控制台', add: '+70', del: '', state: '已按规划模式实现', time: '1 小时', active: true },
  { title: 'PyTorch MNIST 实验', add: '+156', del: '−21', state: '已完成，补充 AMP 支持', time: '2 小时' },
  { title: '生信分析流程', add: '+135', del: '−8', state: '完成 — 新增 FASTA 解析', time: '3 小时' },
  { title: '生物序列比对', add: '+68', del: '', state: '已实现并通过测试', time: '5 小时' },
  { title: '任务控制台', add: '+32', del: '−4', state: '已开始，正在浏览代码库', time: '1 天' }
]

const archive = [
  ['2026', '安全的智能体沙箱'],
  ['2026', '语义化代码搜索'],
  ['2025', '多人实时协作编辑'],
  ['2024', '影子工作区'],
  ['2023', '多文件编辑'],
  ['2023', '意图预测']
]
</script>

<template>
  <div class="hm" aria-hidden="true">
    <!-- 油画质感背景（抽象占位） -->
    <div class="hm-scene">
      <i class="hm-blob b1"></i>
      <i class="hm-blob b2"></i>
      <i class="hm-blob b3"></i>
    </div>

    <!-- 主窗口 -->
    <div class="hm-win">
      <div class="hm-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="hm-bar-title">Cursor 桌面端</span>
      </div>

      <div class="hm-body">
        <!-- 左：任务列表 -->
        <aside class="hm-side">
          <div class="hm-side-head">本周</div>
          <div v-for="t in tasks" :key="t.title + t.time" class="hm-task" :class="{ active: t.active }">
            <div class="hm-task-top">
              <b>{{ t.title }}</b>
              <em>{{ t.time }}</em>
            </div>
            <div class="hm-task-sub">
              <span class="add">+{{ t.add }}</span>
              <span v-if="t.del" class="del">{{ t.del }}</span>
              <span class="state">{{ t.state }}</span>
            </div>
          </div>
        </aside>

        <!-- 中：Agent 对话 -->
        <section class="hm-chat">
          <div class="hm-bubble">用附件里的文档，给我们的新公司做一个落地页。</div>
          <div class="hm-status"><i></i>思考中 6 秒</div>
          <p class="hm-muted">正在读取 about.acme.md、brand-guidelines.pdf</p>
          <p class="hm-text">
            我会做一个单页 HTML 落地页：文案取自附件文档，
            配色与字体遵循 brand-guidelines.pdf。
          </p>
          <div class="hm-file"><i></i><b>app/page.tsx</b><span class="add">+52</span><span class="del">−0</span></div>
          <div class="hm-file"><i></i><b>app/globals.css</b><span class="add">+18</span><span class="del">−0</span></div>
          <p class="hm-text">
            完成。落地页在 app/page.tsx，主题色已接入设计变量，
            可以在 localhost:3000 预览了。
          </p>
          <div class="hm-grow"></div>
          <div class="hm-composer">
            <div class="hm-ph">规划、搜索、构建任何东西…</div>
            <div class="hm-composer-row">
              <span class="hm-pill">∞ 智能体 ⌄</span>
              <span class="hm-model">Grok 4.7 ⌄</span>
              <span class="hm-grow"></span>
              <span class="hm-send">↑</span>
            </div>
          </div>
        </section>

        <!-- 右：浏览器预览 -->
        <section class="hm-preview">
          <div class="hm-browser-bar">
            <span class="nav-glyph">←</span>
            <span class="nav-glyph">→</span>
            <span class="nav-glyph">⟳</span>
            <span class="hm-url">http://localhost:3000</span>
          </div>
          <div class="hm-page">
            <h4>Acme Labs</h4>
            <p class="hm-serif">
              <mark>软件创造正在改变。我们是一群研究者、工程师和技术专家，在有用与可能的边界上不断发明创造。</mark>
            </p>
            <p class="hm-serif hm-plain">我们要学习的、要尝试的、要构建的还有很多。</p>
            <span class="hm-project">查看项目 →</span>
            <ul class="hm-archive">
              <li v-for="a in archive" :key="a[1]">
                <span>{{ a[0] }}</span>
                <span class="t">{{ a[1] }}</span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>

    <!-- 浮动 CLI 窗口 -->
    <div class="hm-cli">
      <div class="hm-cli-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="hm-bar-title">Cursor CLI</span>
      </div>
      <div class="hm-cli-body">
        <div class="hm-cli-head">
          <span class="hm-cli-prompt">&gt; agent</span>
          <b>Cursor 智能体</b>
          <span class="hm-cli-path">~/cursor/workspace · main</span>
        </div>
        <div class="hm-cli-line"><i class="dot"></i>思考中 5 秒</div>
        <div class="hm-cli-line"><i class="dot dark"></i>读取 <span class="mono">bio/sequence_alignment.py、bio/fasta.py</span></div>
        <div class="hm-cli-line"><i class="dot dark"></i>搜索 <span class="mono">"Gotoh alignment python"</span></div>
        <p class="hm-cli-text">
          我会在比对模块里加上 Gotoh 比对方法，并补上 FASTA 转换。
          先看下面的改动：
        </p>
        <div class="hm-cli-diff">
          <b>bio/sequence_alignment.py</b>
          <span class="add">+GAP_OPEN</span>
          <span class="del">−10</span>
        </div>
        <div class="hm-cli-composer">
          <div class="hm-ph">规划、搜索、构建任何东西</div>
          <div class="hm-composer-row">
            <span class="hm-pill">∞ 智能体 ⌄</span>
            <span class="hm-grow"></span>
            <span class="hm-send">↑</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hm {
  position: relative;
  width: 1300px;
  height: 720px;
  overflow: hidden;
  font-size: 12.5px;
  line-height: 1.5;
  color: #2c2b25;
  text-align: left;
}

/* ---------- 背景 ---------- */
.hm-scene {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 80% 20%, rgba(222, 182, 132, 0.7), transparent 62%),
    radial-gradient(55% 70% at 12% 78%, rgba(110, 132, 106, 0.55), transparent 66%),
    radial-gradient(45% 55% at 48% 8%, rgba(196, 206, 218, 0.7), transparent 70%),
    linear-gradient(155deg, #d9d0c1 0%, #c3b9a7 36%, #a5a291 68%, #8f9488 100%);
}

.hm-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(46px);
  mix-blend-mode: soft-light;
}

.hm-blob.b1 {
  left: -60px;
  top: 120px;
  width: 420px;
  height: 380px;
  background: #e8c79b;
}

.hm-blob.b2 {
  right: -40px;
  bottom: -80px;
  width: 520px;
  height: 420px;
  background: #6f8d6a;
}

.hm-blob.b3 {
  left: 380px;
  top: -120px;
  width: 460px;
  height: 360px;
  background: #cfd8e4;
}

/* ---------- 通用小件 ---------- */
.dots {
  display: inline-flex;
  gap: 6px;
}

.dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #d3d1c8;
  box-shadow: inset 0 0 0 1px rgba(38, 37, 30, 0.08);
}

.hm-grow {
  flex: 1;
}

.add {
  color: #1f8a65;
}

.del {
  color: #c0453a;
}

/* ---------- 主窗口 ---------- */
.hm-win {
  position: absolute;
  left: 113px;
  top: 50px;
  width: 1076px;
  height: 615px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: #f8f7f3;
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 40px 70px -30px rgba(32, 26, 16, 0.5), 0 8px 18px -8px rgba(32, 26, 16, 0.18);
}

.hm-bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 34px;
  padding: 0 14px;
  background: #edece7;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
  flex: none;
}

.hm-bar-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: #6f6d63;
}

.hm-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 212px minmax(0, 1fr) 338px;
}

/* ---------- 左侧任务 ---------- */
.hm-side {
  padding: 14px 10px;
  background: #f0efea;
  border-right: 1px solid rgba(38, 37, 30, 0.07);
  overflow: hidden;
}

.hm-side-head {
  padding: 2px 6px 10px;
  font-size: 11px;
  font-weight: 500;
  color: #8b897e;
}

.hm-task {
  padding: 8px 7px;
  border-radius: 7px;
}

.hm-task.active {
  background: rgba(38, 37, 30, 0.055);
}

.hm-task-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 3px;
}

.hm-task-top b {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  font-weight: 550;
  color: #26251e;
}

.hm-task-top em {
  flex: none;
  font-style: normal;
  font-size: 10px;
  color: #9b998e;
}

.hm-task-sub {
  display: flex;
  align-items: baseline;
  gap: 5px;
  font-size: 10.5px;
  white-space: nowrap;
  overflow: hidden;
}

.hm-task-sub .state {
  overflow: hidden;
  text-overflow: ellipsis;
  color: #8b897e;
}

/* ---------- 中间对话 ---------- */
.hm-chat {
  display: flex;
  flex-direction: column;
  gap: 11px;
  min-width: 0;
  padding: 16px 18px 14px;
  background: #faf9f6;
  overflow: hidden;
}

.hm-bubble {
  padding: 9px 13px;
  border-radius: 10px;
  background: #eceae4;
  color: #26251e;
  font-size: 12.5px;
}

.hm-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #8b897e;
}

.hm-status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #b3b1a6;
}

.hm-muted {
  font-size: 11px;
  color: #9b998e;
}

.hm-text {
  font-size: 12.5px;
  line-height: 1.55;
  color: #2c2b25;
  text-wrap: pretty;
}

.hm-file {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 10px;
  border: 1px solid rgba(38, 37, 30, 0.08);
  border-radius: 8px;
  background: #f1efea;
  font-size: 11.5px;
}

.hm-file i {
  width: 11px;
  height: 13px;
  border: 1.2px solid #9b998e;
  border-radius: 2px;
  flex: none;
}

.hm-file b {
  font-weight: 550;
  font-family: var(--cx-mono);
  font-size: 11px;
  color: #26251e;
}

.hm-composer {
  padding: 9px 11px 8px;
  border: 1px solid rgba(38, 37, 30, 0.11);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 14px -10px rgba(38, 37, 30, 0.25);
}

.hm-ph {
  font-size: 11.5px;
  color: #9b998e;
}

.hm-composer-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.hm-pill {
  padding: 3px 8px;
  border-radius: 999px;
  background: #eceae4;
  font-size: 10.5px;
  color: #4a4941;
  white-space: nowrap;
}

.hm-model {
  font-size: 10.5px;
  color: #6f6d63;
  white-space: nowrap;
}

.hm-send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #26251e;
  color: #f7f7f4;
  font-size: 11px;
  line-height: 1;
  flex: none;
}

/* ---------- 右侧浏览器预览 ---------- */
.hm-preview {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: #fffdf9;
  border-left: 1px solid rgba(38, 37, 30, 0.07);
  overflow: hidden;
}

.hm-browser-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-bottom: 1px solid rgba(38, 37, 30, 0.07);
  flex: none;
}

.nav-glyph {
  font-size: 11px;
  color: #8b897e;
  line-height: 1;
}

.hm-url {
  flex: 1;
  height: 21px;
  padding: 0 9px;
  border-radius: 6px;
  background: #f0efea;
  font-size: 10.5px;
  line-height: 21px;
  color: #6f6d63;
}

.hm-page {
  padding: 22px 22px 0;
  font-family: Georgia, 'Times New Roman', serif;
  overflow: hidden;
}

.hm-page h4 {
  margin-bottom: 16px;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #1c1b16;
}

.hm-serif {
  font-size: 13.5px;
  line-height: 1.7;
  color: #2a2922;
}

.hm-serif mark {
  background: #c9d8f4;
  color: inherit;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  padding: 2px 0;
}

.hm-plain {
  margin-top: 12px;
  color: #4a4941;
}

.hm-project {
  display: inline-block;
  margin-top: 14px;
  padding-bottom: 2px;
  border-bottom: 1px solid rgba(38, 37, 30, 0.5);
  font-size: 12px;
  color: #2a2922;
}

.hm-archive {
  margin-top: 20px;
}

.hm-archive li {
  display: flex;
  gap: 16px;
  padding: 9px 0;
  border-top: 1px solid rgba(38, 37, 30, 0.07);
  font-size: 12px;
  color: #a5a398;
}

.hm-archive .t {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- 浮动 CLI 窗口 ---------- */
.hm-cli {
  position: absolute;
  left: 790px;
  top: 326px;
  width: 480px;
  height: 387px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: #fbfaf7;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 36px 64px -24px rgba(28, 22, 12, 0.5), 0 10px 20px -10px rgba(28, 22, 12, 0.2);
  font-size: 11.5px;
}

.hm-cli-bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 30px;
  padding: 0 12px;
  background: #edece7;
  border-bottom: 1px solid rgba(38, 37, 30, 0.08);
  flex: none;
}

.hm-cli-bar .hm-bar-title {
  font-size: 11.5px;
}

.hm-cli-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-height: 0;
  padding: 12px 16px 12px;
  overflow: hidden;
}

.hm-cli-head {
  display: flex;
  flex-direction: column;
  gap: 1px;
  line-height: 1.4;
}

.hm-cli-prompt {
  font-family: var(--cx-mono);
  font-size: 10.5px;
  color: #8b897e;
}

.hm-cli-head b {
  font-size: 12.5px;
  font-weight: 550;
  color: #26251e;
}

.hm-cli-path {
  font-family: var(--cx-mono);
  font-size: 10px;
  color: #9b998e;
}

.hm-cli-line {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 10.5px;
  color: #6f6d63;
  white-space: nowrap;
}

.hm-cli-line .mono {
  font-family: var(--cx-mono);
  font-size: 10px;
  color: #55544b;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #c2c0b5;
  flex: none;
  align-self: center;
}

.dot.dark {
  background: #55544b;
}

.hm-cli-text {
  font-size: 11.5px;
  line-height: 1.5;
  color: #2c2b25;
  text-wrap: pretty;
}

.hm-cli-diff {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: 1px solid rgba(38, 37, 30, 0.09);
  border-radius: 7px;
  background: #f2f0ea;
  font-family: var(--cx-mono);
  font-size: 10.5px;
  white-space: nowrap;
}

.hm-cli-diff b {
  font-weight: 550;
  color: #26251e;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hm-cli-composer {
  margin-top: auto;
  padding: 8px 10px 7px;
  border: 1px solid rgba(38, 37, 30, 0.11);
  border-radius: 9px;
  background: #fff;
}

.hm-cli-composer .hm-ph {
  font-size: 11px;
}

.hm-cli-composer .hm-composer-row {
  margin-top: 7px;
}
</style>
