import { CONFIG } from '../core/config'
import { allCoords } from '../core/board'
import { getCardDef } from '../data/cards'
import {
  applyCast,
  applyPlace,
  applySwap,
  canCast,
  canPlace,
  canSwap,
  cloneState,
  legalSpellTargets,
} from '../core/rules'
import type { AiPlan, Coord, Faction, GameState, SpellTarget } from '../core/types'

export interface Candidate {
  readonly uid: string
  readonly coord: Coord
  readonly score: number
}

export interface SpellCandidate {
  readonly uid: string
  readonly target: SpellTarget
  readonly score: number
}

function taskBonus(state: GameState, copy: GameState, faction: Faction): number {
  const gained = copy[faction].completed.length - state[faction].completed.length
  return gained * CONFIG.ai.taskWeight * 4
}

/** 枚举所有合法放置，按即时 score2 收益 + 任务完成加权排序。 */
export function enumeratePlacements(state: GameState, faction: Faction): Candidate[] {
  const side = state[faction]
  const list: Candidate[] = []
  for (const card of side.hand) {
    const def = getCardDef(card.defId)
    if (def === null || def.kind !== 'star' || def.lum > side.dust) continue
    for (const coord of allCoords(state)) {
      if (!canPlace(state, faction, card.uid, coord.row, coord.col)) continue
      const copy = cloneState(state)
      const result = applyPlace(copy, faction, card.uid, coord.row, coord.col)
      if (!result.ok) continue
      list.push({
        uid: card.uid,
        coord,
        score: result.delta2 + taskBonus(state, copy, faction),
      })
    }
  }
  return list.sort((a, b) => b.score - a.score)
}

/** 枚举所有合法星术，按收益排序。无合法目标时返回 null，调用方不消耗行动。 */
export function bestSpellPlan(state: GameState, faction: Faction): SpellCandidate | null {
  const side = state[faction]
  let best: SpellCandidate | null = null
  for (const card of side.hand) {
    const def = getCardDef(card.defId)
    if (def === null || def.kind !== 'spell' || def.cost > side.dust) continue
    for (const target of legalSpellTargets(state, faction, card.uid)) {
      if (!canCast(state, faction, card.uid, target)) continue
      const copy = cloneState(state)
      const result = applyCast(copy, faction, card.uid, target)
      if (!result.ok) continue
      const score = result.delta2 + taskBonus(state, copy, faction)
      if (best === null || score > best.score) best = { uid: card.uid, target, score }
    }
  }
  return best
}

export function fallbackSwap(state: GameState, faction: Faction): string | null {
  const side = state[faction]
  for (const card of side.hand) {
    if (canSwap(state, faction, card.uid)) return card.uid
  }
  return null
}

/** 关卡 1：贪心 AI。 */
export function planGreedy(state: GameState, faction: Faction): AiPlan {
  const place = enumeratePlacements(state, faction)[0] ?? null
  const spell = bestSpellPlan(state, faction)
  const swapUid = place === null && spell === null ? fallbackSwap(state, faction) : null
  return {
    placeUid: place?.uid ?? null,
    placeCoord: place?.coord ?? null,
    spellUid: spell?.uid ?? null,
    spellTarget: spell?.target ?? null,
    swapUid,
  }
}
