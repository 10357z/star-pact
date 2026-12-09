attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;

uniform float uTime;
uniform float uHover;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
varying float vCurl;

void main() {
  vUv = uv;
  vec3 p = position;
  float curl = sin(uv.y * 3.1415926) * uHover * 0.11;
  p.z += curl + sin(uv.x * 6.0 + uTime * 2.0) * 0.008 * uHover;
  vCurl = curl;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
