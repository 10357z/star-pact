<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useGameStore } from '../../state/store'
import { getCardDef } from '../../data/cards'
import { legalSpellTargets } from '../../core/rules'
import { createStardustLayer, type StardustHandle } from '../stardust'
import type { CardDef, CardInstance, Hue, PortMap } from '../../core/types'

interface HandRow {
  readonly card: CardInstance
  readonly def: CardDef
  readonly disabled: boolean
  readonly label: string
  readonly hueVar: string
  readonly ports: PortMap | null
  readonly lum: number
  readonly cost: number
}

const HUE_VAR: Readonly<Record<Hue, string>> = {
  dawn: 'var(--gold)',
  tide: 'var(--cyan)',
  shade: 'var(--violet)',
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
      label: def.kind === 'star' ? `光度 ${def.lum} · 费用 ${def.lum}` : `星术 · 费用 ${def.cost}`,
      hueVar: def.kind === 'star' ? HUE_VAR[def.hue] : 'var(--violet)',
      ports: def.kind === 'star' ? def.ports : null,
      lum: def.kind === 'star' ? def.lum : 0,
      cost: def.kind === 'star' ? def.lum : def.cost,
    })
  }
  return result
})

function isActive(uid: string): boolean {
  return store.selectedUid === uid || store.pendingSpellUid === uid
}

/* ===== 点击星尘粒子 ===== */
const canvasRef = ref<HTMLCanvasElement | null>(null)
let stardust: StardustHandle | null = null

function onClickCard(event: MouseEvent, uid: string): void {
  const canvas = canvasRef.value
  if (canvas !== null && stardust !== null) {
    const rect = canvas.getBoundingClientRect()
    stardust.burst(event.clientX - rect.left, event.clientY - rect.top)
  }
  store.selectCard(uid)
}

function onResize(): void {
  stardust?.resize()
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canvas = canvasRef.value
  if (canvas !== null) {
    stardust = createStardustLayer(canvas)
    stardust.setReduceMotion(reduce)
  }
  window.addEventListener('resize', onResize)
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', onMotionChange)
})

let reduce = false
let motionQuery: MediaQueryList | null = null
function onMotionChange(event: MediaQueryListEvent): void {
  stardust?.setReduceMotion(event.matches)
}

onBeforeUnmount(() => {
  stardust?.destroy()
  window.removeEventListener('resize', onResize)
  motionQuery?.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div class="hand-area">
    <div class="hand-title">手牌（{{ rows.length }}/5）</div>
    <div class="hand-list">
      <button
        v-for="row in rows"
        :key="row.card.uid"
        type="button"
        class="card"
        :class="[
          row.def.kind,
          { active: isActive(row.card.uid), disabled: row.disabled },
        ]"
        :style="{ '--hue': row.hueVar }"
        :disabled="row.disabled"
        :aria-label="row.label"
        @click="onClickCard($event, row.card.uid)"
      >
        <span class="hue-bar" aria-hidden="true" />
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
          <span class="cost-badge">{{ row.cost }}</span>
          <span class="lum-dots" aria-hidden="true">
            <i
              v-for="n in 3"
              :key="n"
              class="pip"
              :class="{ filled: n <= row.lum }"
            />
          </span>
        </span>
      </button>
    </div>
    <canvas ref="canvasRef" class="stardust-canvas" aria-hidden="true" />
  </div>
</template>

<style scoped>
/* 手牌区外层为透明容器：不套 .panel，避免与卡牌自身边框形成双框 */
.hand-area {
  position: relative;
  padding: 10px 12px;
  background: transparent;
  border: none;
  box-shadow: none;
  backdrop-filter: none;
  pointer-events: auto;
}
.hand-title {
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 8px;
  letter-spacing: 1px;
}
.hand-list {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 4px 2px 8px;
  scrollbar-width: thin;
  scrollbar-color: rgba(183, 156, 255, 0.35) transparent;
}
.hand-list::-webkit-scrollbar { height: 4px; }
.hand-list::-webkit-scrollbar-thumb {
  background: rgba(183, 156, 255, 0.35);
  border-radius: 999px;
}
.hand-list::-webkit-scrollbar-track { background: transparent; }

.stardust-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 0 132px;
  width: 132px;
  height: 176px;
  padding: 14px 10px 8px;
  border: 1px solid rgba(183, 156, 255, 0.34);
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(26, 36, 78, 0.78), rgba(11, 16, 40, 0.86));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35), 0 0 14px rgba(183, 156, 255, 0.1);
  color: var(--ink);
  text-align: left;
  overflow: hidden;
  transform-origin: center bottom;
  transition: transform 180ms ease-out, border-color 180ms ease-out, box-shadow 180ms ease-out, background 180ms ease-out;
}

.hue-bar {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent 0%, var(--hue) 45%, var(--hue) 55%, transparent 100%);
  opacity: 0.75;
}

.card-name {
  display: block;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.03em;
  color: var(--ink);
  text-shadow: 0 1px 6px rgba(5, 8, 24, 0.7);
}

.ports {
  display: grid;
  grid-template-columns: 22px 22px 22px;
  grid-template-rows: 20px 20px 20px;
  align-content: center;
  justify-content: center;
  margin: 8px 0 6px;
  font-size: 15px;
  line-height: 1;
}
.port {
  font-style: normal;
  text-align: center;
  color: var(--ink-faint);
  opacity: 0.4;
  transition: color var(--ease), opacity var(--ease), text-shadow var(--ease);
}
.port.open {
  color: var(--hue);
  opacity: 1;
  text-shadow: 0 0 8px var(--hue);
}
.port.up { grid-area: 1 / 2; }
.port.left { grid-area: 2 / 1; }
.core {
  grid-area: 2 / 2;
  text-align: center;
  font-size: 13px;
  color: var(--hue);
  opacity: 0.85;
}
.port.right { grid-area: 2 / 3; }
.port.down { grid-area: 3 / 2; }

.spell-glyph {
  display: block;
  margin: 12px 0 6px;
  text-align: center;
  font-size: 40px;
  line-height: 60px;
  color: var(--violet);
  text-shadow: 0 0 18px rgba(183, 156, 255, 0.45);
}

.card-desc {
  display: block;
  font-size: 10px;
  line-height: 1.4;
  color: var(--ink-dim);
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 4px;
}
.cost-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: 1px solid rgba(255, 217, 138, 0.7);
  border-radius: 50%;
  background: rgba(10, 16, 38, 0.92);
  box-shadow: 0 0 10px rgba(255, 217, 138, 0.14);
  color: var(--gold);
  font-size: 12px;
  font-weight: 700;
}
.lum-dots {
  display: inline-flex;
  gap: 5px;
}
.pip {
  width: 8px;
  height: 8px;
  border: 1px solid var(--hue);
  background: transparent;
  transform: rotate(45deg);
}
.pip.filled {
  background: var(--hue);
  box-shadow: 0 0 8px var(--hue);
}

.card:hover:not(.disabled):not(.active) {
  transform: translateY(-10px) scale(1.03);
  border-color: rgba(205, 186, 255, 0.85);
  background: linear-gradient(160deg, rgba(36, 48, 96, 0.86), rgba(16, 22, 52, 0.9));
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45), 0 0 26px rgba(183, 156, 255, 0.4);
  z-index: 3;
}

.card.active {
  border-color: rgba(205, 186, 255, 0.95);
  outline: 1.5px solid var(--gold);
  outline-offset: 1px;
  background: linear-gradient(160deg, rgba(46, 44, 104, 0.9), rgba(18, 20, 54, 0.94));
  box-shadow: 0 6px 26px rgba(0, 0, 0, 0.45), 0 0 30px rgba(183, 156, 255, 0.5);
  animation: card-breathe 1.8s ease-in-out infinite;
  z-index: 2;
}
.card.active:hover {
  transform: translateY(-4px) scale(1.01);
}

@keyframes card-breathe {
  0%, 100% { box-shadow: 0 6px 26px rgba(0, 0, 0, 0.45), 0 0 18px rgba(183, 156, 255, 0.38); }
  50% { box-shadow: 0 6px 26px rgba(0, 0, 0, 0.45), 0 0 36px rgba(183, 156, 255, 0.6); }
}

.card.disabled {
  opacity: 0.32;
  filter: grayscale(0.6);
  cursor: not-allowed;
}
.card.disabled:hover {
  transform: none;
}

.card.spell {
  background: linear-gradient(160deg, rgba(50, 32, 88, 0.78), rgba(16, 13, 40, 0.86));
}
.card.spell:hover:not(.disabled):not(.active) {
  background: linear-gradient(160deg, rgba(66, 42, 112, 0.86), rgba(22, 16, 52, 0.9));
}

@media (max-width: 640px) {
  .hand-list { gap: 10px; }
  .card {
    flex-basis: 112px;
    width: 112px;
    height: 150px;
    padding: 12px 8px 6px;
  }
  .card-name { font-size: 14px; }
  .ports {
    grid-template-columns: 20px 20px 20px;
    grid-template-rows: 18px 18px 18px;
    margin: 6px 0 4px;
    font-size: 13px;
  }
  .spell-glyph {
    margin: 8px 0 4px;
    font-size: 32px;
    line-height: 54px;
  }
  .card-desc {
    font-size: 9px;
    line-height: 1.3;
  }
  .cost-badge { width: 22px; height: 22px; font-size: 12px; }
  .pip { width: 7px; height: 7px; }
}

@media (prefers-reduced-motion: reduce) {
  .card { transition: border-color 120ms linear, background 120ms linear; }
  .card:hover:not(.disabled):not(.active) { transform: none; }
  .card.active { animation: none; }
  .card.active:hover { transform: none; }
  .port { transition: none; }
}
</style>
