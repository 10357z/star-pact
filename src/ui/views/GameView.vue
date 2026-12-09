<script setup lang="ts">
import { useGameStore } from '../../state/store'
import StarBoard from '../components/StarBoard.vue'
import ResourceBar from '../components/ResourceBar.vue'
import HandArea from '../components/HandArea.vue'
import TaskPanel from '../components/TaskPanel.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import ResultModal from '../components/ResultModal.vue'

const store = useGameStore()
</script>

<template>
  <div v-if="store.game !== null" class="game-view">
    <StarBoard />
    <div class="hud">
      <div class="top">
        <ResourceBar />
      </div>
      <div class="left">
        <ScoreBoard />
      </div>
      <div class="right">
        <TaskPanel />
      </div>
      <div class="bottom">
        <HandArea />
      </div>
    </div>
    <ResultModal />
  </div>
  <div v-else class="empty">尚未开始对局</div>
</template>

<style scoped>
.game-view,
.empty {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
}
.hud {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.top {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: min(860px, 94vw);
}
.left {
  position: absolute;
  top: 88px;
  left: 16px;
}
.right {
  position: absolute;
  top: 88px;
  right: 16px;
}
.bottom {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: min(820px, 94vw);
}
@media (max-width: 900px) {
  .left {
    top: 78px;
    left: 8px;
  }
  .right {
    top: 78px;
    right: 8px;
  }
  .score-board {
    width: 130px;
  }
  .task-panel {
    width: 170px;
  }
}
</style>
