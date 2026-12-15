import * as THREE from 'three'
import atlasUrl from '../assets/board-atlas.png'
import frameUrl from '../assets/board-frame.png'

/**
 * 棋盘「黑铁暗金符文战场」外观纹理（v4.3 起改为目标整图方案）：
 * 格子Texture来自目标参考图裁出的 4×4 图集，外框来自目标参考图挖空中心后的边框。
 * 只负责材质外观，不参与拾取/规则/状态。
 */

/** 外框纹理中心挖空占比（单边）：frame 图 677px，内沿 19px。 */
export const FRAME_INSET = 19 / 677

function loadTexture(url: string): THREE.Texture {
  const tex = new THREE.TextureLoader().load(url)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  // TextureLoader 在图像解码完成后会自行标记更新；此处手动 needsUpdate 会在首帧
  // 图像尚未就绪时触发 WebGL 的 "no image data found" 警告，故移除。
  return tex
}

export interface BoardTextures {
  readonly atlas: THREE.Texture
  readonly frame: THREE.Texture
}

export function createBoardTextures(): BoardTextures {
  return { atlas: loadTexture(atlasUrl), frame: loadTexture(frameUrl) }
}

export interface AtlasSlot {
  readonly col: number
  readonly row: number
}

/**
 * 把棋盘坐标映射到 4×4 图集槽位：
 * - 4×4 时一一精确对应（四角符文阵、内部双环格全部对齐目标图）；
 * - 5×5 时按归一化位置取最近槽，四角仍落在符文阵、边缘落普通格、内部落双环格。
 */
export function atlasSlot(row: number, col: number, size: number): AtlasSlot {
  const pick = (v: number): number => Math.max(0, Math.min(3, Math.round((v / Math.max(1, size - 1)) * 3)))
  return { col: pick(col), row: pick(row) }
}

/**
 * 把 PlaneGeometry(1,1) 的 UV 改写到图集指定槽位。
 * 图集 4×4，图像顶行对应 v=1（CanvasTexture flipY 默认 true）。
 */
export function applyAtlasUV(geometry: THREE.PlaneGeometry, slot: AtlasSlot): void {
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute
  const u0 = slot.col / 4
  const v0 = (3 - slot.row) / 4
  for (let i = 0; i < uv.count; i += 1) {
    uv.setXY(i, u0 + uv.getX(i) / 4, v0 + uv.getY(i) / 4)
  }
  uv.needsUpdate = true
}
