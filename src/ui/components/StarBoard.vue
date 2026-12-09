<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { useGameStore } from '../../state/store'
import { createScene, type SceneHandle } from '../../render/scene'
import { Board3D } from '../../render/board3d'
import { ParticleSystem } from '../../render/particles'
import { TweenManager } from '../../render/tween'
import type { Hue } from '../../core/types'

const store = useGameStore()
const host = ref<HTMLDivElement | null>(null)
let handle: SceneHandle | null = null
let board: Board3D | null = null
let particles: ParticleSystem | null = null
const tweens = new TweenManager()
let seenStars = new Set<string>()

const PARTICLE_COLOR: Record<Hue, string> = {
  dawn: '#ffd98a',
  tide: '#7fe8e0',
  shade: '#b79cff',
}

onMounted(() => {
  if (host.value === null) return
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
  const rect = handle.renderer.domElement.getBoundingClientRect()
  const coord = board.pick(event.clientX, event.clientY, rect)
  if (coord !== null) store.clickCell(coord)
}

watch(() => store.selectedUid, (uid) => board?.setSelected(uid))
watch(() => store.settings.quality, (quality) => {
  handle?.renderer.setPixelRatio(quality === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75))
})
watch(() => store.game?.levelId, () => {
  seenStars = new Set()
})

onBeforeUnmount(() => {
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
</template>

<style scoped>
.star-board {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
