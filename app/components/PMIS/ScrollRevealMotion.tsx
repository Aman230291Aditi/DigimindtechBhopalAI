"use client";

import { useEffect, useRef, type ReactNode, type ComponentType } from "react";

type Item = {
  title: string;
  text: string;
  href: string;
  visual?: ComponentType; // React illustration component
  color: string; // background colour for the visual frame
};


function Kanban() {
  const card = (
    x: number,
    y: number,
    tag: string,
    tagFill: string,
    light: boolean,
    title: string,
    extra?: ReactNode,
  ) => (
    <g transform={`translate(${x} ${y})`}>
      <rect className="sv-card" width="90" height="52" rx="8" />
      <rect x="8" y="8" width="48" height="13" rx="6.5" fill={tagFill} />
      <text
        className={`${light ? "dk" : "w"} b s7`}
        x="32"
        y="17.5"
        textAnchor="middle"
      >
        {tag}
      </text>
      <text className="b" x="8" y="38">
        {title}
      </text>
      {extra}
    </g>
  );
  return (
    <svg
      className="sv"
      viewBox="0 0 340 214"
      role="img"
      aria-label="Kanban board with To do, In progress and Done columns"
    >
      <g className="sv-bg">
        <rect width="106" height="206" rx="12" />
        <rect x="117" width="106" height="206" rx="12" />
        <rect x="234" width="106" height="206" rx="12" />
      </g>
      <text className="b s10" x="10" y="21">
        To do
      </text>
      <text className="b s10" x="127" y="21">
        In progress
      </text>
      <text className="b s10" x="244" y="21">
        Done
      </text>
      <rect
        x="242"
        y="92"
        width="90"
        height="52"
        rx="8"
        fill="none"
        stroke="#2d56d7"
        strokeDasharray="4 4"
        opacity=".5"
      />
      {card(8, 32, "Architect", "#2d56d7", false, "Approve façade")}
      {card(8, 92, "Contractor", "#12e408", true, "Order rebar")}
      <g className="drag">
        {card(125, 32, "Contractor", "#12e408", true, "Pour slab L2")}
      </g>
      {card(125, 92, "Engineer", "#8b5cf6", false, "Site survey")}
      {card(
        242,
        32,
        "Architect",
        "#2d56d7",
        false,
        "Floor plan v3",
        <path
          d="M70 15l4 4 8-8"
          stroke="#0aa800"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />,
      )}
    </svg>
  );
}

function Chat() {
  return (
    <svg
      className="sv"
      viewBox="0 0 340 222"
      role="img"
      aria-label="Project chat between an architect, a contractor and the AI assistant"
    >
      <rect className="sv-card" width="340" height="222" rx="14" />
      <circle cx="18" cy="17" r="4" fill="#12e408" />
      <text className="b s10" x="28" y="20.5">
        Riverside Tower site chat
      </text>
      <rect className="sv-line" y="32" width="340" height="1" />
      <g className="msg" style={{ animationDelay: ".3s" }}>
        <circle cx="22" cy="56" r="10" fill="#2d56d7" />
        <text className="w b" x="22" y="59" textAnchor="middle">
          A
        </text>
        <rect className="sv-bg" x="38" y="40" width="170" height="36" rx="10" />
        <text x="48" y="55">
          Façade samples are approved.
        </text>
        <text className="m s7" x="48" y="68">
          Architect, 9:41
        </text>
      </g>
      <g className="msg" style={{ animationDelay: ".9s" }}>
        <rect x="110" y="84" width="190" height="36" rx="10" fill="#2d56d7" />
        <text className="w" x="120" y="99">
          Great. Pouring slab L2 on Thursday.
        </text>
        <text className="w s7" x="120" y="112" opacity=".8">
          Contractor, 9:43
        </text>
        <circle cx="318" cy="102" r="10" fill="#12e408" />
        <text className="dk b" x="318" y="105" textAnchor="middle">
          C
        </text>
      </g>
      <g className="msg" style={{ animationDelay: "1.5s" }}>
        <circle cx="22" cy="150" r="10" fill="#12e408" />
        <path
          d="M22 143l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z"
          fill="#06260a"
        />
        <rect
          className="sv-c1"
          x="38"
          y="128"
          width="240"
          height="48"
          rx="10"
          stroke="#12e408"
        />
        <text className="b" x="48" y="143">
          Rain expected Thursday.
        </text>
        <text x="48" y="156">
          Suggest moving the pour to Friday.
        </text>
        <text className="m s7" x="48" y="168">
          AI assistant
        </text>
      </g>
      <rect className="sv-bg" x="12" y="186" width="316" height="26" rx="13" />
      <text className="m" x="26" y="203">
        Message the team…
      </text>
      <circle cx="312" cy="199" r="9" fill="#2d56d7" />
      <path
        d="M308 199h8m-3-3l3 3-3 3"
        stroke="#fff"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Notes() {
  const notes: [number, number, number, string, string, string[], number][] = [
    [
      20,
      22,
      -4,
      "#ffe66d",
      "#ff5a5a",
      ["Call contractor", "about rebar", "delivery"],
      0,
    ],
    [
      128,
      14,
      3,
      "#b8f7b4",
      "#2d56d7",
      ["Architect to", "sign off the", "lobby design"],
      -1,
    ],
    [232, 26, -2, "#bcd0ff", "#ff5a5a", ["Permit renewal", "due 20 Jan"], -2],
    [
      54,
      116,
      2,
      "#ffc8d9",
      "#2d56d7",
      ["Inspector visit", "Friday, 10 am"],
      -1.5,
    ],
    [
      180,
      112,
      -3,
      "#ffd8a8",
      "#ff5a5a",
      ["Share weekly", "photos with", "the client"],
      -0.5,
    ],
  ];
  return (
    <svg
      className="sv"
      viewBox="0 0 340 214"
      role="img"
      aria-label="Board with colorful sticky notes"
    >
      <rect className="sv-bg" width="340" height="214" rx="14" />
      {notes.map(([x, y, r, fill, pin, lines, delay], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <g className="note" style={{ animationDelay: `${delay}s` }}>
            <rect
              x="3"
              y="4"
              width="92"
              height="80"
              rx="4"
              fill="#000"
              opacity=".12"
            />
            <rect width="92" height="80" rx="4" fill={fill} />
            <circle cx="46" cy="8" r="4" fill={pin} />
            {lines.map((l, j) => (
              <text
                key={j}
                className={`nt ${j === 0 ? "b" : ""}`}
                x="10"
                y={32 + j * 14}
              >
                {l}
              </text>
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

function Pert() {
  const node = (
    x: number,
    y: number,
    title: string,
    days: string,
    crit: boolean,
  ) => (
    <>
      <rect
        className={crit ? "" : "sv-card"}
        x={x}
        y={y}
        width="60"
        height="36"
        rx="9"
        fill={crit ? "#2d56d7" : undefined}
      />
      <text
        className={crit ? "w b" : "b"}
        x={x + 30}
        y={y + 16}
        textAnchor="middle"
      >
        {title}
      </text>
      <text
        className={crit ? "w s8" : "m s8"}
        x={x + 30}
        y={y + 28}
        textAnchor="middle"
      >
        {days}
      </text>
    </>
  );
  return (
    <svg
      className="sv"
      viewBox="0 0 350 214"
      role="img"
      aria-label="PERT chart with a highlighted critical path of 18 days"
    >
      <defs>
        <marker
          id="pah"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" fill="#12e408" />
        </marker>
        <marker
          id="pag"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" fill="#9aa1c4" />
        </marker>
      </defs>
      <circle cx="14" cy="20" r="4" fill="#12e408" />
      <text className="b s10" x="24" y="24">
        Critical path: 18 days
      </text>
      <g fill="none" strokeWidth="2.5">
        {["M70 110L105 56", "M165 56L197 110", "M257 110H284"].map((d) => (
          <path
            key={d}
            className="flow"
            d={d}
            stroke="#12e408"
            markerEnd="url(#pah)"
          />
        ))}
        <path
          d="M70 110L105 166M165 166L197 110"
          stroke="#9aa1c4"
          strokeWidth="1.5"
          markerEnd="url(#pag)"
        />
      </g>
      {node(10, 92, "Foundation", "5 days", true)}
      {node(105, 38, "Structure", "8 days", true)}
      {node(105, 148, "Electrical", "4 days", false)}
      <text className="m s7" x="135" y="198" textAnchor="middle">
        Slack: 4 days
      </text>
      {node(197, 92, "Finishing", "3 days", true)}
      {node(284, 92, "Handover", "2 days", true)}
    </svg>
  );
}

function AiWatch() {
  const pills: [number, number, string][] = [
    [26, 27, "Schedule"],
    [242, 27, "Budget"],
    [26, 103, "Risk"],
    [242, 103, "Reports"],
  ];
  const paths = [
    "M98 40L170 78",
    "M242 40L170 78",
    "M98 116L170 78",
    "M242 116L170 78",
  ];
  return (
    <svg
      className="sv"
      viewBox="0 0 340 220"
      role="img"
      aria-label="AI assistant connected to schedule, budget, risk and reports, showing an insight"
    >
      <defs>
        <linearGradient id="aig" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2d56d7" />
          <stop offset="1" stopColor="#12e408" />
        </linearGradient>
      </defs>
      <g
        className="flow"
        fill="none"
        stroke="#2d56d7"
        strokeWidth="1.5"
        opacity=".55"
      >
        <path d={paths.join("")} />
      </g>
      <g fill="#12e408">
        {paths.map((p, i) => (
          <circle key={p} r="3">
            <animateMotion
              dur={`${2.4 + i * 0.2}s`}
              repeatCount="indefinite"
              path={p}
            />
          </circle>
        ))}
      </g>
      <circle
        className="ring"
        cx="170"
        cy="78"
        r="30"
        fill="none"
        stroke="#12e408"
        strokeWidth="2"
      />
      <circle
        className="ring r2"
        cx="170"
        cy="78"
        r="30"
        fill="none"
        stroke="#12e408"
        strokeWidth="2"
      />
      <circle cx="170" cy="78" r="30" fill="#ffffff" />

      <svg
        x="145"
        y="60"
        width="40"
        height="40"
        version="1.2"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 300 297"
        className="w-20 h-20 "
      >
        <g id="Digimind_fav-removebg-preview">
          <path
            id="Path 0"
            className="s0"
            d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
          ></path>
          <path
            id="Path 1"
            className="s1"
            d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
          ></path>
        </g>
      </svg>
      {pills.map(([x, y, l]) => (
        <g key={l}>
          <rect
            className="sv-card"
            x={x}
            y={y}
            width="72"
            height="26"
            rx="13"
          />
          <text className="b" x={x + 36} y={y + 16} textAnchor="middle">
            {l}
          </text>
        </g>
      ))}
      <rect
        className="sv-card"
        x="20"
        y="158"
        width="300"
        height="52"
        rx="12"
      />
      <circle cx="44" cy="184" r="10" fill="url(#aig)" />
      <path
        d="M44 177l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z"
        fill="#fff"
      />
      <text className="b" x="64" y="178">
        Digimind AI insight
      </text>
      <text className="m" x="64" y="193">
        Slab pour may slip 2 days. Move crew to electrical.
      </text>
    </svg>
  );
}

function Voice() {
  const left = [
    [30, 45, 14],
    [46, 39, 26],
    [62, 33, 38],
    [78, 41, 22],
    [94, 37, 30],
    [110, 44, 16],
  ];
  const right = [
    [224, 44, 16],
    [240, 37, 30],
    [256, 41, 22],
    [272, 33, 38],
    [288, 39, 26],
    [304, 45, 14],
  ];
  return (
    <svg
      className="sv"
      viewBox="0 0 340 210"
      role="img"
      aria-label="Voice call with a live waveform, transcript and three participants"
    >
      <g className="wave">
        {left.map(([x, y, h]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width="6"
            height={h}
            rx="3"
            fill="#12e408"
          />
        ))}
        {right.map(([x, y, h]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width="6"
            height={h}
            rx="3"
            fill="#2d56d7"
          />
        ))}
      </g>
      <circle
        className="ring"
        cx="170"
        cy="52"
        r="28"
        fill="none"
        stroke="#2d56d7"
        strokeWidth="2"
      />
      <circle
        className="ring r2"
        cx="170"
        cy="52"
        r="28"
        fill="none"
        stroke="#2d56d7"
        strokeWidth="2"
      />
      <circle cx="170" cy="52" r="28" fill="#2d56d7" />
      <rect x="164" y="38" width="12" height="22" rx="6" fill="#fff" />
      <path
        d="M159 54a11 11 0 0 0 22 0M170 66v5"
        stroke="#fff"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <rect className="sv-card" x="20" y="96" width="300" height="46" rx="12" />
      <text className="m s7" x="34" y="111">
        You said
      </text>
      <text className="b" x="34" y="128">
        “Move the slab pour to Friday and tell the contractor.”
      </text>
      <text className="m s8" x="20" y="162">
        On the call
      </text>
      <circle cx="40" cy="186" r="14" fill="#2d56d7" />
      <text className="w b" x="40" y="189" textAnchor="middle">
        A
      </text>
      <circle
        className="ring"
        cx="80"
        cy="186"
        r="15"
        fill="none"
        stroke="#12e408"
        strokeWidth="2"
      />
      <circle cx="80" cy="186" r="14" fill="#12e408" />
      <text className="dk b" x="80" y="189" textAnchor="middle">
        C
      </text>
      <circle cx="120" cy="186" r="14" fill="#ffb020" />
      <text className="dk b" x="120" y="189" textAnchor="middle">
        N
      </text>
      <circle cx="300" cy="186" r="14" fill="#ff5a5a" />
      <rect x="292" y="184" width="16" height="4" rx="2" fill="#fff" />
    </svg>
  );
}

const ITEMS: Item[] = [
   {
    title: "Post Production",
    text: "Sound and picture teams working in one place.",
    href: "#",
    visual: AiWatch,
    color: "#F0EDFF",
  },
  {
    title: "Filming",
    text: "Stages and backlot locations for films, shows and commercials.",
    href: "#",
    visual: Voice,
    color: "#EAF4FF",
  },
  {
    title: "Production Services",
    text: "On-site departments that cover almost every need of a project.",
    href: "#",
    visual: Kanban,
    color: "#EFFBEA",
  },
  {
    title: "Post Production",
    text: "Sound and picture teams working in one place.",
    href: "#",
    visual: Chat,
    color: "#F0EDFF",
  },
 
  {
    title: "Production Offices",
    text: "Offices, bungalows and creative spaces to rent.",
    href: "#",
    visual: Notes,
    color: "#FFF0F5",
  },
  {
    title: "Food & Special Events",
    text: "Catering, theaters and open lawns for any gathering.",
    href: "#",
    visual: Pert,
    color: "#FFF4E5",
  },
];

const START_INSET = 50; // % inset of the small starting box. Bigger = smaller start.

const ease = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);

export default function ScrollRevealMotion({
  items = ITEMS,
}: {
  items?: Item[];
}) {
  const wrapRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const N = items.length;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;

    const update = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 0;
      const pos = p * (N - 1);

      frameRefs.current.forEach((frame, i) => {
        if (!frame) return;
        let t = i === 0 ? 1 : clamp(pos - (i - 1));
        if (reduce) t = t > 0.5 ? 1 : 0;
        const e = ease(t);
        const inset = (1 - e) * START_INSET;
        frame.style.clipPath = `inset(${inset}% ${inset}% ${inset}% ${inset}%)`;
        frame.style.visibility = i > 0 && t === 0 ? "hidden" : "visible";
      });

      const active = Math.round(pos);
      itemRefs.current.forEach((el, j) =>
        el?.classList.toggle("on", j === active),
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <>
      <style>{CSS}</style>
      <section className="sr-wrap pmis " ref={wrapRef}>
        <div className="sr-list">
          {items.map((it, i) => (
            <article
              key={it.title}
              className="sr-item"
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
            >
              <h2>{it.title}</h2>
              <p>{it.text}</p>
              <a href={it.href}>View</a>
            </article>
          ))}
        </div>

        <div>
          <div className="sr-stage">
            <div className="sr-box">
              {items.map((it, i) => (
                <div
                  key={it.title}
                  className="sr-frame"
                  style={{ zIndex: i + 1, background: it.color }}
                  ref={(el) => {
                    frameRefs.current[i] = el;
                  }}
                >
                  {it.visual && (
                    <div className="sr-visual" aria-label={`${it.title} illustration`}>
                      <it.visual />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const CSS = `

.pmis{--p:#2d56d7;--s:#12e408;--ink:#0d1330;--mut:#6b7191;--bg:#fff;--c1:#eef2ff;--c2:#f4f4f8;--c3:#f3f1ee;--card:#fff;--line:#e3e6f2;color-scheme:light}
@media (prefers-color-scheme:dark){.pmis{--ink:#f1f3ff;--mut:#a3a9c9;--bg:#0b1022;--c1:#131a3a;--c2:#141a2e;--c3:#171b2b;--card:#1b2240;--line:#2a3359;color-scheme:dark}}
.pmis::before{content:"";position:fixed;inset:-20% -10% auto -10%;height:75vh;z-index:-1;pointer-events:none;background:radial-gradient(40% 50% at 20% 30%,rgba(45,86,215,.24),transparent 70%),radial-gradient(35% 45% at 82% 18%,rgba(18,228,8,.17),transparent 70%);filter:blur(30px);animation:drift 14s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate3d(4%,6%,0) scale(1.12)}}
@supports (animation-timeline:scroll()){.pmis::after{content:"";position:fixed;left:0;right:0;top:0;height:3px;z-index:50;background:linear-gradient(90deg,var(--p),var(--s));transform-origin:0 50%;transform:scaleX(0);animation:prog linear both;animation-timeline:scroll(root)}@keyframes prog{to{transform:scaleX(1)}}}
@keyframes up{from{opacity:0;transform:translateY(24px)}}
.hero-in{animation:up .9s cubic-bezier(.2,.7,.2,1) both}
.spin-in{animation:spin-in 1s cubic-bezier(.3,1.4,.5,1) both}@keyframes spin-in{from{transform:rotate(-90deg) scale(.4);opacity:0}}
.ul{animation:ul 1.1s .6s cubic-bezier(.2,.7,.2,1) both}@keyframes ul{from{background-size:0 5px}}
.rv{opacity:0}.rv-in{opacity:1;animation:up .8s var(--d,0s) cubic-bezier(.2,.7,.2,1) backwards}
.glow{animation:drift 6s ease-in-out infinite alternate}
.cta{background:linear-gradient(120deg,#2d56d7,#1b3aa6,#2d56d7);background-size:200% 100%;animation:shift 9s linear infinite}@keyframes shift{to{background-position:200% 0}}
.pulse{animation:pulse 2.4s infinite}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(18,228,8,.55)}70%,100%{box-shadow:0 0 0 16px rgba(18,228,8,0)}}
/* card svg motion (starts when .in is set) */
.a.in .panel svg path[stroke-width="2.5"]{stroke-dasharray:700;animation:draw 1.8s .3s ease-out both}@keyframes draw{from{stroke-dashoffset:700}to{stroke-dashoffset:0}}
.b.in>svg{animation:float 5s 1s ease-in-out infinite}@keyframes float{50%{transform:translateY(-9px) rotate(-1.5deg)}}
.c.in .panel svg rect[fill]:nth-of-type(n+4){transform-box:fill-box;transform-origin:left;animation:grow 1s .4s cubic-bezier(.2,.7,.2,1) both}@keyframes grow{from{transform:scaleX(0)}}
.d.in .panel svg circle{animation:seg 1.2s .3s ease-out both}@keyframes seg{from{stroke-dasharray:0 100}}
/* module svg helpers */
.sv{display:block;width:100%;height:auto}.sv text{fill:var(--ink);font-size:9px}.sv .b{font-weight:700}.sv .m{fill:var(--mut)}.sv .w{fill:#fff}.sv .dk{fill:#06260a}.sv .nt{fill:#2a2400}.sv .s7{font-size:7px}.sv .s8{font-size:8px}.sv .s10{font-size:10px}
.sv-bg{fill:var(--c2)}.sv-c1{fill:var(--c1)}.sv-card{fill:var(--card);stroke:var(--line)}.sv-line{fill:var(--line)}
.flow{stroke-dasharray:6 5;animation:flow 1s linear infinite}@keyframes flow{to{stroke-dashoffset:-11}}
.ring{transform-box:fill-box;transform-origin:center;animation:ring 2.6s ease-out infinite}.ring.r2{animation-delay:1.3s}@keyframes ring{from{transform:scale(1);opacity:.7}to{transform:scale(1.7);opacity:0}}
.mod.in .drag{transform-box:fill-box;transform-origin:center;animation:dragc 5s 1.2s ease-in-out infinite}@keyframes dragc{0%,12%{transform:translate(0,0)}35%,70%{transform:translate(117px,60px) rotate(3deg)}92%,100%{transform:translate(0,0)}}
.mod.in .msg{animation:up .6s cubic-bezier(.2,.7,.2,1) backwards}
.mod.in .note{transform-box:fill-box;transform-origin:50% 0;animation:sway 4s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.mod.in .wave rect{transform-box:fill-box;transform-origin:center;animation:wave 1.1s ease-in-out infinite alternate}.wave rect:nth-child(2n){animation-delay:.15s!important}.wave rect:nth-child(3n){animation-delay:.3s!important}@keyframes wave{from{transform:scaleY(.3)}}
@media (prefers-reduced-motion:reduce){.pmis *,.pmis::before,.pmis::after{animation:none!important;transition:none!important}.rv{opacity:1}}
.sr-wrap{--sr-fg:#16140f;--sr-mute:#6b665c;--sr-bg:#f3f1ee;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:5vw;padding:0 5vw;max-width:1500px;margin:0 auto;background:var(--sr-bg);color:var(--sr-fg);font:17px/1.6}
@media (prefers-color-scheme:dark){.sr-wrap{--sr-fg:#f1eee8;--sr-mute:#9a958a;--sr-bg:#101010}}
.sr-wrap *{box-sizing:border-box}
.sr-item{min-height:100vh;display:flex;flex-direction:column;justify-content:center;max-width:44ch;opacity:.35;transition:opacity .4s}
.sr-item.on{opacity:1}
.sr-item h2{font-size:clamp(1.6rem,3vw,2.4rem);font-weight:400;margin:0 0 12px}
.sr-item p{margin:0 0 20px;color:var(--sr-mute)}
.sr-item a{color:var(--sr-fg);width:max-content;border-bottom:1px solid var(--sr-fg);text-decoration:none;padding-bottom:2px}
.sr-stage{position:sticky;top:0;height:100vh;display:flex;align-items:center}
.sr-box{position:relative;width:100%;aspect-ratio:4/3;max-height:80vh;overflow:hidden;}
.sr-frame{position:absolute;inset:0;display:flex;align-items:flex-end;padding:20px;color:#16140f;font-size:14px;will-change:clip-path;overflow:hidden}
.sr-frame span{background:rgba(0,0,0,.45);padding:4px 10px}
.sr-visual{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:clamp(12px,3vw,32px);background:transparent;color:#16140f;isolation:isolate}
.sr-visual::before{content:"";position:absolute;inset:8%;z-index:-1;border-radius:32px;background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.78),rgba(255,255,255,0) 72%);pointer-events:none}
.sr-visual>svg{display:block;width:100%;height:auto;max-height:100%;overflow:visible;filter:drop-shadow(0 12px 24px rgba(25,45,80,.06))}
.sr-visual .sv{width:100%;height:auto}
.sv-bg {
    fill: var(--c2);
}
@media (max-width:760px){
  .sr-wrap{grid-template-columns:1fr;gap:0;padding:0 20px}
  .sr-stage{height:48vh;z-index:2;background:var(--sr-bg);padding-top:12px;align-items:flex-start}
  .sr-box{max-height:44vh}
  .sr-list{margin-top:-48vh;position:relative;z-index:1}
  .sr-item{justify-content:flex-end;padding-bottom:12vh}
}
`;
