"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function StarfieldBackdrop({
  density = 110,
  className = "",
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stars = Array.from({ length: density }, (_, i) => {
      // Deterministic pseudo-random distribution
      const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const r1 = seed - Math.floor(seed);
      const r2 = Math.sin(i * 93.9898 + 12.345) * 43758.5453;
      const y = r2 - Math.floor(r2);
      const r3 = Math.sin(i * 45.164 + 63.726) * 43758.5453;
      const z = r3 - Math.floor(r3);
      return {
        x: r1,
        y,
        size: 0.6 + z * 1.4,
        baseAlpha: 0.16 + z * 0.55,
        phase: i * 1.7,
        tint: i % 9 === 0 ? "101, 217, 255" : i % 13 === 0 ? "255, 180, 84" : "245, 247, 250",
      };
    });

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = reduced
          ? 1
          : 0.72 + 0.28 * Math.sin(timeMs * 0.0011 + s.phase);
        ctx.fillStyle = `rgba(${s.tint}, ${(s.baseAlpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(0);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [density, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
