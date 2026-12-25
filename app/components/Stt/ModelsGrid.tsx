"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * ModelsGrid
 * Requires: react, motion (npm i motion), tailwindcss
 * Font: add Newsreader (or any editorial serif) to your app, e.g.
 *   <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" rel="stylesheet" />
 */

type Model = {
  title: string;
  description: string;
  tags: string[];
};

const MODELS: Model[] = [
  {
    title: "Speaker identification",
    description:
      "Label speakers by name using audio context. Supports custom profiles and multi-speaker conversations.",
    tags: [
      "Voice Agents",
      "AI Notetaker",
      "Call Analytics",
      "Agent Assist",
      "AI Scribe",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Sentiment analysis",
    description:
      "Detect positive, neutral, or negative sentiment at the sentence level for granular conversation analytics.",
    tags: [
      "Voice Agents",
      "AI Notetaker",
      "Call Analytics",
      "Agent Assist",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Key phrases",
    description:
      "Automatically extract the most significant concepts and phrases from every transcript.",
    tags: [
      "Media Monitoring",
      "AI Notetaker",
      "Call Analytics",
      "Agent Assist",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Summarization",
    description:
      "Generate timestamped, chapter-based summaries of audio files at scale. Low effort is the default; set effort to medium for long, multilingual, or detail-critical audio.",
    tags: [
      "AI Scribe",
      "AI Notetaker",
      "Call Analytics",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Custom formatting",
    description:
      "Normalize dates, phone numbers, and email addresses to machine-readable formats automatically.",
    tags: [
      "Agent Assist",
      "AI Notetaker",
      "Call Analytics",
      "Voice Agents",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Translation",
    description: "Transcribe in any of 99 languages in the same API request.",
    tags: [
      "Voice Agents",
      "AI Notetaker",
      "Agent Assist",
      "AI Scribe",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Auto chapters",
    description:
      "Break long recordings into timestamped sections with auto-generated summaries for each chapter.",
    tags: ["Content Creation", "AI Notetaker", "Conversation Intelligence"],
  },
  {
    title: "Entity detection",
    description:
      "Identify names, organizations, locations, dates, and other entities across every transcript.",
    tags: [
      "Voice Agents",
      "AI Notetaker",
      "Call Analytics",
      "Agent Assist",
      "AI Scribe",
      "Conversation Intelligence",
    ],
  },
  {
    title: "Topic detection",
    description:
      "Classify audio content against the IAB standard taxonomy — ideal for content moderation, routing, and analytics.",
    tags: [
      "Media Monitoring",
      "AI Notetaker",
      "Call Analytics",
      "Agent Assist",
      "AI Scribe",
      "Conversation Intelligence",
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const cellVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const tagListVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } },
};

const tagVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE } },
};

function Tag({ label }: { label: string }) {
  return (
    <motion.li
      variants={tagVariants}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium leading-none text-[#d9d4c7] transition-colors hover:border-[#2d56d7]/60 hover:bg-[#2d56d7]/10"
    >
      <span
        aria-hidden
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d887b]"
      />
      {label}
    </motion.li>
  );
}

function Cell({ model }: { model: Model }) {
  return (
    <motion.article
      variants={cellVariants}
      className="group relative flex h-full flex-col bg-[#1a1814] p-6 transition-colors duration-300 hover:bg-[#211e19] sm:p-7"
    >
      {/* Hover accent line that grows from the left */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-[#2d56d7] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      <h3 className=" text-[22px] font-normal leading-tight tracking-[-0.01em] text-[#f6f2e8]">
        {model.title}
      </h3>

      <p className="mt-3 max-w-[34ch] text-[11.5px] leading-[1.6] text-[#8d887b]">
        {model.description}
      </p>

      <motion.ul
        variants={tagListVariants}
        className="mt-auto flex flex-wrap gap-1.5 pt-6"
      >
        {model.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </motion.ul>
    </motion.article>
  );
}

export default function ModelsGrid() {
  const reduce = useReducedMotion();

  // When the user prefers reduced motion, render everything in its final state.
  const instant = reduce
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "-80px" },
      };

  return (
    <section className="min-h-screen bg-[#1a1814] px-5 py-16 text-[#f6f2e8] sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl ">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              {...(reduce
                ? { initial: false as const }
                : {
                    initial: { opacity: 0, x: -8 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.5, ease: EASE },
                  })}
              className="inline-block border border-white/25 px-2 py-1 text-[9px] font-semibold tracking-[0.14em] text-[#ffffff]"
            >
             OUR MODELS
            </motion.span>

            <h2 className="mt-5 overflow-hidden  text-5xl font-normal leading-[1.05] tracking-[-0.02em] sm:text-6xl">
              <motion.span
                className="block"
                {...(reduce
                  ? { initial: false as const }
                  : {
                      initial: { y: "105%" },
                      animate: { y: 0 },
                      transition: { duration: 0.9, ease: EASE, delay: 0.1 },
                    })}
              >
                Nine Features, One Model.
              </motion.span>
            </h2>
          </div>

        
        </div>

        {/* Grid: 1px gaps over a lighter background render as hairline borders */}
        <motion.div
          variants={gridVariants}
          {...instant}
          className="mt-10 grid grid-cols-1 gap-px border border-[#4a4742] bg-[#4a4742] md:grid-cols-2 lg:grid-cols-3"
        >
          {MODELS.map((model) => (
            <Cell key={model.title} model={model} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
