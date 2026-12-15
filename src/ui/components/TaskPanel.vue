<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { getTask } from '../../core/tasks'
import { createStardustLayer, type StardustHandle } from '../stardust'
import { play } from '../audio/sfx'
import type { SpellTarget } from '../../core/types'

const store = useGameStore()

/** v1.8 任务完成星爆：只读 completed 变化，纯表现层，不写 store。 */
interface Burst {
  readonly id: number
  readonly key: string
  readonly taskId: string
}
const bursts = ref<Burst[]>([])
const burstCanvas = ref<HTMLCanvasElement | null>(null)
let fx: StardustHandle | null = null
let reduce = false
let motionQuery: MediaQueryList | null = null
let seq = 0
let knownDone: Set<string> = new Set()

function fxPoint(x: number, y: number): { x: number; y: number } {
  const rect = burstCanvas.value?.getBoundingClientRect()
  return { x: x - (rect?.left ?? 0), y: y - (rect?.top ?? 0) }
}

function popBurst(taskId: string): void {
  const item = document.querySelector<HTMLElement>(`[data-task-id="${taskId}"]`)
  if (item === null) return
  const r = item.getBoundingClientRect()
  const p = fxPoint(r.left + 14, r.top + 9)
  if (!reduce) fx?.burst(p.x, p.y, '255, 217, 138', 16)
  const id = ++seq
  const key = `${taskId}-${id}`
  bursts.value.push({ id, key, taskId })
  window.setTimeout(() => {
    bursts.value = bursts.value.filter((b) => b.id !== id)
  }, 620)
}

const tasks = computed(() => {
  const state = store.game
  if (state === null) return []
  return state.player.tasks.map((id) => {
    const def = getTask(id)
    return {
      id,
      title: def?.title ?? id,
      detail: def?.detail ?? '',
      done: state.player.completed.includes(id),
    }
  })
})
const doneCount = computed(() => tasks.value.filter((t) => t.done).length)
const targets = computed<SpellTarget[]>(() => store.legalTargetsForSelected())

function targetLabel(target: SpellTarget): string {
  const parts = [`(${target.row + 1},${target.col + 1})`]
  if (target.edge !== undefined) parts.push(`接口 ${target.edge}`)
  if (target.hue !== undefined) parts.push(`色相 ${target.hue}`)
  return parts.join(' · ')
}

function hasBurst(taskId: string): boolean {
  return bursts.value.some((b) => b.taskId === taskId)
}

watch(
  () => store.game?.player.completed.join('|') ?? '',
  () => {
    const done = new Set(store.game?.player.completed ?? [])
    // 首次进入/换关只记录基线，避免把已完成的任务全部误触发一遍。
    const fresh = [...done].filter((id) => !knownDone.has(id))
    knownDone = new Set(done)
    for (const id of fresh) popBurst(id)
    if (fresh.length > 0) play('task')
  },
)

function onMotionChange(event: MediaQueryListEvent): void {
  reduce = event.matches
  fx?.setReduceMotion(reduce)
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  knownDone = new Set(store.game?.player.completed ?? [])
  if (burstCanvas.value !== null) {
    fx = createStardustLayer(burstCanvas.value)
    fx.setReduceMotion(reduce)
  }
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
})

onBeforeUnmount(() => {
  fx?.destroy()
  motionQuery?.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div class="task-panel panel">
    <div class="panel-head">
      <span class="panel-title">星契任务</span>
      <span class="progress">{{ doneCount }} / {{ tasks.length }}</span>
    </div>
    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" :data-task-id="task.id" class="task" :class="{ done: task.done }">
        <span class="check" aria-hidden="true">{{ task.done ? '✦' : '' }}</span>
        <span class="task-text">
          <strong>{{ task.title }}</strong>
          <small>{{ task.detail }}</small>
        </span>
        <span v-if="hasBurst(task.id)" class="task-burst" aria-hidden="true">
          <i class="burst-ring" />
          <i class="burst-star">✦</i>
        </span>
      </li>
    </ul>
    <canvas ref="burstCanvas" class="task-burst-canvas" aria-hidden="true" />

    <div v-if="targets.length > 0" class="targets">
      <div class="targets-title">星术目标</div>
      <button
        v-for="(target, index) in targets"
        :key="`${target.row}-${target.col}-${target.edge ?? target.hue ?? index}`"
        type="button"
        class="target-btn"
        :data-spell-row="target.row"
        :data-spell-col="target.col"
        @click="store.castTarget(target)"
      >
        {{ targetLabel(target) }}
      </button>
    </div>
    <div class="foe-progress"><i class="foe-mark" aria-hidden="true">◎</i>对手已达成 {{ store.game?.ai.completed.length ?? 0 }} / {{ tasks.length }}</div>
  </div>
</template>

<style scoped>
.task-panel {
  position: relative;
  width: 208px;
  padding: 12px 14px;
  pointer-events: auto;
  background: var(--glass-panel-bg);
  border: 1px solid var(--glass-panel-border);
  border-radius: var(--glass-panel-radius);
  backdrop-filter: blur(var(--glass-panel-blur));
  -webkit-backdrop-filter: blur(var(--glass-panel-blur));
  box-shadow: var(--glass-panel-glow);
  animation: panel-in 320ms cubic-bezier(0.2, 0.8, 0.2, 1) var(--stagger-2) both;
}
.panel-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}
.panel-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--ink);
  text-shadow: 0 0 12px rgba(183, 156, 255, 0.3);
}
.progress {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--gold);
}
.task-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.task {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 9px;
}
.check {
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  margin-top: -1px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-panel-border);
  border-radius: 50%;
  font-size: 13px;
  line-height: 1;
  color: var(--bg-deep);
  transition: border-color var(--ease), box-shadow var(--ease), transform var(--ease);
}
.task.done .check {
  border-color: transparent;
  color: var(--gold);
  font-size: 17px;
  text-shadow: 0 0 8px rgba(255, 217, 138, 0.9), 0 0 16px rgba(255, 217, 138, 0.55);
  transform: rotate(-12deg);
  animation: check-rise 460ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes check-rise {
  0% { transform: translateY(5px) rotate(-24deg) scale(0.6); opacity: 0; }
  60% { transform: translateY(-2px) rotate(-8deg) scale(1.15); opacity: 1; }
  100% { transform: translateY(0) rotate(-12deg) scale(1); opacity: 1; }
}

/* v1.8 任务完成星爆：环形冲击波 + 金色星标弹出，克制不打断节奏 */
.task-burst {
  position: absolute;
  left: 0;
  top: 0;
  width: 18px;
  height: 18px;
  pointer-events: none;
  z-index: 3;
}
.burst-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 18px;
  height: 18px;
  margin: -9px 0 0 -9px;
  border: 1.5px solid rgba(255, 217, 138, 0.9);
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(255, 217, 138, 0.5), inset 0 0 8px rgba(255, 217, 138, 0.25);
  animation: burst-ring 520ms ease-out forwards;
}
.burst-star {
  position: absolute;
  left: 50%;
  top: 50%;
  font-size: 12px;
  font-style: normal;
  color: #ffe6a8;
  text-shadow: 0 0 8px rgba(255, 217, 138, 0.95);
  animation: burst-star 520ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}
@keyframes burst-ring {
  from { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
  35% { opacity: 0.95; }
  to { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
}
@keyframes burst-star {
  0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0; }
  40% { opacity: 1; }
  100% { transform: translate(-50%, -160%) scale(1.1); opacity: 0; }
}
.task-burst-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 4;
}
.task-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.task-text strong {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--ink);
}
.task-text small {
  font-size: 9px;
  line-height: 1.4;
  color: var(--ink-faint);
}
.task.done .task-text strong {
  color: var(--ink-dim);
}
.targets {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--glass-panel-border);
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.targets-title {
  flex: 0 0 100%;
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--faction-neutral);
  margin-bottom: 2px;
}
.target-btn {
  padding: 4px 7px;
  border: 1px solid rgba(95, 224, 192, 0.4);
  border-radius: 6px;
  background: rgba(95, 224, 192, 0.07);
  color: var(--faction-neutral);
  font-size: 9px;
  transition: border-color var(--ease), background var(--ease), box-shadow var(--ease);
}
.target-btn:hover {
  border-color: var(--faction-neutral);
  background: rgba(95, 224, 192, 0.16);
  box-shadow: 0 0 12px rgba(95, 224, 192, 0.25);
}
.foe-progress {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--glass-panel-border);
  font-size: 10px;
  color: var(--ink-dim);
}
/* v4.5 对手阵营标记：冷蓝圆环，与棋子上对手符号一致 */
.foe-mark {
  display: inline-block;
  margin-right: 5px;
  color: var(--faction-ai);
  font-style: normal;
  font-size: 12px;
  line-height: 1;
  text-shadow: 0 0 8px var(--faction-ai-glow);
}
@keyframes panel-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .task-panel { animation: none; }
  .check, .target-btn { transition: none; }
  .task.done .check { animation: none; transform: rotate(-12deg); }
  .burst-ring, .burst-star { animation: none; opacity: 0; }
}
</style>
