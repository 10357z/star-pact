<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { LEVELS } from '../../core/game'
import { loadGame } from '../../state/persist'

/* ===== 视觉开关常量 ===== */
const SHOW_STAR_LAYER = true       // canvas 星点层
const SHOW_ASTROLABE = true        // 星盘图 + 细圆环
const SHOW_CONSTELLATIONS = true   // 星座连线

const store = useGameStore()

/** 右上角存档状态：有档显示「存档 · 关卡 N」，无档显示「无存档」 */
const saveStatus = computed(() => {
  if (!store.canContinue) return '无存档'
  const saved = loadGame()
  if (saved === null) return '无存档'
  const index = LEVELS.findIndex((level) => level.id === saved.levelId)
  const number = index >= 0 ? index + 1 : (saved.levelId.replace(/\D/g, '') || '?')
  return `存档 · 关卡 ${number}`
})

/* ===== 菜单项：主按钮 + 三个纯文字次要项 ===== */
interface MenuItem {
  readonly key: string
  readonly label: string
  readonly disabled: boolean
}

const menuItems = computed<MenuItem[]>(() => [
  { key: 'start', label: '开始观星', disabled: false },
  { key: 'continue', label: '继续存档', disabled: !store.canContinue },
  { key: 'score', label: '评分信息', disabled: false },
  { key: 'settings', label: '设置', disabled: false },
])
const secondaryItems = computed(() => menuItems.value.slice(1))

const selectedIndex = ref(-1)

function trigger(index: number): void {
  const item = menuItems.value[index]
  if (item === undefined || item.disabled) return
  if (item.key === 'start') store.setRoute('levels')
  else if (item.key === 'continue') store.continueGame()
  else if (item.key === 'score') store.setRoute('score')
  else store.setRoute('settings')
}

function focusIndex(index: number): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.nav-item')
  buttons[index]?.focus()
}

/** ↑↓ 切换（跳过禁用项，循环），Enter 触发当前项 */
function onKeydown(event: KeyboardEvent): void {
  const available = menuItems.value
    .map((item, index) => (item.disabled ? -1 : index))
    .filter((index) => index >= 0)
  if (available.length === 0) return

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    let position = available.indexOf(selectedIndex.value)
    if (position < 0) position = event.key === 'ArrowDown' ? -1 : 0
    const next = event.key === 'ArrowDown'
      ? (position + 1) % available.length
      : (position - 1 + available.length) % available.length
    selectedIndex.value = available[next] as number
    focusIndex(selectedIndex.value)
  } else if (event.key === 'Enter') {
    const current = selectedIndex.value
    if (current < 0) return
    event.preventDefault()
    trigger(current)
  }
}

/* ===== 星座连线：三组 4~6 点，避开中央标题区 ===== */
interface Constellation {
  readonly style: Readonly<Record<string, string>>
  readonly points: ReadonlyArray<readonly [number, number]>
}

const constellations: Constellation[] = [
  { style: { top: '11%', left: '5%' }, points: [[8, 46], [42, 24], [78, 48], [112, 30], [150, 56]] },
  { style: { top: '9%', right: '6%' }, points: [[16, 52], [52, 28], [92, 54], [132, 36]] },
  { style: { bottom: '15%', left: '8%' }, points: [[12, 52], [50, 26], [88, 56], [126, 34], [168, 60]] },
]

/* ===== 星点层：尊重 prefers-reduced-motion ===== */
interface Star {
  x: number
  y: number
  r: number
  base: number
  phase: number
  speed: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const starLayer = ref<HTMLDivElement | null>(null)

let rafId = 0
let stars: Star[] = []
let worldWidth = 0
let worldHeight = 0
let reduceMotion = false

function seedStars(canvas: HTMLCanvasElement): void {
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  worldWidth = rect.width
  worldHeight = rect.height
  canvas.width = Math.floor(worldWidth * dpr)
  canvas.height = Math.floor(worldHeight * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx !== null) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const count = Math.round((worldWidth * worldHeight) / 11000)
  const total = Math.min(Math.max(count, 70), 240)
  stars = Array.from({ length: total }, () => ({
    x: Math.random() * worldWidth,
    y: Math.random() * worldHeight,
    r: Math.random() * 1.3 + 0.25,
    base: Math.random() * 0.45 + 0.22,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.0011 + 0.00035,
  }))
}

function drawStars(time: number): void {
  const canvas = canvasRef.value
  if (canvas === null) return
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.clearRect(0, 0, worldWidth, worldHeight)
  for (const star of stars) {
    const alpha = reduceMotion
      ? star.base
      : star.base + Math.sin(time * star.speed + star.phase) * 0.28
    ctx.beginPath()
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(220, 236, 255, ${Math.max(alpha, 0.04).toFixed(3)})`
    ctx.fill()
  }
}

function frame(time: number): void {
  drawStars(time)
  rafId = window.requestAnimationFrame(frame)
}

function onPointerMove(event: PointerEvent): void {
  const layer = starLayer.value
  if (layer === null || reduceMotion) return
  const dx = (event.clientX / window.innerWidth - 0.5) * 16
  const dy = (event.clientY / window.innerHeight - 0.5) * 12
  layer.style.transform = `translate3d(${(-dx).toFixed(2)}px, ${(-dy).toFixed(2)}px, 0)`
}

function onResize(): void {
  const canvas = canvasRef.value
  if (canvas === null) return
  seedStars(canvas)
  if (reduceMotion) drawStars(0)
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (SHOW_STAR_LAYER) {
    const canvas = canvasRef.value
    if (canvas !== null) {
      seedStars(canvas)
      if (reduceMotion) drawStars(0)
      else rafId = window.requestAnimationFrame(frame)
    }
  }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="menu">
    <!-- ===== 全屏背景层：fixed + inset:0 + object-fit:cover，无任何矩形边界 ===== -->
    <img class="layer-space" src="/assets/menu-nebula.png" alt="" aria-hidden="true" />
    <div class="layer-shade" aria-hidden="true" />
    <div v-if="SHOW_STAR_LAYER" ref="starLayer" class="layer-stars">
      <canvas ref="canvasRef" class="stars-canvas" />
    </div>
    <div v-if="SHOW_CONSTELLATIONS" class="constellation-field" aria-hidden="true">
      <svg
        v-for="(group, index) in constellations"
        :key="index"
        class="constellation"
        :style="group.style"
        viewBox="0 0 190 80"
      >
        <polyline
          class="constellation-line"
          :points="group.points.map((p) => `${p[0]},${p[1]}`).join(' ')"
          :style="{ animationDelay: `${index * 0.6}s` }"
        />
        <circle
          v-for="(point, pIndex) in group.points"
          :key="pIndex"
          class="constellation-dot"
          :cx="point[0]"
          :cy="point[1]"
          r="1.6"
        />
      </svg>
    </div>
    <svg v-if="SHOW_ASTROLABE" class="astrolabe-rings" viewBox="0 0 460 460" aria-hidden="true">
      <g class="astrolabe-rot">
        <circle cx="230" cy="230" r="190" fill="none" stroke="var(--line-strong)" stroke-width="1" />
        <circle cx="230" cy="230" r="210" fill="none" stroke="var(--line-strong)" stroke-width="1" />
        <line
          v-for="i in 12"
          :key="i"
          x1="230"
          y1="20"
          x2="230"
          y2="10"
          stroke="var(--line-strong)"
          stroke-width="1"
          :transform="`rotate(${i * 30} 230 230)`"
        />
      </g>
    </svg>
    <div class="layer-noise" aria-hidden="true" />

    <!-- ===== 顶栏 64px：左侧留空，右侧存档状态 + 齿轮按钮 ===== -->
    <header class="topbar">
      <div class="topbar-left" />
      <div class="topbar-right">
        <span class="save-status">{{ saveStatus }}</span>
        <button class="gear-btn" type="button" aria-label="设置" @click="store.setRoute('settings')">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7"
              fill="none"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </header>

    <!-- ===== 中部 flex:1：严格按 标题组 → 18px → 主标题 → 12px → 副标题 → 28px → 星盘图 ===== -->
    <main class="middle">
      <p class="eyebrow">STAR PACT</p>
      <h1 class="title">星轨契约</h1>
      <p class="subtitle">在夜空中连线，而非互相伤害</p>
      <img
        v-if="SHOW_ASTROLABE"
        class="astrolabe-img"
        src="/assets/menu-astrolabe.png"
        alt=""
        aria-hidden="true"
      />
    </main>

    <!-- ===== 底部：距底 64px 起 ===== -->
    <footer class="bottom">
      <button
        class="start-btn nav-item"
        :class="{ selected: selectedIndex === 0 }"
        type="button"
        @click="trigger(0)"
        @focus="selectedIndex = 0"
      >
        开始观星
      </button>

      <div class="secondary-row">
        <template v-for="(item, offset) in secondaryItems" :key="item.key">
          <span v-if="offset > 0" class="sep" aria-hidden="true" />
          <button
            class="secondary-item nav-item"
            :class="{ selected: selectedIndex === offset + 1 }"
            type="button"
            :disabled="item.disabled"
            @click="trigger(offset + 1)"
            @focus="selectedIndex = offset + 1"
          >
            {{ item.label }}
          </button>
        </template>
      </div>

      <p class="version">v1.1 · 键盘 ↑↓ 选择 / Enter 确认</p>
    </footer>
  </div>
</template>

<style scoped>
.menu {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bg-deep);
}

/* ===== 背景层 ===== */
.layer-space {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.3;
  z-index: 0;
  pointer-events: none;
}
.layer-shade {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    rgba(5, 8, 24, 0.35) 0%,
    rgba(5, 8, 24, 0.82) 70%,
    rgba(5, 8, 24, 0.95) 100%
  );
}
.layer-stars {
  position: fixed;
  inset: -20px;
  z-index: 2;
  transition: transform 500ms ease-out;
  will-change: transform;
  pointer-events: none;
}
.stars-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.constellation-field {
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}
.constellation {
  position: absolute;
  width: 190px;
  height: 80px;
  overflow: visible;
}
.constellation-line {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1;
  stroke-linecap: round;
  stroke-dasharray: 260;
  stroke-dashoffset: 260;
  animation: constellation-grow 2.4s ease-in-out infinite;
}
.constellation-dot {
  fill: var(--line-strong);
}
.astrolabe-rings {
  position: fixed;
  left: 50%;
  top: 42%;
  width: 460px;
  height: 460px;
  transform: translate(-50%, -50%);
  z-index: 2;
  opacity: 0.08;
  pointer-events: none;
}
.astrolabe-rot {
  transform-origin: 230px 230px;
  animation: astrolabe-spin 60s linear infinite;
}
.layer-noise {
  position: fixed;
  inset: 0;
  z-index: 9;
  opacity: 0.03;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

/* ===== 顶栏 ===== */
.topbar {
  position: relative;
  z-index: 5;
  flex: none;
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.topbar-left {
  flex: 1;
}
.topbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.save-status {
  font-size: 12px;
  letter-spacing: 1px;
  color: var(--ink-faint);
}
.gear-btn {
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink-faint);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: color 160ms ease-out;
}
.gear-btn svg {
  width: 20px;
  height: 20px;
  display: block;
}
.gear-btn:hover,
.gear-btn:focus-visible {
  color: var(--gold);
}
.gear-btn:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

/* ===== 中部 ===== */
.middle {
  position: relative;
  z-index: 5;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 0;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.4em;
  text-indent: 0.4em;
  color: var(--ink-faint);
  animation: fade-in 720ms ease-out both;
}
.title {
  margin: 18px 0 0;
  font-family: var(--font-title-serif);
  font-size: clamp(52px, 7vw, 86px);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  color: var(--ink);
  text-shadow:
    0 2px 18px rgba(5, 8, 24, 0.9),
    0 0 40px rgba(140, 200, 255, 0.28);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.subtitle {
  margin: 12px 0 0;
  font-size: 15px;
  letter-spacing: 2px;
  text-indent: 2px;
  color: var(--ink-subtitle);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}
.astrolabe-img {
  margin: 28px 0 0;
  width: clamp(180px, 18vw, 240px);
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
  opacity: 0.4;
  mix-blend-mode: screen;
  pointer-events: none;
  animation: astrolabe-img-spin 90s linear infinite;
}

/* ===== 底部 ===== */
.bottom {
  position: relative;
  z-index: 5;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 64px;
}
.start-btn {
  width: 320px;
  height: 52px;
  max-width: calc(100vw - 48px);
  border: 1px solid rgba(255, 217, 138, 0.55);
  border-radius: var(--r-pill);
  background: linear-gradient(180deg, rgba(255, 217, 138, 0.16), rgba(255, 217, 138, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 0 24px rgba(255, 217, 138, 0.1);
  color: var(--gold);
  font-family: inherit;
  font-size: 14px;
  letter-spacing: 3px;
  text-indent: 3px;
  cursor: pointer;
  transition: filter 160ms ease-out, box-shadow 160ms ease-out;
}
.start-btn:hover,
.start-btn.selected,
.start-btn:focus-visible {
  filter: brightness(1.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), var(--shadow-glow-gold);
}
.start-btn:focus-visible,
.secondary-item:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

.secondary-row {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.sep {
  width: 1px;
  height: 12px;
  background: var(--ink-dim);
  opacity: 0.2;
  flex: none;
}
.secondary-item {
  position: relative;
  padding: 4px 2px;
  border: 0;
  background: transparent;
  color: var(--ink-dim);
  font-family: inherit;
  font-size: 13px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: color 160ms ease-out;
}
.secondary-item::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transform: translateX(-50%);
  transition: width 160ms ease-out;
}
.secondary-item:hover:not(:disabled),
.secondary-item.selected:not(:disabled),
.secondary-item:focus-visible:not(:disabled) {
  color: var(--gold);
}
.secondary-item:hover:not(:disabled)::after,
.secondary-item.selected:not(:disabled)::after,
.secondary-item:focus-visible:not(:disabled)::after {
  width: 100%;
}
.secondary-item:disabled {
  color: var(--ink-faint);
  cursor: not-allowed;
}

.version {
  margin: 20px 0 0;
  font-size: 12px;
  letter-spacing: 1.4px;
  color: var(--ink-faint);
}

/* ===== 动画 ===== */
@keyframes rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes astrolabe-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes astrolabe-img-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes constellation-grow {
  0% { stroke-dashoffset: 260; opacity: 0; }
  45% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@media (max-width: 640px) {
  .topbar { padding: 0 16px; }
  .start-btn { width: min(320px, calc(100vw - 48px)); }
  .astrolabe-img { width: 62vw; }
  .bottom { padding-bottom: 40px; }
}

/* ===== 降低动态效果 ===== */
@media (prefers-reduced-motion: reduce) {
  .eyebrow, .title, .subtitle { animation: none; }
  .layer-stars { transition: none; }
  .astrolabe-rot, .astrolabe-img, .constellation-line { animation: none; }
  .constellation-line { stroke-dashoffset: 0; opacity: 0.7; }
  .secondary-item::after { transition: none; }
  .start-btn, .secondary-item, .gear-btn { transition: none; }
}
</style>
