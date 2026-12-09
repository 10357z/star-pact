precision mediump float;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
varying float vCurl;

uniform float uTime;
uniform float uHover;
uniform float uSelected;
uniform vec3 uTint;
uniform sampler2D uNoise;

void main() {
  float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.4);
  float scan = sin((vUv.y + uTime * 0.32) * 88.0) * 0.5 + 0.5;
  float irid = sin(vUv.x * 7.0 + vUv.y * 4.0 + uTime * 1.5) * 0.5 + 0.5;
  vec3 rainbow = vec3(
    0.5 + 0.5 * sin(irid * 6.2831853),
    0.5 + 0.5 * sin(irid * 6.2831853 + 2.09),
    0.5 + 0.5 * sin(irid * 6.2831853 + 4.19)
  );

  // WebGL1 使用 texture2D，禁止 texture() 与 #version 300 es。
  float grain = texture2D(uNoise, vUv * 2.0 + vec2(uTime * 0.02, uTime * 0.014)).r;
  vec3 base = uTint * (0.52 + 0.3 * grain);
  vec3 col = base
    + rainbow * (0.14 + 0.38 * uHover + 0.26 * uSelected) * scan
    + vec3(0.34, 0.76, 1.0) * fres * (0.55 + 0.7 * uHover + 0.4 * uSelected);
  col += vec3(0.2, 0.4, 0.7) * max(vCurl, 0.0) * 2.0;

  gl_FragColor = vec4(col, 0.90 + fres * 0.10);
}
