<script setup lang="ts">
/**
 * v4.8 切面宝石徽章棋子（纯 2D 覆盖层 / SVG 多边形，非真 3D）。
 * 只读 store.game.board 与相机常量做投影，不改 StarBoard 内部 Three.js 场景/相机/着色器，
 * 也不触碰任何规则 / 数值 / 卡牌 / 格数 / 布局 / 棋子数量与位置。
 * 造型参照参考图：多面切割宝石（16 放射切面 + 八边形台面）+ 中心大浮雕八角星 +
 * 厚重金属包边（磨损暗金）+ 圆形金属托座 + 轻微浮起与柔和投影。
 * 阵营：我方暖金 / 对手冷蓝；宝石内部柔和内发光，颜色沉稳不刺眼。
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

/* ---------------- v4.8 切面几何（确定性，无随机） ---------------- */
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
      <!-- 圆形金属托座：黑铁 + 暗金圈，略下沉承托宝石 -->
      <span class="star-socket" />
      <!-- 厚重金属包边：磨损暗金 conic 明暗 + 铆钉 -->
      <span class="star-rim" />
      <!-- 切面宝石：SVG 多边形做真实切割面，非光滑球面 -->
      <svg class="star-gem" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" class="gem-bed" />
        <!-- 16 放射切面 -->
        <polygon v-for="(f, i) in facets" :key="`f${i}`" :points="f.pts" :class="['facet', shadeClass(f.shade)]" />
        <!-- 中央八边形台面 + 8 个梯形小面 -->
        <polygon :points="tableOuter" class="table" />
        <polygon v-for="(t, i) in tableFacets" :key="`t${i}`" :points="t.pts" :class="['tfacet', shadeClass(t.shade)]" />
        <polygon :points="tableInner" class="table-core" />
        <!-- 内部柔和透光 -->
        <circle cx="41" cy="36" r="24" class="inner-glow" />
        <!-- 中心浮雕八角星：投影 + 主体 + 左上高光斜面 -->
        <polygon :points="starPts" class="emblem-shadow" />
        <polygon :points="starPts" class="emblem-body" />
        <polygon :points="starPts" class="emblem-hi" />
        <!-- 两处锐利切面反光 -->
        <polygon points="34,30 45,24 40,35" class="spark" />
        <polygon points="70,60 76,68 66,66" class="spark spark-2" />
      </svg>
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
  /* v4.8 我方暖金宝石：5 档切面色阶（深 → 亮） */
  --gem-s1: #583908;
  --gem-s2: #7d5411;
  --gem-s3: #a6741a;
  --gem-s4: #cf9b28;
  --gem-s5: #ecc35c;
  --gem-bed: #6b470e;
  --gem-edge: rgba(52, 33, 6, 0.55);
  --inner: rgba(255, 232, 165, 0.28);
  --glow-a: 0.3;
  --gem-glow: 232, 184, 75;
  /* 浮雕星芒：亮金主体 + 深金描边 + 白金高光 */
  --emblem: #ffe6a0;
  --emblem-edge: #5f3e0b;
  --emblem-hi: #fff7dd;
  --emblem-shadow: rgba(38, 24, 4, 0.62);
  /* 金属包边 */
  --rim-a: #7c6129;
  --rim-b: #d9b76c;
  --rim-c: #463718;
}
.star-token.foe {
  /* v4.8 对手冷蓝宝石：沉稳冷蓝，不刺眼 */
  --gem-s1: #10244f;
  --gem-s2: #1b3a75;
  --gem-s3: #2c559c;
  --gem-s4: #4172bf;
  --gem-s5: #6f9bdd;
  --gem-bed: #173264;
  --gem-edge: rgba(7, 18, 46, 0.6);
  --inner: rgba(190, 218, 255, 0.24);
  --glow-a: 0.28;
  --gem-glow: 91, 141, 255;
  /* 冷银浮雕星 */
  --emblem: #d9e7ff;
  --emblem-edge: #1b3468;
  --emblem-hi: #ffffff;
  --emblem-shadow: rgba(6, 16, 42, 0.66);
}
/* 色相内芯：曦光金 / 潮汐中立青绿 / 幽影紫，面积很小不影响阵营辨识 */
.star-token.dawn { --hue-dot: 255, 217, 138; }
.star-token.tide { --hue-dot: 95, 224, 192; }
.star-token.shade { --hue-dot: 183, 156, 255; }

/* 贴地柔和投影：棋子略微上浮，投影留在底部 */
.star-shadow {
  position: absolute;
  inset: 15%;
  border-radius: 50%;
  transform: translate(4%, 17%) scale(1.05);
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.3) 46%, transparent 72%);
  filter: blur(3px);
}

/* 圆形金属托座：黑铁底 + 暗金圈，略下沉 */
.star-socket {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  transform: translateY(8%);
  background: radial-gradient(circle at 50% 34%, #36313a 0%, #17141c 56%, #0a0910 100%);
  box-shadow:
    inset 0 0 0 2px rgba(178, 143, 72, 0.8),
    inset 0 0 0 4px rgba(40, 33, 20, 0.9),
    inset 0 3px 6px rgba(230, 200, 130, 0.22),
    0 3px 6px rgba(0, 0, 0, 0.6);
}

/* 厚重金属包边：磨损暗金 conic 明暗 + 内侧压暗 + 铆钉 */
.star-rim {
  position: absolute;
  inset: 10%;
  border-radius: 50%;
  background:
    repeating-conic-gradient(from 0deg, rgba(0, 0, 0, 0.14) 0deg 2deg, transparent 2deg 9deg),
    conic-gradient(from 205deg,
      var(--rim-c) 0deg, var(--rim-a) 32deg, var(--rim-b) 74deg, var(--rim-c) 118deg,
      var(--rim-a) 168deg, var(--rim-b) 212deg, var(--rim-c) 256deg, var(--rim-a) 300deg,
      var(--rim-b) 336deg, var(--rim-c) 360deg);
  box-shadow:
    inset 0 0 0 1.5px rgba(18, 13, 4, 0.85),
    inset 0 0 0 3px rgba(240, 216, 152, 0.26),
    inset 0 2px 5px rgba(255, 238, 190, 0.22),
    inset 0 -3px 7px rgba(0, 0, 0, 0.55),
    0 2px 4px rgba(0, 0, 0, 0.6);
}
/* 包边铆钉：圆周 8 颗小金点，强化金属装配感 */
.star-rim::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 6%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 81% 19%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 94% 50%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 81% 81%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 50% 94%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 19% 81%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 6% 50%, var(--rim-b) 0 1.4px, transparent 2px),
    radial-gradient(circle at 19% 19%, var(--rim-b) 0 1.4px, transparent 2px);
  opacity: 0.85;
}

/* 切面宝石：轻微上浮 + 柔和外发光 */
.star-gem {
  position: absolute;
  inset: 19%;
  transform: translateY(-3%);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 5px rgba(var(--gem-glow), var(--glow-a)));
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
/* 内部柔和透光：低透明度亮色圆，不刺眼 */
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

/* 色相内芯：宝石下方小点，供读取影响计分的色相 */
.star-hue-core {
  position: absolute;
  left: 50%;
  top: 82%;
  width: 12%;
  height: 7%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--hue-dot)) 0%, rgba(var(--hue-dot), 0.5) 68%, transparent 100%);
  box-shadow: 0 0 5px rgba(var(--hue-dot), 0.6);
  opacity: 0.9;
}

/* 落子生成：宝石由内向外点亮并轻微回落 */
.star-token.spawning .star-gem { animation: token-spawn 340ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.star-token.spawning .star-rim { animation: token-rim 340ms ease-out both; }
.star-token.spawning .star-socket { animation: token-socket 340ms ease-out both; }

@keyframes token-spawn {
  from { transform: translateY(-3%) scale(0.34) rotate(-12deg); opacity: 0; }
  to { transform: translateY(-3%) scale(1) rotate(0); opacity: 1; }
}
@keyframes token-rim {
  from { transform: scale(0.6); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@keyframes token-socket {
  from { transform: translateY(8%) scale(0.7); opacity: 0; }
  to { transform: translateY(8%) scale(1); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .star-token.spawning .star-gem,
  .star-token.spawning .star-rim,
  .star-token.spawning .star-socket { animation: none !important; }
}
</style>
