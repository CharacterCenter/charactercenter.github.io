<script setup>
/**
 * Frontier 卡片 2 视觉：手机端任务列表（392×378，手机底部裁切）
 */
const repos = [
  { title: '修复 iOS 上的登录跳转', sub: '进行中 · cursor/mobile', tint: '#5b8def' },
  { title: '给公开路由加上限流', sub: '进行中 · cursor/api', tint: '#5b8def' },
  { title: '缓存仓库搜索结果', sub: '进行中 · cursor/web', tint: '#5b8def' },
  { title: '排查不稳定的 CI 分片', sub: '进行中 · cursor/infra', tint: '#5b8def' }
]
</script>

<template>
  <div class="mob" aria-hidden="true">
    <div class="mob-bg"><i class="p1"></i><i class="p2"></i></div>

    <div class="mob-phone">
      <div class="mob-screen">
        <div class="mob-island"></div>
        <h4>全部仓库</h4>
        <div class="mob-sub">最近</div>
        <ul class="mob-list">
          <li v-for="r in repos" :key="r.title">
            <i class="spark">✦</i>
            <div class="mob-txt">
              <b>{{ r.title }}</b>
              <span>{{ r.sub }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mob {
  position: relative;
  width: 392px;
  height: 378px;
  overflow: hidden;
  text-align: left;
}

.mob-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 70% at 78% 16%, rgba(238, 226, 208, 0.9), transparent 66%),
    radial-gradient(50% 60% at 12% 84%, rgba(120, 116, 100, 0.55), transparent 70%),
    linear-gradient(140deg, #d6d0c4 0%, #c2bbab 50%, #aaa392 100%);
}

.mob-bg .p1 {
  position: absolute;
  left: 8%;
  top: 12%;
  width: 50%;
  height: 130px;
  border-radius: 50%;
  background: rgba(244, 236, 220, 0.6);
  filter: blur(40px);
}

.mob-bg .p2 {
  position: absolute;
  right: 4%;
  bottom: 8%;
  width: 44%;
  height: 140px;
  border-radius: 50%;
  background: rgba(90, 84, 70, 0.4);
  filter: blur(42px);
}

.mob-phone {
  position: absolute;
  left: 50%;
  top: 22px;
  width: 252px;
  height: 430px;
  transform: translateX(-50%);
  padding: 8px;
  border-radius: 38px;
  background: #101010;
  box-shadow: 0 30px 50px -24px rgba(20, 16, 10, 0.55), 0 6px 14px -8px rgba(20, 16, 10, 0.2);
}

.mob-screen {
  position: relative;
  height: 100%;
  padding: 0 18px;
  border-radius: 31px;
  background: #fbfaf7;
  overflow: hidden;
}

.mob-island {
  width: 78px;
  height: 22px;
  margin: 10px auto 20px;
  border-radius: 999px;
  background: #101010;
}

.mob-screen h4 {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #1c1b16;
}

.mob-sub {
  margin: 12px 0 6px;
  font-size: 10.5px;
  color: #9b998e;
}

.mob-list {
  display: flex;
  flex-direction: column;
}

.mob-list li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 11px 0;
  border-bottom: 1px solid rgba(38, 37, 30, 0.07);
}

.mob-list .spark {
  margin-top: 1px;
  font-style: normal;
  font-size: 11px;
  color: #6f9bd8;
  flex: none;
}

.mob-txt {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.mob-txt b {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
  color: #26251e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mob-txt span {
  font-size: 10px;
  color: #9b998e;
}
</style>
