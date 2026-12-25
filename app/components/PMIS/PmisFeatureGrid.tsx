import React from "react";

/* ------------------------------------------------------------------ */
/* PMIS (Project Management Information System) key-feature grid.      */
/* Zero dependencies. Every tile has a motion icon that loops gently   */
/* on its own and speeds up on hover / keyboard focus.                 */
/* Honors prefers-reduced-motion (icons render in their final state).  */
/* ------------------------------------------------------------------ */

const C = {
  bg: "#f0f0f0",
  sky: "#bde6f8",
  steel: "#9fc3d6",
  coral: "#fc9068",
  lime: "#c6ef44",
  citron: "#dff562",
  sage: "#abc2ab",
};

/* ---------- motion icons (black shapes, animated with CSS) ---------- */

/** Scheduling & Gantt: bars grow in sequence */
const IconGantt = () => (
  <svg viewBox="0 0 150 64" width="150" height="64" aria-hidden>
    {[[0, 76], [22, 64], [50, 52], [84, 66]].map(([x, w], i) => (
      <rect
        key={i}
        className="a k-grow"
        style={{ animationDelay: `${i * 160}ms` }}
        x={x}
        y={i * 17}
        width={w}
        height="11"
        rx="5.5"
      />
    ))}
  </svg>
);

/** Work breakdown structure: connectors draw, work packages pop in */
const IconWbs = () => (
  <svg viewBox="0 0 120 70" width="120" height="70" aria-hidden>
    <path
      className="a k-draw"
      d="M60 18 V34 M20 34 H100 M20 34 V48 M60 34 V48 M100 34 V48"
      fill="none"
      stroke="#000"
      strokeWidth="4"
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray="100"
    />
    <rect x="40" y="0" width="40" height="18" rx="5" />
    {[4, 44, 84].map((x, i) => (
      <rect
        key={x}
        className="a k-pop"
        style={{ animationDelay: `${300 + i * 140}ms`, transformOrigin: "50% 0%" }}
        x={x}
        y="48"
        width="32"
        height="20"
        rx="5"
      />
    ))}
  </svg>
);

/** Resource planning: people bob in turn */
const IconPeople = () => (
  <svg viewBox="0 0 124 60" width="124" height="60" aria-hidden>
    {[20, 62, 104].map((x, i) => (
      <g
        key={x}
        className="a k-bob"
        style={{ animationDelay: `${i * 220}ms` }}
      >
        <circle cx={x} cy="14" r="10" />
        <path d={`M${x - 17} 60 A17 26 0 0 1 ${x + 17} 60 Z`} />
      </g>
    ))}
  </svg>
);

/** Budgeting: cost blocks stack up */
const IconBudget = () => (
  <svg viewBox="0 0 70 62" width="70" height="62" aria-hidden>
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        className="a k-drop"
        style={{ animationDelay: `${i * 260}ms` }}
        x={i % 2 ? 6 : 0}
        y={50 - i * 16}
        width={i % 2 ? 58 : 66}
        height="12"
        rx="6"
      />
    ))}
  </svg>
);

/** Task workflow: checks draw one after another */
const IconTasks = () => (
  <svg viewBox="0 0 110 62" width="110" height="62" aria-hidden>
    {[70, 52, 62].map((w, i) => (
      <g key={i} transform={`translate(0 ${i * 21})`}>
        <rect width="20" height="20" rx="5" />
        <path
          className="a k-check"
          style={{ animationDelay: `${i * 520}ms` }}
          d="M5 10.5 L9 14.5 L15.5 6"
          fill="none"
          stroke="var(--tile)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray="100"
        />
        <rect x="30" y="6" width={w} height="8" rx="4" />
      </g>
    ))}
  </svg>
);

/** Timesheets: clock hands sweep */
const IconClock = () => (
  <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden>
    <circle cx="36" cy="36" r="29" fill="none" stroke="#000" strokeWidth="9" />
    <g
      className="a k-spin"
      style={{ transformBox: "view-box", transformOrigin: "36px 36px" }}
    >
      <path d="M36 36 V16" stroke="#000" strokeWidth="6" strokeLinecap="round" />
    </g>
    <g
      className="a k-spin slow"
      style={{ transformBox: "view-box", transformOrigin: "36px 36px" }}
    >
      <path d="M36 36 H50" stroke="#000" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

/** Document control: top page slides out and back */
const IconDocs = () => (
  <svg viewBox="0 0 80 72" width="80" height="72" aria-hidden>
    <rect x="22" y="0" width="52" height="62" rx="7" opacity=".3" />
    <rect x="11" y="5" width="52" height="62" rx="7" opacity=".55" />
    <g className="a k-page">
      <rect x="0" y="10" width="52" height="62" rx="7" />
      <rect x="9" y="24" width="34" height="5" rx="2.5" fill="var(--tile)" />
      <rect x="9" y="36" width="26" height="5" rx="2.5" fill="var(--tile)" />
      <rect x="9" y="48" width="30" height="5" rx="2.5" fill="var(--tile)" />
    </g>
  </svg>
);

/** Risk & issue log: warning pulses, mark blinks */
const IconRisk = () => (
  <svg viewBox="0 0 80 72" width="80" height="72" aria-hidden>
    <g className="a k-pulse" style={{ transformOrigin: "50% 80%" }}>
      <path
        d="M40 8 L72 64 H8 Z"
        stroke="#000"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <rect x="37" y="28" width="6" height="18" rx="3" fill="var(--tile)" />
      <circle className="a k-blink" cx="40" cy="54" r="3.6" fill="var(--tile)" />
    </g>
  </svg>
);

/** Cost & earned value: actual line draws against dashed plan */
const IconEvm = () => (
  <svg viewBox="0 0 132 64" width="132" height="64" aria-hidden>
    <path
      d="M4 58 L126 12"
      fill="none"
      stroke="#000"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="1 8"
    />
    <path
      className="a k-draw"
      d="M4 60 L30 46 L56 52 L84 30 L120 14"
      fill="none"
      stroke="#000"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={100}
      strokeDasharray="100"
    />
    <circle className="a k-pop late" cx="120" cy="14" r="8" />
  </svg>
);

/** Dashboards: donut fills, bars rise */
const IconDash = () => (
  <svg viewBox="0 0 116 64" width="116" height="64" aria-hidden>
    <g transform="rotate(-90 32 32)">
      <circle cx="32" cy="32" r="23" fill="none" stroke="#000" strokeWidth="12" opacity=".15" />
      <circle
        className="a k-donut"
        cx="32"
        cy="32"
        r="23"
        fill="none"
        stroke="#000"
        strokeWidth="12"
        pathLength={100}
        strokeDasharray="72 28"
      />
    </g>
    {[[72, 28], [87, 48], [102, 38]].map(([x, h], i) => (
      <rect
        key={x}
        className="a k-bar"
        style={{ animationDelay: `${i * 160}ms` }}
        x={x}
        y={64 - h}
        width="11"
        height={h}
        rx="3"
      />
    ))}
  </svg>
);

/* ---------- data ---------- */

type Tile = { title: string; desc: string; color: string; icon: React.ReactNode; href?: string };
type Section = { tag: string; heading: string; tiles: Tile[] };

const SECTIONS: Section[] = [
  {
    tag: "Plan",
    heading: "Define scope, time and money",
    tiles: [
      { title: "Scheduling & Gantt", desc: "Sequence tasks, dependencies and milestones.", color: C.sky, icon: <IconGantt /> },
      { title: "Work breakdown", desc: "Split scope into owned work packages.", color: C.steel, icon: <IconWbs /> },
      { title: "Resource planning", desc: "Match people to work and see capacity.", color: C.coral, icon: <IconPeople /> },
      { title: "Budgeting", desc: "Estimate costs and set the baseline.", color: C.lime, icon: <IconBudget /> },
    ],
  },
  {
    tag: "Execute",
    heading: "Keep every task moving",
    tiles: [
      { title: "Task workflow", desc: "Assign, update and approve work.", color: C.citron, icon: <IconTasks /> },
      { title: "Timesheets", desc: "Log hours against tasks and projects.", color: C.sage, icon: <IconClock /> },
      { title: "Document control", desc: "Versioned files with approvals.", color: C.steel, icon: <IconDocs /> },
    ],
  },
  {
    tag: "Control",
    heading: "Track progress, cost and risk",
    tiles: [
      { title: "Risk & issue log", desc: "Score risks and track mitigations.", color: C.coral, icon: <IconRisk /> },
      { title: "Cost & earned value", desc: "Plan vs actual, with CPI and SPI.", color: C.sky, icon: <IconEvm /> },
      { title: "Dashboards & reports", desc: "Portfolio status at a glance.", color: C.lime, icon: <IconDash /> },
    ],
  },
];

/* ---------- component ---------- */

export default function PmisFeatureGrid() {
  let n = 0; // running index for the entrance stagger
  return (
    <div className="fg-root">
      <style>{css}</style>
      {SECTIONS.map((s) => (
        <section className="fg-row" key={s.tag}>
          <div className="fg-label">
            <span className="fg-pill">{s.tag}</span>
            <h2>{s.heading}</h2>
          </div>
          <div className="fg-grid">
            {s.tiles.map((t) => (
              <a
                key={t.title}
                href={t.href ?? "#"}
                className="fg-tile"
                style={
                  { background: t.color, ["--tile" as string]: t.color, ["--i" as string]: n++ } as React.CSSProperties
                }
              >
                <span className="fg-text">
                  <span className="fg-title">{t.title}</span>
                  <span className="fg-desc">{t.desc}</span>
                </span>
                <span className="fg-icon">{t.icon}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ---------- styles ---------- */

const css = `
.fg-root{
  background:${C.bg};color:#000;min-height:100%;
  padding:clamp(20px,4vw,48px);
  font-family:"Instrument Sans","Helvetica Neue",Arial,sans-serif;
  display:flex;flex-direction:column;gap:20px;
}
.fg-row{display:grid;grid-template-columns:minmax(0,300px) minmax(0,660px);gap:24px;align-items:start}
.fg-label h2{margin:8px 0 0;font-size:16px;font-weight:500;line-height:1.3;max-width:11em}
.fg-pill{display:inline-block;border:1px solid #000;border-radius:999px;padding:1px 7px;font-size:9px;letter-spacing:.03em}
.fg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}

.fg-tile{
  position:relative;aspect-ratio:1/1;border-radius:10px;padding:11px;
  display:flex;flex-direction:column;justify-content:space-between;
  color:#000;text-decoration:none;overflow:hidden;--t:1;
  opacity:0;animation:fg-in .55s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:calc(var(--i) * 70ms);
  transition:transform .25s cubic-bezier(.2,.8,.2,1);
}
.fg-tile:hover,.fg-tile:focus-visible{transform:translateY(-3px);--t:.45}
.fg-tile:focus-visible{outline:2px solid #000;outline-offset:2px}
.fg-text{display:flex;flex-direction:column;gap:3px}
.fg-title{font-size:15px;font-weight:500;line-height:1.15}
.fg-desc{font-size:11px;line-height:1.3;opacity:.7;max-width:16em}
.fg-icon{display:flex;align-items:flex-end;margin:0 0 -2px -2px;min-height:0}
.fg-icon svg{fill:#000;overflow:visible;max-width:100%;height:auto}
@keyframes fg-in{from{opacity:0;transform:scale(.94) translateY(10px)}to{opacity:1;transform:none}}

/* ---- motion icon system ---- */
.a{
  transform-box:fill-box;transform-origin:center;
  animation-duration:calc(var(--d,2.8s) * var(--t,1));
  animation-iteration-count:infinite;
  animation-timing-function:ease-in-out;
  animation-fill-mode:both;
}
.k-grow{animation-name:k-grow;transform-origin:left center}
@keyframes k-grow{0%{transform:scaleX(0)}30%,80%{transform:scaleX(1)}100%{transform:scaleX(0)}}

.k-pop{animation-name:k-pop}
.k-pop.late{animation-delay:.9s}
@keyframes k-pop{0%,10%{transform:scale(0)}30%,85%{transform:scale(1)}100%{transform:scale(0)}}

.k-draw{animation-name:k-draw}
@keyframes k-draw{0%{stroke-dashoffset:100}45%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}

.k-bob{animation-name:k-bob;--d:1.8s}
@keyframes k-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}

.k-drop{animation-name:k-drop;--d:3s}
@keyframes k-drop{0%{transform:translateY(-26px);opacity:0}18%,78%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}

.k-check{animation-name:k-check;--d:3.4s}
@keyframes k-check{0%,8%{stroke-dashoffset:100}25%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}

.k-spin{animation-name:k-spin;animation-timing-function:linear;--d:3s}
.k-spin.slow{--d:18s}
@keyframes k-spin{to{transform:rotate(360deg)}}

.k-page{animation-name:k-page;--d:2.6s}
@keyframes k-page{0%,100%{transform:translate(0,0)}50%{transform:translate(14px,-8px)}}

.k-pulse{animation-name:k-pulse;--d:1.6s}
@keyframes k-pulse{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.1) rotate(-4deg)}60%{transform:scale(1.1) rotate(4deg)}}
.k-blink{animation-name:k-blink;--d:.8s}
@keyframes k-blink{0%,100%{opacity:1}50%{opacity:.15}}

.k-donut{animation-name:k-donut;--d:3.2s}
@keyframes k-donut{0%{stroke-dasharray:0 100}45%,85%{stroke-dasharray:72 28}100%{stroke-dasharray:0 100}}

.k-bar{animation-name:k-bar;transform-origin:bottom center;--d:2.2s}
@keyframes k-bar{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}

@media (max-width:760px){
  .fg-row{grid-template-columns:1fr}
  .fg-label h2{max-width:none}
}
@media (prefers-reduced-motion:reduce){
  .fg-tile{animation:none;opacity:1;transition:none}
  .fg-tile .a{animation:none!important}
  .fg-tile:hover{transform:none}
}
`;
