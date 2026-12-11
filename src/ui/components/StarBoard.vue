<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { useGameStore } from '../../state/store'
import { createScene, type SceneHandle } from '../../render/scene'
import { createStardustLayer, type StardustHandle } from '../stardust'
import { Board3D } from '../../render/board3d'
import { ParticleSystem } from '../../render/particles'
import { TweenManager } from '../../render/tween'
import type { Hue } from '../../core/types'

const store = useGameStore()
const host = ref<HTMLDivElement | null>(null)
const fxCanvas = ref<HTMLCanvasElement | null>(null)
let fx: StardustHandle | null = null
let motionQuery: MediaQueryList | null = null
let handle: SceneHandle | null = null
let board: Board3D | null = null
let particles: ParticleSystem | null = null
/** v4.0 棋盘点击防抖：180ms 内的重复点击忽略，防快速多点误触发落子。 */
let lastCellClickAt = 0
const tweens = new TweenManager()
let seenStars = new Set<string>()

const PARTICLE_COLOR: Record<Hue, string> = {
  dawn: '#ffd98a',
  tide: '#7fe8e0',
  shade: '#b79cff',
}

function countPlayerStars(): number {
  const state = store.game
  if (state === null) return 0
  let count = 0
  for (let r = 0; r < state.size; r += 1) {
    for (let c = 0; c < state.size; c += 1) {
      if (state.board[r]?.[c]?.star?.faction === 'player') count += 1
    }
  }
  return count
}

function onFxResize(): void {
  fx?.resize()
}

function onMotionChange(event: MediaQueryListEvent): void {
  fx?.setReduceMotion(event.matches)
}

onMounted(() => {
  if (host.value === null) return
  if (fxCanvas.value !== null) {
    fx = createStardustLayer(fxCanvas.value)
    fx.setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionQuery.addEventListener('change', onMotionChange)
    window.addEventListener('resize', onFxResize)
  }
  handle = createScene(host.value)
  handle.renderer.setPixelRatio(store.settings.quality === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75))
  board = new Board3D(handle.scene, handle.camera)
  particles = new ParticleSystem(handle.scene)

  handle.onFrame((_delta, elapsed) => {
    const state = store.game
    if (state === null || board === null) return
    board.setSnapshot(state)
    board.sync(state)
    board.update(elapsed)
    particles?.update(elapsed)
    tweens.update(performance.now())

    const next = new Set<string>()
    for (let r = 0; r < state.size; r += 1) {
      for (let c = 0; c < state.size; c += 1) {
        const star = state.board[r]?.[c]?.star
        if (star === null || star === undefined) continue
        next.add(star.uid)
        if (!seenStars.has(star.uid)) {
          if (store.settings.quality === 'high') {
            const point = board.worldOf(star.row, star.col)
            particles?.burst(point.x, point.y, point.z, new THREE.Color(PARTICLE_COLOR[star.hue]), elapsed)
          }
          const object = board.getStarObject(star.uid)
          if (object !== null) tweens.appear(object, 320)
        }
      }
    }
    seenStars = next
  })
})

function onPointerMove(event: PointerEvent): void {
  if (board === null || handle === null || store.game === null) return
  board.setSnapshot(store.game)
  const rect = handle.renderer.domElement.getBoundingClientRect()
  const coord = board.pick(event.clientX, event.clientY, rect)
  if (coord !== null) board.setHover(coord.row, coord.col)
  handle.renderer.domElement.style.cursor = coord === null ? 'default' : 'pointer'
}

function onClick(event: MouseEvent): void {
  if (board === null || handle === null || store.game === null) return
  // v4.0 防抖：180ms 内的重复点击直接忽略。
  const now = performance.now()
  if (now - lastCellClickAt < 180) return
  lastCellClickAt = now
  const rect = handle.renderer.domElement.getBoundingClientRect()
  const coord = board.pick(event.clientX, event.clientY, rect)
  if (coord === null) return
  const before = countPlayerStars()
  store.clickCell(coord)
  // 仅当落子成功（己方星数增加）触发星尘，纯视觉反馈，不影响规则。
  if (countPlayerStars() > before && fxCanvas.value !== null) {
    const fxRect = fxCanvas.value.getBoundingClientRect()
    fx?.burst(event.clientX - fxRect.left, event.clientY - fxRect.top)
  }
}

watch(() => store.selectedUid, (uid) => board?.setSelected(uid))
watch(() => store.settings.quality, (quality) => {
  handle?.renderer.setPixelRatio(quality === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75))
})
watch(() => store.game?.levelId, () => {
  seenStars = new Set()
})

onBeforeUnmount(() => {
  fx?.destroy()
  window.removeEventListener('resize', onFxResize)
  motionQuery?.removeEventListener('change', onMotionChange)
  particles?.dispose()
  board?.dispose()
  handle?.dispose()
  tweens.clear()
})
</script>

<template>
  <div
    ref="host"
    class="star-board"
    @pointermove="onPointerMove"
    @click="onClick"
  />
  <canvas ref="fxCanvas" class="fx-canvas" aria-hidden="true" />
</template>

<style scoped>
.star-board {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
</style>
