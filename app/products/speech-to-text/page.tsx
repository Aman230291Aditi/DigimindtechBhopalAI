"use client";



import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LayoutGroup, motion, Variants } from "framer-motion";
import Demo from "@/app/components/Stt/Demo";
import Button from "@/app/components/Button";
import SoftBlurIn from "@/app/components/About/SoftBlurInProps";
import ModelsGrid from "@/app/components/Stt/ModelsGrid";
import TrustedSection from "@/app/components/TrustedSection";
import EnterpriseSection from "@/app/components/Stt/EnterpriseSection";

/* Video files live in your /public folder. Leave HERO_VIDEO empty to keep the animated orb only. */
const HERO_VIDEO = ""; // e.g. "/videos/tts-hero-loop.mp4" (muted, looping, no sound)
const VIDEO_SRC = "/videos/tts-demo.mp4";
const VIDEO_POSTER = "/images/solutions/texttospeech.png";
const chapters = [
  { t: 0, title: "Pick a voice and press play" },
  { t: 25, title: "Mix Hindi and English in one sentence" },
  { t: 70, title: "Stream audio into a live call" },
  { t: 110, title: "Deploy in your own cloud" },
];
const fmt = (t: number) =>
  `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

/* ───────────── Icons (24px, stroke) ───────────── */
const paths: Record<string, string> = {
  play: "M7 4.5l12 7.5-12 7.5z",
  stop: "M6 6h12v12H6z",
  globe:
    "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z",
  sparkles:
    "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
  wave: "M3 12h2M7 8v8M11 4v16M15 7v10M19 9.5v5",
  sliders: "M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4",
  target: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  book: "M4 19a2 2 0 012-2h13V3H6a2 2 0 00-2 2zM4 19a2 2 0 002 2h13v-4",
  zap: "M13 2L4 14h7l-1 8 9-12h-7z",
  shield: "M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM9 12l2 2 4-4",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 018 0v4",
  users:
    "M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M15.5 4.2a3.5 3.5 0 010 6.6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  cloud: "M7 18a4 4 0 01-.5-8A5.5 5.5 0 0117 8.5 4.8 4.8 0 0117 18z",
  drop: "M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z",
  factory: "M3 21V10l6 4V10l6 4V6h6v15z",
  wallet:
    "M4 7h15a1 1 0 011 1v11H5a1 1 0 01-1-1zM4 7V6a2 2 0 012-2h11M16 14h.01",
  build: "M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6",
  log: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6",
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

/* ───────────── SVG illustrations ───────────── */
function VoiceOrb() {
  return (
    <>
      <span className="absolute left-[-33px] right-0 top-[21px] bottom-0 flex items-center justify-center ">
        <svg
          version="1.2"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 300 297"
          className="h-[120px] w-[120px]"
        >
          <g id="Digimind_fav-removebg-preview">
            <path
              id="Path 0"
              className="s0"
              d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
            />
            <path
              id="Path 1"
              className="s1"
              d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
            />
          </g>
        </svg>
      </span>
      <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="orb" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#bcd0ff" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#12e408" />
          </linearGradient>
        </defs>
        <g className="anim orbit" style={{ transformOrigin: "200px 200px" }}>
          <circle
            cx="200"
            cy="200"
            r="185"
            fill="none"
            stroke="url(#ring)"
            strokeWidth="1.5"
            strokeDasharray="3 9"
            opacity=".7"
          />
          <circle cx="200" cy="15" r="7" fill="#12e408" />
        </g>
        <g
          className="anim orbit-rev"
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="#fff"
            strokeWidth="1"
            opacity=".5"
          />
          <circle cx="350" cy="200" r="5" fill="#fff" />
        </g>
        <circle
          className="anim ripple"
          cx="200"
          cy="200"
          r="100"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          style={{ transformOrigin: "200px 200px" }}
        />
        <circle
          className="anim ripple d2"
          cx="200"
          cy="200"
          r="100"
          fill="none"
          stroke="#12e408"
          strokeWidth="2"
          style={{ transformOrigin: "200px 200px" }}
        />
        <circle cx="200" cy="200" r="100" fill="url(#orb)" />
        {/* {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} className="anim bar" x={140 + i * 10} y={170} width="5" height="60" rx="2.5" fill="#2d56d7"
          style={{ transformOrigin: `${142.5 + i * 10}px 200px`, animationDelay: `${i * 80}ms` }} />
      ))} */}
      </svg>
    </>
  );
}

/* ───────────── Hooks and small components ───────────── */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function CountUp({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return setV(end);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      setV(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, end]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ───────────── Data ───────────── */
const voices = [
  {
    id: "ananya",
    name: "Ananya",
    lang: "Hindi",
    code: "hi-IN",
    sample: "नमस्ते, मैं अनन्या हूँ। आपके आज के ऑर्डर की जानकारी यहाँ है।",
  },
  {
    id: "arjun",
    name: "Arjun",
    lang: "English",
    code: "en-IN",
    sample:
      "Hello, this is Arjun. Your appointment is confirmed for Monday at ten.",
  },
  {
    id: "meera",
    name: "Meera",
    lang: "Hinglish",
    code: "hi-IN",
    sample: "Hi, aapka order ship ho gaya hai, tomorrow tak deliver ho jayega.",
  },
];
const languages = [
  "Hindi",
  "Bengali",
  "Tamil",
  "Telugu",
  "Marathi",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Assamese",
  "Urdu",
  "English",
];
const features = [
  {
    icon: "wave",
    title: "Natural voices",
    body: "Studio-quality speech with correct pauses, stress and number reading from one   call.",
  },
  {
    icon: "globe",
    title: "Multilingual",
    body: "Send text in one Indian language and get speech back in another.",
  },
  {
    icon: "sliders",
    title: "Style control",
    body: "Set pace, pitch and emotion per sentence for a greeting, reminder or apology.",
  },
  {
    icon: "target",
    title: "Exact pronunciation",
    body: "Lock down brand names, addresses and acronyms with a custom dictionary.",
  },
];
const industries = [
  {
    slug: "e-governance",
    name: "E-Governance",
    icon: "users",
    use: "Spoken citizen services and grievance updates.",
  },
  {
    slug: "sport-and-welfare",
    name: "Sport and Welfare",
    icon: "zap",
    use: "Event announcements and athlete notifications.",
  },
  {
    slug: "public-safety-emergency-services",
    name: "Public Safety & Emergency",
    icon: "shield",
    use: "Automated alerts and dispatch messages.",
  },
  {
    slug: "irrigation-and-water-supply",
    name: "Irrigation and Water Supply",
    icon: "drop",
    use: "Voice alerts from SCADA monitoring.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    use: "Hands-free instructions on the shop floor.",
  },
  {
    slug: "construction-and-infrastructures",
    name: "Construction and Infrastructure",
    icon: "build",
    use: "Site safety briefings and progress updates.",
  },
  {
    slug: "fintech",
    name: "Fintech",
    icon: "wallet",
    use: "Payment reminders and IVR in local languages.",
  },
];
const pillars = [
  {
    icon: "lock",
    title: "Secure by design",
    body: "Protect sensitive text with zero-trust access, precise role controls and audit-ready logs.",
  },
  {
    icon: "sliders",
    title: "Fully customizable",
    body: "Tune voices, pronunciation and style to fit your team’s tools, processes and goals.",
  },
  {
    icon: "code",
    title: "Natively interoperable",
    body: "Connect to your apps, telephony and monitoring through flexible  s and built-in connectors.",
  },
  {
    icon: "cloud",
    title: "Privately deployable",
    body: "Run in your own VPC or on-premise, or on Digimind Model Vault, our managed private inference platform.",
    href: "/solutions/model-vault",
  },
];
const badges = [
  { icon: "shield", t: "SOC 2 Type II" },
  { icon: "lock", t: "ISO 27001" },
  { icon: "server", t: "DPDP compliant" },
  { icon: "users", t: "Role-based access" },
  { icon: "log", t: "Full audit trail" },
  { icon: "globe", t: "Data residency controls" },
];

/* ───────────── Hero canvas: sound waves that swell under the mouse ───────────── */
function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // One flowing line per row. The middle line is green, the others are white.
    const LINES = [
      { y: 0.2, amp: 12, speed: 0.7, color: "rgba(255,255,255,0.18)" },
      { y: 0.3, amp: 18, speed: -0.5, color: "rgba(255,255,255,0.12)" },
      { y: 0.4, amp: 10, speed: 0.9, color: "rgba(255,255,255,0.3)" },
      { y: 0.5, amp: 16, speed: -0.6, color: "rgba(18,228,8,0.7)" },
      { y: 0.6, amp: 12, speed: 0.8, color: "rgba(255,255,255,0.3)" },
      { y: 0.7, amp: 20, speed: -0.45, color: "rgba(255,255,255,0.12)" },
      { y: 0.8, amp: 11, speed: 0.65, color: "rgba(255,255,255,0.18)" },
    ];
    const tgt = { x: -9999, y: -9999 }; // where the pointer is
    const cur = { x: -9999, y: -9999, a: 0 }; // eased position and strength (0 to 1)
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;

    function init() {
      const rect = host!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(t: number) {
      const c = ctx!;
      const on = tgt.x > -999;
      cur.a += ((on ? 1 : 0) - cur.a) * 0.08;
      if (on) {
        if (cur.x < -999) {
          cur.x = tgt.x;
          cur.y = tgt.y;
        }
        cur.x += (tgt.x - cur.x) * 0.14;
        cur.y += (tgt.y - cur.y) * 0.14;
      }
      c.clearRect(0, 0, w, h);

      // soft light under the cursor
      if (cur.a > 0.01) {
        const g = c.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, 200);
        g.addColorStop(0, `rgba(255,255,255,${0.16 * cur.a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g;
        c.fillRect(cur.x - 200, cur.y - 200, 400, 400);
      }

      c.lineWidth = 1.6;
      c.lineJoin = "round";
      LINES.forEach((l, i) => {
        const y0 = h * l.y;
        c.strokeStyle = l.color;
        c.beginPath();
        for (let x = 0; x <= w + 6; x += 6) {
          // wave strength: how close this point is to the cursor (0 to 1)
          const near =
            cur.a *
            Math.exp(-((x - cur.x) ** 2) / (2 * 150 ** 2)) *
            Math.exp(-((y0 - cur.y) ** 2) / (2 * 190 ** 2));
          const wave =
            Math.sin(x * 0.008 + t * l.speed + i) * l.amp +
            Math.sin(x * 0.021 - t * 1.3 + i * 2) * l.amp * 0.4;
          const y = y0 + wave * (1 + near * 3.6) + (cur.y - y0) * near * 0.22;
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.stroke();
      });
    }

    function loop(now: number) {
      if (!visible) {
        raf = 0;
        return;
      }
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    }

    function onMove(e: PointerEvent) {
      const r = host!.getBoundingClientRect();
      tgt.x = e.clientX - r.left;
      tgt.y = e.clientY - r.top;
      if (reduce) {
        cur.x = tgt.x;
        cur.y = tgt.y;
        cur.a = 1;
        draw(0);
      }
    }
    function onLeave() {
      tgt.x = tgt.y = -9999;
      if (reduce) {
        cur.a = 0;
        draw(0);
      }
    }

    init();
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(() => {
      init();
      if (reduce) draw(0);
    });
    ro.observe(host);
    // pause drawing while the hero is scrolled out of view
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

/* ───────────── Live demo ───────────── */
/* ───────────── Live demo ───────────── */
const formats = [
  { id: "MP3", spec: "128 kbps" },
  { id: "WAV", spec: "16-bit PCM" },
  { id: "OGG", spec: "Opus" },
] as const;

type Summary = {
  voice: string;
  language: string;
  characters: number;
  words: number;
  seconds: number;
  format: string;
  spec: string;
};


/* ───────────── Minimal SVGs for the team showcase ───────────── */
const L = {
  fill: "none",
  stroke: "#fff",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const G = "#12e408";
const arcs = (x: number, y: number, dir: 1 | -1) =>
  [0, 1, 2].map((i) => (
    <path
      key={`${dir}${i}`}
      className="anim arc"
      style={{ animationDelay: `${i * 300}ms` }}
      {...L}
      d={`M${x + dir * i * 22} ${y - i * 12}q${dir * (14 + i * 6)} ${30 + i * 12} 0 ${60 + i * 24}`}
    />
  ));

function ArtCall() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <rect x="165" y="35" width="70" height="140" rx="16" {...L} />
      <path d="M185 62h30" {...L} />
      <circle cx="200" cy="145" r="10" fill={G} />
      {arcs(255, 95, 1)}
      {arcs(145, 95, -1)}
    </svg>
  );
}
function ArtAgent() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <circle cx="70" cy="130" r="26" {...L} />
      <circle cx="70" cy="130" r="6" fill="#fff" />
      <circle cx="330" cy="130" r="26" {...L} />
      <circle cx="330" cy="130" r="6" fill={G} />
      <path
        d="M104 130h52M244 130h52"
        strokeDasharray="4 6"
        className="anim dash"
        {...L}
      />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect
          key={i}
          className="anim bar"
          x={168 + i * 10}
          y={100}
          width="5"
          height="60"
          rx="2.5"
          fill={i === 3 ? G : "#fff"}
          style={{
            transformOrigin: `${170.5 + i * 10}px 130px`,
            animationDelay: `${i * 90}ms`,
          }}
        />
      ))}
    </svg>
  );
}
function ArtCreate() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      {[
        [60, 110],
        [180, 70],
        [260, 80],
      ].map(([x, w]) => (
        <rect key={x} x={x} y="70" width={w} height="44" rx="10" {...L} />
      ))}
      <path
        d={"M60 170q10-24 20 0" + " t20 0".repeat(13)}
        {...L}
        opacity=".6"
      />
      <g className="anim scan">
        <path
          d="M60 50v150"
          stroke={G}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="50" r="6" fill={G} />
      </g>
    </svg>
  );
}
function ArtLearn() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <path
        d="M200 90C170 75 130 75 100 90v110c30-15 70-15 100 0zM200 90c30-15 70-15 100 0v110c-30-15-70-15-100 0z"
        {...L}
      />
      <path
        d="M122 120h56M122 145h40M222 120h56M222 170h40"
        {...L}
        opacity=".6"
      />
      <path
        className="anim arc"
        d="M222 145h56"
        stroke={G}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect
          key={i}
          className="anim bar"
          x={180 + i * 10}
          y={22}
          width="5"
          height="36"
          rx="2.5"
          fill="#fff"
          style={{
            transformOrigin: `${182.5 + i * 10}px 40px`,
            animationDelay: `${i * 110}ms`,
          }}
        />
      ))}
    </svg>
  );
}
function ArtPublic() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <path d="M90 105h34l110-50v150l-110-50H90z" {...L} />
      <path d="M128 160v30a9 9 0 01-18 0v-24" {...L} />
      <circle cx="234" cy="130" r="8" fill={G} />
      {arcs(262, 105, 1)}
    </svg>
  );
}

const teams = [
  {
    id: "contact",
    title: "Contact centers",
    tag: "8 kHz call audio",
    art: <ArtCall />,
    body: "Turn scripts, IVR menus and status updates into clear speech. Handle thousands of calls at once without recording new prompts.",
  },
  {
    id: "agents",
    title: "Voice agents",
    tag: "Streaming output",
    art: <ArtAgent />,
    body: "Stream the first audio before the sentence is finished, so live conversations feel natural.",
  },
  {
    id: "creators",
    title: "Content creators",
    tag: "23 languages",
    art: <ArtCreate />,
    body: "Narrate videos, podcasts and reels in a consistent voice, then re-record in another language by changing one setting.",
  },
  {
    id: "learning",
    title: "Education",
    tag: "Long-form audio",
    art: <ArtLearn />,
    body: "Turn lessons, notes and documents into audio so learners can listen in their own language.",
  },
  {
    id: "public",
    title: "Public services",
    tag: "Local-language alerts",
    art: <ArtPublic />,
    body: "Announce updates, alerts and citizen services over phone lines and kiosks in the language people speak.",
  },
];

// Variants for text animations
const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

function TeamsShowcase() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const t = teams[active];
  return (
    <section id="use-cases" className="mx-auto max-w-6xl  py-20">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      

           <motion.h2
                      initial="hidden"
                      animate="visible"
                      custom={1}
                      variants={textVariants}
                      className="text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
                    >
                      Empowering Teams with  <br/>
                      <motion.span
                        className="bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
                        animate={{
                          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                      AI-Powered Text to Speech
                      </motion.span>
                    </motion.h2>
        
        <p className="max-w-xl text-slate-600 lg:ml-auto">
          Teams across industries use Digimind to deliver spoken content in the
          languages their customers use. Pick a team to see how.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Teams"
          className="space-y-1"
        >
          {teams.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={i === active}
              aria-controls="team-panel"
              onClick={() => setActive(i)}
              className={`block w-full border-l-2 py-2 pl-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d56d7] ${i === active ? "border-[#12e408]" : "border-transparent"}`}
            >
              <span
              
                className={`block text-2xl font-medium transition-colors ${i === active ? "text-slate-900" : "text-slate-400 hover:text-slate-700"}`}
              >
                {x.title}
              </span>
              {i === active && (
                <span className="mt-3 block max-w-sm text-sm leading-relaxed text-slate-600">
                  {x.body}
                </span>
              )}
            </button>
          ))}
        </div>

        <div
          id="team-panel"
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          className="relative aspect-[4/3] overflow-hidden  rounded-[4px] bg-gradient-to-br from-[#2d56d7] via-[#2d56d7] to-[#06a5e7] text-white sm:aspect-[3/2]"
        >
          <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
            <span
              className="h-2 w-2 rounded-full bg-[#12e408]"
              aria-hidden="true"
            />
            {t.tag}
          </div>
          <div className="absolute right-5 top-5 text-sm tabular-nums text-white/70">
            {active + 1} / {teams.length}
          </div>
          <div
            key={t.id}
            className="anim fadein absolute inset-x-10 bottom-24 top-16 flex items-center justify-center"
          >
            {t.art}
          </div>
          <div className="absolute inset-x-5 bottom-5 flex items-center gap-4">
            <button
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white text-[#2d56d7] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {playing ? (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="6" y="5" width="4" height="14" rx="1.5" />
                  <rect x="14" y="5" width="4" height="14" rx="1.5" />
                </svg>
              ) : (
                <Icon name="play" className="h-5 w-5 fill-current" />
              )}
            </button>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
              <div
                key={active}
                className="anim progress h-full origin-left rounded-full bg-white"
                style={{ animationPlayState: playing ? "running" : "paused" }}
                onAnimationEnd={() => setActive((a) => (a + 1) % teams.length)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Video section ───────────── */
function VideoSection() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function play(at = 0) {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.currentTime = at;
    v.play().catch(() => setFailed(true));
  }

  return (
    <section id="video" className="mx-auto max-w-6xl  py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            See it in action
          </h2>
          <span
            className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#2d56d7] via-[#06a5e7] to-[#12e408]"
            aria-hidden="true"
          />
          <p className="mt-3 max-w-md text-slate-600">
            Watch a short walkthrough, then jump to the part you care about.
          </p>
          <ol className="mt-6 space-y-2">
            {chapters.map((c) => (
              <li key={c.t}>
                <button
                  onClick={() => play(c.t)}
                  className="flex w-full items-center gap-3  rounded-[4px] border border-slate-200 px-4 py-3 text-left transition hover:border-[#2d56d7]/40 hover:bg-[#2d56d7]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d56d7]"
                >
                  <span className="rounded-md bg-[#2d56d7]/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-[#2d56d7]">
                    {fmt(c.t)}
                  </span>
                  <span className="text-sm font-medium">{c.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className=" rounded-[4px] ">
          <div className="relative overflow-hidden ">
            <div className="">
              <Demo />     
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Page ───────────── */
export default function TextToSpeechPage() {
  return (
    <>
      <main className="bg-white text-slate-900 antialiased">
        <style>{`
        :root{--color-main:#2d56d7;--color-primary-blue:#06a5e7;--color-primary-green:#12e408}
        @keyframes orbit{to{transform:rotate(360deg)}}
        @keyframes progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @keyframes fadein{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
        @keyframes scan{from{transform:translateX(0)}to{transform:translateX(280px)}}
        @keyframes bar{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
        @keyframes ripple{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.9);opacity:0}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes marquee{to{transform:translateX(-50%)}}
        @keyframes dash{to{stroke-dashoffset:-40}}
        @keyframes arc{0%,100%{opacity:.15}50%{opacity:1}}
        @keyframes ping{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.8);opacity:0}}
        @keyframes glow{0%,100%{opacity:.5}50%{opacity:.9}}
        .orbit{animation:orbit 28s linear infinite}.orbit-rev{animation:orbit 40s linear infinite reverse}
        .bar{animation:bar 1.1s ease-in-out infinite}.ripple{animation:ripple 3s ease-out infinite}.d2{animation-delay:1.5s}
        .float{animation:float 4s ease-in-out infinite}.dash{animation:dash 2s linear infinite}
        .arc{animation:arc 1.6s ease-in-out infinite}.ping{animation:ping 1.2s ease-out infinite}
        .glow{animation:glow 6s ease-in-out infinite}.marquee{animation:marquee 32s linear infinite}
        .bar-h.bar{transform-origin:center}
        .progress{animation:progress 6s linear forwards}.fadein{animation:fadein .5s ease-out both}.scan{animation:scan 5s linear infinite}
        @media (prefers-reduced-motion:reduce){.anim,.marquee,.glow{animation:none!important}}
      `}</style>

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2d56d7] via-[#2d56d7] to-[#06a5e7] text-white">
          {HERO_VIDEO && (
            <video
              className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-soft-light motion-reduce:hidden"
              src={HERO_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          )}
          <div
            className="glow pointer-events-none absolute -left-32 -bottom-32 h-[480px] w-[480px] rounded-full bg-[#12e408] opacity-25 blur-[120px]"
            aria-hidden="true"
          />
          <div
            className="glow pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-white opacity-20 blur-[120px]"
            aria-hidden="true"
          />

          <HeroCanvas />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10  pb-20 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-36">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80">
                <span className="relative flex h-2 w-2">
                  <span className="anim ping absolute inline-flex h-full w-full rounded-full bg-[#12e408]" />
                  <span className="relative h-2 w-2 rounded-full bg-[#12e408]" />
                </span>
                Text to Speech is AI Solutions
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"></h1>

              <div className="w-full  text-center md:text-left">
                <SoftBlurIn className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                  Voices that speak
                </SoftBlurIn>
                <SoftBlurIn className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                  your customers’
                </SoftBlurIn>
                <SoftBlurIn className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                  language
                </SoftBlurIn>
              </div>
              <SoftBlurIn className="mt-5 max-w-xl text-lg text-white/70">
                Turn text into natural speech in 23 Indian languages and English
                & Hinglish. Built for voice agents, contact centers and content
                teams.
              </SoftBlurIn>
            
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/" label="Click to Download PDF" />
              </div>
            </div>
            <div className="mx-auto aspect-square w-full max-w-[460px] relative">
              <VoiceOrb />
            </div>
          </div>

         
        </section>

        <section>
          <div className="w-full overflow-hidden bg-amber-100 py-6">
            <motion.div
              className="flex w-max items-center"
              animate={{
                x: ["0%", "-33.333%"],
              }}
              transition={{
                duration: 10,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              {[...languages].map((item, index) => (
                <div
                  key={index}
                  className="mx-8 flex shrink-0 items-center gap-2 whitespace-nowrap"
                >
                  <span className="">
                    <svg
                      version="1.2"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 300 297"
                      className="w-4 h-4 "
                    >
                      <g id="Digimind_fav-removebg-preview">
                        <path
                          id="Path 0"
                          className="s0"
                          d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                        />
                        <path
                          id="Path 1"
                          className="s1"
                          d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                        />
                      </g>
                    </svg>
                  </span>{" "}
                  {/* <LogoIcon /> */}
                  <span className="font-bold text-sm md:text-base text-gray-800 x-3">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <VideoSection />

        {/* Features: bento */}
        <section id="features" className="mx-auto max-w-6xl  py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            One call, every kind of speech
          </h2>
          <span
            className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#2d56d7] via-[#06a5e7] to-[#12e408]"
            aria-hidden="true"
          />
          <p className="mt-3 max-w-xl text-slate-600">
            Choose the voice, language and style per request. No separate
            pipelines to maintain.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <article
                key={f.title}
                className={`group  rounded-[4px] border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-[#2d56d7]/40 hover:shadow-lg hover:shadow-[#2d56d7]/10 ${i === 0 ? "bg-[#2d56d7] text-white lg:col-span-2" : "bg-white"}`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center  rounded-[4px] ${i === 0 ? "bg-white/15" : i % 2 ? "bg-[#06a5e7]/10 text-[#0477a8]" : "bg-[#12e408]/15 text-[#0c8a06]"}`}
                >
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/80" : "text-slate-600"}`}
                >
                  {f.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <ModelsGrid />

        <TeamsShowcase />

        {/* Stats +   */}
        {/* <section
          id=" "
          className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2"
        >
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Infrastructure that scales with you
            </h2>
            <span
              className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#2d56d7] via-[#06a5e7] to-[#12e408]"
              aria-hidden="true"
            />
            <p className="mt-3 max-w-md text-slate-600">
              We handle model serving so your team can focus on the product.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                { l: "Languages", n: <CountUp end={23} />, i: "globe" },
                {
                  l: "First audio",
                  n: <CountUp end={200} prefix="<" suffix=" ms" />,
                  i: "zap",
                },
                {
                  l: "Uptime SLA",
                  n: <CountUp end={99.9} decimals={1} suffix="%" />,
                  i: "shield",
                },
              ].map((s) => (
                <div
                  key={s.l}
                  className=" rounded-[4px] border border-slate-200 p-4"
                >
                  <span className="text-[#06a5e7]">
                    <Icon name={s.i} />
                  </span>
                  <dd className="mt-3 text-2xl font-semibold text-[#2d56d7]">
                    {s.n}
                  </dd>
                  <dt className="text-sm text-slate-600">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="overflow-hidden  rounded-[4px] bg-[#2d56d7] shadow-xl shadow-[#2d56d7]/20">
            <div className="flex items-center gap-2 border-b border-white/20 px-4 py-3 text-xs text-white/80">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#12e408]"
                aria-hidden="true"
              />{" "}
              POST /v1/tts
            </div>
            <pre className="overflow-x-auto bg-black/25 p-5 text-sm leading-relaxed text-slate-100">
              <code>{`curl https:// .digimind.tech/v1/tts \\
  -H "Authorization: Bearer $DIGIMIND_KEY" \\
  -d '{
    "text": "Your order has shipped.",
    "voice": "ananya",
    "format": "mp3"
  }' --output speech.mp3`}</code>
            </pre>
          </div>
        </section> */}
      <EnterpriseSection/>

        {/* Private. Secure. Compliant. (mirrors the ERP page) */}
        <section id="enterprise" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Private. Secure. Compliant.
            </h2>
            <span
              className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#2d56d7] via-[#06a5e7] to-[#12e408]"
              aria-hidden="true"
            />
            <p className="mt-3 max-w-xl text-slate-600">
              This is what enterprise-ready voice AI looks like.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {pillars.map((c) => (
                <article
                  key={c.title}
                  className="relative flex flex-col overflow-hidden  rounded-[4px] bg-gradient-to-br from-[#2d56d7] to-[#06a5e7] p-6 text-white"
                >
                  <svg
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-20"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="48"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="32"
                      fill="none"
                      stroke="#12e408"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="16"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1"
                    />
                  </svg>
                  <span className="relative flex h-11 w-11 items-center justify-center  rounded-[4px] bg-white/15">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 text-xl font-semibold">
                    {c.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-white/85">
                    {c.body}
                  </p>
                  {c.href && (
                    <Link
                      href={c.href}
                      className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#12e408] hover:underline"
                    >
                      Learn more <Icon name="arrow" className="h-4 w-4" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industries (from digimindtechai.vercel.app) */}
        {/* <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Voice for every industry we serve
          </h2>
          <span
            className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#2d56d7] via-[#06a5e7] to-[#12e408]"
            aria-hidden="true"
          />
          <p className="mt-3 max-w-xl text-slate-600">
            Add spoken updates to the platforms Digimind already builds for
            governance, infrastructure and finance.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/industries/${x.slug}`}
                  className="group flex h-full flex-col  rounded-[4px] border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-[#2d56d7]/40 hover:shadow-lg hover:shadow-[#2d56d7]/10"
                >
                  <span className="flex h-10 w-10 items-center justify-center  rounded-[4px] bg-[#2d56d7]/10 text-[#2d56d7] transition group-hover:bg-[#2d56d7] group-hover:text-white">
                    <Icon name={x.icon} />
                  </span>
                  <h3 className="mt-4 font-semibold">{x.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{x.use}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section> */}
      </main>
      <TrustedSection />
    </>
  );
}
