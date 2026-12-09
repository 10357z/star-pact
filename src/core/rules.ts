import {
  cellAt,
  findStarByUid,
  isEmpty,
  neighbors,
  placeStarOnBoard,
  removeStarFromBoard,
  sealCell,
} from './board'
import { CONFIG } from './config'
import {
  EDGES,
  EDGE_DELTA,
  componentAt,
  componentKey,
  score2Of,
  seedWithNeighbors,
} from './connectivity'
import { getCardDef } from '../data/cards'
import { pick, shuffle } from './rng'
import { refreshCompleted } from './tasks'
import type {
  ActionResult,
  ActionType,
  CardInstance,
  Coord,
  Faction,
  GameState,
  Hue,
  PlacedStar,
  PlayerState,
  SpellTarget,
} from './types'

const HUES: readonly Hue[] = ['dawn', 'tide', 'shade']

export function sideOf(state: GameState, faction: Faction): PlayerState {
  return state[faction]
}

export function instanceInHand(state: GameState, faction: Faction, uid: string): CardInstance | null {
  return sideOf(state, faction).hand.find((c) => c.uid === uid) ?? null
}

export function isPlayerTurn(state: GameState, faction: Faction): boolean {
  return state.phase === faction
}

function pushLog(state: GameState, faction: Faction, type: ActionType, detail: string, delta2: number): void {
  state.log.push({ turn: state.turn, faction, type, detail, delta2 })
}

function captureComponents(state: GameState, faction: Faction, coords: readonly Coord[]): Map<string, PlacedStar[]> {
  const map = new Map<string, PlacedStar[]>()
  for (const c of coords) {
    const cell = cellAt(state, c.row, c.col)
    if (cell === null || cell.star === null || cell.star.faction !== faction) continue
    const comp = componentAt(state, c.row, c.col)
    map.set(componentKey(comp), comp)
  }
  return map
}

function sumCapture(map: Map<string, PlacedStar[]>): number {
  let total = 0
  map.forEach((comp) => {
    total += score2Of(comp)
  })
  return total
}

/** 增量结算：只重算受影响连通块，共鸣值累计收益并夹在 0 以上。 */
function settle(state: GameState, faction: Faction, before: Map<string, PlacedStar[]>, afterCoords: readonly Coord[]): number {
  const after = captureComponents(state, faction, afterCoords)
  const rawDelta = sumCapture(after) - sumCapture(before)
  const side = sideOf(state, faction)
  const newValue = Math.max(CONFIG.score.floor, side.resonance2 + rawDelta)
  const applied = newValue - side.resonance2
  side.resonance2 = newValue
  return applied
}

export function drawOne(state: GameState, faction: Faction): CardInstance | null {
  const side = sideOf(state, faction)
  if (side.deck.length === 0) {
    if (side.discard.length === 0) return null
    side.deck = shuffle(side.discard, state)
    side.discard = []
  }
  return side.deck.pop() ?? null
}

export function drawTo(state: GameState, faction: Faction): void {
  const side = sideOf(state, faction)
  while (side.hand.length < CONFIG.hand.max) {
    const card = drawOne(state, faction)
    if (card === null) break
    side.hand.push(card)
  }
}

function consumeHandCard(state: GameState, faction: Faction, uid: string): CardInstance {
  const side = sideOf(state, faction)
  const index = side.hand.findIndex((c) => c.uid === uid)
  const card = side.hand[index] as CardInstance
  side.hand.splice(index, 1)
  side.discard.push(card)
  return card
}

export function canPlace(state: GameState, faction: Faction, uid: string, row: number, col: number): boolean {
  if (!isPlayerTurn(state, faction) || state.mainUsed) return false
  const card = instanceInHand(state, faction, uid)
  if (card === null) return false
  const def = getCardDef(card.defId)
  if (def === null || def.kind !== 'star') return false
  if (sideOf(state, faction).dust < def.lum) return false
  return isEmpty(state, row, col)
}

export function applyPlace(state: GameState, faction: Faction, uid: string, row: number, col: number): ActionResult {
  if (!canPlace(state, faction, uid, row, col)) {
    return { ok: false, reason: '无法放置：检查星尘、手牌与目标格', delta2: 0 }
  }
  const card = instanceInHand(state, faction, uid) as CardInstance
  const def = getCardDef(card.defId)
  if (def === null || def.kind !== 'star') {
    return { ok: false, reason: '卡牌定义缺失', delta2: 0 }
  }

  const before = captureComponents(state, faction, [{ row, col }])
  consumeHandCard(state, faction, uid)
  sideOf(state, faction).dust -= def.lum
  const star: PlacedStar = {
    uid: card.uid,
    defId: card.defId,
    faction,
    row,
    col,
    hue: def.hue,
    lum: def.lum,
    ports: { ...def.ports },
  }
  placeStarOnBoard(state, star)
  const delta2 = settle(state, faction, before, [{ row, col }])
  state.mainUsed = true
  refreshCompleted(state, faction)
  pushLog(state, faction, 'place', `放置 ${def.name} 于 (${row + 1},${col + 1})`, delta2)
  checkVictory(state)
  return { ok: true, reason: '', delta2 }
}

function sameTarget(a: SpellTarget, b: SpellTarget): boolean {
  return a.row === b.row && a.col === b.col && a.edge === b.edge && a.hue === b.hue
}

/** 无合法目标返回空数组，UI 据此置灰，且不会消耗行动或星尘。 */
export function legalSpellTargets(state: GameState, faction: Faction, uid: string): SpellTarget[] {
  const card = instanceInHand(state, faction, uid)
  if (card === null) return []
  const def = getCardDef(card.defId)
  if (def === null || def.kind !== 'spell') return []

  const result: SpellTarget[] = []
  const ownStars: Array<{ star: PlacedStar; coord: Coord }> = []
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      const star = cellAt(state, r, c)?.star
      if (star !== null && star !== undefined && star.faction === faction) {
        ownStars.push({ star, coord: { row: r, col: c } })
      }
    }
  }

  if (def.spell === 'seal') {
    for (let r = 0; r < state.size; r += 1) {
      for (let c = 0; c < state.size; c += 1) {
        if (isEmpty(state, r, c)) result.push({ row: r, col: c })
      }
    }
  } else if (def.spell === 'flare') {
    for (const item of ownStars) {
      if (item.star.lum < 3) result.push({ row: item.coord.row, col: item.coord.col })
    }
  } else if (def.spell === 'bridge') {
    for (const item of ownStars) {
      for (const edge of EDGES) {
        if (!item.star.ports[edge]) result.push({ row: item.coord.row, col: item.coord.col, edge })
      }
    }
  } else if (def.spell === 'pull') {
    for (const item of ownStars) {
      for (const edge of EDGES) {
        const delta = EDGE_DELTA[edge]
        const row = item.coord.row + delta.row
        const col = item.coord.col + delta.col
        if (isEmpty(state, row, col)) result.push({ row: item.coord.row, col: item.coord.col, edge })
      }
    }
  } else if (def.spell === 'refract') {
    for (const item of ownStars) {
      for (const hue of HUES) {
        if (hue !== item.star.hue) result.push({ row: item.coord.row, col: item.coord.col, hue })
      }
    }
  }
  return result
}

export function canCast(state: GameState, faction: Faction, uid: string, target: SpellTarget): boolean {
  if (!isPlayerTurn(state, faction) || state.spellUsed) return false
  const card = instanceInHand(state, faction, uid)
  if (card === null) return false
  const def = getCardDef(card.defId)
  if (def === null || def.kind !== 'spell') return false
  if (sideOf(state, faction).dust < def.cost) return false
  return legalSpellTargets(state, faction, uid).some((t) => sameTarget(t, target))
}

export function applyCast(state: GameState, faction: Faction, uid: string, target: SpellTarget): ActionResult {
  if (!canCast(state, faction, uid, target)) {
    return { ok: false, reason: '星术无合法目标或星尘不足', delta2: 0 }
  }
  const card = instanceInHand(state, faction, uid) as CardInstance
  const def = getCardDef(card.defId)
  if (def === null || def.kind !== 'spell') {
    return { ok: false, reason: '卡牌定义缺失', delta2: 0 }
  }

  const origin: Coord = { row: target.row, col: target.col }
  const before = def.spell === 'seal'
    ? new Map<string, PlacedStar[]>()
    : captureComponents(state, faction, [origin])
  consumeHandCard(state, faction, uid)
  sideOf(state, faction).dust -= def.cost
  state.spellUsed = true

  let afterCoords: Coord[] = [origin]
  let detail = ''

  if (def.spell === 'flare') {
    const found = findStarByUid(state, card.uid)
    if (found === null) return { ok: false, reason: '目标星卡不存在', delta2: 0 }
    found.star.lum = Math.min(3, found.star.lum + 1)
    detail = `辉耀：光度提升至 ${found.star.lum}`
  } else if (def.spell === 'bridge') {
    const found = findStarByUid(state, card.uid)
    if (found === null || target.edge === undefined) return { ok: false, reason: '目标星卡不存在', delta2: 0 }
    found.star.ports[target.edge] = true
    detail = `星桥：开启 ${target.edge} 接口`
  } else if (def.spell === 'refract') {
    const found = findStarByUid(state, card.uid)
    if (found === null || target.hue === undefined) return { ok: false, reason: '目标星卡不存在', delta2: 0 }
    found.star.hue = target.hue
    detail = `折射：色相改为 ${target.hue}`
  } else if (def.spell === 'pull') {
    const found = findStarByUid(state, card.uid)
    if (found === null || target.edge === undefined) return { ok: false, reason: '目标星卡不存在', delta2: 0 }
    const delta = EDGE_DELTA[target.edge]
    const dest: Coord = { row: origin.row + delta.row, col: origin.col + delta.col }
    const moved = removeStarFromBoard(state, origin.row, origin.col)
    if (moved === null) return { ok: false, reason: '目标星卡不存在', delta2: 0 }
    const relocated: PlacedStar = {
      uid: moved.uid,
      defId: moved.defId,
      faction: moved.faction,
      row: dest.row,
      col: dest.col,
      hue: moved.hue,
      lum: moved.lum,
      ports: { ...moved.ports },
    }
    placeStarOnBoard(state, relocated)
    afterCoords = seedWithNeighbors(state, [dest, origin])
    detail = `牵引：移动至 (${dest.row + 1},${dest.col + 1})`
  } else if (def.spell === 'seal') {
    sealCell(state, origin.row, origin.col)
    detail = `封锁：(${origin.row + 1},${origin.col + 1}) 封印 ${CONFIG.seal.turns} 回合`
  }

  const delta2 = def.spell === 'seal'
    ? 0
    : settle(state, faction, before, afterCoords)
  refreshCompleted(state, faction)
  pushLog(state, faction, 'spell', detail, delta2)
  checkVictory(state)
  return { ok: true, reason: '', delta2 }
}

export function canSwap(state: GameState, faction: Faction, uid: string): boolean {
  if (!isPlayerTurn(state, faction) || state.swapUsed) return false
  if (instanceInHand(state, faction, uid) === null) return false
  const side = sideOf(state, faction)
  return side.deck.length + side.discard.length > 1
}

export function applySwap(state: GameState, faction: Faction, uid: string): ActionResult {
  if (!canSwap(state, faction, uid)) {
    return { ok: false, reason: '本回合已弃抽，或牌库无可抽牌', delta2: 0 }
  }
  const card = consumeHandCard(state, faction, uid)
  const drawn = drawOne(state, faction)
  if (drawn !== null) sideOf(state, faction).hand.push(drawn)
  state.swapUsed = true
  pushLog(state, faction, 'swap', `弃抽：${card.uid} → ${drawn?.uid ?? '无'}`, 0)
  return { ok: true, reason: '', delta2: 0 }
}

export function beginTurn(state: GameState, faction: Faction, grantDust = true): void {
  state.phase = faction
  state.mainUsed = false
  state.spellUsed = false
  state.swapUsed = false
  const side = sideOf(state, faction)
  if (grantDust) side.dust = Math.min(CONFIG.dust.max, side.dust + CONFIG.dust.perTurn)
  drawTo(state, faction)
  refreshCompleted(state, faction)
  checkVictory(state)
}

export function checkVictory(state: GameState): void {
  if (state.phase === 'over') return
  if (state.player.completed.length >= state.taskCount) {
    state.phase = 'over'
    state.winner = 'player'
    state.reason = '完成全部星契任务'
  } else if (state.ai.completed.length >= state.taskCount) {
    state.phase = 'over'
    state.winner = 'ai'
    state.reason = '对手率先完成星契任务'
  }
}

export function applyStorm(state: GameState): void {
  const occupied: Coord[] = []
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      if (cellAt(state, r, c)?.star !== null) occupied.push({ row: r, col: c })
    }
  }
  if (occupied.length === 0) return
  const coord = pick(occupied, state)
  const star = cellAt(state, coord.row, coord.col)?.star
  if (star === null || star === undefined) return
  const others = HUES.filter((h) => h !== star.hue)
  star.hue = pick(others, state)
  pushLog(state, 'player', 'storm', `星尘暴改写了 (${coord.row + 1},${coord.col + 1}) 的色相`, 0)
  refreshCompleted(state, 'player')
  refreshCompleted(state, 'ai')
  checkVictory(state)
}

export function beginPlayerTurn(state: GameState): void {
  if (state.phase === 'over') return
  state.turn += 1
  if (state.turn > state.turnLimit) {
    resolveByScore(state)
    return
  }
  beginTurn(state, 'player')
  if (state.stormEvery > 0 && (state.turn - 1) % state.stormEvery === 0) applyStorm(state)
}

export function resolveByScore(state: GameState): void {
  if (state.phase === 'over') return
  const p = state.player
  const a = state.ai
  if (p.resonance2 > a.resonance2) {
    state.winner = 'player'
    state.reason = '共鸣值领先'
  } else if (p.resonance2 < a.resonance2) {
    state.winner = 'ai'
    state.reason = '共鸣值落后'
  } else if (p.completed.length > a.completed.length) {
    state.winner = 'player'
    state.reason = '同分，完成任务数领先'
  } else if (p.completed.length < a.completed.length) {
    state.winner = 'ai'
    state.reason = '同分，完成任务数落后'
  } else {
    state.winner = 'draw'
    state.reason = '共鸣值与任务数完全相同'
  }
  state.phase = 'over'
}

export function cloneState(state: GameState): GameState {
  const text = JSON.stringify(state)
  return JSON.parse(text) as GameState
}
