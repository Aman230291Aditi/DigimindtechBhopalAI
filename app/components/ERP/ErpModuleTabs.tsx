"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "motion/react";

/* ---------- types ---------- */
export interface ModuleFeature {
  title: string;
  text: string;
}

export interface ErpModule {
  id: string;
  tab: string;
  image: string;
  heading: string;
  description: string;
  features: ModuleFeature[];
  ctaHref?: string;
}

export interface ErpModuleTabsProps {
  modules?: ErpModule[];
  defaultId?: string;
  ctaLabel?: string;
  syncHash?: boolean;
}

/* ---------- default content (replace with your own) ---------- */
export const DEFAULT_MODULES: ErpModule[] = [
  {
    id: "accounting",
    tab: "Accounting and Finance",
    image: "/images/erp/feature-procurement.svg",
    heading: "Keep every invoice and payment in sync",
    description:
      "Automate billing, payments and reconciliation so your books are always current. See cash flow, receivables and tax in one place.",
    features: [
      {
        title: "Automated invoicing",
        text: "Send, track and collect payments with reminders built in.",
      },
      {
        title: "Real-time cash visibility",
        text: "Live balances, aging reports and cash-flow forecasts.",
      },
      {
        title: "Tax and multi-currency ready",
        text: "Stay compliant with GST and handle foreign transactions.",
      },
    ],
  },
  {
    id: "inventory",
    tab: "Inventory and Warehouse Management",
    image: "/images/erp/feature-manufacturing.svg",
    heading: "Optimize your inventory and warehouse operations",
    description:
      "Monitor stock levels, avoid shortages and overstocking, and reduce carrying costs. Streamline your warehouse so the right products are in the right place at the right time.",
    features: [
      {
        title: "Real-time inventory tracking",
        text: "Scan barcodes and keep tabs on stock to avoid disruptions.",
      },
      {
        title: "Warehouse optimization",
        text: "Maximize space and streamline picking, packing and putaway.",
      },
      {
        title: "Landed cost control",
        text: "Track freight, duties and incoterms down to each SKU.",
      },
    ],
  },
  {
    id: "production",
    tab: "Production and Manufacturing",
    image: "/images/erp/feature-hr.svg",
    heading: "Plan, produce and deliver on schedule",
    description:
      "Turn orders into work orders, track every stage on the shop floor and see progress as it happens.",
    features: [
      {
        title: "Work order tracking",
        text: "Follow each job from cutting to packing with live status.",
      },
      {
        title: "Bill of materials",
        text: "Always know what is needed and what is in stock.",
      },
      {
        title: "Quality checks",
        text: "Catch defects early with built-in test stages.",
      },
    ],
  },
  {
    id: "sales",
    tab: "Sales and Marketing",
    image: "/images/erp/feature-geo-attendance.svg",
    heading: "Close more deals, faster",
    description:
      "Manage leads, proposals and orders in a single visual pipeline. Move from quote to invoice without re-entering data.",
    features: [
      {
        title: "Visual pipeline",
        text: "Drag deals across stages and forecast revenue with confidence.",
      },
      {
        title: "Quotes to orders",
        text: "Convert approved proposals into sales orders in one click.",
      },
      {
        title: "Customer 360 view",
        text: "History, invoices and conversations in a single profile.",
      },
    ],
  },
  {
    id: "hr",
    tab: "Human Resources and Payroll",
    image: "/images/erp/report-attendance-tickets.svg",
    heading: "Manage people, attendance and payroll together",
    description:
      "Run payroll accurately, approve leave in seconds and let employees punch in from the mobile app with face recognition and geo-location checks.",
    features: [
      {
        title: "Face and geo-location attendance",
        text: "Verify who is checking in and where, and block proxy punches.",
      },
      {
        title: "Automated payroll",
        text: "Salaries, deductions and payslips calculated from attendance.",
      },
      {
        title: "Leave and approvals",
        text: "Requests, balances and tickets handled in one workflow.",
      },
    ],
  },
];

/* ---------- motion variants ---------- */
const ease = [0.22, 1, 0.36, 1] as const;

// the whole panel enters from the direction you navigated, then children stagger in
const panelVariants: Variants = {
  enter: (d: number) => ({ opacity: 0, y: 20 * d }),
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease,
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
  exit: (d: number) => ({
    opacity: 0,
    y: -16 * d,
    transition: { duration: 0.2, ease },
  }),
};

const itemVariants: Variants = {
  enter: { opacity: 0, y: 14 },
  center: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

const imageVariants: Variants = {
  enter: { opacity: 0, scale: 1.08 },
  center: { opacity: 1, scale: 1, transition: { duration: 0.55, ease } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3 } },
};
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
/* ---------- small pieces ---------- */
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 size-6 text-[#2d56d7] dark:text-[#7b99f5]"
    >
      <motion.path
        d="M4 12.5l5 5L20 6.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease, delay: 0.25 }}
      />
    </svg>
  );
}

/* ---------- component ---------- */
export default function ErpModuleTabs({
  modules = DEFAULT_MODULES,
  defaultId,
  ctaLabel = "Explore this module",
  syncHash = true,
}: ErpModuleTabsProps) {
  const start = Math.max(
    0,
    modules.findIndex((m) => m.id === defaultId),
  );
  const [[active, dir], setState] = useState<[number, number]>([start, 1]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = modules[active];

  const select = useCallback(
    (index: number, focus = false) => {
      setState(([prev]) => [index, index >= prev ? 1 : -1]);
      const el = tabRefs.current[index];
      if (focus) el?.focus();
      el?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      if (syncHash) {
        try {
          history.replaceState(null, "", `#${modules[index].id}`);
        } catch {
          /* ignore */
        }
      }
    },
    [modules, syncHash],
  );

  useEffect(() => {
    if (!syncHash) return;
    const read = () => {
      const i = modules.findIndex((m) => `#${m.id}` === window.location.hash);
      if (i >= 0) setState(([prev]) => [i, i >= prev ? 1 : -1]);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [modules, syncHash]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = modules.length;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white px-5 py-15 text-[#0f1a3d] dark:bg-[#0b1020] dark:text-[#eef1fb]">

            <div className="space-y-2 ">
                    <motion.h1
                      initial="hidden"
                      animate="visible"
                      custom={0}
                      variants={textVariants}
                      className="text-3xl text-center md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
                    >
                     Enterprise Resource Planning (ERP)
                    </motion.h1>
        
                    <motion.h2
                      initial="hidden"
                      animate="visible"
                      custom={1}
                      variants={textVariants}
                      className="text-3xl text-center  md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
                    >
                     Core{" "}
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
                       Operational Features
                      </motion.span>
                    </motion.h2>
        
                    <motion.p
                      initial="hidden"
                      animate="visible"
                      custom={2}
                      variants={textVariants}
                      className="text-gray-500 text-sm text-center mt-2"
                    >
                      We offer innovative consulting to help your business excel in a
                      dynamic world
                    </motion.p>
                  </div>
        
        <div className="mx-auto grid max-w-7xl items-start gap-7 px-5 py-8 lg:grid-cols-[300px_minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-11 lg:px-7 lg:py-14">
          {/* ---------- sidebar tabs ---------- */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="ERP modules"
            className="relative flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-0 lg:overflow-visible"
          >
            {/* gray rail (desktop) */}
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 hidden w-2  bg-[#e4e8f3] dark:bg-[#252e55] lg:block"
            />

            {modules.map((m, i) => {
              const on = i === active;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`tab-${m.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`panel-${m.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group relative shrink-0 cursor-pointer whitespace-nowrap  px-[18px] py-3 text-left text-base font-semibold leading-snug outline-none focus-visible:ring-2 focus-visible:ring-[#2d56d7] focus-visible:ring-inset lg:ml-2 lg:whitespace-normal   lg:px-3 lg:py-[20px] lg:text-[18px]"
                >
                  {/* hover tint */}
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-[inherit] bg-[#eef2fd] opacity-0 transition-opacity group-hover:opacity-100 dark:bg-[#16204a]"
                  />

                  {on && (
                    <>
                      {/* active tint slides between tabs */}
                      <motion.span
                        layoutId="emt-bg"
                        aria-hidden
                        className="absolute inset-0  bg-[#eef2fd] dark:bg-[#16204a]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 38,
                        }}
                      />
                      {/* sliding indicator: side pill on desktop, underline on mobile */}
                      <motion.span
                        layoutId="emt-pill"
                        aria-hidden
                        className="absolute max-lg:inset-x-0 max-lg:bottom-0 max-lg:h-1 max-lg:rounded-full lg:inset-y-0 lg:-left-2 lg:w-2  bg-[#2d56d7] dark:bg-[#7b99f5]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    </>
                  )}
                  <span className="relative">{m.tab}</span>
                </button>
              );
            })}
          </div>

          {/* ---------- image ---------- */}
          <motion.figure
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            aria-live="polite"
            className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[#dfe5f7] bg-white shadow-[0_18px_40px_rgba(23,43,107,0.14)] max-lg:order-2 lg:sticky lg:top-6 lg:order-3 dark:border-[#26305c] dark:bg-[#121a38]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.id}
                src={current.image}
                alt={`${current.tab} illustration`}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </motion.figure>

          {/* ---------- content ---------- */}
          <div className="max-lg:order-3 lg:order-2">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={current.id}
                id={`panel-${current.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${current.id}`}
                custom={dir}
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <motion.h2
                  variants={itemVariants}
                  className="mb-5 text-[clamp(28px,3.2vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#2d56d7]"
                >
                  {current.heading}
                </motion.h2>

                <motion.p
                  variants={itemVariants}
                  className="mb-7 text-sm leading-[1.75] text-[#4b567d] dark:text-[#a9b3d6]"
                >
                  {current.description}
                </motion.p>

                <ul className="mb-7 grid gap-[18px]">
                  {current.features.map((f) => (
                    <motion.li
                      key={f.title}
                      variants={itemVariants}
                      className="grid grid-cols-[28px_1fr] gap-3"
                    >
                      <CheckIcon />
                      <div>
                        <b className="block text-[19px] font-extrabold">
                          {f.title}
                        </b>
                        <span className="mt-0.5 block text-sm leading-relaxed text-[#4b567d] dark:text-[#a9b3d6]">
                          {f.text}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
