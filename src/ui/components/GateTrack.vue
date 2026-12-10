<script setup lang="ts">
/**
 * 星轨连线层：选中手牌时，从卡面到「玩家星门」锚点、再向上指向棋盘各画一段紫色星轨。
 * 纯视觉覆盖层（pointer-events:none），只读取 store 的选中态与 DOM 矩形，
 * 不写 store、不参与规则判定，也不触碰 Three.js 渲染层。
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'

const store = useGameStore()
const svgRef = ref<SVGSVGElement | null>(null)
const activeUid = computed<string | null>(() => store.selectedUid ?? store.pendingSpellUid)
const trackD = ref('')
const beamD = ref('')
let rafId = 0
let reduce = false
let motionQuery: MediaQueryList | null = null

function findActiveCard(): HTMLElement | null {
  const uid = activeUid.value
  if (uid === null) return null
  const cards = document.querySelectorAll<HTMLElement>('[data-hand-card]')
  for (const el of cards) {
    if (el.dataset.handCard === uid) return el
  }
  return null
}

function measure(): void {
  const svg = svgRef.value
  if (svg === null) return
  const card = findActiveCard()
  const anchor = document.querySelector<HTMLElement>('[data-gate-anchor]')
  if (card === null || anchor === null) {
    trackD.value = ''
    beamD.value = ''
    return
  }
  const svgRect = svg.getBoundingClientRect()
  const c = card.getBoundingClientRect()
  const a = anchor.getBoundingClientRect()
  const sx = c.left + c.width / 2 - svgRect.left
  const sy = c.top + c.height * 0.12 - svgRect.top
  const ax = a.left + a.width / 2 - svgRect.left
  const ay = a.top + a.height / 2 - svgRect.top
  const bend = Math.min(90, Math.abs(ax - sx) * 0.35 + 24)
  trackD.value = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx - bend).toFixed(1)} ${(sy - 46).toFixed(1)}, ${(ax + bend).toFixed(1)} ${(ay + 30).toFixed(1)}, ${ax.toFixed(1)} ${ay.toFixed(1)}`
  const by = Math.max(16, ay - 104)
  beamD.value = `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${(ax + 10).toFixed(1)} ${((ay + by) / 2).toFixed(1)}, ${ax.toFixed(1)} ${by.toFixed(1)}`
}

function loop(): void {
  measure()
  rafId = window.requestAnimationFrame(loop)
}

function startLoop(): void {
  if (reduce || rafId !== 0) return
  rafId = window.requestAnimationFrame(loop)
}

function stopLoop(): void {
  if (rafId !== 0) window.cancelAnimationFrame(rafId)
  rafId = 0
}

function onResize(): void {
  measure()
}

function onMotionChange(event: MediaQueryListEvent): void {
  reduce = event.matches
  if (reduce) {
    stopLoop()
    measure()
  } else if (activeUid.value !== null) {
    startLoop()
  }
}

watch(
  activeUid,
  (uid) => {
    if (uid !== null) {
      measure()
      startLoop()
    } else {
      stopLoop()
      trackD.value = ''
      beamD.value = ''
    }
  },
  { flush: 'post' },
)

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
  window.addEventListener('resize', onResize)
  if (activeUid.value !== null) {
    // 挂载时若已有选中牌（watch 默认不立即触发），补一次测量。
    void nextTick(() => { measure(); startLoop() })
  }
})

onBeforeUnmount(() => {
  stopLoop()
  window.removeEventListener('resize', onResize)
  motionQuery?.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div class="gate-track" aria-hidden="true">
    <svg ref="svgRef" class="track-svg" width="100%" height="100%">
      <path v-if="trackD" :d="trackD" class="track-line" />
      <path v-if="beamD" :d="beamD" class="track-beam" />
    </svg>
  </div>
</template>

<style scoped>
.gate-track {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
}
.track-svg {
  display: block;
  overflow: visible;
}
.track-line {
  fill: none;
  stroke: rgba(183, 156, 255, 0.85);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 7 6;
  filter: drop-shadow(0 0 6px rgba(183, 156, 255, 0.75));
  animation: track-flow 900ms linear infinite;
}
.track-beam {
  fill: none;
  stroke: rgba(183, 156, 255, 0.4);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-dasharray: 2 8;
  filter: drop-shadow(0 0 5px rgba(183, 156, 255, 0.5));
  animation: track-flow 1400ms linear infinite reverse;
}
@keyframes track-flow {
  to { stroke-dashoffset: -26; }
}
@media (prefers-reduced-motion: reduce) {
  .track-line,
  .track-beam { animation: none; }
}
</style>
