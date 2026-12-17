<script setup lang="ts">
/**
 * v4.9 星神星轨棋子（纯 2D 覆盖层 / SVG + CSS，非真 3D）。
 * 视觉风格参照《金铲铲之战·星神》赛季：棋子脚下是发光星轨圆环底座
 * （多层同心辉光 + 双向缓慢旋转的星点轨道 + 星云辉光），周围漂浮星屑，
 * 整体梦幻通透、精致高质感。
 * 只读 store.game.board 与相机常量做投影，不改 StarBoard 内部 Three.js 场景/
 * 相机/着色器，也不触碰任何规则 / 数值 / 卡牌 / 格数 / 布局 / 棋子数量与位置。
 * 保留多切面宝石 + 中心浮雕星芒；阵营靠辉光色区分：我方暖金 / 对手冷蓝。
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
        }, 420)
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

/* ---------------- 切面几何（确定性，无随机） ---------------- */
/** 极坐标点：deg=0 指向正上，返回 SVG "x,y" 字符串。 */
function polar(r: number, deg: number): string {
  const a = (deg - 90) * Math.PI / 180
  return `${+(50 + r * Math.cos(a)).toFixed(2)},${+(50 + r * Math.sin(a)).toFixed(2)}`
}

/** 16 个放射切面：明暗按左上受光分档，相邻面刻意拉开对比，形成看得见的切割棱面。 */
const facetShades = [0.9, 0.62, 0.84, 0.5, 0.44, 0.58, 0.48, 0.62, 0.82, 0.56, 0.76, 0.52, 0.7, 0.88, 0.94, 0.74]
const facets = facetShades.map((shade, i) => {
  const a0 = i * (360 / 16)
  const a1 = (i + 1) * (360 / 16)
  return { pts: `${polar(25, a0)} ${polar(25, a1)} ${polar(47, a1)} ${polar(47, a0)}`, shade }
})

/** 中央八边形台面：外八边形 + 内八边形之间切成 8 个梯形小面，明暗交替。 */
const tableOuter = Array.from({ length: 8 }, (_, i) => polar(25, i * 45)).join(' ')
const tableInner = Array.from({ length: 8 }, (_, i) => polar(12, i * 45)).join(' ')
const tableFacets = Array.from({ length: 8 }, (_, i) => ({
  pts: `${polar(25, i * 45)} ${polar(25, (i + 1) * 45)} ${polar(12, (i + 1) * 45)} ${polar(12, i * 45)}`,
  shade: i % 2 === 0 ? 0.9 : 0.64,
}))

/** 明度分档 → 5 档同色系色阶 class，避免浏览器 color-mix 兼容问题。 */
function shadeClass(s: number): string {
  return s > 0.85 ? 's5' : s > 0.72 ? 's4' : s > 0.62 ? 's3' : s > 0.52 ? 's2' : 's1'
}

/** 中心浮雕八角星（四长四短芒 + 内凹折点），直径约占宝石 1/3。 */
const starPts = (() => {
  const pts: string[] = []
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? 16 : 9.5
    pts.push(polar(r, i * 45))
    pts.push(polar(4.6, i * 45 + 22.5))
  }
  return pts.join(' ')
})()

/** 漂浮星屑：位置固定（确定性），闪烁节奏用 CSS animation-delay 错开。 */
const motes = [
  { x: 8, y: 24, d: 0, s: 3.2 },
  { x: 90, y: 18, d: 0.7, s: 2.6 },
  { x: 12, y: 76, d: 1.4, s: 2.4 },
  { x: 88, y: 71, d: 0.35, s: 3.0 },
  { x: 50, y: 3, d: 1.05, s: 2.2 },
]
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
      <!-- 星神星轨光环底座：多层同心辉光 + 双向旋转星点（金铲铲星神风） -->
      <span class="star-orbit" />
      <!-- 细金属包边：承托宝石，收敛为精致亮边 -->
      <span class="star-rim" />
      <!-- 切面宝石：SVG 多边形真切割 + 星云内芯，非光滑球面 -->
      <svg class="star-gem" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" class="gem-bed" />
        <polygon v-for="(f, i) in facets" :key="`f${i}`" :points="f.pts" :class="['facet', shadeClass(f.shade)]" />
        <polygon :points="tableOuter" class="table" />
        <polygon v-for="(t, i) in tableFacets" :key="`t${i}`" :points="t.pts" :class="['tfacet', shadeClass(t.shade)]" />
        <polygon :points="tableInner" class="table-core" />
        <!-- 星云内芯：柔和通透的阵营色辉光，不做整面塑料高光 -->
        <circle cx="46" cy="40" r="26" class="nebula" />
        <circle cx="41" cy="35" r="15" class="inner-glow" />
        <!-- 中心浮雕八角星：投影 + 主体 + 左上高光斜面 -->
        <polygon :points="starPts" class="emblem-shadow" />
        <polygon :points="starPts" class="emblem-body" />
        <polygon :points="starPts" class="emblem-hi" />
        <polygon points="34,30 45,24 40,35" class="spark" />
        <polygon points="70,60 76,68 66,66" class="spark spark-2" />
      </svg>
      <!-- 周围漂浮星屑 -->
      <span class="star-motes">
        <i v-for="(m, i) in motes" :key="`m${i}`"
          :style="{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.s}px`, height: `${m.s}px`, animationDelay: `${m.d}s` }" />
      </span>
      <!-- 色相内芯：影响计分，保留为宝石下方小点供读取 -->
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
  /* 我方暖金宝石：5 档切面色阶（深 → 亮） */
  --gem-s1: #6b4710;
  --gem-s2: #92601a;
  --gem-s3: #bd8530;
  --gem-s4: #e0ad4a;
  --gem-s5: #f6d47e;
  --gem-bed: #5a3c0f;
  --gem-edge: rgba(40, 24, 4, 0.5);
  /* 星神辉光：暖金星轨 */
  --orbit-glow: 246, 205, 116;
  --nebula-col: 255, 222, 150;
  --inner: rgba(255, 240, 190, 0.34);
  --glow-a: 0.38;
  /* 浮雕星芒：亮金主体 + 深金描边 + 白金高光 */
  --emblem: #fff0bd;
  --emblem-edge: #6b4712;
  --emblem-hi: #fff9e4;
  --emblem-shadow: rgba(46, 28, 4, 0.6);
  /* 细金属包边 */
  --rim-a: #9c7c3a;
  --rim-b: #f0d492;
  --rim-c: #5a461f;
}
.star-token.foe {
  /* 对手冷蓝宝石：沉稳冷蓝，不刺眼 */
  --gem-s1: #14284f;
  --gem-s2: #20447e;
  --gem-s3: #3561a6;
  --gem-s4: #5083cc;
  --gem-s5: #86b0ec;
  --gem-bed: #163063;
  --gem-edge: rgba(7, 18, 46, 0.55);
  /* 星神辉光：冷蓝星轨 */
  --orbit-glow: 122, 168, 255;
  --nebula-col: 150, 190, 255;
  --inner: rgba(200, 226, 255, 0.32);
  --glow-a: 0.36;
  --emblem: #e2edff;
  --emblem-edge: #24447f;
  --emblem-hi: #ffffff;
  --emblem-shadow: rgba(6, 16, 42, 0.64);
  --rim-a: #5b74a8;
  --rim-b: #c8d9f5;
  --rim-c: #2b3c63;
}
/* 色相内芯：曦光金 / 潮汐中立青绿 / 幽影紫，面积很小不影响阵营辨识 */
.star-token.dawn { --hue-dot: 255, 217, 138; }
.star-token.tide { --hue-dot: 95, 224, 192; }
.star-token.shade { --hue-dot: 183, 156, 255; }

/* 贴地柔和投影：棋子略微上浮，星轨光环悬在投影之上 */
.star-shadow {
  position: absolute;
  inset: 20%;
  border-radius: 50%;
  transform: translate(3%, 15%) scale(1.06);
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.26) 48%, transparent 72%);
  filter: blur(3px);
}

/* ===== 星神星轨光环底座（金铲铲·星神风）=====
   多层同心辉光 + 蓝紫星云外晕，最内圈留出宝石位置。 */
.star-orbit {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 50%, transparent 44%, rgba(var(--orbit-glow), 0.14) 47%, transparent 53%),
    radial-gradient(circle at 50% 50%, transparent 58%, rgba(var(--orbit-glow), 0.62) 61%, rgba(var(--orbit-glow), 0.16) 66%, transparent 71%),
    radial-gradient(circle at 50% 50%, transparent 74%, rgba(140, 118, 255, 0.22) 79%, transparent 88%),
    radial-gradient(circle at 50% 50%, rgba(var(--orbit-glow), 0.16) 0%, transparent 58%);
  filter: drop-shadow(0 0 5px rgba(var(--orbit-glow), 0.5));
}
/* 外层星点轨道：顺时针缓慢旋转 */
.star-orbit::before {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: repeating-conic-gradient(from 0deg,
    rgba(var(--orbit-glow), 0) 0deg 24deg,
    rgba(var(--orbit-glow), 0.95) 25deg 27deg,
    rgba(255, 255, 255, 0.85) 27.5deg 28deg,
    rgba(var(--orbit-glow), 0) 29deg 55deg);
  -webkit-mask: radial-gradient(circle, transparent 70%, #000 72%, #000 79%, transparent 81%);
  mask: radial-gradient(circle, transparent 70%, #000 72%, #000 79%, transparent 81%);
  animation: orbit-cw 22s linear infinite;
}
/* 内层星点轨道：逆时针旋转，细密亮点 */
.star-orbit::after {
  content: '';
  position: absolute;
  inset: 15%;
  border-radius: 50%;
  background: repeating-conic-gradient(from 12deg,
    rgba(255, 255, 255, 0) 0deg 42deg,
    rgba(255, 255, 255, 0.85) 43deg 44deg,
    rgba(255, 255, 255, 0) 45deg 82deg);
  -webkit-mask: radial-gradient(circle, transparent 74%, #000 76%, #000 82%, transparent 84%);
  mask: radial-gradient(circle, transparent 74%, #000 76%, #000 82%, transparent 84%);
  animation: orbit-ccw 16s linear infinite;
}

/* 细金属包边：磨损明暗 conic + 内压暗，收敛为精致亮边 */
.star-rim {
  position: absolute;
  inset: 15%;
  border-radius: 50%;
  background:
    repeating-conic-gradient(from 0deg, rgba(0, 0, 0, 0.11) 0deg 2deg, transparent 2deg 11deg),
    conic-gradient(from 205deg,
      var(--rim-c) 0deg, var(--rim-a) 40deg, var(--rim-b) 84deg, var(--rim-c) 132deg,
      var(--rim-a) 182deg, var(--rim-b) 226deg, var(--rim-c) 274deg, var(--rim-a) 320deg,
      var(--rim-b) 352deg, var(--rim-c) 360deg);
  box-shadow:
    inset 0 0 0 1px rgba(15, 10, 2, 0.7),
    inset 0 0 0 2.4px rgba(255, 240, 196, 0.28),
    inset 0 1.5px 4px rgba(255, 246, 214, 0.3),
    inset 0 -2px 5px rgba(0, 0, 0, 0.5),
    0 1px 3px rgba(0, 0, 0, 0.5);
}

/* 切面宝石：轻微上浮 + 柔和阵营色外发光 */
.star-gem {
  position: absolute;
  inset: 20%;
  transform: translateY(-3%);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 6px rgba(var(--gem-glow, var(--orbit-glow)), var(--glow-a)));
  overflow: visible;
}

/* 切面填色：5 档同色阶，每个面独立明暗，边界用暗棱线分隔 */
.gem-bed { fill: var(--gem-bed); }
.facet, .tfacet { stroke: var(--gem-edge); stroke-width: 0.7; stroke-linejoin: round; }
.s1 { fill: var(--gem-s1); }
.s2 { fill: var(--gem-s2); }
.s3 { fill: var(--gem-s3); }
.s4 { fill: var(--gem-s4); }
.s5 { fill: var(--gem-s5); }
.table { fill: var(--gem-s4); stroke: var(--gem-edge); stroke-width: 0.8; }
.table-core { fill: var(--gem-s5); stroke: var(--gem-edge); stroke-width: 0.7; }
/* 星云内芯 + 内部柔光：低透明度亮色，通透不刺眼 */
.nebula { fill: rgba(var(--nebula-col), 0.2); }
.inner-glow { fill: var(--inner); }

/* 中心浮雕八角星：投影 → 主体（深描边） → 左上高光斜面 */
.emblem-shadow { fill: var(--emblem-shadow); transform: translate(1.1px, 1.6px); }
.emblem-body { fill: var(--emblem); stroke: var(--emblem-edge); stroke-width: 2; stroke-linejoin: round; }
.emblem-hi {
  fill: none;
  stroke: var(--emblem-hi);
  stroke-width: 1.1;
  stroke-linejoin: round;
  opacity: 0.85;
  transform: translate(-0.7px, -0.9px) scale(0.93);
  transform-origin: 50px 50px;
}
/* 两处锐利反光点：切面的小面积高光，不做整面塑料高光 */
.spark { fill: rgba(255, 255, 255, 0.5); }
.spark-2 { fill: rgba(255, 255, 255, 0.26); }

/* 漂浮星屑：闪烁 + 轻微上下浮动 */
.star-motes {
  position: absolute;
  inset: 0;
}
.star-motes i {
  position: absolute;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, #fff 0%, rgba(var(--orbit-glow), 0.9) 48%, transparent 100%);
  box-shadow: 0 0 4px rgba(var(--orbit-glow), 0.9);
  animation: mote-twinkle 2.4s ease-in-out infinite;
}

/* 色相内芯：宝石下方小点，供读取影响计分的色相 */
.star-hue-core {
  position: absolute;
  left: 50%;
  top: 84%;
  width: 12%;
  height: 7%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--hue-dot)) 0%, rgba(var(--hue-dot), 0.5) 68%, transparent 100%);
  box-shadow: 0 0 5px rgba(var(--hue-dot), 0.6);
  opacity: 0.9;
}

/* 落子生成：星轨由内向外点亮 + 宝石轻微回落 */
.star-token.spawning .star-gem { animation: token-spawn 420ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.star-token.spawning .star-rim { animation: token-rim 420ms ease-out both; }
.star-token.spawning .star-orbit { animation: orbit-spawn 420ms ease-out both; }

@keyframes orbit-cw { to { transform: rotate(360deg); } }
@keyframes orbit-ccw { to { transform: rotate(-360deg); } }
@keyframes mote-twinkle {
  0%, 100% { opacity: 0.25; transform: translate(-50%, -50%) scale(0.7); }
  50% { opacity: 1; transform: translate(-50%, calc(-50% - 2px)) scale(1.15); }
}
@keyframes token-spawn {
  from { transform: translateY(-3%) scale(0.34) rotate(-12deg); opacity: 0; }
  to { transform: translateY(-3%) scale(1) rotate(0); opacity: 1; }
}
@keyframes token-rim {
  from { transform: scale(0.6); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@keyframes orbit-spawn {
  from { transform: scale(0.4); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .star-orbit::before,
  .star-orbit::after,
  .star-motes i { animation: none !important; }
  .star-token.spawning .star-gem,
  .star-token.spawning .star-rim,
  .star-token.spawning .star-orbit { animation: none !important; }
}
</style>
