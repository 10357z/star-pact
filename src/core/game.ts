import { createBoard } from './board'
import { CONFIG } from './config'
import { drawTo, resolveByScore } from './rules'
import { shuffle } from './rng'
import { assignTasks } from './tasks'
import { CARD_DEFS } from '../data/cards'
import { getLevel, LEVELS } from '../data/levels'
import type { CardInstance, Faction, GameState, LevelConfig, PlayerState } from './types'

function makeSide(faction: Faction): PlayerState {
  return {
    faction,
    dust: CONFIG.dust.start,
    deck: [],
    hand: [],
    discard: [],
    resonance2: CONFIG.score.floor,
    tasks: [],
    completed: [],
  }
}

function buildDeck(faction: Faction, state: GameState): CardInstance[] {
  const cards: CardInstance[] = CARD_DEFS.map((def) => ({ uid: `${faction}-${def.id}`, defId: def.id }))
  return shuffle(cards, state)
}

/** 创建一局新游戏；seed 决定洗牌、任务、AI 与星尘暴的全部随机。 */
export function createGame(levelId: string, seedInput?: number): GameState {
  const level: LevelConfig = getLevel(levelId) ?? (LEVELS[0] as LevelConfig)
  const seed = (seedInput ?? Date.now()) >>> 0
  const state: GameState = {
    seed,
    rngCursor: 0,
    levelId: level.id,
    size: level.size,
    taskCount: level.taskCount,
    turnLimit: level.turnLimit,
    stormEvery: level.stormEvery,
    board: createBoard(level.size),
    player: makeSide('player'),
    ai: makeSide('ai'),
    turn: 1,
    phase: 'player',
    mainUsed: false,
    spellUsed: false,
    swapUsed: false,
    winner: null,
    reason: '',
    log: [],
  }

  state.player.tasks = assignTasks(state, 'player', level.taskCount)
  state.ai.tasks = assignTasks(state, 'ai', level.taskCount)
  state.player.deck = buildDeck('player', state)
  state.ai.deck = buildDeck('ai', state)
  drawTo(state, 'player')
  drawTo(state, 'ai')

  for (const coord of level.initialSeals) {
    const row = state.board[coord.row]
    const cell = row?.[coord.col]
    if (cell !== undefined) cell.sealedUntilPlayerTurn = state.turn + CONFIG.seal.turns
  }

  return state
}

export function displayScore(score2: number): string {
  const value = score2 / CONFIG.score.displayScale
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

export { getLevel, LEVELS }
