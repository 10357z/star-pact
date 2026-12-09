<script setup lang="ts">
import { useGameStore } from '../../state/store'

const store = useGameStore()
</script>

<template>
  <div class="settings">
    <div class="card panel">
      <h2>设置</h2>
      <div class="row">
        <span>画质档位</span>
        <div class="choices">
          <button type="button" :class="{ active: store.settings.quality === 'high' }" @click="store.setQuality('high')">高</button>
          <button type="button" :class="{ active: store.settings.quality === 'low' }" @click="store.setQuality('low')">低</button>
        </div>
      </div>
      <div class="row">
        <span>音效提示（预留开关）</span>
        <button class="ghost-btn" type="button" @click="store.toggleSound()">{{ store.settings.sound ? '开启' : '关闭' }}</button>
      </div>
      <div class="row">
        <span>存档与进度</span>
        <button class="ghost-btn danger" type="button" @click="store.resetAll()">重置全部进度</button>
      </div>
      <p class="note">存档使用 localStorage，密钥：star-pact.save.v1 / progress.v1 / settings.v1。低画质档会关闭高像素比与粒子爆发。</p>
    </div>
  </div>
</template>

<style scoped>
.settings {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #050818;
}
.card {
  width: min(520px, 92vw);
  padding: 24px;
}
h2 {
  margin: 0 0 18px;
  font-weight: 300;
  letter-spacing: 4px;
  color: var(--gold);
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
}
.choices button {
  padding: 5px 14px;
  margin-left: 6px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--muted);
}
.choices button.active {
  border-color: var(--cyan);
  color: var(--cyan);
}
.danger {
  color: #ff8f9e;
  border-color: rgba(255, 143, 158, 0.4);
}
.note {
  margin-top: 16px;
  font-size: 10px;
  line-height: 1.6;
  color: var(--muted);
}
</style>
