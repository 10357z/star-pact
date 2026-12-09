import * as THREE from 'three'
import { CONFIG } from '../../core/config'
import vertexShader from '../shaders/flow.vert?raw'
import fragmentShader from '../shaders/flow.frag?raw'

export function createFlowMaterial(color: THREE.Color): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uSpeed: { value: CONFIG.shaders.flowSpeed },
      uColor: { value: color.clone() },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
}

export function updateFlowTime(material: THREE.ShaderMaterial, elapsed: number): void {
  material.uniforms.uTime.value = elapsed
}
