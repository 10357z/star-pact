import { CONFIG } from '../core/config'
import { applyPlace, beginTurn, cloneState } from '../core/rules'
import type { AiPlan, Faction, GameState } from '../core/types'
import { bestSpellPlan, enumeratePlacements, fallbackSwap } from './greedy'

/**
 * 关卡 2：一步预判。枚举自己的前 N 个落点，模拟玩家用贪心策略回应，
 * 取「己方收益 - 0.5 × 玩家最佳回应」最大的方案。
 */
export function planLookahead(state: GameState, faction: Faction): AiPlan {
  const candidates = enumeratePlacements(state, faction).slice(0, CONFIG.ai.lookaheadSamples)
  let best: { uid: string; coord: { row: number; col: number }; net: number } | null = null

  for (const candidate of candidates) {
    const copy = cloneState(state)
    const result = applyPlace(copy, faction, candidate.uid, candidate.coord.row, candidate.coord.col)
    if (!result.ok) continue

    const opponent: Faction = faction === 'ai' ? 'player' : 'ai'
    beginTurn(copy, opponent, true)
    const response = enumeratePlacements(copy, opponent)[0]
    const responseGain = response === undefined ? 0 : response.score
    const net = candidate.score - responseGain * 0.5

    if (best === null || net > best.net) best = { uid: candidate.uid, coord: candidate.coord, net }
  }

  const place = best === null ? null : best
  const spell = bestSpellPlan(state, faction)
  const swapUid = place === null && spell === null ? fallbackSwap(state, faction) : null
  return {
    placeUid: place?.uid ?? null,
    placeCoord: place === null ? null : { row: place.coord.row, col: place.coord.col },
    spellUid: spell?.uid ?? null,
    spellTarget: spell?.target ?? null,
    swapUid,
  }
}
