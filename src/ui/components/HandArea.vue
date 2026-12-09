<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'
import { getCardDef } from '../../data/cards'
import { legalSpellTargets } from '../../core/rules'
import type { CardDef, CardInstance, Hue, PortMap } from '../../core/types'

interface HandRow {
  readonly card: CardInstance
  readonly def: CardDef
  readonly disabled: boolean
  readonly label: string
  /** 展示层派生字段，仅用于配色与图示，不参与任何规则计算 */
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
        @click="store.selectCard(row.card.uid)"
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
  </div>
</template>

<style scoped>
/* 手牌区外层为透明容器：不套 .panel，避免与卡牌自身边框形成双框 */
.hand-area {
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
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 0 132px;
  width: 132px;
  height: 176px;
  padding: 14px 10px 8px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-md);
  background: linear-gradient(160deg, rgba(28, 42, 86, 0.95), rgba(10, 16, 38, 0.95));
  color: var(--ink);
  text-align: left;
  overflow: hidden;
  transform-origin: center bottom;
  transition: transform var(--ease), border-color var(--ease), box-shadow var(--ease);
}

.hue-bar {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background: var(--hue);
}

.card-name {
  display: block;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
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
  line-height: 1.35;
  color: var(--muted);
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
  border: 1px solid var(--gold);
  border-radius: 50%;
  background: rgba(10, 16, 38, 0.92);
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
  transform: translateY(-8px) scale(1.03);
  border-color: var(--hue);
  box-shadow: 0 0 22px var(--hue);
}

.card.active {
  border-color: var(--hue);
  outline: 1.5px solid var(--gold);
  outline-offset: 1px;
  box-shadow: 0 0 22px var(--hue);
  animation: card-breathe 1.8s ease-in-out infinite;
  z-index: 2;
}
.card.active:hover {
  transform: none;
}

@keyframes card-breathe {
  0%, 100% { box-shadow: 0 0 14px var(--hue); }
  50% { box-shadow: 0 0 30px var(--hue); }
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
  clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%);
  background: linear-gradient(160deg, rgba(58, 32, 86, 0.95), rgba(14, 12, 34, 0.95));
}

@media (max-width: 640px) {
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
</style>
