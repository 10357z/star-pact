import type { LevelConfig } from '../core/types'

/** 关卡 2 的初始封锁格与关卡 3 的星尘暴均来自 GDD 第 5 章。 */
export const LEVELS: readonly LevelConfig[] = [
  {
    id: 'level-1',
    name: '观星初阶',
    size: 4,
    aiKind: 'greedy',
    turnLimit: 12,
    taskCount: 2,
    initialSeals: [],
    stormEvery: 0,
    desc: '4×4 教学星盘，贪心 AI。先完成 2 个星契即可获胜。',
  },
  {
    id: 'level-2',
    name: '潮汐回廊',
    size: 5,
    aiKind: 'lookahead',
    turnLimit: 16,
    taskCount: 3,
    initialSeals: [{ row: 1, col: 1 }, { row: 3, col: 3 }],
    stormEvery: 0,
    desc: '5×5 星盘，两处封锁格，AI 会做一步预判。',
  },
  {
    id: 'level-3',
    name: '日蚀之境',
    size: 5,
    aiKind: 'sim',
    turnLimit: 14,
    taskCount: 3,
    initialSeals: [],
    stormEvery: 3,
    desc: '每 3 个玩家回合触发星尘暴，随机改写一格色相；AI 使用加权随机模拟。',
  },
]

export function getLevel(id: string): LevelConfig | null {
  return LEVELS.find((level) => level.id === id) ?? null
}
