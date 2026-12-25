"use client";
/**
 * AccessIntro: single-file component (the left-hand section).
 * Needs: motion (npm i motion), Tailwind CSS.
 */
import { motion, type Variants } from "motion/react";

/* ====================================================================
   Animation presets
   ==================================================================== */
// shared animation presets
const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

/* ====================================================================
   Bullet text (edit freely)
   ==================================================================== */
const BULLETS: string[] = [
  "Our solutions architects will help tailor the deployment to your specific needs",
  "Our implementation team will configure modules, migrate your data and train your people",
  "Our customer success managers will help ensure your deployment delivers long-term business value",
];

/* ====================================================================
   Component
   ==================================================================== */
function BulletIcon({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
      strokeLinejoin="round" aria-hidden className="mt-[3px] size-[18px] shrink-0 text-[#2d56d7] dark:text-[#7b99f5]">
      <motion.circle cx="12" cy="12" r="9.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, ease, delay }} />
      <motion.path d="M7.5 12.5l3 3 6-6.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.4, ease, delay: delay + 0.45 }} />
    </svg>
  );
}

/** SECTION 1 (left): heading, intro and bullet list */
export default function AccessIntro() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl lg:pt-2">
      <motion.h2 variants={rise} className="text-[clamp(34px,4vw,48px)] font-normal leading-[1.12] tracking-[-0.025em]">
        Take full control<br />of your ERP deployment
      </motion.h2>
      <motion.p variants={rise} className="mt-6 text-[17px] leading-[1.5] text-neutral-700 dark:text-[#a9b3d6]">
        As one of our private deployment customers, you’ll receive comprehensive technical support at every stage of the rollout.
      </motion.p>
      <ul className="mt-6 grid gap-3.5">
        {BULLETS.map((b, i) => (
          <motion.li key={b} variants={rise} className="flex gap-3 text-[16px] leading-[1.45] text-neutral-800 dark:text-[#cfd6ee]">
            <BulletIcon delay={0.5 + i * 0.2} />
            <span>{b}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
