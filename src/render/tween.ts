import * as THREE from 'three'

interface TweenSpec {
  readonly object: THREE.Object3D
  readonly fromPosition: THREE.Vector3
  readonly toPosition: THREE.Vector3
  readonly fromScale: THREE.Vector3
  readonly toScale: THREE.Vector3
  readonly startedAt: number
  readonly durationMs: number
  readonly onDone: (() => void) | null
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

/** 轻量补间管理器：只处理位置与缩放，够用且无第三方依赖。 */
export class TweenManager {
  private readonly items: TweenSpec[] = []

  move(object: THREE.Object3D, to: THREE.Vector3, durationMs: number, onDone: (() => void) | null = null): void {
    this.push(object, to, object.scale.clone(), durationMs, onDone)
  }

  pop(object: THREE.Object3D, scale: number, durationMs: number, onDone: (() => void) | null = null): void {
    const target = new THREE.Vector3(scale, scale, scale)
    this.push(object, object.position.clone(), target, durationMs, onDone)
  }

  /** 落位动画：从 25% 缩放到原始尺寸。 */
  appear(object: THREE.Object3D, durationMs: number): void {
    object.scale.setScalar(0.25)
    this.push(object, object.position.clone(), new THREE.Vector3(1, 1, 1), durationMs, null)
  }

  private push(object: THREE.Object3D, toPosition: THREE.Vector3, toScale: THREE.Vector3, durationMs: number, onDone: (() => void) | null): void {
    this.items.push({
      object,
      fromPosition: object.position.clone(),
      toPosition: toPosition.clone(),
      fromScale: object.scale.clone(),
      toScale: toScale.clone(),
      startedAt: performance.now(),
      durationMs,
      onDone,
    })
  }

  update(nowMs: number): void {
    for (let i = this.items.length - 1; i >= 0; i -= 1) {
      const item = this.items[i] as TweenSpec
      const raw = (nowMs - item.startedAt) / Math.max(1, item.durationMs)
      const t = easeOutCubic(Math.min(1, Math.max(0, raw)))
      item.object.position.lerpVectors(item.fromPosition, item.toPosition, t)
      item.object.scale.lerpVectors(item.fromScale, item.toScale, t)
      if (raw >= 1) {
        this.items.splice(i, 1)
        if (item.onDone !== null) item.onDone()
      }
    }
  }

  clear(): void {
    this.items.length = 0
  }
}
