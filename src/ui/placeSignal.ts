/**
 * 纯表现层的落子揭示信号：协调「飞卡 → 星环 → 星体生成」的时序。
 * 不参与任何规则判定，不写入 store，仅记录玩家落子对应的星体 uid 应被揭示的时刻。
 */
let pendingUid: string | null = null
let revealAt = 0

/** FeedbackLayer 在判定玩家落子合法后同步调用，标记该星体在 delayMs 之后才显现。 */
export function markPlayerPlace(uid: string, delayMs: number): void {
  pendingUid = uid
  revealAt = performance.now() + delayMs
}

/** StarTokens 检测到新星体时消费信号，返回还需等待的毫秒数；非玩家落子返回 0。 */
export function revealDelayFor(uid: string): number {
  if (pendingUid === uid) {
    const remain = revealAt - performance.now()
    pendingUid = null
    return Math.max(0, remain)
  }
  return 0
}

/** 取消尚未消费的信号（换关、取消等）。 */
export function clearPlaceSignal(): void {
  pendingUid = null
  revealAt = 0
}
