import type { Metadata } from "next";
import Button from "@/app/components/Button";
import TrustedMarquee from "@/app/components/TrustedSection";
import {
  Chevron,
  Enter,
  Icon,
  Photo,
  Reveal,
  Waves,
  body,
  eyebrow,
  h2,
  title,
} from "@/app/components/services/ui";
import MicroSlats from "@/components/MicroSlats";
import HoverCanvas from "@/app/hook/HoverCanvas";

export const metadata: Metadata = {
  title: "AI Consulting",
  description: "A clear plan for where AI is worth using, and where it isn't.",
};

export default function AiConsultingPage() {
  const wrap = "mx-auto px-6 lg:px-10";

  return (
    <main className="bg-[#fff] text-[#0a1033]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#14227a] to-[#2d56d7] text-[#fff]">
        <Waves />
        <div className={`${wrap} relative py-20 md:py-36`}>
          <Enter>
            <h1 className="min-w-0 break-words text-4xl font-bold tracking-tight md:text-6xl">
              AI Consulting
            </h1>
          </Enter>
          <Enter className="delay-150">
            <p className="mt-6 max-w-2xl">
              A clear plan for where AI is worth using, and where it isn't.
            </p>
          </Enter>
          <Enter className="delay-300 mt-5">
            <Button label="Schedule a Free Consultation" href="/contact" />
          </Enter>
        </div>
      </section>

      <section
        className={`${wrap} grid gap-14 py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]`}
      >
        <Reveal>
          <h2 className={h2}>Benefits of AI Consulting</h2>
          <p className={`${body} mt-5`}>
            We help you choose use cases, check data readiness and plan a
            realistic path to adoption.
          </p>
          <ul
            className={`${body} mt-5 list-disc space-y-2 pl-5 marker:text-[#06a5e7]`}
          >
            <li>Focus budget on the strongest use cases</li>
            <li>Understand risks before building</li>
            <li>Know what data you need</li>
            <li>Bring your team along</li>
          </ul>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <Reveal delay={0} className="flex gap-3">
              <span
                aria-hidden
                className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2d56d7] text-xs text-[#fff]"
              >
                ✓
              </span>
              <div>
                <h3 className="text-lg font-bold">Readiness Review</h3>
                <p className="mt-2 text-[#4b5270]">
                  An honest look at data, tools and skills.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100} className="flex gap-3">
              <span
                aria-hidden
                className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2d56d7] text-xs text-[#fff]"
              >
                ✓
              </span>
              <div>
                <h3 className="text-lg font-bold">Roadmap</h3>
                <p className="mt-2 text-[#4b5270]">
                  Priorities in a practical order.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200} className="flex gap-3">
              <span
                aria-hidden
                className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2d56d7] text-xs text-[#fff]"
              >
                ✓
              </span>
              <div>
                <h3 className="text-lg font-bold">Vendor Guidance</h3>
                <p className="mt-2 text-[#4b5270]">
                  Compare build and buy options.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300} className="flex gap-3">
              <span
                aria-hidden
                className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2d56d7] text-xs text-[#fff]"
              >
                ✓
              </span>
              <div>
                <h3 className="text-lg font-bold">Team Training</h3>
                <p className="mt-2 text-[#4b5270]">
                  Help staff use AI with confidence.
                </p>
              </div>
            </Reveal>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <Photo
            src="/images/developer.webp"
            alt="Developer reviewing code on a monitor"
            className="h-full min-h-[24rem]"
          />
        </Reveal>
      </section>
      {/* <MicroSlats /> */}

      <section className={`${wrap} relative`}>
        <div className="relative overflow-hidden rounded-xl">
          {/* MicroSlats Background */}
          <div className="absolute inset-0 z-0">
            <MicroSlats
              preset="swell"
              color="#3b82f6"
              glintColor="#12e408"
              backgroundColor="#2d56d7"
              slatWidth={10}
              slatHeight={25}
              gap={3}
              roundness={0.75}
              interactive
              cursorStrength={1}
              cursorSize={40}
              swirl={0}
              trail={1.4}
              lean={0}
              intro
              scale={1.5}
              speed={0.6}
              direction={250}
              chop={0.55}
              stretch={0}
              glint={0.7}
              contrast={1.25}
              perspective={0.55}
              fog={0.55}
              introDuration={1.5}
              paused={false}
            />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 grid gap-8 p-6 text-white md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            {/* Heading */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white">
                Our model
              </p>
              <h2 className={title}>How we do</h2>
            </div>

            {/* Steps */}
            <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-3">
              {/* Step 1 */}
              <li className="relative">
                <Reveal delay={0}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      1
                    </span>
                    <p className="min-w-0 break-words font-semibold">
                      Interviews
                    </p>
                  </div>
                </Reveal>
                <span
                  aria-hidden
                  className="absolute left-full top-1/2 hidden w-10 border-t border-dashed border-white/50 sm:block"
                />
              </li>

              {/* Step 2 */}
              <li className="relative">
                <Reveal delay={150}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      2
                    </span>
                    <p className="min-w-0 break-words font-semibold">
                      Assessment
                    </p>
                  </div>
                </Reveal>
                <span
                  aria-hidden
                  className="absolute left-full top-1/2 hidden w-10 border-t border-dashed border-white/50 sm:block"
                />
              </li>

              {/* Step 3 */}
              <li className="relative">
                <Reveal delay={300}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      3
                    </span>
                    <p className="min-w-0 break-words font-semibold">
                      Use Case Ranking
                    </p>
                  </div>
                </Reveal>
                <span
                  aria-hidden
                  className="absolute left-1/2 top-full hidden h-12 border-l border-dashed border-white/50 sm:block"
                />
              </li>

              {/* Step 4 */}
              <li className="relative sm:col-start-3 sm:row-start-2">
                <Reveal delay={450}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      4
                    </span>
                    <p className="min-w-0 break-words font-semibold">Roadmap</p>
                  </div>
                </Reveal>
                <span
                  aria-hidden
                  className="absolute right-full top-1/2 hidden w-10 border-t border-dashed border-white/50 sm:block"
                />
              </li>

              {/* Step 5 */}
              <li className="relative sm:col-start-2 sm:row-start-2">
                <Reveal delay={600}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      5
                    </span>
                    <p className="min-w-0 break-words font-semibold">Pilot</p>
                  </div>
                </Reveal>
                <span
                  aria-hidden
                  className="absolute left-1/2 top-full hidden h-12 border-l border-dashed border-white/50 sm:block"
                />
              </li>

              {/* Step 6 */}
              <li className="relative sm:col-start-2 sm:row-start-3">
                <Reveal delay={750}>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-[#0a1033]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                      6
                    </span>
                    <p className="min-w-0 break-words font-semibold">Scale</p>
                  </div>
                </Reveal>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <p className={eyebrow}>What we’re offering</p>
        <h2 className={title}>AI Consulting services</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Reveal delay={0}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={0} />
              <h3 className="mt-6 text-lg font-bold">AI Strategy</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Align AI with business goals.
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={1} />
              <h3 className="mt-6 text-lg font-bold">Feasibility</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Check if an idea can work.
              </p>
            </article>
          </Reveal>

          <Reveal delay={200}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={2} />
              <h3 className="mt-6 text-lg font-bold">Governance</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Set rules for responsible use.
              </p>
            </article>
          </Reveal>

          <Reveal delay={300}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={3} />
              <h3 className="mt-6 text-lg font-bold">Workshops</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Hands-on sessions for teams.
              </p>
            </article>
          </Reveal>

          <Reveal delay={400}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={4} />
              <h3 className="mt-6 text-lg font-bold">Pilot Planning</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Define success before starting.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className={`${wrap} grid gap-10 py-24 md:grid-cols-2 text-white relative`}
      >
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#0a1230]">
    <HoverCanvas
    
    />
  </div>
        <div className="min-w-0 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:self-start">
          {/* <div className="flex justify-end pr-8">
            <Chevron />
          </div> */}
          <div className="left-panel">
            <h2>
              Where <span className="gradient-text">AI Consulting</span> makes a
              difference
            </h2>
            <p className={`${body} mt-5 max-w-lg `}>
              We help you choose use cases, check data readiness and plan a
              realistic path to adoption.
            </p>
          </div>
        </div>
        <ul className="min-w-0 md:py-[35vh] z-10">
          <li className="flex min-h-[35vh] items-center border-b border-[#dfe3ee]">
            <Reveal className="group flex gap-4">
              <span
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 rounded-full border-[6px] border-[#ffffff] motion-safe:transition-transform group-hover:scale-125"
              />
              <div>
                <h3 className="text-xl font-bold">Opportunity Assessment</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Identify and rank possible use cases.
                </p>
              </div>
            </Reveal>
          </li>

          <li className="flex min-h-[35vh] items-center border-b border-[#dfe3ee]">
            <Reveal className="group flex gap-4">
              <span
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 rounded-full border-[6px] border-[#2d56d7] motion-safe:transition-transform group-hover:scale-125"
              />
              <div>
                <h3 className="text-xl font-bold">Pilot Delivery</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Test one use case with clear measures.
                </p>
              </div>
            </Reveal>
          </li>

          <li className="flex min-h-[35vh] items-center border-b border-[#dfe3ee]">
            <Reveal className="group flex gap-4">
              <span
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 rounded-full border-[6px] border-[#2d56d7] motion-safe:transition-transform group-hover:scale-125"
              />
              <div>
                <h3 className="text-xl font-bold">Responsible AI</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Plan for privacy, bias and oversight.
                </p>
              </div>
            </Reveal>
          </li>
        </ul>
      </section>
      <hr />
      <TrustedMarquee />

      <style>{`      

        .left-panel h2 {
          font-size: clamp(2.4rem, 5vw, 4.2rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin-bottom: 20px;
          // color: #2d56d7;
        }

        .left-panel h2 .gradient-text {
          background: linear-gradient(135deg, #00ff88, #00a3ff, #00ff88);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .left-panel p {
          font-size: 1.05rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.7;
     
           color: #ffffff;
        }

     
        /* Cards */
     

        /* Responsive */
        @media (max-width: 1024px) {
          .left-panel {
            flex: 0 0 300px;
            max-width: 300px;
          }
     
        }

        @media (max-width: 768px) {
        
          .left-panel {
            flex: 0 0 260px;
            max-width: 260px;
            padding-right: 12px;
          }
          .left-panel h2 {
            font-size: 1.8rem;
          }
          .left-panel p {
            font-size: 0.9rem;
          }
          .left-panel .scroll-hint {
            display: none;
          }
        
        }

        @media (max-width: 480px) {
          .left-panel {
            flex: 0 0 200px;
            max-width: 200px;
          }
          .left-panel h2 {
            font-size: 1.4rem;
          }
          .left-panel p {
            font-size: 0.78rem;
          }
        
        }

        /* Reduce motion */
        @media (prefers-reduced-motion: reduce) {

          .left-panel .scroll-hint .mouse .dot {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
