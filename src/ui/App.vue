<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import './styles/tokens.css'
import './styles/base.css'
import { useGameStore } from '../state/store'
import { installUnlock, setEnabled } from './audio/sfx'
import MainMenuView from './views/MainMenuView.vue'
import LevelSelectView from './views/LevelSelectView.vue'
import GameView from './views/GameView.vue'
import SettingsView from './views/SettingsView.vue'
import ScoreInfoView from './views/ScoreInfoView.vue'

const store = useGameStore()
const route = computed(() => store.route)

onMounted(() => {
  store.restoreSettings()
  installUnlock()
})

// 音效全局静音：与 store.settings.sound 同步，关闭时全部静默。
watch(
  () => store.settings.sound,
  (on) => setEnabled(on),
  { immediate: true },
)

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
  padding: var(--s2) var(--s4);
  border: 1px solid var(--line-strong);
  border-radius: var(--r-pill);
  background: var(--bg-panel);
  color: var(--ink-dim);
  font-size: 12px;
}

.back-fab:hover {
  color: var(--ink);
  border-color: var(--cyan);
}
</style>
