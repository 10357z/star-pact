<script setup lang="ts">
import { useGameStore } from '../../state/store'

const store = useGameStore()
</script>

<template>
  <div class="menu">
    <div class="glow" />
    <div class="content">
      <p class="eyebrow">ORIGINAL STRATEGY CARD GAME</p>
      <h1>星轨契约</h1>
      <p class="subtitle">STAR PACT · 在夜空中连线，而非互相伤害</p>
      <div class="buttons">
        <button class="primary-btn" type="button" @click="store.setRoute('levels')">开始观星</button>
        <button class="ghost-btn" type="button" :disabled="!store.canContinue" @click="store.continueGame()">继续存档</button>
        <button class="ghost-btn" type="button" @click="store.setRoute('score')">评分信息</button>
        <button class="ghost-btn" type="button" @click="store.setRoute('settings')">设置</button>
      </div>
      <div class="features">
        <span>FBM 星空着色器</span>
        <span>Fresnel 全息卡面</span>
        <span>流光星座连线</span>
        <span>localStorage 存档</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 30% 30%, rgba(60, 90, 190, 0.24), transparent 45%),
    radial-gradient(circle at 72% 68%, rgba(140, 70, 190, 0.2), transparent 42%),
    #050818;
}
.glow {
  position: absolute;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(120, 200, 255, 0.12), transparent 68%);
  filter: blur(20px);
  animation: breathe 7s ease-in-out infinite;
}
@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.16); opacity: 1; }
}
.content {
  position: relative;
  text-align: center;
}
.eyebrow {
  font-size: 10px;
  letter-spacing: 5px;
  color: var(--cyan);
}
h1 {
  margin: 10px 0 4px;
  font-size: clamp(46px, 9vw, 86px);
  letter-spacing: 12px;
  font-weight: 300;
  text-shadow: 0 0 32px rgba(140, 200, 255, 0.5);
}
.subtitle {
  margin: 0 0 34px;
  font-size: 13px;
  letter-spacing: 2px;
  color: var(--muted);
}
.buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
.features {
  margin-top: 36px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.features span {
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 10px;
  color: var(--muted);
}
</style>
