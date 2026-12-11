import * as THREE from 'three'
import { cellAt, starAt } from '../core/board'
import { EDGE_DELTA, EDGES, linkedAt } from '../core/connectivity'
import type { Coord, Faction, GameState, Hue, PlacedStar } from '../core/types'
import { createFlowMaterial, updateFlowTime } from './materials/flowLine'
import { createHoloMaterial, createNoiseTexture, setHoloState, updateHoloTime } from './materials/holoCard'
import { applyAtlasUV, atlasSlot, createBoardTextures, FRAME_INSET, type BoardTextures } from './materials/boardSkin'

const HUE_COLOR: Record<Hue, string> = {
  dawn: '#ffd98a',
  tide: '#7fe8e0',
  shade: '#b79cff',
}

const FACTION_COLOR: Record<Faction, string> = {
  player: '#8ee8ff',
  ai: '#ff9ec7',
}

/** 格子可见尺寸占格距比例：v4.3 调到 0.98 让格子紧贴（目标图几乎无缝），与拾取平面一致。 */
const CELL_FILL = 0.98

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
  private readonly flowMaterial = createFlowMaterial(new THREE.Color('#8fe9ff'))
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

    const backing = new THREE.Mesh(
      this.cardGeometry,
      new THREE.MeshBasicMaterial({
        color: FACTION_COLOR[star.faction],
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )
    backing.scale.set(this.cell * 0.86, this.cell * 0.86, 1)
    backing.position.z = -0.02
    group.add(backing)

    const material = createHoloMaterial(new THREE.Color(HUE_COLOR[star.hue]), this.noise)
    const card = new THREE.Mesh(this.cardGeometry, material)
    card.scale.set(this.cell * 0.78, this.cell * 0.78, 1)
    group.add(card)

    const pipMaterial = new THREE.MeshBasicMaterial({ color: HUE_COLOR[star.hue] })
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
        }
      }
    }
    if (positions.length === 0) return
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1))
    geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1))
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
    this.scene.remove(this.root)
  }
}
