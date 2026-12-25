"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import FinanceHero from "./FinanceHero";
import FinanceServices from "./FinanceServices";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
}: {
  as?: "div" | "section" | "article";
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref as never}
      style={{ ["--d" as string]: `${delay}ms` }}
      className={`${className} ${seen ? "in rv-in" : "rv"}`}
    >
      {children}
    </Tag>
  );
}

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M3 8.5l3.2 3L13 4.5"
      stroke="#12e408"
      strokeWidth="2.4"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const btn =
  "inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--card)] px-[18px] py-2.5 text-[13px] font-semibold text-[var(--p)] no-underline transition hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(45,86,215,.28)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--s)]";
const btnFill = `${btn} !bg-[var(--p)] !border-[var(--p)] !text-white`;

/* ---------- data ---------- */

const features = [
  {
    t: "Risk register",
    d: "Log risks, score impact and assign owners with mitigation plans.",
    bg: "#2d56d7",
    o: ".12",
    icon: (
      <>
        <path
          d="M22 10L34 31H10z"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 18v6"
          stroke="#2d56d7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="27.5" r="1.6" fill="#12e408" />
      </>
    ),
  },
  {
    t: "Resource management",
    d: "Plan team capacity and avoid overbooked people.",
    bg: "#12e408",
    o: ".16",
    icon: (
      <>
        <circle
          cx="16"
          cy="17"
          r="4.5"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <circle
          cx="29"
          cy="19"
          r="3.5"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <path
          d="M8 33c0-5 4-8 8-8s8 3 8 8M26 26c4 0 8 2 8 7"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    t: "Document control",
    d: "Store drawings, contracts and reports with version history.",
    bg: "#2d56d7",
    o: ".12",
    icon: (
      <>
        <path
          d="M13 9h12l6 6v20H13z"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M18 22h8M18 28h8"
          stroke="#12e408"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    t: "Milestones & calendar",
    d: "Track key dates and get alerts before deadlines slip.",
    bg: "#12e408",
    o: ".16",
    icon: (
      <>
        <rect
          x="9"
          y="12"
          width="26"
          height="22"
          rx="4"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <path
          d="M9 19h26M16 8v6M28 8v6"
          stroke="#2d56d7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M16 27l4 3 8-8"
          stroke="#12e408"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    t: "Timesheets",
    d: "Capture hours against tasks and compare with estimates.",
    bg: "#2d56d7",
    o: ".12",
    icon: (
      <>
        <circle
          cx="22"
          cy="22"
          r="12"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <path
          d="M22 15v7l5 3"
          stroke="#12e408"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    t: "Approval workflows",
    d: "Route change requests and budgets to the right approvers.",
    bg: "#12e408",
    o: ".16",
    icon: (
      <>
        <circle cx="13" cy="22" r="4" fill="#2d56d7" />
        <circle
          cx="31"
          cy="12"
          r="4"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <circle
          cx="31"
          cy="32"
          r="4"
          fill="none"
          stroke="#2d56d7"
          strokeWidth="2.5"
        />
        <path d="M17 20l10-6M17 24l10 6" stroke="#2d56d7" strokeWidth="2.5" />
      </>
    ),
  },
];

const fields = [
  ["RT", "Project", "Riverside Tower"],
  ["ND", "Client", "Northwind Developers"],
  ["MR", "Architect", "Maya Rao Studio"],
  ["AB", "Contractor", "Apex Build Co."],
  ["AM", "Site engineer", "Arjun Mehta"],
  ["CS", "Inspector", "City Safety Board"],
];

const legend = [
  ["#2d56d7", "Completed 39%"],
  ["#12e408", "In progress 24%"],
  ["#a9b7ee", "Under review 26%"],
  ["#ff5a5a", "Blocked 11%"],
];

/* ---------- module visuals ---------- */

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

const modules = [
  {
    h: "Track every task on a kanban board",
    p: "Drag tasks from To do to Done and see who owns each one. Tag work by contractor, architect or site engineer so responsibility is clear.",
    li: [
      "Role tags on every task",
      "Work-in-progress limits",
      "Live updates for the whole team",
    ],
    v: <Kanban />,
  },
  {
    h: "Talk about the work where the work is",
    p: "Keep conversations next to the tasks they belong to. Architects, contractors and clients share updates, photos and decisions in one thread.",
    li: [
      "Channels for each project and trade",
      "Share photos and drawings",
      "Decisions saved to the project log",
    ],
    v: <Chat />,
  },
  {
    h: "Pin quick notes on the project board",
    p: "Capture reminders, site observations and open questions as color-coded notes. Turn any note into a task when it needs follow-up.",
    li: [
      "Color codes by role or topic",
      "Pin notes to a task or milestone",
      "Convert a note to a task in one click",
    ],
    v: <Notes />,
  },
  {
    h: "Plan with a PERT chart",
    p: "Map task dependencies, estimate durations and see the critical path. When one task slips, the chart shows what else moves.",
    li: [
      "Optimistic, likely and pessimistic estimates",
      "Critical path highlighted automatically",
      "Slack time shown for each task",
    ],
    v: <Pert />,
  },
  {
    h: "Ask AI to watch your project",
    p: "The AI assistant reads schedules, budgets and site updates, then flags risks early and suggests next steps. It also drafts your weekly report.",
    li: [
      "Delay and cost risk alerts",
      "Auto-written progress reports",
      "Suggestions you can accept or ignore",
    ],
    v: <AiWatch />,
  },
  {
    h: "Update the project by voice",
    p: "Speak on site instead of typing. Start a voice call with your architect and contractor, or give the AI a command and it updates tasks and notifies the team.",
    li: [
      "Voice calls with transcripts",
      "Hands-free task updates on site",
      "Commands like “move the pour to Friday”",
    ],
    v: <Voice />,
  },
];
const checklist = [
  "Compare planned and actual progress.",
  "Identify activities ahead of or behind schedule.",
  "Monitor progress variance.",
  "Track completed, ongoing, and pending activities.",
  "Support better project performance evaluation.",
];

const CardTitle = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
    {children}
  </h3>
);


const CardDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <p className="text-sm leading-7 text-slate-500 sm:text-base">
    {children}
  </p>
);


const CheckList = ({
  items,
}: {
  items: string[];
}) => (
  <ul className="mt-6 space-y-4">
    {items.map((item, index) => (
      <li
        key={index}
        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
      >
        <span className="mt-0.5">
          <Check />
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);


/* ---------- page ---------- */

export default function Pmis() {
  const card =
    "card relative overflow-hidden rounded-[4px] border border-[var(--line)] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(45,86,215,.18)]";
  const sectionHead =
    "text-[clamp(26px,4vw,34px)] font-extrabold tracking-tight mb-2";

  return (
    <div className="pmis min-h-screen overflow-x-hidden bg-[var(--bg)]  text-[15px] leading-relaxed text-[var(--ink)]">
      <Styles />
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
        <FinanceHero />

        {/* bento grid */}
        <main className="grid grid-cols-12 gap-5 my-5">
          <Reveal
            as="section"
            className={`${card} a col-span-12 grid items-center gap-5 bg-[var(--c1)] lg:col-span-8 lg:grid-cols-[1fr_1.25fr]`}
          >
            <div>
               <div className="grid items-center gap-8 ">
              <div>
              

                <CardTitle>
                  Project Planning & Task Management
                </CardTitle>

                <CardDescription>
                  Organize complex projects into structured activities using
                  a hierarchical Work Breakdown Structure (WBS). Create
                  parent and child tasks to divide large projects into
                  smaller, manageable activities.
                </CardDescription>

                <CheckList items={checklist} />
              </div>

   
            </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Project Flow
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Project performance overview
                  </p>
                </div>

                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[var(--color-primary-blue)]">
                  +24.8%
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary-blue)]" />
                  Planned
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary-green)]" />
                  Actual
                </span>
              </div>

              <svg
                viewBox="0 0 340 190"
                className="mt-4 w-full overflow-visible"
                role="img"
                aria-label="Project flow chart"
              >
                {[30, 65, 100, 135, 170].map((y) => (
                  <line
                    key={y}
                    x1="30"
                    x2="330"
                    y1={y}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="4 5"
                  />
                ))}

                <path
                  d="M30 135 C65 125 70 75 110 90 S155 110 175 60 S225 45 250 75 S295 35 330 25"
                  fill="none"
                  stroke="var(--color-primary-blue)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M30 155 C65 145 80 120 110 115 S155 85 180 105 S220 130 255 95 S300 85 330 65"
                  fill="none"
                  stroke="var(--color-primary-green)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <circle
                  cx="175"
                  cy="60"
                  r="5"
                  fill="var(--color-primary-blue)"
                />
                <circle
                  cx="255"
                  cy="95"
                  r="5"
                  fill="var(--color-primary-green)"
                />

                {["Mar", "Apr", "May", "Jun", "Jul"].map((month, i) => (
                  <text
                    key={month}
                    x={30 + i * 75}
                    y="187"
                    fill="#94A3B8"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    {month}
                  </text>
                ))}
              </svg>
            </div>
          </Reveal>

          <Reveal
            as="section"
            delay={90}
            className={`${card} b col-span-12 bg-[var(--c2)] md:col-span-6 lg:col-span-4`}
          >
            <svg
              className="mx-auto mb-[18px] block h-auto max-w-full drop-shadow-[0_10px_18px_rgba(45,86,215,.3)]"
              viewBox="0 0 240 150"
              role="img"
              aria-label="Project ID card for the Riverside Tower project"
            >
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2d56d7" />
                  <stop offset="1" stopColor="#4a73f0" />
                </linearGradient>
              </defs>
              <rect width="240" height="150" rx="14" fill="url(#g1)" />
              <path d="M150 0l60 0-50 150H100z" fill="#fff" opacity=".07" />
              <text x="18" y="30" fill="#fff" fontSize="15" fontWeight="800">
                PMIS
              </text>

              <svg
                x="188"
                y="16"
                width="24"
                height="24"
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

              <text
                x="18"
                y="84"
                fill="#fff"
                fontSize="17"
                fontWeight="700"
                letterSpacing="1"
              >
                PRJ 2045 · 0187
              </text>
              <text x="18" y="115" fill="#cdd8ff" fontSize="8">
                Project manager
              </text>
              <text x="18" y="128" fill="#fff" fontSize="10" fontWeight="600">
                John Carter
              </text>
              <text x="140" y="115" fill="#cdd8ff" fontSize="8">
                Deadline
              </text>
              <text x="140" y="128" fill="#fff" fontSize="10" fontWeight="600">
                12/26
              </text>
            </svg>
            <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Organize Your Portfolio
            </h3>
            <p className="mb-[18px] text-[13px] text-[var(--mut)]">
              Group projects by owner, status and deadline so nothing gets lost.
            </p>
            <a className={btn} href="#start">
              Get started ›
            </a>
          </Reveal>
        </main>
        <FinanceServices />

        {/* features */}
        <section className="mt-[72px]" id="features">
          <Reveal>
            <h2 className={sectionHead}>
              Everything your project office needs
            </h2>
          </Reveal>
          <p className="mb-7 max-w-[520px] text-[var(--mut)]">
            More PMIS tools that work together, so information is entered once
            and used everywhere.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal
                key={f.t}
                as="article"
                delay={(i % 3) * 90}
                className="f group rounded-[4px] border border-[var(--line)] bg-[var(--card)] p-[22px] transition duration-300 hover:-translate-y-[5px] hover:border-[var(--p)] hover:shadow-[0_16px_36px_rgba(45,86,215,.16)]"
              >
                <svg
                  className="mb-3.5 transition-transform duration-300 group-hover:-rotate-[8deg] group-hover:scale-110"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                >
                  <rect
                    width="44"
                    height="44"
                    rx="12"
                    fill={f.bg}
                    opacity={f.o}
                  />
                  {f.icon}
                </svg>
                <h4 className="mb-1 text-[15px] font-bold">{f.t}</h4>
                <p className="text-[13px] text-[var(--mut)]">{f.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* monitoring */}
        <section className="mt-[72px]" id="monitoring">
          <Reveal>
            <h2 className={sectionHead}>
              Monitor every project with your whole team
            </h2>
          </Reveal>
          <p className="mb-7 max-w-[520px] text-[var(--mut)]">
            Add the people involved in each project, then plan, discuss and
            track the work together.
          </p>
         

          <div className="grid gap-6">
            {modules.map((m, i) => (
              <Reveal
                key={m.h}
                as="article"
                className={`mod grid items-center gap-5 rounded-[4px] border border-[var(--line)] bg-[var(--card)] p-5 transition-shadow duration-300 hover:shadow-[0_20px_44px_rgba(45,86,215,.12)] sm:p-7 md:gap-9 ${i % 2 ? "md:grid-cols-[1.1fr_1fr]" : "md:grid-cols-[1fr_1.1fr]"}`}
              >
                <div>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight">
                    {m.h}
                  </h3>
                  <p className="mt-2.5 text-[var(--mut)]">{m.p}</p>
                  <ul className="mt-4 grid gap-2">
                    {m.li.map((t) => (
                      <li
                        key={t}
                        className="flex items-center gap-2 text-[13px] font-medium"
                      >
                        <span className="grid h-[18px] w-[18px] flex-none place-items-center rounded-full bg-[var(--s)] text-[11px] font-extrabold text-[#06260a]">
                          ✓
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`rounded-[4px] bg-[var(--c1)] p-4 ${i % 2 ? "md:-order-1" : ""}`}
                >
                  {m.v}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* cta */}
      </div>
    </div>
  );
}

/* ---------- theme variables, keyframes and SVG helpers (things Tailwind can't express inline) ---------- */

function Styles() {
  return (
    <style>{`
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
`}</style>
  );
}
