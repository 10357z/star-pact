import * as THREE from 'three'

/**
 * 棋盘「暗金符文战场」程序化纹理。
 * 全部用 Canvas 生成，不引入任何图片依赖；只负责材质外观，不参与拾取/规则/状态。
 */

type Rand = () => number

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
  // r152+ 颜色贴图需要 sRGB；旧版本忽略也不会报错。
  const anyTex = tex as unknown as { colorSpace?: string }
  const anyThree = THREE as unknown as { SRGBColorSpace?: string }
  if (anyThree.SRGBColorSpace !== undefined && 'colorSpace' in anyTex) {
    anyTex.colorSpace = anyThree.SRGBColorSpace
  }
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

/** 八边形石板路径（参考图每格的斜切角金属砖）。 */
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

/** 四角小三角嵌线。 */
function cornerNotches(ctx: CanvasRenderingContext2D, m: number, S: number, color: string): void {
  ctx.strokeStyle = color
  ctx.lineWidth = Math.max(1, S * 0.006)
  const t = S * 0.045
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
  }
}

/** 中心暗金星芒节点：四角星 + 细环，压暗金、低亮。 */
function drawStarNode(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.strokeStyle = 'rgba(168, 138, 74, 0.66)'
  ctx.fillStyle = 'rgba(150, 120, 62, 0.5)'
  ctx.lineWidth = Math.max(1, r * 0.06)
  ctx.beginPath()
  ctx.arc(0, 0, r * 1.55, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4
    const rr = i % 2 === 0 ? r : r * 0.3
    const x = Math.cos(a) * rr
    const y = Math.sin(a) * rr
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(210, 178, 104, 0.7)'
  ctx.fill()
  ctx.restore()
}

/** 克制的圆形符文阵（仅四角格）：细圆环 + 短刻度 + 小符点，中心留空保证落点可读。 */
function drawRuneCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, rand: Rand): void {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.strokeStyle = 'rgba(158, 130, 70, 0.5)'
  ctx.lineWidth = Math.max(1, r * 0.022)
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2)
  ctx.stroke()

  // 环上短刻度
  ctx.lineWidth = Math.max(1, r * 0.03)
  for (let i = 0; i < 24; i += 1) {
    const a = (i * Math.PI) / 12
    const long = i % 3 === 0
    const r1 = r * 0.84
    const r2 = r * (long ? 0.96 : 0.9)
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1)
    ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2)
    ctx.stroke()
  }
  // 内环几枚符点（稀疏、克制）
  ctx.fillStyle = 'rgba(176, 146, 78, 0.42)'
  for (let i = 0; i < 6; i += 1) {
    const a = rand() * Math.PI * 2
    const rr = r * (0.36 + rand() * 0.32)
    ctx.beginPath()
    ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, r * 0.035, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

export interface CellTextureSet {
  readonly plain: THREE.CanvasTexture
  readonly corner: THREE.CanvasTexture
}

/**
 * 单格石板纹理。corner=true 时加入四角大符文圆。
 * 中心区域保持干净（低对比石板 + 小星芒），方便判断落点。
 */
function makeCellTexture(corner: boolean, seed: number): THREE.CanvasTexture {
  const S = 256
  const { cv, ctx } = canvas(S)
  const rand = seeded(seed)

  // 底：深黑金属，四角略深，中心有极弱低亮反射（不抢焦点）
  ctx.clearRect(0, 0, S, S)
  const base = ctx.createLinearGradient(0, 0, S, S)
  base.addColorStop(0, '#15161c')
  base.addColorStop(0.5, '#1c1d24')
  base.addColorStop(1, '#101118')
  octagon(ctx, 0, 0, S, S, S * 0.1)
  ctx.fillStyle = base
  ctx.fill()

  // 石砖分块（2×2 暗色石块，接缝细、对比低）
  ctx.save()
  octagon(ctx, 0, 0, S, S, S * 0.1)
  ctx.clip()
  const q = S / 2
  const shades = ['#1e1f26', '#191a21', '#202128', '#171820']
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 2; c += 1) {
      const inset = S * 0.012
      ctx.fillStyle = shades[r * 2 + c]
      ctx.fillRect(c * q + inset, r * q + inset, q - inset * 2, q - inset * 2)
      // 石块内部极淡的斜向高光（低亮金属感）
      const sheen = ctx.createLinearGradient(c * q, r * q, (c + 1) * q, (r + 1) * q)
      sheen.addColorStop(0, 'rgba(255, 236, 190, 0.035)')
      sheen.addColorStop(0.45, 'rgba(255, 236, 190, 0)')
      ctx.fillStyle = sheen
      ctx.fillRect(c * q + inset, r * q + inset, q - inset * 2, q - inset * 2)
    }
  }
  // 接缝暗线（压低对比，避免明显「田字」感）+ 一侧微亮浮雕边
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)'
  ctx.lineWidth = Math.max(1, S * 0.006)
  ctx.beginPath()
  ctx.moveTo(q, 0); ctx.lineTo(q, S)
  ctx.moveTo(0, q); ctx.lineTo(S, q)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(196, 168, 104, 0.055)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(q + 1.5, 0); ctx.lineTo(q + 1.5, S)
  ctx.moveTo(0, q + 1.5); ctx.lineTo(S, q + 1.5)
  ctx.stroke()

  // 中心菱形浅浮雕（参考图每格的旋转方形石面，低对比、保持中心区干净）
  ctx.save()
  ctx.translate(S / 2, S / 2)
  ctx.rotate(Math.PI / 4)
  const d = S * 0.3
  ctx.beginPath()
  ctx.rect(-d, -d, d * 2, d * 2)
  const dg = ctx.createLinearGradient(-d, -d, d, d)
  dg.addColorStop(0, 'rgba(64, 62, 76, 0.34)')
  dg.addColorStop(0.5, 'rgba(30, 30, 40, 0.18)')
  dg.addColorStop(1, 'rgba(14, 15, 22, 0.3)')
  ctx.fillStyle = dg
  ctx.fill()
  ctx.strokeStyle = 'rgba(150, 122, 64, 0.24)'
  ctx.lineWidth = 1.4
  ctx.stroke()
  ctx.restore()

  // 微弱裂纹（少量、克制）
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)'
  ctx.lineWidth = 1
  for (let i = 0; i < 3; i += 1) {
    let x = rand() * S
    let y = rand() * S
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let k = 0; k < 4; k += 1) {
      x += (rand() - 0.5) * S * 0.16
      y += (rand() - 0.5) * S * 0.16
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  ctx.restore()

  // 暗金嵌线：外八边形描边（压暗金）+ 内层细线
  const m = S * 0.055
  octagon(ctx, m, m, S - m * 2, S - m * 2, S * 0.085)
  ctx.strokeStyle = 'rgba(150, 122, 64, 0.62)'
  ctx.lineWidth = Math.max(1.5, S * 0.009)
  ctx.stroke()
  octagon(ctx, m + S * 0.022, m + S * 0.022, S - (m + S * 0.022) * 2, S - (m + S * 0.022) * 2, S * 0.075)
  ctx.strokeStyle = 'rgba(112, 90, 48, 0.4)'
  ctx.lineWidth = 1
  ctx.stroke()
  cornerNotches(ctx, m + S * 0.028, S, 'rgba(168, 138, 74, 0.5)')

  // 中心区：四角格放克制符文圆（半径小、不占满），其余格留净
  if (corner) drawRuneCircle(ctx, S / 2, S / 2, S * 0.27, rand)

  // 中心星芒节点（保留清晰，压暗金）
  drawStarNode(ctx, S / 2, S / 2, S * 0.052)

  return finalize(cv)
}

export function createCellTextures(): CellTextureSet {
  return {
    plain: makeCellTexture(false, 20260101),
    corner: makeCellTexture(true, 20260102),
  }
}

/**
 * 外框纹理：黑铁暗金复合边框，中心完全透明（挖空，不遮格子）。
 * 边框自带磨损、氧化斑点、低亮高光与内侧蓝紫环境光，融进深空背景。
 */
export function createFrameTexture(): THREE.CanvasTexture {
  const S = 512
  const { cv, ctx } = canvas(S)
  const rand = seeded(778899)
  ctx.clearRect(0, 0, S, S)

  // 外框区域：outer 0..S，inner 为中心挖空比例
  const m = S * 0.062 // 边框厚度
  const inner = m
  const outer = S - m

  // 边框环路径（even-odd 挖空）
  const ring = (): void => {
    ctx.beginPath()
    ctx.rect(0, 0, S, S)
    ctx.rect(inner, inner, outer - inner, outer - inner)
  }

  // 黑铁底色
  ctx.save()
  ring()
  ctx.clip('evenodd')
  const iron = ctx.createLinearGradient(0, 0, S, S)
  iron.addColorStop(0, '#0a0b10')
  iron.addColorStop(0.5, '#1a1b22')
  iron.addColorStop(1, '#0b0c12')
  ctx.fillStyle = iron
  ctx.fillRect(0, 0, S, S)

  // 旧金描边（内外双线）
  ctx.strokeStyle = 'rgba(158, 128, 66, 0.7)'
  ctx.lineWidth = Math.max(2, S * 0.006)
  ctx.strokeRect(m * 0.16, m * 0.16, S - m * 0.32, S - m * 0.32)
  ctx.strokeStyle = 'rgba(120, 96, 52, 0.55)'
  ctx.lineWidth = Math.max(1, S * 0.004)
  ctx.strokeRect(inner - 2, inner - 2, outer - inner + 4, outer - inner + 4)
  ctx.strokeStyle = 'rgba(196, 160, 88, 0.28)'
  ctx.lineWidth = 1
  ctx.strokeRect(m * 0.34, m * 0.34, S - m * 0.68, S - m * 0.68)

  // 磨损 / 氧化斑点
  for (let i = 0; i < 900; i += 1) {
    const x = rand() * S
    const y = rand() * S
    if (x > inner && x < outer && y > inner && y < outer) continue
    const ox = rand() < 0.35
    ctx.fillStyle = ox
      ? `rgba(96, 84, 52, ${0.05 + rand() * 0.12})`
      : `rgba(0, 0, 0, ${0.06 + rand() * 0.16})`
    const rr = 0.5 + rand() * 2.2
    ctx.beginPath()
    ctx.arc(x, y, rr, 0, Math.PI * 2)
    ctx.fill()
  }

  // 内侧蓝紫环境光：沿挖空边一圈柔光，向格子外沿过渡
  ctx.strokeStyle = 'rgba(120, 104, 214, 0.16)'
  ctx.lineWidth = S * 0.03
  ctx.strokeRect(inner + S * 0.004, inner + S * 0.004, outer - inner - S * 0.008, outer - inner - S * 0.008)
  ctx.strokeStyle = 'rgba(96, 128, 226, 0.1)'
  ctx.lineWidth = S * 0.05
  ctx.strokeRect(inner + S * 0.002, inner + S * 0.002, outer - inner - S * 0.004, outer - inner - S * 0.004)

  // 四角暗金角饰（小菱形铆钉）
  for (const [cx, cy] of [[m * 0.5, m * 0.5], [S - m * 0.5, m * 0.5], [m * 0.5, S - m * 0.5], [S - m * 0.5, S - m * 0.5]] as const) {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = 'rgba(178, 146, 80, 0.6)'
    const s = S * 0.016
    ctx.fillRect(-s, -s, s * 2, s * 2)
    ctx.restore()
  }
  ctx.restore()

  return finalize(cv)
}
