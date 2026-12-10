import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { planGreedy } from '../ai/greedy'
import { planLookahead } from '../ai/lookahead'
import { planSim } from '../ai/sim'
import { planAggressive, planDefensive, planDisruptor } from '../ai/styles'
import { starAt } from '../core/board'
import { displayScore, createGame, getLevel, LEVELS } from '../core/game'
import {
  applyActivatePassive,
  applyCast,
  applyDustSwap,
  applyPlace,
  applySwap,
  beginPlayerTurn,
  beginTurn,
  canActivatePassive,
  canCast,
  canDustSwap,
  canPlace,
  canSwap,
  cloneState,
  legalSpellTargets,
} from '../core/rules'
import { getCardDef } from '../data/cards'
import type { ActionResult, Coord, GameState, Phase, SpellTarget } from '../core/types'

/** 绕开 TS 对 ref 快照的过度收窄：函数内部可能修改 phase。 */
function phaseNow(state: GameState): Phase {
  return state.phase
}
import {
  clearSave,
  clearTutorialDone,
  hasSave,
  isTutorialDone,
  loadGame,
  loadProgress,
  loadSettings,
  saveGame,
  saveProgress,
  saveSettings,
  setTutorialDone,
  type Progress,
  type Settings,
} from './persist'

export type Route = 'menu' | 'levels' | 'game' | 'settings' | 'score'

export const useGameStore = defineStore('game', () => {
  const route = ref<Route>('menu')
  const game = ref<GameState | null>(null)
  const selectedUid = ref<string | null>(null)
  const pendingSpellUid = ref<string | null>(null)
  const message = ref('')
  const thinking = ref(false)
  const resultOpen = ref(false)
  const lastDelta = ref(0)
  const progress = ref<Progress>(loadProgress())
  const settings = ref<Settings>(loadSettings())
  /** v3.0 新手引导：完成标记 + 自动展示闸门 + 手动重开请求计数。 */
  const tutorialDone = ref(isTutorialDone())
  const tutorialAutoShown = ref(false)
  const tutorialRequest = ref(0)

  const level = computed(() => (game.value === null ? null : getLevel(game.value.levelId)))
  const playerScore = computed(() => (game.value === null ? '0' : displayScore(game.value.player.resonance2)))
  const aiScore = computed(() => (game.value === null ? '0' : displayScore(game.value.ai.resonance2)))
  const canContinue = computed(() => hasSave())

  function setRoute(next: Route): void {
    route.value = next
    message.value = ''
  }

  function restoreSettings(): void {
    settings.value = loadSettings()
  }

  function persistCurrent(): void {
    if (game.value !== null) saveGame(game.value)
  }

  function startLevel(levelId: string): void {
    if (!progress.value.unlocked.includes(levelId)) {
      message.value = '该关卡尚未解锁'
      return
    }
    game.value = createGame(levelId)
    selectedUid.value = null
    pendingSpellUid.value = null
    resultOpen.value = false
    lastDelta.value = 0
    message.value = '玩家回合：放置一枚星卡，或先施展星术。'
    persistCurrent()
    route.value = 'game'
  }

  function continueGame(): void {
    const loaded = loadGame()
    if (loaded === null) {
      message.value = '没有可读取的存档'
      return
    }
    game.value = loaded
    selectedUid.value = null
    pendingSpellUid.value = null
    resultOpen.value = loaded.phase === 'over'
    message.value = '已读取本地存档。'
    route.value = 'game'
  }

  function selectCard(uid: string): void {
    const state = game.value
    if (state === null || state.phase !== 'player') return
    const instance = state.player.hand.find((card) => card.uid === uid)
    if (instance === undefined) return
    const def = getCardDef(instance.defId)
    if (def === null) return
    if (def.kind === 'spell') {
      const targets = legalSpellTargets(state, 'player', uid)
      if (targets.length === 0) {
        message.value = `${def.name} 当前没有合法目标，不可打出。`
        return
      }
      selectedUid.value = null
      pendingSpellUid.value = uid
      message.value = `已选择 ${def.name}：点击星盘上的目标，或从右侧目标列表选择。`
    } else {
      selectedUid.value = uid
      pendingSpellUid.value = null
      message.value = `已选择 ${def.name}：点击空格放置。`
    }
  }

  function applyResult(result: ActionResult, successMessage: string): boolean {
    if (!result.ok) {
      message.value = result.reason
      return false
    }
    lastDelta.value = result.delta2
    message.value = successMessage
    return true
  }

  function castTarget(target: SpellTarget): void {
    const state = game.value
    const uid = pendingSpellUid.value
    if (state === null || uid === null || state.phase !== 'player') return
    if (!canCast(state, 'player', uid, target)) {
      message.value = '该目标不合法，星术未消耗。'
      return
    }
    const def = getCardDef(state.player.hand.find((c) => c.uid === uid)?.defId ?? '')
    const result = applyCast(state, 'player', uid, target)
    if (applyResult(result, `${def?.name ?? '星术'} 已结算，收益 ${result.delta2}。`)) {
      pendingSpellUid.value = null
    }
    checkGameEnd()
    persistCurrent()
  }

  function clickCell(coord: Coord): void {
    const state = game.value
    if (state === null || state.phase !== 'player') return

    if (pendingSpellUid.value !== null) {
      const targets = legalSpellTargets(state, 'player', pendingSpellUid.value)
      const target = targets.find((t) => t.row === coord.row && t.col === coord.col)
      if (target === undefined) {
        message.value = '该格不是此星术的合法目标。'
        return
      }
      castTarget(target)
      return
    }

    if (selectedUid.value !== null) {
      const def = getCardDef(state.player.hand.find((c) => c.uid === selectedUid.value)?.defId ?? '')
      if (!canPlace(state, 'player', selectedUid.value, coord.row, coord.col)) {
        message.value = '无法放置：星尘不足、目标格被封锁或已有星卡。'
        return
      }
      const result = applyPlace(state, 'player', selectedUid.value, coord.row, coord.col)
      if (applyResult(result, `${def?.name ?? '星卡'} 落位，收益 ${result.delta2}。`)) {
        selectedUid.value = null
      }
      checkGameEnd()
      persistCurrent()
      return
    }

    const star = starAt(state, coord.row, coord.col)
    if (star !== null && star.faction === 'player') {
      message.value = `己方星卡：光度 ${star.lum}，色相 ${star.hue}。可对其施展星术。`
    }
  }

  function swapSelected(): void {
    const state = game.value
    if (state === null || state.phase !== 'player') return
    const uid = selectedUid.value ?? pendingSpellUid.value
    if (uid === null || !canSwap(state, 'player', uid)) {
      message.value = '本回合已弃抽，或牌库无可抽牌。'
      return
    }
    const result = applySwap(state, 'player', uid)
    if (applyResult(result, '已弃 1 张并抽 1 张（不消耗星尘）。')) {
      selectedUid.value = null
      pendingSpellUid.value = null
    }
    persistCurrent()
  }

  /** v3.1 星尘换牌：花 1 星尘弃选中牌抽新牌，不占用免费弃抽。 */
  function dustSwapSelected(): void {
    const state = game.value
    if (state === null || state.phase !== 'player') return
    const uid = selectedUid.value ?? pendingSpellUid.value
    if (uid === null || !canDustSwap(state, 'player', uid)) {
      message.value = '星尘不足 1 或牌库无可抽牌。'
      return
    }
    const result = applyDustSwap(state, 'player', uid)
    if (applyResult(result, '星尘换牌：消耗 1 星尘，弃 1 抽 1。')) {
      selectedUid.value = null
      pendingSpellUid.value = null
    }
    persistCurrent()
  }

  /** v3.1 激活被动：花 passiveCost 星尘激活选中星卡的被动。 */
  function activatePassiveSelected(): void {
    const state = game.value
    if (state === null || state.phase !== 'player') return
    const uid = selectedUid.value
    if (uid === null || !canActivatePassive(state, 'player', uid)) {
      message.value = '该卡无被动、已激活，或星尘不足。'
      return
    }
    const result = applyActivatePassive(state, 'player', uid)
    applyResult(result, '被动已激活，落子时生效。')
    persistCurrent()
  }

  function legalTargetsForSelected(): SpellTarget[] {
    const state = game.value
    const uid = pendingSpellUid.value
    if (state === null || uid === null) return []
    return legalSpellTargets(state, 'player', uid)
  }

  function checkGameEnd(): void {
    const state = game.value
    if (state === null || state.phase !== 'over') return
    resultOpen.value = true
    if (state.winner === 'player') {
      progress.value.best[state.levelId] = Math.max(progress.value.best[state.levelId] ?? 0, state.player.resonance2)
      const index = LEVELS.findIndex((l) => l.id === state.levelId)
      const next = LEVELS[index + 1]
      if (next !== undefined && !progress.value.unlocked.includes(next.id)) {
        progress.value.unlocked.push(next.id)
      }
      saveProgress(progress.value)
    }
    persistCurrent()
  }

  async function endTurn(): Promise<void> {
    const state = game.value
    if (state === null || state.phase !== 'player') return
    selectedUid.value = null
    pendingSpellUid.value = null
    thinking.value = true
    message.value = '对手正在观星…'
    await new Promise<void>((resolve) => setTimeout(resolve, 320))

    beginTurn(state, 'ai', state.turn > 1)
    if (phaseNow(state) !== 'over') {
      const kind = level.value?.aiKind ?? 'greedy'
      const plan = kind === 'defensive'
        ? planDefensive(state, 'ai')
        : kind === 'aggressive'
          ? planAggressive(state, 'ai')
          : kind === 'disruptor'
            ? planDisruptor(state, 'ai')
            : kind === 'lookahead'
              ? planLookahead(state, 'ai')
              : kind === 'sim'
                ? planSim(state, 'ai')
                : planGreedy(state, 'ai')

      if (plan.placeUid !== null && plan.placeCoord !== null && canPlace(state, 'ai', plan.placeUid, plan.placeCoord.row, plan.placeCoord.col)) {
        applyPlace(state, 'ai', plan.placeUid, plan.placeCoord.row, plan.placeCoord.col)
      }
      if (phaseNow(state) !== 'over' && plan.spellUid !== null && plan.spellTarget !== null && canCast(state, 'ai', plan.spellUid, plan.spellTarget)) {
        applyCast(state, 'ai', plan.spellUid, plan.spellTarget)
      }
      if (phaseNow(state) !== 'over' && plan.swapUid !== null && canSwap(state, 'ai', plan.swapUid)) {
        applySwap(state, 'ai', plan.swapUid)
      }
    }

    if (phaseNow(state) !== 'over') beginPlayerTurn(state)
    thinking.value = false
    message.value = phaseNow(state) === 'over'
      ? `对局结束：${state.reason}`
      : `第 ${state.turn} 回合：轮到玩家。`
    checkGameEnd()
    persistCurrent()
  }

  function simulateDebug(): void {
    if (game.value === null) return
    const copy = cloneState(game.value)
    message.value = `调试：seed=${copy.seed}，游标=${copy.rngCursor}，回合=${copy.turn}`
  }

  function nextLevel(): void {
    const state = game.value
    if (state === null) return
    const index = LEVELS.findIndex((l) => l.id === state.levelId)
    const next = LEVELS[index + 1]
    if (next === undefined || !progress.value.unlocked.includes(next.id)) {
      resultOpen.value = false
      setRoute('levels')
      return
    }
    resultOpen.value = false
    startLevel(next.id)
  }

  function retry(): void {
    const state = game.value
    if (state === null) return
    resultOpen.value = false
    startLevel(state.levelId)
  }

  function resetAll(): void {
    clearSave()
    clearTutorialDone()
    tutorialDone.value = false
    tutorialAutoShown.value = false
    progress.value = { unlocked: ['level-1'], best: {} }
    saveProgress(progress.value)
    game.value = null
    resultOpen.value = false
    setRoute('menu')
  }

  function setQuality(quality: Settings['quality']): void {
    settings.value.quality = quality
    saveSettings(settings.value)
  }

  function toggleSound(): void {
    settings.value.sound = !settings.value.sound
    saveSettings(settings.value)
  }

  function completeTutorial(): void {
    setTutorialDone()
    tutorialDone.value = true
  }

  function requestTutorial(): void {
    tutorialRequest.value += 1
  }

  function resetTutorial(): void {
    clearTutorialDone()
    tutorialDone.value = false
    tutorialAutoShown.value = false
    tutorialRequest.value += 1
  }

  return {
    route,
    game,
    selectedUid,
    pendingSpellUid,
    message,
    thinking,
    resultOpen,
    lastDelta,
    progress,
    settings,
    tutorialDone,
    tutorialAutoShown,
    tutorialRequest,
    level,
    playerScore,
    aiScore,
    canContinue,
    setRoute,
    restoreSettings,
    startLevel,
    continueGame,
    selectCard,
    clickCell,
    castTarget,
    swapSelected,
    dustSwapSelected,
    activatePassiveSelected,
    legalTargetsForSelected,
    endTurn,
    nextLevel,
    retry,
    resetAll,
    setQuality,
    toggleSound,
    completeTutorial,
    requestTutorial,
    resetTutorial,
    simulateDebug,
  }
})
