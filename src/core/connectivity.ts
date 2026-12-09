import { cellAt, neighbors, starAt } from './board'
import { CONFIG } from './config'
import type { Coord, Edge, Faction, GameState, PlacedStar } from './types'

export const EDGES: readonly Edge[] = ['up', 'right', 'down', 'left']

export const EDGE_DELTA: Record<Edge, Coord> = {
  up: { row: -1, col: 0 },
  right: { row: 0, col: 1 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
}

export const OPPOSITE: Record<Edge, Edge> = {
  up: 'down',
  right: 'left',
  down: 'up',
  left: 'right',
}

/** 两枚星卡连通的充分必要条件：同阵营 + 朝向彼此的边都开。 */
export function canLink(a: PlacedStar, b: PlacedStar, dir: Edge): boolean {
  return a.faction === b.faction && a.ports[dir] && b.ports[OPPOSITE[dir]]
}

export function linkedAt(state: GameState, row: number, col: number, dir: Edge): PlacedStar | null {
  const delta = EDGE_DELTA[dir]
  const other = starAt(state, row + delta.row, col + delta.col)
  const self = starAt(state, row, col)
  if (other === null || self === null) return null
  return canLink(self, other, dir) ? other : null
}

/** 从指定格出发做 BFS，返回同阵营连通块（对手卡视为阻断）。 */
export function componentAt(state: GameState, row: number, col: number): PlacedStar[] {
  const start = starAt(state, row, col)
  if (start === null) return []
  const faction = start.faction
  const visited = new Set<string>()
  const result: PlacedStar[] = []
  const queue: Coord[] = [{ row, col }]

  while (queue.length > 0) {
    const cur = queue.shift() as Coord
    const star = starAt(state, cur.row, cur.col)
    if (star === null || star.faction !== faction || visited.has(star.uid)) continue
    visited.add(star.uid)
    result.push(star)
    for (const dir of EDGES) {
      const delta = EDGE_DELTA[dir]
      const nextRow = cur.row + delta.row
      const nextCol = cur.col + delta.col
      const other = starAt(state, nextRow, nextCol)
      if (other === null || other.faction !== faction || visited.has(other.uid)) continue
      if (!canLink(star, other, dir)) continue
      queue.push({ row: nextRow, col: nextCol })
    }
  }
  return result
}

export function components(state: GameState, faction: Faction): PlacedStar[][] {
  const seen = new Set<string>()
  const result: PlacedStar[][] = []
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      const star = starAt(state, r, c)
      if (star === null || star.faction !== faction || seen.has(star.uid)) continue
      const comp = componentAt(state, r, c)
      comp.forEach((s) => seen.add(s.uid))
      result.push(comp)
    }
  }
  return result
}

/**
 * score2 整数：Σlum × (n + 1) × (全同色 ? 2 : 1)，显示时除以 2。
 * 单星块（n=1）不触发同色倍率，保证显示得分等于该卡光度。
 */
export function score2Of(stars: readonly PlacedStar[]): number {
  const n = stars.length
  if (n === 0) return 0
  let lum = 0
  for (const s of stars) lum += s.lum
  const first = stars[0] as PlacedStar
  const mono = n > 1 && stars.every((s) => s.hue === first.hue)
  return lum * (n + 1) * (mono ? CONFIG.score.sameHueMultiplier : 1)
}

/** 用 uid 排序后的稳定键，供增量结算去重。 */
export function componentKey(stars: readonly PlacedStar[]): string {
  return stars
    .map((s) => s.uid)
    .sort()
    .join('|')
}

/** 给定坐标及其邻居，用于牵引后重新捕获受影响块。 */
export function seedWithNeighbors(state: GameState, coords: readonly Coord[]): Coord[] {
  const set = new Map<string, Coord>()
  for (const c of coords) {
    const key = `${c.row},${c.col}`
    set.set(key, c)
    for (const n of neighbors(state, c.row, c.col)) set.set(`${n.row},${n.col}`, n)
  }
  return Array.from(set.values())
}

/** 判断某格是否为空且未封锁（供 UI 与 AI 共用）。 */
export function cellPlayable(state: GameState, row: number, col: number): boolean {
  const cell = cellAt(state, row, col)
  return cell !== null && cell.star === null && state.turn >= cell.sealedUntilPlayerTurn
}
