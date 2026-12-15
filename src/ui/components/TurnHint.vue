<script setup lang="ts">
/**
 * v3.0 回合提示条：在对局内按当前阶段给出下一步行动建议，并提供重看引导入口。
 * 纯 UI，读 store 状态；不改 ResourceBar / 美术 / 氛围滤镜。
 */
import { computed } from 'vue'
import { useGameStore } from '../../state/store'

const store = useGameStore()

const hintText = computed(() => {
  const state = store.game
  if (state === null) return ''
  if (state.phase === 'over') return '对局已结束，查看结算结果。'
  if (store.thinking || state.phase === 'ai') return '对手正在观星，请稍候…'

  const parts: string[] = []
  if (state.mainUsed) {
    parts.push('主行动已用')
  } else {
    parts.push(store.selectedUid !== null ? '点击发光格落子' : '选一张星卡落子')
  }
  if (!state.spellUsed) parts.push('可施展 1 次星术')
  if (!state.swapUsed) parts.push('可免费弃抽')
  if (state.mainUsed && state.spellUsed && state.swapUsed) parts.push('点「结束回合」')
  return parts.join(' · ')
})

const attention = computed(() => {
  const state = store.game
  if (state === null || state.phase !== 'player') return false
  return state.mainUsed && state.spellUsed && state.swapUsed
})

/** v4.5 回合归属：玩家暖金 / 对手冷蓝，回合切换时驱动淡入与柔和闪烁。 */
const phaseClass = computed(() => {
  const state = store.game
  if (state === null) return ''
  if (store.thinking || state.phase === 'ai') return 'foe'
  return 'player'
})
const phaseKey = computed(() => {
  const state = store.game
  return state === null ? '' : `${state.turn}-${phaseClass.value}`
})
</script>

<template>
  <div v-if="store.game !== null" class="turn-hint" :class="[phaseClass, { ready: attention }]">
    <span class="spark" aria-hidden="true">✦</span>
    <span :key="phaseKey" class="text">{{ hintText }}</span>
    <button
      class="replay"
      type="button"
      title="重看新手引导"
      aria-label="重看新手引导"
      @click="store.requestTutorial()"
    >?</button>
  </div>
</template>

<style scoped>
.turn-hint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  padding: 5px 10px 5px 12px;
  border-radius: var(--r-pill);
  background: rgba(12, 16, 42, 0.62);
  border: 1px solid rgba(183, 156, 255, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  pointer-events: auto;
  max-width: min(560px, 92vw);
}
.turn-hint.ready {
  border-color: rgba(255, 217, 138, 0.6);
  box-shadow: 0 0 16px rgba(255, 217, 138, 0.18);
}
.spark {
  color: var(--gold);
  font-size: 12px;
  flex: 0 0 auto;
}
/* v4.0 回合切换：提示文字淡入 + 归属色柔和闪烁 */
.text {
  font-size: 11px;
  line-height: 1.3;
  color: var(--ink-subtitle);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  animation: turn-text-in 320ms ease-out both;
}
@keyframes turn-text-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}
.turn-hint.player .spark { animation: turn-spark-player 2.4s ease-in-out infinite; }
.turn-hint.foe .spark {
  color: var(--faction-ai);
  animation: turn-spark-foe 1.8s ease-in-out infinite;
}
.turn-hint.foe { border-color: rgba(91, 141, 255, 0.55); }
@keyframes turn-spark-player {
  0%, 100% { opacity: 0.7; text-shadow: 0 0 4px rgba(232, 184, 75, 0.45); }
  50% { opacity: 1; text-shadow: 0 0 12px rgba(255, 217, 138, 0.9); }
}
@keyframes turn-spark-foe {
  0%, 100% { opacity: 0.6; text-shadow: 0 0 4px rgba(91, 141, 255, 0.45); }
  50% { opacity: 1; text-shadow: 0 0 12px rgba(91, 141, 255, 0.9); }
}
.replay {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(183, 156, 255, 0.4);
  background: transparent;
  color: var(--ink-dim);
  font-size: 11px;
  cursor: pointer;
  transition: all var(--ease);
}
.replay:hover {
  color: var(--gold);
  border-color: rgba(255, 217, 138, 0.7);
}
@media (max-width: 768px) {
  .turn-hint { margin-top: 4px; padding: 4px 8px; }
  .text { font-size: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .replay { transition: none; }
  .text,
  .turn-hint.player .spark,
  .turn-hint.foe .spark { animation: none; }
}
</style>
