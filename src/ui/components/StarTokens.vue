<script setup lang="ts">
/**
 * v4.7 圆形宝石徽章棋子（纯 2D 覆盖层）。
 * 只读 store.game.board 与相机常量做投影，不改 StarBoard 内部 Three.js 场景/相机/着色器，
 * 也不触碰任何规则 / 数值 / 卡牌 / 格数 / 布局 / 棋子数量与位置。
 * 造型参照参考图：圆形切面水晶宝石 + 细暗金包边 + 圆形金属托座 + 轻微浮起 + 柔和投影。
 * 阵营：我方暖金 / 对手冷蓝；中立青绿用于星门与潮汐内芯。中心统一暗金星芒符文。
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import type { Faction, Hue } from '../../core/types'
import { revealDelayFor } from '../placeSignal'

const store = useGameStore()
const host = ref<HTMLDivElement | null>(null)
const view = ref({ w: 0, h: 0 })
let ro: ResizeObserver | null = null

/* 与 scene.ts / board3d.ts / BoardCellHints 保持一致的只读相机常量 */
const CAMERA_Z = 9.4
const FOV_HALF_TAN = Math.tan((42 * Math.PI) / 180 / 2)
const HALF_HEIGHT = FOV_HALF_TAN * CAMERA_Z
function cellSize(size: number): number {
  return size <= 4 ? 1.35 : 1.12
}

interface Token {
  readonly uid: string
  readonly hue: Hue
  readonly faction: Faction
  readonly x: number
  readonly y: number
  readonly size: number
}

const tokens = computed<Token[]>(() => {
  const state = store.game
  const { w, h } = view.value
  if (state === null || w === 0 || h === 0) return []
  const size = state.size
  const cell = cellSize(size)
  const half = (size - 1) / 2
  const halfWidth = HALF_HEIGHT * (w / Math.max(1, h))
  const result: Token[] = []
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const star = state.board[r]?.[c]?.star
      if (star == null) continue
      const wx = (c - half) * cell
      const wy = (half - r) * cell
      const x = (wx / halfWidth + 1) / 2 * w
      const y = (1 - wy / HALF_HEIGHT) / 2 * h
      const radius = (cell * 0.43 / HALF_HEIGHT) * (h / 2)
      result.push({
        uid: star.uid,
        hue: star.hue,
        faction: star.faction,
        x,
        y,
        size: Math.max(26, radius * 1.8),
      })
    }
  }
  return result
})

const visible = ref<Set<string>>(new Set())
const spawning = ref<Set<string>>(new Set())
let seen = new Set<string>()
const timers = new Set<number>()
let reduce = false

function currentUids(): string[] {
  const state = store.game
  if (state === null) return []
  const out: string[] = []
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      const star = state.board[r]?.[c]?.star
      if (star != null) out.push(star.uid)
    }
  }
  return out
}

function later(fn: () => void, ms: number): void {
  const id = window.setTimeout(() => {
    timers.delete(id)
    fn()
  }, ms)
  timers.add(id)
}

watch(tokens, (list) => {
  const current = new Set<string>()
  for (const token of list) current.add(token.uid)

  // 新星体：按 placeSignal 的揭示延迟出现，并播放一次生成动画。
  for (const token of list) {
    if (seen.has(token.uid)) continue
    seen.add(token.uid)
    const delay = reduce ? 0 : revealDelayFor(token.uid)
    const show = (): void => {
      visible.value = new Set([...visible.value, token.uid])
      if (!reduce) {
        spawning.value = new Set([...spawning.value, token.uid])
        later(() => {
          const next = new Set(spawning.value)
          next.delete(token.uid)
          spawning.value = next
        }, 340)
      }
    }
    if (delay > 0) later(show, delay)
    else show()
  }

  // 星体被移走（星术牵引等）后回收可见集合，避免残留。
  for (const uid of Array.from(seen)) {
    if (!current.has(uid)) {
      seen.delete(uid)
      const v = new Set(visible.value)
      v.delete(uid)
      visible.value = v
    }
  }
})

function measure(): void {
  if (host.value === null) return
  const rect = host.value.getBoundingClientRect()
  view.value = { w: rect.width, h: rect.height }
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // 开局/读档时已有的星体静态呈现，不播放生成动画。
  const initial = currentUids()
  seen = new Set(initial)
  visible.value = new Set(initial)
  measure()
  ro = new ResizeObserver(measure)
  if (host.value !== null) ro.observe(host.value)
  window.addEventListener('resize', measure)
})

onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', measure)
  timers.forEach((id) => window.clearTimeout(id))
  timers.clear()
})
</script>

<template>
  <div ref="host" class="star-tokens" aria-hidden="true">
    <div
      v-for="token in tokens"
      v-show="visible.has(token.uid)"
      :key="token.uid"
      class="star-token"
      :class="[token.hue, token.faction === 'ai' ? 'foe' : 'mine', { spawning: spawning.has(token.uid) }]"
      :style="{
        left: `${token.x}px`,
        top: `${token.y}px`,
        width: `${token.size}px`,
        height: `${token.size}px`,
      }"
    >
      <span class="star-shadow" />
      <!-- 圆形黑铁暗金托座：略下沉，承托宝石 -->
      <span class="star-socket" />
      <!-- 细暗金金属包边：conic 明暗交替做雕花反光 -->
      <span class="star-rim" />
      <!-- 圆形切面水晶宝石：径向体积 + conic 切面 + 八边形台面 + 顶部高光 + 内发光 -->
      <span class="star-core" />
      <!-- 中心暗金星芒符文：与棋盘统一，敌我同形，靠宝石颜色区分 -->
      <span class="star-mark" aria-hidden="true">✦</span>
      <!-- 色相内芯：影响计分，保留为宝石下方小点供读取；潮汐用中立青绿 -->
      <span class="star-hue-core" />
    </div>
  </div>
</template>

<style scoped>
.star-tokens {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  overflow: hidden;
}
.star-token {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: none;
  /* v4.7 我方暖金宝石 */
  --gem: 232, 184, 75;
  --gem-lit: 255, 232, 166;
  --gem-deep: 112, 74, 14;
  --gold: 206, 170, 104;
  --glow-a: 0.34;
  --lift: -3%;
}
.star-token.foe {
  /* v4.7 对手冷蓝宝石 */
  --gem: 91, 141, 255;
  --gem-lit: 197, 216, 255;
  --gem-deep: 24, 46, 110;
  --glow-a: 0.30;
}
/* 色相内芯：曦光金 / 潮汐中立青绿 / 幽影紫，面积很小不影响阵营辨识 */
.star-token.dawn { --hue-dot: 255, 217, 138; }
.star-token.tide { --hue-dot: 95, 224, 192; }
.star-token.shade { --hue-dot: 183, 156, 255; }

/* 贴地柔和投影：棋子略微上浮，投影留在底部 */
.star-shadow {
  position: absolute;
  inset: 16%;
  border-radius: 50%;
  transform: translate(5%, 18%) scale(1.04);
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.28) 45%, transparent 72%);
  filter: blur(3px);
}

/* 圆形金属托座：黑铁同心圆 + 暗金双圈 + 顶部暖反光 */
.star-socket {
  position: absolute;
  inset: 10%;
  border-radius: 50%;
  transform: translateY(6%);
  background: radial-gradient(circle at 50% 38%, #3a3641 0%, #1a1820 55%, #0c0b10 100%);
  box-shadow:
    inset 0 0 0 2px rgba(var(--gold), 0.85),
    inset 0 0 0 4px rgba(40, 34, 24, 0.9),
    inset 0 2px 5px rgba(var(--gem-lit), 0.3),
    0 2px 5px rgba(0, 0, 0, 0.55);
}
.star-socket::before {
  content: '';
  position: absolute;
  inset: 5%;
  border-radius: 50%;
  background: linear-gradient(180deg, rgba(var(--gem-lit), 0.22) 0%, transparent 42%);
  box-shadow: inset 0 0 0 1px rgba(var(--gold), 0.45);
}

/* 细暗金包边：conic 明暗交替模拟雕花金属环反光 */
.star-rim {
  position: absolute;
  inset: 12%;
  border-radius: 50%;
  transform: translateY(var(--lift));
  background: conic-gradient(from 210deg,
    #5b4827 0deg, #d8b878 42deg, #7a6336 88deg, #e6cd93 135deg,
    #6b5630 180deg, #c9a85f 225deg, #574524 270deg, #dcbd7e 315deg, #5b4827 360deg);
  box-shadow:
    inset 0 0 0 1px rgba(20, 14, 6, 0.7),
    0 1px 3px rgba(0, 0, 0, 0.6);
}

/* 圆形切面水晶宝石：三层渐变叠出体积，不平涂 */
.star-core {
  position: absolute;
  inset: 17%;
  border-radius: 50%;
  transform: translateY(var(--lift));
  background:
    /* 台面柔亮 */
    radial-gradient(circle at 40% 32%, rgba(255, 255, 255, 0.42) 0%, rgba(var(--gem-lit), 0.3) 30%, transparent 62%),
    /* 放射状切面明暗 */
    conic-gradient(from 15deg,
      rgba(255, 255, 255, 0.26) 0deg, transparent 26deg,
      rgba(0, 0, 0, 0.2) 52deg, transparent 78deg,
      rgba(255, 255, 255, 0.22) 104deg, transparent 130deg,
      rgba(0, 0, 0, 0.18) 156deg, transparent 182deg,
      rgba(255, 255, 255, 0.2) 208deg, transparent 234deg,
      rgba(0, 0, 0, 0.2) 260deg, transparent 286deg,
      rgba(255, 255, 255, 0.26) 312deg, transparent 338deg,
      rgba(255, 255, 255, 0.26) 360deg),
    /* 球面体积：中心亮 → 边缘深 */
    radial-gradient(circle at 38% 28%, rgba(var(--gem-lit), 1) 0%, rgba(var(--gem), 0.98) 42%, rgba(var(--gem-deep), 1) 100%);
  box-shadow:
    inset 0 0 0 2px rgba(var(--gold), 0.92),
    inset 0 3px 8px rgba(255, 255, 255, 0.48),
    inset 0 -8px 14px rgba(var(--gem-deep), 0.85),
    inset 0 0 14px rgba(var(--gem-lit), 0.38),
    0 0 9px rgba(var(--gem), var(--glow-a));
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
}
/* 顶部高光：椭圆柔光 */
.star-core::before {
  content: '';
  position: absolute;
  inset: 8% 14% auto 14%;
  height: 34%;
  border-radius: 50%;
  background: radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.18) 45%, transparent 72%);
  transform: rotate(-12deg);
}
/* 中心八边形台面：切割面分层 */
.star-core::after {
  content: '';
  position: absolute;
  inset: 22%;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  background: linear-gradient(150deg, rgba(var(--gem-lit), 0.34) 0%, rgba(var(--gem), 0.1) 48%, rgba(var(--gem-deep), 0.3) 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}

/* 中心暗金星芒符文：与棋盘统一，敌我同形 */
.star-mark {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateY(var(--lift));
  color: rgba(222, 190, 122, 0.96);
  font-weight: 700;
  line-height: 1;
  font-size: clamp(14px, 1.4vw, 21px);
  text-shadow: 0 0 5px rgba(232, 184, 75, 0.55), 0 1px 2px rgba(0, 0, 0, 0.6);
}

/* 色相内芯：宝石下方小点，供读取影响计分的色相，不遮挡中心符文 */
.star-hue-core {
  position: absolute;
  left: 50%;
  top: 80%;
  width: 13%;
  height: 8%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--hue-dot)) 0%, rgba(var(--hue-dot), 0.5) 68%, transparent 100%);
  box-shadow: 0 0 5px rgba(var(--hue-dot), 0.6);
  opacity: 0.9;
}

/* 落子生成：宝石由内向外点亮并轻微回落 */
.star-token.spawning .star-core,
.star-token.spawning .star-rim { animation: token-spawn 340ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.star-token.spawning .star-socket { animation: token-socket 340ms ease-out both; }

@keyframes token-spawn {
  from { transform: translateY(var(--lift)) scale(0.34) rotate(-10deg); opacity: 0; }
  to { transform: translateY(var(--lift)) scale(1) rotate(0); opacity: 1; }
}
@keyframes token-socket {
  from { transform: translateY(6%) scale(0.7); opacity: 0; }
  to { transform: translateY(6%) scale(1); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .star-token.spawning .star-core,
  .star-token.spawning .star-rim,
  .star-token.spawning .star-socket { animation: none !important; }
}
</style>
