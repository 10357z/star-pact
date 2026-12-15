precision mediump float;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
varying float vCurl;

uniform float uTime;
uniform float uHover;
uniform float uSelected;
uniform vec3 uTint;
uniform vec3 uHue;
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

  // v4.5：阵营色作整片主色；色相（影响计分）仅保留在中心约 1/3 半径的内芯，亮度压低避免抢阵营辨识。
  float dCenter = length(vUv - 0.5);
  float coreMask = 1.0 - smoothstep(0.11, 0.21, dCenter);
  vec3 factionBase = uTint * (0.62 + 0.3 * grain);
  vec3 hueCore = uHue * (0.42 + 0.22 * grain);
  vec3 base = mix(factionBase, hueCore, coreMask * 0.85);

  vec3 col = base
    + rainbow * (0.09 + 0.30 * uHover + 0.22 * uSelected) * scan
    + uTint * fres * (0.8 + 0.7 * uHover + 0.5 * uSelected);
  col += uTint * max(vCurl, 0.0) * 2.0;

  // 选中/悬停时加一圈明显同色描边（棋盘边缘），只影响表现层。
  float edge = smoothstep(0.40, 0.5, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
  col += uTint * edge * (0.18 + 0.85 * uHover + 1.2 * uSelected);

  gl_FragColor = vec4(col, 0.90 + fres * 0.10);
}
