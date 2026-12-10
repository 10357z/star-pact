<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '../../state/store'
import StarBoard from '../components/StarBoard.vue'
import ResourceBar from '../components/ResourceBar.vue'
import HandArea from '../components/HandArea.vue'
import GateTrack from '../components/GateTrack.vue'
import BoardCellHints from '../components/BoardCellHints.vue'
import TaskPanel from '../components/TaskPanel.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import ResultModal from '../components/ResultModal.vue'

const store = useGameStore()
/** 窄屏侧栏折叠状态（≤768px 时两侧面板收进可展开区） */
const sideOpen = ref(false)
</script>

<template>
  <div v-if="store.game !== null" class="game-view">
    <StarBoard />
    <BoardCellHints />
    <GateTrack />

    <!-- 窄屏折叠开关：展开后两侧面板位于资源条下方，不遮挡棋盘主体 -->
    <button
      class="side-toggle"
      type="button"
      :aria-expanded="sideOpen"
      @click="sideOpen = !sideOpen"
    >{{ sideOpen ? '收起面板' : '战况 / 任务' }}</button>

    <div class="hud">
      <div class="top">
        <ResourceBar />
      </div>
      <div class="left" :class="{ open: sideOpen }">
        <ScoreBoard />
      </div>
      <div class="right" :class="{ open: sideOpen }">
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
.top {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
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
  width: min(920px, calc(100vw - 32px));
}
.side-toggle {
  display: none;
}

@media (max-width: 768px) {
  .side-toggle {
    position: absolute;
    top: 82px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 6;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 30px;
    padding: 0 14px;
    border: 1px solid var(--glass-panel-border);
    border-radius: var(--r-pill);
    background: var(--glass-panel-bg);
    backdrop-filter: blur(var(--glass-panel-blur));
    -webkit-backdrop-filter: blur(var(--glass-panel-blur));
    box-shadow: var(--glass-panel-glow);
    color: var(--ink-dim);
    font-size: 11px;
    letter-spacing: 1px;
  }
  .left,
  .right {
    top: 120px;
    display: none;
    max-height: calc(100vh - 300px);
    overflow-y: auto;
  }
  .left.open,
  .right.open {
    display: block;
  }
  .left.open { left: 16px; }
  .right.open { right: 16px; }
  .bottom { width: calc(100vw - 32px); }
}
</style>
