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
      <span class="star-aura" />
      <span class="star-orbit" />
      <span class="star-core" />
      <span class="star-cross" />
      <i class="star-mote m1" />
      <i class="star-mote m2" />
      <i class="star-mote m3" />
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
  --fx: 255, 217, 138;
  --fx-core: 255, 243, 214;
  --fx-deep: 150, 96, 20;
}
.star-token.tide { --fx: 127, 232, 224; --fx-core: 224, 255, 253; --fx-deep: 16, 94, 110; }
.star-token.shade { --fx: 183, 156, 255; --fx-core: 226, 213, 255; --fx-deep: 34, 18, 62; }
.star-token.foe { opacity: 0.78; }

.star-aura {
  position: absolute;
  inset: 2%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(var(--fx), 0.22) 0%, rgba(var(--fx), 0.1) 46%, transparent 72%);
  filter: blur(2px);
}
.star-orbit {
  position: absolute;
  inset: 6%;
  border: 1px solid rgba(var(--fx), 0.55);
  border-left-color: rgba(var(--fx), 0.08);
  border-right-color: rgba(var(--fx), 0.08);
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(var(--fx), 0.28);
  animation: token-orbit 9s linear infinite;
}
.star-token.foe .star-orbit {
  border-style: dashed;
  border-color: rgba(var(--fx), 0.42);
}
.star-core {
  position: absolute;
  inset: 24%;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 34%, rgb(var(--fx-core)) 0%, rgba(var(--fx), 0.96) 34%, rgba(var(--fx-deep), 0.92) 78%, rgba(var(--fx-deep), 0.25) 100%);
  box-shadow:
    0 0 12px rgba(var(--fx), 0.55),
    0 0 26px rgba(var(--fx), 0.28),
    inset 0 0 8px rgba(var(--fx-core), 0.5);
}
.star-cross {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background:
    linear-gradient(90deg, transparent 47%, rgba(var(--fx-core), 0.34) 50%, transparent 53%),
    linear-gradient(0deg, transparent 47%, rgba(var(--fx-core), 0.34) 50%, transparent 53%);
  opacity: 0;
}
.star-token.dawn .star-cross { opacity: 0.65; }
.star-token.tide .star-core { animation: token-flow 4.2s ease-in-out infinite; }
.star-mote {
  position: absolute;
  width: 8%;
  height: 8%;
  border-radius: 50%;
  background: rgba(var(--fx-core), 0.9);
  box-shadow: 0 0 6px rgba(var(--fx), 0.7);
  opacity: 0;
}
.star-token.shade .star-mote { opacity: 0.85; }
.star-mote.m1 { left: 12%; top: 30%; animation: token-drift-a 5s ease-in-out infinite; }
.star-mote.m2 { right: 14%; top: 54%; animation: token-drift-b 6.4s ease-in-out infinite; }
.star-mote.m3 { left: 46%; bottom: 9%; animation: token-drift-a 7.2s ease-in-out infinite reverse; }

/* 落子生成：星核由内向外点亮 */
.star-token.spawning .star-core { animation: token-spawn 300ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.star-token.spawning .star-aura { animation: token-aura 300ms ease-out both; }

@keyframes token-orbit {
  to { transform: rotate(360deg); }
}
@keyframes token-flow {
  0%, 100% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.06); filter: brightness(1.16); }
}
@keyframes token-drift-a {
  0%, 100% { transform: translate(0, 0); opacity: 0.35; }
  50% { transform: translate(14%, -10%); opacity: 0.95; }
}
@keyframes token-drift-b {
  0%, 100% { transform: translate(0, 0); opacity: 0.7; }
  50% { transform: translate(-12%, 12%); opacity: 0.3; }
}
@keyframes token-spawn {
  from { transform: scale(0.25); opacity: 0; filter: brightness(1.8); }
  to { transform: scale(1); opacity: 1; filter: brightness(1); }
}
@keyframes token-aura {
  from { transform: scale(0.4); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@media (max-width: 640px) {
  .star-mote.m3 { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .star-orbit,
  .star-token.tide .star-core,
  .star-mote,
  .star-token.spawning .star-core,
  .star-token.spawning .star-aura { animation: none !important; }
  .star-mote { opacity: 0.6; }
}
</style>
