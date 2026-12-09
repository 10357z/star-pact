<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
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
const phase = computed(() => store.game?.phase ?? 'player')

/** 展示层派生：阶段只看是否结算；行动方看当前 phase */
const stageLabel = computed(() => (phase.value === 'over' ? '结算阶段' : '行动阶段'))
const actorLabel = computed(() => {
  if (phase.value === 'over') return '—'
  return phase.value === 'player' ? '玩家' : '对手'
})

/** 星尘变化时仅让数字做一次 200ms 颜色脉冲，不闪烁整条资源条 */
const dustPulse = ref(false)
let pulseTimer: ReturnType<typeof setTimeout> | null = null
let alive = true
watch(dust, () => {
  dustPulse.value = false
  window.requestAnimationFrame(() => {
    if (!alive) return
    dustPulse.value = true
    if (pulseTimer !== null) clearTimeout(pulseTimer)
    pulseTimer = setTimeout(() => { dustPulse.value = false }, 200)
  })
})
onBeforeUnmount(() => {
  alive = false
  if (pulseTimer !== null) clearTimeout(pulseTimer)
})
</script>

<template>
  <div class="resource-bar panel">
    <div class="block">
      <span class="label">星尘</span>
      <strong class="value gold" :class="{ pulse: dustPulse }">{{ dust }} / {{ CONFIG.dust.max }}</strong>
    </div>
    <div class="block">
      <span class="label">回合</span>
      <strong class="value">{{ turn }} / {{ limit }}</strong>
    </div>
    <div class="block">
      <span class="label">阶段</span>
      <strong class="value">{{ stageLabel }}</strong>
    </div>
    <div class="block">
      <span class="label">当前行动方</span>
      <strong class="value">{{ actorLabel }}</strong>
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
  height: 56px;
  padding: 0 20px;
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
  color: var(--ink-dim);
}
.value {
  font-size: 16px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}
.gold {
  color: var(--gold);
}
/* 星尘脉冲：只改数字颜色，200ms 后由动画自然回落，不闪整条 */
.value.pulse {
  animation: dust-flash 200ms ease-out;
}
@keyframes dust-flash {
  0% { color: #ffffff; text-shadow: 0 0 14px var(--gold); }
  100% { color: var(--gold); text-shadow: none; }
}
.flags {
  display: flex;
  gap: 5px;
}
.flags i {
  font-style: normal;
  font-size: 9px;
  padding: 2px 5px;
  border: 1px solid var(--line);
  border-radius: 4px;
  color: var(--cyan);
}
.flags i.done {
  color: var(--ink-faint);
  border-color: var(--line);
  text-decoration: line-through;
}
.hint {
  font-size: 11px;
  color: var(--ink-dim);
  line-height: 1.3;
}
.buttons {
  flex-direction: row;
  gap: 8px;
}
</style>
