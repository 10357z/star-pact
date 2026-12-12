<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { LEVELS } from '../../data/levels'
import { useGameStore } from '../../state/store'
import { createStardustLayer, type StardustHandle } from '../stardust'

const store = useGameStore()
const selectedId = ref<string | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
let dust: StardustHandle | null = null
let motionQuery: MediaQueryList | null = null

function unlocked(id: string): boolean {
  return store.progress.unlocked.includes(id)
}

const difficulty = ['教学', '标准', '挑战'] as const
const difficultyClass = ['teach', 'standard', 'challenge'] as const

const rows = computed(() =>
  LEVELS.map((level, index) => ({
    level,
    index,
    open: unlocked(level.id),
    best: store.progress.best[level.id] ?? 0,
    difficulty: difficulty[index] ?? '标准',
    difficultyClass: difficultyClass[index] ?? 'standard',
  })),
)

/** 相邻两关都解锁时，该段星轨点亮为金色；否则为暗紫。 */
const links = computed(() =>
  rows.value.slice(1).map((row, index) => ({
    id: index,
    lit: row.open && rows.value[index]?.open === true,
  })),
)

const segments = computed(() => [
  {
    id: 0,
    lit: links.value[0]?.lit ?? false,
    dx1: 37.5, dy1: 16.7, dx2: 62.5, dy2: 50,
    mx1: 50, my1: 16.7, mx2: 50, my2: 50,
  },
  {
    id: 1,
    lit: links.value[1]?.lit ?? false,
    dx1: 62.5, dy1: 50, dx2: 37.5, dy2: 83.3,
    mx1: 50, my1: 50, mx2: 50, my2: 83.3,
  },
])

function activate(id: string, event: MouseEvent): void {
  if (!unlocked(id)) return
  // 键盘触发的 click 没有鼠标坐标，不给粒子反馈。
  if (event.detail > 0 && canvasRef.value !== null && dust !== null) {
    const rect = canvasRef.value.getBoundingClientRect()
    dust.burst(event.clientX - rect.left, event.clientY - rect.top, '255, 217, 138', 20)
  }
  // 首次点击选中并显示“进入星域”，再次点击才真正开局，避免误触。
  if (selectedId.value !== id) {
    selectedId.value = id
    return
  }
  store.startLevel(id)
}

function onMotionChange(event: MediaQueryListEvent): void {
  dust?.setReduceMotion(event.matches)
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (canvasRef.value !== null) {
    dust = createStardustLayer(canvasRef.value)
    dust.setReduceMotion(motionQuery.matches)
  }
  motionQuery.addEventListener('change', onMotionChange)
})

onBeforeUnmount(() => {
  dust?.destroy()
  dust = null
  motionQuery?.removeEventListener('change', onMotionChange)
  motionQuery = null
})
</script>

<template>
  <div class="level-select">
    <div class="layer-gradient" aria-hidden="true" />
    <img class="layer-nebula" src="/assets/menu-nebula.png" alt="" aria-hidden="true" />
    <div class="layer-stars" aria-hidden="true" />
    <canvas ref="canvasRef" class="layer-dust" aria-hidden="true" />
    <div class="layer-vignette" aria-hidden="true" />

    <header class="topbar">
      <button class="back-top" type="button" @click="store.setRoute('menu')">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10 3 L5 8 L10 13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        返回主菜单
      </button>
      <div class="heading">
        <span class="brand-name">星晴</span>
        <span class="eyebrow">SECTOR CHART · 星域图</span>
        <h1>选择星域</h1>
        <p>沿星轨前行，逐一点亮夜空</p>
      </div>
      <span class="topbar-spacer" aria-hidden="true" />
    </header>

    <main class="map-stage">
      <svg class="star-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g class="track-desktop">
          <line
            v-for="seg in segments"
            :key="`d-${seg.id}`"
            class="track-seg"
            :class="seg.lit ? 'lit' : 'dark'"
            :x1="seg.dx1" :y1="seg.dy1" :x2="seg.dx2" :y2="seg.dy2"
            vector-effect="non-scaling-stroke"
          />
        </g>
        <g class="track-mobile">
          <line
            v-for="seg in segments"
            :key="`m-${seg.id}`"
            class="track-seg"
            :class="seg.lit ? 'lit' : 'dark'"
            :x1="seg.mx1" :y1="seg.my1" :x2="seg.mx2" :y2="seg.my2"
            vector-effect="non-scaling-stroke"
          />
        </g>
      </svg>

      <div class="cards">
        <button
          v-for="row in rows"
          :key="row.level.id"
          type="button"
          class="level-card"
          :class="{
            locked: !row.open,
            selected: selectedId === row.level.id && row.open,
          }"
          :disabled="!row.open"
          :aria-pressed="selectedId === row.level.id && row.open"
          :style="{ '--i': String(row.index) }"
          @click="activate(row.level.id, $event)"
        >
          <span class="node-ring" aria-hidden="true" />
          <span class="card-head">
            <span class="title-wrap">
              <span class="name">{{ row.level.name }}</span>
              <span class="difficulty" :class="row.difficultyClass">{{ row.difficulty }}</span>
            </span>
            <span v-if="row.open" class="best-badge">
              最佳 <strong>{{ row.best }}</strong>
            </span>
            <span v-else class="lock-badge" aria-label="未解锁">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="7" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2" />
                <path d="M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
              </svg>
              未解锁
            </span>
          </span>

          <span class="desc">{{ row.level.desc }}</span>

          <span v-if="row.open" class="enter-hint" aria-hidden="true">进入星域 →</span>

          <span class="card-foot">
            <span class="params">
              <span class="param">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="11" height="11" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.1" />
                  <path d="M6.2 2.5 V13.5 M9.8 2.5 V13.5 M2.5 6.2 H13.5 M2.5 9.8 H13.5" fill="none" stroke="currentColor" stroke-width="0.8" />
                </svg>
                {{ row.level.size }}×{{ row.level.size }} 棋盘
              </span>
              <span class="param">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.1" />
                  <path d="M8 4.6 V8 L10.4 9.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
                </svg>
                {{ row.level.turnLimit }} 回合
              </span>
              <span class="param">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 2 L9.5 6.3 L14 8 L9.5 9.7 L8 14 L6.5 9.7 L2 8 L6.5 6.3 Z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" />
                </svg>
                {{ row.level.taskCount }} 星契
              </span>
            </span>
            <span v-if="row.open" class="best-foot">最佳 <strong>{{ row.best }}</strong></span>
          </span>
        </button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.level-select {
  position: relative;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  background: var(--bg-deep);
  color: var(--ink);
}

/* 页面级全局返回按钮由 App.vue 渲染：只在关卡页隐藏，不改其它页面。 */
:global(.app-root:has(.level-select) > .back-fab) {
  display: none;
}

.layer-gradient,
.layer-nebula,
.layer-stars,
.layer-dust,
.layer-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.layer-gradient {
  background: linear-gradient(160deg, #050818 0%, #0b0a2a 48%, #1d1145 100%);
}
.layer-nebula {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.17;
  mix-blend-mode: screen;
  -webkit-mask-image: radial-gradient(ellipse 62% 58% at 50% 48%, #000 18%, rgba(0, 0, 0, 0.55) 62%, transparent 88%);
  mask-image: radial-gradient(ellipse 62% 58% at 50% 48%, #000 18%, rgba(0, 0, 0, 0.55) 62%, transparent 88%);
  animation: nebula-drift 72s ease-in-out infinite alternate;
}
.layer-stars {
  opacity: 0.5;
  background-image:
    radial-gradient(1px 1px at 24px 36px, rgba(226, 236, 255, 0.85), transparent),
    radial-gradient(1px 1px at 148px 92px, rgba(183, 156, 255, 0.7), transparent),
    radial-gradient(1.4px 1.4px at 92px 188px, rgba(255, 217, 138, 0.6), transparent),
    radial-gradient(1px 1px at 212px 224px, rgba(226, 236, 255, 0.7), transparent);
  background-size: 260px 260px, 340px 340px, 410px 410px, 190px 190px;
}
.layer-dust {
  width: 100%;
  height: 100%;
  display: block;
}
.layer-vignette {
  background: radial-gradient(ellipse at 50% 45%, transparent 32%, rgba(5, 8, 24, 0.52) 82%, rgba(5, 8, 24, 0.86) 100%);
}

.topbar {
  position: relative;
  z-index: 4;
  min-height: 110px;
  padding: 20px clamp(20px, 5vw, 64px) 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
}
.back-top {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid rgba(183, 156, 255, 0.34);
  border-radius: var(--r-pill);
  background: rgba(28, 26, 66, 0.42);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--ink-dim);
  font-size: 12px;
  letter-spacing: 0.06em;
  transition: color var(--ease), border-color var(--ease), background var(--ease);
}
.back-top svg { width: 14px; height: 14px; display: block; }
.back-top:hover,
.back-top:focus-visible {
  color: var(--ink);
  border-color: rgba(205, 186, 255, 0.75);
  background: rgba(72, 62, 132, 0.56);
  outline: none;
}
.heading { text-align: center; }
.brand-name {
  display: block;
  margin-bottom: 6px;
  font-family: var(--font-title-serif);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-indent: 0.3em;
  color: var(--ink-dim);
}
.eyebrow {
  display: block;
  font-size: 10px;
  letter-spacing: 0.34em;
  color: var(--ink-faint);
}
.heading h1 {
  margin: 8px 0 0;
  font-family: var(--font-title-serif);
  font-size: clamp(26px, 3.4vw, 38px);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  color: var(--gold);
  text-shadow: 0 0 22px rgba(255, 217, 138, 0.24);
}
.heading p {
  margin: 8px 0 0;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--ink-dim);
}

.map-stage {
  position: relative;
  z-index: 3;
  width: min(980px, 100%);
  height: min(560px, calc(100vh - 180px));
  min-height: 460px;
  margin: 0 auto 24px;
  padding: 0 clamp(16px, 3vw, 32px);
}
.star-track {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: visible;
}
.track-seg {
  fill: none;
  stroke-width: 1.4;
  stroke-dasharray: 5 8;
  stroke-linecap: round;
}
.track-seg.lit {
  stroke: var(--level-track-lit);
  filter: drop-shadow(0 0 4px rgba(255, 217, 138, 0.55));
  animation: track-flow 2.8s linear infinite;
}
.track-seg.dark {
  stroke: var(--level-track-dark);
}
.track-mobile { display: none; }

.cards {
  position: relative;
  z-index: 2;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 12px 16px;
}
.level-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 138px;
  padding: 18px 20px 14px;
  border: 1px solid var(--level-border-open);
  border-radius: var(--r-lg);
  background: linear-gradient(135deg, rgba(24, 30, 64, 0.78), var(--glass-deep-bg));
  backdrop-filter: blur(var(--glass-deep-blur));
  -webkit-backdrop-filter: blur(var(--glass-deep-blur));
  box-shadow: 0 0 18px rgba(255, 217, 138, 0.1), 0 10px 28px rgba(0, 0, 0, 0.36);
  color: var(--ink);
  text-align: left;
  overflow: hidden;
  transition: transform 160ms ease, border-color 160ms ease, background 160ms ease, box-shadow 160ms ease, filter 160ms ease;
  animation: card-enter 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i, 0) * var(--level-stagger-step));
}
.level-card:nth-child(1) { grid-column: 1 / 3; grid-row: 1; align-self: center; }
.level-card:nth-child(2) { grid-column: 3 / 5; grid-row: 2; align-self: center; }
.level-card:nth-child(3) { grid-column: 1 / 3; grid-row: 3; align-self: center; }
.level-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at 88% 8%, rgba(255, 217, 138, 0.1), transparent 42%);
  pointer-events: none;
}
.node-ring {
  position: absolute;
  left: -5px;
  top: 50%;
  width: 9px;
  height: 9px;
  margin-top: -4.5px;
  border: 1px solid var(--level-border-open);
  border-radius: 50%;
  background: var(--bg-deep);
  box-shadow: 0 0 10px rgba(255, 217, 138, 0.45);
}
.level-card:hover:not(.locked) {
  transform: translateY(-6px);
  border-color: var(--level-border-open-hover);
  box-shadow: 0 0 26px rgba(255, 217, 138, 0.22), 0 14px 34px rgba(0, 0, 0, 0.42);
}
.level-card:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}
.level-card.locked {
  opacity: 0.5;
  /* 复用基础动画的时长/延迟/stagger，只换关键帧：淡入到 .5，且不做位移。 */
  animation-name: card-enter-locked;
  filter: grayscale(0.72);
  border-color: var(--line);
  background: linear-gradient(135deg, rgba(20, 22, 46, 0.6), rgba(11, 14, 32, 0.62));
  box-shadow: none;
  cursor: not-allowed;
}
.level-card.locked .node-ring {
  border-color: var(--violet);
  box-shadow: none;
}
.level-card.locked:hover {
  filter: grayscale(0.6) brightness(1.14);
  border-color: rgba(183, 156, 255, 0.4);
}
.level-card.selected:not(.locked) {
  border-width: 2px;
  border-color: var(--level-border-selected);
  background: linear-gradient(135deg, rgba(46, 38, 82, 0.9), var(--level-card-bg-selected));
  box-shadow: 0 0 30px rgba(255, 217, 138, 0.26), inset 0 0 24px rgba(255, 217, 138, 0.06);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.name {
  font-family: var(--font-title-serif);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--gold);
  white-space: nowrap;
}
.difficulty {
  flex: none;
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--ink-subtitle);
}
.difficulty.teach { background: var(--level-diff-teach); color: var(--cyan); }
.difficulty.standard { background: var(--level-diff-standard); color: var(--violet); }
.difficulty.challenge { background: var(--level-diff-challenge); color: var(--danger); }
.best-badge {
  flex: none;
  padding: 3px 9px;
  border: 1px solid rgba(255, 217, 138, 0.4);
  border-radius: var(--r-pill);
  background: rgba(255, 217, 138, 0.08);
  color: rgba(255, 217, 138, 0.86);
  font-size: 10px;
  white-space: nowrap;
}
.best-badge strong {
  margin-left: 3px;
  font-size: 13px;
  font-weight: 700;
  color: var(--gold);
}
.lock-badge {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: var(--ink-dim);
}
.lock-badge svg { width: 13px; height: 13px; }

.desc {
  display: block;
  min-height: 32px;
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--ink-dim);
}
.enter-hint {
  display: block;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--gold);
  transition: max-height 160ms ease, opacity 160ms ease, margin 160ms ease;
}
.level-card.selected .enter-hint {
  max-height: 20px;
  opacity: 1;
  margin-top: 2px;
}
.card-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 6px;
  border-top: 1px solid rgba(150, 180, 255, 0.12);
}
.params {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  font-size: 10.5px;
  color: var(--ink-faint);
}
.param {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.param svg { width: 12px; height: 12px; color: rgba(183, 156, 255, 0.8); }
.best-foot {
  flex: none;
  font-size: 10px;
  color: rgba(255, 217, 138, 0.7);
  white-space: nowrap;
}
.best-foot strong {
  margin-left: 3px;
  font-size: 15px;
  line-height: 1;
  color: var(--gold);
  text-shadow: 0 0 12px rgba(255, 217, 138, 0.45);
}

@keyframes card-enter {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes card-enter-locked {
  from { opacity: 0; }
  to { opacity: 0.5; }
}
@keyframes track-flow {
  to { stroke-dashoffset: -26; }
}
@keyframes nebula-drift {
  from { transform: scale(1.03) translate3d(-1%, -1%, 0); }
  to { transform: scale(1.1) translate3d(1%, 1%, 0); }
}

@media (max-width: 760px) {
  .topbar {
    min-height: 118px;
    padding-top: 14px;
    grid-template-columns: 1fr;
    justify-items: center;
    row-gap: 10px;
  }
  .back-top {
    justify-self: start;
    white-space: nowrap;
  }
  .topbar-spacer { display: none; }
  .heading h1 { font-size: 26px; }
  .map-stage {
    height: auto;
    min-height: 0;
    margin-bottom: 32px;
    padding: 0 18px;
  }
  .track-desktop { display: none; }
  .track-mobile { display: block; }
  .cards {
    height: auto;
    grid-template-columns: 1fr;
    grid-template-rows: none;
    gap: 26px;
  }
  .level-card,
  .level-card:nth-child(1),
  .level-card:nth-child(2),
  .level-card:nth-child(3) {
    grid-column: auto;
    grid-row: auto;
    width: 100%;
    min-height: 0;
  }
  .name { font-size: 17px; }
  .params { gap: 4px 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .layer-nebula,
  .track-seg.lit,
  .level-card { animation: none !important; }
  .level-card,
  .level-card:hover:not(.locked),
  .back-top,
  .enter-hint { transition: none; }
  .level-card:hover:not(.locked) { transform: none; }
  .track-seg.lit { stroke-dashoffset: 0; }
}
</style>
