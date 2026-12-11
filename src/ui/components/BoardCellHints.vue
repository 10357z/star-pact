<script setup lang="ts">
/**
 * v1.6 合法落点高亮：在 3D canvas 之上叠一层 pointer-events:none 的 2D 光圈。
 * 只读 store 状态 + 现有 canPlace / legalSpellTargets 纯函数，不写回任何状态，
 * 不触碰 Three.js 场景/相机/材质。格子屏幕坐标由相机参数做纯数学投影得出。
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { canPlace, legalSpellTargets } from '../../core/rules'
import { neighbors, starAt } from '../../core/board'
import { getCardDef } from '../../data/cards'
import { bestPlacementKeys } from '../placementPreview'
import type { GameState, Hue } from '../../core/types'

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
  readonly hue: Hue | null
  readonly best: boolean
  /** v4.0：合法落点中四邻域存在敌方星 → 危险格（暗红弱光），仍可落子，仅视觉预警。 */
  readonly danger: boolean
}

/** v4.0 只读推导：四邻域存在敌方星体视为危险落点（不改 canPlace，不影响能否落子）。 */
function isDanger(state: GameState, row: number, col: number): boolean {
  return neighbors(state, row, col).some((p) => starAt(state, p.row, p.col)?.faction === 'ai')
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
    // 星卡：合法空格按选中卡色系（曦光金 / 潮汐青 / 幽影紫）画柔和脉动辉光
    const inst = state.player.hand.find((card) => card.uid === starUid)
    const def = inst === undefined ? null : getCardDef(inst.defId)
    const hue: Hue = def !== null && def.kind === 'star' ? def.hue : 'dawn'
    const best = bestPlacementKeys(state, starUid)
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (!canPlace(state, 'player', starUid, r, c)) continue
        const p = project(r, c, size, w, h)
        result.push({
          key: `p-${r}-${c}`,
          x: p.x,
          y: p.y,
          radius: p.radius,
          tone: 'place',
          hue,
          best: best.has(`${r}-${c}`),
          danger: isDanger(state, r, c),
        })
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
        hue: null,
        best: false,
        danger: false,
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
      :class="[hint.tone, hint.hue ?? '', { best: hint.best, danger: hint.danger }]"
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
/* v4.0 星卡可落点：统一淡紫星光高亮（不再按色系分色，三态一眼可辨） */
.hint.place {
  --hc: 183, 156, 255;
  --hc-core: 232, 220, 255;
  border: 1px solid rgba(var(--hc), 0.7);
  border-radius: 13px;
  background: radial-gradient(circle, rgba(var(--hc), 0.2) 0%, rgba(var(--hc), 0.08) 60%, transparent 86%);
  box-shadow: inset 0 0 14px rgba(var(--hc), 0.18), 0 0 16px rgba(var(--hc), 0.24);
  animation: hint-pulse 1.8s ease-in-out infinite;
}
/* 兼容旧色系 class：不再改变颜色，仅供模板绑定，不影响淡紫统一视觉 */
.hint.place.dawn,
.hint.place.tide,
.hint.place.shade { --hc: 183, 156, 255; --hc-core: 232, 220, 255; }
/* v4.0 危险落点：四邻域有敌方星，暗红弱光（仍可落子，仅预警） */
.hint.place.danger {
  --hc: 255, 107, 122;
  --hc-core: 255, 170, 178;
  border-color: rgba(var(--hc), 0.6);
  background: radial-gradient(circle, rgba(var(--hc), 0.24) 0%, rgba(var(--hc), 0.1) 62%, transparent 86%);
  box-shadow: inset 0 0 14px rgba(var(--hc), 0.2), 0 0 16px rgba(var(--hc), 0.22);
  animation: danger-pulse 2.2s ease-in-out infinite;
}
@keyframes danger-pulse {
  0%, 100% { opacity: 0.7; border-color: rgba(var(--hc), 0.55); }
  50% { opacity: 0.95; border-color: rgba(var(--hc), 0.85); }
}
/* v3.0 高收益落点：在原有色系光圈之上叠加金色双层外环 + 角标，不改原 place 样式 */
.hint.place.best {
  border-color: rgba(255, 217, 138, 0.95);
  box-shadow:
    inset 0 0 14px rgba(255, 217, 138, 0.28),
    0 0 0 3px rgba(255, 217, 138, 0.34),
    0 0 24px rgba(255, 217, 138, 0.55);
}
.hint.place.best::after {
  content: '✦';
  position: absolute;
  top: -9px;
  right: -7px;
  font-size: 13px;
  line-height: 1;
  color: var(--gold);
  text-shadow: 0 0 10px rgba(255, 217, 138, 0.85);
}
/* 星术合法目标：青色脉动辉光 */
.hint.spell {
  --hc: 127, 232, 224;
  border: 1px solid rgba(var(--hc), 0.8);
  background: radial-gradient(circle, rgba(var(--hc), 0.14), transparent 72%);
  box-shadow: 0 0 16px rgba(var(--hc), 0.32), inset 0 0 12px rgba(var(--hc), 0.2);
  animation: hint-pulse 1.8s ease-in-out infinite;
}
/* 星术非法格：压暗 */
.hint.dim {
  border: 1px solid rgba(10, 14, 34, 0.5);
  background: rgba(4, 7, 20, 0.42);
}
@keyframes hint-pulse {
  0%, 100% { opacity: 0.8; border-color: rgba(var(--hc), 0.6); }
  50% { opacity: 1; border-color: rgba(var(--hc), 0.95); }
}
@media (prefers-reduced-motion: reduce) {
  .hint.place,
  .hint.spell { animation: none; opacity: 0.85; border-color: rgba(var(--hc), 0.7); }
  .hint.place.danger { animation: none; opacity: 0.6; border-color: rgba(var(--hc), 0.45); }
}
</style>
