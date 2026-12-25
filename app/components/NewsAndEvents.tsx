"use client";

import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowUpRight, Pause, Play, ArrowRight, ArrowLeft } from "lucide-react";
import Button from "./Button";
import SoftBlurIn from "./About/SoftBlurInProps";
import { ProjectDetails, type Project } from "../newsandevent/ProjectShowcase";
import { projects } from "../data/projects";

const TiltCard: React.FC<{ project: Project; onOpen: () => void }> = ({
  project,
  onOpen,
}) => {
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!isHovering) return;
    const id = setInterval(
      () => setImageIndex((i) => (i + 1) % project.images.length),
      1200,
    );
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
      className="h-[450px] relative rounded-sm overflow-hidden group cursor-pointer"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
        style={{ backgroundImage: `url(${project.images[imageIndex]})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity z-10" />
      <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
        <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:-translate-y-1.5 transition-transform">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm mb-6 line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center text-white text-sm font-medium group-hover:text-blue-200">
          <span>Read more</span>
          <ArrowUpRight size={16} className="ml-1" />
        </div>
      </div>
    </div>
  );
};

const NewsAndEvents: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);
  const router = useRouter();

  const show = (project: Project) => {
    setSelected(project);

    swiperRef.current?.autoplay.stop();

    router.push(`/events/${project.id}`);
  };

  const toggleAutoplay = () => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (isPlaying) autoplay.stop();
    else autoplay.start();
    setIsPlaying(!isPlaying);
  };

  const control =
    "p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700 cursor-pointer";

  return (
    <section
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto py-16 bg-[#F5F9FF]"
    >
      {selected ? (
        <ProjectDetails
          project={selected}
          onBack={() => setSelected(null)}
          interval={4000}
        />
      ) : (
        <>
          <div className="flex flex-col md:flex-row justify-between px-8 items-start md:items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <motion.span
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="text-3xl md:text-4xl font-bold bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent mb-4 tracking-tight"
              >
                Latest News & Events
              </motion.span>
              <SoftBlurIn className="text-gray-500 text-sm max-w-2xl mx-auto mt-2 block">
                Discover recent updates, success stories, product launches, and
                events happening across our organization.
              </SoftBlurIn>
            </div>

            <div className="flex items-center gap-2 relative z-20">
              <button
                type="button"
                onClick={toggleAutoplay}
                className={control}
                aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                className={`prev-el ${control}`}
                aria-label="Scroll left"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                className={`next-el ${control}`}
                aria-label="Scroll right"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pl-4 md:pl-8">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              modules={[Navigation, Autoplay]}
              spaceBetween={24}
              slidesPerView={1.2}
              breakpoints={{
                640: { slidesPerView: 2.2 },
                1024: { slidesPerView: 3.2 },
              }}
              loop
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={{ nextEl: ".next-el", prevEl: ".prev-el" }}
              className="projects-swiper pb-4"
            >
              {projects.map((project) => (
                <SwiperSlide key={project.title}>
                  <TiltCard project={project} onOpen={() => show(project)} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="flex justify-center my-7">
            <Button href="/events" label="View More" />
          </div>
        </>
      )}
    </section>
  );
};

export default NewsAndEvents;
