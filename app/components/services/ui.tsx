"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// export const wrap = "mx-auto px-6 lg:px-10";
export const h2 =
  "min-w-0 break-words text-3xl font-bold tracking-tight md:text-4xl";
export const body = "text-base leading-relaxed text-[#4b5270]";

const intro =
  "A professionally managed services provider can give you the decisive edge to:";

/* Content stays visible without JS; only off-screen blocks are hidden, then revealed. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setHidden(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHidden(false);
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`min-w-0 motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${hidden ? "motion-safe:translate-y-7 motion-safe:opacity-0" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function Photo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <div className={`group overflow-hidden rounded-md ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
      />
    </div>
  );
}

export function Chevron() {
  const dots: ReactNode[] = [];
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 20 + col * 24 + (6 - Math.abs(row - 6)) * 14;
      const y = 10 + row * 18;
      const s = 1.5 + col;
      dots.push(
        <path
          key={`${row}-${col}`}
          d={`M${x} ${y - s}l${s} ${s}l${-s} ${s}l${-s} ${-s}z`}
          className="motion-safe:animate-pulse"
          style={{ animationDelay: `${col * 180}ms` }}
        />,
      );
    }
  }
  return (
    <svg aria-hidden viewBox="0 0 220 240" className="h-56 w-52 fill-[#2d56d7]">
      {dots}
    </svg>
  );
}

/* Flowing ribbon lines drawn on canvas; a single still frame when reduced motion is on. */
export function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      frame = 0;
    const draw = (time: number) => {
      const t = time / 1600;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        for (let x = 0; x <= w + 8; x += 8) {
          const p = x / w;
          const y =
            h * 0.62 +
            Math.sin(p * 5 + t + i * 0.16) * h * 0.22 * p +
            Math.cos(p * 9 - t * 0.7 + i * 0.1) * h * 0.08 +
            (i - 9) * 7 * p;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 6 === 0 ? "#12e408" : "#06a5e7";
        ctx.globalAlpha = 0.15 + i * 0.03;
        ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cancelAnimationFrame(frame);
      draw(performance.now());
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.35em] text-[#2d56d7]";
export const title = "mt-3 text-3xl font-bold tracking-tight md:text-5xl";
const icons = [
  "M10 6l-7 6 7 6M3 12h9l8-8M12 12l8 8",
  "M3 5h3l2 10h10l2-7H7M9 20h1M17 20h1M13 7v5M11 9h5",
  "M3 5h18v14H3zM3 9h18",
  "M5 5h14v14H5zM10 10l6 2-3 1-1 3z",
  "M4 20L15 9M14 4a5 5 0 006 6M4 4l16 16",
];
export function Icon({ i }: { i: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-9 w-9 fill-none stroke-[#2d56d7]"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[i]} />
    </svg>
  );
}

export function Enter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div
      className={`motion-safe:transition-[opacity,transform] motion-safe:duration-1000 ${ready ? "" : "motion-safe:translate-y-8 motion-safe:opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}
