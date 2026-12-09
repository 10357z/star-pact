import { allCoords, starAt } from './board'
import { EDGE_DELTA, componentAt, components, linkedAt } from './connectivity'
import { shuffle } from './rng'
import type { Edge, Faction, GameState, PlacedStar } from './types'

export interface TaskDef {
  readonly id: string
  readonly title: string
  readonly detail: string
  readonly check: (state: GameState, faction: Faction) => boolean
}

function factionStars(state: GameState, faction: Faction): PlacedStar[] {
  const list: PlacedStar[] = []
  for (const c of allCoords(state)) {
    const s = starAt(state, c.row, c.col)
    if (s !== null && s.faction === faction) list.push(s)
  }
  return list
}

function sameFactionBlock(state: GameState, row: number, col: number, faction: Faction): boolean {
  const a = starAt(state, row, col)
  const b = starAt(state, row + 1, col)
  const c = starAt(state, row, col + 1)
  const d = starAt(state, row + 1, col + 1)
  return a !== null && b !== null && c !== null && d !== null &&
    a.faction === faction && b.faction === faction && c.faction === faction && d.faction === faction
}

export const TASKS: readonly TaskDef[] = [
  {
    id: 'line3',
    title: '同色三连',
    detail: '3 枚同色星沿直线直接连通',
    check: (state, faction) => {
      for (const comp of components(state, faction)) {
        for (const s of comp) {
          for (const dir of ['right', 'down'] as readonly Edge[]) {
            const b = linkedAt(state, s.row, s.col, dir)
            if (b === null || b.hue !== s.hue) continue
            const delta = EDGE_DELTA[dir]
            const c = linkedAt(state, b.row + delta.row, b.col + delta.col, dir)
            if (c !== null && c.hue === s.hue) return true
          }
        }
      }
      return false
    },
  },
  {
    id: 'square4',
    title: '四星回环',
    detail: '2×2 四格同阵营且处于同一连通块',
    check: (state, faction) => {
      for (let r = 0; r < state.size - 1; r += 1) {
        for (let c = 0; c < state.size - 1; c += 1) {
          if (!sameFactionBlock(state, r, c, faction)) continue
          const comp = componentAt(state, r, c)
          const ids = new Set(comp.map((s) => s.uid))
          const all = [starAt(state, r, c), starAt(state, r + 1, c), starAt(state, r, c + 1), starAt(state, r + 1, c + 1)]
          if (all.every((s) => s !== null && ids.has(s.uid))) return true
        }
      }
      return false
    },
  },
  {
    id: 'hub',
    title: '枢纽',
    detail: '一枚星同时连通上下左右四枚己方星',
    check: (state, faction) => {
      for (const s of factionStars(state, faction)) {
        const up = linkedAt(state, s.row, s.col, 'up')
        const right = linkedAt(state, s.row, s.col, 'right')
        const down = linkedAt(state, s.row, s.col, 'down')
        const left = linkedAt(state, s.row, s.col, 'left')
        if (up !== null && right !== null && down !== null && left !== null) return true
      }
      return false
    },
  },
  {
    id: 'bright',
    title: '高光星座',
    detail: '单个连通块光度总和 ≥ 8',
    check: (state, faction) => components(state, faction).some((comp) =>
      comp.reduce((sum, s) => sum + s.lum, 0) >= 8),
  },
  {
    id: 'pure',
    title: '纯粹之心',
    detail: '4 枚以上同色星处于同一连通块',
    check: (state, faction) => components(state, faction).some((comp) => {
      if (comp.length < 4) return false
      const first = comp[0] as PlacedStar
      return comp.every((s) => s.hue === first.hue)
    }),
  },
  {
    id: 'chain5',
    title: '长链',
    detail: '单个连通块包含 5 枚以上星卡',
    check: (state, faction) => components(state, faction).some((comp) => comp.length >= 5),
  },
  {
    id: 'twins',
    title: '双生',
    detail: '同时存在两个大小 ≥ 3 的独立连通块',
    check: (state, faction) => components(state, faction).filter((comp) => comp.length >= 3).length >= 2,
  },
  {
    id: 'edge',
    title: '边缘之光',
    detail: '一个 ≥3 的连通块中至少有一枚星位于棋盘边缘',
    check: (state, faction) => components(state, faction).some((comp) =>
      comp.length >= 3 && comp.some((s) =>
        s.row === 0 || s.col === 0 || s.row === state.size - 1 || s.col === state.size - 1)),
  },
]

export function getTask(id: string): TaskDef | null {
  return TASKS.find((t) => t.id === id) ?? null
}

export function assignTasks(state: GameState, faction: Faction, count: number): string[] {
  const ids = TASKS.map((t) => t.id)
  return shuffle(ids, state).slice(0, count)
}

/** 检查并写入新完成的任务，返回本次新完成的 id 列表。 */
export function refreshCompleted(state: GameState, faction: Faction): string[] {
  const player = state[faction]
  const fresh: string[] = []
  for (const id of player.tasks) {
    if (player.completed.includes(id)) continue
    const def = getTask(id)
    if (def !== null && def.check(state, faction)) {
      player.completed.push(id)
      fresh.push(id)
    }
  }
  return fresh
}
