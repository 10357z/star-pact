/**
 * 落子收益只读预览：在 cloneState 的副本上复用现有 applyPlace 计算 delta2，
 * 不写回真实 store、不改 core 判定语义，仅供新手提示与高收益高亮使用。
 */
import { applyPlace, canPlace, cloneState } from '../core/rules'
import type { GameState } from '../core/types'

export interface PlacementGain {
  readonly row: number
  readonly col: number
  readonly delta2: number
}

/** 枚举当前选中星卡的所有合法落点及其即时共鸣收益。 */
export function previewPlacements(state: GameState, uid: string): PlacementGain[] {
  const list: PlacementGain[] = []
  for (let row = 0; row < state.size; row += 1) {
    for (let col = 0; col < state.size; col += 1) {
      if (!canPlace(state, 'player', uid, row, col)) continue
      const copy = cloneState(state)
      const result = applyPlace(copy, 'player', uid, row, col)
      if (result.ok) list.push({ row, col, delta2: result.delta2 })
    }
  }
  return list
}

/**
 * 返回收益最高的落点集合（最多 3 个）。
 * 当最高收益 ≤0、或所有落点收益相同（如空棋盘首手）时不提示，避免满屏金环失去引导意义。
 */
export function bestPlacementKeys(state: GameState, uid: string): Set<string> {
  const list = previewPlacements(state, uid)
  if (list.length < 2) return new Set()
  let max = -Infinity
  for (const item of list) if (item.delta2 > max) max = item.delta2
  if (max <= 0) return new Set()
  const best = list.filter((item) => item.delta2 === max)
  if (best.length === list.length) return new Set()
  const keys = new Set<string>()
  for (const item of best.slice(0, 3)) keys.add(`${item.row}-${item.col}`)
  return keys
}
