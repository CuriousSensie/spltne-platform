/**
 * The marketing site's "streaks" background shader, verbatim (site/src/components/shaders/library.ts: COMMON + STREAKS),
 * with its "ocean" palette. Fragment shader bodies are GLSL ES 3.00; COMMON provides uniforms, noise, palette and ripple.
 */
export const OCEAN = ["#04101e", "#0f2f4a", "#4f7f9f", "#b8c9d8"] as const;

export const COMMON = /* glsl */ `
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;   // 0..1, smoothed
uniform vec3 u_click;   // xy 0..1, z = time of click
uniform vec3 u_c0, u_c1, u_c2, u_c3;
uniform vec2 u_origin;  // this canvas's offset inside a shared "world" (px); 0 when not anchored
uniform vec2 u_world;   // size of that world (px); equals u_res when not anchored
out vec4 o;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
const mat2 ROT = mat2(0.8, 0.6, -0.6, 0.8);
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = ROT * p * 2.02; a *= 0.5; } return v; }

vec3 pal(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c = mix(u_c0, u_c1, smoothstep(0.0, 0.4, t));
  c = mix(c, u_c2, smoothstep(0.35, 0.75, t));
  return mix(c, u_c3, smoothstep(0.75, 1.0, t));
}
vec2 aspectUv(vec2 p01) { return (p01 - 0.5) * vec2(u_world.x / u_world.y, 1.0); }
vec2 fragUv() { return (gl_FragCoord.xy + u_origin - 0.5 * u_world) / u_world.y; }
float grain() { return hash(gl_FragCoord.xy + fract(u_time * 7.0) * 100.0) - 0.5; }
// Anti-aliased square, side = size (0..1 of the cell), centred in cell-local coords f; cs = cell size in px.
float box(vec2 f, float size, float cs) {
  vec2 d = abs(f - 0.5);
  float aa = 1.0 / cs;
  return 1.0 - smoothstep(size * 0.5 - aa, size * 0.5 + aa, max(d.x, d.y));
}
float ripple(vec2 uv) {
  float age = u_time - u_click.z;
  if (age < 0.0 || age > 3.0) return 0.0;
  float d = length(uv - aspectUv(u_click.xy));
  float r = age * 0.7;
  return sin((d - r) * 38.0) * exp(-abs(d - r) * 10.0) * exp(-age * 1.4);
}
`;

/** Horizontal light streaks, like a long-exposure through blinds; the pointer is a light leak. */
export const STREAKS = /* glsl */ `
void main() {
  vec2 uv = fragUv();
  vec2 m = aspectUv(u_mouse);
  float t = u_time;
  vec2 p = vec2(uv.x * 0.45 - t * 0.06, uv.y * 7.0);
  float band = fbm(p + vec2(0.0, fbm(vec2(uv.x * 0.8 + t * 0.05, uv.y * 3.0)) * 1.5));
  band += 0.08 * sin(uv.y * 60.0 + t * 0.5);
  float leak = exp(-pow(length((uv - m) * vec2(0.5, 1.6)), 2.0) * 3.0);
  float glow = exp(-pow(length((uv - vec2(sin(t * 0.2) * 0.6, 0.1)) * vec2(0.6, 1.4)), 2.0) * 2.0);
  vec3 col = pal(band * 0.75 + leak * 0.35 + glow * 0.2 + ripple(uv) * 0.1);
  col *= 1.0 - 0.35 * dot(uv, uv);
  col += grain() * 0.05;
  o = vec4(col, 1.0);
}`;
