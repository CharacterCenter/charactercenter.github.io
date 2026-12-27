<template>
  <div class="hm" aria-hidden="true">
    <div class="hm-glow"></div>
    <div class="hm-win">
      <div class="hm-bar">
        <span class="hm-dots">
          <i class="d1"></i><i class="d2"></i><i class="d3"></i>
        </span>
        <span class="hm-title">CharacterCenter <em>角色中心</em></span>
        <span class="hm-spacer"></span>
        <span class="hm-note">开源免费 · 谨防收费</span>
      </div>

      <div class="hm-body">
        <div class="hm-left">
          <div class="hm-topbar">
            <span class="hm-chip">历史记录 · 6</span>
            <span class="hm-spacer"></span>
            <span class="hm-seg"><b>2K</b><i>1K</i></span>
            <span class="hm-chip">动作 · 站立</span>
          </div>

          <div class="hm-canvas">
            <div class="hm-frame">
              <div class="hm-portrait">
                <svg viewBox="0 0 80 100">
                  <circle cx="40" cy="37" r="14" />
                  <path d="M12 100C13 77 25 63 40 63s27 14 28 37Z" />
                  <path d="M25 37c-2-17 5-24 15-24s17 7 15 24l2 38H50l-1-26c-4-6-14-6-18 0l-1 26H23Z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="hm-meta">
            <span>1248 × 1664</span>
            <span>3:4</span>
            <span>生成耗时 1:17</span>
            <span class="hm-meta-btn">浏览提示词</span>
          </div>
        </div>

        <div class="hm-right">
          <div class="hm-panel-title">角色属性</div>
          <div class="hm-field">
            <span class="k">角色名</span>
            <span class="v">林小满</span>
          </div>
          <div class="hm-tags">
            <span class="hm-tag">18-35岁</span>
            <span class="hm-tag">女</span>
          </div>

          <div class="hm-panel-title">角色参数</div>
          <div class="hm-list">
            <div class="hm-item"><span>发型</span><b>长发</b></div>
            <div class="hm-item"><span>上身服装</span><b>针织衫</b></div>
            <div class="hm-item"><span>下身服装</span><b>半身裙</b></div>
            <div class="hm-item"><span>动作</span><b>站立</b></div>
            <div class="hm-item"><span>输出选择</span><b>全身正视图</b></div>
          </div>

          <div class="hm-gen">生成角色图</div>
        </div>
      </div>
    </div>

    <div class="hm-float f1"><span class="dot"></span>实时提示词</div>
    <div class="hm-float f2"><span class="dot"></span>参考图 × 7</div>
  </div>
</template>

<style scoped>
.hm {
  position: relative;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  padding: 18px 8px;
}
.hm-glow {
  position: absolute;
  inset: 6% -6% 4% -2%;
  background:
    radial-gradient(60% 60% at 30% 30%, rgba(0, 120, 212, 0.42), transparent 70%),
    radial-gradient(55% 55% at 78% 78%, rgba(123, 93, 220, 0.36), transparent 70%);
  filter: blur(44px);
  z-index: 0;
}
.hm-win {
  position: relative;
  z-index: 1;
  border-radius: 10px;
  border: 1px solid #33363c;
  background: #1a1b1e;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.03) inset;
  overflow: hidden;
  transform: perspective(1400px) rotateY(-7deg) rotateX(2deg);
  transform-origin: center;
  transition: transform 0.4s ease;
}
.hm:hover .hm-win {
  transform: perspective(1400px) rotateY(-2deg) rotateX(0deg);
}
.hm-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 10px;
  background: #18191b;
  border-bottom: 1px solid #2b2d31;
  font-size: 10px;
}
.hm-dots {
  display: inline-flex;
  gap: 5px;
}
.hm-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3e4147;
}
.hm-dots .d1 { background: #c42b1c; }
.hm-dots .d2 { background: #c99a2e; }
.hm-dots .d3 { background: #2f9a54; }
.hm-title {
  color: #cfd3d8;
  font-weight: 600;
  letter-spacing: 0.2px;
}
.hm-title em {
  font-style: normal;
  color: #7d8690;
  font-weight: 500;
  margin-left: 3px;
}
.hm-spacer { flex: 1; }
.hm-note {
  color: #6f7780;
  font-size: 9px;
  white-space: nowrap;
}
.hm-body {
  display: flex;
  min-height: 252px;
}
.hm-left {
  flex: 1;
  min-width: 0;
  padding: 10px;
  background:
    radial-gradient(220px 160px at 12% 0%, rgba(0, 120, 212, 0.2), transparent 70%),
    linear-gradient(160deg, #1e2126, #15171a);
  border-right: 1px solid #2b2d31;
  display: flex;
  flex-direction: column;
}
.hm-topbar {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 9px;
}
.hm-chip {
  font-size: 8.5px;
  color: #a9b1ba;
  padding: 3px 6px;
  border-radius: 3px;
  background: #24262a;
  border: 1px solid #34373c;
  white-space: nowrap;
}
.hm-seg {
  display: inline-flex;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid #34373c;
  font-size: 8.5px;
}
.hm-seg b,
.hm-seg i {
  padding: 3px 5px;
  font-weight: 600;
}
.hm-seg b {
  background: #0078d4;
  color: #fff;
  font-style: normal;
}
.hm-seg i {
  background: #24262a;
  color: #8d959e;
}
.hm-canvas {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
}
.hm-frame {
  width: 104px;
  aspect-ratio: 3 / 4;
  border-radius: 8px;
  background: linear-gradient(160deg, #1b6fb8 0%, #134c80 55%, #0c2640 100%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  position: relative;
}
.hm-frame::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.12), transparent 45%);
}
.hm-portrait {
  width: 78%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.hm-portrait svg {
  width: 100%;
  fill: rgba(255, 255, 255, 0.82);
  margin-bottom: -2%;
}
.hm-meta {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 8.5px;
  color: #8f98a3;
  padding-top: 4px;
  white-space: nowrap;
  overflow: hidden;
}
.hm-meta-btn {
  margin-left: auto;
  padding: 3px 7px;
  border-radius: 3px;
  background: #23262b;
  border: 1px solid #3a3f46;
  color: #c6ced6;
}
.hm-right {
  width: 44%;
  flex: none;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: #1c1d20;
}
.hm-panel-title {
  font-size: 8.5px;
  font-weight: 700;
  color: #6f7882;
  letter-spacing: 0.6px;
}
.hm-field {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 4px;
  background: #232529;
  border: 1px solid #303339;
  font-size: 9px;
}
.hm-field .k { color: #7f8892; }
.hm-field .v { color: #e4e8ec; font-weight: 600; }
.hm-tags {
  display: flex;
  gap: 5px;
}
.hm-tag {
  font-size: 8.5px;
  padding: 3px 6px;
  border-radius: 3px;
  background: rgba(0, 120, 212, 0.18);
  border: 1px solid rgba(79, 193, 255, 0.32);
  color: #8fd4ff;
}
.hm-list {
  display: flex;
  flex-direction: column;
  border: 1px solid #2f3237;
  border-radius: 4px;
  overflow: hidden;
}
.hm-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 7px;
  font-size: 8.5px;
  background: #222428;
  border-bottom: 1px solid #2d3035;
}
.hm-item:last-child { border-bottom: none; }
.hm-item span { color: #848d96; }
.hm-item span { flex: none; }
.hm-item b { color: #dfe4e9; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hm-gen {
  margin-top: auto;
  height: 27px;
  border-radius: 4px;
  background: linear-gradient(180deg, #1a8ce8, #0078d4);
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(0, 120, 212, 0.35);
}
.hm-float {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 600;
  color: #dde5ec;
  background: rgba(34, 37, 42, 0.92);
  border: 1px solid #3c424b;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(6px);
  white-space: nowrap;
}
.hm-float .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4fc1ff;
  box-shadow: 0 0 10px rgba(79, 193, 255, 0.8);
}
.hm-float.f1 {
  top: -8px;
  right: 18px;
  animation: floaty 5.5s ease-in-out infinite;
}
.hm-float.f2 {
  right: 0;
  bottom: -6px;
  animation: floaty 6.5s ease-in-out infinite reverse;
}
@keyframes floaty {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}
@media (max-width: 959px) {
  .hm { max-width: 440px; }
  .hm-win { transform: none; }
}
@media (max-width: 420px) {
  .hm-float.f1 { top: -10px; right: 8px; }
  .hm-float.f2 { right: 4px; bottom: -8px; }
  .hm-meta span:nth-child(3) { display: none; }
}
</style>
