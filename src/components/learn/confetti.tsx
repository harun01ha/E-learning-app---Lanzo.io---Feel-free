"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "./celebrate";

/**
 * One short burst of confetti (about 1.6 s), drawn on a canvas. Nothing is
 * drawn when the device asks for reduced motion. Purely decorative.
 */
export function Confetti({ fire }: { fire: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!fire || !canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const style = getComputedStyle(canvas);
    const colors = ["--primary", "--reward", "--success"].map(
      (v) => style.getPropertyValue(v).trim() || "#999",
    );
    const pieces = Array.from({ length: 40 }, () => ({
      x: width / 2,
      y: height * 0.35,
      vx: (Math.random() - 0.5) * 6,
      vy: -Math.random() * 9 - 3,
      size: 5 + Math.random() * 5,
      spin: Math.random() * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const start = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = Math.max(0, 1 - t / 1600);
      for (const p of pieces) {
        p.vy += 0.28;
        p.x += p.vx;
        p.y += p.vy;
        p.spin += 0.2;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
      if (t < 1600) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [fire]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
