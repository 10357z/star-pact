<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'

const store = useGameStore()
const title = computed(() => {
  const winner = store.game?.winner
  if (winner === 'player') return '观星成功'
  if (winner === 'ai') return '观星失利'
  return '平局'
})
</script>

<template>
  <div v-if="store.resultOpen" class="overlay">
    <div class="modal panel">
      <h2>{{ title }}</h2>
      <p class="reason">{{ store.game?.reason }}</p>
      <div class="scores">
        <div><span>玩家共鸣</span><strong>{{ store.playerScore }}</strong></div>
        <div><span>对手共鸣</span><strong>{{ store.aiScore }}</strong></div>
        <div><span>完成任务</span><strong>{{ store.game?.player.completed.length }} / {{ store.game?.taskCount }}</strong></div>
      </div>
      <div class="buttons">
        <button class="ghost-btn" type="button" @click="store.retry()">重试本关</button>
        <button class="primary-btn" type="button" @click="store.nextLevel()">下一关 / 返回选关</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(3, 6, 18, 0.72);
}
.modal {
  width: min(420px, 90vw);
  padding: 10px 12px;
  border-radius: var(--r-lg);
  text-align: center;
}
h2 {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--gold);
}
.reason {
  margin: 0 0 18px;
  font-size: 12px;
  color: var(--muted);
}
.scores {
  display: flex;
  justify-content: center;
  gap: 22px;
  margin-bottom: 22px;
}
.scores div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: var(--muted);
}
.scores strong {
  font-size: 20px;
  color: var(--ink);
}
.buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
