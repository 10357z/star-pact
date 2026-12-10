<script setup lang="ts">
/**
 * v3.0 分步新手引导：首次进入对局时出现，四步介绍目标 / 手牌 / 落点 / 结束回合。
 * 纯 UI 覆盖层，不改现有美术、弹窗、氛围滤镜与卡牌详情；不写 core 判定。
 * 完成状态存 localStorage，可从回合提示条随时重开。
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'

const store = useGameStore()
const visible = ref(false)
const step = ref(0)
const spotlight = ref({ top: 0, left: 0, width: 0, height: 0 })
let resizeObserver: ResizeObserver | null = null

interface Step {
  readonly title: string
  readonly body: string
  readonly target: string
  readonly place: 'above' | 'below'
}

const steps: readonly Step[] = [
  {
    title: '① 你的目标',
    body: '在星盘上放置星卡，让同色星卡沿发光接口连成星座。率先完成星契任务，或回合结束时共鸣值领先即可获胜。全程不掉血。',
    target: '.left .score-panel, .left .panel, .left',
    place: 'below',
  },
  {
    title: '② 选择手牌',
    body: '底部弧形手牌是你的星卡与星术。点击一张星卡即可选中，选中的卡会抬升发亮。',
    target: '.bottom [data-hand-card], .bottom',
    place: 'above',
  },
  {
    title: '③ 高收益落点',
    body: '选中星卡后，星盘上的光圈表示可落子位置；其中金色双层光圈是本回合收益最高的落点，优先放这里更容易触发共鸣。',
    target: '.board-stage',
    place: 'below',
  },
  {
    title: '④ 结束回合',
    body: '每回合可放 1 枚星卡、施展 1 次星术、免费弃抽 1 次。完成后点「结束回合」，对手会落子，然后轮到你。',
    target: '.bottom button, .bottom',
    place: 'above',
  },
]

const current = computed<Step>(() => steps[step.value] as Step)
const isLast = computed(() => step.value === steps.length - 1)

/** 引导卡片定位：聚光框上方或下方，并夹在视口内。 */
const cardStyle = computed(() => {
  const s = spotlight.value
  const above = current.value.place === 'above'
  const top = above
    ? Math.max(12, s.top - 172)
    : Math.min(window.innerHeight - 196, s.top + s.height + 14)
  return { top: `${Math.max(12, top)}px` }
})

function findTarget(selector: string): HTMLElement | null {
  for (const part of selector.split(',')) {
    const node = document.querySelector<HTMLElement>(part.trim())
    if (node !== null && node.getBoundingClientRect().width > 0) return node
  }
  return null
}

async function measure(): Promise<void> {
  await nextTick()
  const node = findTarget(current.value.target)
  if (node === null) {
    spotlight.value = { top: 0, left: 0, width: 0, height: 0 }
    return
  }
  const rect = node.getBoundingClientRect()
  const pad = 10
  spotlight.value = {
    top: Math.max(0, rect.top - pad),
    left: Math.max(0, rect.left - pad),
    width: Math.min(window.innerWidth, rect.width + pad * 2),
    height: Math.min(window.innerHeight, rect.height + pad * 2),
  }
}

function open(): void {
  step.value = 0
  visible.value = true
  void measure()
}

function close(markDone: boolean): void {
  visible.value = false
  if (markDone) store.completeTutorial()
}

function next(): void {
  if (isLast.value) {
    close(true)
    return
  }
  step.value += 1
  void measure()
}

function onKey(event: KeyboardEvent): void {
  if (!visible.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close(true)
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    next()
  }
}

watch(
  () => store.tutorialRequest,
  (value) => {
    if (value > 0) open()
  },
)
watch(() => store.game, (value) => {
  if (value !== null && !visible.value && store.tutorialAutoShown === false) {
    store.tutorialAutoShown = true
    if (!store.tutorialDone) open()
  }
}, { immediate: true })

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', measure)
  resizeObserver = new ResizeObserver(() => void measure())
  resizeObserver.observe(document.documentElement)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', measure)
  resizeObserver?.disconnect()
})
</script>

<template>
  <div v-if="visible" class="tutorial" role="dialog" aria-modal="true" aria-label="新手引导">
    <div
      class="spotlight"
      :style="{
        top: `${spotlight.top}px`,
        left: `${spotlight.left}px`,
        width: `${spotlight.width}px`,
        height: `${spotlight.height}px`,
      }"
    />
    <div
      class="guide-card"
      :class="current.place"
      :style="cardStyle"
    >
      <div class="guide-head">
        <h2>{{ current.title }}</h2>
        <span class="progress">{{ step + 1 }} / {{ steps.length }}</span>
      </div>
      <p>{{ current.body }}</p>
      <div class="guide-actions">
        <button class="skip" type="button" @click="close(true)">跳过引导</button>
        <button class="next" type="button" @click="next">{{ isLast ? '开始对局' : '下一步' }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tutorial {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: auto;
}
.spotlight {
  position: absolute;
  border: 1px solid rgba(255, 217, 138, 0.75);
  border-radius: 18px;
  box-shadow: 0 0 0 9999px rgba(3, 5, 16, 0.78), 0 0 26px rgba(255, 217, 138, 0.35), inset 0 0 20px rgba(255, 217, 138, 0.12);
  pointer-events: none;
  transition: all 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.guide-card {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: min(460px, 90vw);
  padding: 18px 22px;
  border-radius: 16px;
  pointer-events: auto;
  background: linear-gradient(155deg, rgba(28, 34, 74, 0.94), rgba(12, 16, 42, 0.94));
  border: 1px solid rgba(183, 156, 255, 0.42);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(183, 156, 255, 0.2);
  transition: top 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
  animation: guide-in 260ms ease-out both;
}
.guide-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.guide-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 600;
  color: var(--gold);
  letter-spacing: 1px;
}
.progress {
  font-size: 11px;
  color: var(--ink-dim);
  font-variant-numeric: tabular-nums;
}
.guide-card p {
  margin: 10px 0 14px;
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink-subtitle);
}
.guide-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.guide-actions button {
  padding: 7px 16px;
  border-radius: var(--r-pill);
  font-size: 12px;
  cursor: pointer;
  transition: all var(--ease);
}
.skip {
  background: transparent;
  border: 1px solid rgba(183, 156, 255, 0.28);
  color: var(--ink-dim);
}
.next {
  background: linear-gradient(135deg, rgba(255, 217, 138, 0.9), rgba(230, 176, 92, 0.85));
  border: 1px solid rgba(255, 230, 180, 0.7);
  color: #1a1230;
  font-weight: 600;
}
.next:hover {
  box-shadow: 0 0 18px rgba(255, 217, 138, 0.5);
}
@keyframes guide-in {
  from { opacity: 0; transform: translateX(-50%) translateY(8px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}
@media (max-width: 560px) {
  .guide-card { padding: 14px 16px; }
  .guide-card p { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .spotlight, .guide-card { transition: none; animation: none; }
}
</style>
