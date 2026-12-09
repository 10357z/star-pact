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

const targets = computed<SpellTarget[]>(() => store.legalTargetsForSelected())

function targetLabel(target: SpellTarget): string {
  const base = `(${target.row + 1},${target.col + 1})`
  if (target.edge !== undefined) return `${base} ${target.edge}边`
  if (target.hue !== undefined) return `${base} → ${target.hue}`
  return base
}
</script>

<template>
  <div class="task-panel panel">
    <div class="panel-title">星契任务</div>
    <div class="task-list">
      <div v-for="task in tasks" :key="task.id" class="task" :class="{ done: task.done }">
        <span class="mark">{{ task.done ? '✓' : '○' }}</span>
        <div>
          <strong>{{ task.title }}</strong>
          <small>{{ task.detail }}</small>
        </div>
      </div>
    </div>
    <div class="opponent">
      对手已公示 {{ store.game?.ai.completed.length ?? 0 }} / {{ store.game?.taskCount ?? 0 }}
    </div>
    <div v-if="store.pendingSpellUid !== null" class="targets">
      <div class="panel-title">选择星术目标</div>
      <button
        v-for="(target, index) in targets"
        :key="`${target.row}-${target.col}-${target.edge ?? target.hue ?? index}`"
        type="button"
        class="target-btn"
        @click="store.castTarget(target)"
      >
        {{ targetLabel(target) }}
      </button>
      <div v-if="targets.length === 0" class="none">无合法目标</div>
    </div>
  </div>
</template>

<style scoped>
.task-panel {
  width: 200px;
  padding: 10px 12px;
  background: var(--bg-panel);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-panel);
  backdrop-filter: blur(14px);
  pointer-events: auto;
  max-height: 100%;
  overflow-y: auto;
}
.panel-title {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--ink-dim);
  margin-bottom: 8px;
}
.task {
  display: flex;
  gap: 8px;
  padding: 7px 0;
  border-bottom: 1px solid rgba(150, 180, 255, 0.1);
}
.task.done {
  opacity: 0.55;
}
.mark {
  color: var(--gold);
  font-size: 13px;
}
.task strong {
  display: block;
  font-size: 12px;
}
.task small {
  display: block;
  margin-top: 2px;
  font-size: 9px;
  line-height: 1.3;
  color: var(--ink-dim);
}
.opponent {
  margin-top: 10px;
  font-size: 10px;
  color: var(--ink-dim);
}
.targets {
  margin-top: 12px;
  border-top: 1px solid var(--line);
  padding-top: 10px;
}
.target-btn {
  display: block;
  width: 100%;
  margin-bottom: 4px;
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: rgba(20, 30, 62, 0.8);
  color: var(--ink);
  font-size: 10px;
  text-align: left;
}
.target-btn:hover {
  border-color: var(--gold);
}
.none {
  font-size: 10px;
  color: var(--ink-faint);
}
</style>
