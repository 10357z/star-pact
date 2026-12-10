<script setup lang="ts">
/**
 * v1.8 共鸣强弱分级反馈：纯表现层，只读 player.resonance2 变化，不写 store、不碰规则。
 * 特效锚定在 ScoreBoard「我方共鸣」区域附近，不铺满全屏；大档才做一次轻微屏幕脉冲。
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { createStardustLayer, type StardustHandle } from '../stardust'

type Tier = 'small' | 'mid' | 'big'
interface Wave {
  readonly id: number
  readonly x: number
  readonly y: number
  readonly tier: Tier
  readonly label: string
  readonly delta2: number
}

const store = useGameStore()
const canvas = ref<HTMLCanvasElement | null>(null)
const waves = ref<Wave[]>([])
let fx: StardustHandle | null = null
let reduce = false
let motionQuery: MediaQueryList | null = null
let seq = 0
let baseline = 0
let trackedKey = ''

function anchorPoint(): { x: number; y: number } {
  // 优先锚定「我方共鸣」数值行；找不到则退回视口左上安全区。
  const row = document.querySelector<HTMLElement>('.score-row.mine strong')
  if (row !== null) {
    const rect = row.getBoundingClientRect()
    return { x: rect.right, y: rect.top + rect.height / 2 }
  }
  return { x: Math.min(220, window.innerWidth - 40), y: 118 }
}

function fxPoint(x: number, y: number): { x: number; y: number } {
  const rect = canvas.value?.getBoundingClientRect()
  return { x: x - (rect?.left ?? 0), y: y - (rect?.top ?? 0) }
}

function pulseScreen(): void {
  if (reduce) return
  const root = document.querySelector<HTMLElement>('.game-view')
  if (root === null) return
  root.classList.remove('v18-res-pulse')
  void root.offsetWidth
  root.classList.add('v18-res-pulse')
  window.setTimeout(() => root.classList.remove('v18-res-pulse'), 300)
}

function emit(delta2: number): void {
  if (delta2 <= 0) return
  const display = delta2 / 2
  const tier: Tier = delta2 > 14 ? 'big' : delta2 > 4 ? 'mid' : 'small'
  const { x, y } = anchorPoint()
  const p = fxPoint(x, y)
  const label = tier === 'big'
    ? '共鸣跃升'
    : tier === 'mid'
      ? `共鸣 +${Number.isInteger(display) ? display : display.toFixed(1)}`
      : `共鸣 +${Number.isInteger(display) ? display : display.toFixed(1)}`

  if (!reduce) {
    const color = tier === 'big' ? '255, 214, 130' : tier === 'mid' ? '255, 226, 168' : '205, 186, 255'
    const count = tier === 'big' ? 34 : tier === 'mid' ? 18 : 8
    fx?.burst(p.x, p.y, color, count)
  }

  const id = ++seq
  waves.value.push({ id, x, y, tier, label, delta2 })
  window.setTimeout(() => {
    waves.value = waves.value.filter((wave) => wave.id !== id)
  }, 720)

  if (tier === 'big') pulseScreen()
}

watch(
  () => {
    const state = store.game
    return state === null
      ? { key: '', res: 0 }
      : { key: `${state.levelId}-${state.turn}`, res: state.player.resonance2 }
  },
  (cur) => {
    if (cur.key === '') { trackedKey = ''; baseline = 0; return }
    // 换关或新回合的首次观测作为基线，避免把存档/对手结算的跳变误播成玩家共鸣反馈。
    if (cur.key !== trackedKey) {
      trackedKey = cur.key
      baseline = cur.res
      return
    }
    const delta2 = cur.res - baseline
    baseline = cur.res
    if (delta2 <= 0) return
    emit(delta2)
  },
  { immediate: true },
)

function onMotionChange(event: MediaQueryListEvent): void {
  reduce = event.matches
  fx?.setReduceMotion(reduce)
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (canvas.value !== null) {
    fx = createStardustLayer(canvas.value)
    fx.setReduceMotion(reduce)
  }
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', onMotionChange)
  fx?.destroy()
})
</script>

<template>
  <Teleport to="body">
    <div class="v18-res-layer" aria-hidden="true">
      <canvas ref="canvas" class="v18-res-canvas" />
      <div
        v-for="wave in waves"
        :key="wave.id"
        class="v18-wave"
        :class="wave.tier"
        :style="{ left: `${wave.x}px`, top: `${wave.y}px` }"
      >
        <span v-if="wave.tier !== 'small'" class="v18-wave-ring" />
        <span v-if="wave.tier === 'big'" class="v18-wave-ring v18-wave-ring-2" />
        <span class="v18-wave-label">{{ wave.label }}</span>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.v18-res-layer {
  position: fixed;
  inset: 0;
  z-index: 88;
  pointer-events: none;
  overflow: hidden;
}
.v18-res-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.v18-wave {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
/* 中档：一圈柔和星环扩散；大档：双环金色星涌 */
.v18-wave-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 60px;
  height: 60px;
  margin: -30px 0 0 -30px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 226, 168, 0.8);
  box-shadow: 0 0 16px rgba(255, 217, 138, 0.4), inset 0 0 10px rgba(255, 217, 138, 0.2);
  animation: wave-ring 480ms ease-out forwards;
}
.v18-wave.big .v18-wave-ring {
  border-color: rgba(255, 214, 130, 0.95);
  box-shadow: 0 0 26px rgba(255, 205, 110, 0.6), inset 0 0 14px rgba(255, 217, 138, 0.35);
}
.v18-wave.big .v18-wave-ring-2 {
  animation-delay: 90ms;
}
.v18-wave-label {
  position: absolute;
  left: 50%;
  top: -14px;
  transform: translateX(-50%);
  white-space: nowrap;
  font-family: var(--font-title-serif);
  font-size: 12px;
  letter-spacing: 1.5px;
  color: rgba(255, 236, 196, 0.95);
  text-shadow: 0 0 8px rgba(255, 217, 138, 0.6), 0 1px 3px rgba(5, 8, 24, 0.9);
  animation: wave-float 700ms ease-out forwards;
}
.v18-wave.small .v18-wave-label {
  font-size: 11px;
  color: rgba(216, 201, 255, 0.92);
  text-shadow: 0 0 8px rgba(183, 156, 255, 0.55);
}
.v18-wave.mid .v18-wave-label {
  font-size: 15px;
}
.v18-wave.big .v18-wave-label {
  font-size: 20px;
  font-weight: 700;
  color: #ffe6a8;
  text-shadow: 0 0 10px rgba(255, 217, 138, 0.95), 0 0 22px rgba(255, 190, 90, 0.6);
}
@keyframes wave-ring {
  from { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
  35% { opacity: 0.9; }
  to { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
}
@keyframes wave-float {
  from { transform: translate(-50%, 6px); opacity: 0; }
  25% { opacity: 1; }
  to { transform: translate(-50%, -30px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .v18-wave-ring,
  .v18-wave-ring-2 { display: none; }
  .v18-wave-label { animation: none; opacity: 0.95; top: -12px; }
}
</style>

<style>
/* 大档共鸣：一次极轻的屏幕金色脉冲，不改变布局、不改 pointer-events */
@keyframes v18-res-pulse {
  0%, 100% { filter: none; }
  45% { filter: brightness(1.05) drop-shadow(0 0 14px rgba(255, 217, 138, 0.16)); }
}
.game-view.v18-res-pulse {
  animation: v18-res-pulse 300ms ease-out;
}
@media (prefers-reduced-motion: reduce) {
  .game-view.v18-res-pulse { animation: none; }
}
</style>
