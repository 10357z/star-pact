import { CONFIG } from './config'
import type { BoardCell, Coord, GameState, PlacedStar } from './types'

export function createBoard(size: number): BoardCell[][] {
  const board: BoardCell[][] = []
  for (let r = 0; r < size; r += 1) {
    const row: BoardCell[] = []
    for (let c = 0; c < size; c += 1) {
      row.push({ star: null, sealedUntilPlayerTurn: 0 })
    }
    board.push(row)
  }
  return board
}

export function inBounds(state: GameState, row: number, col: number): boolean {
  return row >= 0 && col >= 0 && row < state.size && col < state.size
}

export function cellAt(state: GameState, row: number, col: number): BoardCell | null {
  if (!inBounds(state, row, col)) return null
  const cell = state.board[row]
  if (!cell) return null
  return cell[col] ?? null
}

export function isSealed(state: GameState, row: number, col: number): boolean {
  const cell = cellAt(state, row, col)
  return cell !== null && state.turn < cell.sealedUntilPlayerTurn
}

export function isEmpty(state: GameState, row: number, col: number): boolean {
  const cell = cellAt(state, row, col)
  return cell !== null && cell.star === null && !isSealed(state, row, col)
}

export function starAt(state: GameState, row: number, col: number): PlacedStar | null {
  const cell = cellAt(state, row, col)
  return cell === null ? null : cell.star
}

export function neighbors(state: GameState, row: number, col: number): Coord[] {
  const raw: Coord[] = [
    { row: row - 1, col },
    { row, col: col + 1 },
    { row: row + 1, col },
    { row, col: col - 1 },
  ]
  return raw.filter((p) => inBounds(state, p.row, p.col))
}

export function allCoords(state: GameState): Coord[] {
  const list: Coord[] = []
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) list.push({ row: r, col: c })
  }
  return list
}

export function placeStarOnBoard(state: GameState, star: PlacedStar): void {
  const cell = cellAt(state, star.row, star.col)
  if (cell === null) return
  cell.star = star
}

export function removeStarFromBoard(state: GameState, row: number, col: number): PlacedStar | null {
  const cell = cellAt(state, row, col)
  if (cell === null || cell.star === null) return null
  const star = cell.star
  cell.star = null
  return star
}

export function sealCell(state: GameState, row: number, col: number): void {
  const cell = cellAt(state, row, col)
  if (cell === null) return
  cell.sealedUntilPlayerTurn = state.turn + CONFIG.seal.turns
}

export function findStarByUid(state: GameState, uid: string): { star: PlacedStar; coord: Coord } | null {
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      const star = starAt(state, r, c)
      if (star !== null && star.uid === uid) return { star, coord: { row: r, col: c } }
    }
  }
  return null
}
