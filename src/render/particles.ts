import * as THREE from 'three'
import { CONFIG } from '../core/config'

const vertexShader = `
attribute vec3 aVelocity;
attribute float aBirth;
attribute float aSeed;
uniform float uTime;
uniform float uLife;
varying float vAlpha;

void main() {
  float age = uTime - aBirth;
  float t = clamp(age / uLife, 0.0, 1.0);
  vAlpha = 1.0 - t;
  if (age < 0.0 || age > uLife) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 p = position + aVelocity * age + vec3(0.0, -0.42 * age * age, 0.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (5.0 + 11.0 * aSeed) * (1.0 - t * 0.55);
}
`

const fragmentShader = `
precision mediump float;
uniform vec3 uColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}
`

/** GPU 粒子：落子时在目标格爆发，生命周期完全由 shader 计算。 */
export class ParticleSystem {
  private readonly points: THREE.Points
  private readonly material: THREE.ShaderMaterial
  private readonly geometry: THREE.BufferGeometry
  private readonly positions: Float32Array
  private readonly velocities: Float32Array
  private readonly births: Float32Array
  private readonly seeds: Float32Array
  private cursor = 0

  constructor(scene: THREE.Scene, max = CONFIG.particles.maxAlive) {
    this.positions = new Float32Array(max * 3)
    this.velocities = new Float32Array(max * 3)
    this.births = new Float32Array(max)
    this.seeds = new Float32Array(max)
    for (let i = 0; i < max; i += 1) this.births[i] = -1000

    this.geometry = new THREE.BufferGeometry()
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3))
    this.geometry.setAttribute('aVelocity', new THREE.BufferAttribute(this.velocities, 3))
    this.geometry.setAttribute('aBirth', new THREE.BufferAttribute(this.births, 1))
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(this.seeds, 1))

    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: CONFIG.particles.lifetimeMs / 1000 },
        uColor: { value: new THREE.Color('#9fe6ff') },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    this.points = new THREE.Points(this.geometry, this.material)
    this.points.frustumCulled = false
    scene.add(this.points)
  }

  burst(x: number, y: number, z: number, color: THREE.Color, elapsed: number): void {
    const count = Math.min(CONFIG.particles.burstPerPlace, this.births.length)
    for (let i = 0; i < count; i += 1) {
      const index = this.cursor % this.births.length
      this.cursor += 1
      const angle = (i / count) * Math.PI * 2 + elapsed * 0.7
      const speed = 0.45 + 0.75 * (0.5 + 0.5 * Math.sin(i * 7.31 + elapsed))
      const base = index * 3
      this.positions[base] = x
      this.positions[base + 1] = y
      this.positions[base + 2] = z + 0.05
      this.velocities[base] = Math.cos(angle) * speed
      this.velocities[base + 1] = Math.sin(angle) * speed
      this.velocities[base + 2] = 0.2 * Math.sin(i * 3.7)
      this.births[index] = elapsed
      this.seeds[index] = 0.5 + 0.5 * Math.sin(i * 13.17)
    }
    this.material.uniforms.uColor.value = color.clone()
    this.geometry.attributes.position.needsUpdate = true
    this.geometry.attributes.aVelocity.needsUpdate = true
    this.geometry.attributes.aBirth.needsUpdate = true
    this.geometry.attributes.aSeed.needsUpdate = true
  }

  update(elapsed: number): void {
    this.material.uniforms.uTime.value = elapsed
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
    if (this.points.parent !== null) this.points.parent.remove(this.points)
  }
}
