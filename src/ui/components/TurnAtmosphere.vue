<script setup lang="ts">
/**
 * v1.8 回合氛围滤镜：纯表现层，只读 store.thinking / phase。
 * 对手行动时叠一层低透明暗紫 + 轻微暗角，pointer-events:none，不拦截任何点击。
 */
import { computed } from 'vue'
import { useGameStore } from '../../state/store'

const store = useGameStore()
const foeTurn = computed(() => {
  const state = store.game
  if (state === null || state.phase === 'over') return false
  return store.thinking || state.phase === 'ai'
})
</script>

<template>
  <Teleport to="body">
    <div class="turn-atmosphere" :class="{ foe: foeTurn }" aria-hidden="true">
      <span class="vignette" />
    </div>
  </Teleport>
</template>

<style scoped>
.turn-atmosphere {
  position: fixed;
  inset: 0;
  z-index: 45;
  pointer-events: none;
  background: rgba(40, 10, 70, 0);
  transition: background 260ms ease;
}
.turn-atmosphere.foe {
  background: rgba(40, 10, 70, 0.18);
}
.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 74% 68% at 50% 45%, transparent 42%, rgba(8, 3, 24, 0.3) 100%);
  opacity: 0;
  transition: opacity 260ms ease;
}
.foe .vignette {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .turn-atmosphere,
  .vignette { transition: none; }
}
</style>
