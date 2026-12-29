"use client";

import { useEffect, useRef, useState } from "react";

const CONTACT = "mailto:hello@example.com"; // replace with your real address

// Add files to /public and put their paths here, e.g. "/fintech/payments.jpg"
const IMAGES: Record<string, string> = {};

const TOKENS = `
:root{--main:#2d56d7;--dot:#06a5e7;--cta:#12e408;--ink:#1c1d22;--muted:#5b6070;
--paper:#fff;--tint:#f2f5fd;--night:#1b1b1d;--deep:color-mix(in srgb,#2d56d7 40%,#000)}
html,body{overflow-x:clip}
.ft :focus-visible{outline:3px solid var(--dot);outline-offset:3px}
`;

const services = [
  ["Payment Gateways", "UPI, cards and net banking."],
  ["Digital Onboarding", "Paperless KYC journeys."],
  ["Lending Platforms", "From application to repayment."],
  ["Wallet Apps", "Balances, transfers and history."],
];

const wide = [
  { name: "Banking Software", text: "Secure tools for daily operations.", points: ["Account management", "Reconciliation"] },
  { name: "Risk and Compliance", text: "Records you can trace and review.", points: ["Fraud alerts", "Audit trails"] },
];

const focus = [
  ["Payments", "Move money reliably", "Payment flows with clear status tracking, retries, refunds and settlement reports."],
  ["Lending", "Simplify the loan journey", "Online applications, document checks, approval workflows and repayment schedules."],
  ["Insurance", "Manage policies and claims", "Policy issue, renewal reminders and claim tracking in one system."],
  ["Wealth", "Show investors the full picture", "Portfolio views, transaction history and downloadable statements."],
  ["Analytics", "Turn transactions into insight", "Dashboards for volumes, failures, collections and unusual activity."],
];

const strengths = [
  ["Security by Design", "Encryption, role-based access and activity logs from the start."],
  ["API Integration", "Connections to banks, payment providers and KYC services."],
  ["Scalable Cloud", "Infrastructure that can grow with your transaction volume."],
  ["Ongoing Support", "Monitoring, updates and fixes after launch."],
];

const stack = [
  ["Web apps", "React, Next.js, TypeScript"],
  ["Mobile apps", "Flutter, React Native"],
  ["Backend", "Java, Node.js, .NET"],
  ["Data", "PostgreSQL, Redis, Kafka"],
  ["Cloud", "AWS, Azure, Docker, Kubernetes"],
  ["Security", "OAuth 2.0, TLS, AES-256"],
];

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
        const y = (x: number) =>
          h * 0.55 + Math.sin(x / 210 + time / 2200 + i * 0.22) * (50 + i * 5) + (i - 7) * 11;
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

function Orbits() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const color = (n: string) => css.getPropertyValue(n).trim();
    const main = color("--main"), dot = color("--dot"), cta = color("--cta"), paper = color("--paper");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rings = [
      { size: 0.3, speed: 0.00022, coins: ["₹", "$"], fill: main },
      { size: 0.39, speed: -0.00016, coins: ["€", "£", "¥"], fill: dot },
      { size: 0.48, speed: 0.00012, coins: ["₹", "%", "$"], fill: main },
    ];
    let tiltX = 0, tiltY = 0, frame = 0;

    const draw = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      rings.forEach((ring, i) => {
        const cx = w / 2 + tiltX * (i + 1) * 12;
        const cy = h / 2 + tiltY * (i + 1) * 8;
        const rx = w * ring.size;
        const ry = h * (0.24 + i * 0.09);
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = ring.fill;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.08, 0, Math.PI * 2);
        ctx.stroke();
        ring.coins.forEach((symbol, j) => {
          const t = time * ring.speed + (j / ring.coins.length) * Math.PI * 2 + i;
          const px = Math.cos(t) * rx;
          const py = Math.sin(t) * ry;
          const x = cx + px * Math.cos(-0.08) - py * Math.sin(-0.08);
          const y = cy + px * Math.sin(-0.08) + py * Math.cos(-0.08);
          const depth = (Math.sin(t) + 1) / 2; // 0 is far, 1 is near
          const r = (w < 640 ? 10 : 15) + depth * 11;
          ctx.globalAlpha = (0.35 + depth * 0.65) * (w < 640 ? 0.45 : 1);
          ctx.shadowColor = ring.fill;
          ctx.shadowBlur = 24;
          ctx.fillStyle = j === 0 && i === 1 ? cta : ring.fill;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = paper;
          ctx.font = `700 ${r}px system-ui, sans-serif`;
          ctx.fillText(symbol, x, y);
        });
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      tiltX = (e.clientX - box.left) / box.width - 0.5;
      tiltY = (e.clientY - box.top) / box.height - 0.5;
    };

    if (!still) host.addEventListener("pointermove", move);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}

function Media({ id, className }: { id: string; className: string }) {
  return IMAGES[id] ? (
    <img src={IMAGES[id]} alt={id} className={`${className} rounded-lg object-cover`} />
  ) : (
    <div aria-hidden="true" className={`${className} grid place-items-center overflow-hidden rounded-lg bg-[var(--tint)]`}>
      <div className="h-16 w-24 -rotate-12 rounded-xl bg-[var(--main)] shadow-xl" />
    </div>
  );
}

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "text-3xl font-bold tracking-tight sm:text-4xl";
const cta = "inline-block rounded-full bg-[var(--cta)] px-6 py-3 text-sm font-semibold text-[var(--ink)]";
const card = "rounded-lg bg-[var(--paper)] p-4 text-[var(--ink)]";

export default function FintechPageV3() {
  const [active, setActive] = useState(0);
  const [tab, title, body] = focus[active];

  return (
    <main className="ft bg-[var(--paper)] font-sans text-[var(--ink)]">
      <style>{TOKENS}</style>

      {/* Hero */}
      <section className="relative isolate grid min-h-[600px] items-center bg-[var(--deep)] py-24 text-center text-[var(--paper)]">
        <Orbits />
        <div className={wrap}>
          <p className="text-sm text-[var(--dot)]">Industries / Fintech</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Building secure fintech for modern finance
          </h1>
          <p className="mx-auto mt-5 max-w-md opacity-80">
            Digimind Technology designs and develops digital financial products.
          </p>
          <a href={CONTACT} className={`${cta} mt-8`}>Talk to our team</a>
        </div>
      </section>

      {/* Services: 4 cards + 2 wide cards */}
      <section className="relative isolate bg-[var(--night)] py-20 text-[var(--paper)]">
        <Waves color="--paper" />
        <div className={wrap}>
          <h2 className={h2}>Our fintech services</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([name, text]) => (
              <article key={name} className={card}>
                <Media id={name} className="h-32 w-full" />
                <h3 className="mt-4 font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {wide.map((s) => (
              <article key={s.name} className={`${card} grid gap-5 sm:grid-cols-2`}>
                <Media id={s.name} className="h-44 w-full" />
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
          <div className="rounded-xl bg-[var(--tint)] p-6 sm:p-10">
            <h2 className={h2}>What we can build for you</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {focus.map(([name], i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-5 py-2.5 text-sm ${i === active ? "bg-[var(--main)] text-[var(--paper)]" : "bg-[var(--paper)]"}`}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className={card}><Media id={tab} className="h-64 w-full" /></div>
              <div aria-live="polite" className={`${card} !p-6`}>
                <div aria-hidden="true" className="flex gap-1.5">
                  {["--main", "--dot", "--cta"].map((c) => (
                    <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: `var(${c})` }} />
                  ))}
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-[var(--muted)]">{body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features + visual */}
      <section className="relative isolate bg-[var(--night)] py-20 text-[var(--paper)]">
        <Waves color="--paper" />
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]`}>
          <div>
            <h2 className={h2}>Build finance products people trust</h2>
            <div className="mt-10 grid gap-10 border-t border-[var(--muted)] pt-10 sm:grid-cols-2">
              {strengths.map(([name, text]) => (
                <div key={name}>
                  <span aria-hidden="true" className="block h-9 w-9 rounded-full border-8 border-[var(--main)] bg-[var(--paper)]" />
                  <h3 className="mt-4 font-semibold">{name}</h3>
                  <p className="mt-2 text-sm opacity-75">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={card}><Media id="Mobile banking" className="h-full min-h-80 w-full" /></div>
        </div>
      </section>

      {/* Technology grid */}
      <section className="bg-[var(--tint)] py-20">
        <div className={wrap}>
          <h2 className={h2}>Technology we use in fintech</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map(([name, list]) => (
              <div key={name} className={`${card} !p-7`}>
                <h3 className="text-xl font-bold">{name}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{list}</p>
              </div>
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