<script setup lang="ts">
import { computed, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { play } from '../audio/sfx'

const store = useGameStore()
const winner = computed(() => store.game?.winner ?? 'draw')

// 结算弹窗打开时播放一次胜负音；resultOpen 关闭→打开才触发。
watch(
  () => store.resultOpen,
  (open, wasOpen) => {
    if (!open || wasOpen) return
    play(winner.value === 'player' ? 'win' : 'lose')
  },
)
const title = computed(() => {
  if (winner.value === 'player') return '观星成功'
  if (winner.value === 'ai') return '观星失利'
  return '平局'
})
const titleTone = computed(() =>
  winner.value === 'player' ? 'win' : winner.value === 'ai' ? 'lose' : 'draw',
)
const playerScore = computed(() => store.playerScore)
const aiScore = computed(() => store.aiScore)
const taskDone = computed(() => store.game?.player.completed.length ?? 0)
const taskTotal = computed(() => store.game?.taskCount ?? 0)

function goMenu(): void {
  // setRoute 切走后 GameView 连同本弹层一起卸载；不改 store 接口
  store.setRoute('menu')
}
</script>

<template>
  <Transition name="modal-pop">
  <div v-if="store.resultOpen" class="overlay">
    <div class="modal panel" role="dialog" aria-modal="true" aria-label="对局结算">
      <h2 :class="titleTone">{{ title }}</h2>
      <p class="reason">{{ store.game?.reason }}</p>

      <div class="scores">
        <div><span>我方共鸣</span><strong class="win">{{ playerScore }}</strong></div>
        <div><span>对手共鸣</span><strong class="lose">{{ aiScore }}</strong></div>
        <div><span>完成任务</span><strong>{{ taskDone }} / {{ taskTotal }}</strong></div>
      </div>

      <div class="buttons">
        <button class="primary-btn" type="button" @click="store.retry()">再来一局</button>
        <button class="ghost-btn" type="button" @click="goMenu">返回主菜单</button>
      </div>
    </div>
  </div>
  </Transition>
</template>

<style scoped>
.overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 8, 24, 0.65);
  /* 不绑定关闭事件：点遮罩不关闭，只能走按钮 */
}
.modal {
  width: min(440px, 90vw);
  padding: 26px 28px 24px;
  text-align: center;
  background: var(--glass-panel-bg);
  border: 1px solid var(--glass-panel-border);
  border-radius: var(--glass-panel-radius);
  backdrop-filter: blur(var(--glass-panel-blur));
  -webkit-backdrop-filter: blur(var(--glass-panel-blur));
  box-shadow: var(--glass-panel-glow), 0 18px 60px rgba(0, 0, 0, 0.5);
  /* v4.0 进出场动画交给 <Transition name="modal-pop">，统一全局过渡 */
}
h2 {
  margin: 0 0 8px;
  font-family: var(--font-title-serif);
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 3px;
  transition: color var(--ease);
}
h2.win { color: var(--gold); text-shadow: 0 0 22px rgba(255, 217, 138, 0.35); }
h2.lose { color: var(--danger); text-shadow: 0 0 22px rgba(255, 107, 122, 0.3); }
h2.draw { color: var(--ink); }
.reason {
  margin: 0 0 22px;
  font-size: 12px;
  color: var(--ink-dim);
}
.scores {
  display: flex;
  justify-content: center;
  gap: 26px;
  margin-bottom: 26px;
}
.scores > div {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  color: var(--ink-dim);
}
.scores strong {
  font-size: 22px;
  line-height: 1;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.scores strong.win { color: var(--gold); }
.scores strong.lose { color: var(--ink-dim); }
.buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}
@media (prefers-reduced-motion: reduce) {
  h2 { transition: none; }
}
</style>
