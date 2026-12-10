<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { LEVELS } from '../../core/game'
import { loadGame } from '../../state/persist'
import { play } from '../audio/sfx'

/* ===== 视觉开关 ===== */
const SHOW_STARS = true
const SHOW_RELIC = true

const store = useGameStore()
let reduceMotion = false

/* ===== 存档状态 ===== */
const saveStatus = computed(() => {
  if (!store.canContinue) return '无存档'
  const saved = loadGame()
  if (saved === null) return '无存档'
  const index = LEVELS.findIndex((level) => level.id === saved.levelId)
  const number = index >= 0 ? index + 1 : (saved.levelId.replace(/\D/g, '') || '?')
  return `存档 · 关卡 ${number}`
})

/* ===== 菜单项：继续游戏按存档条件置顶 ===== */
type ModalKey = 'howto' | 'about'
interface MenuItem {
  readonly key: string
  readonly label: string
  readonly primary: boolean
  readonly modal: ModalKey | null
}

const menuItems = computed<MenuItem[]>(() => {
  const items: MenuItem[] = []
  if (store.canContinue) {
    items.push({ key: 'continue', label: '继续游戏', primary: false, modal: null })
  }
  items.push(
    { key: 'start', label: '开始游戏', primary: true, modal: null },
    { key: 'howto', label: '玩法说明', primary: false, modal: 'howto' },
    { key: 'settings', label: '设置', primary: false, modal: null },
    { key: 'about', label: '关于', primary: false, modal: 'about' },
  )
  return items
})

const selectedIndex = ref(-1)
const activeModal = ref<ModalKey | null>(null)
const modalPanel = ref<HTMLElement | null>(null)
let actionTimer = 0

function runAction(item: MenuItem): void {
  if (item.key === 'continue') store.continueGame()
  else if (item.key === 'start') store.setRoute('levels')
  else if (item.key === 'settings') store.setRoute('settings')
  else if (item.key === 'score') store.setRoute('score')
  else if (item.modal !== null) openModal(item.modal)
}

/* ===== 弹层焦点锁定：打开时聚焦关闭按钮，Tab 循环限制在面板内，关闭后归还焦点 ===== */
function openModal(key: ModalKey): void {
  activeModal.value = key
  void nextTick(() => {
    modalPanel.value?.querySelector<HTMLElement>('.modal-close')?.focus()
  })
}

function focusableInPanel(): HTMLElement[] {
  const panel = modalPanel.value
  if (panel === null) return []
  return Array.from(panel.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'))
    .filter((el) => !el.hasAttribute('disabled'))
}

function closeModal(): void {
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
  activeModal.value = null
  void nextTick(() => {
    // 焦点归还原菜单项；若原节点已卸载则回退到第一个导航按钮。
    const target = opener !== null && opener.isConnected
      ? opener
      : document.querySelector<HTMLElement>('.nav-item')
    target?.focus()
  })
}

function trigger(index: number, event?: MouseEvent): void {
  const item = menuItems.value[index]
  if (item === undefined) return
  const clicked = event !== undefined
  play('click')
  if (clicked) burstAt((event as MouseEvent).clientX, (event as MouseEvent).clientY)
  window.clearTimeout(actionTimer)
  if (clicked && !reduceMotion) {
    actionTimer = window.setTimeout(() => runAction(item), 260)
  } else {
    runAction(item)
  }
}

/* ===== 键盘导航：↑↓ 选择，Enter 确认，ESC 关闭弹层 ===== */
function onKeydown(event: KeyboardEvent): void {
  if (activeModal.value !== null) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeModal()
    } else if (event.key === 'Tab') {
      const items = focusableInPanel()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    return
  }
  const available = menuItems.value
  if (available.length === 0) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    const position = selectedIndex.value
    const next = event.key === 'ArrowDown'
      ? (position + 1) % available.length
      : (position - 1 + available.length) % available.length
    selectedIndex.value = next
    document.querySelectorAll<HTMLButtonElement>('.nav-item')[next]?.focus()
  } else if (event.key === 'Enter' && selectedIndex.value >= 0) {
    event.preventDefault()
    trigger(selectedIndex.value)
  }
}

/* ===== 星尘粒子层：环境星点 + 点击扩散 ===== */
interface Star {
  x: number
  y: number
  r: number
  base: number
  phase: number
  speed: number
  drift: number
}
interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  r: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const starLayer = ref<HTMLDivElement | null>(null)

let rafId = 0
let stars: Star[] = []
let sparks: Spark[] = []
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
  const count = Math.round((worldWidth * worldHeight) / 9000)
  const total = Math.min(Math.max(count, 120), 240)
  stars = Array.from({ length: total }, () => ({
    x: Math.random() * worldWidth,
    y: Math.random() * worldHeight,
    r: Math.random() * 1.4 + 0.3,
    base: Math.random() * 0.45 + 0.2,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.001 + 0.0003,
    drift: Math.random() * 0.012 + 0.003,
  }))
}

function burstAt(clientX: number, clientY: number): void {
  if (reduceMotion) return
  const canvas = canvasRef.value
  if (canvas === null) return
  const rect = canvas.getBoundingClientRect()
  const cx = clientX - rect.left
  const cy = clientY - rect.top
  for (let i = 0; i < 26; i += 1) {
    const angle = (Math.PI * 2 * i) / 26 + Math.random() * 0.3
    const speed = Math.random() * 1.6 + 0.6
    const life = Math.floor(Math.random() * 24 + 30)
    sparks.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life,
      maxLife: life,
      r: Math.random() * 1.6 + 0.6,
    })
  }
}

function draw(time: number): void {
  const canvas = canvasRef.value
  if (canvas === null) return
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.clearRect(0, 0, worldWidth, worldHeight)

  for (const star of stars) {
    if (!reduceMotion) {
      star.y -= star.drift
      if (star.y < -2) {
        star.y = worldHeight + 2
        star.x = Math.random() * worldWidth
      }
    }
    const alpha = reduceMotion
      ? star.base
      : star.base + Math.sin(time * star.speed + star.phase) * 0.26
    ctx.beginPath()
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(214, 228, 255, ${Math.max(alpha, 0.04).toFixed(3)})`
    ctx.fill()
  }

  if (sparks.length > 0) {
    const survivors: Spark[] = []
    for (const spark of sparks) {
      spark.x += spark.vx
      spark.y += spark.vy
      spark.vx *= 0.97
      spark.vy *= 0.97
      spark.life -= 1
      if (spark.life <= 0) continue
      const alpha = spark.life / spark.maxLife
      ctx.beginPath()
      ctx.arc(spark.x, spark.y, spark.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(190, 170, 255, ${(alpha * 0.85).toFixed(3)})`
      ctx.fill()
      survivors.push(spark)
    }
    sparks = survivors
  }
}

function frame(time: number): void {
  draw(time)
  rafId = window.requestAnimationFrame(frame)
}

function onPointerMove(event: PointerEvent): void {
  const layer = starLayer.value
  if (layer === null || reduceMotion) return
  const dx = (event.clientX / window.innerWidth - 0.5) * 14
  const dy = (event.clientY / window.innerHeight - 0.5) * 10
  layer.style.transform = `translate3d(${(-dx).toFixed(2)}px, ${(-dy).toFixed(2)}px, 0)`
}

function onResize(): void {
  const canvas = canvasRef.value
  if (canvas === null) return
  seedStars(canvas)
  if (reduceMotion) draw(0)
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (SHOW_STARS) {
    const canvas = canvasRef.value
    if (canvas !== null) {
      seedStars(canvas)
      if (reduceMotion) draw(0)
      else rafId = window.requestAnimationFrame(frame)
    }
  }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(rafId)
  window.clearTimeout(actionTimer)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="menu">
    <div class="layer-gradient" aria-hidden="true" />
    <img class="layer-nebula" src="/assets/menu-nebula.png" alt="" aria-hidden="true" />
    <div class="layer-bokeh" aria-hidden="true">
      <span class="bokeh bokeh-a" />
      <span class="bokeh bokeh-b" />
      <span class="bokeh bokeh-c" />
    </div>
    <div v-if="SHOW_STARS" ref="starLayer" class="layer-stars">
      <canvas ref="canvasRef" class="stars-canvas" />
    </div>
    <div class="layer-vignette" aria-hidden="true" />
    <div class="layer-noise" aria-hidden="true" />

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

    <main class="middle">
      <div class="hero">
        <div class="relic-wrap" aria-hidden="true">
          <img
            v-if="SHOW_RELIC"
            class="relic-img"
            src="/assets/menu-relic.png"
            alt=""
          />
          <svg class="relic-rings" viewBox="0 0 460 460">
            <g class="rings-rot">
              <circle cx="230" cy="230" r="192" fill="none" stroke="rgba(183,156,255,0.22)" stroke-width="1" />
              <circle cx="230" cy="230" r="212" fill="none" stroke="rgba(127,232,224,0.14)" stroke-width="1" />
              <line
                v-for="i in 12"
                :key="i"
                x1="230"
                y1="26"
                x2="230"
                y2="14"
                stroke="rgba(183,156,255,0.3)"
                stroke-width="1"
                :transform="`rotate(${i * 30} 230 230)`"
              />
            </g>
          </svg>
        </div>
        <div class="title-block">
          <p class="eyebrow">STAR PACT</p>
          <h1 class="title">星轨契约</h1>
          <svg class="title-orbit" viewBox="0 0 420 110" aria-hidden="true">
            <ellipse cx="210" cy="55" rx="198" ry="30" fill="none" stroke="rgba(183,156,255,0.2)" stroke-width="1" />
            <circle r="2.6" fill="rgba(200,220,255,0.85)">
              <animateMotion
                dur="16s"
                repeatCount="indefinite"
                path="M 12,55 A 198,30 0 1,1 408,55 A 198,30 0 1,1 12,55"
              />
            </circle>
          </svg>
          <p class="subtitle">在夜空中连线，而非互相伤害</p>
        </div>
      </div>
    </main>

    <nav class="button-group" aria-label="主菜单">
      <button
        v-for="(item, index) in menuItems"
        :key="item.key"
        class="nav-item glass-btn"
        :class="{ primary: item.primary, selected: selectedIndex === index }"
        type="button"
        @click="trigger(index, $event)"
        @focus="selectedIndex = index"
      >
        {{ item.label }}
      </button>
    </nav>

    <footer class="bottom">
      <p class="version">v2.0 · 键盘 ↑↓ 选择 / Enter 确认</p>
    </footer>

    <div
      v-if="activeModal !== null"
      class="modal-mask"
      @click.self="closeModal"
    >
      <section ref="modalPanel" class="modal-panel glass-btn" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <template v-if="activeModal === 'howto'">
          <h2 id="modal-title" class="modal-title">玩法说明</h2>
          <div class="rules">
            <section class="rule-sec">
              <h3>回合与行动</h3>
              <p>每回合可执行 1 次主行动（放置一枚星卡）+ 1 次可选星术行动，另有 1 次免费的弃牌重抽。完成后结束回合，双方轮流观星。</p>
            </section>
            <section class="rule-sec">
              <h3>星尘经济</h3>
              <p>星尘是唯一资源：开局 3，每回合 +2，上限 8，可跨回合累积。星卡费用等于光度（1~3），星术各有费用；无生命值、不互相攻击。</p>
            </section>
            <section class="rule-sec">
              <h3>接口连通</h3>
              <p>每张星卡有上下左右四个接口。只有相邻两枚星卡朝向彼此的接口都开启时才连通，同色或异色都可相连，形成连通块。</p>
            </section>
            <section class="rule-sec">
              <h3>共鸣计分</h3>
              <p>连通块得分 = 光度总和 ×(1 + 0.5×(星数−1))，全同色再翻倍。本次收益为新块减旧块，累加为共鸣值（最低为 0）。大块、同色、高光度最优。</p>
            </section>
            <section class="rule-sec">
              <h3>星术五类</h3>
              <p>折射改色相、牵引移位、辉耀提升光度、封锁空格两回合、星桥开启接口。无合法目标时星术不可打出，也不消耗行动。</p>
            </section>
            <section class="rule-sec">
              <h3>胜负条件</h3>
              <p>率先完成本关规定的全部星契任务即获胜；回合耗尽则比共鸣值，同分比任务数，仍相同为平局。达成目标解锁下一关。</p>
            </section>
          </div>
        </template>
        <template v-else>
          <h2 id="modal-title" class="modal-title">关于</h2>
          <p class="about-line about-brand">星轨契约 · Star Pact</p>
          <p class="about-line">版本：v2.0</p>
          <p class="about-line">技术栈：Vue 3 + TypeScript + Vite + Three.js（WebGL / GLSL）</p>
          <p class="about-line">源码：gitee.com/zp2006/star_pact</p>
          <p class="about-line about-note">原创策略卡牌课程作业。以连线成座、共鸣计分代替传统掉血对战，探索「合作式竞逐」的星空美学。</p>
          <button
            class="about-link"
            type="button"
            @click="closeModal(); store.setRoute('score')"
          >
            查看评分信息 →
          </button>
        </template>
        <button class="modal-close" type="button" @click="closeModal">关闭</button>
      </section>
    </div>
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

.layer-gradient,
.layer-nebula,
.layer-bokeh,
.layer-stars,
.layer-vignette,
.layer-noise {
  position: fixed;
  inset: 0;
  pointer-events: none;
}
.layer-gradient {
  z-index: 0;
  background: linear-gradient(155deg, #050818 0%, #0d0b30 48%, #241350 100%);
}
.layer-nebula {
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.34;
  animation: nebula-drift 60s ease-in-out infinite alternate;
  transform-origin: center;
}
.layer-bokeh {
  z-index: 2;
  filter: blur(70px);
  opacity: 0.5;
}
.bokeh {
  position: absolute;
  border-radius: 50%;
}
.bokeh-a {
  width: 42vw;
  height: 42vw;
  left: -10vw;
  top: -12vw;
  background: rgba(88, 76, 200, 0.28);
}
.bokeh-b {
  width: 38vw;
  height: 38vw;
  right: -8vw;
  bottom: -10vw;
  background: rgba(56, 120, 210, 0.22);
}
.bokeh-c {
  width: 26vw;
  height: 26vw;
  left: 38%;
  top: 42%;
  background: rgba(140, 92, 210, 0.16);
}
.layer-stars {
  z-index: 3;
  inset: -20px;
  transition: transform 500ms ease-out;
  will-change: transform;
}
.stars-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.layer-vignette {
  z-index: 4;
  background: radial-gradient(
    ellipse at center,
    rgba(5, 8, 24, 0.05) 0%,
    rgba(5, 8, 24, 0.55) 68%,
    rgba(5, 8, 24, 0.88) 100%
  );
}
.layer-noise {
  z-index: 9;
  opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

.topbar {
  position: relative;
  z-index: 10;
  flex: none;
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.topbar-left { flex: 1; }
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
  transition: color var(--ease);
}
.gear-btn svg { width: 20px; height: 20px; display: block; }
.gear-btn:hover,
.gear-btn:focus-visible { color: var(--violet); }
.gear-btn:focus-visible { outline: 2px solid var(--cyan); outline-offset: 3px; }

.middle {
  position: relative;
  z-index: 10;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hero {
  position: relative;
  width: min(640px, 92vw);
  height: min(460px, 52vh);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.relic-wrap {
  position: absolute;
  left: 50%;
  top: 46%;
  z-index: 1;
  width: min(38vw, 420px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.relic-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0.62;
  mix-blend-mode: screen;
  -webkit-mask-image: radial-gradient(closest-side, #000 88%, rgba(0, 0, 0, 0.45) 96%, transparent 103%);
  mask-image: radial-gradient(closest-side, #000 88%, rgba(0, 0, 0, 0.45) 96%, transparent 103%);
  animation: relic-spin 180s linear infinite, relic-float 12s ease-in-out infinite alternate;
}
.relic-rings {
  position: absolute;
  inset: -8%;
  width: 116%;
  height: 116%;
  opacity: 0.7;
}
.rings-rot {
  transform-origin: 230px 230px;
  animation: relic-spin 180s linear infinite reverse;
}
.title-block {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.44em;
  text-indent: 0.44em;
  color: var(--ink-faint);
  animation: fade-in 720ms ease-out both;
}
.title {
  margin: 16px 0 0;
  font-family: var(--font-title-serif);
  font-size: clamp(52px, 7vw, 88px);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  color: #EEF2FF;
  text-shadow:
    0 2px 20px rgba(5, 8, 24, 0.95),
    0 0 28px rgba(183, 156, 255, 0.45),
    0 0 64px rgba(110, 150, 255, 0.28);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.title-orbit {
  width: min(420px, 88%);
  height: 110px;
  margin-top: -18px;
  overflow: visible;
  pointer-events: none;
}
.subtitle {
  margin: -6px 0 0;
  font-size: 15px;
  letter-spacing: 2px;
  text-indent: 2px;
  color: var(--ink-subtitle);
  animation: rise 820ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
}

.button-group {
  position: relative;
  z-index: 10;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding-bottom: 8px;
}
.glass-btn {
  border: 1px solid rgba(183, 156, 255, 0.34);
  background: rgba(28, 26, 66, 0.42);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--ink);
}
.nav-item {
  width: 300px;
  height: 52px;
  border-radius: 14px;
  font-size: 15px;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  cursor: pointer;
  box-shadow: 0 0 18px rgba(183, 156, 255, 0.12);
  transition: background var(--ease), border-color var(--ease), box-shadow var(--ease), transform var(--ease);
  animation: rise 640ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.nav-item.primary {
  border-color: rgba(183, 156, 255, 0.55);
  background: rgba(66, 54, 128, 0.5);
  box-shadow: 0 0 22px rgba(183, 156, 255, 0.2);
}
.nav-item:hover,
.nav-item.selected,
.nav-item:focus-visible {
  background: rgba(72, 62, 132, 0.6);
  border-color: rgba(205, 186, 255, 0.8);
  box-shadow: 0 0 34px rgba(183, 156, 255, 0.38);
  transform: translateY(-2px);
  outline: none;
}
.nav-item:active { transform: translateY(0); }

.bottom {
  position: relative;
  z-index: 10;
  flex: none;
  padding: 20px 0 28px;
  text-align: center;
}
.version {
  margin: 0;
  font-size: 12px;
  letter-spacing: 1.4px;
  color: var(--ink-faint);
}

.modal-mask {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(4, 6, 20, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.modal-panel {
  width: min(520px, 92vw);
  max-height: min(84vh, 720px);
  overflow-y: auto;
  border-radius: 18px;
  padding: 28px 30px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.55), 0 0 36px rgba(183, 156, 255, 0.16);
  scrollbar-width: thin;
  scrollbar-color: rgba(183, 156, 255, 0.4) transparent;
}
.modal-panel::-webkit-scrollbar { width: 6px; }
.modal-panel::-webkit-scrollbar-thumb {
  background: rgba(183, 156, 255, 0.4);
  border-radius: 3px;
}
.modal-title {
  margin: 0 0 18px;
  font-family: var(--font-title-serif);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--ink);
}
.rules {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.rule-sec {
  padding-left: 13px;
  border-left: 2px solid rgba(183, 156, 255, 0.45);
}
.rule-sec h3 {
  margin: 0 0 4px;
  font-family: var(--font-title-serif);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--gold);
}
.rule-sec p {
  margin: 0;
  color: var(--ink-subtitle);
  font-size: 12.5px;
  line-height: 1.75;
}
.about-line {
  margin: 0 0 8px;
  color: var(--ink-subtitle);
  font-size: 14px;
  line-height: 1.7;
}
.about-brand {
  font-family: var(--font-title-serif);
  font-size: 17px;
  font-weight: 600;
  color: var(--ink);
}
.about-note {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(183, 156, 255, 0.2);
  color: var(--ink-dim);
  font-size: 12.5px;
  line-height: 1.8;
}
.about-link {
  display: inline-block;
  margin-top: 14px;
  padding: 6px 0;
  border: 0;
  border-bottom: 1px solid rgba(183, 156, 255, 0.5);
  background: transparent;
  color: var(--violet);
  font-size: 14px;
  letter-spacing: 0.08em;
  cursor: pointer;
}
.about-link:hover,
.about-link:focus-visible {
  color: var(--ink);
  border-bottom-color: var(--ink);
  outline: none;
}
.modal-close {
  display: block;
  margin: 24px 0 0 auto;
  padding: 8px 20px;
  border: 1px solid rgba(183, 156, 255, 0.4);
  border-radius: 10px;
  background: rgba(66, 54, 128, 0.4);
  color: var(--ink);
  font-size: 13px;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: background var(--ease), border-color var(--ease);
}
.modal-close:hover,
.modal-close:focus-visible {
  background: rgba(88, 72, 152, 0.6);
  border-color: rgba(205, 186, 255, 0.75);
  outline: none;
}

@keyframes rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes relic-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes relic-float {
  from { translate: 0 -8px; }
  to { translate: 0 8px; }
}
@keyframes nebula-drift {
  from { transform: scale(1.04) translate3d(-1%, -1%, 0); }
  to { transform: scale(1.12) translate3d(1%, 1%, 0); }
}

@media (max-width: 640px) {
  .topbar { padding: 0 16px; }
  .relic-wrap { width: 62vw; }
  .nav-item { width: min(300px, calc(100vw - 40px)); }
  .bottom { padding-bottom: 24px; }
  .title-orbit { height: 84px; }
}

@media (max-height: 720px) {
  .topbar { height: 48px; }
  .hero { height: min(300px, 42vh); }
  .title { font-size: clamp(44px, 6vw, 68px); }
  .title-orbit { height: 80px; margin-top: -12px; }
  .relic-wrap { width: min(30vw, 300px); }
  .button-group { gap: 9px; }
  .nav-item { height: 44px; }
  .bottom { padding: 12px 0 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .eyebrow, .title, .subtitle, .nav-item { animation: none; }
  .layer-nebula, .relic-img, .rings-rot { animation: none; }
  .layer-stars { transition: none; }
  .title-orbit circle { display: none; }
  .nav-item, .gear-btn, .modal-close { transition: none; }
}
</style>
