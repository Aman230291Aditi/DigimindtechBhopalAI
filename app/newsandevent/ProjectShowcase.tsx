"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Link2, Share2 } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Button from "../components/Button";
import SoftBlurIn from "../components/About/SoftBlurInProps";
import TrustedMarquee from "../components/TrustedSection";
import NewsAndEvents from "../components/NewsAndEvents";
import SocialText from "../components/SocialText";

export interface Project {
  id: number;
  title: string;
  description: string;
  images: string[];
  subtitle?: string; // e.g. "Photography by Teo Mori"
  category?: string; // e.g. "Fragrance"
  onBack: () => void;
}

interface ProjectDetailsProps {
  
  project: Project;
  onBack: () => void;
  interval?: number;
  shareUrl?: string; // direct link to this project; defaults to the current page
}

/* ---------- Share ---------- */

const ShareBar: React.FC<{ title: string; shareUrl?: string }> = ({
  title,
  shareUrl,
}) => {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    setUrl(shareUrl || window.location.href);
  }, [shareUrl, open]);

  const share = async () => {
    const link = shareUrl || window.location.href;
    // Phones and some desktop browsers have a built-in share sheet
    if (navigator.share) {
      try {
        await navigator.share({ title, url: link });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    setOpen((value) => !value);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  };

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];

  const pill =
    "inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 hover:border-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900";

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={share}
        aria-expanded={open}
        className={pill}
      >
        <Share2 size={18} /> Share
      </button>

      {open && (
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={copy} className={pill}>
            {status === "copied" ? <Check size={16} /> : <Link2 size={16} />}
            {status === "copied" ? "Link copied" : "Copy link"}
          </button>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={pill}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {status === "failed" && (
        <p role="alert" className="text-sm text-red-600 break-all">
          Couldn’t copy. Select this link instead: {url}
        </p>
      )}
    </div>
  );
};

/* ---------- Gallery ---------- */

const Gallery: React.FC<{
  project: Project;
  interval: number;
  shareUrl?: string;
}> = ({ project, interval, shareUrl }) => {
  const images = project.images || [];
  const count = images.length;
  const shown = Math.min(count, 4);
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (count <= 1 || paused || reduceMotion) return;
    const timer = setInterval(() => setStart((s) => (s + 1) % count), interval);
    return () => clearInterval(timer);
  }, [count, interval, paused, reduceMotion, start]);

  const move = (step: number) => setStart((s) => (s + step + count) % count);

  // Grid position for each tile, depending on how many images exist
  const layouts: Record<number, string[]> = {
    1: ["md:col-span-3 md:row-span-2"],
    2: ["md:col-span-2 md:row-span-2", "md:row-span-2"],
    3: [
      "md:col-span-2",
      "md:col-span-2",
      "md:col-start-3 md:row-start-1 md:row-span-2",
    ],
    4: [
      "md:col-span-2",
      "",
      "",
      "md:col-span-1 md:col-start-3 md:row-start-1 md:row-span-2",
    ],
  };

  const arrow =
    "h-12 w-12 flex items-center justify-center bg-[#2d56d7] rounded-[4px] border border-gray-200  text-white  hover:border-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900";

  const heading = (
    <>
      <h1 className="text-2xl md:text-4xl font-semibold tracking-tight mb-4">
        {project.title}
      </h1>
      {project.subtitle && (
        <p className="mt-3 text-base md:text-lg">{project.subtitle}</p>
      )}
    </>
  );

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative flex flex-col items-center text-2xl justify-center px-4 text-center text-[#2d56d7]">
        {heading}
      </div>
      {count === 0 ? (
        <div className="rounded-[4px] bg-gray-100 py-24 text-center text-gray-900">
          {heading}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] md:auto-rows-[320px] gap-2   rounded-[4px] overflow-hidden">
          {Array.from({ length: shown }, (_, slot) => {
            const src = images[(start + slot) % count];
            // On mobile the first tile is full width; so is a leftover last tile
            const wide =
              slot === 0 || shown === 2 || (shown === 4 && slot === 3);
            return (
              <div
                key={slot}
                className={`relative overflow-hidden ${wide ? "col-span-2" : ""} ${layouts[shown][slot]} ${wide && shown === 2 && slot === 1 ? "md:col-span-1" : ""}`}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={src}
                    src={src}
                    alt={`${project.title}, image ${((start + slot) % count) + 1} of ${count}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.6 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                {/* {slot === 0 && (
                  <div className="relative flex flex-col items-center justify-center bg-black/35 px-4 text-center text-white">
                    {heading}
                  </div>
                )} */}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex items-center justify-center gap-6 md:gap-12">
        {count > 1 && (
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous image"
            className={arrow}
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <p className="text-center text-gray-500">
          <span className="font-semibold text-gray-900">{project.title}</span>
          {project.category && ` · ${project.category}`}
        </p>
        {count > 1 && (
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next image"
            className={arrow}
          >
            <ArrowRight size={20} />
          </button>
        )}
      </div>

      <div className="mt-6 text-center">
        <Button label="Share the Event" href={shareUrl} />
      </div>
    </div>
  );
};

/* ---------- Page ---------- */

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  project,
  interval = 4000,
  shareUrl,
}) => {
  return (
    <>
      <div className="relative isolate overflow-hidden">
        <img
          src="/images/banner/bg_event.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover -z-20"
        />
        <section className="mx-auto px-8 py-12 md:py-20">
          <div className="absolute inset-0 bg-black/60 -z-10" />
          <div className="container mx-auto px-8 py-12 md:py-24 relative z-10">
            <div className="w-full md:w-3/4 text-center md:text-left">
              <SoftBlurIn className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                Latest News & Events
              </SoftBlurIn>
              <SoftBlurIn className="text-white text-lg leading-relaxed mb-8 block">
                Discover the latest news, events, achievements, and exciting
                milestones at Digimind Technology. From industry insights and
                company announcements to team celebrations and innovations,
                explore what&apos;s happening across our organization. We believe
                every milestone tells a story of growth, collaboration, and
                progress.
              </SoftBlurIn>
            </div>
            <SocialText />
          </div>
        </section>
      </div>

      <section className="bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
          {/* key resets the gallery and share menu when the project changes */}
          <Gallery
            key={project.id}
            project={project}
            interval={interval}
            shareUrl={shareUrl}
          />

          <div className="max-w-4xl mx-auto pt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-5">
              About this event
            </h2>
            <p className="text-gray-600 leading-8">{project.description}</p>
          </div>
        </div>
      </section>
      <hr />
      <NewsAndEvents />
      <TrustedMarquee />
    </>
  );
};
