<script setup lang="ts">
/**
 * v1.5 星门手牌区：卡牌沿上拱星轨弧排布，选中牌归弧心并向棋盘发射星轨连线（见 GateTrack）。
 * 重做为纯 UI 表现层，复用原有 store 交互与规则判定，不写 core / render / state / persist。
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { getCardDef } from '../../data/cards'
import {
  canActivatePassive as coreCanActivatePassive,
  canDustSwap as coreCanDustSwap,
  legalSpellTargets,
} from '../../core/rules'
import { createStardustLayer, type StardustHandle } from '../stardust'
import { play } from '../audio/sfx'
import CardDetail from './CardDetail.vue'
import type { CardDef, CardInstance, Hue, PortMap } from '../../core/types'

interface HandRow {
  readonly card: CardInstance
  readonly def: CardDef
  readonly disabled: boolean
  readonly label: string
  readonly hueVar: string
  readonly hue: Hue
  readonly ports: PortMap | null
  readonly lum: number
  readonly cost: number
  /** v3.1 被动展示：被动标签与是否可花星尘激活。 */
  readonly passiveLabel: string
  readonly canActivate: boolean
}

const HUE_VAR: Readonly<Record<Hue, string>> = {
  dawn: 'var(--gold)',
  tide: 'var(--cyan)',
  shade: 'var(--violet)',
}
const HUE_LABEL: Readonly<Record<Hue, string>> = {
  dawn: '曦光',
  tide: '潮汐',
  shade: '幽影',
}
const HUE_SIGIL: Readonly<Record<Hue, string>> = {
  dawn: '☀',
  tide: '≋',
  shade: '☾',
}

const store = useGameStore()

const rows = computed<HandRow[]>(() => {
  const state = store.game
  if (state === null) return []
  const result: HandRow[] = []
  for (const card of state.player.hand) {
    const def = getCardDef(card.defId)
    if (def === null) continue
    let disabled = state.phase !== 'player'
    if (def.kind === 'star') {
      disabled = disabled || def.lum > state.player.dust
    } else {
      disabled = disabled
        || def.cost > state.player.dust
        || state.spellUsed
        || legalSpellTargets(state, 'player', card.uid).length === 0
    }
    result.push({
      card,
      def,
      disabled,
      label: def.kind === 'star' ? `${HUE_LABEL[def.hue]}星卡 ${def.name}，光度 ${def.lum}` : `星术 ${def.name}，费用 ${def.cost}`,
      hueVar: def.kind === 'star' ? HUE_VAR[def.hue] : 'var(--violet)',
      hue: def.kind === 'star' ? def.hue : 'shade',
      ports: def.kind === 'star' ? def.ports : null,
      lum: def.kind === 'star' ? def.lum : 0,
      cost: def.kind === 'star' ? def.lum : def.cost,
      passiveLabel: def.kind === 'star' && def.passive !== undefined
        ? (card.passiveActive ? '✦已激活' : `◇${def.passive === 'linkDraw' ? '连抽' : '延展'}`)
        : '',
      canActivate: def.kind === 'star' && def.passive !== undefined
        && coreCanActivatePassive(state, 'player', card.uid),
    })
  }
  return result
})

function isActive(uid: string): boolean {
  return store.selectedUid === uid || store.pendingSpellUid === uid
}

/* ===== 卡牌详情弹窗：桌面悬停即显，移动端长按 420ms 显示 ===== */
interface DetailAnchor {
  readonly left: number
  readonly top: number
  readonly width: number
  readonly height: number
}
const detailRow = ref<HandRow | null>(null)
const detailAnchor = ref<DetailAnchor | null>(null)
let pressTimer: ReturnType<typeof setTimeout> | null = null
let detailHideTimer: ReturnType<typeof setTimeout> | null = null
let longPressFired = false

function openDetail(row: HandRow, target: EventTarget | null): void {
  if (detailHideTimer !== null) { clearTimeout(detailHideTimer); detailHideTimer = null }
  const el = target instanceof HTMLElement ? target.closest<HTMLElement>('.card') : null
  if (el === null) return
  const r = el.getBoundingClientRect()
  detailAnchor.value = { left: r.left, top: r.top, width: r.width, height: r.height }
  detailRow.value = row
}
function closeDetail(immediate = false): void {
  if (pressTimer !== null) { clearTimeout(pressTimer); pressTimer = null }
  if (detailHideTimer !== null) { clearTimeout(detailHideTimer); detailHideTimer = null }
  if (immediate) {
    detailRow.value = null
    detailAnchor.value = null
  } else {
    detailHideTimer = setTimeout(() => {
      detailRow.value = null
      detailAnchor.value = null
      detailHideTimer = null
    }, 180)
  }
}
function onCardEnter(row: HandRow, event: MouseEvent): void {
  // 仅桌面（支持 hover 的设备）响应悬停，避免触摸点击后残留弹窗。
  if (!window.matchMedia('(hover: hover)').matches) return
  openDetail(row, event.currentTarget)
}
function onCardPointerDown(row: HandRow, event: PointerEvent): void {
  if (event.pointerType === 'mouse') return
  // currentTarget 在事件回调结束后会被清空，必须同步捕获元素引用供定时器使用。
  const cardEl = event.currentTarget
  longPressFired = false
  if (pressTimer !== null) clearTimeout(pressTimer)
  pressTimer = setTimeout(() => {
    longPressFired = true
    openDetail(row, cardEl)
  }, 420)
}
function onCardPointerUp(): void {
  if (pressTimer !== null) { clearTimeout(pressTimer); pressTimer = null }
  if (longPressFired) {
    // 长按后自动收起，避免遮挡后续操作。
    if (detailHideTimer !== null) clearTimeout(detailHideTimer)
    detailHideTimer = setTimeout(() => {
      detailRow.value = null
      detailAnchor.value = null
      detailHideTimer = null
    }, 1400)
  }
}

/* ===== 弧形排布：中间高、两侧低 ===== */
const viewportW = ref(typeof window === 'undefined' ? 1280 : window.innerWidth)
function onViewportResize(): void {
  viewportW.value = window.innerWidth
  stardust?.resize()
}

function cardStyle(row: HandRow, index: number): Record<string, string> {
  const count = rows.value.length
  const mid = (count - 1) / 2
  const off = index - mid
  const narrow = viewportW.value < 640
  const spacing = narrow ? 76 : 120
  const rise = narrow ? 7 : 12
  const active = isActive(row.card.uid)
  const tx = active ? 0 : off * spacing
  const ty = active ? -12 : off * off * rise
  const rot = active ? 0 : off * 4
  const scale = active ? 1.16 : 1
  return {
    '--tx': `${tx}px`,
    '--ty': `${ty}px`,
    '--rot': `${rot}deg`,
    '--scale': `${scale}`,
    '--hue': row.hueVar,
    '--delay': `${index * 70}ms`,
  }
}

function typeLabel(row: HandRow): string {
  return row.def.kind === 'star' ? HUE_LABEL[row.def.hue] : '星术'
}
function sigilOf(row: HandRow): string {
  return row.def.kind === 'star' ? HUE_SIGIL[row.def.hue] : '✧'
}

/* ===== 点击星尘粒子（复用公共工具） ===== */
const canvasRef = ref<HTMLCanvasElement | null>(null)
const anchorRef = ref<HTMLElement | null>(null)
let stardust: StardustHandle | null = null
let reduce = false
let motionQuery: MediaQueryList | null = null
/** v4.0 选中锁：极短时间内的重复点击不重复触发选中/取消，防连点误触。 */
let lastSelectAt = 0

function burstAt(clientX: number, clientY: number): void {
  const canvas = canvasRef.value
  if (canvas === null || stardust === null) return
  const rect = canvas.getBoundingClientRect()
  stardust.burst(clientX - rect.left, clientY - rect.top)
}

function onClickCard(event: MouseEvent, uid: string): void {
  // 移动端长按要求：长按已弹出详情，本次 click 不再执行选牌。
  if (longPressFired) {
    longPressFired = false
    return
  }
  // v4.0 选中锁：180ms 内的重复点击直接忽略，避免快速连点反复切换选中态。
  const now = performance.now()
  if (now - lastSelectAt < 180) return
  lastSelectAt = now
  burstAt(event.clientX, event.clientY)
  // 再次点击已选中的牌 → 取消选中（纯 UI 交互，不调用 selectCard、不改规则）
  if (isActive(uid)) {
    if (store.selectedUid !== null) store.selectedUid = null
    if (store.pendingSpellUid !== null) store.pendingSpellUid = null
    store.message = '已取消选牌，可重新选择。'
    return
  }
  store.selectCard(uid)
  // 仅在实际选中（星卡或星术待选）后发声；无合法目标时 selectCard 不改状态。
  if (isActive(uid)) play('select')
}

/* ===== 星轨重抽 ===== */
const redrawing = ref(false)
let redrawTimer: ReturnType<typeof setTimeout> | null = null

function burstAnchor(): void {
  const anchor = anchorRef.value
  if (anchor === null) return
  const rect = anchor.getBoundingClientRect()
  burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2)
}

function onRedraw(): void {
  if (!canRedraw.value || redrawing.value) return
  redrawing.value = true
  burstAnchor()
  const delay = reduce ? 0 : 260
  redrawTimer = window.setTimeout(() => {
    void nextTick(() => {
      store.swapSelected()
      redrawing.value = false
    })
  }, delay)
}

/* ===== 底部操作按钮 ===== */
const canRedraw = computed(() => {
  const g = store.game
  if (g === null || store.thinking || g.phase !== 'player' || g.swapUsed) return false
  return store.selectedUid !== null || store.pendingSpellUid !== null
})
const canDustSwap = computed(() => {
  const g = store.game
  if (g === null || store.thinking || g.phase !== 'player') return false
  const uid = store.selectedUid ?? store.pendingSpellUid
  return uid !== null && coreCanDustSwap(g, 'player', uid)
})
const canActivatePassive = computed(() => {
  const g = store.game
  if (g === null || store.thinking || g.phase !== 'player' || store.selectedUid === null) return false
  return coreCanActivatePassive(g, 'player', store.selectedUid)
})
const canSpell = computed(() => {
  const g = store.game
  if (g === null || store.thinking || g.phase !== 'player' || g.spellUsed) return false
  return rows.value.some((r) => r.def.kind === 'spell' && !r.disabled)
})
const canEnd = computed(() => {
  const g = store.game
  return g !== null && !store.thinking && g.phase === 'player'
})

const spellGuide = ref(false)
let guideTimer: ReturnType<typeof setTimeout> | null = null
function onSpellGuide(): void {
  if (!canSpell.value) return
  spellGuide.value = !spellGuide.value
  if (guideTimer !== null) clearTimeout(guideTimer)
  if (spellGuide.value) guideTimer = window.setTimeout(() => { spellGuide.value = false }, 3200)
}
function guided(row: HandRow): boolean {
  return spellGuide.value && row.def.kind === 'spell' && !row.disabled
}

function onMotionChange(event: MediaQueryListEvent): void {
  stardust?.setReduceMotion(event.matches)
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canvas = canvasRef.value
  if (canvas !== null) {
    stardust = createStardustLayer(canvas)
    stardust.setReduceMotion(reduce)
  }
  window.addEventListener('resize', onViewportResize)
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
})

onBeforeUnmount(() => {
  stardust?.destroy()
  if (redrawTimer !== null) clearTimeout(redrawTimer)
  if (guideTimer !== null) clearTimeout(guideTimer)
  if (pressTimer !== null) clearTimeout(pressTimer)
  if (detailHideTimer !== null) clearTimeout(detailHideTimer)
  window.removeEventListener('resize', onViewportResize)
  motionQuery?.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div class="gate-hand">
    <!-- 星门底层星空纹理：近景静态 + 远景缓慢流动，纯装饰、置于卡牌下层，不拦截点击 -->
    <div class="gate-nebula gate-nebula-far" aria-hidden="true" />
    <div class="gate-nebula gate-nebula-near" aria-hidden="true" />
    <div ref="anchorRef" class="gate-anchor" data-gate-anchor aria-hidden="true">
      <span class="anchor-arc" />
      <span class="anchor-core">✦</span>
      <span class="anchor-label">玩家星门</span>
    </div>

    <div class="arc-stage" :class="{ 'is-redrawing': redrawing }">
      <div
        v-for="(row, index) in rows"
        :key="row.card.uid"
        class="card-slot"
        :class="{ active: isActive(row.card.uid), sink: redrawing }"
        :style="cardStyle(row, index)"
      >
        <span v-if="isActive(row.card.uid)" class="orbit" aria-hidden="true" />
        <button
          type="button"
          class="card"
          :class="[row.def.kind, row.def.kind === 'star' ? `rarity-${row.lum}` : '', { disabled: row.disabled, guided: guided(row) }]"
          :data-hand-card="row.card.uid"
          :data-active="isActive(row.card.uid) ? 'true' : 'false'"
          :disabled="row.disabled"
          :aria-label="row.label"
          @mouseenter="onCardEnter(row, $event)"
          @mouseleave="closeDetail()"
          @pointerdown="onCardPointerDown(row, $event)"
          @pointerup="onCardPointerUp()"
          @pointercancel="onCardPointerUp()"
          @click="onClickCard($event, row.card.uid)"
        >
          <span class="card-edge" aria-hidden="true" />
          <span class="card-glass" aria-hidden="true" />
          <span class="tick-ring" aria-hidden="true" />
          <span class="hover-dust" aria-hidden="true" />
          <span class="card-body">
            <span class="card-head">
              <span class="sigil" aria-hidden="true">{{ sigilOf(row) }}</span>
              <span class="type-label">{{ typeLabel(row) }}</span>
              <span v-if="row.passiveLabel" class="passive-tag">{{ row.passiveLabel }}</span>
            </span>
            <span class="card-name">{{ row.def.name }}</span>
            <span v-if="row.ports !== null" class="ports" aria-label="接口方向">
              <i class="port up" :class="{ open: row.ports.up }" aria-hidden="true">↑</i>
              <i class="port left" :class="{ open: row.ports.left }" aria-hidden="true">←</i>
              <i class="core" aria-hidden="true">✦</i>
              <i class="port right" :class="{ open: row.ports.right }" aria-hidden="true">→</i>
              <i class="port down" :class="{ open: row.ports.down }" aria-hidden="true">↓</i>
            </span>
            <span v-else class="spell-glyph" aria-hidden="true">✧</span>
            <span class="card-desc">{{ row.def.desc }}</span>
            <span class="card-foot">
              <span class="cost-badge"><i>{{ row.cost }}</i></span>
              <span class="lum-dots" aria-hidden="true">
                <i v-for="n in 3" :key="n" class="pip" :class="{ filled: n <= row.lum }" />
              </span>
            </span>
          </span>
        </button>
      </div>
    </div>

    <div class="gate-actions">
      <button
        class="gate-btn"
        type="button"
        :disabled="!canRedraw || redrawing"
        :title="canRedraw ? '弃掉已选牌并重抽一张（不消耗星尘）' : '先选中一张手牌，且本回合未弃抽'"
        @click="onRedraw"
      >星轨重抽</button>
      <button
        class="gate-btn dust-swap-btn"
        type="button"
        :disabled="!canDustSwap"
        title="花 1 星尘弃掉已选牌并重抽一张（不占用免费弃抽）"
        @click="store.dustSwapSelected()"
      >星尘换牌</button>
      <button
        class="gate-btn passive-btn"
        type="button"
        :disabled="!canActivatePassive"
        title="花星尘激活已选星卡的被动，落子时生效"
        @click="store.activatePassiveSelected()"
      >激活被动</button>
      <button
        class="gate-btn spell-btn"
        type="button"
        :class="{ on: spellGuide }"
        :disabled="!canSpell"
        :title="canSpell ? '高亮本回合可用的星术牌' : '本回合无可用星术'"
        @click="onSpellGuide"
      >星术</button>
      <button
        class="gate-btn end-btn"
        type="button"
        :disabled="!canEnd"
        @click="store.endTurn()"
      >结束回合</button>
      <span v-if="spellGuide" class="spell-hint">点击高亮的星术牌 → 选棋盘目标</span>
    </div>

    <canvas ref="canvasRef" class="stardust-canvas" aria-hidden="true" />

    <CardDetail
      v-if="detailRow !== null && detailAnchor !== null"
      :def="detailRow.def"
      :anchor="detailAnchor"
      :hue-var="detailRow.hueVar"
      :hue="detailRow.hue"
    />
  </div>
</template>

<style scoped>
.gate-hand {
  position: relative;
  width: 100%;
  padding-top: 22px;
  /* 容器 itself 不拦截点击：星门手牌区与棋盘最后一排物理重叠，
     若整块 auto 会挡住最后一排格子的落子。仅卡牌与按钮自身恢复 auto。 */
  pointer-events: none;
}
/* 只有真正的交互元素接收点击，其余空隙透传给棋盘 */
.gate-hand .card,
.gate-hand .gate-btn {
  pointer-events: auto;
}

/* ===== 星门底层星云：近景清晰 + 远景缓慢流动，低透明度、边缘柔化，不抢卡牌 ===== */
.gate-nebula {
  position: absolute;
  left: -3%;
  right: -3%;
  top: 2px;
  bottom: 0;
  z-index: 0;
  pointer-events: none;
  background: url('/assets/menu-nebula.png') center 58% / cover no-repeat;
  border-radius: 46% 46% 20px 20px / 55% 55% 20px 20px;
  -webkit-mask-image: radial-gradient(ellipse 76% 86% at 50% 62%, #000 34%, rgba(0, 0, 0, 0.6) 70%, transparent 100%);
  mask-image: radial-gradient(ellipse 76% 86% at 50% 62%, #000 34%, rgba(0, 0, 0, 0.6) 70%, transparent 100%);
}
.gate-nebula-near {
  opacity: 0.15;
}
.gate-nebula-far {
  opacity: 0.1;
  filter: blur(3px) saturate(1.3);
  background-size: 118% 118%;
  animation: nebula-drift 26s ease-in-out infinite alternate;
}
@keyframes nebula-drift {
  from { transform: translate3d(-1.5%, 0, 0) scale(1); }
  to { transform: translate3d(1.5%, -1%, 0) scale(1.05); }
}

/* ===== 玩家星门锚点 ===== */
.gate-anchor {
  position: absolute;
  top: 0;
  left: 50%;
  width: 290px;
  height: 42px;
  transform: translateX(-50%);
  pointer-events: none;
}
.anchor-arc {
  position: absolute;
  top: 0;
  left: 10px;
  right: 10px;
  height: 34px;
  border-top: 1px solid rgba(183, 156, 255, 0.42);
  border-radius: 50% 50% 0 0 / 100% 100% 0 0;
  box-shadow: 0 -6px 22px -8px rgba(183, 156, 255, 0.35);
}
.anchor-core {
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 14px;
  color: var(--violet);
  text-shadow: 0 0 12px rgba(183, 156, 255, 0.7);
}
.anchor-label {
  position: absolute;
  top: 21px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 9.5px;
  letter-spacing: 3px;
  color: var(--ink-faint);
  white-space: nowrap;
}

/* ===== 弧形牌阵 ===== */
.arc-stage {
  position: relative;
  height: 156px;
  overflow: visible;
}
.card-slot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 96px;
  height: 126px;
  margin: -63px 0 0 -48px;
  transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(var(--scale));
  transform-origin: center 78%;
  transition: transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 240ms ease-out;
  z-index: 4;
}
/* v4.0 选中牌层级置顶：高于星尘画布(30)，避免被其他卡牌/粒子遮挡 */
.card-slot.active {
  z-index: 40;
}
.card-slot.sink {
  transform: translate(var(--tx), calc(var(--ty) + 54px)) rotate(var(--rot)) scale(0.86);
  opacity: 0;
}

/* v4.0 选中态外圈星尘光晕：虚线星轨 + 双层柔光 + 缓慢自转 */
.orbit {
  position: absolute;
  inset: -9px;
  border: 1px dashed rgba(205, 186, 255, 0.85);
  border-radius: 20px;
  box-shadow:
    0 0 20px rgba(183, 156, 255, 0.45),
    0 0 42px rgba(183, 156, 255, 0.22),
    inset 0 0 16px rgba(183, 156, 255, 0.16);
  animation: orbit-spin 8s linear infinite;
  pointer-events: none;
}
.orbit::before {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 16px;
  background: radial-gradient(closest-side, rgba(183, 156, 255, 0.12), transparent 78%);
}
@keyframes orbit-spin {
  to { transform: rotate(360deg); }
}

.card {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  color: var(--ink);
  text-align: left;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px);
  /* v4.0 --rarity-glow 由 rarity-* 类给出，按光度区分微光颜色 */
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 9px var(--rarity-glow, color-mix(in srgb, var(--hue) 22%, transparent)));
  animation: card-appear 460ms cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
  animation-delay: var(--delay);
  transition: filter 200ms ease-out, transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes card-appear {
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: translateY(0); }
}
/* v4.0 稀有度微光：按光度 lum 映射（3=金/2=紫/1=暗青），纯视觉不改卡面数据 */
.card.rarity-3 { --rarity-glow: rgba(255, 217, 138, 0.72); }
.card.rarity-2 { --rarity-glow: rgba(183, 156, 255, 0.56); }
.card.rarity-1 { --rarity-glow: rgba(127, 232, 224, 0.4); }

.card-edge {
  position: absolute;
  inset: 0;
  clip-path: inherit;
  background: linear-gradient(155deg, var(--hue) 0%, rgba(183, 156, 255, 0.45) 42%, var(--hue) 100%);
  opacity: 0.6;
}
/* v4.0 可打出态：边框星空流光（仅未禁用、未选中时流动） */
.card:not(.disabled):not(.active) .card-edge {
  background: linear-gradient(
    115deg,
    rgba(183, 156, 255, 0.25) 0%,
    var(--hue) 22%,
    rgba(255, 255, 255, 0.85) 34%,
    var(--hue) 46%,
    rgba(183, 156, 255, 0.25) 70%,
    rgba(183, 156, 255, 0.25) 100%
  );
  background-size: 260% 100%;
  opacity: 0.9;
  animation: edge-shimmer 3.2s linear infinite;
}
@keyframes edge-shimmer {
  from { background-position: 180% 0; }
  to { background-position: -80% 0; }
}
.card-glass {
  position: absolute;
  inset: 1.5px;
  clip-path: polygon(11px 0, calc(100% - 11px) 0, 100% 11px, 100% calc(100% - 11px), calc(100% - 11px) 100%, 11px 100%, 0 calc(100% - 11px), 0 11px);
  background:
    radial-gradient(circle at 50% 22%, color-mix(in srgb, var(--hue) 12%, transparent), transparent 60%),
    repeating-linear-gradient(135deg, rgba(183, 156, 255, 0.035) 0 1px, transparent 1px 8px),
    linear-gradient(160deg, rgba(26, 36, 78, 0.94), rgba(10, 15, 38, 0.97));
}
.tick-ring {
  position: absolute;
  inset: 7px;
  border: 1px dashed rgba(183, 156, 255, 0.22);
  border-radius: 10px;
  pointer-events: none;
}
/* v4.0 悬停环绕星尘：多光点绕卡面缓慢旋转，移入渐显/移出渐隐，不拦截点击 */
.hover-dust {
  position: absolute;
  inset: -14px;
  border-radius: 20px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 320ms ease-out;
  z-index: 3;
}
.hover-dust::before,
.hover-dust::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image:
    radial-gradient(2px 2px at 12% 22%, var(--hue), transparent 100%),
    radial-gradient(1.6px 1.6px at 82% 14%, rgba(255, 255, 255, 0.9), transparent 100%),
    radial-gradient(2px 2px at 92% 68%, var(--hue), transparent 100%),
    radial-gradient(1.4px 1.4px at 22% 86%, rgba(255, 255, 255, 0.8), transparent 100%),
    radial-gradient(1.8px 1.8px at 58% 6%, var(--hue), transparent 100%),
    radial-gradient(1.4px 1.4px at 6% 58%, rgba(226, 214, 255, 0.9), transparent 100%);
  filter: drop-shadow(0 0 4px var(--hue));
}
.hover-dust::after { transform: rotate(180deg); animation: dust-orbit 9s linear infinite reverse; }
.hover-dust::before { animation: dust-orbit 7s linear infinite; }
@keyframes dust-orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.card:hover:not(.disabled):not(.active) .hover-dust {
  opacity: 0.9;
}

.card-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 9px 9px 7px;
}
.card-head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 22px;
  flex: 0 0 22px;
}
.sigil {
  font-size: 19px;
  line-height: 1;
  color: var(--hue);
  text-shadow: 0 0 8px var(--hue), 0 0 18px var(--hue), 0 0 28px color-mix(in srgb, var(--hue) 55%, transparent);
}
.type-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--ink);
  text-shadow: 0 0 8px color-mix(in srgb, var(--hue) 70%, transparent);
}
/* v3.1 被动标签：卡面右上角小徽记，不占文档流 */
.passive-tag {
  position: absolute;
  top: 6px;
  right: 7px;
  padding: 1px 5px;
  border-radius: var(--r-pill);
  font-size: 8px;
  letter-spacing: 0.5px;
  color: var(--gold);
  border: 1px solid rgba(255, 217, 138, 0.5);
  background: rgba(20, 16, 40, 0.72);
  text-shadow: 0 0 6px rgba(255, 217, 138, 0.6);
  white-space: nowrap;
}
.card-name {
  display: block;
  margin-top: 4px;
  font-family: var(--font-title-serif);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--ink);
  text-shadow: 0 1px 6px rgba(5, 8, 24, 0.8);
}

.ports {
  display: grid;
  grid-template-columns: 24px 24px 24px;
  grid-template-rows: 21px 21px 21px;
  align-content: center;
  justify-content: center;
  margin: 6px 0 3px;
  font-size: 17px;
  font-weight: 700;
  line-height: 1;
}
.port {
  font-style: normal;
  text-align: center;
  color: var(--ink-faint);
  opacity: 0.34;
  transition: color var(--ease), opacity var(--ease), text-shadow var(--ease);
}
.port.open {
  color: var(--hue);
  opacity: 1;
  text-shadow: 0 0 10px var(--hue), 0 0 18px color-mix(in srgb, var(--hue) 60%, transparent);
}
.port.up { grid-area: 1 / 2; }
.port.left { grid-area: 2 / 1; }
.core {
  grid-area: 2 / 2;
  text-align: center;
  font-size: 14px;
  color: var(--hue);
  opacity: 0.9;
  text-shadow: 0 0 8px var(--hue);
}
.port.right { grid-area: 2 / 3; }
.port.down { grid-area: 3 / 2; }

.spell-glyph {
  display: block;
  margin: 8px 0 4px;
  text-align: center;
  font-size: 34px;
  line-height: 48px;
  color: var(--violet);
  text-shadow: 0 0 18px rgba(183, 156, 255, 0.5);
}
.card-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 10px;
  line-height: 1.35;
  color: var(--ink-subtitle);
}
.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 5px;
}
.cost-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  background: linear-gradient(150deg, rgba(255, 217, 138, 0.9), rgba(255, 217, 138, 0.55));
  box-shadow: 0 0 10px rgba(255, 217, 138, 0.25);
}
.cost-badge i {
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  color: #241a05;
}
.lum-dots {
  display: inline-flex;
  gap: 4px;
}
.pip {
  width: 6px;
  height: 6px;
  border: 1px solid var(--hue);
  background: transparent;
  transform: rotate(45deg);
}
.pip.filled {
  background: var(--hue);
  box-shadow: 0 0 8px var(--hue);
}

/* 未选中牌在被选中态下压暗 */
.arc-stage:has(.card-slot.active) .card-slot:not(.active) .card {
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.45)) grayscale(0.25) brightness(0.6);
}

.card:hover:not(.disabled):not(.active) {
  transform: translateY(-5px);
  filter: drop-shadow(0 14px 22px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 20px color-mix(in srgb, var(--hue) 65%, transparent));
}
.card.active .card-edge {
  opacity: 0.95;
}
.card.guided {
  animation: card-appear 460ms cubic-bezier(0.2, 0.8, 0.2, 1) backwards, guide-pulse 900ms ease-in-out 460ms infinite;
}
@keyframes guide-pulse {
  0%, 100% { filter: drop-shadow(0 0 8px rgba(183, 156, 255, 0.4)); }
  50% { filter: drop-shadow(0 0 20px rgba(183, 156, 255, 0.85)); }
}
/* v4.0 费用不足置灰：降亮度 + 关闭流光/悬浮动画 + 禁止点击 */
.card.disabled {
  cursor: not-allowed;
  filter: grayscale(0.8) brightness(0.62);
  animation: none;
}
.card.disabled .card-glass {
  filter: grayscale(0.7);
  opacity: 0.5;
}
.card.disabled .card-body {
  opacity: 0.42;
}
.card.disabled .card-edge {
  animation: none;
  opacity: 0.35;
}
.card.disabled:hover {
  transform: none;
}

/* ===== 底部操作按钮组 ===== */
.gate-actions {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  min-height: 36px;
  margin-top: -6px;
}
/* v3.1 星尘用途按钮：换牌用金、激活被动用青，与既有按钮同形不同色 */
.gate-hand .dust-swap-btn:not(:disabled) {
  color: var(--gold);
  border-color: rgba(255, 217, 138, 0.55);
}
.gate-hand .passive-btn:not(:disabled) {
  color: var(--cyan);
  border-color: rgba(127, 232, 224, 0.55);
}
.spell-hint {
  position: absolute;
  bottom: -18px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 10px;
  color: var(--violet);
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.stardust-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 30;
}

@media (max-width: 640px) {
  .gate-hand { padding-top: 18px; }
  .gate-nebula-near { opacity: 0.11; }
  .gate-nebula-far { opacity: 0.08; }
  .gate-anchor { height: 38px; }
  .gate-anchor .anchor-label { top: 18px; }
  .arc-stage { height: 146px; }
  .card-slot { width: 78px; height: 112px; margin: -56px 0 0 -39px; }
  .card-body { padding: 8px 7px 6px; }
  .sigil { font-size: 18px; }
  .card-name { font-size: 12px; }
  .ports { grid-template-columns: 21px 21px 21px; grid-template-rows: 18px 18px 18px; font-size: 14px; margin: 4px 0 2px; }
  .spell-glyph { font-size: 28px; line-height: 42px; margin: 6px 0 3px; }
  .card-desc { font-size: 8.5px; }
  .cost-badge { width: 20px; height: 20px; }
  .gate-actions { gap: 8px; }
  .gate-btn { min-width: 84px; padding: 0 10px; font-size: 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .card-slot { transition: none; }
  .orbit { animation: none; }
  .card { animation: none; transition: none; }
  .card:hover:not(.disabled):not(.active) { transform: none; }
  .gate-nebula-far { animation: none; }
  .card.guided { animation: none; filter: drop-shadow(0 0 12px rgba(183, 156, 255, 0.8)); }
  .card:not(.disabled):not(.active) .card-edge { animation: none; background-position: 0 0; }
  .hover-dust::before,
  .hover-dust::after { animation: none; }
}
</style>
