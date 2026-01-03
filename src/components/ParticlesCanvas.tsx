// src/components/ParticlesCanvas.tsx
"use client";

import React, { useEffect, useRef } from "react";

type Props = { className?: string };

type Dot = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
};

export default function ParticlesCanvas({ className }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const dotsRef = useRef<Dot[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const count = Math.floor(Math.min(140, (w * h) / 14000)); // 自适应数量
      const dots: Dot[] = [];
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.6 + Math.random() * 1.6,
          vx: (-0.15 + Math.random() * 0.3) * (0.6 + Math.random()),
          vy: (-0.12 + Math.random() * 0.24) * (0.6 + Math.random()),
          a: 0.08 + Math.random() * 0.18,
        });
      }
      dotsRef.current = dots;
    }

    function step() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // 轻微雾感层
      const fog = ctx.createRadialGradient(w * 0.5, h * 0.15, 0, w * 0.5, h * 0.15, Math.max(w, h));
      fog.addColorStop(0, "rgba(120, 190, 255, 0.06)");
      fog.addColorStop(0.5, "rgba(120, 255, 210, 0.04)");
      fog.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);

      const dots = dotsRef.current;
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;

        // wrap
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${d.a})`;
        ctx.fill();
      }

      if (!prefersReduced) rafRef.current = requestAnimationFrame(step);
    }

    resize();
    seed();
    if (!prefersReduced) step();

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
