<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { displayScore, LEVELS } from '../../core/game'
import { loadGame } from '../../state/persist'

/* ===== 三层视觉开关常量（便于单独关闭某一层） ===== */
const SHOW_STAR_LAYER = true       // 星点层（canvas 闪烁星空）
const SHOW_ASTROLABE = true        // 星盘环（星盘图 + 同心圆 + 刻度）
const SHOW_CONSTELLATIONS = true   // 星座连线（三组生长细线）

const store = useGameStore()

const statusLine = computed(() => {
  const progress = store.progress
  const unlocked = progress.unlocked.length
  const best = Object.values(progress.best)
  const top = best.length === 0 ? 0 : Math.max(...best)
  return `已解锁 ${unlocked} / ${LEVELS.length} 关 · 最高共鸣 ${displayScore(top)}`
})

/** 右上角存档状态：有档显示关卡序号，无档显示「无存档」 */
const saveStatus = computed(() => {
  if (!store.canContinue) return '无存档'
  const saved = loadGame()
  if (saved === null) return '无存档'
  const index = LEVELS.findIndex((level) => level.id === saved.levelId)
  const number = index >= 0 ? index + 1 : (saved.levelId.replace(/\D/g, '') || '?')
  return `存档 · 关卡 ${number}`
})

/* ===== 菜单项与内联 SVG 线性图标（无图标库、无新增依赖） ===== */
const ICONS = {
  star: 'M8 1.4 L9.5 6.5 L14.6 8 L9.5 9.5 L8 14.6 L6.5 9.5 L1.4 8 L6.5 6.5 Z',
  loop: 'M13.2 6.4 A5.4 5.4 0 1 0 13 10.2 M13.2 6.4 L13.2 3.1 M13.2 6.4 L9.9 6.4',
  doc: 'M4 2.2 H9.6 L12 4.6 V13.8 H4 Z M9.6 2.2 V4.6 H12 M6.1 7.2 H9.9 M6.1 10 H9.9',
  gear: 'M8 5.1 A2.9 2.9 0 1 0 8 10.9 A2.9 2.9 0 1 0 8 5.1 M8 1.4 V3 M8 13 V14.6 M1.4 8 H3 M13 8 H14.6 M3.3 3.3 L4.4 4.4 M11.6 11.6 L12.7 12.7 M12.7 3.3 L11.6 4.4 M4.4 11.6 L3.3 12.7',
} as const

interface MenuItem {
  readonly key: string
  readonly label: string
  readonly icon: string
  readonly cls: string
  readonly disabled: boolean
}

const menuItems = computed<MenuItem[]>(() => [
  { key: 'start', label: '开始观星', icon: ICONS.star, cls: 'primary', disabled: false },
  {
    key: 'continue',
    label: store.canContinue ? '继续存档' : '暂无存档',
    icon: ICONS.loop,
    cls: 'secondary',
    disabled: !store.canContinue,
  },
  { key: 'score', label: '评分信息', icon: ICONS.doc, cls: 'minor', disabled: false },
  { key: 'settings', label: '设置', icon: ICONS.gear, cls: 'minor', disabled: false },
])

function trigger(index: number): void {
  const item = menuItems.value[index]
  if (item === undefined || item.disabled) return
  if (item.key === 'start') store.setRoute('levels')
  else if (item.key === 'continue') store.continueGame()
  else if (item.key === 'score') store.setRoute('score')
  else store.setRoute('settings')
}

/* ===== 键盘导航：↑↓ 切换选中项，Enter 触发，跳过禁用项 ===== */
const selectedIndex = ref(-1)

function focusIndex(index: number): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.menu-btn')
  buttons[index]?.focus()
}

function onKeydown(event: KeyboardEvent): void {
  const items = menuItems.value
  const available = items
    .map((item, index) => (item.disabled ? -1 : index))
    .filter((index) => index >= 0)
  if (available.length === 0) return

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    const current = selectedIndex.value
    let position = available.indexOf(current)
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

/* ===== 星座连线：三组，每组 4~6 点，避开中央标题区 ===== */
interface Constellation {
  readonly style: Readonly<Record<string, string>>
  readonly points: ReadonlyArray<readonly [number, number]>
}

const constellations: Constellation[] = [
  { style: { top: '11%', left: '5%' }, points: [[8, 46], [42, 24], [78, 48], [112, 30], [150, 56]] },
  { style: { top: '9%', right: '6%' }, points: [[16, 52], [52, 28], [92, 54], [132, 36]] },
  { style: { bottom: '15%', left: '8%' }, points: [[12, 52], [50, 26], [88, 56], [126, 34], [168, 60]] },
]

/* ===== 星点层：种子来自 canvas 尺寸，尊重降低动态效果 ===== */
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
    <!-- 底层渐变 → 星云位图（opacity .45）→ canvas 星点：位图夹在两者之间 -->
    <div class="layer-nebula" />
    <div class="layer-nebula-img" aria-hidden="true" />
    <div v-if="SHOW_STAR_LAYER" ref="starLayer" class="layer-stars">
      <canvas ref="canvasRef" class="stars-canvas" />
    </div>

    <!-- 星盘纹章：标题正后方，screen 混合去黑底，90 秒一圈 -->
    <img
      v-if="SHOW_ASTROLABE"
      class="astrolabe-img"
      src="/assets/menu-astrolabe.png"
      alt=""
      aria-hidden="true"
    />
    <!-- 原来两层 CSS 细圆环保留，透明度降到 0.08，避免与星盘图重复 -->
    <svg v-if="SHOW_ASTROLABE" class="astrolabe" viewBox="0 0 460 460" aria-hidden="true">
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

    <!-- 星座连线：三组 4~6 点，细线生长后淡出，避开中央标题 -->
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

    <div class="layer-vignette" />

    <div class="save-status">{{ saveStatus }}</div>

    <main class="content">
      <p class="eyebrow">STAR PACT</p>
      <h1 class="title">星轨契约</h1>
      <p class="subtitle">在夜空中连线，而非互相伤害</p>
      <p class="status">{{ statusLine }}</p>

      <div class="actions">
        <div
          v-for="(item, index) in menuItems"
          :key="item.key"
          class="row"
          :style="{ '--d': `${index * 60}ms` }"
        >
          <button
            class="menu-btn"
            :class="[item.cls, { selected: selectedIndex === index }]"
            type="button"
            :disabled="item.disabled"
            @click="trigger(index)"
            @focus="selectedIndex = index"
          >
            <svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true">
              <path :d="item.icon" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ item.label }}</span>
          </button>
        </div>
      </div>
    </main>

    <footer class="footer">v1.1 · 键盘 ↑↓ 选择 / Enter 确认</footer>

    <!-- 最上层：内联 SVG feTurbulence 噪点，opacity .03，不拦截点击 -->
    <div class="layer-noise" aria-hidden="true" />
  </div>
</template>

<style scoped>
.menu {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-deep);
}

/* ===== 背景三层：渐变底色 z0 → 星云位图 z1 → canvas 星点 z2 ===== */
.layer-nebula {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(circle at 28% 24%, rgba(64, 96, 200, 0.22), transparent 46%),
    radial-gradient(circle at 74% 72%, rgba(126, 72, 190, 0.18), transparent 44%),
    radial-gradient(circle at 50% 52%, rgba(20, 40, 90, 0.34), transparent 62%);
}

.layer-nebula-img {
  position: absolute;
  inset: 0;
  z-index: 1;
  background-image: url('/assets/menu-nebula.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.45;
  pointer-events: none;
}

.layer-stars {
  position: absolute;
  inset: -20px;
  z-index: 2;
  transition: transform 500ms ease-out;
  will-change: transform;
}

.stars-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

/* ===== 星盘纹章：screen 去黑底，90 秒一圈 ===== */
.astrolabe-img {
  position: absolute;
  left: 50%;
  top: 40%;
  z-index: 4;
  width: clamp(320px, 34vw, 460px);
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
  opacity: 0.55;
  mix-blend-mode: screen;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: astrolabe-img-spin 90s linear infinite;
}

/* 星盘环：保留 SVG 细圆环，透明度 0.08，60 秒匀速旋转 */
.astrolabe {
  position: absolute;
  left: 50%;
  top: 40%;
  width: 460px;
  height: 460px;
  transform: translate(-50%, -50%);
  z-index: 4;
  opacity: 0.08;
  pointer-events: none;
}
.astrolabe-rot {
  transform-origin: 230px 230px;
  animation: astrolabe-spin 60s linear infinite;
}

/* 星座连线层：三组细线依次生长再淡出，2.4 秒一轮 */
.constellation-field {
  position: absolute;
  inset: 0;
  z-index: 4;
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

.layer-vignette {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(3, 6, 18, 0.84) 100%);
  pointer-events: none;
}

/* 最上层噪点：内联 SVG feTurbulence，极淡，不拦截交互 */
.layer-noise {
  position: absolute;
  inset: 0;
  z-index: 10;
  opacity: 0.03;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

/* 右上角存档状态 */
.save-status {
  position: absolute;
  top: 18px;
  right: 22px;
  z-index: 6;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--ink-faint);
}

.content {
  position: relative;
  z-index: 5;
  text-align: center;
  padding-bottom: 36px;
}

.eyebrow {
  margin: 0;
  font-size: 10px;
  letter-spacing: 6px;
  text-indent: 6px;
  color: var(--ink-faint);
  animation: fade-in 720ms ease-out both;
}

/* 主标题：宋体字形 + 600 字重 + 0.14em 字距，背后 480px 径向光晕 */
.title {
  position: relative;
  margin: 14px 0 0;
  font-family: var(--font-title-serif);
  font-size: clamp(52px, 8vw, 92px);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  color: var(--ink);
  text-shadow:
    0 0 40px rgba(140, 200, 255, 0.38),
    0 0 90px rgba(120, 160, 255, 0.16);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.title::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: -1;
  width: 480px;
  height: 480px;
  max-width: 92vw;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, var(--glow-title) 0%, transparent 68%);
  pointer-events: none;
}

.subtitle {
  margin: 10px 0 0;
  font-size: 13px;
  letter-spacing: 3px;
  text-indent: 3px;
  color: var(--ink-dim);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}

.status {
  margin: 24px 0 0;
  font-size: 11px;
  letter-spacing: 1.5px;
  color: var(--cyan);
  opacity: 0.72;
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) 200ms both;
}

.actions {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.row {
  animation: rise 560ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(280ms + var(--d, 0ms));
}

.menu-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 48px;
  border-radius: var(--r-pill);
  font-family: inherit;
  font-size: 14px;
  letter-spacing: 3px;
  text-indent: 3px;
  cursor: pointer;
  transition:
    transform 160ms ease-out,
    box-shadow 160ms ease-out,
    filter 160ms ease-out,
    border-color 160ms ease-out,
    color 160ms ease-out,
    background 160ms ease-out;
}
.btn-icon {
  width: 16px;
  height: 16px;
  flex: none;
}

/* 选中态：竖线 0→56%、整行右移 4px、文字与图标变金色（hover / 键盘焦点统一） */
.menu-btn::before {
  content: '';
  position: absolute;
  left: -16px;
  top: 50%;
  width: 2px;
  height: 0;
  border-radius: 2px;
  background: var(--gold);
  transform: translateY(-50%);
  transition: height 180ms ease-out;
}
.menu-btn:hover:not(:disabled),
.menu-btn.selected:not(:disabled),
.menu-btn:focus-visible:not(:disabled) {
  color: var(--gold);
  transform: translateX(4px);
}
.menu-btn:hover:not(:disabled)::before,
.menu-btn.selected:not(:disabled)::before,
.menu-btn:focus-visible:not(:disabled)::before {
  height: 56%;
}

/* 主按钮：金色渐变材质 + 内高光 + 外发光 */
.primary {
  width: 260px;
  color: var(--gold);
  border: 1px solid rgba(255, 217, 138, 0.55);
  background: linear-gradient(180deg, rgba(255, 217, 138, 0.16), rgba(255, 217, 138, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 0 24px rgba(255, 217, 138, 0.10);
}
.primary:hover:not(:disabled),
.primary.selected:not(:disabled),
.primary:focus-visible:not(:disabled) {
  filter: brightness(1.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), var(--shadow-glow-gold);
}

/* 次按钮降级：细边框 + 次级文字，去掉发光，仅 hover 提亮文字 */
.secondary {
  width: 260px;
  color: var(--ink-dim);
  border: 1px solid rgba(150, 180, 255, 0.22);
  background: rgba(255, 255, 255, 0.02);
  box-shadow: none;
}
.secondary:hover:not(:disabled),
.secondary.selected:not(:disabled),
.secondary:focus-visible:not(:disabled) {
  color: var(--ink);
  border-color: rgba(150, 180, 255, 0.22);
  background: rgba(255, 255, 255, 0.02);
}
.secondary:disabled {
  color: var(--ink-faint);
  border-color: rgba(150, 180, 255, 0.22);
  cursor: not-allowed;
}
.secondary:disabled::before {
  display: none;
}

.minor {
  width: 180px;
  height: 38px;
  font-size: 12.5px;
  letter-spacing: 2px;
  text-indent: 2px;
  color: var(--ink-dim);
  border: 1px solid rgba(150, 180, 255, 0.22);
  background: transparent;
  box-shadow: none;
}
.minor:hover:not(:disabled),
.minor.selected:not(:disabled),
.minor:focus-visible:not(:disabled) {
  color: var(--ink);
  border-color: rgba(150, 180, 255, 0.22);
}

.menu-btn:active:not(:disabled) {
  transform: translateX(4px) translateY(1px);
}
.menu-btn:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

/* 底部：分隔线距底 56px，宽 40%，版本信息在线下方 */
.footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 22px;
  z-index: 5;
  text-align: center;
  font-size: 10px;
  letter-spacing: 1.6px;
  color: var(--ink-faint);
  opacity: 0.65;
}
.footer::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 34px; /* 相对 footer 底边 22px → 距视口底 56px */
  width: 40%;
  height: 1px;
  transform: translateX(-50%);
  background: var(--ink);
  opacity: 0.12;
}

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
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
@keyframes constellation-grow {
  0% { stroke-dashoffset: 260; opacity: 0; }
  45% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@media (max-width: 640px) {
  .title { letter-spacing: 0.14em; text-indent: 0.14em; }
  .primary, .secondary { width: 220px; }
  .astrolabe { width: 340px; height: 340px; top: 38%; }
  .astrolabe-img { width: 62vw; top: 38%; }
  .footer { display: none; }
  .save-status { top: 12px; right: 14px; }
}

/* 降低动态效果：关闭旋转、连线生长与位移过渡，保留可见焦点 */
@media (prefers-reduced-motion: reduce) {
  .row, .title, .subtitle, .status, .eyebrow { animation: none; }
  .layer-stars { transition: none; }
  .astrolabe-rot, .astrolabe-img, .constellation-line { animation: none; }
  .constellation-line { stroke-dashoffset: 0; opacity: 0.7; }
  .menu-btn { transition: color 160ms ease-out, border-color 160ms ease-out, background 160ms ease-out; }
}
</style>
