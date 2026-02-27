"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface WavyBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
}

export function WavyBackground({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
}: WavyBackgroundProps) {
  const noise = createNoise3D();
  let w: number,
    h: number,
    nt: number,
    ctx: CanvasRenderingContext2D | null,
    canvas: HTMLCanvasElement | null;

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const waveColors = colors ?? [
    "#374151",
    "#1f2937",
    "#f97316",
    "#c2410c",
    "#78350f",
  ];

  function getSpeed() {
    return speed === "slow" ? 0.001 : 0.002;
  }

  function init() {
    canvas = canvasRef.current;
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    if (ctx) ctx.filter = `blur(${blur}px)`;
    nt = 0;

    window.onresize = function () {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (ctx) ctx.filter = `blur(${blur}px)`;
    };
    render();
  }

  function drawWave(n: number) {
    if (!ctx) return;
    nt += getSpeed();
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.lineWidth = waveWidth ?? 50;
      ctx.strokeStyle = waveColors[i % waveColors.length];
      for (let x = 0; x < w; x += 5) {
        const y = noise(x / 800, 0.3 * i, nt) * 100;
        ctx.lineTo(x, y + h * 0.5);
      }
      ctx.stroke();
      ctx.closePath();
    }
  }

  let animationId: number;

  function render() {
    if (!ctx) return;
    ctx.fillStyle = backgroundFill ?? "rgb(15, 23, 42)";
    ctx.globalAlpha = waveOpacity ?? 0.5;
    ctx.fillRect(0, 0, w, h);
    drawWave(5);
    animationId = requestAnimationFrame(render);
  }

  useEffect(() => {
    init();
    return () => cancelAnimationFrame(animationId);
  });

  return (
    <div
      className={cn(
        "flex h-screen flex-col items-center justify-center",
        containerClassName
      )}
    >
      <canvas
        className="absolute inset-0 z-0"
        ref={canvasRef}
        id="canvas"
      />
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}

// Simplex noise implementation
function createNoise3D() {
  const F3 = 1.0 / 3.0;
  const G3 = 1.0 / 6.0;

  const grad3 = new Float32Array([
    1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1,
    0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
  ]);

  const perm = new Uint8Array(512);
  const permGrad3x = new Float32Array(512);
  const permGrad3y = new Float32Array(512);
  const permGrad3z = new Float32Array(512);

  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const r = Math.floor(Math.random() * (i + 1));
    const t = p[i];
    p[i] = p[r];
    p[r] = t;
  }
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    const gi = (perm[i] % 12) * 3;
    permGrad3x[i] = grad3[gi];
    permGrad3y[i] = grad3[gi + 1];
    permGrad3z[i] = grad3[gi + 2];
  }

  return function noise3D(x: number, y: number, z: number): number {
    let n0 = 0, n1 = 0, n2 = 0, n3 = 0;
    const s = (x + y + z) * F3;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const k = Math.floor(z + s);
    const t = (i + j + k) * G3;
    const x0 = x - (i - t);
    const y0 = y - (j - t);
    const z0 = z - (k - t);
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=1; k2=0; }
      else if (x0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=0; k2=1; }
      else { i1=0; j1=0; k1=1; i2=1; j2=0; k2=1; }
    } else {
      if (y0 < z0) { i1=0; j1=0; k1=1; i2=0; j2=1; k2=1; }
      else if (x0 < z0) { i1=0; j1=1; k1=0; i2=0; j2=1; k2=1; }
      else { i1=0; j1=1; k1=0; i2=1; j2=1; k2=0; }
    }
    const x1 = x0 - i1 + G3;
    const y1 = y0 - j1 + G3;
    const z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2.0 * G3;
    const y2 = y0 - j2 + 2.0 * G3;
    const z2 = z0 - k2 + 2.0 * G3;
    const x3 = x0 - 1.0 + 3.0 * G3;
    const y3 = y0 - 1.0 + 3.0 * G3;
    const z3 = z0 - 1.0 + 3.0 * G3;
    const ii = i & 255;
    const jj = j & 255;
    const kk = k & 255;
    let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 < 0) n0 = 0.0;
    else { t0 *= t0; n0 = t0 * t0 * (permGrad3x[ii+perm[jj+perm[kk]]] * x0 + permGrad3y[ii+perm[jj+perm[kk]]] * y0 + permGrad3z[ii+perm[jj+perm[kk]]] * z0); }
    let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t1 < 0) n1 = 0.0;
    else { t1 *= t1; n1 = t1 * t1 * (permGrad3x[ii+i1+perm[jj+j1+perm[kk+k1]]] * x1 + permGrad3y[ii+i1+perm[jj+j1+perm[kk+k1]]] * y1 + permGrad3z[ii+i1+perm[jj+j1+perm[kk+k1]]] * z1); }
    let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t2 < 0) n2 = 0.0;
    else { t2 *= t2; n2 = t2 * t2 * (permGrad3x[ii+i2+perm[jj+j2+perm[kk+k2]]] * x2 + permGrad3y[ii+i2+perm[jj+j2+perm[kk+k2]]] * y2 + permGrad3z[ii+i2+perm[jj+j2+perm[kk+k2]]] * z2); }
    let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t3 < 0) n3 = 0.0;
    else { t3 *= t3; n3 = t3 * t3 * (permGrad3x[ii+1+perm[jj+1+perm[kk+1]]] * x3 + permGrad3y[ii+1+perm[jj+1+perm[kk+1]]] * y3 + permGrad3z[ii+1+perm[jj+1+perm[kk+1]]] * z3); }
    return 32.0 * (n0 + n1 + n2 + n3);
  };
}
