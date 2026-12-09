import type { GameState } from './types'

/**
 * mulberry32 种子随机。随机状态由 seed + rngCursor 推导，游标随每次取数递增，
 * 随 GameState 一起存档，保证读档后随机序列完全一致。禁止 Math.random()。
 */
export function random(state: GameState): number {
  let a = ((state.seed + state.rngCursor) >>> 0) | 0
  a = (a + 0x6d2b79f5) | 0
  let t = Math.imul(a ^ (a >>> 15), 1 | a)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  state.rngCursor = (state.rngCursor + 1) >>> 0
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

export function randInt(state: GameState, min: number, max: number): number {
  if (max < min) return min
  return min + Math.floor(random(state) * (max - min + 1))
}

export function shuffle<T>(items: readonly T[], state: GameState): T[] {
  const arr: T[] = items.slice()
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = randInt(state, 0, i)
    const tmp = arr[i] as T
    arr[i] = arr[j] as T
    arr[j] = tmp
  }
  return arr
}

export function pick<T>(items: readonly T[], state: GameState): T {
  return items[randInt(state, 0, items.length - 1)] as T
}
