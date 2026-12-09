import { CONFIG } from '../core/config'
import { randInt, random } from '../core/rng'
import type { AiPlan, Faction, GameState } from '../core/types'
import { bestSpellPlan, enumeratePlacements, fallbackSwap } from './greedy'

/**
 * 关卡 3：加权随机模拟。对前 K 个落点按收益加权抽样，
 * 并以 simNoise 概率完全随机抽取，避免固定套路，降低开发量（非完整启发式搜索）。
 */
export function planSim(state: GameState, faction: Faction): AiPlan {
  const top = enumeratePlacements(state, faction).slice(0, CONFIG.ai.simTopK)
  let chosen = top[0] ?? null

  if (top.length > 1) {
    const weights = top.map((c) => Math.max(0.5, c.score + CONFIG.ai.taskWeight))
    const total = weights.reduce((sum, w) => sum + w, 0)
    let cursor = random(state) * total
    chosen = top[top.length - 1] ?? null
    for (let i = 0; i < top.length; i += 1) {
      cursor -= weights[i] as number
      if (cursor <= 0) {
        chosen = top[i] ?? null
        break
      }
    }
    if (random(state) < CONFIG.ai.simNoise) chosen = top[randInt(state, 0, top.length - 1)] ?? null
  }

  const spell = bestSpellPlan(state, faction)
  const swapUid = chosen === null && spell === null ? fallbackSwap(state, faction) : null
  return {
    placeUid: chosen?.uid ?? null,
    placeCoord: chosen === null ? null : { row: chosen.coord.row, col: chosen.coord.col },
    spellUid: spell?.uid ?? null,
    spellTarget: spell?.target ?? null,
    swapUid,
  }
}
