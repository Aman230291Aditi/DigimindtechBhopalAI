"use client";

import React, { useRef, useState, useEffect } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles

// Import required modules and types
import { Navigation, Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";
import { Pause, Play, ArrowRight } from "lucide-react";

// 1. Define the TypeScript interface for the project data
interface Project {
  author: string;
  date: string;
  title: string;
  description?: string; // optional, as the image only shows the title
  image: string; // Just one image for this card style
}

// 2. Define the props for the TiltCard component
interface TiltCardProps {
  project: Project;
}

const projects: Project[] = [
  {
    author: "COHERE TEAM",
    date: "JUN 15, 2026",
    title:
      "Cohere triples UK footprint with new London office to support R&D growth",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    author: "DESIGN STUDIO",
    date: "MAY 22, 2026",
    title: "How we built a design system that scales across 50+ product teams",
    image:
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1200&auto=format&fit=crop",
  },
  {
    author: "TECHNOLOGY TEAM",
    date: "APR 10, 2026",
    title:
      "Revolutionizing real-time data processing with our new cloud architecture",
    image:
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1200&auto=format&fit=crop",
  },
  {
    author: "PRODUCT TEAM",
    date: "MAR 05, 2026",
    title: "Simplifying user onboarding: A case study on retention improvement",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    author: "COHERE TEAM",
    date: "FEB 14, 2026",
    title: "Expanding our AI capabilities to better serve enterprise customers",
    image:
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1200&auto=format&fit=crop",
  },
];

// Reusable Tilt Card Component matched to the image style
const TiltCard: React.FC<TiltCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  // Handle 3D Tilt Effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4; // Reduced tilt for this style
    const rotateY = ((x - centerX) / centerX) * 4;
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      boxShadow: `${(glowX - 50) * 2}px ${(glowY - 50) * 2}px 30px rgba(0,0,0,0.08)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
      transition: "transform 0.5s ease, box-shadow 0.5s ease",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col h-[500px] bg-[#F4F2EE] rounded-[32px] overflow-hidden cursor-pointer transition-shadow duration-300 relative"
      style={tiltStyle}
    >
      {/* Image Section (Top Half) */}
      <div className="h-[55%] w-full relative shrink-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

    
    </div>
  );
};

const ServicesSlider: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const toggleAutoplay = () => {
    if (swiperRef.current && swiperRef.current.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16 bg-white font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 px-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
            Projects
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Discover how leading companies and developers are leveraging modern
            web technologies to build exceptional digital experiences. These
            case studies showcase real-world applications and success stories.
          </p>
        </div>

        {/* Custom Navigation & Timer Controls */}
        <div className="flex items-center gap-2 relative z-20">
          {/* Play/Pause Button */}
          <button
            onClick={toggleAutoplay}
            className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700"
            aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>

          {/* Navigation Arrows */}
          <button
            className="prev-el p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700"
            aria-label="Scroll left"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            className="next-el p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700"
            aria-label="Scroll right"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Swiper Slider Component */}
      <div className="pl-4 md:pl-8">
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Navigation, Autoplay]}
          spaceBetween={32} // Slightly larger gap for this card style
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
            1280: { slidesPerView: 3.2 }, // Kept at 3 for wide screens to show the beautiful card detail
          }}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            nextEl: ".next-el",
            prevEl: ".prev-el",
          }}
          className="projects-swiper pb-4"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <TiltCard project={project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ServicesSlider;
