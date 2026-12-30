"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import SoftBlurIn from "../components/About/SoftBlurInProps";
import Button from "../components/Button";
import KeyStatics from "../keystatics/KeyStatics";
import OpenRolesPage from "../components/Careers/OpenRolesPage";
import SocialText from "../components/SocialText";
import Threads from "@/components/Threads";

/**
 * CareersPage
 * Requires: react, motion, tailwindcss   (npm i motion)
 * Optional fonts: "Inter Tight" for headings, "JetBrains Mono" for labels/stats.
 * Falls back to Tailwind's default sans / mono stacks.
 */

/* ------------------------- Content (edit me) ------------------------- */

// Any YouTube link works: watch?v=, youtu.be/, /embed/ or /shorts/
const VIDEO_URL = "https://www.youtube.com/watch?v=aqz-KE-bpKQ"; // placeholder, replace with yours
const VIDEO_LABEL = "Watch: life on the team";
const OPEN_ROLES_HREF = "/careers/open-roles";

const HEADLINE = "The future is a team effort";
const INTRO =
  "We build frontier foundation models and enterprise AI solutions that help teams do more, without giving up control. Join a crew of builders, researchers, and operators shaping what comes next.";

const STATS = [
  { value: 950, suffix: "+", label: "current employees" },
  { value: 34, suffix: "+", label: "countries represented" },
  { value: 10, suffix: "", label: "global offices" },
];

/* ----------------------------- Helpers ------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;

function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1) || null;
    const v = u.searchParams.get("v");
    if (v) return v;
    const m = u.pathname.match(/\/(embed|shorts|live)\/([^/?]+)/);
    return m ? m[2] : null;
  } catch {
    return null;
  }
}

/* --------------------------- Count-up number ------------------------- */

function CountUp({
  to,
  suffix,
  reduce,
}: {
  to: number;
  suffix: string;
  reduce: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix && (
        <sup className="ml-0.5 align-super text-[0.45em] font-normal">
          {suffix}
        </sup>
      )}
    </span>
  );
}

/* ----------------------------- Hero video ---------------------------- */

function HeroVideo({ url, reduce }: { url: string; reduce: boolean }) {
  const id = getYouTubeId(url);
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(
    id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : "",
  );

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const posterScale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);

  const reveal = reduce
    ? { initial: false as const }
    : {
        initial: {
          clipPath: "inset(10% 10% 10% 10% round 28px)",
          opacity: 0,
        },
        whileInView: {
          clipPath: "inset(0% 0% 0% 0% round 8px)",
          opacity: 1,
        },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 1.1, ease: EASE },
      };

  return (
    <motion.div
      ref={ref}
      {...reveal}
      className="relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-200"
    >
      {!id ? (
        <div className="flex h-full items-center justify-center text-sm text-neutral-500">
          Add a valid YouTube URL in VIDEO_URL
        </div>
      ) : playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={VIDEO_LABEL}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <motion.img
            src={poster}
            alt=""
            onError={() =>
              setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
            }
            style={reduce ? undefined : { scale: posterScale }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />

          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={VIDEO_LABEL}
            className="group absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <span className="relative flex h-20 w-20 items-center justify-center">
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-white/70"
                  animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}
              <motion.span
                whileHover={reduce ? undefined : { scale: 1.1 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-neutral-900 shadow-xl"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 h-7 w-7 fill-current"
                  aria-hidden
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.span>
            </span>
          </button>

          <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90">
            {VIDEO_LABEL}
          </span>
        </>
      )}
    </motion.div>
  );
}

/* ------------------------------- Page -------------------------------- */

const wordVariants: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + i * 0.07 },
  }),
};

const statsVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const statItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function Page() {
  const reduce = !!useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <div className="">
      <div className=" relative isolate ">
        {/* ---------- Header ---------- */}
        {/* <img
          src="/images/banner/bg-roles.jpeg"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover -z-20"
        /> */}
        {/* Background Video */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-20"
        >
          <source src="videos/banner_video.mp4" type="video/mp4" />
        </video> */}

        <section className="mx-auto px-8 py-12 md:py-20">
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60 -z-10">
            <Threads
              color="#2d56d7"
              lineCount={71}
              thickness={2}
              softness={0.9}
              amplitude={3.2}
              distance={0.65}
              waves={1.05}
              speed={1}
              split={0.04}
              fray={0.65}
              angle={25}
              taper={0.75}
              brightness={1.55}
              parting={0}
              enableMouseInteraction
              fade={0}
              opacity={1}
              seed={0}
            />
          </div>

          {/* Content */}
          <div className="container mx-auto px-8 py-12 md:py-18 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="w-full md:w-3/4 text-center md:text-left">
                <h5 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                  The future is a team effort
                </h5>

                {/* <SoftBlurIn className="text-4xl md:text-4xl font-bold text-white leading-tight mb-6 block">
                  Your reputation moves faster.
                </SoftBlurIn> */}

                <p className="text-white text-lg leading-relaxed mb-8 block">
                  We&apos;re a smart, talented, and determined team. Determined
                  to innovate and make a difference. We&apos;re not just about
                  results for our clients, but also results for our employees –
                  making sure every person who joins us grows, learns, and
                  enjoys coming into work every day.
                </p>

                {/* <SocialText /> */}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Video ---------- */}
      {/* <div className="mx-auto mt-14 max-w-6xl">
        <HeroVideo url={VIDEO_URL} reduce={reduce} />
      </div> */}

      <KeyStatics />
      <OpenRolesPage />
    </div>
  );
}
