<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { CONFIG } from '../../core/config'

const store = useGameStore()
const dust = computed(() => store.game?.player.dust ?? 0)
const turn = computed(() => store.game?.turn ?? 0)
const limit = computed(() => store.game?.turnLimit ?? 0)
const flags = computed(() => {
  const g = store.game
  if (g === null) return { main: true, spell: true, swap: true }
  return { main: g.mainUsed, spell: g.spellUsed, swap: g.swapUsed }
})
/** 本回合尚可执行的行动数（主行动 / 星术 / 弃抽各一次） */
const available = computed(() =>
  [flags.value.main, flags.value.spell, flags.value.swap].filter((used) => !used).length,
)
const phase = computed(() => store.game?.phase ?? 'player')
const stageLabel = computed(() => (phase.value === 'over' ? '结算阶段' : '行动阶段'))
/** v4.5 我方=暖金，对方=冷蓝，结算=暗色 */
const actorTone = computed(() =>
  phase.value === 'player' ? 'mine' : phase.value === 'ai' ? 'foe' : 'idle',
)
const actorLabel = computed(() =>
  phase.value === 'over' ? '对局结束' : phase.value === 'player' ? '我方观星' : '对手观星',
)
const hint = computed(() =>
  store.thinking ? '对手正在观星…' : store.message,
)

/** 星尘变化时数字做一次 200ms 颜色脉冲，不闪烁整条资源条 */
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
    <div class="seg seg-left">
      <span class="stage-name">{{ stageLabel }}</span>
      <span class="turn">回合 {{ turn }} / {{ limit }}</span>
    </div>

    <div class="seg seg-mid">
      <span class="actor" :class="actorTone">
        <i class="actor-dot" aria-hidden="true" />
        {{ actorLabel }}
      </span>
      <span class="hint" :title="hint">{{ hint }}</span>
    </div>

    <div class="seg seg-right">
      <div class="stat dust-stat">
        <span class="label">星尘</span>
        <strong class="value gold" :class="{ pulse: dustPulse }">{{ dust }}<em>/{{ CONFIG.dust.max }}</em></strong>
      </div>
      <div class="stat action-stat">
        <span class="label">可用行动</span>
        <strong class="value">{{ available }}<em>/3</em></strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resource-bar {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) minmax(220px, 2fr) minmax(180px, 1fr);
  align-items: center;
  gap: 16px;
  min-height: 60px;
  padding: 0 20px;
  pointer-events: auto;
  /* v1.6 统一玻璃拟态，覆盖旧 .panel 厚重底色 */
  background: var(--glass-panel-bg);
  border: 1px solid var(--glass-panel-border);
  border-radius: var(--glass-panel-radius);
  backdrop-filter: blur(var(--glass-panel-blur));
  -webkit-backdrop-filter: blur(var(--glass-panel-blur));
  box-shadow: var(--glass-panel-glow);
  animation: panel-in 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.seg {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.seg-mid {
  align-items: center;
  text-align: center;
}
.seg-right {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 18px;
}
.stage-name {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--ink);
}
.turn {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--ink-faint);
  font-variant-numeric: tabular-nums;
}
.actor {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 3px 12px;
  border: 1px solid rgba(183, 156, 255, 0.3);
  border-radius: var(--r-pill);
  font-size: 12px;
  letter-spacing: 1px;
  white-space: nowrap;
  transition: color var(--ease), border-color var(--ease), box-shadow var(--ease);
}
.actor-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 9px currentColor;
}
.actor.mine {
  color: var(--faction-player);
  border-color: rgba(232, 184, 75, 0.55);
  box-shadow: 0 0 14px rgba(232, 184, 75, 0.22);
}
.actor.foe {
  color: var(--faction-ai);
  border-color: rgba(91, 141, 255, 0.55);
  box-shadow: 0 0 14px rgba(91, 141, 255, 0.22);
}
.actor.idle {
  color: var(--ink-faint);
}
.hint {
  max-width: 100%;
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--ink-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.action-stat .value {
  color: var(--cyan);
}
.label {
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--ink-dim);
}
.value {
  font-size: 17px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}
.value em {
  font-style: normal;
  font-size: 10px;
  font-weight: 400;
  color: var(--ink-faint);
}
.gold {
  color: var(--gold);
}
.value.pulse {
  animation: dust-flash 200ms ease-out;
}
@keyframes dust-flash {
  0% { color: #ffffff; text-shadow: 0 0 14px var(--gold); }
  100% { color: var(--gold); text-shadow: none; }
}
@keyframes panel-in {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
/* 窄屏三段式压缩：去掉 minmax 下限，避免右段被挤出屏幕 */
@media (max-width: 768px) {
  .resource-bar {
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    gap: 6px;
    min-height: 54px;
    padding: 0 10px;
  }
  .seg-mid { flex: 1 1 auto; }
  .seg-right { flex: 0 0 auto; }
  .stage-name { font-size: 13px; }
  .turn { font-size: 9px; }
  .actor { padding: 2px 8px; font-size: 10px; gap: 5px; }
  .seg-mid .hint { display: none; }
  .seg-right { gap: 8px; }
  .seg { min-width: 0; }
  .seg-right .label { display: none; }
  .value { font-size: 14px; }
  .label { font-size: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .resource-bar { animation: none; }
  .value.pulse { animation: none; }
  .actor { transition: none; }
}
</style>
