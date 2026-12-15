<script setup lang="ts">
/**
 * v1.7 美术升级：格子内持久的实体星体标记（纯 2D 覆盖层）。
 * 只读 store.game.board 与相机常量做投影，不改 StarBoard 内部 Three.js 场景/相机/着色器。
 * 按色相渲染三种实体星体：曦光（暖金星核+旋转星轨）、潮汐（青蓝光晕球）、幽影（紫黑半透核+碎星）。
 * 落子时经 placeSignal 协调「飞卡→星环→星体生成」时序；reduced-motion 下静态显示。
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
        }, 320)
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
      <!-- v4.6 金属托座：黑铁底 + 暗金圈，让晶石像嵌在格子里 -->
      <span class="star-socket" />
      <!-- v4.6 六边形切面晶石：多面渐变模拟切割反光，柔和内发光 -->
      <span class="star-core" />
      <!-- v4.6 阵营符号：我方星芒 ✦ / 对手叉形 ✕，形状通道与颜色无关 -->
      <span class="star-mark" aria-hidden="true">{{ token.faction === 'ai' ? '✕' : '✦' }}</span>
      <!-- 色相内芯：色相影响计分，保留为宝石下方小点供读取 -->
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
  /* v4.5：主色由阵营决定（暖金 / 冷蓝），色相只用在 .star-hue-core 小内芯 */
  --fx: 232, 184, 75;
  --fx-core: 255, 233, 176;
  --fx-deep: 122, 78, 14;
  --hue-dot: 255, 217, 138;
}
.star-token.foe {
  --fx: 91, 141, 255;
  --fx-core: 186, 208, 255;
  --fx-deep: 24, 52, 128;
}
/* 色相内芯配色：曦光金 / 潮汐青 / 幽影紫，面积很小不影响阵营辨识 */
.star-token.dawn { --hue-dot: 255, 217, 138; }
.star-token.tide { --hue-dot: 127, 232, 224; }
.star-token.shade { --hue-dot: 183, 156, 255; }

/* v4.6 下方柔和投影：贴地椭圆，让晶石稳稳嵌在格子里 */
.star-shadow {
  position: absolute;
  inset: 14%;
  border-radius: 50%;
  transform: translate(5%, 16%);
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 68%);
  filter: blur(3px);
}

/* v4.6 金属托座：黑铁底 + 暗金圈，六边形底座略大于晶石，营造嵌入感 */
.star-socket {
  position: absolute;
  inset: 12%;
  clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0 50%);
  background: linear-gradient(150deg, #2b2a33 0%, #14131b 38%, #1d1a20 62%, #0d0c11 100%);
  box-shadow:
    inset 0 0 0 2px rgba(159, 128, 66, 0.85),
    inset 0 0 0 4px rgba(60, 52, 38, 0.9),
    inset 0 2px 6px rgba(232, 184, 75, 0.28);
  transform: translateY(7%);
}
/* 托座暗金高光：顶缘一道暖反光，强化金属质感 */
.star-socket::before {
  content: '';
  position: absolute;
  inset: 3px;
  clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0 50%);
  background: linear-gradient(180deg, rgba(232, 184, 75, 0.28) 0%, transparent 30%);
}

/* v4.6 六边形切面晶石：三层渐变模拟多面切割与内部透光 */
.star-core {
  position: absolute;
  inset: 20%;
  clip-path: polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0 50%);
  background:
    /* 上部主切面：偏亮的阵营色 */
    linear-gradient(160deg, rgba(var(--fx-core), 0.98) 0%, rgba(var(--fx), 0.92) 42%, rgba(var(--fx-deep), 0.96) 100%),
    /* 左切面：受光，提亮 */
    linear-gradient(115deg, rgba(var(--fx-core), 0.55) 0%, transparent 46%);
  /* 柔和同色系内发光（不刺眼）：内阴影做透光，外圈轻薄光晕 */
  box-shadow:
    inset 0 0 10px rgba(var(--fx-core), 0.55),
    inset 2px 3px 8px rgba(255, 255, 255, 0.28),
    inset -3px -4px 10px rgba(var(--fx-deep), 0.6),
    0 0 9px rgba(var(--fx), 0.32);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
}
/* 切面高光：两条斜向亮带模拟钻石棱线反光（用伪元素叠在晶石上） */
.star-core::before {
  content: '';
  position: absolute;
  inset: 0;
  clip-path: polygon(25% 4%, 50% 4%, 32% 50%, 50% 96%, 25% 96%, 0 50%);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.04) 55%, transparent 100%);
}
.star-core::after {
  content: '';
  position: absolute;
  inset: 0;
  clip-path: polygon(50% 4%, 75% 4%, 100% 50%, 75% 96%, 50% 96%, 68% 50%);
  background: linear-gradient(205deg, rgba(var(--fx-core), 0.16) 0%, rgba(0, 0, 0, 0.22) 100%);
}

/* 阵营符号：内嵌于晶石中心的星芒 / 叉形，形状通道保证色盲可辨 */
.star-mark {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgb(var(--fx-core));
  font-weight: 700;
  line-height: 1;
  text-shadow:
    0 0 4px rgba(var(--fx-core), 0.95),
    0 1px 2px rgba(0, 0, 0, 0.55);
  font-size: 20px;
}
.star-token.foe .star-mark { font-size: 24px; }

/* 色相内芯：宝石下方小点，供读取影响计分的色相，不遮挡中心符号 */
.star-hue-core {
  position: absolute;
  left: 50%;
  top: 78%;
  width: 16%;
  height: 10%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--hue-dot)) 0%, rgba(var(--hue-dot), 0.5) 70%, transparent 100%);
  box-shadow: 0 0 6px rgba(var(--hue-dot), 0.7);
  opacity: 0.92;
}

/* 落子生成：晶石由内向外点亮并轻微回落 */
.star-token.spawning .star-core { animation: token-spawn 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.star-token.spawning .star-socket { animation: token-socket 320ms ease-out both; }

@keyframes token-spawn {
  from { transform: scale(0.32) rotate(-12deg); opacity: 0; filter: brightness(1.7); }
  to { transform: scale(1) rotate(0); opacity: 1; filter: brightness(1); }
}
@keyframes token-socket {
  from { transform: translateY(7%) scale(0.6); opacity: 0; }
  to { transform: translateY(7%) scale(1); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .star-token.spawning .star-core,
  .star-token.spawning .star-socket { animation: none !important; }
}
</style>
