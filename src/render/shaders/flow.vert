precision mediump float;

attribute float aT;
attribute float aSeed;
attribute vec3 aColor;

varying float vT;
varying float vSeed;
varying vec3 vColor;

void main() {
  vT = aT;
  vSeed = aSeed;
  vColor = aColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
