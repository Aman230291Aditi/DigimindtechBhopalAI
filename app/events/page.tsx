"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { projects } from "../data/projects";
import type { Project } from "../newsandevent/ProjectShowcase";
import SoftBlurIn from "../components/About/SoftBlurInProps";
import Button from "../components/Button";
import SocialText from "../components/SocialText";
import Threads from "@/components/Threads";

/* =========================================================
   PROJECT CARD
========================================================= */

const TiltCard: React.FC<{
  project: Project;
  onOpen: () => void;
}> = ({ project, onOpen }) => {
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!isHovering || project.images.length <= 1) return;

    const id = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % project.images.length);
    }, 1200);

    return () => clearInterval(id);
  }, [isHovering, project.images.length]);

  const hover = (value: boolean) => {
    setIsHovering(value);
    setImageIndex(0);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Read more: ${project.title}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      className="h-[400px] md:h-[450px] relative rounded-sm overflow-hidden group cursor-pointer"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${project.images[imageIndex]})`,
        }}
      />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity z-10" />

      {/* CARD CONTENT */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
        <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:-translate-y-1.5 transition-transform">
          {project.title}
        </h3>

        <p className="text-gray-300 text-sm mb-6 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center text-white text-sm font-medium group-hover:text-blue-200 transition-colors">
          <span>Read more</span>
          <ArrowUpRight size={16} className="ml-1" />
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   MAIN EVENT PAGE
========================================================= */

export default function EventPage() {
  const router = useRouter();

  const show = (project: Project) => {
    router.push(`/events/${project.id}`);
  };

  return (
    <>
      <div className="relative isolate overflow-hidden">
        {/* <img
              src="/images/banner/bg_event.png"
              alt=""
              className="absolute inset-0 w-full h-full object-cover -z-20"
            /> */}
        <section className="mx-auto px-8 py-12 md:py-20">
          <div className="absolute inset-0 bg-black/60 -z-10">
            <Threads
              color="#2d56d7"
              lineCount={71}
              thickness={2}
              softness={0.9}
              amplitude={3.2}
              distance={0.65}
              waves={1.05}
              speed={1}
              split={0.04}
              fray={0.65}
              angle={25}
              taper={0.75}
              brightness={1.55}
              parting={0}
              enableMouseInteraction
              fade={0}
              opacity={1}
              seed={0}
            />
          </div>
          <div className="container mx-auto px-8 py-12 md:py-20 relative z-10">
            <div className="w-full md:w-3/4 text-center md:text-left">
              <h5 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-0 block">
                Latest News & Events
              </h5>
              <p className="text-white text-lg leading-relaxed mb-8 block">
                Discover the latest news, events, achievements, and exciting
                milestones at Digimind Technology. 
              </p>
            </div>
            {/* <SocialText /> */}
          </div>
        </section>
      </div>
      <section className="w-full max-w-7xl mx-auto py-16 bg-[#F5F9FF]">
        {/* SECTION HEADER */}

        {/* PROJECT CARD GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <TiltCard project={project} onOpen={() => show(project)} />
            </motion.div>
          ))}
        </div>

        {/* VIEW MORE BUTTON */}
        <div className="flex justify-center my-10">
          <Button label="View More" />
        </div>
      </section>
    </>
  );
}
