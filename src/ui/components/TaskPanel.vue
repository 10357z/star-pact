<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'
import { getTask } from '../../core/tasks'
import type { SpellTarget } from '../../core/types'

const store = useGameStore()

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
</script>

<template>
  <div class="task-panel panel">
    <div class="panel-head">
      <span class="panel-title">星契任务</span>
      <span class="progress">{{ doneCount }} / {{ tasks.length }}</span>
    </div>
    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task" :class="{ done: task.done }">
        <span class="check" aria-hidden="true">{{ task.done ? '✦' : '' }}</span>
        <span class="task-text">
          <strong>{{ task.title }}</strong>
          <small>{{ task.detail }}</small>
        </span>
      </li>
    </ul>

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
    <div class="foe-progress">对手已达成 {{ store.game?.ai.completed.length ?? 0 }} / {{ tasks.length }}</div>
  </div>
</template>

<style scoped>
.task-panel {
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
  color: var(--cyan);
  margin-bottom: 2px;
}
.target-btn {
  padding: 4px 7px;
  border: 1px solid rgba(127, 232, 224, 0.4);
  border-radius: 6px;
  background: rgba(127, 232, 224, 0.07);
  color: var(--cyan);
  font-size: 9px;
  transition: border-color var(--ease), background var(--ease), box-shadow var(--ease);
}
.target-btn:hover {
  border-color: var(--cyan);
  background: rgba(127, 232, 224, 0.16);
  box-shadow: 0 0 12px rgba(127, 232, 224, 0.25);
}
.foe-progress {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--glass-panel-border);
  font-size: 10px;
  color: var(--ink-faint);
}
@keyframes panel-in {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .task-panel { animation: none; }
  .check, .target-btn { transition: none; }
}
</style>
