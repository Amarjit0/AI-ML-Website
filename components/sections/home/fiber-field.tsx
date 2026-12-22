"use client";

import { useEffect, useRef } from "react";

/*
 * Light-fibre field behind the hero: thousands of fine strands sweeping across the
 * canvas, with a slow band of light travelling along them. One full-screen fragment
 * shader, no libraries. On load the strands rush in and settle; near the pointer
 * they catch the light. It pauses when off screen or in a background tab, draws a
 * single still frame for reduced motion, and leaves the CSS glow underneath if
 * WebGL is unavailable.
 */

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uTorch;
uniform float uTorchOn;
uniform float uIntro;
uniform vec3 uBg;
uniform vec3 uFiber;
uniform vec3 uCoral;
uniform vec3 uViolet;
uniform vec3 uBlue;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Fine strands: dense across the flow, long along it.
float strands(float across, float along, float density, float drift) {
  float n = noise(vec2(across * density, along * 1.4 - drift));
  float sparkle = noise(vec2(across * density * 0.35 + 11.0, along * 0.5 + drift * 0.6));
  return pow(n, 10.0) * (0.25 + 1.75 * sparkle);
}

vec3 signal(float x) {
  vec3 c = mix(uCoral, uViolet, smoothstep(0.0, 0.6, x));
  return mix(c, uBlue, smoothstep(0.6, 0.95, x));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime;

  // Rotate so the strands rise from bottom left to top right, then bend them.
  float angle = 0.62;
  vec2 q = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
  q += (uPointer - 0.5) * vec2(0.05, -0.04);
  float bend = 0.28 * q.x * q.x + 0.06 * sin(q.x * 1.7 + t * 0.12);
  float across = q.y + bend;
  float along = q.x;

  float s = strands(across, along, 190.0, t * 0.22)
          + 0.7 * strands(across + 4.7, along, 330.0, t * 0.34)
          + 0.45 * strands(across + 9.1, along, 90.0, t * 0.16);

  // A wide band of light that drifts slowly through the strands.
  float bandCentre = 0.05 + 0.12 * sin(t * 0.09);
  float band = exp(-pow((across - bandCentre) * 2.6, 2.0));
  float halo = exp(-pow((across - bandCentre) * 1.1, 2.0));

  // Keep the middle calm behind the headline and fade into the page at the edges.
  float behindText = smoothstep(0.0, 0.42, length((uv - vec2(0.5, 0.62)) * vec2(1.1, 1.9)));

  // Arrival: the strands start as a bright rush and settle into the slow drift.
  // The flare stays off the copy so the words are readable as they land.
  float flare = uIntro * mix(0.15, 1.0, behindText);
  band *= 1.0 + 2.6 * flare;
  halo *= 1.0 + 1.5 * flare;
  float edges = smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.82, uv.y);
  float mask = edges * mix(0.32, 1.0, behindText);

  vec3 tint = mix(uFiber, signal(uv.x * 0.9 + 0.05), 0.42);
  vec3 col = tint * s * (0.2 + 1.3 * band) * mask;
  col += signal(uv.x) * halo * 0.07 * edges;

  // Torchlight: strands near the pointer catch the light.
  vec2 torchP = (uTorch * uRes - 0.5 * uRes) / uRes.y;
  vec2 d = p - torchP;
  float torch = exp(-dot(d, d) * 6.0) * uTorchOn;
  col += tint * s * torch * 4.0 * edges;
  col += signal(uTorch.x) * torch * 0.06 * edges;

  // Dither to stop banding in the soft glow.
  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0;

  gl_FragColor = vec4(uBg + col, 1.0);
}
`;

const MAX_PIXEL_RATIO = 1.5;
const STILL_FRAME_TIME = 24;
/** The opening rush: how far ahead time jumps, and how quickly it settles (seconds). */
const INTRO_DISTANCE = 7;
const INTRO_SECONDS = 1.1;

function readColor(name: string): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace("#", "");
  const value = Number.parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function FiberField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uRes = uniform("uRes");
    const uTime = uniform("uTime");
    const uPointer = uniform("uPointer");
    const uTorch = uniform("uTorch");
    const uTorchOn = uniform("uTorchOn");
    const uIntro = uniform("uIntro");
    gl.uniform3fv(uniform("uBg"), readColor("--bg-0"));
    gl.uniform3fv(uniform("uFiber"), readColor("--hero-fiber"));
    gl.uniform3fv(uniform("uCoral"), readColor("--glow-coral"));
    gl.uniform3fv(uniform("uViolet"), readColor("--glow-violet"));
    gl.uniform3fv(uniform("uBlue"), readColor("--glow-blue"));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    // Pointer position on the canvas (0–1, y up), and how lit the torch is.
    const torch = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, on: 0, targetOn: 0 };
    let frame = 0;
    let running = false;
    let onScreen = true;
    let elapsed = 0;
    let last = 0;

    function resize() {
      if (!canvas || !gl) return;
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }

    function draw(time: number) {
      if (!gl) return;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
      torch.x += (torch.targetX - torch.x) * 0.12;
      torch.y += (torch.targetY - torch.y) * 0.12;
      torch.on += (torch.targetOn - torch.on) * 0.05;
      // Time runs fast at first, then eases to normal speed: a rush that settles.
      const warp = reducedMotion ? 0 : INTRO_DISTANCE * (1 - Math.exp(-time / INTRO_SECONDS));
      const intro = reducedMotion ? 0 : Math.exp(-time / (INTRO_SECONDS * 0.8));
      gl.uniform1f(uTime, time + warp);
      gl.uniform1f(uIntro, intro);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform2f(uTorch, torch.x, torch.y);
      gl.uniform1f(uTorchOn, torch.on);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(now: number) {
      elapsed += Math.min(now - last, 50) / 1000;
      last = now;
      draw(elapsed);
      frame = requestAnimationFrame(loop);
    }

    function update() {
      const shouldRun = !reducedMotion && onScreen && document.visibilityState === "visible";
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    }

    function onPointerMove(event: PointerEvent) {
      pointer.targetX = event.clientX / window.innerWidth;
      pointer.targetY = event.clientY / window.innerHeight;
      if (!canvas || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = 1 - (event.clientY - rect.top) / rect.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (inside && torch.targetOn === 0) {
        // Appear where the pointer is rather than sliding in from the last spot.
        torch.x = x;
        torch.y = y;
      }
      torch.targetX = x;
      torch.targetY = y;
      torch.targetOn = inside ? 1 : 0;
    }

    function onPointerLeave() {
      torch.targetOn = 0;
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw(reducedMotion ? STILL_FRAME_TIME : elapsed);
    });
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      update();
    });
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", update);
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    resize();
    draw(reducedMotion ? STILL_FRAME_TIME : 0);
    canvas.dataset.ready = "";
    update();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-[700ms] ease-out-quart data-ready:opacity-100"
    />
  );
}
