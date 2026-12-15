import * as THREE from 'three'
import { cellAt, starAt } from '../core/board'
import { EDGE_DELTA, EDGES, linkedAt } from '../core/connectivity'
import type { Coord, Faction, GameState, Hue, PlacedStar } from '../core/types'
import { createFlowMaterial, updateFlowTime } from './materials/flowLine'
import { createHoloMaterial, createNoiseTexture, setHoloState, updateHoloTime } from './materials/holoCard'
import { applyAtlasUV, atlasSlot, createBoardTextures, FRAME_INSET, type BoardTextures } from './materials/boardSkin'

/** 色相仅作棋子中心内芯：它影响计分，所以必须仍可读取，但不再是阵营辨识的主信号。 */
const HUE_COLOR: Record<Hue, string> = {
  dawn: '#ffd98a',
  tide: '#7fe8e0',
  shade: '#b79cff',
}

/** v4.5 阵营主色：我方暖金 / 对手冷蓝，冷暖强对比，且都远离深蓝紫背景。 */
const FACTION_COLOR: Record<Faction, string> = {
  player: '#E8B84B',
  ai: '#5B8DFF',
}
/** 同色系发光色，比主色更亮，用于外发光与接口点。 */
const FACTION_GLOW: Record<Faction, string> = {
  player: '#FFD98A',
  ai: '#9DBBFF',
}
/** v4.6 阵营符号：我方四角星芒 ✦，对手叉形 ✕，剪影差异最大（色盲可辨）。 */
const FACTION_MARK: Record<Faction, 'star' | 'cross'> = {
  player: 'star',
  ai: 'cross',
}

/** 格子可见尺寸占格距比例：v4.3 调到 0.98 让格子紧贴（目标图几乎无缝），与拾取平面一致。 */
const CELL_FILL = 0.98

/**
 * v4.5 程序化生成阵营符号（星芒 / 圆环）与径向光晕。
 * 用 DataTexture 直接填像素，不依赖 canvas 2D，避免无头 / 软件渲染下
 * “Texture marked for update but no image data found” 的兼容问题，且确定性无随机。
 */
function makeDataTexture(size: number, fill: (nx: number, ny: number, r: number) => number): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const nx = (x + 0.5) / size * 2 - 1
      const ny = (y + 0.5) / size * 2 - 1
      const r = Math.sqrt(nx * nx + ny * ny)
      const a = Math.max(0, Math.min(1, fill(nx, ny, r)))
      const i = (y * size + x) * 4
      data[i] = 255
      data[i + 1] = 255
      data[i + 2] = 255
      data[i + 3] = Math.round(a * 255)
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

/** 四角星芒 ✦：四方向伸出尖角，对角收窄。 */
function createStarMarkTexture(): THREE.DataTexture {
  return makeDataTexture(128, (nx, ny, r) => {
    if (r > 0.92) return 0
    const theta = Math.atan2(ny, nx)
    const spike = Math.pow(Math.abs(Math.cos(2 * theta)), 10)
    const outer = 0.22 + 0.68 * spike
    return r <= outer ? 1 : 0
  })
}

/** v4.6 叉形 ✕：两条对角带，与星芒剪影差异最大，小屏缩略也能辨认。 */
function createCrossMarkTexture(): THREE.DataTexture {
  return makeDataTexture(128, (nx, ny, r) => {
    if (r > 0.9) return 0
    // 两条对角线：|nx|≈|ny| 的带状区域
    const diag = Math.abs(Math.abs(nx) - Math.abs(ny))
    return diag <= 0.13 ? 1 : 0
  })
}

/** v4.6 金属托座：六边形黑铁底 + 暗金内圈的程序纹理（白色，材质再用暗金/黑铁色着色）。 */
function createSocketTexture(): THREE.DataTexture {
  return makeDataTexture(128, (nx, ny, _r) => {
    const ax = Math.abs(nx)
    const ay = Math.abs(ny)
    // 平顶六边形距离场：六边形内 <=1
    const hex = Math.max(ax * 0.87 + ay * 0.5, ay) / 0.87
    if (hex > 1) return 0
    if (hex > 0.86) return 1 // 外圈暗金
    if (hex > 0.78) return 0.45 // 内圈过渡
    return 0.08 // 黑铁底
  })
}

/** 径向柔和光晕，用于棋子同色系外发光。 */
function createGlowTexture(): THREE.DataTexture {
  return makeDataTexture(128, (_nx, _ny, r) => {
    const t = Math.max(0, 1 - r / 1.0)
    return 0.85 * Math.pow(t, 1.6)
  })
}

interface StarVisual {
  readonly group: THREE.Group
  readonly material: THREE.ShaderMaterial
}

/** 只读 GameState 快照并同步 3D 表现，绝不写回游戏状态。 */
export class Board3D {
  private readonly scene: THREE.Scene
  private readonly camera: THREE.PerspectiveCamera
  private readonly root = new THREE.Group()
  private readonly cellMeshes: THREE.Mesh[] = []
  /** v4.3 每格独立几何体（仅 UV 指向图集槽位不同），随 rebuild 释放。 */
  private readonly cellGeometries: THREE.PlaneGeometry[] = []
  /** v4.0 拾取专用平面：比可见格略大、透明不可见，不参与任何渲染与规则，仅扩大点击热区到格边内。 */
  private readonly pickMeshes: THREE.Mesh[] = []
  private readonly pickMaterial = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  private readonly starVisuals = new Map<string, StarVisual>()
  private readonly noise = createNoiseTexture()
  private readonly cardGeometry = new THREE.PlaneGeometry(1, 1)
  private readonly pipGeometry = new THREE.SphereGeometry(1, 8, 6)
  private readonly borderGeometry = new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1))
  /** v4.6 阵营符号 / 光晕 / 托座纹理与材质：所有棋子共享，dispose 时统一释放。 */
  private readonly starMarkTextures: Record<Faction, THREE.DataTexture> = {
    player: FACTION_MARK.player === 'star' ? createStarMarkTexture() : createCrossMarkTexture(),
    ai: FACTION_MARK.ai === 'star' ? createStarMarkTexture() : createCrossMarkTexture(),
  }
  private readonly glowTexture = createGlowTexture()
  private readonly socketTexture = createSocketTexture()
  private readonly markMaterials: Record<Faction, THREE.MeshBasicMaterial>
  private readonly glowMaterials: Record<Faction, THREE.MeshBasicMaterial>
  private readonly pipMaterials: Record<Faction, THREE.MeshBasicMaterial>
  private readonly socketMaterial = new THREE.MeshBasicMaterial({
    map: this.socketTexture,
    color: '#c9a24d', transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide,
  })
  private readonly shadowMaterial = new THREE.MeshBasicMaterial({
    color: '#000000', transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
  })
  /** v4.3 目标整图方案：格子图集 + 目标外框纹理，仅外观，不参与判定。 */
  private readonly boardTextures: BoardTextures = createBoardTextures()
  private readonly frameMaterial = new THREE.MeshBasicMaterial({
    map: this.boardTextures.frame,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  /** 压暗金低亮的格边细线，替代原蓝色描边。 */
  private readonly borderMaterial = new THREE.LineBasicMaterial({ color: '#8a7448', transparent: true, opacity: 0.5 })
  private readonly flowMaterial = createFlowMaterial()
  private frameMesh: THREE.Mesh | null = null
  private lineMesh: THREE.LineSegments | null = null
  private size = 0
  private cell = 1.2
  private signature = ''
  private hoverUid: string | null = null
  private selectedUid: string | null = null

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.scene = scene
    this.camera = camera
    const makeMark = (faction: Faction): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({
      map: this.starMarkTextures[faction],
      color: FACTION_GLOW[faction],
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const makeGlow = (faction: Faction): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({
      map: this.glowTexture,
      color: FACTION_GLOW[faction],
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
    const makePip = (faction: Faction): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({
      color: FACTION_GLOW[faction],
    })
    this.markMaterials = { player: makeMark('player'), ai: makeMark('ai') }
    this.glowMaterials = { player: makeGlow('player'), ai: makeGlow('ai') }
    this.pipMaterials = { player: makePip('player'), ai: makePip('ai') }
    scene.add(this.root)
  }

  worldOf(row: number, col: number): THREE.Vector3 {
    const half = (this.size - 1) / 2
    return new THREE.Vector3((col - half) * this.cell, (half - row) * this.cell, 0)
  }

  private clearGroup(): void {
    this.cellMeshes.forEach((mesh) => {
      const material = mesh.material as THREE.MeshBasicMaterial
      material.dispose()
    })
    this.root.clear()
    this.cellMeshes.length = 0
    this.cellGeometries.forEach((geometry) => geometry.dispose())
    this.cellGeometries.length = 0
    this.pickMeshes.length = 0
    this.frameMesh = null
    this.starVisuals.forEach((visual) => visual.material.dispose())
    this.starVisuals.clear()
    if (this.lineMesh !== null) {
      this.lineMesh.geometry.dispose()
      this.lineMesh = null
    }
  }

  rebuild(size: number): void {
    this.clearGroup()
    this.size = size
    this.cell = size <= 4 ? 1.35 : 1.12
    this.signature = ''

    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const position = this.worldOf(r, c)
        // v4.3：每格克隆几何体并把 UV 指向目标图集对应槽位（四角符文 / 内部双环 / 普通星芒）。
        const cellGeometry = this.cardGeometry.clone()
        applyAtlasUV(cellGeometry, atlasSlot(r, c, size))
        this.cellGeometries.push(cellGeometry)
        const mesh = new THREE.Mesh(cellGeometry, this.makeCellMaterial())
        mesh.scale.set(this.cell * CELL_FILL, this.cell * CELL_FILL, 1)
        mesh.position.copy(position)
        mesh.userData.row = r
        mesh.userData.col = c
        this.root.add(mesh)
        this.cellMeshes.push(mesh)

        // v4.0 透明拾取平面：覆盖到 cell*0.98（格边内），修正边缘/末排热区偏小。
        // visible:false 材质不产生绘制调用，只用于 raycaster 命中；不写入任何状态。
        const pickMesh = new THREE.Mesh(this.cardGeometry, this.pickMaterial)
        pickMesh.scale.set(this.cell * 0.98, this.cell * 0.98, 1)
        pickMesh.position.copy(position)
        pickMesh.userData.row = r
        pickMesh.userData.col = c
        this.root.add(pickMesh)
        this.pickMeshes.push(pickMesh)

        const border = new THREE.LineSegments(this.borderGeometry, this.borderMaterial)
        border.scale.set(this.cell * CELL_FILL, this.cell * CELL_FILL, 1)
        border.position.copy(position)
        border.position.z += 0.01
        this.root.add(border)
      }
    }

    // 黑铁暗金外框：outer 尺寸对准格子矩阵外沿，纹理中心已挖空，边框正好包在格子外围。
    // frame 纹理 inner 挖空占比 FRAME_INSET*2，故 mesh 边长 = 棋盘可见宽 / (1 - FRAME_INSET*2)。
    // v4.3：按格子矩阵真实可见跨度计算（格心间距 × (size-1) + 单格可见宽），
    // 让外框内沿正好贴合格子外沿；旧公式把跨度算小，导致外框内缩被格子盖住。
    const boardSpan = this.cell * (size - 1) + this.cell * CELL_FILL
    const frameSpan = boardSpan / (1 - FRAME_INSET * 2)
    this.frameMesh = new THREE.Mesh(this.cardGeometry, this.frameMaterial)
    this.frameMesh.scale.set(frameSpan, frameSpan, 1)
    this.frameMesh.position.z = -0.05
    this.root.add(this.frameMesh)
  }

  /** 所有格共享目标图集纹理，槽位由各自几何体 UV 决定；封锁态通过 color 叠色表现，不改判定。 */
  private makeCellMaterial(): THREE.MeshBasicMaterial {
    return new THREE.MeshBasicMaterial({
      map: this.boardTextures.atlas,
      color: '#ffffff',
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  }

  private stateSignature(state: GameState): string {
    const parts: string[] = [`s${state.size}`, `t${state.turn}`, `p${state.phase}`]
    for (let r = 0; r < state.size; r += 1) {
      for (let c = 0; c < state.size; c += 1) {
        const cell = cellAt(state, r, c)
        if (cell === null) continue
        const s = cell.star
        if (s === null) {
          parts.push(`${r}.${c}.e.${cell.sealedUntilPlayerTurn}`)
        } else {
          const bits = EDGES.map((e) => (s.ports[e] ? '1' : '0')).join('')
          parts.push(`${r}.${c}.${s.uid}.${s.faction}.${s.hue}.${s.lum}.${bits}`)
        }
      }
    }
    return parts.join('|')
  }

  private createStarVisual(star: PlacedStar): StarVisual {
    const group = new THREE.Group()
    group.position.copy(this.worldOf(star.row, star.col))
    const faction = star.faction

    // 下方投影：暗色偏移面片，让棋子从深色格子里浮出来（纯表现，不参与拾取）。
    const shadow = new THREE.Mesh(this.cardGeometry, this.shadowMaterial)
    shadow.scale.set(this.cell * 0.7, this.cell * 0.7, 1)
    shadow.position.set(this.cell * 0.05, -this.cell * 0.07, -0.06)
    group.add(shadow)

    // 同色系外发光：加法混合的径向光晕，比棋子略大，颜色跟随阵营。
    const glow = new THREE.Mesh(this.cardGeometry, this.glowMaterials[faction])
    glow.scale.set(this.cell * 1.16, this.cell * 1.16, 1)
    glow.position.z = -0.04
    group.add(glow)

    // v4.6 金属托座：六边形黑铁 + 暗金圈，略大于晶石，让它像嵌在格子里。
    const socket = new THREE.Mesh(this.cardGeometry, this.socketMaterial)
    socket.scale.set(this.cell * 0.8, this.cell * 0.8, 1)
    socket.position.z = -0.02
    group.add(socket)

    // 晶石卡面：v4.6 切面高光由 holo.frag 生成，阵营色主导 + 色相内芯，二者都只影响外观。
    const material = createHoloMaterial(
      new THREE.Color(FACTION_COLOR[faction]),
      new THREE.Color(HUE_COLOR[star.hue]),
      this.noise,
    )
    const card = new THREE.Mesh(this.cardGeometry, material)
    card.scale.set(this.cell * 0.7, this.cell * 0.7, 1)
    card.position.z = 0.005
    group.add(card)

    // 阵营符号：我方四角星芒 ✦ / 对手叉形 ✕，形状通道与颜色无关。
    const mark = new THREE.Mesh(this.cardGeometry, this.markMaterials[faction])
    mark.scale.set(this.cell * 0.38, this.cell * 0.38, 1)
    mark.position.z = 0.03
    group.add(mark)

    // 接口点与光度点用阵营发光色，颜色归属一致；保留位置与数量，规则不变。
    const pipMaterial = this.pipMaterials[faction]
    for (const edge of EDGES) {
      if (!star.ports[edge]) continue
      const delta = EDGE_DELTA[edge]
      const pip = new THREE.Mesh(this.pipGeometry, pipMaterial)
      pip.scale.setScalar(this.cell * 0.045)
      pip.position.set(delta.col * this.cell * 0.36, -delta.row * this.cell * 0.36, 0.05)
      group.add(pip)
    }
    for (let i = 0; i < star.lum; i += 1) {
      const lumPip = new THREE.Mesh(this.pipGeometry, pipMaterial)
      lumPip.scale.setScalar(this.cell * 0.035)
      lumPip.position.set((i - (star.lum - 1) / 2) * this.cell * 0.13, -this.cell * 0.3, 0.06)
      group.add(lumPip)
    }

    this.root.add(group)
    return { group, material }
  }

  private rebuildLines(state: GameState): void {
    if (this.lineMesh !== null) {
      this.lineMesh.geometry.dispose()
      this.root.remove(this.lineMesh)
      this.lineMesh = null
    }
    const positions: number[] = []
    const ts: number[] = []
    const seeds: number[] = []
    const colors: number[] = []
    for (let r = 0; r < state.size; r += 1) {
      for (let c = 0; c < state.size; c += 1) {
        const star = starAt(state, r, c)
        if (star === null) continue
        for (const edge of EDGES) {
          const other = linkedAt(state, r, c, edge)
          if (other === null || other.uid <= star.uid) continue
          const a = this.worldOf(r, c)
          const b = this.worldOf(other.row, other.col)
          positions.push(a.x, a.y, 0.12, b.x, b.y, 0.12)
          ts.push(0, 1)
          const seed = ((r * 7 + c * 13) % 11) / 11
          seeds.push(seed, seed)
          // 规则保证 canLink 只在同阵营间成立，整段用该阵营发光色。
          const rgb = new THREE.Color(FACTION_GLOW[star.faction])
          colors.push(rgb.r, rgb.g, rgb.b, rgb.r, rgb.g, rgb.b)
        }
      }
    }
    if (positions.length === 0) return
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1))
    geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1))
    geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3))
    this.lineMesh = new THREE.LineSegments(geometry, this.flowMaterial)
    this.root.add(this.lineMesh)
  }

  /** 同步 3D 表现；通过签名跳过无变化帧。 */
  sync(state: GameState): void {
    if (state.size !== this.size) this.rebuild(state.size)
    const signature = this.stateSignature(state)
    if (signature === this.signature) return
    this.signature = signature

    this.starVisuals.forEach((visual) => {
      this.root.remove(visual.group)
      visual.material.dispose()
    })
    this.starVisuals.clear()

    for (let r = 0; r < state.size; r += 1) {
      for (let c = 0; c < state.size; c += 1) {
        const cell = cellAt(state, r, c)
        if (cell === null) continue
        const mesh = this.cellMeshes[r * state.size + c]
        if (mesh !== undefined) {
          const material = mesh.material as THREE.MeshBasicMaterial
          // 纹理原色为浅，正常态用白色 tint 保持原样；封锁态用暗紫叠色压暗石板。
          material.color.set(state.turn < cell.sealedUntilPlayerTurn ? '#7d5a92' : '#ffffff')
        }
        if (cell.star !== null) this.starVisuals.set(cell.star.uid, this.createStarVisual(cell.star))
      }
    }
    this.rebuildLines(state)
    this.applyHighlights()
  }

  setHover(row: number, col: number): void {
    if (this.hoverState === null) {
      this.hoverUid = null
      this.applyHighlights()
      return
    }
    this.hoverUid = starAt(this.hoverState, row, col)?.uid ?? null
    this.applyHighlights()
  }

  private hoverState: GameState | null = null

  /** 缓存最近一次快照，用于把拾取到的棋盘坐标翻译成星卡 uid。 */
  setSnapshot(state: GameState): void {
    this.hoverState = state
  }

  setSelected(uid: string | null): void {
    this.selectedUid = uid
    this.applyHighlights()
  }

  getStarObject(uid: string): THREE.Object3D | null {
    return this.starVisuals.get(uid)?.group ?? null
  }

  private applyHighlights(): void {
    this.starVisuals.forEach((visual, uid) => {
      setHoloState(visual.material, uid === this.hoverUid, uid === this.selectedUid)
    })
  }

  pick(clientX: number, clientY: number, rect: DOMRect): Coord | null {
    const x = ((clientX - rect.left) / rect.width) * 2 - 1
    const y = -((clientY - rect.top) / rect.height) * 2 + 1
    const raycaster = new THREE.Raycaster()
    raycaster.setFromCamera(new THREE.Vector2(x, y), this.camera)
    // v4.0 优先命中更大的透明拾取平面；空棋盘首帧 pickMeshes 尚未建立时回退到可见格。
    const targets = this.pickMeshes.length > 0 ? this.pickMeshes : this.cellMeshes
    const hits = raycaster.intersectObjects(targets, false)
    if (hits.length === 0) return null
    const mesh = hits[0]?.object
    if (mesh === undefined) return null
    const row = mesh.userData.row
    const col = mesh.userData.col
    if (typeof row !== 'number' || typeof col !== 'number') return null
    return { row, col }
  }

  update(elapsed: number): void {
    this.starVisuals.forEach((visual) => updateHoloTime(visual.material, elapsed))
    updateFlowTime(this.flowMaterial, elapsed)
  }

  dispose(): void {
    this.clearGroup()
    this.cardGeometry.dispose()
    this.pipGeometry.dispose()
    this.borderGeometry.dispose()
    this.pickMaterial.dispose()
    this.borderMaterial.dispose()
    this.boardTextures.atlas.dispose()
    this.boardTextures.frame.dispose()
    this.frameMaterial.dispose()
    this.flowMaterial.dispose()
    this.noise.dispose()
    Object.values(this.markMaterials).forEach((m) => m.dispose())
    Object.values(this.glowMaterials).forEach((m) => m.dispose())
    Object.values(this.pipMaterials).forEach((m) => m.dispose())
    this.shadowMaterial.dispose()
    this.socketMaterial.dispose()
    this.starMarkTextures.player.dispose()
    this.starMarkTextures.ai.dispose()
    this.glowTexture.dispose()
    this.socketTexture.dispose()
    this.scene.remove(this.root)
  }
}
