<script setup lang="ts">
import { useGameStore } from '../../state/store'
import { play } from '../audio/sfx'

const store = useGameStore()

function onToggleSound(): void {
  const wasOn = store.settings.sound
  store.toggleSound()
  // 从关切到开时试播一声，确认音效已接通。
  if (!wasOn && store.settings.sound) play('select')
}
</script>

<template>
  <div class="settings">
    <div class="nebula" aria-hidden="true" />
    <div class="card panel">
      <header class="card-head">
        <p class="eyebrow">SETTINGS</p>
        <h2>设置</h2>
        <p class="sub">观星台的偏好与存档管理</p>
      </header>

      <div class="rows">
        <div class="row">
          <div class="row-label">
            <span class="row-title">画质档位</span>
            <small>低画质关闭高像素比与粒子爆发</small>
          </div>
          <div class="choices">
            <button type="button" :class="{ active: store.settings.quality === 'high' }" @click="store.setQuality('high')">高</button>
            <button type="button" :class="{ active: store.settings.quality === 'low' }" @click="store.setQuality('low')">低</button>
          </div>
        </div>

        <div class="row">
          <div class="row-label">
            <span class="row-title">音效提示</span>
            <small>合成音效，开启时试听一声</small>
          </div>
          <button class="toggle" :class="{ on: store.settings.sound }" type="button" @click="onToggleSound">
            <span class="toggle-dot" />
            <span class="toggle-text">{{ store.settings.sound ? '开启' : '关闭' }}</span>
          </button>
        </div>

        <div class="row">
          <div class="row-label">
            <span class="row-title">存档与进度</span>
            <small>清除本地存档、解锁与最佳成绩</small>
          </div>
          <button class="reset-btn" type="button" @click="store.resetAll()">重置全部进度</button>
        </div>
      </div>

      <p class="note">存档使用 localStorage：star-pact.save.v1 / progress.v1 / settings.v1。重置不可撤销。</p>
    </div>
  </div>
</template>

<style scoped>
.settings {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 40%, rgba(38, 30, 84, 0.72) 0%, rgba(9, 12, 34, 0.96) 62%, #050818 100%);
}
.nebula {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: url('/assets/menu-nebula.png') center / cover no-repeat;
  opacity: 0.16;
  filter: blur(2px);
  -webkit-mask-image: radial-gradient(ellipse at center, #000 10%, transparent 72%);
  mask-image: radial-gradient(ellipse at center, #000 10%, transparent 72%);
}

.card {
  position: relative;
  width: min(560px, 92vw);
  padding: 30px 34px 26px;
  border: 1px solid rgba(183, 156, 255, 0.34);
  border-radius: 18px;
  background: rgba(20, 28, 60, 0.55);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow:
    0 18px 60px rgba(0, 0, 0, 0.5),
    0 0 36px rgba(183, 156, 255, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.card-head {
  text-align: center;
  margin-bottom: 24px;
}
.eyebrow {
  margin: 0;
  font-size: 10px;
  letter-spacing: 0.42em;
  text-indent: 0.42em;
  color: var(--ink-faint);
}
h2 {
  margin: 8px 0 4px;
  font-family: var(--font-title-serif);
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-indent: 0.22em;
  color: var(--ink);
  text-shadow: 0 0 24px rgba(183, 156, 255, 0.4);
}
.sub {
  margin: 0;
  font-size: 12px;
  letter-spacing: 1px;
  color: var(--ink-dim);
}

.rows {
  display: flex;
  flex-direction: column;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 2px;
  border-bottom: 1px solid rgba(183, 156, 255, 0.18);
}
.row:last-child { border-bottom: none; }
.row-label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.row-title {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink);
}
.row-label small {
  font-size: 11px;
  color: var(--ink-faint);
}

.choices { display: flex; gap: 8px; flex: none; }
.choices button {
  padding: 7px 18px;
  border: 1px solid rgba(183, 156, 255, 0.3);
  border-radius: 9px;
  background: rgba(14, 20, 46, 0.6);
  color: var(--ink-dim);
  font-size: 13px;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all var(--ease);
}
.choices button:hover {
  border-color: rgba(205, 186, 255, 0.7);
  color: var(--ink);
}
.choices button.active {
  border-color: var(--cyan);
  color: var(--cyan);
  background: rgba(127, 232, 224, 0.1);
  box-shadow: 0 0 16px rgba(127, 232, 224, 0.22);
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  flex: none;
  padding: 7px 14px 7px 8px;
  border: 1px solid rgba(183, 156, 255, 0.3);
  border-radius: var(--r-pill);
  background: rgba(14, 20, 46, 0.6);
  color: var(--ink-dim);
  font-size: 13px;
  cursor: pointer;
  transition: all var(--ease);
}
.toggle-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--ink-faint);
  transition: background var(--ease), box-shadow var(--ease);
}
.toggle.on {
  border-color: rgba(255, 217, 138, 0.55);
  color: var(--gold);
}
.toggle.on .toggle-dot {
  background: var(--gold);
  box-shadow: 0 0 12px rgba(255, 217, 138, 0.75);
}
.toggle-text { min-width: 26px; text-align: center; }

.reset-btn {
  flex: none;
  padding: 8px 16px;
  border: 1px solid rgba(255, 107, 122, 0.42);
  border-radius: 9px;
  background: rgba(255, 107, 122, 0.07);
  color: #ff9aa5;
  font-size: 12px;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition: all var(--ease);
}
.reset-btn:hover {
  background: rgba(255, 107, 122, 0.16);
  border-color: rgba(255, 107, 122, 0.8);
}

.note {
  margin: 20px 0 0;
  padding-top: 14px;
  border-top: 1px solid rgba(183, 156, 255, 0.14);
  font-size: 10px;
  line-height: 1.7;
  color: var(--ink-faint);
}

@media (max-width: 640px) {
  .card { padding: 24px 20px 22px; }
  .row { align-items: flex-start; flex-direction: column; gap: 10px; }
  .choices, .toggle, .reset-btn { align-self: flex-start; }
}

@media (prefers-reduced-motion: reduce) {
  .choices button, .toggle, .toggle-dot, .reset-btn { transition: none; }
}
</style>
