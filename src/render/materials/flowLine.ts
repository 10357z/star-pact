import * as THREE from 'three'
import { CONFIG } from '../../core/config'
import vertexShader from '../shaders/flow.vert?raw'
import fragmentShader from '../shaders/flow.frag?raw'

/** v4.5：连线颜色改由逐顶点 aColor 传入（同阵营连通块整段同色），不再使用全局 uColor。 */
export function createFlowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uSpeed: { value: CONFIG.shaders.flowSpeed },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
}

export function updateFlowTime(material: THREE.ShaderMaterial, elapsed: number): void {
  material.uniforms.uTime.value = elapsed
}
