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
  // v4.7：3D 层只画圆形柔光 + 暗金细描边，不再用阵营色整块填充方格。
  // 宝石本体的切面/高光/体积全部由 2D 覆盖层 StarTokens.vue 呈现（2D 精致版，非真 3D）。
  vec2 p = (vUv - 0.5) * 2.0;
  float d = length(p);

  // 圆形软边遮罩：圆外透明，格子不再出现橙/蓝方形底色。
  float disc = 1.0 - smoothstep(0.80, 0.98, d);
  // 中心亮、边缘淡的柔和同色光晕（低强度，不刺眼）。
  float halo = pow(1.0 - clamp(d, 0.0, 1.0), 2.0);
  vec3 col = uTint * (0.18 + 0.30 * halo);

  // 色相仅作中心极淡内芯，供计分读取，面积很小不影响阵营辨识。
  float core = 1.0 - smoothstep(0.0, 0.34, d);
  col += uHue * core * 0.12;

  // 悬停/选中：暗金细描边（棋盘边缘），只影响表现层。
  float ring = smoothstep(0.78, 0.86, d) * (1.0 - smoothstep(0.92, 0.99, d));
  vec3 gold = vec3(0.86, 0.72, 0.42);
  col += gold * ring * (0.25 + 0.9 * uHover + 1.3 * uSelected);

  float alpha = disc * (0.55 + 0.35 * uHover + 0.4 * uSelected);
  gl_FragColor = vec4(col, alpha);
}
