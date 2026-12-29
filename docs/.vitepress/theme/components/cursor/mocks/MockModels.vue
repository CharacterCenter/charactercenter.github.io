<script setup>
/**
 * Frontier 卡片 1 视觉：模型选择下拉（392×392）
 */
const models = [
  { name: 'Auto', tag: '推荐', active: true },
  { name: 'Grok 4.7' },
  { name: 'GPT-5.6 Sol' },
  { name: 'Fable 5.2', tag: 'Max' },
  { name: 'Opus 5.5' },
  { name: 'Gemini 3.1 Pro' },
  { name: 'Composer 2.5' }
]
</script>

<template>
  <div class="mdl" aria-hidden="true">
    <div class="mdl-input">
      <div class="mdl-ph">让 Cursor 规划或构建任何东西</div>
      <div class="mdl-row">
        <span class="mdl-pill">∞ 智能体 ⌄</span>
        <span class="mdl-auto">Auto ⌄</span>
        <span class="mdl-grow"></span>
        <span class="mdl-send">↑</span>
      </div>
    </div>

    <ul class="mdl-menu">
      <li v-for="m in models" :key="m.name" :class="{ active: m.active }">
        <span class="name">{{ m.name }}</span>
        <span v-if="m.tag" class="tag">{{ m.tag }}</span>
        <span v-if="m.active" class="check">✓</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.mdl {
  position: relative;
  width: 392px;
  height: 392px;
  overflow: hidden;
  background: radial-gradient(80% 70% at 24% 18%, rgba(250, 248, 244, 0.9), transparent 70%),
    linear-gradient(160deg, #efede7 0%, #e5e2db 56%, #dbd8d0 100%);
  font-size: 12px;
  text-align: left;
}

.mdl-input {
  position: absolute;
  left: 32px;
  top: 58px;
  width: 286px;
  padding: 11px 12px 9px;
  border-radius: 11px;
  background: #fff;
  box-shadow: 0 16px 30px -16px rgba(38, 37, 30, 0.35), 0 2px 6px -2px rgba(38, 37, 30, 0.12);
}

.mdl-ph {
  font-size: 12px;
  color: #26251e;
}

.mdl-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 9px;
}

.mdl-pill {
  padding: 4px 9px;
  border: 1px solid rgba(38, 37, 30, 0.12);
  border-radius: 999px;
  background: #f5f4ef;
  font-size: 10.5px;
  color: #4a4941;
  white-space: nowrap;
}

.mdl-auto {
  font-size: 10.5px;
  color: #6f6d63;
}

.mdl-grow {
  flex: 1;
}

.mdl-send {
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
}

.mdl-menu {
  position: absolute;
  left: 98px;
  top: 122px;
  width: 176px;
  padding: 8px;
  border-radius: 11px;
  background: #fff;
  box-shadow: 0 24px 44px -18px rgba(38, 37, 30, 0.4), 0 4px 10px -4px rgba(38, 37, 30, 0.15);
}

.mdl-menu li {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 11.5px;
  color: #26251e;
}

.mdl-menu li.active {
  background: #efede8;
}

.mdl-menu .name {
  font-weight: 500;
}

.mdl-menu .tag {
  font-size: 9.5px;
  color: #9b998e;
  font-weight: 400;
}

.mdl-menu .check {
  margin-left: auto;
  font-size: 11px;
  color: #26251e;
}
</style>
