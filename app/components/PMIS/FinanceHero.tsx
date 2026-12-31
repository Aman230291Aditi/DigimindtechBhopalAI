import Button from "../Button";
import { motion, AnimatePresence, Variants } from "framer-motion";
const FinanceHero = () => {
  const chartBars = [35, 55, 42, 70, 48, 85, 58, 72, 45, 90, 62, 78];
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
  return (
    <div>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <div className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-2">
            Manage Your Project Easier at
            <br />
            <motion.h2
              initial="hidden"
              animate="visible"
              custom={1}
              variants={textVariants}
              className="text-3xl md:text-3xl  lg:text-4xl font-bold text-gray-900"
            >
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
                Digimind PMIS
              </motion.span>
            </motion.h2>
          </div>

          <p className="text-sm leading-7 font-medium md:text-md text-gray-800">
            Digimind – PMIS is a comprehensive project planning and monitoring
            solution designed to simplify the management of large-scale and
            complex projects. It enables organizations to break down projects
            into manageable activities, establish task dependencies, define
            schedules, track milestones, and monitor actual progress against
            approved plans.
          </p>

          <p className="text-base font-semibold leading-7 text-slate-800 md:text-lg">
            From initial planning and schedule preparation to execution tracking
            and final completion, Digimind – PMIS helps teams stay organized,
            manage timelines, and make informed project decisions.
          </p>

          <Button href="#get-started" label="More Videos" />
        </div>

        {/* RIGHT DASHBOARD VISUAL */}
        <div className="w-full">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            {/* PROJECT PROGRESS */}
            <div className="col-span-8 overflow-hidden rounded-[4px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 412 414"
                className="h-auto w-full"
              >
                <rect width="412" height="414" rx="14" fill="#F8FAFC" />

                <text
                  x="30"
                  y="45"
                  fontSize="22"
                  fontWeight="bold"
                  fill="#1E293B"
                >
                  Project Progress
                </text>

                <text x="30" y="70" fontSize="15" fill="#64748B">
                  Overall task completion
                </text>

                <circle
                  cx="206"
                  cy="190"
                  r="95"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="22"
                />

                <circle
                  cx="206"
                  cy="190"
                  r="95"
                  fill="none"
                  stroke="#2d56d7"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeDasharray="418 597"
                  transform="rotate(-90 206 190)"
                />

                <text
                  x="206"
                  y="184"
                  fontSize="44"
                  fontWeight="bold"
                  textAnchor="middle"
                  fill="#0F172A"
                >
                  70%
                </text>

                <text
                  x="206"
                  y="211"
                  fontSize="17"
                  textAnchor="middle"
                  fill="#64748B"
                >
                  Completed
                </text>

                <rect
                  x="70"
                  y="320"
                  width="272"
                  height="48"
                  rx="12"
                  fill="#ECFDF5"
                />

                <circle cx="100" cy="344" r="7" fill="#12e408" />

                <text
                  x="118"
                  y="350"
                  fontSize="17"
                  fontWeight="bold"
                  fill="#166534"
                >
                  Project on track
                </text>
              </svg>
            </div>

            {/* MILESTONES AND RESOURCES */}
            <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
              {/* MILESTONES */}
              <div className="overflow-hidden rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 185 195"
                  className="h-auto w-full"
                >
                  <rect width="185" height="195" rx="14" fill="#F8FAFC" />

                  <text
                    x="15"
                    y="24"
                    fontSize="15"
                    fontWeight="bold"
                    fill="#1E293B"
                  >
                    Milestones
                  </text>

                  <text x="15" y="41" fontSize="11" fill="#64748B">
                    Key project checkpoints
                  </text>

                  <line
                    x1="29"
                    y1="62"
                    x2="29"
                    y2="165"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />

                  <circle cx="29" cy="69" r="7" fill="#12e408" />
                  <circle cx="29" cy="101" r="7" fill="#12e408" />
                  <circle cx="29" cy="133" r="7" fill="#2d56d7" />
                  <circle cx="29" cy="165" r="7" fill="#CBD5E1" />

                  <g>
                    <text
                      x="44"
                      y="67"
                      fontSize="10"
                      fontWeight="bold"
                      fill="#334155"
                    >
                      Planning
                    </text>
                    <text x="44" y="78" fontSize="8" fill="#64748B">
                      Completed
                    </text>

                    <text
                      x="44"
                      y="99"
                      fontSize="10"
                      fontWeight="bold"
                      fill="#334155"
                    >
                      Design
                    </text>
                    <text x="44" y="110" fontSize="8" fill="#64748B">
                      Completed
                    </text>

                    <text
                      x="44"
                      y="131"
                      fontSize="10"
                      fontWeight="bold"
                      fill="#334155"
                    >
                      Execution
                    </text>
                    <text x="44" y="142" fontSize="8" fill="#2d56d7">
                      In progress
                    </text>

                    <text
                      x="44"
                      y="163"
                      fontSize="10"
                      fontWeight="bold"
                      fill="#334155"
                    >
                      Launch
                    </text>
                    <text x="44" y="174" fontSize="8" fill="#64748B">
                      Upcoming
                    </text>
                  </g>

                  <path
                    d="M118 69l4 4 8-9"
                    stroke="#12e408"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M118 101l4 4 8-9"
                    stroke="#12e408"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* RESOURCES */}
              <div className="overflow-hidden rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 185 195"
                  className="h-auto w-full"
                >
                  <rect width="185" height="195" rx="14" fill="#F8FAFC" />

                  <text
                    x="15"
                    y="24"
                    fontSize="15"
                    fontWeight="bold"
                    fill="#1E293B"
                  >
                    Resources
                  </text>

                  <text x="15" y="41" fontSize="11" fill="#64748B">
                    Team workload capacity
                  </text>

                  <g fontSize="9" fill="#475569">
                    <text x="15" y="76">
                      Team A
                    </text>
                    <text x="15" y="105">
                      Team B
                    </text>
                    <text x="15" y="134">
                      Team C
                    </text>
                    <text x="15" y="163">
                      Team D
                    </text>
                  </g>

                  <g fill="#E2E8F0">
                    <rect x="60" y="65" width="105" height="11" rx="5" />
                    <rect x="60" y="94" width="105" height="11" rx="5" />
                    <rect x="60" y="123" width="105" height="11" rx="5" />
                    <rect x="60" y="152" width="105" height="11" rx="5" />
                  </g>

                  <g>
                    <rect
                      x="60"
                      y="65"
                      width="82"
                      height="11"
                      rx="5"
                      fill="#2d56d7"
                    />
                    <rect
                      x="60"
                      y="94"
                      width="55"
                      height="11"
                      rx="5"
                      fill="#12e408"
                    />
                    <rect
                      x="60"
                      y="123"
                      width="95"
                      height="11"
                      rx="5"
                      fill="#2d56d7"
                    />
                    <rect
                      x="60"
                      y="152"
                      width="36"
                      height="11"
                      rx="5"
                      fill="#12e408"
                    />
                  </g>

                  <g fontSize="8" fill="#64748B">
                    <text x="145" y="74">
                      78%
                    </text>
                    <text x="118" y="103">
                      52%
                    </text>
                    <text x="158" y="132">
                      90%
                    </text>
                    <text x="100" y="161">
                      34%
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* PLAN VS ACTUAL */}
            <div className="col-span-4 overflow-hidden rounded-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 185 195"
                className="h-auto w-full"
              >
                <rect width="185" height="195" rx="14" fill="#F8FAFC" />

                <text
                  x="15"
                  y="24"
                  fontSize="15"
                  fontWeight="bold"
                  fill="#1E293B"
                >
                  Plan vs Actual
                </text>

                <text x="15" y="41" fontSize="8" fill="#64748B">
                  Schedule comparison
                </text>

                <rect
                  x="15"
                  y="53"
                  width="8"
                  height="8"
                  rx="2"
                  fill="#D1DDFC"
                />
                <text x="28" y="60" fontSize="8" fill="#64748B">
                  Plan
                </text>

                <rect
                  x="63"
                  y="53"
                  width="8"
                  height="8"
                  rx="2"
                  fill="#2d56d7"
                />
                <text x="76" y="60" fontSize="8" fill="#64748B">
                  Actual
                </text>

                <g fontSize="9" fill="#475569">
                  <text x="15" y="83">
                    Design
                  </text>
                  <text x="15" y="109">
                    Build
                  </text>
                  <text x="15" y="135">
                    Test
                  </text>
                  <text x="15" y="161">
                    Deploy
                  </text>
                </g>

                <g fill="#E2E8F0">
                  <rect x="67" y="73" width="102" height="9" rx="4" />
                  <rect x="67" y="99" width="102" height="9" rx="4" />
                  <rect x="67" y="125" width="102" height="9" rx="4" />
                  <rect x="67" y="151" width="102" height="9" rx="4" />
                </g>

                <g fill="#D1DDFC">
                  <rect x="67" y="73" width="60" height="9" rx="4" />
                  <rect x="67" y="99" width="82" height="9" rx="4" />
                  <rect x="67" y="125" width="45" height="9" rx="4" />
                  <rect x="67" y="151" width="28" height="9" rx="4" />
                </g>

                <g fill="#2d56d7">
                  <rect x="67" y="85" width="60" height="7" rx="3" />
                  <rect x="67" y="111" width="66" height="7" rx="3" />
                  <rect x="67" y="137" width="28" height="7" rx="3" />
                  <rect x="67" y="163" width="16" height="7" rx="3" />
                </g>

                <circle cx="160" cy="29" r="11" fill="#E0E7FF" />
                <path
                  d="M155 29h10M160 24v10"
                  stroke="#2d56d7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* STATISTICS */}
            <div className="col-span-8 flex flex-col justify-between gap-5 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:p-6">
              <div className="space-y-3">
                <h5 className="text-xl font-bold text-slate-900">Statistics</h5>

                <p className="text-sm text-slate-500">
                  Your data, delivered right to your inbox
                </p>
              </div>

              {/* MINI DASHBOARD */}
              <div className="w-full rounded-xl bg-white p-4 shadow-sm sm:max-w-[230px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-2xl font-bold text-slate-900">87.2K</h5>

                    <small className="text-xs text-slate-500">
                      Business Plan
                    </small>
                  </div>

                  <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-500">
                    30 Days
                  </span>
                </div>

                <div className="mt-3 text-sm font-semibold text-primary-blue">
                  + 85.9% Growth
                </div>

                <div className="mt-4 flex h-20 items-end gap-1.5">
                  {chartBars.map((height, index) => (
                    <div
                      key={index}
                      className={`flex-1 rounded-t-sm transition-all duration-300 ${
                        index % 2 === 0
                          ? "bg-primary-blue hover:bg-[#2448b8]"
                          : "bg-primary-green"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceHero;
