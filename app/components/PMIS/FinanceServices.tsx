
const Check = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    className="shrink-0 text-[var(--color-primary-green)]"
  >
    <path
      d="m5 12 4 4L19 6"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Arrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const checklist = [
  "Compare planned and actual progress.",
  "Identify activities ahead of or behind schedule.",
  "Monitor progress variance.",
  "Track completed, ongoing, and pending activities.",
  "Support better project performance evaluation.",
];

const legend = [
  { label: "Approved", color: "#06a5e7", value: "11%" },
  { label: "Pending", color: "#12e408", value: "24%" },
  { label: "Under review", color: "#A5DDF2", value: "26%" },
  { label: "Rejected", color: "#DDF5D9", value: "39%" },
];

const features = [
  {
    title: "Define predecessor and successor activities",
  },
  {
    title: "Support Finish-to-Start (FS), Start-to-Start (SS), Finish-to-Finish (FF), and Start-to-Finish (SF) relationships",
  },
  {
    title: "Configure lag and lead time.",
  },
  {
    title: "Automatically schedule activities based on defined dependencies.",
  },
  {
    title: "Visualize project activities through a PMIS-style timeline.",
  },
];

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`group relative overflow-hidden card relative overflow-hidden rounded-[4px] border border-[var(--line)] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(45,86,215,.18)] ${className}`}
  >
    {children}
  </div>
);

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

// Project Flow Chart
const MoneyFlowChart = () => (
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

      <circle cx="175" cy="60" r="5" fill="var(--color-primary-blue)" />
      <circle cx="255" cy="95" r="5" fill="var(--color-primary-green)" />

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
);

// Plan vs Actual Chart
const PlanVsActual = () => {
  const tasks = [
    { name: "Planning", planned: 100, actual: 100 },
    { name: "Development", planned: 100, actual: 75 },
    { name: "Testing", planned: 100, actual: 50 },
    { name: "Deployment", planned: 100, actual: 30 },
  ];

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-7">
      <div className="mb-7">
        <h4 className="text-lg font-bold text-slate-800">
          Plan vs Actual
        </h4>
        <p className="mt-1 text-sm text-slate-400">
          Project schedule and progress tracking
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-5 text-xs text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-sky-100" />
          Planned
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[var(--color-primary-blue)]" />
          Actual
        </span>
      </div>

      <div className="space-y-7">
        {tasks.map((task) => (
          <div key={task.name}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                {task.name}
              </span>
              <span className="text-sm font-bold text-[var(--color-primary-blue)]">
                {task.actual}%
              </span>
            </div>

            <div className="space-y-2">
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-sky-100"
                  style={{ width: `${task.planned}%` }}
                />
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[var(--color-primary-blue)] transition-all duration-700"
                  style={{ width: `${task.actual}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-3 rounded-[4px] bg-green-50 p-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary-green)]/15">
          <Check />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-800">
            Project tracking in progress
          </p>
          <p className="text-xs text-slate-500">
            Monitor execution and identify delays.
          </p>
        </div>
      </div>
    </div>
  );
};

// Budget Donut Chart
const BudgetDonut = () => {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full -rotate-90"
        role="img"
        aria-label="Budget distribution chart"
      >
        {legend.map((item) => {
          const value = Number.parseInt(item.value, 10);
          const length = (value / 100) * circumference;

          const circle = (
            <circle
              key={item.label}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth="13"
              strokeDasharray={`${Math.max(0, length - 2)} ${circumference - length + 2}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );

          offset += length;
          return circle;
        })}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold text-slate-900">
          100%
        </span>
        <span className="text-xs text-slate-400">
          Budget status
        </span>
      </div>
    </div>
  );
};

export default function FinanceServices() {
  return (
    <section className="">


   

      <div >

     

        {/* Feature Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">

        

          {/* Critical Path */}
          <Card className="lg:col-span-4">
            <div className="mb-5 flex h-12 w-12 items-center justify-center">
             
            </div>

            <CardTitle>
              Critical Path Analysis
            </CardTitle>

            <CardDescription>
              Critical Path Analysis helps project managers understand
              which tasks require close attention and where delays may
              affect project delivery.
            </CardDescription>

            <CheckList
              items={[
                "Calculate activity float.",
                "Highlight tasks that can impact the project completion date.",
              ]}
            />

            <div className="mt-8 rounded-[4px] bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Project Focus
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-700">
                  Critical activities
                </span>
                <span className="text-xl font-extrabold text-[var(--color-primary-blue)]">
                  85%
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[85%] rounded-full bg-[var(--color-primary-blue)]" />
              </div>
            </div>
          </Card>

          {/* Milestone & Budget */}
          <Card className="lg:col-span-8 bg-[var(--c1)]">
            <div className="grid items-center gap-8 md:grid-cols-2 ">
              <div>
             

                <CardTitle>
                  Milestone Management
                </CardTitle>

                <CardDescription>
                  Manage important project milestones to maintain visibility
                  over key stages and deadlines. Track significant project
                  events and monitor progress against important targets.
                </CardDescription>

                <CheckList
                  items={[
                    "Create and manage project milestones.",
                    "Track milestone dates and completion status.",
                    "Configure default milestone rules.",
                    "Maintain consistency in project planning and milestone tracking.",
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-7">
                <h4 className="mb-6 text-lg font-bold text-slate-800">
                  Create & Track Budgeting
                </h4>

                <div className="flex flex-wrap items-center justify-center gap-6">
                  <BudgetDonut />

                  <div className="space-y-4">
                    {legend.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3"
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            {item.label}
                          </p>
                          <p className="text-sm font-bold text-slate-800">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Plan vs Actual */}
          <Card className="lg:col-span-8 ">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[4px] text-2xl">
               
                </div>

                <CardTitle>
                  Plan vs. Actual Analysis
                </CardTitle>

                <CardDescription>
                  Gain clear insights into project performance by comparing
                  the approved baseline with actual execution. Identify
                  delays, progress variations, and activities that require
                  corrective action.
                </CardDescription>

                <CheckList items={checklist} />
              </div>

              <PlanVsActual />
            </div>
          </Card>

          {/* Baseline Management */}
          <Card className="lg:col-span-4 bg-[var(--c2)]">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[4px] text-2xl">
            
            </div>

            <CardTitle>
              Baseline Management & Plan Locking
            </CardTitle>

            <CardDescription>
              Create an approved project baseline to establish a reference
              schedule for monitoring project execution. Once the plan is
              reviewed and finalized, it can be locked to maintain schedule
              control.
            </CardDescription>

            <CheckList
              items={[
                "Create and manage project baselines.",
                "Maintain approved project schedules.",
                "Lock finalized project plans.",
                "Support authorized unlocking when schedule changes are required.",
                "Use the baseline as a reference for Plan vs. Actual analysis.",
              ]}
            />
          </Card>

        </div>

   

      </div>
    </section>
  );
}
