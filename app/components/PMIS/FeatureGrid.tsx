import React from "react";

/* ------------------------------------------------------------------ */
/* Animated feature grid — zero dependencies, React + TSX only.        */
/* Entrance: tiles scale in once, staggered. Hover/focus: each tile's  */
/* black shape plays its own animation. Honors prefers-reduced-motion. */
/* ------------------------------------------------------------------ */

const COLORS = {
  bg: "#f0f0f0",
  ink: "#000",
  sky: "#bde6f8",
  steel: "#9fc3d6",
  coral: "#fc9068",
  lime: "#c6ef44",
  citron: "#dff562",
  sage: "#abc2ab",
};

/* ---------- shapes ---------- */

const Clients = () => (
  <svg viewBox="0 0 164 56" width="164" height="56" aria-hidden>
    {[[4, 6], [32, 20], [70, 17], [102, 13], [132, 12]].map(([cx, rx], i) => (
      <ellipse
        key={i}
        className="s-ell"
        style={{ animationDelay: `${i * 70}ms` }}
        cx={cx}
        cy={28}
        rx={rx}
        ry={28}
      />
    ))}
  </svg>
);

const Asterisk = () => (
  <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden>
    <g className="s-spin-slow" style={{ transformOrigin: "36px 36px" }}>
      {[20, 80, 140].map((r) => (
        <rect key={r} x="30" y="2" width="13" height="68" transform={`rotate(${r} 36 36)`} />
      ))}
    </g>
  </svg>
);

const Arch = () => (
  <svg viewBox="0 0 116 58" width="116" height="58" aria-hidden>
    <path
      className="s-arch"
      d="M0 58 A58 58 0 0 1 116 58 L70 58 A12 12 0 0 0 46 58 Z"
    />
  </svg>
);

const Portal = () => (
  <svg viewBox="0 0 130 50" width="130" height="50" aria-hidden>
    {[0, 1, 2].map((i) => (
      <rect
        key={i}
        className="s-slide"
        style={{ animationDelay: `${i * 90}ms` }}
        x={i * 38}
        y={3}
        width={i === 2 ? 40 : 56}
        height={44}
        rx={22}
        stroke={COLORS.lime}
        strokeWidth={5}
      />
    ))}
  </svg>
);

const Recording = () => (
  <svg viewBox="0 0 40 10" width="40" height="10" aria-hidden>
    <rect className="s-dash" x="0" y="0" width="40" height="10" />
  </svg>
);

const Loopsii = () => (
  <svg viewBox="0 0 112 56" width="112" height="56" aria-hidden>
    <rect width="112" height="56" rx="28" />
    <circle className="s-eye" cx="28" cy="28" r="20" fill={COLORS.steel} />
    <circle
      className="s-eye"
      style={{ animationDelay: "60ms" }}
      cx="84"
      cy="28"
      r="20"
      fill={COLORS.steel}
    />
  </svg>
);

const Pinwheel = () => (
  <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden>
    <g className="s-spin" style={{ transformOrigin: "40px 40px" }}>
      {[0, 90, 180, 270].map((r) => (
        <path
          key={r}
          d="M44 36 L44 2 A34 34 0 0 1 78 36 Z"
          transform={`rotate(${r} 40 40)`}
        />
      ))}
    </g>
  </svg>
);

const Timer = () => (
  <svg viewBox="0 0 76 76" width="76" height="76" aria-hidden>
    <g className="s-spin" style={{ transformOrigin: "38px 38px" }}>
      <circle
        cx="38"
        cy="38"
        r="28"
        fill="none"
        stroke="#000"
        strokeWidth="18"
        strokeDasharray="72 20"
        transform="rotate(-20 38 38)"
      />
    </g>
  </svg>
);

const Gantt = () => (
  <svg viewBox="0 0 156 40" width="156" height="40" aria-hidden>
    {Array.from({ length: 11 }).map((_, i) => (
      <rect
        key={i}
        className="s-bar"
        style={{ animationDelay: `${i * 45}ms` }}
        x={i * 14}
        y="0"
        width="7"
        height="40"
      />
    ))}
  </svg>
);

const Wave = () => {
  const bars: [number, number][] = [
    [18, 8], [30, 26], [52, 40], [36, 26], [20, 10], [12, 4],
  ];
  return (
    <svg viewBox="0 0 90 52" width="90" height="52" aria-hidden>
      {bars.map(([h, x], i) => (
        <rect
          key={i}
          className="s-voice"
          style={{ animationDelay: `${i * 80}ms` }}
          x={i * 15}
          y={(52 - h) / 2}
          width={i > 3 ? 10 : 9}
          height={h}
          rx={i > 3 ? 5 : 4.5}
        />
      ))}
    </svg>
  );
};

/* ---------- data ---------- */

type Tile = {
  title: string;
  color: string;
  shape: React.ReactNode;
  href?: string;
  /** align shape: default bottom-left */
  shapeAlign?: "left" | "right";
};

type Section = { tag: string; heading: string; tiles: Tile[] };

const SECTIONS: Section[] = [
  {
    tag: "Negotiation",
    heading: "Turn a conversation into a project",
    tiles: [
      { title: "Clients & projects", color: COLORS.sky, shape: <Clients /> },
      { title: "Proposal builder", color: COLORS.steel, shape: <Asterisk /> },
      { title: "Agreements", color: COLORS.coral, shape: <Arch /> },
      { title: "Client portal", color: COLORS.lime, shape: <Portal /> },
    ],
  },
  {
    tag: "Working",
    heading: "Keep every project moving",
    tiles: [
      { title: "Screen recordings", color: COLORS.citron, shape: <Recording />, shapeAlign: "right" },
      { title: "Ask Loopsii", color: COLORS.steel, shape: <Loopsii /> },
      { title: "AI Meeting Assistant", color: COLORS.sage, shape: <Pinwheel /> },
      { title: "Time tracking", color: COLORS.sky, shape: <Timer /> },
      { title: "Gantt timeline & milestones", color: COLORS.coral, shape: <Gantt /> },
      { title: "Dictation", color: COLORS.lime, shape: <Wave /> },
    ],
  },
];

/* ---------- component ---------- */

export default function FeatureGrid() {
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
                style={{ background: t.color, ["--i" as string]: n++ } as React.CSSProperties}
              >
                <span className="fg-title">{t.title}</span>
                <span className={`fg-shape ${t.shapeAlign === "right" ? "is-right" : ""}`}>
                  {t.shape}
                </span>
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
  background:${COLORS.bg};color:#000;min-height:100%;
  padding:clamp(20px,4vw,48px);
  font-family:"Instrument Sans","Helvetica Neue",Arial,sans-serif;
  display:flex;flex-direction:column;gap:20px;
}
.fg-row{display:grid;grid-template-columns:minmax(0,300px) minmax(0,640px);gap:24px;align-items:start}
.fg-label h2{margin:8px 0 0;font-size:16px;font-weight:500;line-height:1.3;max-width:11em}
.fg-pill{
  display:inline-block;border:1px solid #000;border-radius:999px;
  padding:1px 7px;font-size:8px;letter-spacing:.04em;text-transform:uppercase;
}
.fg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}

.fg-tile{
  position:relative;aspect-ratio:1/1;border-radius:10px;padding:10px;
  display:flex;flex-direction:column;justify-content:space-between;
  color:#000;text-decoration:none;overflow:hidden;
  opacity:0;animation:fg-in .55s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:calc(var(--i) * 70ms);
  transition:transform .25s cubic-bezier(.2,.8,.2,1);
}
.fg-tile:hover,.fg-tile:focus-visible{transform:translateY(-3px)}
.fg-tile:focus-visible{outline:2px solid #000;outline-offset:2px}
.fg-title{font-size:15px;font-weight:500;line-height:1.15;max-width:9em}
.fg-shape{display:flex;align-items:flex-end;justify-content:flex-start;margin:0 0 -2px -2px}
.fg-shape.is-right{justify-content:center;padding:0 0 28% 30%}
.fg-shape svg{fill:#000;overflow:visible;max-width:100%;height:auto}

@keyframes fg-in{from{opacity:0;transform:scale(.94) translateY(10px)}to{opacity:1;transform:none}}

/* --- per-shape hover animations (only run while tile is hovered/focused) --- */
.s-ell,.s-bar,.s-voice,.s-slide,.s-eye,.s-dash,.s-arch{transform-box:fill-box;transform-origin:center}
.s-bar{transform-origin:bottom}

.fg-tile:hover .s-ell,.fg-tile:focus-visible .s-ell{animation:k-ell .9s ease-in-out infinite}
@keyframes k-ell{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.45)}}

.fg-tile:hover .s-spin-slow,.fg-tile:focus-visible .s-spin-slow{animation:k-spin 3s linear infinite}
.fg-tile:hover .s-spin,.fg-tile:focus-visible .s-spin{animation:k-spin 1.6s cubic-bezier(.6,0,.3,1) infinite}
@keyframes k-spin{to{transform:rotate(360deg)}}

.fg-tile:hover .s-arch,.fg-tile:focus-visible .s-arch{transform-origin:50% 100%;animation:k-arch 1s ease-in-out infinite}
@keyframes k-arch{0%,100%{transform:rotate(0) scale(1)}50%{transform:rotate(-12deg) scale(1.08)}}

.fg-tile:hover .s-slide,.fg-tile:focus-visible .s-slide{animation:k-slide 1.1s ease-in-out infinite}
@keyframes k-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(-10px)}}

.fg-tile:hover .s-dash,.fg-tile:focus-visible .s-dash{animation:k-dash 1.2s ease-in-out infinite}
@keyframes k-dash{0%,100%{transform:scaleX(1);opacity:1}50%{transform:scaleX(.3);opacity:.35}}

.fg-tile:hover .s-eye,.fg-tile:focus-visible .s-eye{animation:k-eye 1.4s ease-in-out infinite}
@keyframes k-eye{0%,100%{transform:translateX(0)}30%{transform:translateX(5px)}70%{transform:translateX(-5px)}}

.fg-tile:hover .s-bar,.fg-tile:focus-visible .s-bar{animation:k-bar .9s ease-in-out infinite}
@keyframes k-bar{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.35)}}

.fg-tile:hover .s-voice,.fg-tile:focus-visible .s-voice{animation:k-voice .7s ease-in-out infinite}
@keyframes k-voice{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.4)}}

@media (max-width:720px){
  .fg-row{grid-template-columns:1fr}
  .fg-label h2{max-width:none}
}
@media (prefers-reduced-motion:reduce){
  .fg-tile{animation:none;opacity:1;transition:none}
  .fg-tile *{animation:none!important}
  .fg-tile:hover{transform:none}
}
`;
