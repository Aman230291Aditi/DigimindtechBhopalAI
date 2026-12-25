"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

/* =====================================================================
   Types
   ===================================================================== */
interface IconProps {
  /** pointer is over the card */
  active: boolean;
  /** card has scrolled into view (starts the draw-in) */
  seen: boolean;
}

export interface Feature {
  title: string;
  text: string;
  icon: (props: IconProps) => ReactNode;
}

export interface EnterpriseDataSectionProps {
  heading?: string;
  subheading?: string;
  features?: Feature[];
}

const ease = [0.22, 1, 0.36, 1] as const;

/* =====================================================================
   Animated line icons  (all 140 x 140, stroke = currentColor)
   ===================================================================== */

/* ---- 1. nested diamonds / squares ---------------------------------- */
const LAYERS = [
  { diamond: true, r: 66 },
  { diamond: false, r: 33 },
  { diamond: true, r: 33 },
  { diamond: false, r: 16.5 },
  { diamond: true, r: 16.5 },
];

function layerPoints(diamond: boolean, r: number) {
  const c = 70;
  return diamond
    ? `${c},${c - r} ${c + r},${c} ${c},${c + r} ${c - r},${c}`
    : `${c - r},${c - r} ${c + r},${c - r} ${c + r},${c + r} ${c - r},${c + r}`;
}

export function IconNested({ active, seen }: IconProps) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth={1.5}
      className="size-full overflow-visible" aria-hidden="true">
      {LAYERS.map((l, i) => (
        // hover: every layer turns 45deg, alternating direction
        <motion.g key={i}
          animate={{ rotate: active ? (i % 2 ? -45 : 45) : 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 13, delay: i * 0.04 }}>
          {/* idle: slow staggered breathing */}
          <motion.g
            animate={reduce ? undefined : { scale: [1, 0.93, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}>
            {/* on scroll-in: outlines draw themselves */}
            <motion.polygon
              points={layerPoints(l.diamond, l.r)}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: seen ? 1 : 0 }}
              transition={{ duration: 1, ease, delay: i * 0.15 }}
            />
          </motion.g>
        </motion.g>
      ))}
    </svg>
  );
}

/* ---- 2. four sliders ----------------------------------------------- */
const BARS = [
  { x: 21, t: [30, 18], b: [98, 110], d: 5.2, o: 0.45 },
  { x: 47, t: [12, 28], b: [98, 84], d: 4.4, o: 0.62 },
  { x: 73, t: [28, 10], b: [118, 100], d: 5.8, o: 0.8 },
  { x: 99, t: [8, 24], b: [80, 104], d: 4.8, o: 1 },
];
const R = 6;

function Bar({ bar, index, active, seen }: { bar: (typeof BARS)[number]; index: number } & IconProps) {
  const reduce = useReducedMotion();
  const top = useMotionValue(bar.t[0]);
  const bot = useMotionValue(bar.b[0]);
  const y1 = useTransform(top, (v) => v + R);
  const y2 = useTransform(bot, (v) => v - R);

  // idle: each handle drifts along its track at its own pace
  useEffect(() => {
    if (reduce || !seen) return;
    const speed = active ? 0.55 : 1; // hover speeds everything up
    const a = animate(top, [bar.t[0], bar.t[1], bar.t[0]],
      { duration: bar.d * speed, repeat: Infinity, ease: "easeInOut" });
    const b = animate(bot, [bar.b[0], bar.b[1], bar.b[0]],
      { duration: bar.d * 1.15 * speed, repeat: Infinity, ease: "easeInOut" });
    return () => { a.stop(); b.stop(); };
  }, [reduce, seen, active, bar, top, bot]);

  return (
    <motion.g
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: seen ? bar.o : 0, y: seen ? 0 : 14 }}
      transition={{ duration: 0.7, ease, delay: index * 0.12 }}>
      <motion.line x1={bar.x} x2={bar.x} y1={y1} y2={y2} />
      {[top, bot].map((cy, k) => (
        <motion.circle key={k} cx={bar.x} cy={cy} r={R}
          fill="currentColor"
          animate={{ fillOpacity: active ? 1 : 0 }}
          transition={{ duration: 0.25, delay: index * 0.04 }} />
      ))}
    </motion.g>
  );
}

export function IconSliders({ active, seen }: IconProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth={1.5}
      className="size-full overflow-visible" aria-hidden="true">
      {BARS.map((bar, i) => (
        <Bar key={bar.x} bar={bar} index={i} active={active} seen={seen} />
      ))}
    </svg>
  );
}

/* ---- 3. crosshair + diamond ---------------------------------------- */
const TICKS = [
  { x1: 70, y1: 6, x2: 70, y2: 56, ox: 0.5, oy: 1, axis: "y" },   // top
  { x1: 70, y1: 84, x2: 70, y2: 134, ox: 0.5, oy: 0, axis: "y" }, // bottom
  { x1: 6, y1: 70, x2: 56, y2: 70, ox: 1, oy: 0.5, axis: "x" },   // left
  { x1: 84, y1: 70, x2: 134, y2: 70, ox: 0, oy: 0.5, axis: "x" }, // right
] as const;

export function IconCrosshair({ active, seen }: IconProps) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth={1.5}
      className="size-full overflow-visible" aria-hidden="true">
      {/* ticks draw in, then "scan" (extend and retract) */}
      {TICKS.map((t, i) => {
        const loop = reduce ? {} : t.axis === "y" ? { scaleY: [1, 0.7, 1] } : { scaleX: [1, 0.7, 1] };
        const scaleT = { duration: 3, repeat: Infinity, ease: "easeInOut" as const, delay: i * 0.25 };
        return (
          <motion.line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
            style={{ originX: t.ox, originY: t.oy }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: seen ? 1 : 0, ...loop }}
            transition={{ pathLength: { duration: 0.8, ease, delay: 0.2 + i * 0.1 }, scaleX: scaleT, scaleY: scaleT }} />
        );
      })}

      {/* diamond: breathes, turns into a square on hover */}
      <motion.g animate={{ rotate: active ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 13 }}>
        <motion.g animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
          <motion.polygon points="70,26 114,70 70,114 26,70"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: seen ? 1 : 0 }}
            transition={{ duration: 1, ease }} />
        </motion.g>
      </motion.g>

      {/* target circle: pulses, locks on (fills) on hover */}
      <motion.circle cx={70} cy={70} r={14} fill="currentColor"
        initial={{ scale: 0, fillOpacity: 0 }}
        animate={
          !seen ? { scale: 0, fillOpacity: 0 }
          : active ? { scale: 1.3, fillOpacity: 0.22 }
          : { scale: reduce ? 1 : [1, 1.12, 1], fillOpacity: 0 }
        }
        transition={active || !seen
          ? { type: "spring", stiffness: 200, damping: 14 }
          : { duration: 2.4, repeat: reduce ? 0 : Infinity, ease: "easeInOut" }} />
      <motion.circle cx={70} cy={70} r={3} fill="currentColor" stroke="none"
        animate={{ scale: active ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }} />
    </svg>
  );
}

/* =====================================================================
   Default content (edit freely)
   ===================================================================== */
export const DEFAULT_FEATURES: Feature[] = [
  {
    title: "Build faster",
    text: "Get started with ready-made ERP modules or connect to your existing stack through open APIs.",
    icon: (p) => <IconNested {...p} />,
  },
  {
    title: "Search better",
    text: "Bring best-in-class search quality to your invoices, orders and enterprise documents.",
    icon: (p) => <IconSliders {...p} />,
  },
  {
    title: "Guaranteed performance",
    text: "Choose between fully managed and hybrid deployment options.",
    icon: (p) => <IconCrosshair {...p} />,
  },
];

/* =====================================================================
   Pieces
   ===================================================================== */
function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [active, setActive] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={seen ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease, delay: index * 0.12 }}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      tabIndex={0}
      className="relative border-t border-black/10 pt-10 outline-none focus-visible:ring-2 focus-visible:ring-[#2d56d7] dark:border-white/15"
    >
      {/* accent line draws across on hover / focus */}
      <motion.span aria-hidden
        className="absolute -top-px left-0 h-[2px] w-full origin-left bg-[#2d56d7] dark:bg-[#7b99f5]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.5, ease }} />

      <div className="mb-16 size-[120px] text-[#2d56d7] md:size-[140px] dark:text-[#7b99f5]">
        {feature.icon({ active, seen })}
      </div>

      <h3 className="mb-5 text-[clamp(24px,2.1vw,34px)] font-normal leading-tight tracking-tight">
        {feature.title}
      </h3>
      <p className="max-w-[26rem] text-[clamp(17px,1.25vw,21px)] leading-[1.55] text-neutral-700 dark:text-[#a9b3d6]">
        {feature.text}
      </p>
    </motion.div>
  );
}

function RevealHeading({ text }: { text: string }) {
  return (
    <h2
      aria-label={text}
      className="max-w-[18ch] text-5xl font-normal leading-[1.02] tracking-[-0.035em] md:max-w-[22ch]"
    >
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: i * 0.06 }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

/* =====================================================================
   Section
   ===================================================================== */
export default function EnterpriseDataSection({
  heading = "Turn enterprise data into intelligent experiences",
  subheading = "Give teams and applications the context they need with powerful search and retrieval built for enterprise data.",
  features = DEFAULT_FEATURES,
}: EnterpriseDataSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#fafaf9] font-sans text-[#1a1a1a] dark:bg-[#0b1020] dark:text-[#eef1fb]">
        <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
          <RevealHeading text={heading} />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.35 }}
            className="mt-6 max-w-[40rem] text-[clamp(17px,1.3vw,22px)] leading-[1.5] text-neutral-700 dark:text-[#a9b3d6]"
          >
            {subheading}
          </motion.p>

          <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-x-14  lg:gap-x-20">
            {features.map((f, i) => (
              <FeatureCard key={f.title} feature={f} index={i} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}