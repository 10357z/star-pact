/**
 * UI 层星尘扩散粒子：主菜单 / 手牌点击 / 落子成功共用的视觉反馈。
 * 纯表现层，不依赖 core / render，不参与任何规则计算。
 */
interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  r: number
  color: string
}

export interface StardustHandle {
  /** color 为 RGB 分量字符串，如 '190, 170, 255'；count 控制粒子数。 */
  burst(x: number, y: number, color?: string, count?: number): void
  resize(): void
  setReduceMotion(value: boolean): void
  destroy(): void
}

export function createStardustLayer(canvas: HTMLCanvasElement): StardustHandle {
  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let sparks: Spark[] = []
  let rafId = 0
  let reduceMotion = false

  function resize(): void {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = rect.width
    height = rect.height
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    if (ctx !== null) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function burst(x: number, y: number, color = '190, 170, 255', count = 26): void {
    if (reduceMotion || ctx === null) return
    // 移动端降低粒子数量，避免密集落子时掉帧。
    const total = window.innerWidth < 640 ? Math.max(6, Math.round(count * 0.55)) : count
    for (let i = 0; i < total; i += 1) {
      const angle = (Math.PI * 2 * i) / total + Math.random() * 0.3
      const speed = Math.random() * 1.6 + 0.6
      const life = Math.floor(Math.random() * 24 + 30)
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        maxLife: life,
        r: Math.random() * 1.6 + 0.6,
        color,
      })
    }
  }

  function draw(): void {
    if (ctx === null) return
    ctx.clearRect(0, 0, width, height)
    if (sparks.length === 0) return
    const survivors: Spark[] = []
    for (const spark of sparks) {
      spark.x += spark.vx
      spark.y += spark.vy
      spark.vx *= 0.97
      spark.vy *= 0.97
      spark.life -= 1
      if (spark.life <= 0) continue
      const alpha = spark.life / spark.maxLife
      ctx.beginPath()
      ctx.arc(spark.x, spark.y, spark.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${spark.color}, ${(alpha * 0.85).toFixed(3)})`
      ctx.fill()
      survivors.push(spark)
    }
    sparks = survivors
  }

  function frame(): void {
    draw()
    rafId = window.requestAnimationFrame(frame)
  }

  resize()
  if (!reduceMotion) rafId = window.requestAnimationFrame(frame)

  return {
    burst,
    resize,
    setReduceMotion(value: boolean): void {
      reduceMotion = value
      if (reduceMotion) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
        sparks = []
        if (ctx !== null) ctx.clearRect(0, 0, width, height)
      } else if (rafId === 0) {
        rafId = window.requestAnimationFrame(frame)
      }
    },
    destroy(): void {
      window.cancelAnimationFrame(rafId)
      sparks = []
    },
  }
}
