"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  BookText,
  Database,
  Fingerprint,
  Headset,
  KeyRound,
  Languages,
  Timer,
  Users,
} from "lucide-react";

/**
 * EnterpriseSection
 * Requires: react, motion, lucide-react, tailwindcss
 *   npm i motion lucide-react
 *
 * Brand colors
 *   primary   #2d56d7  -> icon hover, focus ring, button hover
 *   secondary #12e408  -> "verified" signal dots, list icon hover
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Line-art icons. Strokes draw on when the card scrolls into view.    */
/* ------------------------------------------------------------------ */

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.1, ease: EASE, delay: 0.15 + i * 0.12 },
      opacity: { duration: 0.2, delay: 0.15 + i * 0.12 },
    },
  }),
};

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-24 w-24 fill-none stroke-current text-[#a8a49a] transition-colors duration-300 group-hover:text-[#2d56d7] sm:h-28 sm:w-28"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function GlobeIcon() {
  return (
    <IconFrame>
      <motion.circle variants={draw} custom={0} cx="60" cy="60" r="52" />
      <motion.ellipse variants={draw} custom={1} cx="60" cy="60" rx="20" ry="52" />
      <motion.path variants={draw} custom={2} d="M8 60H112" />
      <motion.path variants={draw} custom={3} d="M13.9 36H106.1" />
      <motion.path variants={draw} custom={3} d="M13.9 84H106.1" />
    </IconFrame>
  );
}

function ShieldIcon() {
  return (
    <IconFrame>
      <motion.path
        variants={draw}
        custom={0}
        d="M60 8L102 20V62C102 85 83 101 60 112C37 101 18 85 18 62V20Z"
      />
      {/* staff */}
      <motion.path variants={draw} custom={1} d="M60 40V88" />
      {/* wings */}
      <motion.path variants={draw} custom={2} d="M60 46C52 46 44 42 36 36C40 46 48 52 60 52" />
      <motion.path variants={draw} custom={2} d="M60 46C68 46 76 42 84 36C80 46 72 52 60 52" />
      {/* serpents */}
      <motion.path
        variants={draw}
        custom={3}
        d="M60 56C52 60 52 66 60 70C68 74 68 80 60 84"
      />
      <motion.circle variants={draw} custom={3} cx="60" cy="36" r="3" />
    </IconFrame>
  );
}

function CubeIcon() {
  return (
    <IconFrame>
      <motion.path
        variants={draw}
        custom={0}
        d="M60 8L106 34V86L60 112L14 86V34Z"
      />
      <motion.path variants={draw} custom={1} d="M60 60L14 34M60 60L106 34M60 60V112" />
      <motion.path
        variants={draw}
        custom={2}
        d="M60 28L86 43V77L60 92L34 77V43Z"
      />
    </IconFrame>
  );
}

function BadgeIcon() {
  return (
    <IconFrame>
      <motion.circle variants={draw} custom={0} cx="60" cy="58" r="50" />
      <motion.path
        variants={draw}
        custom={1}
        d="M60 26L68.4 37.7L82.6 35.4L80.3 49.6L92 58L80.3 66.4L82.6 80.6L68.4 78.3L60 90L51.6 78.3L37.4 80.6L39.7 66.4L28 58L39.7 49.6L37.4 35.4L51.6 37.7Z"
      />
      <motion.path variants={draw} custom={2} d="M36 112L40 106M84 112L80 106" />
    </IconFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const CERTS = [
  { label: "Data residency\noptions", Icon: GlobeIcon },
  { label: "HIPAA\nattestation", Icon: ShieldIcon },
  { label: "Zero retention\nfor TTS & STT API", Icon: CubeIcon },
  { label: "SOC 2 Type II\n& ISO 27001", Icon: BadgeIcon },
];

const FEATURES = [
  {
    title: "SSO and SCIM",
    body: "SAML/OIDC, role-based access, audit logs",
    Icon: KeyRound,
  },
  {
    title: "Custom SLAs",
    body: "Reserved throughput, priority routing, support engineers on call",
    Icon: Headset,
  },
  {
    title: "Data controls",
    body: "Zero-retention, DPA, regional processing, no training on your data",
    Icon: Database,
  },
  {
    title: "Consent and safety tooling",
    body: "Voice verification and provenance built into the cloning APIs",
    Icon: Fingerprint,
  },
];

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

const cardGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cell: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
};

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: 16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/* Speech-to-text (STT) block                                          */
/* ------------------------------------------------------------------ */

const STT_FEATURES = [
  {
    title: "Real-time streaming",
    body: "Low-latency partial and final transcripts over WebSocket.",
    Icon: Timer,
  },
  {
    title: "23 languages",
    body: "Transcribe and translate in the same API request.",
    Icon: Languages,
  },
  {
    title: "Speaker labels",
    body: "Diarization with named speakers and custom profiles.",
    Icon: Users,
  },
  {
    title: "Custom vocabulary",
    body: "Boost product names, jargon and acronyms for higher accuracy.",
    Icon: BookText,
  },
];

const TRANSCRIPT = [
  {
    speaker: "Speaker A",
    time: "00:02",
    tone: "primary" as const,
    text: "Thanks for calling. Can you confirm the email on your account?",
  },
  {
    speaker: "Speaker B",
    time: "00:06",
    tone: "secondary" as const,
    text: "Sure, it's maya at northwind dot com.",
  },
  {
    speaker: "Speaker A",
    time: "00:10",
    tone: "primary" as const,
    text: "Perfect. I've pulled up your plan and the renewal date.",
  },
];

// Flowing SVG voice wave. Every path has the same number of points, so
// Motion can morph smoothly between the keyframes of `d`.
const W = 400;
const H = 64;
const POINTS = 60;

function wavePath(amp: number, freq: number, phase: number) {
  let d = "";
  for (let i = 0; i <= POINTS; i++) {
    const t = i / POINTS;
    const x = t * W;
    // Envelope: quiet at the edges, loud in the middle, like speech
    const env = Math.sin(Math.PI * t) ** 1.4;
    const y = H / 2 + Math.sin(t * Math.PI * 2 * freq + phase) * amp * env;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

const WAVE_LAYERS = [
  { amp: 24, freq: 3, phases: [0, 2.1, 4.2, 0], dur: 4.2, width: 2, op: 1 },
  { amp: 18, freq: 4, phases: [1, 3.4, 5.5, 1], dur: 5.6, width: 1.5, op: 0.65 },
  { amp: 12, freq: 5.5, phases: [2, 4.6, 0.8, 2], dur: 6.8, width: 1.25, op: 0.4 },
];

function Waveform({ reduce }: { reduce: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="h-16 w-full overflow-visible"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="voice-grad" x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2d56d7" />
          <stop offset="0.55" stopColor="#2d56d7" />
          <stop offset="1" stopColor="#12e408" />
        </linearGradient>
        <filter id="voice-glow" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* center line */}
      <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="white" strokeOpacity="0.08" strokeDasharray="2 6" />

      {/* soft glow copy of the main wave */}
      <motion.path
        d={wavePath(WAVE_LAYERS[0].amp, WAVE_LAYERS[0].freq, 0)}
        stroke="url(#voice-grad)"
        strokeWidth={4}
        strokeOpacity={0.5}
        filter="url(#voice-glow)"
        animate={
          reduce
            ? undefined
            : {
                d: WAVE_LAYERS[0].phases.map((ph) =>
                  wavePath(WAVE_LAYERS[0].amp, WAVE_LAYERS[0].freq, ph)
                ),
              }
        }
        transition={{ duration: WAVE_LAYERS[0].dur, repeat: Infinity, ease: "easeInOut" }}
      />

      {WAVE_LAYERS.map((l, i) => (
        <motion.path
          key={i}
          d={wavePath(l.amp, l.freq, l.phases[0])}
          stroke="url(#voice-grad)"
          strokeWidth={l.width}
          strokeOpacity={l.op}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          animate={
            reduce
              ? undefined
              : { d: l.phases.map((ph) => wavePath(l.amp, l.freq, ph)) }
          }
          transition={{ duration: l.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* playhead sweeping across the wave */}
      {!reduce && (
        <motion.line
          y1="0"
          y2={H}
          stroke="#12e408"
          strokeOpacity="0.5"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={{ x1: 0, x2: 0 }}
          animate={{ x1: [0, W], x2: [0, W] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </svg>
  );
}

function STTBlock({ reduce }: { reduce: boolean }) {
  const inView = reduce
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "-80px" },
      };

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 border-t border-white/10 py-15 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      {/* ---------- Left: live transcript mock ---------- */}
      <motion.div
        variants={cardGrid}
        {...inView}
        className="border-2 overflow-hidden rounded-[4px]  border-white/10 bg-[#171717] lg:order-1"
      >
        {/* header */}
        <motion.div
          variants={cell}
          className="flex items-center justify-between border-b border-white/10 px-6 py-4"
        >
          <span className="text-sm text-[#a8a49a]">call_0142.wav</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#12e408]/30 bg-[#12e408]/10 px-3 py-1 text-xs font-medium text-[#12e408]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12e408] opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#12e408]" />
            </span>
            Transcribing
          </span>
        </motion.div>

        {/* waveform */}
        <motion.div variants={cell} className="px-6 pt-6">
          <Waveform reduce={reduce} />
        </motion.div>

        {/* transcript lines */}
        <ul className="space-y-5 px-6 py-6">
          {TRANSCRIPT.map((line) => (
            <motion.li
              key={line.time}
              variants={rowVariants}
              className="flex gap-4"
            >
              <span className="w-10 shrink-0 pt-0.5  text-xs text-[#7d786d]">
                {line.time}
              </span>
              <div>
                <span
                  className={[
                    "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                    line.tone === "primary"
                      ? "bg-[#2d56d7]/20 text-[#8fa8ff]"
                      : "bg-[#12e408]/15 text-[#12e408]",
                  ].join(" ")}
                >
                  {line.speaker}
                </span>
                <p className="mt-1.5 text-[15px] leading-snug text-[#d9d4c7]">
                  {line.text}
                </p>
              </div>
            </motion.li>
          ))}

          {/* typing cursor line */}
          <motion.li variants={rowVariants} className="flex gap-4">
            <span className="w-10 shrink-0 pt-0.5  text-xs text-[#7d786d]">
              00:14
            </span>
            <p className="flex items-center gap-1 text-[15px] text-[#7d786d]">
              Listening
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1 w-1 rounded-full bg-[#2d56d7]"
                  animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: d * 0.2,
                  }}
                />
              ))}
            </p>
          </motion.li>
        </ul>
      </motion.div>

      {/* ---------- Right: copy + capabilities ---------- */}
      <div className="order-1 lg:order-2">
        <motion.span
          {...(reduce
            ? { initial: false as const }
            : {
                initial: { opacity: 0, x: -8 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.5, ease: EASE },
              })}
          className="inline-block rounded-full border border-[#2d56d7]/40 bg-[#2d56d7]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#8fa8ff]"
        >
          SPEECH-TO-TEXT
        </motion.span>

        <motion.h2
          {...(reduce
            ? { initial: false as const }
            : {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.7, ease: EASE },
              })}
          className="mt-5 text-4xl font-medium text-white leading-[1.1] tracking-[-0.02em] sm:text-5xl"
        >
          Transcription that keeps up with every conversation
        </motion.h2>

        <motion.p
          {...(reduce
            ? { initial: false as const }
            : {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: true },
                transition: { duration: 0.8, delay: 0.15 },
              })}
          className="mt-4 max-w-[48ch] text-[17px] leading-snug text-[#7d786d]"
        >
          Accurate speech-to-text for live calls and recorded audio, with zero
          retention available on the STT API.
        </motion.p>

        <motion.ul
          variants={listVariants}
          {...inView}
          className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2"
        >
          {STT_FEATURES.map(({ title, body, Icon }) => (
            <motion.li
              key={title}
              variants={rowVariants}
              className="group rounded-[4px] border border-transparent p-3 -m-3 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.03]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2d56d7]/15 text-[#8fa8ff] transition-colors duration-300 group-hover:bg-[#2d56d7] group-hover:text-white">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="text-base font-normal text-white">{title}</h3>
              </div>
              <p className="mt-2 pl-11 text-[15px] leading-snug text-[#7d786d] transition-colors duration-300 group-hover:text-[#b5b0a4]">
                {body}
              </p>
            </motion.li>
          ))}
        </motion.ul>

       
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function EnterpriseSection() {
  const reduce = useReducedMotion();

  const inView = reduce
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "-80px" },
      };

  return (
    <section className="bg-[#0f0f0f] px-5 ">
      {/* <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
     
        <motion.div
          variants={cardGrid}
          {...inView}
          className="grid grid-cols-2 overflow-hidden rounded-[4px] border border-white/10 bg-[#171717]"
        >
          {CERTS.map(({ label, Icon }, i) => (
            <motion.div
              key={label}
              variants={cell}
              className={[
                "group relative flex min-h-[240px] flex-col items-center justify-center gap-6 px-4 py-10 transition-colors duration-300 hover:bg-[#2d56d7]/[0.07] sm:min-h-[340px]",
                i % 2 === 0 ? "border-r border-white/10" : "",
                i < 2 ? "border-b border-white/10" : "",
              ].join(" ")}
            >
           
              <span
                aria-hidden
                className="absolute right-5 top-5 flex h-2 w-2"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12e408] opacity-0 group-hover:opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#12e408] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>

              <motion.div
                variants={cell}
                whileHover={reduce ? undefined : { scale: 1.05 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="drop-shadow-[0_0_0_rgba(45,86,215,0)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_18px_rgba(45,86,215,0.45)]"
              >
                <Icon />
              </motion.div>

              <p className="whitespace-pre-line text-center text-[15px] leading-snug text-[#a8a49a] transition-colors duration-300 group-hover:text-white sm:text-base">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div>
          <motion.h2
            {...(reduce
              ? { initial: false as const }
              : {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.7, ease: EASE },
                })}
            className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-5xl"
          >
            The enterprise foundation companies ship on
          </motion.h2>

          <motion.ul variants={listVariants} {...inView} className="mt-10">
            {FEATURES.map(({ title, body, Icon }, i) => (
              <motion.li
                key={title}
                variants={rowVariants}
                className={[
                  "group py-6",
                  i < FEATURES.length - 1
                    ? "border-b border-dotted border-white/20"
                    : "",
                ].join(" ")}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className="h-4 w-4 shrink-0 text-white transition-colors duration-300 group-hover:text-[#12e408]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h3 className="text-lg font-normal text-white">{title}</h3>
                </div>
                <p className="mt-1 max-w-[46ch] pl-7 text-[17px] leading-snug text-[#7d786d] transition-colors duration-300 group-hover:text-[#b5b0a4]">
                  {body}
                </p>
              </motion.li>
            ))}
          </motion.ul>

          <motion.a
            href="#contact"
            {...(reduce
              ? { initial: false as const }
              : {
                  initial: { opacity: 0, y: 12 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.6, ease: EASE, delay: 0.5 },
                  whileHover: { scale: 1.04 },
                  whileTap: { scale: 0.97 },
                })}
            className="mt-6 inline-flex items-center rounded-full bg-white px-7 py-4 text-lg font-normal text-[#0f0f0f] transition-colors duration-300 hover:bg-[#2d56d7] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2d56d7]"
          >
            Talk to our team
          </motion.a>
        </div>
      </div> */}

      <STTBlock reduce={!!reduce} />
    </section>
  );
}