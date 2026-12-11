/**
 * v2.0 合成音效系统：AudioContext 振荡器 + 增益包络，纯合成、零音频文件。
 * 只读 enabled 开关（由 App 层根据 store.settings.sound 同步），不写 store、不碰 core 判定。
 */
export type SfxKind = 'click' | 'select' | 'place' | 'spell' | 'task' | 'win' | 'lose' | 'invalid'

type AudioCtor = new () => AudioContext

let ctx: AudioContext | null = null
let master: GainNode | null = null
let enabled = true
let unlockInstalled = false

function ctxCtor(): AudioCtor | null {
  if (typeof window === 'undefined') return null
  const g = globalThis as typeof globalThis & {
    AudioContext?: AudioCtor
    webkitAudioContext?: AudioCtor
  }
  return g.AudioContext ?? g.webkitAudioContext ?? null
}

function createGraph(): AudioContext | null {
  if (ctx !== null) return ctx
  const Ctor = ctxCtor()
  if (Ctor === null) return null
  try {
    ctx = new Ctor()
    master = ctx.createGain()
    master.gain.value = 0.42
    master.connect(ctx.destination)
    return ctx
  } catch {
    return null
  }
}

function ensure(): AudioContext | null {
  if (!enabled) return null
  const ac = createGraph()
  if (ac === null) return null
  if (ac.state === 'suspended') void ac.resume().catch(() => {})
  return ac
}

/** 首次用户手势后解锁 AudioContext（浏览器自动播放策略），注册一次即自动移除。 */
export function installUnlock(): void {
  if (unlockInstalled || typeof document === 'undefined') return
  unlockInstalled = true
  const unlock = (): void => {
    const ac = createGraph()
    if (ac !== null && ac.state === 'suspended') void ac.resume().catch(() => {})
    document.removeEventListener('pointerdown', unlock, true)
    document.removeEventListener('keydown', unlock, true)
  }
  document.addEventListener('pointerdown', unlock, true)
  document.addEventListener('keydown', unlock, true)
}

/** 由 App 层根据 store.settings.sound 同步：false 时全部静默。 */
export function setEnabled(value: boolean): void {
  enabled = value
}

interface Tone {
  readonly freq: number
  readonly to?: number
  readonly start: number
  readonly dur: number
  readonly type?: OscillatorType
  readonly gain?: number
  readonly attack?: number
}

function emit(ac: AudioContext, out: GainNode, tones: readonly Tone[]): void {
  const now = ac.currentTime
  for (const tone of tones) {
    const osc = ac.createOscillator()
    const env = ac.createGain()
    osc.type = tone.type ?? 'sine'
    const t0 = now + tone.start
    osc.frequency.setValueAtTime(tone.freq, t0)
    if (tone.to !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, tone.to), t0 + tone.dur)
    }
    const peak = tone.gain ?? 0.12
    const atk = tone.attack ?? 0.006
    env.gain.setValueAtTime(0.0001, t0)
    env.gain.exponentialRampToValueAtTime(peak, t0 + atk)
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + tone.dur)
    osc.connect(env)
    env.connect(out)
    osc.start(t0)
    osc.stop(t0 + tone.dur + 0.02)
  }
}

/** 全部音效 ≤ 300ms。 */
const RECIPES: Readonly<Record<SfxKind, readonly Tone[]>> = {
  click: [{ freq: 1500, to: 2200, start: 0, dur: 0.06, type: 'triangle', gain: 0.1 }],
  // v4.0 无效点击：短促下行方波，明显但不刺耳。
  invalid: [
    { freq: 240, to: 150, start: 0, dur: 0.1, type: 'square', gain: 0.05 },
  ],
  select: [
    { freq: 523, start: 0, dur: 0.09, type: 'sine', gain: 0.1 },
    { freq: 784, start: 0.07, dur: 0.12, type: 'sine', gain: 0.09 },
  ],
  place: [
    { freq: 190, to: 120, start: 0, dur: 0.24, type: 'sine', gain: 0.17 },
    { freq: 380, start: 0, dur: 0.18, type: 'sine', gain: 0.05 },
  ],
  spell: [{ freq: 420, to: 1180, start: 0, dur: 0.22, type: 'triangle', gain: 0.1 }],
  task: [
    { freq: 659, start: 0, dur: 0.1, type: 'sine', gain: 0.1 },
    { freq: 880, start: 0.07, dur: 0.1, type: 'sine', gain: 0.1 },
    { freq: 1318, start: 0.14, dur: 0.12, type: 'sine', gain: 0.09 },
  ],
  win: [
    { freq: 523, start: 0, dur: 0.11, type: 'triangle', gain: 0.1 },
    { freq: 659, start: 0.06, dur: 0.11, type: 'triangle', gain: 0.1 },
    { freq: 784, start: 0.12, dur: 0.11, type: 'triangle', gain: 0.1 },
    { freq: 1047, start: 0.18, dur: 0.12, type: 'triangle', gain: 0.1 },
  ],
  lose: [
    { freq: 392, start: 0, dur: 0.13, type: 'sine', gain: 0.11 },
    { freq: 330, start: 0.08, dur: 0.13, type: 'sine', gain: 0.1 },
    { freq: 262, start: 0.16, dur: 0.13, type: 'sine', gain: 0.1 },
  ],
}

export function play(kind: SfxKind): void {
  const ac = ensure()
  if (ac === null || master === null) return
  emit(ac, master, RECIPES[kind])
}
