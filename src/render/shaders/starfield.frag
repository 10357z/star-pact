precision mediump float;

varying vec2 vUv;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;

// WebGL1 / GLSL ES 1.0：循环上界为编译期常量，绝不用 uniform 控制迭代。
const int FBM_OCTAVES = 5;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < FBM_OCTAVES; i++) {
    value += amp * noise2(p);
    p *= 2.03;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = vUv;
  float drift = fbm(uv * 3.2 + vec2(uTime * 0.018, uTime * 0.011));
  float nebula = smoothstep(0.30, 0.78, drift);
  vec3 col = mix(uColorA, uColorB, nebula);

  vec2 starGrid = uv * vec2(180.0, 110.0);
  vec2 cellId = floor(starGrid);
  vec2 cellUv = fract(starGrid) - 0.5;
  float h = hash21(cellId);
  float star = smoothstep(0.055, 0.0, length(cellUv)) * step(0.986, h);
  float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + h * 51.0);
  col += vec3(0.78, 0.88, 1.0) * star * twinkle;

  float vignette = smoothstep(1.15, 0.25, length(uv - 0.5) * 1.7);
  col *= 0.55 + 0.45 * vignette;
  gl_FragColor = vec4(col, 1.0);
}
