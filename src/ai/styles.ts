/**
 * v3.2 AI 风格层：保守 / 抢连通 / 干扰三种可辨识风格。
 * 全部复用现有 greedy/lookahead 的枚举与 core 判定，只调整候选打分与法术优先级，不重写规则。
 */
import { applyCast, canCast, cloneState, legalSpellTargets } from '../core/rules'
import { getCardDef } from '../data/cards'
import type { AiPlan, Faction, GameState, SpellTarget } from '../core/types'
import { bestSpellPlan, enumeratePlacements, fallbackSwap } from './greedy'
import { planLookahead } from './lookahead'

/** 保守：复用一步预判（己方收益 - 0.5×玩家最佳回应），稳中求进。 */
export function planDefensive(state: GameState, faction: Faction): AiPlan {
  return planLookahead(state, faction)
}

/** 抢连通：在即时收益之外，给紧邻己方星的落点加权，鼓励贴块扩张。 */
export function planAggressive(state: GameState, faction: Faction): AiPlan {
  const candidates = enumeratePlacements(state, faction)
  const scored = candidates.map((c) => {
    let adjacency = 0
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) {
      const cell = state.board[c.coord.row + dr]?.[c.coord.col + dc]
      if (cell?.star?.faction === faction) adjacency += 1
    }
    return { candidate: c, score: c.score + adjacency * 6 }
  }).sort((a, b) => b.score - a.score)

  const place = scored[0]?.candidate ?? null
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

/** 干扰：优先用断轨 / 封锁 / 牵引打断玩家，落子仍取最高即时收益。 */
export function planDisruptor(state: GameState, faction: Faction): AiPlan {
  const side = state[faction]
  let disrupt: { uid: string; target: SpellTarget } | null = null
  let bestPriority = -1
  for (const card of side.hand) {
    const def = getCardDef(card.defId)
    if (def === null || def.kind !== 'spell' || def.cost > side.dust) continue
    if (def.spell !== 'cut' && def.spell !== 'seal' && def.spell !== 'pull') continue
    for (const target of legalSpellTargets(state, faction, card.uid)) {
      if (!canCast(state, faction, card.uid, target)) continue
      const priority = def.spell === 'cut' ? 3 : def.spell === 'seal' ? 2 : 1
      if (priority > bestPriority) {
        bestPriority = priority
        disrupt = { uid: card.uid, target }
      }
    }
  }

  let spellUid: string | null = null
  let spellTarget: SpellTarget | null = null
  if (disrupt !== null) {
    const copy = cloneState(state)
    if (applyCast(copy, faction, disrupt.uid, disrupt.target).ok) {
      spellUid = disrupt.uid
      spellTarget = disrupt.target
    }
  }
  if (spellUid === null) {
    const fallback = bestSpellPlan(state, faction)
    spellUid = fallback?.uid ?? null
    spellTarget = fallback?.target ?? null
  }

  const place = enumeratePlacements(state, faction)[0] ?? null
  const swapUid = place === null && spellUid === null ? fallbackSwap(state, faction) : null
  return {
    placeUid: place?.uid ?? null,
    placeCoord: place?.coord ?? null,
    spellUid,
    spellTarget,
    swapUid,
  }
}
