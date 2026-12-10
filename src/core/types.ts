/** 全局纯类型定义：core / ai / data / render / state 共用，禁止依赖 three 与 vue。 */

export type Faction = 'player' | 'ai'
export type Hue = 'dawn' | 'tide' | 'shade'
export type Edge = 'up' | 'right' | 'down' | 'left'
export type PortMap = { up: boolean; right: boolean; down: boolean; left: boolean }

/** v3.1 星卡被动：落子时若满足条件自动触发，无需额外行动。 */
export type PassiveType = 'linkDraw' | 'extendReach'

export interface StarCardDef {
  readonly kind: 'star'
  readonly id: string
  readonly name: string
  readonly hue: Hue
  readonly lum: number
  readonly ports: PortMap
  readonly desc: string
  /** 可选被动：linkDraw=连通成型时抽 1 张；extendReach=落子额外开启一条接口。 */
  readonly passive?: PassiveType
  /** 被动激活费用（星尘），未标注则无被动。 */
  readonly passiveCost?: number
}

export type SpellType = 'refract' | 'pull' | 'flare' | 'seal' | 'bridge'
  | 'extend' | 'gravity' | 'cut' | 'draw'

export interface SpellCardDef {
  readonly kind: 'spell'
  readonly id: string
  readonly name: string
  readonly spell: SpellType
  readonly cost: number
  readonly desc: string
}

export type CardDef = StarCardDef | SpellCardDef

export interface CardInstance {
  readonly uid: string
  readonly defId: string
  /** v3.1：手牌中该卡的被动是否已花星尘激活（旧存档缺省 false）。 */
  passiveActive?: boolean
}

export interface PlacedStar {
  readonly uid: string
  readonly defId: string
  readonly faction: Faction
  readonly row: number
  readonly col: number
  hue: Hue
  lum: number
  ports: PortMap
  /** 该枚星卡的被动是否已用星尘激活（v3.1，旧存档缺省为 false）。 */
  passiveActive?: boolean
}

export interface BoardCell {
  star: PlacedStar | null
  /** 封锁持续到该玩家回合（不含）：turn < sealedUntilPlayerTurn 时不可放置。 */
  sealedUntilPlayerTurn: number
}

export interface PlayerState {
  readonly faction: Faction
  dust: number
  deck: CardInstance[]
  hand: CardInstance[]
  discard: CardInstance[]
  resonance2: number
  tasks: string[]
  completed: string[]
}

export interface Coord {
  readonly row: number
  readonly col: number
}

export interface SpellTarget extends Coord {
  readonly edge?: Edge
  readonly hue?: Hue
}

export type ActionType = 'place' | 'spell' | 'swap' | 'seal' | 'storm'

export interface ActionRecord {
  readonly turn: number
  readonly faction: Faction
  readonly type: ActionType
  readonly detail: string
  readonly delta2: number
}

export type Phase = 'player' | 'ai' | 'over'

export interface LevelConfig {
  readonly id: string
  readonly name: string
  readonly size: number
  readonly aiKind: 'greedy' | 'lookahead' | 'sim' | 'defensive' | 'aggressive' | 'disruptor'
  readonly turnLimit: number
  readonly taskCount: number
  readonly initialSeals: readonly Coord[]
  readonly stormEvery: number
  readonly desc: string
}

export interface GameState {
  seed: number
  rngCursor: number
  levelId: string
  size: number
  taskCount: number
  turnLimit: number
  stormEvery: number
  board: BoardCell[][]
  player: PlayerState
  ai: PlayerState
  turn: number
  phase: Phase
  mainUsed: boolean
  spellUsed: boolean
  swapUsed: boolean
  winner: Faction | 'draw' | null
  reason: string
  log: ActionRecord[]
}

export interface ActionResult {
  readonly ok: boolean
  readonly reason: string
  readonly delta2: number
}

export interface AiPlan {
  readonly placeUid: string | null
  readonly placeCoord: Coord | null
  readonly spellUid: string | null
  readonly spellTarget: SpellTarget | null
  readonly swapUid: string | null
}
