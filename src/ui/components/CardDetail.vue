<script setup lang="ts">
/**
 * v1.8 卡牌详情弹窗：纯表现层，只读传入的卡牌定义与手牌 rect。
 * 桌面 hover / 移动端长按由 HandArea 驱动；玻璃拟态，位置跟随卡牌并夹在视口内。
 */
import { computed } from 'vue'
import type { CardDef, Hue, PortMap } from '../../core/types'

interface Anchor {
  readonly left: number
  readonly top: number
  readonly width: number
  readonly height: number
}
const props = defineProps<{
  def: CardDef
  anchor: Anchor
  hueVar: string
  hue: Hue
}>()

const HUE_LABEL: Readonly<Record<Hue, string>> = { dawn: '曦光', tide: '潮汐', shade: '幽影' }
const HUE_SIGIL: Readonly<Record<Hue, string>> = { dawn: '☀', tide: '≋', shade: '☾' }
const SPELL_NOTE: Readonly<Record<string, string>> = {
  refract: '将一枚己方星的色相改为另一种，重算连通收益。',
  pull: '将一枚己方星滑到相邻空格，立即结算相邻连通块。',
  flare: '己方星光度 +1（上限 3），提升后续连通计分。',
  seal: '封锁一个空格 2 个玩家回合，双方均不可落子。',
  bridge: '开启己方一枚星的一条闭合接口，补全连通。',
}

const isStar = computed(() => props.def.kind === 'star')
const starDef = computed(() => (props.def.kind === 'star' ? props.def : null))
const spellDef = computed(() => (props.def.kind === 'spell' ? props.def : null))
const typeName = computed(() => (isStar.value ? `${HUE_LABEL[props.hue]}星卡` : '星术'))
const cost = computed(() => (isStar.value ? starDef.value?.lum ?? 0 : spellDef.value?.cost ?? 0))
const ports = computed<PortMap | null>(() => starDef.value?.ports ?? null)
const effectNote = computed(() => {
  const star = starDef.value
  if (star !== null) return `光度 ${star.lum}：连通块计分 = 光度 ×(块大小+1)；同色连通收益翻倍。`
  const spell = spellDef.value
  return spell === null ? '' : SPELL_NOTE[spell.spell] ?? spell.desc
})

/** 弹窗定位：水平居中夹在视口内；优先显示在卡牌上方，空间不足则落到下方。 */
const POPUP_W = 268
const style = computed<Record<string, string>>(() => {
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth
  const vh = typeof window === 'undefined' ? 720 : window.innerHeight
  const centerX = props.anchor.left + props.anchor.width / 2
  const left = Math.min(Math.max(12, centerX - POPUP_W / 2), Math.max(12, vw - POPUP_W - 12))
  const above = props.anchor.top > 250
  const top = above ? props.anchor.top - 12 : props.anchor.top + props.anchor.height + 12
  const transform = above ? 'translateY(-100%)' : 'none'
  // 极端矮屏再夹一次，避免弹窗越出下缘
  const safeTop = Math.min(Math.max(12, top), vh - 12)
  return { left: `${left}px`, top: `${safeTop}px`, transform, '--hue': props.hueVar }
})
</script>

<template>
  <Teleport to="body">
    <div class="card-detail" :style="style" role="tooltip">
      <div class="detail-edge" aria-hidden="true" />
      <div class="detail-inner">
        <div class="detail-head">
          <span class="detail-sigil" aria-hidden="true">{{ isStar ? HUE_SIGIL[hue] : '✧' }}</span>
          <div class="detail-title">
            <strong class="detail-name">{{ def.name }}</strong>
            <span class="detail-type">{{ typeName }}</span>
          </div>
          <span class="detail-cost"><i>{{ cost }}</i><small>星尘</small></span>
        </div>

        <div v-if="ports !== null" class="detail-ports" aria-label="接口方向">
          <span class="ports-caption">接口方向</span>
          <span class="port-grid">
            <i class="p up" :class="{ open: ports.up }">↑</i>
            <i class="p left" :class="{ open: ports.left }">←</i>
            <i class="p core">✦</i>
            <i class="p right" :class="{ open: ports.right }">→</i>
            <i class="p down" :class="{ open: ports.down }">↓</i>
          </span>
          <span class="ports-summary">{{ [ports.up && '上', ports.right && '右', ports.down && '下', ports.left && '左'].filter(Boolean).join('·') || '全闭' }}</span>
        </div>
        <div v-else class="detail-spell-tag">星术 · 本回合限一次</div>

        <p class="detail-desc">{{ def.desc }}</p>
        <p class="detail-effect">{{ effectNote }}</p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.card-detail {
  position: fixed;
  z-index: 95;
  width: 268px;
  pointer-events: none;
  animation: detail-in 180ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.detail-edge {
  position: absolute;
  inset: 0;
  border-radius: 14px;
  background: linear-gradient(155deg, color-mix(in srgb, var(--hue) 70%, #b79cff), rgba(183, 156, 255, 0.35) 55%, color-mix(in srgb, var(--hue) 60%, #b79cff));
  box-shadow: 0 0 22px color-mix(in srgb, var(--hue) 35%, transparent), 0 16px 40px rgba(0, 0, 0, 0.55);
  opacity: 0.75;
}
.detail-inner {
  position: relative;
  margin: 1px;
  padding: 13px 14px 12px;
  border-radius: 13px;
  /* v4.0 玻璃拟态统一：半透明深蓝紫 + 背景模糊 */
  background:
    radial-gradient(circle at 20% 0%, color-mix(in srgb, var(--hue) 12%, transparent), transparent 60%),
    var(--glass-deep-bg);
  border: 1px solid color-mix(in srgb, var(--hue) 42%, var(--glass-deep-border));
  backdrop-filter: blur(var(--glass-deep-blur));
  -webkit-backdrop-filter: blur(var(--glass-deep-blur));
  box-shadow: var(--glass-deep-glow);
}
.detail-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(183, 156, 255, 0.2);
}
.detail-sigil {
  flex: 0 0 30px;
  text-align: center;
  font-size: 24px;
  line-height: 1;
  color: var(--hue);
  text-shadow: 0 0 10px var(--hue), 0 0 22px color-mix(in srgb, var(--hue) 60%, transparent);
}
.detail-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
}
.detail-name {
  font-family: var(--font-title-serif);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ink);
}
.detail-type {
  font-size: 10px;
  letter-spacing: 1.5px;
  color: var(--hue);
  opacity: 0.9;
}
.detail-cost {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 0 0 34px;
}
.detail-cost i {
  font-style: normal;
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
  color: var(--gold);
  text-shadow: 0 0 10px rgba(255, 217, 138, 0.5);
}
.detail-cost small {
  font-size: 8px;
  letter-spacing: 1px;
  color: var(--ink-faint);
}
.detail-ports {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}
.ports-caption {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--ink-dim);
  white-space: nowrap;
}
.port-grid {
  display: grid;
  grid-template-columns: 16px 16px 16px;
  grid-template-rows: 15px 15px 15px;
  font-size: 12px;
  line-height: 1;
}
.p {
  font-style: normal;
  text-align: center;
  color: var(--ink-faint);
  opacity: 0.3;
}
.p.open {
  color: var(--hue);
  opacity: 1;
  text-shadow: 0 0 8px var(--hue);
}
.up { grid-area: 1 / 2; }
.left { grid-area: 2 / 1; }
.core { grid-area: 2 / 2; color: var(--hue); opacity: 0.85; }
.right { grid-area: 2 / 3; }
.down { grid-area: 3 / 2; }
.ports-summary {
  margin-left: auto;
  font-size: 10px;
  color: var(--hue);
  opacity: 0.85;
}
.detail-spell-tag {
  margin-top: 10px;
  display: inline-block;
  padding: 3px 9px;
  border: 1px solid rgba(183, 156, 255, 0.35);
  border-radius: var(--r-pill);
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--violet);
}
.detail-desc {
  margin: 11px 0 0;
  font-size: 11px;
  line-height: 1.5;
  color: var(--ink-subtitle);
}
.detail-effect {
  margin: 7px 0 0;
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(183, 156, 255, 0.08);
  border-left: 2px solid var(--hue);
  font-size: 10px;
  line-height: 1.5;
  color: var(--ink-dim);
}
@keyframes detail-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .card-detail { animation: none; }
}
</style>
