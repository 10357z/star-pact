<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../../state/store'
import { getCardDef } from '../../data/cards'
import { legalSpellTargets } from '../../core/rules'
import type { CardDef, CardInstance } from '../../core/types'

interface HandRow {
  readonly card: CardInstance
  readonly def: CardDef
  readonly disabled: boolean
  readonly label: string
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
    })
  }
  return result
})

function isActive(uid: string): boolean {
  return store.selectedUid === uid || store.pendingSpellUid === uid
}
</script>

<template>
  <div class="hand-area panel">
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
        :disabled="row.disabled"
        @click="store.selectCard(row.card.uid)"
      >
        <span class="card-name">{{ row.def.name }}</span>
        <span class="card-label">{{ row.label }}</span>
        <span class="card-desc">{{ row.def.desc }}</span>
        <span v-if="row.def.kind === 'star'" class="card-hue">{{ row.def.hue }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.hand-area {
  padding: 10px 14px 12px;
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
  flex: 0 0 128px;
  min-height: 108px;
  padding: 10px;
  border: 1px solid rgba(150, 180, 255, 0.28);
  border-radius: 10px;
  background: linear-gradient(160deg, rgba(28, 42, 86, 0.95), rgba(10, 16, 38, 0.95));
  color: var(--ink);
  text-align: left;
  transition: transform 140ms ease, border-color 140ms ease;
}
.card:hover:not(.disabled) {
  transform: translateY(-6px);
  border-color: var(--cyan);
}
.card.active {
  border-color: var(--gold);
  box-shadow: 0 0 18px rgba(255, 217, 138, 0.28);
}
.card.disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.card.spell {
  background: linear-gradient(160deg, rgba(58, 32, 86, 0.95), rgba(14, 12, 34, 0.95));
}
.card-name {
  display: block;
  font-size: 13px;
  font-weight: 600;
}
.card-label {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  color: var(--gold);
}
.card-desc {
  display: block;
  margin-top: 6px;
  font-size: 10px;
  line-height: 1.35;
  color: var(--muted);
}
.card-hue {
  position: absolute;
  right: 8px;
  bottom: 7px;
  font-size: 9px;
  color: var(--cyan);
}
</style>
