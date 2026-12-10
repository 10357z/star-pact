import type { GameState } from '../core/types'

const SAVE_KEY = 'star-pact.save.v1'
const PROGRESS_KEY = 'star-pact.progress.v1'
const SETTINGS_KEY = 'star-pact.settings.v1'
const TUTORIAL_KEY = 'star-pact.tutorial.v1'
const SAVE_VERSION = 1

export interface Progress {
  unlocked: string[]
  best: Record<string, number>
}

export interface Settings {
  quality: 'high' | 'low'
  sound: boolean
}

interface SaveFile {
  readonly version: number
  readonly state: GameState
  readonly savedAt: number
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? null : (JSON.parse(raw) as T)
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 隐私模式或存储配额不足时静默降级为「不存档」，游戏仍可正常试玩。
  }
}

export function saveGame(state: GameState): void {
  const file: SaveFile = { version: SAVE_VERSION, state, savedAt: Date.now() }
  writeJson(SAVE_KEY, file)
}

export function loadGame(): GameState | null {
  const file = readJson<SaveFile>(SAVE_KEY)
  if (file === null || file.version !== SAVE_VERSION) return null
  const state = file.state
  if (state === null || typeof state !== 'object') return null
  if (!Array.isArray(state.board) || state.player === undefined || state.ai === undefined) return null
  return state
}

export function hasSave(): boolean {
  return loadGame() !== null
}

export function clearSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY)
  } catch {
    // 同上，静默降级
  }
}

export function defaultProgress(): Progress {
  return { unlocked: ['level-1'], best: {} }
}

export function loadProgress(): Progress {
  const saved = readJson<Progress>(PROGRESS_KEY)
  if (saved === null || !Array.isArray(saved.unlocked)) return defaultProgress()
  if (!saved.unlocked.includes('level-1')) saved.unlocked.push('level-1')
  if (saved.best === null || typeof saved.best !== 'object') saved.best = {}
  return saved
}

export function saveProgress(progress: Progress): void {
  writeJson(PROGRESS_KEY, progress)
}

export function defaultSettings(): Settings {
  return { quality: 'high', sound: true }
}

export function loadSettings(): Settings {
  const saved = readJson<Settings>(SETTINGS_KEY)
  if (saved === null) return defaultSettings()
  return {
    quality: saved.quality === 'low' ? 'low' : 'high',
    sound: saved.sound !== false,
  }
}

export function saveSettings(settings: Settings): void {
  writeJson(SETTINGS_KEY, settings)
}

/** 新手引导是否已完成（与设置分离，重置进度时可独立处理）。 */
export function isTutorialDone(): boolean {
  return readJson<{ done: boolean }>(TUTORIAL_KEY)?.done === true
}

export function setTutorialDone(): void {
  writeJson(TUTORIAL_KEY, { done: true })
}

export function clearTutorialDone(): void {
  try {
    localStorage.removeItem(TUTORIAL_KEY)
  } catch {
    // 存储不可用时静默降级
  }
}
