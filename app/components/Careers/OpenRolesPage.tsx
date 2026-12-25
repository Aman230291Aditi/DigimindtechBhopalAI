"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { getJobs, type Job } from "./jobs";

const EASE = [0.22, 1, 0.36, 1] as const;
const GENERAL_APPLICATION_HREF = "mailto:careers@example.com";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`fill-none stroke-current ${className}`}
      strokeWidth={1.5}
      aria-hidden
    >
      <path d="M3 9L9 3M4 3h5v5" />
    </svg>
  );
}

export default function OpenRolesPage() {
  const reduce = !!useReducedMotion();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs from ERP API
  useEffect(() => {
    const controller = new AbortController();

    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs(controller.signal);
        console.log(data);
        setJobs(data);
      } catch (err) {
        if (controller.signal.aborted) return;

        console.error("Job API Error:", err);
        setError("Unable to load job openings. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchJobs();

    return () => controller.abort();
  }, []);

  // Generate location filters dynamically
  const locations = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((job) => job.location)))],
    [jobs],
  );

  console.log(jobs);
  // Search and filter jobs
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return jobs.filter(
      (job) =>
        (location === "All" || job.location === location) &&
        (!q ||
          `${job.title} ${job.location} ${job.qualification} ${job.experience} ${job.code}`
            .toLowerCase()
            .includes(q)),
    );
  }, [jobs, query, location]);

  const fade = (delay: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  // Select job using job_position_id
  const getJobDetails = (jobPositionId: number) => {
    const job = jobs.find((item) => item.jobPositionId === jobPositionId);

    setSelectedJob(job || null);
  };

  return (
    <main className=" bg-white px-5 py-16 text-neutral-900 sm:px-8 lg:py-16">
      <div className="mx-auto">
        {/* Header */}

        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.h1
            {...fade(0.08)}
            className="text-4xl font-normal leading-[1.1] tracking-[-0.025em] sm:text-5xl"
          >
            Open roles
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            aria-live="polite"
            className="text-sm font-bold text-[#2d56d7]"
          >
            {loading
              ? "Loading openings..."
              : `${filtered.length} ${
                  filtered.length === 1 ? "opening" : "openings"
                }`}
          </motion.p>
        </div>

        {/* Filters */}

        <motion.div
          {...fade(0.24)}
          className="mt-8 mx-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <LayoutGroup id="location-filter">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter by location"
            >
              {locations.map((item) => {
                const active = item === location;

                return (
                  <button
                    key={item}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLocation(item)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${
                      active
                        ? "text-white"
                        : "text-neutral-600 hover:text-[#2d56d7]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="location-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#2d56d7]"
                      />
                    )}

                    {!active && (
                      <span className="absolute inset-0 rounded-full border border-[#2d56d7]" />
                    )}

                    <span className="relative">{item}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="relative block sm:w-64">
            <span className="sr-only">Search roles</span>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles or locations"
              className="w-full rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 transition-shadow focus:border-[#2d56d7] focus:outline-none focus:ring-4 focus:ring-[#2d56d7]/15"
            />
          </label>
        </motion.div>

        {/* Job list */}

        <ul className="mt-8 mx-10   border-t border-neutral-200">
          <AnimatePresence mode="popLayout">
            {filtered.map((job, i) => (
              <motion.li
                key={job.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: EASE,
                    delay: Math.min(i, 8) * 0.04,
                  },
                }}
                exit={
                  reduce
                    ? undefined
                    : {
                        opacity: 0,
                        y: -8,
                        transition: { duration: 0.2 },
                      }
                }
                className="relative border-b border-neutral-200"
              >
                <button
                  type="button"
                  onClick={() =>                   
                    getJobDetails(job.jobPositionId)
                  }
                
                  rel="noopener noreferrer"
                  className="group relative w-full grid items-center gap-x-6 gap-y-1 px-1 py-5 transition-colors duration-300 hover:bg-[#2d56d7] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2d56d7] md:grid-cols-[1fr_180px_150px_24px] md:px-3"
                >
                  {/* Hover accent line */}

                  <span
                    aria-hidden
                    className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  {/* Job title */}

                  <div>
                    <h2 className="text-xl text-left font-normal text-neutral-900 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                      {job.title}
                    </h2>

                    <p className="mt-1 text-sm text-left text-neutral-500 transition-colors duration-300 group-hover:text-white">
                      {job.code}
                    </p>
                  </div>

                  {/* Location */}

                  <p className="text-sm text-neutral-600 transition-colors duration-300 group-hover:text-white">
                    {job.location}
                  </p>

                  {/* Experience */}

                  <div>
                    <p className="text-xs text-neutral-600 transition-colors duration-300 group-hover:text-white">
                      {job.experience}
                    </p>

                    <p className="mt-1 text-[11px] text-[2d56d7] transition-colors duration-300 group-hover:text-white">
                      {job.openings} Openings
                    </p>
                  </div>

                  {/* Arrow */}

                  <Arrow className="hidden h-5 w-5 text-neutral-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white md:block" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Loading state */}

        {loading && (
          <div className="py-16 text-center">
            <p className="text-sm text-neutral-500">
              Loading open positions...
            </p>
          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div className="py-16 text-center">
            <p className="text-sm text-red-500">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-3 text-xs font-medium text-[#2d56d7] underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}

        {!loading && !error && filtered.length === 0 && (
          <AnimatePresence>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-16 text-center"
            >
              <p className="text-sm text-neutral-600">
                No roles match your search.
              </p>

              <button
                onClick={() => {
                  setQuery("");
                  setLocation("All");
                }}
                className="mt-3 text-xs font-medium text-[#2d56d7] underline underline-offset-4"
              >
                Clear filters
              </button>
            </motion.div>
          </AnimatePresence>
        )}

        {/* General application */}

        {/* <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-16 flex flex-col items-start justify-between gap-4   rounded-[4px] bg-neutral-50 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-xl font-normal tracking-tight">
              Don&rsquo;t see the right role?
            </h3>

            <p className="mt-1 text-xs text-neutral-600">
              Tell us what you&rsquo;d like to build and we&rsquo;ll keep you in
              mind.
            </p>
          </div>

          <motion.a
            href={GENERAL_APPLICATION_HREF}
            {...(reduce
              ? {}
              : {
                  whileHover: { scale: 1.04 },
                  whileTap: { scale: 0.97 },
                })}
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-[#2d56d7]"
          >
            General application
            <Arrow className="h-2.5 w-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </motion.div> */}
      </div>

{/* Job Details Modal */}
<AnimatePresence>
  {selectedJob && (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedJob(null)}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl    rounded-[4px] bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-neutral-200 bg-white px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-semibold text-[#2d56d7]">
              JOB CODE: {selectedJob.code}
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-neutral-900 md:text-3xl">
              {selectedJob.title}
            </h2>

            <p className=" text-sm text-neutral-500">
              {selectedJob.company} · {selectedJob.location}
            </p>
          </div>

          <button
            onClick={() => setSelectedJob(null)}
            aria-label="Close job details"
            className="ml-3 flex cursor-pointer h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2d56d7] text-xl text-white transition hover:bg-red-500"
          >
            &times;
          </button>
        </div>

        {/* Modal Content */}
        <div className="space-y-8 p-6 md:p-8 overflow-y-auto max-h-100">

          {/* Job Information */}
          <div className="grid grid-cols-2 gap-5 rounded-[4px] bg-[#2d56d7] p-5 md:grid-cols-4">
            <div>
              <p className="text-xs text-white">Experience</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {selectedJob.experience}
              </p>
            </div>

            <div>
              <p className="text-xs text-white">Openings</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {selectedJob.openings}
              </p>
            </div>

            <div>
              <p className="text-xs text-white">Qualification</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {selectedJob.qualification}
              </p>
            </div>

            <div>
              <p className="text-xs text-white">Location</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {selectedJob.location}
              </p>
            </div>
          </div>

          {/* Description */}
          <section>
            <h3 className="text-lg font-semibold text-neutral-900">
              Job Description
            </h3>

            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-neutral-600">
              {selectedJob.description || "No description available."}
            </p>
          </section>

          {/* Responsibilities */}
          <section>
            <h3 className="text-lg font-semibold text-neutral-900">
              Responsibilities
            </h3>

            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-neutral-600">
              {selectedJob.responsibilities || "Not specified."}
            </p>
          </section>

          {/* Skills */}
          <section>
            <h3 className="text-lg font-semibold text-neutral-900">
              Required Skills
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedJob.skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs text-neutral-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-5 border-t border-neutral-200 pt-6">
            <div>
              <p className="text-xs text-neutral-400">
                Posted Date
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-800">
                {selectedJob.postedDate}
              </p>
            </div>

            <div>
              <p className="text-xs text-neutral-400">
                Closing Date
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-800">
                {selectedJob.closingDate}
              </p>
            </div>
          </div>

          {/* Apply Button */}
          <div className="border-t border-neutral-200 pt-6">
            <a
              href={selectedJob.applyUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2d56d7] px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-900"
            >
              Apply for this position
              <Arrow className="h-3 w-3" />
            </a>
          </div>

        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>



    </main>
  );
}
