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
    <div class="row">
      <span>玩家共鸣</span>
      <strong class="cyan">{{ store.playerScore }}</strong>
    </div>
    <div class="row">
      <span>对手共鸣</span>
      <strong class="pink">{{ store.aiScore }}</strong>
    </div>
    <div class="row small">
      <span>连通块 我/敌</span>
      <strong>{{ stats.mine }} / {{ stats.theirs }}</strong>
    </div>
    <div class="row small">
      <span>上次收益</span>
      <strong :class="stats.delta >= 0 ? 'cyan' : 'pink'">{{ stats.delta >= 0 ? '+' : '' }}{{ stats.delta }}</strong>
    </div>
  </div>
</template>

<style scoped>
.score-board {
  width: 168px;
  padding: 10px 12px;
  background: var(--bg-panel);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-panel);
  backdrop-filter: blur(14px);
  pointer-events: auto;
}
.level-name {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--ink-dim);
  margin-bottom: 10px;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 5px 0;
  font-size: 11px;
  color: var(--ink-dim);
}
.row strong {
  font-size: 18px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.row.small strong {
  font-size: 12px;
}
.cyan {
  color: var(--cyan) !important;
}
.pink {
  color: #ff9ec7 !important;
}
</style>
