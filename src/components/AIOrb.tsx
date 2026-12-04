"use client";

import React, { useEffect, useRef } from "react";

export type OrbState = "idle" | "search" | "ring" | "answer";

interface AIOrbProps {
  state: OrbState;
  center?: [number, number];
  scaleMultiplier?: number;
  className?: string;
}

const VERTEX_SHADER = `
attribute vec2 p;
void main() {
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 res;
uniform float t, rot, spread, ring, scale;
uniform vec2 tilt;
uniform vec2 ctr;

mat3 ry(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 rx(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 rz(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }

float aa;

float band(vec3 n, mat3 m, float off, float tw) {
  vec3 q = m * n;
  float d = q.y - off + 0.22 * sin(q.x * 2.6 + tw) * (1.0 - spread * 0.7);
  float lo = exp(min(d, 0.0) * 55.0);
  float hi = exp(-max(d, 0.0) * 5.5) * 0.55;
  return mix(lo, hi, smoothstep(-aa, aa, d));
}

void main() {
  float px = 1.0 / (min(res.x, res.y) * 0.23 * scale);
  aa = px * 1.5;
  vec2 uv = (gl_FragCoord.xy - res * ctr) * px;
  float r0 = length(uv);
  float cov = 1.0 - smoothstep(1.0 - px * 1.5, 1.0 + px * 0.5, r0);
  float r = min(r0, 0.9999);
  uv *= r / max(r0, 1e-4);

  vec3 col = vec3(0.0);
  float a = 0.0;
  float glow = exp(-max(r0 - 1.0, 0.0) * 2.4) * 0.5 * (1.0 + spread * 0.8 + ring * 0.5);

  if (cov > 0.0) {
    vec3 n = vec3(uv, sqrt(1.0 - r * r));
    vec3 nb = vec3(uv, -n.z);
    mat3 base = rx(tilt.y * 0.6) * ry(tilt.x * 0.6);
    mat3 m1 = rz(0.5 + 0.25 * sin(t * 0.3) - spread * 0.5) * ry(rot) * rx(0.35);
    mat3 m2 = rz(-0.9 + 0.3 * cos(t * 0.23) + spread * 0.9) * ry(-rot * 0.7 + 2.0) * rx(-0.25);
    float off1 = mix(0.15 * sin(t * 0.4), -0.05, spread);
    float off2 = mix(-0.2, 0.1, spread);
    float b = band(base * n, m1, off1, t * 0.6) * 1.0
            + band(base * n, m2, off2, -t * 0.5) * 0.6 * (1.0 - spread * 0.6)
            + 0.35 * (band(base * nb, m1, off1, t * 0.6) + band(base * nb, m2, off2, -t * 0.5) * 0.6);
    float fres = pow(1.0 - n.z, 3.0);
    vec2 ld = normalize(vec2(cos(rot * 1.3 + 1.0), sin(rot * 1.3 + 1.0) * 0.6 + 0.4));
    float rim = fres * (0.15 + 2.2 * pow(max(dot(normalize(uv + 1e-4), ld), 0.0), 3.0));
    float inten = 2.2 * b * (0.45 + 0.8 * fres + 0.6 * n.z * spread) + rim * 1.4;
    inten = mix(inten, exp(-pow((r - 0.7) * 3.2, 2.0)) * 0.9 + rim * 0.6, ring);
    col = vec3(0.95, 0.55, 0.16) * inten + vec3(1.0, 0.90, 0.72) * pow(inten, 2.5) * 0.55;
    col = 1.0 - exp(-col * 1.3);
    col += vec3(0.06, 0.03, 0.01) * (1.0 - r);
    a = cov;
    col *= cov;
  }

  col += vec3(0.95, 0.55, 0.16) * glow * (1.0 - a);
  a = max(a, glow);
  gl_FragColor = vec4(col, a);
}
`;

const STATE_TARGETS: Record<
  OrbState,
  { speed: number; spread: number; ring: number; scale: number }
> = {
  idle: { speed: 0.35, spread: 0, ring: 0, scale: 1.0 },
  search: { speed: 1.65, spread: 0, ring: 0, scale: 0.94 },
  ring: { speed: 0.85, spread: 0, ring: 1, scale: 1.05 },
  answer: { speed: 0.5, spread: 1, ring: 0, scale: 1.08 },
};

export default function AIOrb({
  state,
  center = [0.5, 0.5],
  scaleMultiplier = 1,
  className = "",
}: AIOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<OrbState>(state);
  const centerRef = useRef<[number, number]>(center);
  const scaleMultRef = useRef<number>(scaleMultiplier);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    centerRef.current = center;
  }, [center]);

  useEffect(() => {
    scaleMultRef.current = scaleMultiplier;
  }, [scaleMultiplier]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: false,
      alpha: true,
      antialias: true,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      res: loc("res"),
      t: loc("t"),
      rot: loc("rot"),
      spread: loc("spread"),
      ring: loc("ring"),
      scale: loc("scale"),
      tilt: loc("tilt"),
      ctr: loc("ctr"),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;

    let isVisible = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      targetTiltX = e.clientX / window.innerWidth - 0.5;
      targetTiltY = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const current = { speed: 0.35, spread: 0, ring: 0, scale: 1 };
    let rot = 0;
    let prevTime = 0;

    const render = (nowMs: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(render);
      const now = nowMs / 1000;
      const dt = Math.min(now - prevTime, 0.05);
      prevTime = now;

      const target = STATE_TARGETS[stateRef.current] || STATE_TARGETS.idle;
      const k = Math.min(1, 3 * dt);
      current.speed += (target.speed - current.speed) * k;
      current.spread += (target.spread - current.spread) * k;
      current.ring += (target.ring - current.ring) * k;
      current.scale += (target.scale - current.scale) * k;

      rot += dt * current.speed;
      tiltX += (targetTiltX - tiltX) * 0.04;
      tiltY += (targetTiltY - tiltY) * 0.04;

      const [cx, cy] = centerRef.current;
      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform2f(uniforms.ctr, cx, cy);
      gl.uniform1f(uniforms.t, now);
      gl.uniform1f(uniforms.rot, rot);
      gl.uniform1f(uniforms.spread, current.spread);
      gl.uniform1f(uniforms.ring, current.ring);
      gl.uniform1f(
        uniforms.scale,
        current.scale * scaleMultRef.current * (1 + 0.012 * Math.sin(1.4 * now))
      );
      gl.uniform2f(uniforms.tilt, tiltX, tiltY);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId) {
        prevTime = performance.now() / 1000;
        rafId = requestAnimationFrame(render);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

