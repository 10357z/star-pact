<script setup lang="ts">
import { useGameStore } from '../../state/store'
import StarBoard from '../components/StarBoard.vue'
import ResourceBar from '../components/ResourceBar.vue'
import HandArea from '../components/HandArea.vue'
import GateTrack from '../components/GateTrack.vue'
import TaskPanel from '../components/TaskPanel.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import ResultModal from '../components/ResultModal.vue'

const store = useGameStore()
</script>

<template>
  <div v-if="store.game !== null" class="game-view">
    <StarBoard />
    <GateTrack />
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
  color: var(--ink-dim);
}
.hud {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
}
/* 顶部资源条通栏：左右各留 16px，高度 56px 由 ResourceBar 自身控制 */
.top {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
}
.left {
  position: absolute;
  top: 76px;
  left: 16px;
}
.right {
  position: absolute;
  top: 76px;
  right: 16px;
}
.bottom {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: min(920px, calc(100vw - 32px));
}
@media (max-width: 900px) {
  .left {
    top: 76px;
    left: 16px;
  }
  .right {
    top: 76px;
    right: 16px;
  }
  .score-board {
    width: 140px;
  }
  .task-panel {
    width: 168px;
  }
  .bottom {
    width: calc(100vw - 32px);
  }
}
</style>
