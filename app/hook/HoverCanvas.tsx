
"use client";

import { useEffect, useRef } from "react";

interface HoverCanvasProps {
  main?: string;
  focus?: string;
  gap?: number;
  reach?: number;
}

export default function HoverCanvas({
  main = "#3b82f6",
  focus = "#ffffff",
  gap = 28,
  reach = 220,
}: HoverCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !host || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let glow = 0;
    let targetGlow = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Pointer-following background glow
      const gradient = ctx.createRadialGradient(
        x, y, 0,
        x, y, reach * 2.2
      );

      gradient.addColorStop(0, main);
      gradient.addColorStop(1, `${main}00`);

      ctx.globalAlpha = glow * 0.75;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Interactive dot grid
      ctx.fillStyle = focus;

      for (let gx = gap / 2; gx < width; gx += gap) {
        for (let gy = gap / 2; gy < height; gy += gap) {
          const distance = Math.hypot(gx - x, gy - y);

          const near = Math.max(
            0,
            1 - distance / reach
          );

          ctx.globalAlpha = 0.12 + near * glow * 0.88;

          ctx.beginPath();
          ctx.arc(
            gx,
            gy,
            1.2 + near * glow * 1.4,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      const ease = reducedMotion ? 1 : 0.12;

      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      glow += (targetGlow - glow) * ease;

      draw();

      const moving =
        Math.abs(targetX - x) +
          Math.abs(targetY - y) > 0.5 ||
        Math.abs(targetGlow - glow) > 0.01;

      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (glow < 0.01) {
        x = targetX;
        y = targetY;
      }

      targetGlow = 1;
      wake();
    };

    const handlePointerLeave = () => {
      targetGlow = 0;
      wake();
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      width = host.clientWidth;
      height = host.clientHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw();
    };

    const observer = new ResizeObserver(resize);

    observer.observe(host);

    host.addEventListener("pointermove", handlePointerMove);
    host.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();

      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [main, focus, gap, reach]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
