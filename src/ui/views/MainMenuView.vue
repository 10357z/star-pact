<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { displayScore, LEVELS } from '../../core/game'

const store = useGameStore()

const statusLine = computed(() => {
  const progress = store.progress
  const unlocked = progress.unlocked.length
  const best = Object.values(progress.best)
  const top = best.length === 0 ? 0 : Math.max(...best)
  return `已解锁 ${unlocked} / ${LEVELS.length} 关 · 最高共鸣 ${displayScore(top)}`
})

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

function frame(time: number): void {
  const canvas = canvasRef.value
  if (canvas !== null) {
    const ctx = canvas.getContext('2d')
    if (ctx !== null) {
      ctx.clearRect(0, 0, worldWidth, worldHeight)
      for (const star of stars) {
        const alpha = star.base + Math.sin(time * star.speed + star.phase) * 0.28
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(220, 236, 255, ${Math.max(alpha, 0.04).toFixed(3)})`
        ctx.fill()
      }
    }
  }
  rafId = window.requestAnimationFrame(frame)
}

function onPointerMove(event: PointerEvent): void {
  const layer = starLayer.value
  if (layer === null) return
  const dx = (event.clientX / window.innerWidth - 0.5) * 16
  const dy = (event.clientY / window.innerHeight - 0.5) * 12
  layer.style.transform = `translate3d(${(-dx).toFixed(2)}px, ${(-dy).toFixed(2)}px, 0)`
}

function onResize(): void {
  const canvas = canvasRef.value
  if (canvas !== null) seedStars(canvas)
}

onMounted(() => {
  const canvas = canvasRef.value
  if (canvas !== null) {
    seedStars(canvas)
    rafId = window.requestAnimationFrame(frame)
  }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div class="menu">
    <div ref="starLayer" class="layer-stars">
      <canvas ref="canvasRef" class="stars-canvas" />
    </div>
    <div class="layer-nebula" />
    <div class="layer-vignette" />

    <main class="content">
      <p class="eyebrow">STAR PACT</p>
      <h1 class="title">星轨契约</h1>
      <p class="subtitle">在夜空中连线，而非互相伤害</p>
      <p class="status">{{ statusLine }}</p>

      <div class="actions">
        <div class="row" style="--d: 0ms">
          <button class="menu-btn primary" type="button" @click="store.setRoute('levels')">
            开始观星
          </button>
        </div>
        <div class="row" style="--d: 60ms">
          <button
            class="menu-btn secondary"
            type="button"
            :disabled="!store.canContinue"
            @click="store.continueGame()"
          >
            {{ store.canContinue ? '继续存档' : '暂无存档' }}
          </button>
        </div>
        <div class="row" style="--d: 120ms">
          <button class="menu-btn minor" type="button" @click="store.setRoute('score')">
            评分信息
          </button>
        </div>
        <div class="row" style="--d: 180ms">
          <button class="menu-btn minor" type="button" @click="store.setRoute('settings')">
            设置
          </button>
        </div>
      </div>
    </main>

    <footer class="footer">v1.0 · FBM 星空着色器 / Fresnel 全息卡面 / 流光星座连线</footer>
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

.layer-stars {
  position: absolute;
  inset: -20px;
  transition: transform 500ms ease-out;
  will-change: transform;
}

.stars-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.layer-nebula {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 28% 24%, rgba(64, 96, 200, 0.22), transparent 46%),
    radial-gradient(circle at 74% 72%, rgba(126, 72, 190, 0.18), transparent 44%),
    radial-gradient(circle at 50% 52%, rgba(20, 40, 90, 0.34), transparent 62%);
}

.layer-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(3, 6, 18, 0.84) 100%);
}

.content {
  position: relative;
  z-index: 2;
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

.title {
  margin: 14px 0 0;
  font-size: clamp(52px, 8vw, 92px);
  font-weight: 300;
  letter-spacing: 14px;
  text-indent: 14px;
  color: var(--ink);
  text-shadow:
    0 0 40px rgba(140, 200, 255, 0.38),
    0 0 90px rgba(120, 160, 255, 0.16);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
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

.menu-btn:hover::before {
  height: 56%;
}

.primary {
  width: 260px;
  color: var(--gold);
  border: 1px solid var(--line-active);
  background: linear-gradient(135deg, rgba(255, 217, 138, 0.2), rgba(127, 232, 224, 0.1));
}

.primary:hover:not(:disabled) {
  transform: translateX(4px);
  filter: brightness(1.1);
  box-shadow: var(--shadow-glow-gold);
}

.secondary {
  width: 260px;
  color: var(--ink);
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.02);
}

.secondary:hover:not(:disabled) {
  transform: translateX(4px);
  border-color: var(--cyan);
  background: rgba(127, 232, 224, 0.07);
}

.secondary:disabled {
  color: var(--ink-faint);
  border-color: var(--line);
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
  border: 1px solid transparent;
  background: transparent;
}

.minor:hover {
  transform: translateX(4px);
  color: var(--ink);
  border-color: var(--line);
  background: rgba(255, 255, 255, 0.03);
}

.menu-btn:active:not(:disabled) {
  transform: translateX(4px) translateY(1px) scale(0.99);
}

.menu-btn:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

.footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 22px;
  z-index: 2;
  text-align: center;
  font-size: 10px;
  letter-spacing: 1.6px;
  color: var(--ink-faint);
  opacity: 0.65;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 640px) {
  .title {
    letter-spacing: 8px;
    text-indent: 8px;
  }
  .primary,
  .secondary {
    width: 220px;
  }
  .footer {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .row,
  .title,
  .subtitle,
  .status,
  .eyebrow {
    animation: none;
  }
  .layer-stars {
    transition: none;
  }
}
</style>