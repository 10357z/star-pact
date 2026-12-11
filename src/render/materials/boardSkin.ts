import * as THREE from 'three'

/**
 * 棋盘「黑铁暗金符文战场」程序化纹理。
 * 全部用 Canvas 生成，不引入任何图片依赖；只负责材质外观，不参与拾取/规则/状态。
 */

type Rand = () => number

/** 外框纹理中心挖空占比（单边）；board3d 据此把边框对准格子外沿。 */
export const FRAME_INSET = 0.078

/** 固定种子伪随机，保证每次生成的纹理一致（否则每次 rebuild 纹理会跳动）。 */
function seeded(seed: number): Rand {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function canvas(size: number): { cv: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const cv = document.createElement('canvas')
  cv.width = size
  cv.height = size
  const ctx = cv.getContext('2d')
  if (ctx === null) throw new Error('boardSkin: 2D context unavailable')
  return { cv, ctx }
}

function finalize(cv: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(cv)
  const anyTex = tex as unknown as { colorSpace?: string }
  const anyThree = THREE as unknown as { SRGBColorSpace?: string }
  if (anyThree.SRGBColorSpace !== undefined && 'colorSpace' in anyTex) {
    anyTex.colorSpace = anyThree.SRGBColorSpace
  }
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

/** 八边形石板路径（每格斜切角）。 */
function octagon(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, cut: number): void {
  ctx.beginPath()
  ctx.moveTo(x + cut, y)
  ctx.lineTo(x + w - cut, y)
  ctx.lineTo(x + w, y + cut)
  ctx.lineTo(x + w, y + h - cut)
  ctx.lineTo(x + w - cut, y + h)
  ctx.lineTo(x + cut, y + h)
  ctx.lineTo(x, y + h - cut)
  ctx.lineTo(x, y + cut)
  ctx.closePath()
}

/** 四角小三角嵌线（目标图每格四角的旧金 L 形嵌件）。 */
function cornerNotches(ctx: CanvasRenderingContext2D, m: number, S: number, color: string): void {
  ctx.strokeStyle = color
  ctx.lineWidth = Math.max(1, S * 0.009)
  const t = S * 0.055
  const pts: Array<[number, number, number, number]> = [
    [m, m, 1, 1],
    [S - m, m, -1, 1],
    [m, S - m, 1, -1],
    [S - m, S - m, -1, -1],
  ]
  for (const [cx, cy, sx, sy] of pts) {
    ctx.beginPath()
    ctx.moveTo(cx + sx * t, cy)
    ctx.lineTo(cx, cy)
    ctx.lineTo(cx, cy + sy * t)
    ctx.stroke()
    // 内侧短刻线
    ctx.beginPath()
    ctx.moveTo(cx + sx * t * 0.55, cy + sy * t * 0.16)
    ctx.lineTo(cx + sx * t * 0.16, cy + sy * t * 0.55)
    ctx.stroke()
  }
}

/** 细长四芒星（目标图格心的暗金星芒刻纹），带双层细环。 */
function drawStarNode(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, doubleRing: boolean): void {
  ctx.save()
  ctx.translate(cx, cy)
  // 双层细环
  ctx.strokeStyle = 'rgba(150, 122, 64, 0.5)'
  ctx.lineWidth = Math.max(1, r * 0.05)
  ctx.beginPath()
  ctx.arc(0, 0, r * 1.5, 0, Math.PI * 2)
  ctx.stroke()
  if (doubleRing) {
    ctx.strokeStyle = 'rgba(132, 108, 60, 0.34)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(0, 0, r * 2.05, 0, Math.PI * 2)
    ctx.stroke()
  }
  // 四芒星：上下左右四个细长尖角
  ctx.fillStyle = 'rgba(176, 142, 74, 0.62)'
  ctx.strokeStyle = 'rgba(206, 172, 100, 0.5)'
  ctx.lineWidth = Math.max(0.8, r * 0.04)
  ctx.beginPath()
  ctx.moveTo(0, -r)
  ctx.lineTo(r * 0.18, -r * 0.18)
  ctx.lineTo(r, 0)
  ctx.lineTo(r * 0.18, r * 0.18)
  ctx.lineTo(0, r)
  ctx.lineTo(-r * 0.18, r * 0.18)
  ctx.lineTo(-r, 0)
  ctx.lineTo(-r * 0.18, -r * 0.18)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // 中心亮点
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(224, 196, 128, 0.78)'
  ctx.fill()
  ctx.restore()
}

/** 四角大型圆形符文阵：外圈刻度 + 八芒星 + 多层同心圆 + 中心圆点（目标图样式）。 */
function drawRuneCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.save()
  ctx.translate(cx, cy)
  const gold = 'rgba(166, 134, 72, 0.62)'
  const goldDim = 'rgba(140, 112, 60, 0.4)'
  ctx.strokeStyle = gold
  ctx.lineWidth = Math.max(1, r * 0.018)

  // 最外细环 + 内一圈
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = goldDim
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2)
  ctx.stroke()

  // 外圈放射刻度
  ctx.strokeStyle = gold
  ctx.lineWidth = Math.max(1, r * 0.026)
  for (let i = 0; i < 36; i += 1) {
    const a = (i * Math.PI) / 18
    const long = i % 3 === 0
    const r1 = r * 0.9
    const r2 = r * (long ? 0.8 : 0.85)
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1)
    ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2)
    ctx.stroke()
  }

  // 八芒星：两个交错 45° 正方形（目标图主体）
  ctx.strokeStyle = 'rgba(178, 146, 80, 0.55)'
  ctx.lineWidth = Math.max(1, r * 0.016)
  for (const rot of [0, Math.PI / 4]) {
    ctx.save()
    ctx.rotate(rot)
    const s = r * 0.72
    ctx.beginPath()
    ctx.rect(-s * 0.62, -s * 0.62, s * 1.24, s * 1.24)
    ctx.stroke()
    ctx.restore()
  }

  // 多层同心圆
  ctx.strokeStyle = goldDim
  ctx.lineWidth = Math.max(1, r * 0.014)
  for (const f of [0.62, 0.5, 0.38]) {
    ctx.beginPath()
    ctx.arc(0, 0, r * f, 0, Math.PI * 2)
    ctx.stroke()
  }
  // 中心圆点 + 细环
  ctx.fillStyle = 'rgba(196, 164, 96, 0.7)'
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = gold
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

export interface CellTextureSet {
  readonly plain: THREE.CanvasTexture
  readonly corner: THREE.CanvasTexture
}

/**
 * 单格石板纹理。corner=true 时加入四角大型圆形符文。
 * 中心区域保持相对干净（低对比石板 + 星芒刻纹），方便判断落点。
 */
function makeCellTexture(kind: 'plain' | 'corner' | 'ring', seed: number): THREE.CanvasTexture {
  const S = 256
  const { cv, ctx } = canvas(S)
  const rand = seeded(seed)

  // 底：深黑金属，四角略深
  ctx.clearRect(0, 0, S, S)
  const base = ctx.createLinearGradient(0, 0, S, S)
  base.addColorStop(0, '#14151b')
  base.addColorStop(0.5, '#1b1c22')
  base.addColorStop(1, '#0e0f15')
  octagon(ctx, 0, 0, S, S, S * 0.09)
  ctx.fillStyle = base
  ctx.fill()

  ctx.save()
  octagon(ctx, 0, 0, S, S, S * 0.09)
  ctx.clip()
  const q = S / 2
  const shades = ['#1d1e25', '#181920', '#1f2027', '#16171e']
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 2; c += 1) {
      const inset = S * 0.011
      ctx.fillStyle = shades[r * 2 + c]
      ctx.fillRect(c * q + inset, r * q + inset, q - inset * 2, q - inset * 2)
      const sheen = ctx.createLinearGradient(c * q, r * q, (c + 1) * q, (r + 1) * q)
      sheen.addColorStop(0, 'rgba(255, 234, 184, 0.045)')
      sheen.addColorStop(0.42, 'rgba(255, 234, 184, 0)')
      ctx.fillStyle = sheen
      ctx.fillRect(c * q + inset, r * q + inset, q - inset * 2, q - inset * 2)
    }
  }
  // 接缝暗线（压低对比）+ 一侧微亮浮雕边
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.26)'
  ctx.lineWidth = Math.max(1, S * 0.005)
  ctx.beginPath()
  ctx.moveTo(q, 0); ctx.lineTo(q, S)
  ctx.moveTo(0, q); ctx.lineTo(S, q)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(196, 168, 104, 0.05)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(q + 1.5, 0); ctx.lineTo(q + 1.5, S)
  ctx.moveTo(0, q + 1.5); ctx.lineTo(S, q + 1.5)
  ctx.stroke()

  // 中心菱形浅浮雕（低对比，保持中心区干净）
  ctx.save()
  ctx.translate(S / 2, S / 2)
  ctx.rotate(Math.PI / 4)
  const d = S * 0.29
  ctx.beginPath()
  ctx.rect(-d, -d, d * 2, d * 2)
  const dg = ctx.createLinearGradient(-d, -d, d, d)
  dg.addColorStop(0, 'rgba(66, 64, 78, 0.3)')
  dg.addColorStop(0.5, 'rgba(30, 30, 40, 0.16)')
  dg.addColorStop(1, 'rgba(14, 15, 22, 0.28)')
  ctx.fillStyle = dg
  ctx.fill()
  ctx.strokeStyle = 'rgba(150, 122, 64, 0.22)'
  ctx.lineWidth = 1.3
  ctx.stroke()
  ctx.restore()

  // 微弱裂纹（少量、克制）
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.lineWidth = 1
  for (let i = 0; i < 3; i += 1) {
    let x = rand() * S
    let y = rand() * S
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let k = 0; k < 4; k += 1) {
      x += (rand() - 0.5) * S * 0.15
      y += (rand() - 0.5) * S * 0.15
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  ctx.restore()

  // 暗金嵌线：外八边形描边（压暗金）+ 内层细线
  const m = S * 0.05
  octagon(ctx, m, m, S - m * 2, S - m * 2, S * 0.08)
  ctx.strokeStyle = 'rgba(156, 126, 66, 0.66)'
  ctx.lineWidth = Math.max(1.6, S * 0.009)
  ctx.stroke()
  octagon(ctx, m + S * 0.02, m + S * 0.02, S - (m + S * 0.02) * 2, S - (m + S * 0.02) * 2, S * 0.07)
  ctx.strokeStyle = 'rgba(112, 90, 48, 0.42)'
  ctx.lineWidth = 1
  ctx.stroke()
  cornerNotches(ctx, m + S * 0.026, S, 'rgba(172, 140, 76, 0.55)')

  // 中心符文：四角大型符文阵 / 部分格双层环 / 普通格星芒
  if (kind === 'corner') {
    drawRuneCircle(ctx, S / 2, S / 2, S * 0.32)
    drawStarNode(ctx, S / 2, S / 2, S * 0.045, false)
  } else if (kind === 'ring') {
    drawStarNode(ctx, S / 2, S / 2, S * 0.055, true)
  } else {
    drawStarNode(ctx, S / 2, S / 2, S * 0.055, false)
  }

  return finalize(cv)
}

export function createCellTextures(): CellTextureSet {
  // ring 纹理用于棋盘内部少数格（目标图第2/3行部分格有双层环），由 board3d 按位置选择。
  return {
    plain: makeCellTexture('plain', 20260101),
    corner: makeCellTexture('corner', 20260102),
  }
}

/** 内部格的双层环纹理（可选，供 board3d 选用）。 */
export function createRingCellTexture(): THREE.CanvasTexture {
  return makeCellTexture('ring', 20260103)
}

/**
 * 外框纹理：黑铁暗金复合边框，中心完全透明（挖空，不遮格子）。
 * 目标图：厚重边框 + 旧金双描边 + 磨损氧化 + 低亮高光 + 四角菱形铆钉。
 */
export function createFrameTexture(): THREE.CanvasTexture {
  const S = 512
  const { cv, ctx } = canvas(S)
  const rand = seeded(778899)
  ctx.clearRect(0, 0, S, S)

  const m = S * FRAME_INSET // 边框厚度（加厚）
  const inner = m
  const outer = S - m

  const ring = (): void => {
    ctx.beginPath()
    ctx.rect(0, 0, S, S)
    ctx.rect(inner, inner, outer - inner, outer - inner)
  }

  ctx.save()
  ring()
  ctx.clip('evenodd')
  // 黑铁底
  const iron = ctx.createLinearGradient(0, 0, S, S)
  iron.addColorStop(0, '#090a0f')
  iron.addColorStop(0.5, '#1b1c23')
  iron.addColorStop(1, '#0a0b11')
  ctx.fillStyle = iron
  ctx.fillRect(0, 0, S, S)

  // 旧金描边（多重，压暗沉稳，避免亮黄）
  ctx.strokeStyle = 'rgba(146, 116, 60, 0.6)'
  ctx.lineWidth = Math.max(2, S * 0.007)
  ctx.strokeRect(m * 0.12, m * 0.12, S - m * 0.24, S - m * 0.24)
  ctx.strokeStyle = 'rgba(104, 82, 44, 0.5)'
  ctx.lineWidth = Math.max(1, S * 0.004)
  ctx.strokeRect(m * 0.3, m * 0.3, S - m * 0.6, S - m * 0.6)
  ctx.strokeStyle = 'rgba(176, 142, 78, 0.24)'
  ctx.lineWidth = 1
  ctx.strokeRect(m * 0.45, m * 0.45, S - m * 0.9, S - m * 0.9)
  ctx.strokeStyle = 'rgba(130, 104, 56, 0.5)'
  ctx.lineWidth = Math.max(1.5, S * 0.005)
  ctx.strokeRect(inner - 1, inner - 1, outer - inner + 2, outer - inner + 2)

  // 磨损 / 氧化斑点
  for (let i = 0; i < 1100; i += 1) {
    const x = rand() * S
    const y = rand() * S
    if (x > inner && x < outer && y > inner && y < outer) continue
    const ox = rand() < 0.35
    ctx.fillStyle = ox
      ? `rgba(98, 86, 54, ${0.05 + rand() * 0.13})`
      : `rgba(0, 0, 0, ${0.08 + rand() * 0.18})`
    ctx.beginPath()
    ctx.arc(x, y, 0.5 + rand() * 2.2, 0, Math.PI * 2)
    ctx.fill()
  }

  // 内侧蓝紫环境光（融进深空背景）
  ctx.strokeStyle = 'rgba(118, 104, 210, 0.16)'
  ctx.lineWidth = S * 0.028
  ctx.strokeRect(inner + S * 0.004, inner + S * 0.004, outer - inner - S * 0.008, outer - inner - S * 0.008)
  ctx.strokeStyle = 'rgba(92, 126, 224, 0.1)'
  ctx.lineWidth = S * 0.045
  ctx.strokeRect(inner + S * 0.002, inner + S * 0.002, outer - inner - S * 0.004, outer - inner - S * 0.004)

  // 四角菱形铆钉
  for (const [cx, cy] of [[m * 0.5, m * 0.5], [S - m * 0.5, m * 0.5], [m * 0.5, S - m * 0.5], [S - m * 0.5, S - m * 0.5]] as const) {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = 'rgba(150, 120, 64, 0.5)'
    const s = S * 0.011
    ctx.fillRect(-s, -s, s * 2, s * 2)
    ctx.strokeStyle = 'rgba(50, 40, 24, 0.7)'
    ctx.lineWidth = 1
    ctx.strokeRect(-s, -s, s * 2, s * 2)
    ctx.restore()
  }
  ctx.restore()

  return finalize(cv)
}
