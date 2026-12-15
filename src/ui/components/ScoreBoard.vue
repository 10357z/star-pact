<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'
import { components } from '../../core/connectivity'

const store = useGameStore()

const stats = computed(() => {
  const state = store.game
  if (state === null) return { mine: 0, theirs: 0, delta: 0, level: '' }
  return {
    mine: components(state, 'player').length,
    theirs: components(state, 'ai').length,
    delta: store.lastDelta,
    level: store.level?.name ?? '',
  }
})
</script>

<template>
  <div class="score-board panel">
    <div class="level-name">{{ stats.level }}</div>
    <div class="score-row mine">
      <span>我方共鸣</span>
      <strong>{{ store.playerScore }}</strong>
    </div>
    <div class="score-row foe">
      <span>对手共鸣</span>
      <strong>{{ store.aiScore }}</strong>
    </div>
    <div class="sep" aria-hidden="true" />
    <div class="row small">
      <span>连通块 我/敌</span>
      <strong>{{ stats.mine }} / {{ stats.theirs }}</strong>
    </div>
    <div class="row small">
      <span>上次收益</span>
      <strong :class="stats.delta >= 0 ? 'up' : 'down'">{{ stats.delta >= 0 ? '+' : '' }}{{ stats.delta }}</strong>
    </div>
  </div>
</template>

<style scoped>
.score-board {
  width: 176px;
  padding: 12px 14px;
  pointer-events: auto;
  background: var(--glass-panel-bg);
  border: 1px solid var(--glass-panel-border);
  border-radius: var(--glass-panel-radius);
  backdrop-filter: blur(var(--glass-panel-blur));
  -webkit-backdrop-filter: blur(var(--glass-panel-blur));
  box-shadow: var(--glass-panel-glow);
  animation: panel-in 320ms cubic-bezier(0.2, 0.8, 0.2, 1) var(--stagger-1) both;
}
.level-name {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--ink);
  text-shadow: 0 0 12px rgba(183, 156, 255, 0.28);
  margin-bottom: 14px;
}
.score-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 7px 0;
  font-size: 11px;
  color: var(--ink-faint);
  letter-spacing: 0.5px;
}
.score-row strong {
  font-size: 22px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  transition: color var(--ease);
}
.score-row.mine strong {
  color: var(--faction-player);
  text-shadow: 0 0 12px var(--faction-player-glow);
}
.score-row.foe strong {
  color: var(--faction-ai);
  text-shadow: 0 0 12px var(--faction-ai-glow);
}
.sep {
  height: 1px;
  margin: 10px 0 6px;
  background: linear-gradient(90deg, transparent, rgba(183, 156, 255, 0.4), transparent);
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 6px 0;
  font-size: 11px;
  color: var(--ink-faint);
}
.row strong {
  font-size: 12px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.up { color: var(--cyan); }
.down { color: var(--danger); }
@keyframes panel-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .score-board { animation: none; }
  .score-row strong { transition: none; }
}
</style>
