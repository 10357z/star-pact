precision mediump float;

varying float vT;
varying float vSeed;
varying vec3 vColor;

uniform float uTime;
uniform float uSpeed;

void main() {
  float phase = fract(vT * 2.0 - uTime * uSpeed + vSeed);
  float dash = step(0.38, phase);
  float pulse = 0.5 + 0.5 * sin(phase * 6.2831853);
  // v4.6：逐段阵营色保留（我方暖金 / 对手冷蓝），降低亮度与脉冲幅度让连线更纤细柔和。
  vec3 col = vColor * (0.5 + 0.42 * pulse);
  gl_FragColor = vec4(col, (0.12 + 0.7 * dash) * (0.4 + 0.36 * pulse));
}
