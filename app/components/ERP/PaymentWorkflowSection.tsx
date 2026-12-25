"use client";

/**
 * MinimalPaymentFlow: quiet, typographic ERP payments section.
 * Pick one flow -> see its steps -> it merges into one bank file -> reconcile.
 *
 * Needs: react, motion (npm i motion), Tailwind CSS (v3 or v4).
 * One accent only: #2d56d7. Light and dark mode.
 */
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

/* =====================================================================
   Content (edit freely)
   ===================================================================== */
type FlowKey = "po" | "pr" | "expense" | "reimb";

interface Step { title: string; text: string }
interface Flow {
  key: FlowKey; title: string; short: string; grid: string; format: string; steps: Step[];
}

const FLOWS: Flow[] = [
  {
    key: "po", title: "Purchase Order", short: "Purchase Order", grid: "Ends in Payment Schedule · Grid 1", format: "POYYYYMMDD###",
    steps: [
      { title: "Create & approve PO", text: "With vendor, items or services, and payment milestones." },
      { title: "Create vendor invoice", text: "Invoice against the vendor PO. Select cost center and PO milestone." },
      { title: "Initiate payment", text: "Calculate Base + GST − TDS − GST TDS. Create a Pending PO payment history." },
      { title: "Payment schedule", text: "Appears once the checkbox is set and vendor bank details exist." },
    ],
  },
  {
    key: "pr", title: "Purchase Request", short: "Purchase Request", grid: "Ends in Payment Schedule · Grid 2", format: "PRYYYYMMDD###",
    steps: [
      { title: "Create & approve PR", text: "A schedule may be attached, or created at payment initiation." },
      { title: "Create vendor invoice", text: "Invoice against the purchase request. Select vendor and cost center." },
      { title: "Initiate payment", text: "Create a Pending VendorBillPayment, and the PR payment schedule if missing." },
      { title: "Payment schedule", text: "Appears once the checkbox is set and vendor bank details exist." },
    ],
  },
  {
    key: "expense", title: "Company Expense", short: "Company Expense", grid: "Ends in Payment Schedule · Grid 3", format: "CYYYYMMDD###",
    steps: [
      { title: "Create company expense", text: "With vendor or entered bank details, category, cost center, date and tax." },
      { title: "System generates code", text: "EYYYYMMDD###. Status is set to Pending and the payment schedule is created." },
      { title: "Payment schedule", text: "Appears once the checkbox is set and the required details are present." },
    ],
  },
  {
    key: "reimb", title: "Reimbursement", short: "Reimbursement", grid: "Ends in Payment Schedule · Grid 4", format: "RYYYYMMDD###",
    steps: [
      { title: "Store bank details", text: "In the employee profile: bank name, account holder, account number, IFSC." },
      { title: "Create expense claim", text: "A normal claim or an Advance/Top-Up generates its own reference." },
      { title: "Approval & sync", text: "The approved amount auto-initiates a payment schedule. Advance Top-Up is queued." },
      { title: "Payment schedule", text: "Selectable only if the employee's bank details exist." },
    ],
  },
];

const FILE_STEPS = [
  "Select eligible rows from any mix of PO, PR, company expense and reimbursement.",
  "Confirm and generate, once a shared batch payment code is assigned.",
  "Download the 19-column bank upload Excel file.",
];

const DR_OPTIONS: { label: string; effect: string }[] = [
  { label: "Map PO", effect: "Marks the PO payment history and its Grid 1 schedule as Paid." },
  { label: "Map PR", effect: "Marks the PR vendor bill payment and its Grid 2 schedule as Paid." },
  { label: "Map company expense", effect: "Marks the expense and its Grid 3 schedule as Paid." },
  { label: "Map reimbursement", effect: "Marks the claim and its Grid 4 schedule as Paid. Advance Top-Up is settled." },
];

/* =====================================================================
   Tokens
   ===================================================================== */
const INK = "text-[#0b0f1a] dark:text-[#f2f4fa]";
const MUTED = "text-[#5b6478] dark:text-[#8d96ad]";
const ACCENT_TEXT = "text-[#2d56d7] dark:text-[#7b99f5]";
const HAIR = "border-[#e5e8f0] dark:border-[#1f2638]";
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/* =====================================================================
   Small SVG icons
   ===================================================================== */
function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
      strokeLinejoin="round" className="size-4" aria-hidden="true">
      {done ? <path d="M5 12.5l4.5 4.5L19 7" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></>}
    </svg>
  );
}

function Plus({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
      className="size-4 shrink-0" aria-hidden="true">
      <path d="M5 12h14" />
      <motion.path d="M12 5v14" animate={{ scaleY: open ? 0 : 1 }} style={{ originX: 0.5, originY: 0.5 }} transition={{ duration: 0.2 }} />
    </svg>
  );
}

/* =====================================================================
   Copyable mono code
   ===================================================================== */
function CopyCode({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try { await navigator.clipboard?.writeText(value); } catch { /* ignore */ }
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  }
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${label} ${value}`}
      className={`group inline-flex items-center gap-2.5 rounded-md border px-3 py-1.5  text-[13px] outline-none transition-colors hover:border-[#2d56d7] focus-visible:ring-2 focus-visible:ring-[#2d56d7] ${HAIR} ${INK}`}>
      <span className={MUTED}>{label}</span>
      <span>{value}</span>
      <span className={`transition-colors ${done ? ACCENT_TEXT : MUTED}`}><CopyIcon done={done} /></span>
    </button>
  );
}

/* =====================================================================
   Flow tabs
   ===================================================================== */
function FlowTabs({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = FLOWS.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next !== null) { e.preventDefault(); onChange(next); refs.current[next]?.focus(); }
  }
  return (
    <div role="tablist" aria-label="Payment flows"
      className={`flex gap-8 overflow-x-auto border-b [scrollbar-width:none] ${HAIR}`}>
      {FLOWS.map((f, i) => {
        const on = i === active;
        return (
          <button key={f.key} ref={(el) => { refs.current[i] = el; }} role="tab" type="button"
            id={`flow-tab-${f.key}`} aria-selected={on} aria-controls="flow-panel" tabIndex={on ? 0 : -1}
            onClick={() => onChange(i)} onKeyDown={(e) => onKey(e, i)}
            className={`relative shrink-0 text-[15px] font-bold outline-none transition-colors focus-visible:text-[#2d56d7] px-4 py-4 ${on ? INK : `${MUTED} hover:bg-[#2d56d7] hover:text-[#ffffff] dark:hover:text-white`}`}>
            {f.title}
            {on && (
              <motion.span layoutId="flow-underline" aria-hidden
                className="absolute inset-x-0 -bottom-px h-0.5 bg-[#2d56d7] dark:bg-[#7b99f5]"
                transition={{ type: "spring", stiffness: 500, damping: 40 }} />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* =====================================================================
   Stepper: a thin line, click a step to move the focus
   ===================================================================== */
function Stepper({ flow }: { flow: Flow }) {
  const [cur, setCur] = useState(0);
  const n = flow.steps.length;
  const mdCols: Record<number, string> = { 3: "md:grid-cols-3", 4: "md:grid-cols-4" };

  return (
    <ol className={`grid grid-cols-1 ${mdCols[n] ?? "md:grid-cols-4"}`}>
      {flow.steps.map((s, i) => {
        const reached = i <= cur;
        const isCur = i === cur;
        return (
          <motion.li key={s.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: i * 0.07 }}
            className="relative pb-9 pl-9 last:pb-0 md:pb-0 md:pl-0 md:pr-8 md:pt-9">
            {/* segment to the next node */}
            {i < n - 1 && (
              <>
                <span aria-hidden className="absolute bottom-0 left-[5px] top-5 w-px bg-[#e5e8f0] md:hidden dark:bg-[#1f2638]" />
                <motion.span aria-hidden className="absolute bottom-0 left-[5px] top-5 w-px origin-top bg-[#2d56d7] md:hidden dark:bg-[#7b99f5]"
                  initial={false} animate={{ scaleY: i < cur ? 1 : 0 }} transition={{ duration: 0.4, ease }} />
                <span aria-hidden className="absolute left-5 right-0 top-[5px] hidden h-px bg-[#e5e8f0] md:block dark:bg-[#1f2638]" />
                <motion.span aria-hidden className="absolute left-5 right-0 top-[5px] hidden h-px origin-left bg-[#2d56d7] md:block dark:bg-[#7b99f5]"
                  initial={false} animate={{ scaleX: i < cur ? 1 : 0 }} transition={{ duration: 0.4, ease }} />
              </>
            )}
            {/* node */}
            <motion.span aria-hidden initial={false}
              animate={{ scale: isCur ? 1.15 : 1 }}
              className={`absolute left-0 top-[3px] size-3 rounded-full border-2 bg-white transition-colors dark:bg-[#0a0d14] md:top-0 ${
                reached ? "border-[#2d56d7] dark:border-[#7b99f5]" : "border-[#cfd5e6] dark:border-[#2a3350]"
              } ${isCur ? "!bg-[#2d56d7] dark:!bg-[#7b99f5]" : ""}`} />

            <button type="button" onClick={() => setCur(i)} aria-current={isCur ? "step" : undefined}
              className={`block w-full text-left outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#2d56d7] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0a0d14] ${isCur ? "opacity-100" : "opacity-55 hover:opacity-90"}`}>
              <span className={` text-xs ${reached ? ACCENT_TEXT : MUTED}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`mt-1.5 block text-[17px] font-medium leading-snug tracking-[-0.01em] ${INK}`}>{s.title}</span>
              <span className={`mt-1.5 block text-[14px] leading-[1.55] ${MUTED}`}>{s.text}</span>
            </button>
          </motion.li>
        );
      })}
    </ol>
  );
}

/* =====================================================================
   Merge: the four flows converge into one file
   ===================================================================== */
const XS = [50, 150, 250, 350];

function Merge({ active }: { active: number }) {
  const reduce = useReducedMotion();
  const d = (x: number) => `M${x} 10C${x} 40 200 34 200 66`;
  return (
    <div className="mx-auto w-full  py-2">
      <svg viewBox="0 -4 400 76" className="h-[176px] w-full overflow-visible" aria-hidden="true">
        {FLOWS.map((f, i) => (
          <g key={f.key}>
            <text x={XS[i]} y={-1} textAnchor="middle"
              className={` text-[9px] transition-colors ${i === active ? "fill-[#2d56d7] dark:fill-[#7b99f5]" : "fill-[#8d96ad]"}`}>
              {f.short}
            </text>
            <path d={d(XS[i])} fill="none" strokeWidth={1.25} strokeLinecap="round"
              className={`transition-colors duration-300 ${i === active ? "stroke-[#2d56d7]/40 dark:stroke-[#7b99f5]/40" : "stroke-[#d6dbe8] dark:stroke-[#2a3350]"}`} />
          </g>
        ))}
        <motion.path key={active} d={d(XS[active])} fill="none" strokeWidth={1.75} strokeLinecap="round" strokeDasharray="3 7"
          className="stroke-[#2d56d7] dark:stroke-[#7b99f5]"
          initial={{ pathLength: 0 }} animate={reduce ? { pathLength: 1 } : { pathLength: 1, strokeDashoffset: [0, -40] }}
          transition={{ pathLength: { duration: 0.6, ease }, strokeDashoffset: { duration: 1.6, repeat: Infinity, ease: "linear" } }} />
        <circle cx={200} cy={66} r={3.5} className="fill-[#2d56d7] dark:fill-[#7b99f5]" />
      </svg>
    </div>
  );
}

/* =====================================================================
   Stages: payment file, DR reconciliation, result
   ===================================================================== */
function Stage({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <motion.section variants={fadeUp} className="group relative pt-6 lg:px-8 lg:first:pl-0 lg:last:pr-0">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-[#e5e8f0] lg:hidden dark:bg-[#1f2638]" />
      <span className={` text-xs ${ACCENT_TEXT}`}>{n}</span>
      <h3 className={`mt-2 text-[22px] font-semibold leading-tight tracking-[-0.02em] ${INK}`}>{title}</h3>
      {children}
    </motion.section>
  );
}

function FileStage() {
  return (
    <Stage n="01" title="Payment file">
      <ol className="mt-5 space-y-3.5">
        {FILE_STEPS.map((t, i) => (
          <li key={t} className="flex gap-3">
            <span className={`mt-[3px]  text-[11px] ${MUTED}`}>{i + 1}</span>
            <span className={`text-[14.5px] leading-[1.55] ${INK}`}>{t}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5"><CopyCode label="Batch" value="PAY…" /></div>
      <p className={`mt-4 text-[13.5px] leading-snug ${MUTED}`}>
        Payments generally stay Pending until the bank debit is reconciled.
      </p>
    </Stage>
  );
}

function DrStage() {
  const [open, setOpen] = useState(0);
  return (
    <Stage n="02" title="DR reconciliation">
      <p className={`mt-5 text-[14.5px] leading-[1.55] ${MUTED}`}>
        When a bank debit appears, open the DR transaction and choose one mapping action. Then select the
        matching record and its related bill, payment or category, and submit.
      </p>
      <ul className={`mt-4 divide-y border-y ${HAIR} divide-[#e5e8f0] dark:divide-[#1f2638]`}>
        {DR_OPTIONS.map((o, i) => {
          const on = open === i;
          return (
            <li key={o.label}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}
                className={`flex w-full items-center justify-between gap-3 py-3 text-left text-[14.5px] font-medium outline-none transition-colors focus-visible:text-[#2d56d7] ${on ? ACCENT_TEXT : INK}`}>
                {o.label}
                <Plus open={on} />
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease }}
                    className={`overflow-hidden pr-6 text-[14px] leading-[1.55] ${MUTED}`}>
                    <span className="block pb-3">{o.effect}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </Stage>
  );
}

function ResultStage() {
  const [mode, setMode] = useState<"paid" | "rollback">("paid");
  return (
    <Stage n="03" title="Outcome">
      <div role="tablist" aria-label="Outcome" className="mt-5 flex gap-5">
        {(["paid", "rollback"] as const).map((m) => (
          <button key={m} role="tab" type="button" aria-selected={mode === m} onClick={() => setMode(m)}
            className={`relative pb-1.5 text-[14.5px] font-medium outline-none transition-colors focus-visible:text-[#2d56d7] ${mode === m ? INK : MUTED}`}>
            {m === "paid" ? "On success" : "On rollback"}
            {mode === m && (
              <motion.span layoutId="outcome-underline" aria-hidden className="absolute inset-x-0 -bottom-px h-px bg-[#2d56d7] dark:bg-[#7b99f5]"
                transition={{ type: "spring", stiffness: 500, damping: 40 }} />
            )}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[150px]" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
            {mode === "paid" ? (
              <div className="flex gap-3.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"
                  strokeLinejoin="round" className={`mt-0.5 size-5 shrink-0 ${ACCENT_TEXT}`} aria-hidden="true">
                  <motion.circle cx="12" cy="12" r="9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease }} />
                  <motion.path d="M8 12.5l3 3 5-6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, ease, delay: 0.45 }} />
                </svg>
                <p className={`text-[14.5px] leading-[1.6] ${INK}`}>
                  Linked payment records, documents and schedules are updated to <b>Paid</b>. The actual payment
                  date and bank reference are saved.
                </p>
              </div>
            ) : (
              <p className={`text-[14.5px] leading-[1.6] ${INK}`}>
                Linked statuses and schedules revert to <b>Pending</b>. A reimbursement request may return to
                Approved, and an Advance Top-Up returns to its pending or approved state.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* =====================================================================
   Section
   ===================================================================== */
export default function MinimalPaymentFlow() {
  const [active, setActive] = useState(0);
  const flow = FLOWS[active];

  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="mp-title" className={`bg-[#f2f5ff]  dark:bg-[#0a0d14] ${INK}`}>
        <div className="mx-auto max-w-[1100px] px-6 py-20 sm:px-8 lg:py-28">
          {/* header */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <motion.p variants={fadeUp} className={` text-xs uppercase tracking-[0.18em] ${ACCENT_TEXT}`}>
               ERP Payments workflow
              </motion.p>
              <motion.h2 variants={fadeUp} id="mp-title"
                className="mt-4 text-[clamp(34px,5vw,60px)] font-bold leading-[1.04] text-[#2d56d7] tracking-[-0.035em]">
                Four ways in.<br />One bank file out.
              </motion.h2>
            </div>
            <motion.p variants={fadeUp} className={`max-w-md text-[17px] leading-[1.6] ${MUTED}`}>
              Purchase orders, requests, expenses and reimbursements each follow their own path, then merge into a
              single payment file. Reconcile the debit once and everything updates to Paid.
            </motion.p>
          </motion.div>

          {/* flow picker */}
          <div className="mt-16">
            <FlowTabs active={active} onChange={setActive} />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={flow.key} id="flow-panel" role="tabpanel" aria-labelledby={`flow-tab-${flow.key}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <p className={`text-[14px] ${MUTED}`}>{flow.grid}</p>
                  <CopyCode label="Ref" value={flow.format} />
                </div>
                <div className="mt-10"><Stepper flow={flow} /></div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* merge */}
          <div className="mt-14"><Merge active={active} /></div>

          {/* stages */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            className={`mt-4 grid gap-10 border-t pt-2 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-[#e5e8f0] dark:lg:divide-[#1f2638] ${HAIR}`}>
            <FileStage />
            <DrStage />
            <ResultStage />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}