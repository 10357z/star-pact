<script setup lang="ts">
/**
 * v1.7 出牌/施法视觉反馈层：纯表现层，不写 store、不碰 core 判定、不改 StarBoard 内部 Three.js。
 * 通过 capture 阶段只读点击意图与投影坐标，待原有 click 处理完成后再播放飞卡、星环、飘字与星尘。
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useGameStore } from '../../state/store'
import { canPlace, legalSpellTargets } from '../../core/rules'
import { getCardDef } from '../../data/cards'
import { createStardustLayer, type StardustHandle } from '../stardust'
import { play } from '../audio/sfx'
import { markPlayerPlace } from '../placeSignal'
import type { Coord, Hue } from '../../core/types'

const store = useGameStore()
const fxCanvas = ref<HTMLCanvasElement | null>(null)
const ghostLayer = ref<HTMLDivElement | null>(null)
const effects = ref<Effect[]>([])
let fx: StardustHandle | null = null
let reduce = false
let motionQuery: MediaQueryList | null = null
let seq = 0
let lastActiveUid: string | null = null

const CAMERA_Z = 9.4
const FOV_HALF_TAN = Math.tan((42 * Math.PI) / 180 / 2)
const HALF_HEIGHT = FOV_HALF_TAN * CAMERA_Z

interface Effect {
  readonly id: number
  readonly x: number
  readonly y: number
  readonly size: number
  readonly label: string
  readonly tone: 'star' | 'spell' | 'invalid'
  readonly hue: Hue
}
interface PendingAction {
  readonly uid: string
  readonly kind: 'star' | 'spell'
  readonly coord: Coord
  readonly cardRect: DOMRect
  readonly cardName: string
  readonly hue: Hue
  readonly cardClone: HTMLElement
}

function cellSize(size: number): number {
  return size <= 4 ? 1.35 : 1.12
}

function findCard(uid: string): HTMLElement | null {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-hand-card]'))
  return nodes.find((node) => node.dataset.handCard === uid) ?? null
}

function cardName(uid: string): string {
  const inst = store.game?.player.hand.find((card) => card.uid === uid)
  const def = inst === undefined ? null : getCardDef(inst.defId)
  return def?.name ?? '星卡'
}

function coordFromPoint(clientX: number, clientY: number, rect: DOMRect, size: number): Coord | null {
  if (rect.width === 0 || rect.height === 0) return null
  const halfWidth = HALF_HEIGHT * (rect.width / rect.height)
  const wx = ((clientX - rect.left) / rect.width * 2 - 1) * halfWidth
  const wy = (1 - (clientY - rect.top) / rect.height * 2) * HALF_HEIGHT
  const cell = cellSize(size)
  const half = (size - 1) / 2
  const col = Math.round(wx / cell + half)
  const row = Math.round(half - wy / cell)
  if (row < 0 || row >= size || col < 0 || col >= size) return null
  const cx = (col - half) * cell
  const cy = (half - row) * cell
  if (Math.abs(wx - cx) > cell * 0.7 || Math.abs(wy - cy) > cell * 0.7) return null
  return { row, col }
}

function cellCenter(coord: Coord, rect: DOMRect, size: number): { x: number; y: number; radius: number } {
  const cell = cellSize(size)
  const half = (size - 1) / 2
  const wx = (coord.col - half) * cell
  const wy = (half - coord.row) * cell
  const halfWidth = HALF_HEIGHT * (rect.width / rect.height)
  return {
    x: rect.left + (wx / halfWidth + 1) / 2 * rect.width,
    y: rect.top + (1 - wy / HALF_HEIGHT) / 2 * rect.height,
    radius: (cell * 0.43 / HALF_HEIGHT) * (rect.height / 2),
  }
}

function fxPoint(clientX: number, clientY: number): { x: number; y: number } {
  const rect = fxCanvas.value?.getBoundingClientRect()
  return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) }
}

function rejectCard(card: HTMLElement): void {
  if (reduce) return
  card.animate([
    { transform: 'translateX(0)', filter: 'drop-shadow(0 0 0 rgba(255,107,122,0))' },
    { transform: 'translateX(-4px)', filter: 'drop-shadow(0 0 12px rgba(255,107,122,0.95))' },
    { transform: 'translateX(4px)', filter: 'drop-shadow(0 0 12px rgba(255,107,122,0.9))' },
    { transform: 'translateX(-3px)', filter: 'drop-shadow(0 0 8px rgba(255,107,122,0.6))' },
    { transform: 'translateX(3px)', filter: 'drop-shadow(0 0 6px rgba(255,107,122,0.4))' },
    { transform: 'translateX(0)', filter: 'drop-shadow(0 0 0 rgba(255,107,122,0))' },
  ], { duration: 240, easing: 'ease-out' })
}

function shakeScreen(): void {
  if (reduce) return
  const root = document.querySelector<HTMLElement>('.game-view')
  if (root === null) return
  root.classList.remove('v17-shake')
  void root.offsetWidth
  root.classList.add('v17-shake')
  window.setTimeout(() => root.classList.remove('v17-shake'), 260)
}

function pushEffect(x: number, y: number, radius: number, label: string, tone: Effect['tone'], hue: Hue): void {
  const id = ++seq
  effects.value.push({ id, x, y, size: Math.max(40, radius * 3.8), label, tone, hue })
  window.setTimeout(() => {
    effects.value = effects.value.filter((effect) => effect.id !== id)
  }, 320)
}

function flyCard(action: PendingAction, toX: number, toY: number, done: () => void): void {
  if (reduce || ghostLayer.value === null) {
    done()
    return
  }
  const rect = action.cardRect
  const clone = action.cardClone
  ghostLayer.value.appendChild(clone)
  const dx = toX - (rect.left + rect.width / 2)
  const dy = toY - (rect.top + rect.height / 2)
  // v4.0 连贯出牌：先微小抬起蓄力（60ms），再平滑飞向目标（240ms），落地前轻微回弹消除跳变。
  const anim = clone.animate([
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 0.95, offset: 0 },
    { transform: 'translate3d(0, -10px, 0) scale(1.06)', opacity: 1, offset: 0.18 },
    { transform: `translate3d(${dx * 0.55}px, ${dy * 0.55 - 6}px, 0) scale(0.6)`, opacity: 0.85, offset: 0.62 },
    { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.24)`, opacity: 0, offset: 1 },
  ], { duration: 300, easing: 'cubic-bezier(0.25, 0.7, 0.25, 1)', fill: 'forwards' })
  let finished = false
  const finish = (): void => {
    if (finished) return
    finished = true
    clone.remove()
    done()
  }
  anim.onfinish = finish
  // 虚拟时间/后台标签下 WAAPI 可能不推进，用定时器兜底完成反馈链。
  window.setTimeout(finish, 320)
}

function resolveAction(action: PendingAction): void {
  const state = store.game
  if (state === null) return
  if (state.player.hand.some((card) => card.uid === action.uid)) return
  play(action.kind === 'star' ? 'place' : 'spell')
  const stage = document.querySelector<HTMLElement>('.board-stage')
  if (stage === null) return
  const rect = stage.getBoundingClientRect()
  const center = cellCenter(action.coord, rect, state.size)
  flyCard(action, center.x, center.y, () => {
    const point = fxPoint(center.x, center.y)
    // 落子主效果改为星环冲击波 + 星体标记（StarTokens 由 placeSignal 在此时序揭示）。
    // 星尘仅作飘字的少量尾迹，不再是零散散点主效果。
    const tint: Record<Hue, string> = { dawn: '255, 217, 138', tide: '127, 232, 224', shade: '183, 156, 255' }
    fx?.burst(point.x, point.y, tint[action.hue], reduce ? 0 : 10)
    pushEffect(
      center.x,
      center.y,
      center.radius,
      action.kind === 'star' ? '星体就位' : `${action.cardName} · 星术触发`,
      action.kind,
      action.hue,
    )
    if (action.kind === 'star') shakeScreen()
  })
}

function onCapture(event: MouseEvent): void {
  const state = store.game
  if (state === null || state.phase !== 'player' || store.thinking) return
  const uid = store.pendingSpellUid ?? store.selectedUid
  if (uid === null) return
  const target = event.target
  if (!(target instanceof HTMLElement)) return

  const spellButton = target.closest<HTMLElement>('[data-spell-row]')
  const stage = document.querySelector<HTMLElement>('.board-stage')
  let coord: Coord | null = null
  const kind: PendingAction['kind'] = store.pendingSpellUid !== null ? 'spell' : 'star'

  if (spellButton !== null) {
    const row = Number(spellButton.dataset.spellRow)
    const col = Number(spellButton.dataset.spellCol)
    if (!Number.isFinite(row) || !Number.isFinite(col)) return
    coord = { row, col }
  } else {
    if (stage === null || !stage.contains(target)) return
    coord = coordFromPoint(event.clientX, event.clientY, stage.getBoundingClientRect(), state.size)
    if (coord === null) return
  }

  const card = findCard(uid)
  if (card === null) return
  const legal = kind === 'star'
    ? canPlace(state, 'player', uid, coord.row, coord.col)
    : legalSpellTargets(state, 'player', uid).some((t) => t.row === coord.row && t.col === coord.col)
  const inst = state.player.hand.find((c) => c.uid === uid)
  const def = inst === undefined ? null : getCardDef(inst.defId)
  const hue: Hue = def !== null && def.kind === 'star' ? def.hue : 'shade'

  const cardRect = card.getBoundingClientRect()
  const clone = card.cloneNode(true) as HTMLElement
  clone.classList.add('v17-ghost')
  clone.style.left = `${cardRect.left}px`
  clone.style.top = `${cardRect.top}px`
  clone.style.width = `${cardRect.width}px`
  clone.style.height = `${cardRect.height}px`
  clone.style.animation = 'none'
  const action: PendingAction = {
    uid,
    kind,
    coord,
    cardRect,
    cardName: cardName(uid),
    hue,
    cardClone: clone,
  }
  if (!legal) {
    rejectCard(card)
    // v4.0 不可落点：目标格短红闪 + 轻微震动反馈（纯视觉，不改判定）。
    const stageRect = document.querySelector<HTMLElement>('.board-stage')?.getBoundingClientRect()
    if (stageRect !== undefined) {
      const center = cellCenter(coord, stageRect, state.size)
      pushEffect(center.x, center.y, center.radius, '不可落', 'invalid', 'shade')
    }
    shakeScreen()
    play('invalid')
    return
  }
  // 落子合法：标记该星体需等待「飞卡 + 星环」完成后再显现（星术不改棋盘星体，无需标记）。
  if (kind === 'star' && !reduce) markPlayerPlace(uid, 540)
  // 让原始 click 先完成判定与状态更新，再用快照决定是否播放成功反馈。
  window.setTimeout(() => resolveAction(action), 0)
}

function onFxResize(): void {
  fx?.resize()
}

function onMotionChange(event: MediaQueryListEvent): void {
  reduce = event.matches
  fx?.setReduceMotion(reduce)
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fxCanvas.value !== null) {
    fx = createStardustLayer(fxCanvas.value)
    fx.setReduceMotion(reduce)
  }
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
  window.addEventListener('resize', onFxResize)
  document.addEventListener('click', onCapture, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onCapture, true)
  window.removeEventListener('resize', onFxResize)
  motionQuery?.removeEventListener('change', onMotionChange)
  fx?.destroy()
})

watch([() => store.selectedUid, () => store.pendingSpellUid], ([selected, spell]) => {
  const active = selected ?? spell
  if (active === null && lastActiveUid !== null) {
    const card = findCard(lastActiveUid)
    if (card !== null && !reduce) {
      card.animate([
        { transform: 'scale(0.94)', filter: 'brightness(1.25)' },
        { transform: 'scale(1)', filter: 'brightness(1)' },
      ], { duration: 260, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' })
    }
  }
  lastActiveUid = active
})
</script>

<template>
  <Teleport to="body">
    <div class="v17-portal" aria-hidden="true">
      <canvas ref="fxCanvas" class="v17-fx" />
      <div ref="ghostLayer" class="v17-ghosts" />
      <div
        v-for="effect in effects"
        :key="effect.id"
        class="v17-effect"
        :class="[effect.tone, effect.hue]"
        :style="{ left: `${effect.x}px`, top: `${effect.y}px`, '--ring-size': `${effect.size}px` }"
      >
        <span class="v17-ring" />
        <span class="v17-ring v17-ring-inner" />
        <span class="v17-label">{{ effect.label }}</span>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.v17-portal {
  position: fixed;
  inset: 0;
  /* v4.0 低于结算弹窗(50)、高于对局 HUD(3)：飞卡能跨层飞过，但不遮挡结算等上层文字 */
  z-index: 40;
  pointer-events: none;
  overflow: hidden;
}
.v17-fx,
.v17-ghosts {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.v17-fx { z-index: 1; }
.v17-ghosts { z-index: 2; }
.v17-ghost {
  position: fixed;
  margin: 0;
  pointer-events: none;
  z-index: 3;
  filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.55));
}
.v17-effect {
  position: fixed;
  z-index: 4;
  transform: translate(-50%, -50%);
  pointer-events: none;
  --fx: 255, 217, 138;
  --fx-core: 255, 238, 198;
}
.v17-effect.tide { --fx: 127, 232, 224; --fx-core: 220, 255, 252; }
.v17-effect.shade,
.v17-effect.spell { --fx: 183, 156, 255; --fx-core: 228, 216, 255; }
/* v4.0 不可落点：短促红色闪烁，低于星环层级避免喧宾夺主 */
.v17-effect.invalid { --fx: 255, 107, 122; --fx-core: 255, 168, 176; z-index: 3; }
.v17-effect.invalid .v17-ring { animation: v17-invalid-flash 200ms ease-out forwards; }
.v17-effect.invalid .v17-ring-inner { display: none; }
.v17-effect.invalid .v17-label { font-size: 11px; animation: v17-invalid-label 220ms ease-out forwards; }
@keyframes v17-invalid-flash {
  0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.9; }
  100% { transform: translate(-50%, -50%) scale(1.15); opacity: 0; }
}
@keyframes v17-invalid-label {
  0% { transform: translate(-50%, 2px); opacity: 0; }
  30% { opacity: 1; }
  100% { transform: translate(-50%, -12px); opacity: 0; }
}

/* 厚实星环冲击波：外环柔化扩散 + 内环渐亮，边缘带淡辉光 */
.v17-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--ring-size);
  height: var(--ring-size);
  border: 2px solid rgba(var(--fx), 0.82);
  border-radius: 50%;
  background: radial-gradient(circle, transparent 52%, rgba(var(--fx), 0.16) 70%, rgba(var(--fx), 0.05) 84%, transparent 92%);
  box-shadow:
    0 0 22px rgba(var(--fx), 0.5),
    0 0 44px rgba(var(--fx), 0.22),
    inset 0 0 18px rgba(var(--fx), 0.3);
  filter: blur(0.4px);
  animation: v17-ring 280ms cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}
.v17-ring-inner {
  border-width: 1px;
  border-color: rgba(var(--fx-core), 0.7);
  animation: v17-ring-inner 280ms cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

/* 浮动提示：衬线字 + 微弱外发光 + 缓慢上浮淡出 */
.v17-label {
  position: absolute;
  left: 50%;
  top: -16px;
  transform: translateX(-50%);
  white-space: nowrap;
  font-family: var(--font-title-serif);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  color: rgba(var(--fx-core), 0.96);
  /* v4.0 深色底衬：即使飘字掠过 HUD 文字也能读清 */
  padding: 2px 8px;
  border-radius: var(--r-pill);
  background: rgba(6, 9, 26, 0.55);
  text-shadow:
    0 0 6px rgba(var(--fx), 0.85),
    0 0 16px rgba(var(--fx), 0.5),
    0 1px 2px rgba(5, 8, 24, 0.9);
  animation: v17-float 300ms ease-out forwards;
}

@keyframes v17-ring {
  from { transform: translate(-50%, -50%) scale(0.32); opacity: 0; }
  35% { opacity: 0.95; }
  to { transform: translate(-50%, -50%) scale(1.85); opacity: 0; }
}
@keyframes v17-ring-inner {
  from { transform: translate(-50%, -50%) scale(0.2); opacity: 0; }
  40% { opacity: 0.8; }
  to { transform: translate(-50%, -50%) scale(1.3); opacity: 0; }
}
@keyframes v17-float {
  from { transform: translate(-50%, 6px); opacity: 0; }
  25% { opacity: 1; }
  to { transform: translate(-50%, -26px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .v17-ring,
  .v17-ring-inner { animation: none; opacity: 0.55; }
  .v17-label { animation: none; opacity: 0.9; }
}
</style>

<style>
@keyframes v17-screen-shake {
  0%, 100% { transform: translate3d(0, 0, 0); }
  25% { transform: translate3d(-2px, 1px, 0); }
  50% { transform: translate3d(2px, -1px, 0); }
  75% { transform: translate3d(-1px, -1px, 0); }
}
.game-view.v17-shake {
  animation: v17-screen-shake 240ms ease-out;
}
</style>
