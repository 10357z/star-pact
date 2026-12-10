import type { CardDef, SpellCardDef, StarCardDef } from '../core/types'

/**
 * 星卡 14 张：开边总数 31 / 14 ≈ 2.21；四面全闭仅 1 张（≤2）。
 * 色相分布 dawn 5 / tide 5 / shade 4；光度 1~3 混合。
 */
const STAR_CARDS: readonly StarCardDef[] = [
  { kind: 'star', id: 's-dawn-a', name: '曦光·启明', hue: 'dawn', lum: 2, ports: { up: true, right: true, down: true, left: false }, desc: '三向接口，适合做主轴。可花 2 星尘激活被动「延展」。', passive: 'extendReach', passiveCost: 2 },
  { kind: 'star', id: 's-dawn-b', name: '曦光·折辉', hue: 'dawn', lum: 1, ports: { up: false, right: true, down: true, left: false }, desc: '低费连接点。' },
  { kind: 'star', id: 's-dawn-c', name: '曦光·穹顶', hue: 'dawn', lum: 3, ports: { up: true, right: false, down: true, left: true }, desc: '高光度三向枢纽。' },
  { kind: 'star', id: 's-dawn-d', name: '曦光·侧向', hue: 'dawn', lum: 2, ports: { up: true, right: false, down: false, left: true }, desc: '沿横向延展。' },
  { kind: 'star', id: 's-dawn-e', name: '曦光·双生', hue: 'dawn', lum: 1, ports: { up: false, right: true, down: false, left: true }, desc: '便宜的横向桥。' },
  { kind: 'star', id: 's-tide-a', name: '潮汐·回流', hue: 'tide', lum: 2, ports: { up: false, right: true, down: true, left: true }, desc: '三向接口，适合做环。可花 2 星尘激活被动「连抽」。', passive: 'linkDraw', passiveCost: 2 },
  { kind: 'star', id: 's-tide-b', name: '潮汐·涌动', hue: 'tide', lum: 1, ports: { up: true, right: false, down: true, left: false }, desc: '纵向连接。' },
  { kind: 'star', id: 's-tide-c', name: '潮汐·深蓝', hue: 'tide', lum: 3, ports: { up: false, right: true, down: true, left: true }, desc: '高光度三向星。' },
  { kind: 'star', id: 's-tide-d', name: '潮汐·斜坡', hue: 'tide', lum: 2, ports: { up: true, right: true, down: false, left: false }, desc: '向右上延伸。' },
  { kind: 'star', id: 's-tide-e', name: '潮汐·余波', hue: 'tide', lum: 1, ports: { up: false, right: false, down: true, left: true }, desc: '低费角落星。' },
  { kind: 'star', id: 's-shade-a', name: '幽影·斜切', hue: 'shade', lum: 3, ports: { up: true, right: true, down: false, left: false }, desc: '高光度拐角。' },
  { kind: 'star', id: 's-shade-b', name: '幽影·夜幕', hue: 'shade', lum: 2, ports: { up: true, right: false, down: true, left: true }, desc: '三向接口。' },
  { kind: 'star', id: 's-shade-c', name: '幽影·回响', hue: 'shade', lum: 1, ports: { up: false, right: true, down: false, left: true }, desc: '横向串联。' },
  { kind: 'star', id: 's-shade-void', name: '幽影·孤星', hue: 'shade', lum: 1, ports: { up: false, right: false, down: false, left: false }, desc: '四面闭合，仅用于占位与任务凑数。' },
]

/** 星术 6 张，费用严格按 GDD 2.2 表。 */
const SPELL_CARDS: readonly SpellCardDef[] = [
  { kind: 'spell', id: 'sp-refract-a', name: '折射', spell: 'refract', cost: 2, desc: '将一枚己方星的色相改为另一种。' },
  { kind: 'spell', id: 'sp-pull-a', name: '牵引', spell: 'pull', cost: 2, desc: '将一枚己方星滑到相邻空格，立即结算收益。' },
  { kind: 'spell', id: 'sp-flare-a', name: '辉耀', spell: 'flare', cost: 3, desc: '己方星光度 +1（上限 3）。' },
  { kind: 'spell', id: 'sp-seal-a', name: '封锁', spell: 'seal', cost: 3, desc: '封锁空格 2 个玩家回合，双方均不可用。' },
  { kind: 'spell', id: 'sp-bridge-a', name: '星桥', spell: 'bridge', cost: 4, desc: '开启己方星的一条闭合接口。' },
  { kind: 'spell', id: 'sp-refract-b', name: '折射·回流', spell: 'refract', cost: 2, desc: '将一枚己方星的色相改为另一种（第二张）。' },
  // v3.1 新增辅助/干扰法术
  { kind: 'spell', id: 'sp-extend-a', name: '延伸星轨', spell: 'extend', cost: 2, desc: '开启一枚己方星的一条闭合接口，延展连通。' },
  { kind: 'spell', id: 'sp-gravity-a', name: '引力加成', spell: 'gravity', cost: 3, desc: '一枚己方星所在的 ≥2 连通块，全体光度 +1（上限 3）。' },
  { kind: 'spell', id: 'sp-cut-a', name: '断轨', spell: 'cut', cost: 3, desc: '关闭一枚敌方星的一条接口，切断其连线（纯干扰，不掉分）。' },
  { kind: 'spell', id: 'sp-draw-a', name: '连通抽牌', spell: 'draw', cost: 2, desc: '指定一枚处于 ≥2 连通块的己方星，抽 1 张牌。' },
]

export const CARD_DEFS: readonly CardDef[] = [...STAR_CARDS, ...SPELL_CARDS]

const CARD_MAP: Map<string, CardDef> = new Map(CARD_DEFS.map((def) => [def.id, def]))

export function getCardDef(defId: string): CardDef | null {
  return CARD_MAP.get(defId) ?? null
}

export function isStarDef(def: CardDef): def is StarCardDef {
  return def.kind === 'star'
}
