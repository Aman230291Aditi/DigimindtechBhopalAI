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

export const metadata: Metadata = {
  title: "Technical Consulting",
  description:
    "Experienced advice on architecture, technology choices and delivery.",
};

export default function TechnicalConsultingPage() {
    const wrap = "mx-auto px-6 lg:px-10";

  return (
    <main className="bg-[#fff] text-[#0a1033]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#14227a] to-[#2d56d7] text-[#fff]">
        <Waves />
        <div className={`${wrap} relative py-20 md:py-36`}>
          <Enter>
            <h1 className="min-w-0 break-words text-4xl font-bold tracking-tight md:text-6xl">
              Technical Consulting
            </h1>
          </Enter>
          <Enter className="delay-150">
            <p className="mt-6 max-w-2xl">
              Experienced advice on architecture, technology choices and
              delivery.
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
          <h2 className={h2}>Benefits of Technical Consulting</h2>
          <p className={`${body} mt-5`}>
            We review your systems and plans, then recommend practical steps to
            reduce risk.
          </p>
          <ul
            className={`${body} mt-5 list-disc space-y-2 pl-5 marker:text-[#06a5e7]`}
          >
            <li>Make technology decisions with confidence</li>
            <li>Find weak points early</li>
            <li>Plan modernization in stages</li>
            <li>Strengthen engineering practices</li>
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
                <h3 className="text-lg font-bold">Architecture Review</h3>
                <p className="mt-2 text-[#4b5270]">
                  Check that the design fits your needs.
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
                <h3 className="text-lg font-bold">Code Audit</h3>
                <p className="mt-2 text-[#4b5270]">
                  Find risks in quality and security.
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
                <h3 className="text-lg font-bold">Stack Advice</h3>
                <p className="mt-2 text-[#4b5270]">
                  Choose tools your team can maintain.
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
                <h3 className="text-lg font-bold">Delivery Coaching</h3>
                <p className="mt-2 text-[#4b5270]">
                  Improve how work gets shipped.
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
         <div className="relative z-10 grid gap-8 p-6 text-white md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div>
   <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white">
          Our model
        </p>
            <h2 className={title}>How we do</h2>
          </div>
          <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-3">
            <li className="relative">
              <Reveal delay={0}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    1
                  </span>
                  <p className="min-w-0 break-words font-semibold">Discovery</p>
                </div>
              </Reveal>
              <span
                aria-hidden
                className="absolute hidden border-dashed border-[#ffffff] sm:block left-full top-1/2 w-10 border-t"
              />
            </li>

            <li className="relative">
              <Reveal delay={150}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    2
                  </span>
                  <p className="min-w-0 break-words font-semibold">Audit</p>
                </div>
              </Reveal>
              <span
                aria-hidden
                className="absolute hidden border-dashed border-[#ffffff] sm:block left-full top-1/2 w-10 border-t"
              />
            </li>

            <li className="relative">
              <Reveal delay={300}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    3
                  </span>
                  <p className="min-w-0 break-words font-semibold">Findings</p>
                </div>
              </Reveal>
              <span
                aria-hidden
                className="absolute hidden border-dashed border-[#ffffff] sm:block left-1/2 top-full h-12 border-l"
              />
            </li>

            <li className="relative sm:col-start-3 sm:row-start-2">
              <Reveal delay={450}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    4
                  </span>
                  <p className="min-w-0 break-words font-semibold">
                    Recommendations
                  </p>
                </div>
              </Reveal>
              <span
                aria-hidden
                className="absolute hidden border-dashed border-[#ffffff] sm:block right-full top-1/2 w-10 border-t"
              />
            </li>

            <li className="relative sm:col-start-2 sm:row-start-2">
              <Reveal delay={600}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    5
                  </span>
                  <p className="min-w-0 break-words font-semibold">Roadmap</p>
                </div>
              </Reveal>
              <span
                aria-hidden
                className="absolute hidden border-dashed border-[#ffffff] sm:block left-1/2 top-full h-12 border-l"
              />
            </li>

            <li className="relative sm:col-start-2 sm:row-start-3">
              <Reveal delay={750}>
                <div className="flex items-center gap-3 rounded-lg bg-[#fff] p-3 text-sm text-[#0a1033]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#eef2fd] font-bold text-[#2d56d7]">
                    6
                  </span>
                  <p className="min-w-0 break-words font-semibold">Support</p>
                </div>
              </Reveal>
            </li>
          </ol>
        </div>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <p className={eyebrow}>What we’re offering</p>
        <h2 className={title}>Technical Consulting services</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Reveal delay={0}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={0} />
              <h3 className="mt-6 text-lg font-bold">Architecture</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Design for growth and change.
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={1} />
              <h3 className="mt-6 text-lg font-bold">Modernization</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Update legacy systems.
              </p>
            </article>
          </Reveal>

          <Reveal delay={200}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={2} />
              <h3 className="mt-6 text-lg font-bold">Security Review</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Identify common weaknesses.
              </p>
            </article>
          </Reveal>

          <Reveal delay={300}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={3} />
              <h3 className="mt-6 text-lg font-bold">Performance</h3>
              <p className="mt-3 text-sm text-[#4b5270]">Find bottlenecks.</p>
            </article>
          </Reveal>

          <Reveal delay={400}>
            <article className="h-full rounded-lg bg-[#fff] p-6 shadow-[0_8px_30px_rgba(45,86,215,0.1)] motion-safe:transition-transform hover:-translate-y-2">
              <Icon i={4} />
              <h3 className="mt-6 text-lg font-bold">Due Diligence</h3>
              <p className="mt-3 text-sm text-[#4b5270]">
                Assess technology before investing.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className={`${wrap} grid gap-10 py-24 md:grid-cols-2`}
      >
        <div className="min-w-0 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:self-start">
          <div className="flex justify-end pr-8">
            <Chevron />
          </div>
          <h2 className="-mt-10 break-words text-4xl font-bold tracking-tight lg:text-5xl">
            Where Technical Consulting makes a difference
          </h2>
          <p className={`${body} mt-5 max-w-lg`}>
            We review your systems and plans, then recommend practical steps to
            reduce risk.
          </p>
        </div>
        <ul className="min-w-0 md:py-[35vh]">
          <li className="flex min-h-[35vh] items-center border-b border-[#dfe3ee]">
            <Reveal className="group flex gap-4">
              <span
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 rounded-full border-[6px] border-[#2d56d7] motion-safe:transition-transform group-hover:scale-125"
              />
              <div>
                <h3 className="text-xl font-bold">System Assessment</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Document the current state and risks.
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
                <h3 className="text-xl font-bold">Technical Roadmap</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Sequence improvements by value.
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
                <h3 className="text-xl font-bold">Team Advisory</h3>
                <p className="mt-2 text-base text-[#ffffff]">
                  Support engineers during delivery.
                </p>
              </div>
            </Reveal>
          </li>
        </ul>
      </section>
      <hr />
      <TrustedMarquee />
    </main>
  );
}
