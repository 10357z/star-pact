<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '../../state/store'
import StarBoard from '../components/StarBoard.vue'
import ResourceBar from '../components/ResourceBar.vue'
import HandArea from '../components/HandArea.vue'
import GateTrack from '../components/GateTrack.vue'
import BoardCellHints from '../components/BoardCellHints.vue'
import StarTokens from '../components/StarTokens.vue'
import TaskPanel from '../components/TaskPanel.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import ResultModal from '../components/ResultModal.vue'
import FeedbackLayer from '../components/FeedbackLayer.vue'
import TurnAtmosphere from '../components/TurnAtmosphere.vue'
import ResonanceFx from '../components/ResonanceFx.vue'
import TurnHint from '../components/TurnHint.vue'
import TutorialGuide from '../components/TutorialGuide.vue'
import HighlightFx from '../components/HighlightFx.vue'

const store = useGameStore()
/** 窄屏侧栏折叠状态（≤768px 时两侧面板收进可展开区） */
const sideOpen = ref(false)
</script>

<template>
  <div v-if="store.game !== null" class="game-view">
    <!-- 棋盘舞台：canvas 与落点光圈共用同一宿主尺寸，自动等比投影与拾取。
         底部预留高度让 4 行格子完整露出，不进入手牌区。Three.js 相机/场景不变。 -->
    <div class="board-stage">
      <StarBoard />
      <StarTokens />
      <BoardCellHints />
    </div>
    <FeedbackLayer />
    <ResonanceFx />
    <HighlightFx />
    <TurnAtmosphere />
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
        <div class="turn-hint-slot"><TurnHint /></div>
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
    <TutorialGuide />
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
.game-view {
  /* 舞台底部预留 = 手牌区高度 + 间隙，4 行棋盘据此等比缩放到手牌区上方 */
  --board-reserve: 180px;
  /* 整屏写实深蓝紫星云：斜向亮星河 + 紫雾 + 星点，canvas 透明叠放其上。
     顶部/底部各叠一层柔和暗角，保证面板文字与手牌在亮星云上仍清晰。 */
  background:
    linear-gradient(180deg, rgba(4, 6, 18, 0.42) 0%, rgba(4, 6, 18, 0.1) 22%, rgba(4, 6, 18, 0.12) 74%, rgba(4, 6, 18, 0.5) 100%),
    url('/assets/battle-nebula.jpg') center center / cover no-repeat,
    var(--bg-deep);
}
/* v4.0 背景微动：低透明度星云缓慢流动，置于最底层不抢卡牌焦点 */
.game-view::before {
  content: '';
  position: absolute;
  inset: -6%;
  z-index: 0;
  pointer-events: none;
  background: url('/assets/battle-nebula.jpg') center 55% / 118% 118% no-repeat;
  opacity: 0.09;
  filter: blur(6px) saturate(1.2);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 46%, #000 20%, transparent 78%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 46%, #000 20%, transparent 78%);
  animation: game-nebula-drift 46s ease-in-out infinite alternate;
}
@keyframes game-nebula-drift {
  from { transform: translate3d(-1.5%, 0, 0) scale(1); opacity: 0.08; }
  to { transform: translate3d(1.5%, -1%, 0) scale(1.06); opacity: 0.14; }
}
.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-dim);
}
/* 棋盘舞台：只占视口上部，底部预留给星门手牌区。
   StarBoard 的 canvas 与 BoardCellHints 都是 inset:0 填满本容器，
   因此投影与拾取共用同一 rect，等比缩放且始终对齐，无需改 Three.js。 */
.board-stage {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: var(--board-reserve, 180px);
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
/* v3.0 回合提示条：贴在资源条下方居中，不遮挡棋盘主体 */
.turn-hint-slot {
  display: flex;
  justify-content: center;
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
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  width: min(920px, calc(100vw - 32px));
}
.side-toggle {
  display: none;
}

@media (max-width: 768px) {
  .game-view { --board-reserve: 176px; }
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
@media (prefers-reduced-motion: reduce) {
  .game-view::before { animation: none; opacity: 0.1; }
}
</style>
