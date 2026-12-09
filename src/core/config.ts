/**
 * 所有可调数值集中于此，便于课程作业演示时现场调参。
 * 渲染层与逻辑层均只读取该常量，不各自硬编码。
 */
export const CONFIG = {
  dust: {
    start: 3,
    perTurn: 2,
    max: 8,
  },
  hand: {
    max: 5,
  },
  score: {
    /** score2 = Σlum × (n + 1) × (全同色 ? sameHueMultiplier : 1) */
    sameHueMultiplier: 2,
    /** 显示时 score2 / scale */
    displayScale: 2,
    floor: 0,
  },
  seal: {
    turns: 2,
  },
  particles: {
    burstPerPlace: 28,
    maxAlive: 240,
    lifetimeMs: 780,
  },
  shaders: {
    /** 与 starfield.frag 中的 const int FBM_OCTAVES 保持一致。 */
    fbmOctaves: 5,
    flowSpeed: 0.7,
  },
  tween: {
    flipMs: 420,
    placeMs: 320,
  },
  ai: {
    lookaheadSamples: 8,
    simTopK: 5,
    simNoise: 0.35,
    taskWeight: 3,
  },
} as const
