<script setup>
/**
 * Frontier 卡片 3 视觉：代码编辑器拼贴（392×220）
 * 用色条模拟语法高亮，纯装饰。
 */
const colors = {
  kw: '#c792ea',
  fn: '#82aaff',
  str: '#c3e88d',
  cm: '#5c6a72',
  var: '#d6d9c8',
  num: '#f78c6c',
  grn: '#2f6f4f',
  grn2: '#9ad48a',
  dim: '#3d4a3a'
}

const paneA = [
  [['kw', 14], ['fn', 30], ['var', 16]],
  [['var', 22], ['kw', 12], ['str', 30]],
  [['cm', 46]],
  [['kw', 18], ['var', 28], ['num', 8]],
  [['var', 12], ['fn', 22], ['kw', 10], ['var', 14]],
  [['cm', 30], ['str', 16]],
  [['kw', 10], ['var', 40]],
  [['fn', 18], ['var', 22], ['num', 9]],
  [['var', 26], ['kw', 14], ['fn', 18]]
]

const paneB = [
  [['grn2', 30], ['str', 22]],
  [['grn2', 14], ['kw', 16], ['grn2', 26]],
  [['grn2', 40]],
  [['kw', 12], ['grn2', 34], ['num', 10]],
  [['grn2', 24], ['str', 18]],
  [['cm', 28], ['grn2', 20]],
  [['grn2', 36], ['kw', 12]],
  [['str', 22], ['grn2', 30]]
]

const paneC = [
  [['var', 26], ['kw', 12]],
  [['fn', 34], ['var', 12]],
  [['cm', 20], ['str', 30]],
  [['kw', 10], ['var', 38]],
  [['fn', 22], ['num', 8], ['var', 20]],
  [['str', 30], ['kw', 12]],
  [['var', 18], ['fn', 24]],
  [['cm', 36]]
]

const bottom = [
  ['main.ts', 38, '#9ad48a'],
  ['agent.ts', 46, '#82aaff'],
  ['view.tsx', 34, '#c792ea'],
  ['store.ts', 40, '#c3e88d'],
  ['sync.py', 30, '#f78c6c'],
  ['index.css', 44, '#d6d9c8'],
  ['server.go', 36, '#82aaff'],
  ['utils.ts', 28, '#c3e88d']
]
</script>

<template>
  <div class="mcd" aria-hidden="true">
    <div class="pane pane-a">
      <div v-for="(line, i) in paneA" :key="i" class="ln">
        <i v-for="(seg, j) in line" :key="j" :style="{ width: seg[1] + 'px', background: colors[seg[0]] }"></i>
      </div>
    </div>

    <div class="pane pane-b">
      <div v-for="(line, i) in paneB" :key="i" class="ln">
        <i v-for="(seg, j) in line" :key="j" :style="{ width: seg[1] + 'px', background: colors[seg[0]] }"></i>
      </div>
    </div>

    <div class="pane pane-c">
      <div v-for="(line, i) in paneC" :key="i" class="ln">
        <i v-for="(seg, j) in line" :key="j" :style="{ width: seg[1] + 'px', background: colors[seg[0]] }"></i>
      </div>
    </div>

    <div class="term">
      <div v-for="t in bottom" :key="t[0]" class="term-row">
        <span class="file">{{ t[0] }}</span>
        <i :style="{ width: t[1] + 'px', background: t[2] }"></i>
        <i class="rest"></i>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mcd {
  position: relative;
  width: 392px;
  height: 220px;
  overflow: hidden;
  background: #10130d;
  text-align: left;
}

.pane {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  overflow: hidden;
}

.pane-a {
  left: 0;
  top: 0;
  width: 44%;
  height: 62%;
  background: #171b13;
}

.pane-b {
  left: 44%;
  top: 0;
  width: 26%;
  height: 62%;
  padding-top: 12px;
  background: linear-gradient(180deg, #2e7b52 0%, #246342 46%, #1d5036 100%);
}

.pane-c {
  left: 70%;
  top: 0;
  width: 30%;
  height: 62%;
  background: #141812;
}

.ln {
  display: flex;
  gap: 4px;
  height: 4px;
  flex: none;
}

.ln i {
  display: block;
  height: 100%;
  border-radius: 1px;
  flex: none;
}

.term {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 38%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
  padding: 9px 12px;
  background: #0c0f0a;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.term-row {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
}

.term-row .file {
  width: 52px;
  font-family: var(--cx-mono);
  font-size: 7.5px;
  color: #9fb08a;
  flex: none;
  white-space: nowrap;
}

.term-row i {
  display: block;
  height: 3px;
  border-radius: 1px;
  flex: none;
  opacity: 0.75;
}

.term-row .rest {
  flex: 1;
  background: #27301f;
}
</style>
