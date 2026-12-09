import * as THREE from 'three'
import starfieldVert from './shaders/starfield.vert?raw'
import starfieldFrag from './shaders/starfield.frag?raw'

export type FrameCallback = (deltaSeconds: number, elapsedSeconds: number) => void

export interface SceneHandle {
  readonly renderer: THREE.WebGLRenderer
  readonly scene: THREE.Scene
  readonly camera: THREE.PerspectiveCamera
  readonly backgroundMaterial: THREE.ShaderMaterial
  onFrame(callback: FrameCallback): void
  dispose(): void
}

/** 创建双场景渲染器：先画全屏星空 shader，再画透视星盘。 */
export function createScene(host: HTMLElement): SceneHandle {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.autoClear = false
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0, 9.4)
  camera.lookAt(0, 0, 0)

  const bgScene = new THREE.Scene()
  const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const backgroundMaterial = new THREE.ShaderMaterial({
    vertexShader: starfieldVert,
    fragmentShader: starfieldFrag,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#040718') },
      uColorB: { value: new THREE.Color('#1c2d68') },
    },
    depthTest: false,
    depthWrite: false,
  })
  const bgGeometry = new THREE.PlaneGeometry(2, 2)
  const bgMesh = new THREE.Mesh(bgGeometry, backgroundMaterial)
  bgScene.add(bgMesh)

  const clock = new THREE.Clock()
  const callbacks: FrameCallback[] = []
  let raf = 0

  function resize(): void {
    const width = host.clientWidth || window.innerWidth
    const height = host.clientHeight || window.innerHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    camera.updateProjectionMatrix()
  }

  window.addEventListener('resize', resize)
  resize()

  function frame(): void {
    raf = requestAnimationFrame(frame)
    const delta = clock.getDelta()
    const elapsed = clock.elapsedTime
    backgroundMaterial.uniforms.uTime.value = elapsed
    for (const callback of callbacks) callback(delta, elapsed)
    renderer.clear()
    renderer.render(bgScene, bgCamera)
    renderer.clearDepth()
    renderer.render(scene, camera)
  }
  frame()

  return {
    renderer,
    scene,
    camera,
    backgroundMaterial,
    onFrame(callback: FrameCallback): void {
      callbacks.push(callback)
    },
    dispose(): void {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      bgGeometry.dispose()
      backgroundMaterial.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement)
    },
  }
}
