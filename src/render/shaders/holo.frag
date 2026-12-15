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
  // WebGL1 使用 texture2D，禁止 texture() 与 #version 300 es。
  float grain = texture2D(uNoise, vUv * 2.0 + vec2(uTime * 0.02, uTime * 0.014)).r;

  // v4.6 切面晶石：把平面按六边形分成台面 + 6 个三角小面，逐面给不同亮度，模拟多面切割反光。
  vec2 p = (vUv - 0.5) * 2.0;
  float ang = atan(p.y, p.x);
  float sector = floor((ang + 3.1415926) / (6.2831853 / 6.0));
  float facet = mix(0.78, 1.12, step(0.5, mod(sector, 2.0)));
  // 左上受光面提亮，右下背光面压暗，制造立体切割感。
  facet += 0.16 * smoothstep(0.4, -0.6, p.x) * smoothstep(-0.5, 0.5, p.y);
  facet -= 0.12 * smoothstep(0.2, 0.9, p.x);

  // 台面（中心菱形）用更亮的阵营色，周围小面略暗；色相仅留中心小内芯供计分读取。
  float table = 1.0 - smoothstep(0.24, 0.44, abs(p.x) + abs(p.y));
  float dCenter = length(p);
  float coreMask = 1.0 - smoothstep(0.10, 0.24, dCenter);

  vec3 factionBase = uTint * (0.66 + 0.24 * grain) * facet;
  factionBase += uTint * table * 0.22;
  vec3 hueCore = uHue * (0.44 + 0.2 * grain);
  vec3 base = mix(factionBase, hueCore, coreMask * 0.85);

  // 柔和同色系内发光：棱线高光随角度缓慢流动，整体亮度收敛，不再有刺眼彩虹扫描。
  float edgeSheen = pow(abs(sin((ang + uTime * 0.25) * 3.0)), 12.0) * table * 0.28;
  vec3 col = base + uTint * (edgeSheen + 0.12 * fres);
  col += uTint * max(vCurl, 0.0) * 1.2;

  // 悬停/选中：切面整体提亮并加同色描边（棋盘边缘），只影响表现层。
  col += uTint * (0.16 * uHover + 0.30 * uSelected) * facet;
  float edge = smoothstep(0.38, 0.5, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
  col += uTint * edge * (0.22 + 0.85 * uHover + 1.2 * uSelected);

  gl_FragColor = vec4(col, 0.92 + fres * 0.08);
}
