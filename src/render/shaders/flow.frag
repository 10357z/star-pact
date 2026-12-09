precision mediump float;

varying float vT;
varying float vSeed;

uniform float uTime;
uniform float uSpeed;
uniform vec3 uColor;

void main() {
  float phase = fract(vT * 2.0 - uTime * uSpeed + vSeed);
  float dash = step(0.38, phase);
  float pulse = 0.5 + 0.5 * sin(phase * 6.2831853);
  vec3 col = uColor * (0.65 + 0.75 * pulse);
  gl_FragColor = vec4(col, (0.18 + 0.82 * dash) * (0.55 + 0.45 * pulse));
}
