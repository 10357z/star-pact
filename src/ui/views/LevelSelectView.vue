<script setup lang="ts">
import { LEVELS } from '../../data/levels'
import { useGameStore } from '../../state/store'

const store = useGameStore()

function unlocked(id: string): boolean {
  return store.progress.unlocked.includes(id)
}
</script>

<template>
  <div class="levels">
    <header>
      <h2>选择星域</h2>
      <p>完成关卡可解锁下一片夜空</p>
    </header>
    <div class="list">
      <button
        v-for="level in LEVELS"
        :key="level.id"
        type="button"
        class="level-card panel"
        :class="{ locked: !unlocked(level.id) }"
        :disabled="!unlocked(level.id)"
        @click="store.startLevel(level.id)"
      >
        <div class="top">
          <span class="name">{{ level.name }}</span>
          <span class="badge">{{ unlocked(level.id) ? '已解锁' : '未解锁' }}</span>
        </div>
        <p>{{ level.desc }}</p>
        <div class="meta">
          <span>{{ level.size }}×{{ level.size }} 棋盘</span>
          <span>{{ level.turnLimit }} 回合</span>
          <span>{{ level.taskCount }} 个星契</span>
          <span>最佳 {{ store.progress.best[level.id] ?? 0 }}</span>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.levels {
  width: 100%;
  height: 100%;
  padding: 8vh 20px 40px;
  overflow-y: auto;
  background: radial-gradient(circle at 50% 0%, rgba(40, 60, 140, 0.28), transparent 55%), #050818;
}
header {
  text-align: center;
  margin-bottom: 28px;
}
h2 {
  margin: 0;
  font-size: 30px;
  letter-spacing: 6px;
  font-weight: 300;
  color: var(--gold);
}
header p {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--muted);
}
.list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}
.level-card {
  width: 300px;
  padding: 18px;
  text-align: left;
  color: var(--ink);
  transition: transform 160ms ease, border-color 160ms ease;
}
.level-card:hover:not(.locked) {
  transform: translateY(-4px);
  border-color: var(--cyan);
}
.level-card.locked {
  opacity: 0.4;
  cursor: not-allowed;
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.name {
  font-size: 17px;
  color: var(--gold);
}
.badge {
  font-size: 10px;
  padding: 3px 8px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--cyan);
}
.level-card p {
  min-height: 48px;
  font-size: 11px;
  line-height: 1.5;
  color: var(--muted);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 10px;
  color: #8fa5cc;
}
.meta span {
  padding: 3px 7px;
  border: 1px solid var(--border);
  border-radius: 5px;
}
</style>
