<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'
import { CONFIG } from '../../core/config'

const store = useGameStore()
const dust = computed(() => store.game?.player.dust ?? 0)
const turn = computed(() => store.game?.turn ?? 0)
const limit = computed(() => store.game?.turnLimit ?? 0)
const actionFlags = computed(() => {
  const g = store.game
  if (g === null) return { main: false, spell: false, swap: false }
  return { main: g.mainUsed, spell: g.spellUsed, swap: g.swapUsed }
})
</script>

<template>
  <div class="resource-bar panel">
    <div class="block">
      <span class="label">星尘</span>
      <strong class="value gold">{{ dust }} / {{ CONFIG.dust.max }}</strong>
      <span class="sub">回合 +{{ CONFIG.dust.perTurn }}</span>
    </div>
    <div class="block">
      <span class="label">回合</span>
      <strong class="value">{{ turn }} / {{ limit }}</strong>
      <span class="sub">玩家先手</span>
    </div>
    <div class="block actions">
      <span class="label">本回合行动</span>
      <span class="flags">
        <i :class="{ done: actionFlags.main }">主行动</i>
        <i :class="{ done: actionFlags.spell }">星术</i>
        <i :class="{ done: actionFlags.swap }">弃抽</i>
      </span>
    </div>
    <div class="block grow">
      <span class="label">提示</span>
      <span class="hint">{{ store.thinking ? '对手正在观星…' : store.message }}</span>
    </div>
    <div class="block buttons">
      <button class="ghost-btn" type="button" :disabled="store.thinking || store.game?.phase !== 'player'" @click="store.swapSelected()">弃抽</button>
      <button class="primary-btn" type="button" :disabled="store.thinking || store.game?.phase !== 'player'" @click="store.endTurn()">结束回合</button>
    </div>
  </div>
</template>

<style scoped>
.resource-bar {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 10px 12px;
  border-radius: var(--r-lg);
  pointer-events: auto;
}
.block {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.block.grow {
  flex: 1;
  min-width: 120px;
}
.label {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--muted);
}
.value {
  font-size: 18px;
  font-weight: 700;
}
.gold {
  color: var(--gold);
}
.sub {
  font-size: 9px;
  color: #6478a0;
}
.flags {
  display: flex;
  gap: 5px;
}
.flags i {
  font-style: normal;
  font-size: 9px;
  padding: 2px 5px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--cyan);
}
.flags i.done {
  color: #6478a0;
  border-color: #2b395c;
  text-decoration: line-through;
}
.hint {
  font-size: 11px;
  color: var(--ink);
  line-height: 1.3;
}
.buttons {
  flex-direction: row;
  gap: 8px;
}
</style>
