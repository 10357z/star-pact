<script setup lang="ts">
/**
 * v1.6 合法落点高亮：在 3D canvas 之上叠一层 pointer-events:none 的 2D 光圈。
 * 只读 store 状态 + 现有 canPlace / legalSpellTargets 纯函数，不写回任何状态，
 * 不触碰 Three.js 场景/相机/材质。格子屏幕坐标由相机参数做纯数学投影得出。
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { canPlace, legalSpellTargets } from '../../core/rules'
import type { GameState } from '../../core/types'

const store = useGameStore()
const host = ref<HTMLDivElement | null>(null)
const view = ref({ w: 0, h: 0 })
let ro: ResizeObserver | null = null

/** 与 scene.ts / board3d.ts 保持一致的只读相机常量（不修改渲染层） */
const CAMERA_Z = 9.4
const FOV_HALF_TAN = Math.tan((42 * Math.PI) / 180 / 2)
function cellSize(size: number): number {
  return size <= 4 ? 1.35 : 1.12
}

interface Hint {
  readonly key: string
  readonly x: number
  readonly y: number
  readonly radius: number
  readonly tone: 'place' | 'spell' | 'dim'
}

function project(row: number, col: number, size: number, w: number, h: number): { x: number; y: number; radius: number } {
  const cell = cellSize(size)
  const half = (size - 1) / 2
  const wx = (col - half) * cell
  const wy = (half - row) * cell
  const halfHeight = FOV_HALF_TAN * CAMERA_Z
  const halfWidth = halfHeight * (w / Math.max(1, h))
  const x = (wx / halfWidth + 1) / 2 * w
  const y = (1 - wy / halfHeight) / 2 * h
  const radius = (cell * 0.43 / halfHeight) * (h / 2)
  return { x, y, radius }
}

const hints = computed<Hint[]>(() => {
  const state: GameState | null = store.game
  const { w, h } = view.value
  if (state === null || w === 0 || h === 0) return []

  const starUid = store.selectedUid
  const spellUid = store.pendingSpellUid
  if (starUid === null && spellUid === null) return []

  const size = state.size
  const result: Hint[] = []

  if (starUid !== null) {
    // 星卡：仅可落子的空格画淡金/淡紫呼吸圈，非法格不高亮
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (!canPlace(state, 'player', starUid, r, c)) continue
        const p = project(r, c, size, w, h)
        result.push({ key: `p-${r}-${c}`, x: p.x, y: p.y, radius: p.radius, tone: 'place' })
      }
    }
    return result
  }

  // 星术：合法目标格青色光圈（按格去重），其余格压暗
  const legal = new Set<string>()
  for (const t of legalSpellTargets(state, 'player', spellUid as string)) {
    legal.add(`${t.row}-${t.col}`)
  }
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const p = project(r, c, size, w, h)
      const ok = legal.has(`${r}-${c}`)
      result.push({
        key: `${ok ? 's' : 'd'}-${r}-${c}`,
        x: p.x,
        y: p.y,
        radius: p.radius,
        tone: ok ? 'spell' : 'dim',
      })
    }
  }
  return result
})

function measure(): void {
  if (host.value === null) return
  const rect = host.value.getBoundingClientRect()
  view.value = { w: rect.width, h: rect.height }
}

onMounted(() => {
  measure()
  ro = new ResizeObserver(measure)
  if (host.value !== null) ro.observe(host.value)
  window.addEventListener('resize', measure)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', measure)
})
</script>

<template>
  <div ref="host" class="cell-hints" aria-hidden="true">
    <span
      v-for="hint in hints"
      :key="hint.key"
      class="hint"
      :class="hint.tone"
      :style="{
        left: `${hint.x}px`,
        top: `${hint.y}px`,
        width: `${hint.radius * 2}px`,
        height: `${hint.radius * 2}px`,
      }"
    />
  </div>
</template>

<style scoped>
.cell-hints {
  position: absolute;
  inset: 0;
  /* 高于 hud(3)：最后一排格子与星门手牌区物理重叠，需让光圈浮在手牌之上才可见。
     仅视觉层，pointer-events:none 不拦截任何点击。 */
  z-index: 4;
  pointer-events: none;
  overflow: hidden;
}
.hint {
  position: absolute;
  display: block;
  transform: translate(-50%, -50%);
  border-radius: 14px;
}
/* 星卡可落点：淡金/淡紫呼吸圈 */
.hint.place {
  border: 1.5px solid rgba(255, 217, 138, 0.85);
  background: radial-gradient(circle, rgba(255, 217, 138, 0.10), rgba(183, 156, 255, 0.05) 70%, transparent);
  box-shadow: 0 0 16px rgba(255, 217, 138, 0.35), inset 0 0 12px rgba(183, 156, 255, 0.18);
  animation: breathe 1.8s ease-in-out infinite;
}
/* 星术合法目标：青色光圈 */
.hint.spell {
  border: 1.5px solid rgba(127, 232, 224, 0.9);
  background: radial-gradient(circle, rgba(127, 232, 224, 0.12), transparent 72%);
  box-shadow: 0 0 18px rgba(127, 232, 224, 0.4), inset 0 0 12px rgba(127, 232, 224, 0.2);
  animation: breathe 1.8s ease-in-out infinite;
}
/* 星术非法格：压暗 */
.hint.dim {
  border: 1px solid rgba(10, 14, 34, 0.5);
  background: rgba(4, 7, 20, 0.42);
}
@keyframes breathe {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .hint.place,
  .hint.spell { animation: none; opacity: 0.85; }
}
</style>
