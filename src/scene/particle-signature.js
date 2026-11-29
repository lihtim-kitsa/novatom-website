import gsap from 'gsap';
import { wordmarkInk } from './wordmark-ink.js';

const vertex = `
attribute vec2 point;
uniform float size;
uniform float progress;
uniform float time;
uniform float aspect;
varying vec3 ink;
${wordmarkInk}
vec3 emblemNode(int node) {
  if (node == 0) return vec3(-3.08, 1.10, 0.12);
  if (node == 1) return vec3(0.0, 2.42, -0.45);
  if (node == 2) return vec3(-0.88, -1.98, 0.42);
  if (node == 3) return vec3(2.42, -3.30, -0.16);
  if (node == 4) return vec3(3.08, 0.0, 0.38);
  return vec3(1.32, 3.30, 0.16);
}
vec3 emblemPoint(vec3 random) {
  if (random.x < 0.32) {
    int edge = int(floor(random.x / 0.064));
    float position = random.y;
    if (edge == 0) return mix(emblemNode(0), emblemNode(1), position);
    if (edge == 1) return mix(emblemNode(1), emblemNode(4), position);
    if (edge == 2) return mix(emblemNode(0), emblemNode(2), position);
    if (edge == 3) return mix(emblemNode(2), emblemNode(4), position);
    return mix(emblemNode(2), emblemNode(3), position);
  }
  float group = (random.x - 0.32) / 0.68;
  int node = group > 0.96 ? 5 : int(floor(group / 0.192));
  float radius = node == 5 ? 0.385 : (node == 3 ? 0.715 : 0.88);
  float angle = random.y * 6.2831853;
  float z = random.z * 2.0 - 1.0;
  float radial = sqrt(max(0.0, 1.0 - z * z));
  return emblemNode(node) + radius * vec3(cos(angle) * radial, sin(angle) * radial, z);
}
void main() {
  float seed = fract(sin(dot(point, vec2(63.31, 44.73))) * 4375.63);
  vec3 random = fract(sin((seed + vec3(3.4, 1.7, 5.1)) * vec3(212.7, 154.3, 98.2)) * 4396.8);
  vec3 emblem = emblemPoint(random);
  emblem.xy *= vec2(0.11 / aspect, 0.11) * mix(0.65, 1.0, progress);
  emblem.z *= 0.16;
  vec3 letter = vec3((point.x - 0.5) * 1.94, (0.5 - point.y) * 0.95, 0.0);
  float arrival = smoothstep(0.05 + random.z * 0.16, 0.82 + random.z * 0.15, progress);
  vec3 p = mix(emblem, letter, arrival);
  float perspective = 1.0 / (1.0 - p.z * 0.25);
  gl_Position = vec4(p.xy * perspective, 0.0, 1.0);
  float row = point.y < 0.73 ? point.y / 0.70 : (point.y - 0.79) / 0.20;
  vec3 ice = vec3(245.0, 248.0, 255.0) / 255.0;
  vec3 steel = vec3(175.0, 198.0, 232.0) / 255.0;
  vec3 cobalt = vec3(77.0, 121.0, 206.0) / 255.0;
  ink = mix(ice, steel, clamp(row / 0.65, 0.0, 1.0));
  ink = mix(ink, cobalt, clamp((row - 0.65) / 0.35, 0.0, 1.0));
  if (point.y >= 0.73) ink = mix(ink, steel, 0.3);
  float sweep = clamp(point.x + 0.14 * sin(time * 0.85), 0.0, 1.0);
  vec3 metal = wordmarkMetal(sweep, (0.5 - point.y) * 2.24, seed);
  ink = mix(ink, metal, 0.65) * (0.73 + 0.27 * seed);
  vec3 emblemInk = random.x > 0.76 ? cobalt : ice;
  ink = mix(emblemInk, ink, arrival);
  gl_PointSize = size * perspective * mix(0.50 + seed * 0.3, 0.85 + seed * 0.28, arrival);
}`;

const fragment = `
precision mediump float;
varying vec3 ink;
void main() {
  float alpha = 1.0 - smoothstep(0.24, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(ink, alpha);
}`;

let samples;
function sampleLetters(image) {
  if (samples) return samples;
  const mask = document.createElement('canvas');
  mask.width = 958;
  mask.height = 187;
  const ctx = mask.getContext('2d');
  ctx.drawImage(image, 0, 0, mask.width, mask.height);
  const { data } = ctx.getImageData(0, 0, mask.width, mask.height);
  const points = [];
  for (let y = 0; y < mask.height; y++) {
    for (let x = 0; x < mask.width; x += 2) {
      if (data[(y * mask.width + x) * 4 + 3] < 175) continue;
      points.push((x + Math.random() * 1.7) / mask.width, (y + Math.random()) / mask.height);
    }
  }
  samples = new Float32Array(points);
  return samples;
}

function compile(gl, kind, source) {
  const shader = gl.createShader(kind);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    throw new Error('Particle wordmark shader failed to compile');
  }
  return shader;
}

export function mountParticleSignature(mark) {
  const image = mark.querySelector('img');
  const canvas = mark.querySelector('canvas');
  const motion = { progress: 0 };
  let gl, program, buffer, observer, resize, tween;
  let render = () => {};
  let visible = false;
  let disposed = false;
  const dispose = () => {
    disposed = true;
    observer?.disconnect();
    resize?.disconnect();
    tween?.kill();
    gsap.ticker.remove(render);
    mark.classList.remove('is-particle');
    if (gl) {
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    }
  };

  const start = async () => {
    try {
      await image.decode();
      if (disposed) return;
      gl = canvas.getContext('webgl', { alpha: true });
      if (!gl) return;
      const points = sampleLetters(image);
      program = gl.createProgram();
      for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = compile(gl, kind, source);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { dispose(); return; }
      gl.useProgram(program);
      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      const point = gl.getAttribLocation(program, 'point');
      gl.enableVertexAttribArray(point);
      gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
      const size = gl.getUniformLocation(program, 'size');
      const progress = gl.getUniformLocation(program, 'progress');
      const clock = gl.getUniformLocation(program, 'time');
      const aspect = gl.getUniformLocation(program, 'aspect');
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      render = (time = 0) => {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(size, Math.max(1.0, canvas.width / 510));
        gl.uniform1f(progress, motion.progress);
        gl.uniform1f(clock, time);
        gl.uniform1f(aspect, canvas.width / Math.max(1, canvas.height));
        gl.drawArrays(gl.POINTS, 0, points.length / 2);
      };
      resize = new ResizeObserver(() => {
        const dpr = Math.min(devicePixelRatio, 2);
        canvas.width = Math.max(1, Math.round(mark.clientWidth * dpr));
        canvas.height = Math.max(1, Math.round(mark.clientHeight * 2 * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
        render();
        mark.classList.add('is-particle');
      });
      resize.observe(mark);
      canvas.addEventListener('webglcontextlost', dispose, { once: true });
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          gsap.ticker.add(render);
        } else {
          gsap.ticker.remove(render);
        }
      });
      const draw = render;
      render = (time) => {
        if (visible && !tween) {
          tween = gsap.to(motion, { progress: 1, delay: 0.42, duration: 1.55, ease: 'power2.inOut' });
        }
        draw(time);
      };
      observer.observe(mark);
    } catch {
      dispose();
    }
  };
  start();
  return dispose;
}
