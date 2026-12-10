<script setup lang="ts">
/**
 * v3.0 高光判定特效：检测玩家落子后的「长连通」与「连续共鸣」，播放专属文字奖励与星尘。
 * 只读 log / 棋盘状态，不改 core 判定、不写 store、不碰 Three.js。
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { componentAt } from '../../core/connectivity'
import { createStardustLayer, type StardustHandle } from '../stardust'
import type { ActionRecord } from '../../core/types'

const store = useGameStore()
const canvas = ref<HTMLCanvasElement | null>(null)
let fx: StardustHandle | null = null
let reduce = false
let motionQuery: MediaQueryList | null = null

interface Highlight {
  readonly id: number
  readonly label: string
  readonly sub: string
  readonly tier: 'chain' | 'combo'
}
const active = ref<Highlight | null>(null)
let seq = 0
let timer: ReturnType<typeof setTimeout> | null = null

/** 连续正收益回合数：从玩家最近的动作记录向前数 delta2>0 的连续段。 */
function comboCount(log: readonly ActionRecord[]): number {
  let count = 0
  const mine = log.filter((r) => r.faction === 'player' && (r.type === 'place' || r.type === 'spell'))
  for (let i = mine.length - 1; i >= 0; i -= 1) {
    if ((mine[i] as ActionRecord).delta2 > 0) count += 1
    else break
  }
  return count
}

function show(label: string, sub: string, tier: Highlight['tier']): void {
  active.value = { id: ++seq, label, sub, tier }
  if (!reduce && fx !== null) {
    fx.burst(window.innerWidth / 2, window.innerHeight * 0.38, tier === 'chain' ? '255, 217, 138' : '127, 232, 224', 30)
  }
  if (timer !== null) clearTimeout(timer)
  timer = setTimeout(() => { active.value = null }, 1900)
}

function onPlayerPlace(record: ActionRecord): void {
  const state = store.game
  if (state === null) return
  // 记录详情形如「放置 X 于 (r,c)」，取落点做长连通判定。
  const match = record.detail.match(/(\d+)\s*,\s*(\d+)\s*\)/)
  if (match !== null) {
    const row = Number(match[1]) - 1
    const col = Number(match[2]) - 1
    const comp = componentAt(state, row, col)
    if (comp.length >= 4) {
      show(`✦ 长连通 ×${comp.length}`, '星轨绵延，共鸣回响', 'chain')
      return
    }
  }
  const combo = comboCount(state.log)
  if (combo >= 3) {
    show(`✦ 连续共鸣 ×${combo}`, '连续回合正收益', 'combo')
  }
}

watch(
  () => store.game?.log.length ?? 0,
  (len, prev) => {
    if (store.game === null || len <= prev) return
    const last = store.game.log[len - 1]
    if (last === undefined || last.faction !== 'player' || last.type !== 'place') return
    onPlayerPlace(last)
  },
)

watch(() => store.game?.levelId, () => {
  active.value = null
  if (timer !== null) clearTimeout(timer)
})

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduce = motionQuery.matches
  const onChange = (e: MediaQueryListEvent) => { reduce = e.matches }
  motionQuery.addEventListener?.('change', onChange)
  if (canvas.value !== null) fx = createStardustLayer(canvas.value)
})
onBeforeUnmount(() => {
  if (timer !== null) clearTimeout(timer)
  motionQuery?.removeEventListener?.('change', () => undefined)
  fx = null
})
</script>

<template>
  <div class="highlight-root" aria-live="polite">
    <canvas ref="canvas" class="fx-canvas" />
    <transition name="hl">
      <div v-if="active !== null" :key="active.id" class="highlight-card" :class="active.tier">
        <div class="label">{{ active.label }}</div>
        <div class="sub">{{ active.sub }}</div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.highlight-root {
  position: absolute;
  inset: 0;
  z-index: 7;
  pointer-events: none;
  overflow: hidden;
}
.fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.highlight-card {
  position: absolute;
  top: 28%;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  white-space: nowrap;
}
.label {
  font-family: var(--font-serif);
  font-size: clamp(20px, 3.4vw, 34px);
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--gold);
  text-shadow: 0 0 18px rgba(255, 217, 138, 0.7), 0 2px 6px rgba(0, 0, 0, 0.6);
}
.sub {
  margin-top: 4px;
  font-size: 12px;
  letter-spacing: 3px;
  color: var(--ink-subtitle);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
}
.highlight-card.combo .label {
  color: #9deee6;
  text-shadow: 0 0 18px rgba(127, 232, 224, 0.7), 0 2px 6px rgba(0, 0, 0, 0.6);
}
.hl-enter-active { animation: hl-in 420ms cubic-bezier(0.2, 0.9, 0.2, 1) both; }
.hl-leave-active { animation: hl-out 500ms ease-in both; }
@keyframes hl-in {
  from { opacity: 0; transform: translateX(-50%) translateY(14px) scale(0.86); }
  to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
}
@keyframes hl-out {
  from { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
  to { opacity: 0; transform: translateX(-50%) translateY(-16px) scale(1.04); }
}
@media (prefers-reduced-motion: reduce) {
  .hl-enter-active, .hl-leave-active { animation: none; }
}
</style>
