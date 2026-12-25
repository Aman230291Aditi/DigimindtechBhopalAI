"use client";
/**
 * AccessForm: single-file component (the right-hand section).
 * Needs: react, motion (npm i motion), Tailwind CSS.
 *
 * Props
 *  - onSubmit(values): optional async handler. Throw an Error to show its message.
 *    Without it the form simulates a 1.2 s request.
 *  - privacyHref: link for the privacy policy line.
 */
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useAnimationControls, type Variants } from "motion/react";
import Button from "./Button";

/* ---------- types ---------- */
export interface FormValues {
  first: string; last: string; company: string; email: string;
  country: string; industry: string; size: string; useCase: string;
  marketing: boolean;
}
type FieldName = Exclude<keyof FormValues, "marketing">;
type Errors = Partial<Record<FieldName, string>>;

interface FieldProps {
  name: FieldName;
  value: string;
  onChange: (name: FieldName, value: string) => void;
  onBlur: (name: FieldName) => void;
  error?: string;
  shake: number;
}
export interface AccessFormProps {
  onSubmit?: (values: FormValues) => Promise<void> | void;
  privacyHref?: string;
}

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
   Dropdown options (edit freely)
   ==================================================================== */
// dropdown options and static copy: edit freely
const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore", "Australia", "Canada", "Germany", "Other"];
const INDUSTRIES = ["Manufacturing", "Retail and distribution", "Healthcare", "Construction", "Logistics", "Education", "Professional services", "Other"];
const SIZES = ["1–50", "51–200", "201–1,000", "1,001–5,000", "5,000+"];

/* ====================================================================
   Validation
   ==================================================================== */
const EMPTY_VALUES: FormValues = {
  first: "", last: "", company: "", email: "",
  country: "", industry: "", size: "", useCase: "", marketing: false,
};

/** returns { fieldName: "message" } (empty object when valid) */
function validate(v: FormValues): Errors {
  const e: Errors = {};
  if (!v.first.trim()) e.first = "Enter your first name";
  if (!v.last.trim()) e.last = "Enter your last name";
  if (!v.company.trim()) e.company = "Enter your company name";
  if (!v.email.trim()) e.email = "Enter your business email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Enter a valid email address";
  if (!v.country) e.country = "Select your country or region";
  if (!v.industry) e.industry = "Select your industry";
  if (!v.size) e.size = "Select your company size";
  return e;
}

/* ====================================================================
   Shared input styles
   ==================================================================== */
// shared input / select styling
const controlBase =
  "peer h-[54px] w-full rounded-[4px] border bg-white px-3.5 pt-[18px] text-[15px] text-[#1a1a1a] outline-none transition-[border-color,box-shadow] " +
  "dark:bg-[#0b1020] dark:text-[#eef1fb] focus:border-[#2d56d7] focus:ring-1 focus:ring-[#2d56d7] dark:focus:border-[#7b99f5] dark:focus:ring-[#7b99f5]";

const borderFor = (error?: string) =>
  error ? "border-red-500" : "border-neutral-400 dark:border-[#3a4478]";

/* ====================================================================
   Field components
   ==================================================================== */
/** error message that slides open and closed */
function ErrorText({ id, error }: { id?: string; error?: string }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden pt-1.5 text-[13px] font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** label that glides up when the field is focused or filled */
function FloatingLabel({ htmlFor, floated, error, children }: { htmlFor: string; floated: boolean; error?: string; children: ReactNode }) {
  return (
    <motion.label
      htmlFor={htmlFor}
      initial={false}
      animate={{ y: floated ? -11 : 0, scale: floated ? 0.78 : 1 }}
      transition={{ duration: 0.2, ease }}
      style={{ originX: 0 }}
      className={`pointer-events-none absolute left-3.5 top-0 flex h-[54px] items-center text-[15px] ${
        error ? "text-red-600 dark:text-red-400" : "text-neutral-600 dark:text-[#a9b3d6]"
      }`}
    >
      {children}
    </motion.label>
  );
}

/** wraps a control and plays a quick shake whenever `shake` increments */
function Shaker({ shake, children }: { shake: number; children: ReactNode }) {
  const controls = useAnimationControls();
  useEffect(() => {
    if (shake) controls.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } });
  }, [shake, controls]);
  return <motion.div animate={controls}>{children}</motion.div>;
}

function TextField({
  name, label, type = "text", autoComplete,
  value, onChange, onBlur, error, shake,
}: FieldProps & { label: string; type?: string; autoComplete?: string }) {
  const [focus, setFocus] = useState(false);
  const id = `erp-${name}`;

  return (
    <motion.div variants={rise}>
      <Shaker shake={shake}>
        <div className="relative">
          <input
            id={id} name={name} type={type} value={value} autoComplete={autoComplete}
            aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
            onChange={(e) => onChange(name, e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => { setFocus(false); onBlur(name); }}
            className={`${controlBase} ${borderFor(error)}`}
          />
          <FloatingLabel htmlFor={id} floated={focus || value !== ""} error={error}>
            {label}
          </FloatingLabel>
        </div>
      </Shaker>
      <ErrorText id={`${id}-err`} error={error} />
    </motion.div>
  );
}

function SelectField({
  name, label, options,
  value, onChange, onBlur, error, shake,
}: FieldProps & { label: string; options: readonly string[] }) {
  const [focus, setFocus] = useState(false);
  const id = `erp-${name}`;

  return (
    <motion.div variants={rise}>
      <Shaker shake={shake}>
        <div className="relative">
          <select
            id={id} name={name} value={value}
            aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
            onChange={(e) => onChange(name, e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => { setFocus(false); onBlur(name); }}
            className={`${controlBase} cursor-pointer appearance-none pr-10 ${borderFor(error)}`}
          >
            <option value="" />
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <FloatingLabel htmlFor={id} floated={focus || value !== ""} error={error}>
            {label}
          </FloatingLabel>
          <motion.svg
            aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
            strokeLinecap="round" strokeLinejoin="round"
            animate={{ rotate: focus ? 180 : 0 }} transition={{ duration: 0.25, ease }}
            className="pointer-events-none absolute right-3.5 top-[19px] size-4 text-neutral-600 dark:text-[#a9b3d6]"
          >
            <path d="M6 9l6 6 6-6" />
          </motion.svg>
        </div>
      </Shaker>
      <ErrorText id={`${id}-err`} error={error} />
    </motion.div>
  );
}

/** custom checkbox: pops and draws its tick */
function Checkbox({ id = "erp-marketing", checked, onChange, children }: { id?: string; checked: boolean; onChange: (checked: boolean) => void; children: ReactNode }) {
  return (
    <motion.label
      variants={rise} htmlFor={id}
      className="flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-neutral-800 dark:text-[#cfd6ee]"
    >
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input id={id} type="checkbox" checked={checked}
          onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <motion.span
          initial={false}
          animate={{ backgroundColor: checked ? "#2d56d7" : "rgba(0,0,0,0)", scale: checked ? [1, 1.18, 1] : 1 }}
          transition={{ duration: 0.25 }}
          className={`grid size-[18px] place-items-center rounded-[3px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#2d56d7] peer-focus-visible:ring-offset-2 ${
            checked ? "border-[#2d56d7]" : "border-neutral-500 dark:border-[#6a76a8]"
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden>
            <motion.path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#fff" strokeWidth={3.2}
              strokeLinecap="round" strokeLinejoin="round" initial={false}
              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
              transition={{ duration: 0.25, ease }} />
          </svg>
        </motion.span>
      </span>
      <span>{children}</span>
    </motion.label>
  );
}



/* ====================================================================
   Success message
   ==================================================================== */
function SuccessMessage({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease }}
      className="flex min-h-[520px] flex-col items-center justify-center text-center"
    >
      <svg viewBox="0 0 80 80" fill="none" stroke="#2d56d7" strokeWidth={3} strokeLinecap="round"
        strokeLinejoin="round" className="mb-8 size-20" aria-hidden>
        <motion.circle cx="40" cy="40" r="35" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease }} />
        <motion.path d="M24 41l11 11 21-23" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease, delay: 0.6 }} />
      </svg>
      <motion.h3 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5, ease }} className="text-3xl font-normal tracking-tight">
        Thanks{name ? `, ${name}` : ""}.
      </motion.h3>
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5, ease }}
        className="mt-3 max-w-sm text-neutral-600 dark:text-[#a9b3d6]">
        We’ve received your request. Our team will get back to you within one business day.
      </motion.p>
      <motion.button type="button" onClick={onReset} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1 }} whileHover={{ y: -1 }}
        className="mt-8 text-sm font-medium text-[#2d56d7] underline underline-offset-4 dark:text-[#7b99f5]">
        Submit another request
      </motion.button>
    </motion.div>
  );
}

/* ====================================================================
   Form
   ==================================================================== */
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * SECTION 2 (right): the white card with the whole form inside it.
 *
 * Props
 *  - onSubmit(values): optional async handler. Throw an Error to show its message.
 *    Without it the form simulates a 1.2 s request.
 *  - privacyHref: link for the privacy policy line.
 */
export default function AccessForm({ onSubmit, privacyHref = "/privacy" }: AccessFormProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [shakes, setShakes] = useState<Partial<Record<FieldName, number>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [serverError, setServerError] = useState("");

  const allErrors = validate(values);
  const errorFor = (n: FieldName) => (submitted || touched[n] ? allErrors[n] : undefined);

  const set = <K extends keyof FormValues>(n: K, v: FormValues[K]) => setValues((s) => ({ ...s, [n]: v }));
  const blur = (n: FieldName) => setTouched((t) => ({ ...t, [n]: true }));
  const field = (name: FieldName): FieldProps => ({
    name, value: values[name], onChange: set, onBlur: blur,
    error: errorFor(name), shake: shakes[name] || 0,
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    setSubmitted(true);
    setServerError("");

    const bad = Object.keys(validate(values)) as FieldName[];
    if (bad.length) {
      setShakes((s) => { const n: Partial<Record<FieldName, number>> = { ...s }; bad.forEach((k) => (n[k] = (n[k] || 0) + 1)); return n; });
      document.getElementById(`erp-${bad[0]}`)?.focus();
      return;
    }

    setStatus("loading");
    try {
      await (onSubmit ? onSubmit(values) : sleep(1200));
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  }

  function reset() {
    setValues(EMPTY_VALUES); setTouched({}); setSubmitted(false); setShakes({}); setStatus("idle");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease, delay: 0.1 }}
      className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_rgba(23,43,107,0.08)] sm:p-10 lg:p-14 dark:bg-[#121a38]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <SuccessMessage key="ok" name={values.first.trim()} onReset={reset} />
        ) : (
          <motion.form
            key="form" noValidate onSubmit={handleSubmit}
            variants={container} initial="hidden" animate="show"
            exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
            className="grid gap-[18px]"
          >
            <div className="grid gap-[18px] sm:grid-cols-2">
              <TextField {...field("first")} label="First name" autoComplete="given-name" />
              <TextField {...field("last")} label="Last name" autoComplete="family-name" />
            </div>
            <TextField {...field("company")} label="Company" autoComplete="organization" />
            <TextField {...field("email")} label="Business email" type="email" autoComplete="email" />
            <SelectField {...field("country")} label="Country/Region" options={COUNTRIES} />
            <SelectField {...field("industry")} label="Industry" options={INDUSTRIES} />
            <SelectField {...field("size")} label="Company size (no. of employees)" options={SIZES} />
            <TextField {...field("useCase")} label="Which ERP modules do you plan to use?" />

            <Checkbox checked={values.marketing} onChange={(c) => set("marketing", c)}>
              Yes, I would like to receive personalized marketing emails about our products, updates, and
              events, which use tracking technologies to personalize their content and frequency.
            </Checkbox>

            <motion.p variants={rise} className="text-[13px] text-neutral-700 dark:text-[#a9b3d6]">
              Please refer to our{" "}
              <a href={privacyHref} className="underline underline-offset-2 hover:text-[#2d56d7]">Privacy Policy</a>{" "}
              for details.
            </motion.p>

            <ErrorText id="erp-server-err" error={serverError} />

            <motion.div variants={rise}>
               <Button href="/" label="Request Access" />
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
