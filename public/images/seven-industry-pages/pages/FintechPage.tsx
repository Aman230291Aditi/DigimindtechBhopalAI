"use client";

import Button from "@/app/components/Button";
import LightPillar from "@/components/LightPillar";
import { useEffect, useRef, useState } from "react";

const CONTACT = "mailto:hello@example.com"; // replace with your real address

const TOKENS = `
:root{--main:#2d56d7;--dot:#06a5e7;--cta:#12e408;--ink:#1c1d22;--muted:#5b6070;
--paper:#fff;--tint:#f2f5fd;--night:#1b1b1d;--deep:color-mix(in srgb,#2d56d7 40%,#000)}
html,body{overflow-x:clip}
.ft :focus-visible{outline:3px solid var(--dot);outline-offset:3px}
`;

const services = [
  ["Payment Gateways", "Accept UPI, cards and net banking through one integration.", "gateways"],
  ["Digital Onboarding", "Paperless KYC journeys with document checks.", "onboarding"],
  ["Lending Platforms", "Manage loans from application to repayment.", "lending"],
  ["Wallet Apps", "Balances, transfers and history in one place.", "wallet"],
];

const wide = [
  { name: "Banking Software", image: "banking", text: "Secure tools for daily branch and back-office operations.", points: ["Account management", "Reconciliation", "Maker-checker approvals"] },
  { name: "Risk and Compliance", image: "risk", text: "Records your team can trace and review.", points: ["Fraud alerts", "Audit trails", "Regulatory reports"] },
];

const focus = [
  ["Payments", "Move money reliably", "Payment flows with clear status tracking, retries, refunds and settlement reports.", "payments"],
  ["Lending", "Simplify the loan journey", "Online applications, document checks, approval workflows and repayment schedules.", "loans"],
  ["Insurance", "Manage policies and claims", "Policy issue, renewal reminders and claim tracking in one system.", "insurance"],
  ["Wealth", "Show investors the full picture", "Portfolio views, transaction history and downloadable statements.", "wealth"],
  ["Analytics", "Turn transactions into insight", "Dashboards for volumes, failures, collections and unusual activity.", "analytics"],
];

const strengths = [
  ["Security by Design", "Encryption, role-based access and activity logs from the start."],
  ["API Integration", "Connections to banks, payment providers and KYC services."],
  ["Scalable Cloud", "Infrastructure that can grow with your transaction volume."],
  ["Ongoing Support", "Monitoring, updates and fixes after launch."],
];

const process = [
  ["Discover", "We map your users, rules and existing systems."],
  ["Design", "We prototype each journey for your team to review."],
  ["Build and test", "We release in stages, with security and load testing."],
  ["Launch and support", "We monitor the live product and keep improving it."],
];

const stack = [
  ["Web apps", "React, Next.js, TypeScript"],
  ["Mobile apps", "Flutter, React Native"],
  ["Backend", "Java, Node.js, .NET"],
  ["Data", "PostgreSQL, Redis, Kafka"],
  ["Cloud", "AWS, Azure, Docker, Kubernetes"],
  ["Security", "OAuth 2.0, TLS, AES-256"],
];

const faqs = [
  ["Can you work with our existing banking system?", "Yes. We start by reviewing its APIs and data, then plan the integration around them."],
  ["How do you protect customer data?", "We encrypt data, limit access by role and keep activity logs."],
  ["How long does a project take?", "It depends on scope and integrations. We share a phased plan after discovery."],
  ["Do you support the product after launch?", "Yes, with monitoring, updates and fixes."],
];

const wrap = "relative z-10 mx-auto max-w-6xl px-6";
const heading = "mx-auto mt-6 min-w-0 max-w-3xl break-words text-5xl font-bold leading-none md:text-6xl";
const para = "mx-auto mt-6 max-w-2xl text-lg leading-8 opacity-80";
const cta = "inline-block rounded-full bg-[var(--cta)] px-6 py-3 text-sm font-semibold text-[var(--ink)]";
const card = "rounded-lg bg-[var(--paper)] p-4 text-[var(--ink)]";

function Title({ title, text }: { title: string; text: string }) {
  return (
    <header className="text-center">
      <h2 className={heading}>{title}</h2>
      <p className={para}>{text}</p>
    </header>
  );
}

function Waves({ color }: { color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const stroke = css.getPropertyValue(color).trim();
    const dot = css.getPropertyValue("--dot").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) {
        const y = (x: number) => h * 0.55 + Math.sin(x / 210 + time / 2200 + i * 0.22) * (50 + i * 5) + (i - 7) * 11;
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = stroke;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) ctx.lineTo(x, y(x));
        ctx.stroke();
        if (i % 3 === 0) {
          const x = (time / 25 + i * 137) % (w || 1);
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = dot;
          ctx.beginPath();
          ctx.arc(x, y(x), 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [color]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}

function Media({ id, alt, className }: { id: string; alt: string; className: string }) {
  return <img src={`/images/fintech/${id}.webp`} alt={alt} width={1200} height={800} loading="lazy" className={`${className} rounded-lg object-cover`} />;
}

export default function FintechPageV3() {
  const [active, setActive] = useState(0);
  const [, title, body, image] = focus[active];

  return (
    <main className="ft bg-[var(--paper)] text-[var(--ink)]">
      <style>{TOKENS}</style>

      {/* Hero */}
      <section className="relative isolate grid min-h-[600px] items-center bg-[var(--deep)] py-24 text-center text-[var(--paper)]">
        <LightPillar topColor="#2d56d7" bottomColor="#12e408" intensity={0.7} glowAmount={0.002} bloom={0.45}
          pillarWidth={6.3} pillarHeight={0.15} pillarRotation={90} rotationSpeed={0.55} interactive clickPulse intro
          quality="high" mixBlendMode="lighten" twist={0.4} detail={4} flow={1} noiseIntensity={0.35} fade={0} lightMode={false} />
        <div className={wrap}>
          <p className="text-sm text-white">Industries / Fintech</p>
          <h1 className={heading}>Building secure fintech for modern finance</h1>
          <p className={para}>Digimind Technology designs and develops digital financial products for payments, lending, insurance and wealth.</p>
          <div className="mt-8">
            <Button href="/contact" label="Talk to our team" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative isolate bg-[var(--night)] py-20 text-[var(--paper)]">
        <div className={wrap}>
          <Title title="Our fintech services" text="Products your customers use and the tools your team runs them with." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([name, text, id]) => (
              <article key={name} className={card}>
                <Media id={id} alt={`${name} illustration`} className="h-32 w-full" />
                <h3 className="mt-4 font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {wide.map((s) => (
              <article key={s.name} className={`${card} grid gap-5 sm:grid-cols-2`}>
                <Media id={s.image} alt={`${s.name} illustration`} className="h-full min-h-44 w-full" />
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{s.text}</p>
                  <ul className="mt-4 list-inside list-disc space-y-2 text-sm marker:text-[var(--main)]">
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialization tabs */}
      <section className="py-20">
        <div className={wrap}>
          <Title title="What we can build for you" text="Choose an area to see what the product can cover." />
          <div className="mt-10 rounded-xl bg-[var(--tint)] p-6 sm:p-10">
            <div className="flex flex-wrap justify-center gap-3">
              {focus.map(([name], i) => (
                <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
                  className={`rounded-full px-5 py-2.5 text-sm ${i === active ? "bg-[var(--main)] text-[var(--paper)]" : "bg-[var(--paper)]"}`}>
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className={card}>
                <Media id={image} alt={`${title} illustration`} className="h-64 w-full" />
              </div>
              <div aria-live="polite" className={`${card} !p-6`}>
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-8 text-[var(--muted)]">{body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative isolate bg-[var(--night)] py-20 text-[var(--paper)]">
        <Waves color="--paper" />
        <div className={wrap}>
          <Title title="Build finance products people trust" text="Security, integration and support are planned from the first day." />
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="grid gap-10 border-t border-[var(--muted)] pt-10 sm:grid-cols-2">
              {strengths.map(([name, text]) => (
                <div key={name}>
                  <span aria-hidden="true" className="block h-9 w-9 rounded-full border-8 border-[var(--main)] bg-[var(--paper)]" />
                  <h3 className="mt-4 font-semibold">{name}</h3>
                  <p className="mt-2 text-sm opacity-75">{text}</p>
                </div>
              ))}
            </div>
            <div className={card}>
              <Media id="mobile" alt="Mobile banking illustration" className="h-full min-h-80 w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className={wrap}>
          <Title title="How we work" text="Four stages, with your team reviewing progress at each one." />
          <ol className="mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([name, text], i) => (
              <li key={name} className="rounded-lg bg-[var(--tint)] p-6">
                <span className="text-4xl font-bold text-[var(--main)]">{i + 1}</span>
                <h3 className="mt-4 font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-[var(--tint)] py-20">
        <div className={wrap}>
          <Title title="Technology we use in fintech" text="We choose the stack to suit your product and your existing systems." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map(([name, list]) => (
              <div key={name} className={`${card} !p-7`}>
                <h3 className="text-xl font-bold">{name}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{list}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className={wrap}>
          <Title title="Common questions" text="What finance teams usually ask before starting." />
          <div className="mx-auto mt-10 max-w-3xl">
            {faqs.map(([q, a]) => (
              <details key={q} className="border-b border-[var(--tint)] py-5">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-3 text-[var(--muted)]">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-14 text-center">
            <a href={CONTACT} className={cta}>Start your fintech project</a>
          </div>
        </div>
      </section>
    </main>
  );
}
