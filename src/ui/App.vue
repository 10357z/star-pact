<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useGameStore } from '../state/store'
import MainMenuView from './views/MainMenuView.vue'
import LevelSelectView from './views/LevelSelectView.vue'
import GameView from './views/GameView.vue'
import SettingsView from './views/SettingsView.vue'
import ScoreInfoView from './views/ScoreInfoView.vue'

const store = useGameStore()
const route = computed(() => store.route)

onMounted(() => {
  store.restoreSettings()
})

function goMenu(): void {
  store.setRoute('menu')
}
</script>

<template>
  <div class="app-root">
    <MainMenuView v-if="route === 'menu'" />
    <LevelSelectView v-else-if="route === 'levels'" />
    <GameView v-else-if="route === 'game'" />
    <SettingsView v-else-if="route === 'settings'" />
    <ScoreInfoView v-else-if="route === 'score'" />

    <button v-if="route !== 'menu'" class="back-fab" type="button" @click="goMenu">返回主菜单</button>
  </div>
</template>

<style>
:root {
  color-scheme: dark;
  font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --ink: #eaf2ff;
  --muted: #92a4c8;
  --gold: #ffd98a;
  --cyan: #7fe8e0;
  --violet: #b79cff;
  --panel: rgba(12, 18, 42, 0.82);
  --border: rgba(150, 180, 255, 0.22);
}

* {
  box-sizing: border-box;
}

html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

body {
  background: #050818;
  color: var(--ink);
}

button {
  font-family: inherit;
  cursor: pointer;
}

.app-root {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.back-fab {
  position: absolute;
  left: 14px;
  bottom: 14px;
  z-index: 60;
  padding: 8px 14px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: rgba(8, 14, 34, 0.86);
  color: var(--muted);
  font-size: 12px;
}

.back-fab:hover {
  color: var(--ink);
  border-color: var(--cyan);
}

.panel {
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--panel);
  backdrop-filter: blur(10px);
}

.primary-btn {
  padding: 10px 22px;
  border: 1px solid rgba(255, 217, 138, 0.55);
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(255, 217, 138, 0.22), rgba(127, 232, 224, 0.12));
  color: var(--gold);
  font-size: 14px;
  letter-spacing: 1px;
}

.primary-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.ghost-btn {
  padding: 8px 16px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-size: 13px;
}

.ghost-btn:hover {
  color: var(--ink);
  border-color: var(--cyan);
}
</style>
