import * as THREE from 'three'
import vertexShader from '../shaders/holo.vert?raw'
import fragmentShader from '../shaders/holo.frag?raw'

/** 确定性生成的 64×64 噪声图，避免 Math.random，供全息卡面采样。 */
export function createNoiseTexture(): THREE.DataTexture {
  const size = 64
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const wave = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      const value = Math.floor((0.5 + 0.5 * Math.sin(wave)) * 255)
      const index = (y * size + x) * 4
      data[index] = value
      data[index + 1] = value
      data[index + 2] = value
      data[index + 3] = 255
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

/**
 * v4.5 阵营辨识度：factionTint 为阵营主色（暖金 / 冷蓝），hueTint 仅作中心小面积内芯，
 * 让「阵营一眼可辨」与「色相可读取（影响计分）」同时成立。二者都只作用于表现，不写状态。
 */
export function createHoloMaterial(
  factionTint: THREE.Color,
  hueTint: THREE.Color,
  noise: THREE.DataTexture,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uHover: { value: 0 },
      uSelected: { value: 0 },
      uTint: { value: factionTint.clone() },
      uHue: { value: hueTint.clone() },
      uNoise: { value: noise },
    },
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
}

export function setHoloState(material: THREE.ShaderMaterial, hover: boolean, selected: boolean): void {
  material.uniforms.uHover.value = hover ? 1 : 0
  material.uniforms.uSelected.value = selected ? 1 : 0
}

export function updateHoloTime(material: THREE.ShaderMaterial, elapsed: number): void {
  material.uniforms.uTime.value = elapsed
}
