"use client";

import React, { useRef, useState, useEffect } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { motion, LayoutGroup, Transition } from "framer-motion";
// Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/autoplay';
// Import required modules and types
import { Navigation, Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";
import { ArrowUpRight, Pause, Play, ArrowRight, ArrowLeft } from "lucide-react";
import Button from "./Button";
import SoftBlurIn from "./About/SoftBlurInProps";
// 1. Define the TypeScript interface for the project data
interface Project {
  title: string;
  description: string;
  images: string[];
}

// 2. Define the props for the TiltCard component
interface TiltCardProps {
  project: Project;
}

const projects: Project[] = [
  {
    title: "shadcn/ui: Building a Modern Component Library",
    description:
      "Explore how shadcn/ui revolutionized React component libraries by...",
    images: [
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
    ],
  },
  {
    title: "Tailwind CSS: The Utility-First Revolution",
    description:
      "Discover how Tailwind CSS transformed the way developers style...",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1000&auto=format&fit=crop",
    ],
  },
  {
    title: "Astro: The All-in-One Web Framework",
    description:
      "Learn how Astro's innovative 'Islands Architecture' and zero-JS-by-default...",
    images: [
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    ],
  },
  {
    title: "React: Pioneering Component-Based UI",
    description:
      "See how React continues to shape modern web development with its...",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
    ],
  },
  {
    title: "Next.js: The React Framework for Production",
    description:
      "Explore the capabilities of Next.js for server-side rendering and static...",
    images: [
      "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    ],
  },
];

// Reusable Tilt Card Component with Cycle-on-Hover logic
const TiltCard: React.FC<TiltCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  // State to track which image is currently shown (0, 1, or 2)
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isHovering, setIsHovering] = useState<boolean>(false);

  // Handle 3D Tilt Effect
  //   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  //     if (!cardRef.current) return;

  //     const rect = cardRef.current.getBoundingClientRect();
  //     const x = e.clientX - rect.left;
  //     const y = e.clientY - rect.top;

  //     const centerX = rect.width / 2;
  //     const centerY = rect.height / 2;

  //     const rotateX = ((y - centerY) / centerY) * -8;
  //     const rotateY = ((x - centerX) / centerX) * 8;
  //     const glowX = (x / rect.width) * 100;
  //     const glowY = (y / rect.height) * 100;

  //     setTiltStyle({
  //       transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
  //       boxShadow: `${(glowX - 50) * 1.5}px ${(glowY - 50) * 1.5}px 30px rgba(0,0,0,0.2)`
  //     });
  //   };

  const handleMouseEnter = () => {
    setIsHovering(true);
    setCurrentImageIndex(0); // Always start from the first image when re-entering
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setCurrentImageIndex(0); // Reset to the first image when leaving
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      boxShadow: "0px 0px 0px rgba(0,0,0,0)",
      transition: "transform 0.5s ease, box-shadow 0.5s ease",
    });
  };

  // TIMER LOGIC: Cycle images while hovering
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isHovering) {
      interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) =>
          prevIndex === project.images.length - 1 ? 0 : prevIndex + 1,
        );
      }, 1200); // Change image every 1.2 seconds
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovering, project.images.length]);

  return (
    <>
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="h-[450px] relative rounded-sm overflow-hidden group cursor-pointer transition-shadow duration-300"
        style={tiltStyle}
      >
        {/* 
        Single Image Display with Fade Transition 
        We render only 1 image div here, and swap the URL based on state
      */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${project.images[currentImageIndex]})`,
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 z-10"></div>

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
          <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:translate-y-[-6px] transition-transform duration-300">
            {project.title}
          </h3>
          <p className="text-gray-300 text-sm mb-6 line-clamp-2 group-hover:opacity-100 opacity-90 transition-opacity duration-300">
            {project.description}
          </p>

          <div className="flex items-center text-white text-sm font-medium hover:text-blue-200 transition-colors group/link">
            <span>Read more</span>
            <ArrowUpRight
              size={16}
              className="ml-1 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
            />
          </div>
        </div>
      </div>
    </>
  );
};

const NewsAndEvents: React.FC = () => {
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
    <section className="w-full max-w-7xl mx-auto py-16 bg-[#F5F9FF]">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between px-8 items-start md:items-end mb-12 gap-6 ">
        <div className="max-w-2xl">
          <motion.span
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            
            className="text-3xl md:text-4xl   font-bold bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] text-center bg-[length:200%_100%] bg-clip-text text-transparent mb-4 tracking-tight "
          >
            Latest News & Events
          </motion.span>
          <SoftBlurIn className="text-gray-500 text-sm md:text-sm max-w-2xl mx-auto mt-2 block">
            Discover recent updates, success stories, product launches, and
            events happening across our organization.
          </SoftBlurIn>
        </div>

        {/* Custom Navigation & Timer Controls */}
        <div className="flex items-center gap-2 relative z-20">
          {/* Play/Pause Button */}
          <button
            onClick={toggleAutoplay}
            className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700 cursor-pointer"
            aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-muted-foreground" />
            ) : (
              <Play className="w-4 h-4 text-muted-foreground" />
            )}
          </button>

          {/* Navigation Arrows */}
          <button
            className="prev-el p-2 rounded-full border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
            aria-label="Scroll left"
          >
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            className="next-el p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors text-gray-700 cursor-pointer"
            aria-label="Scroll right"
          >
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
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
          spaceBetween={24}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
            1280: { slidesPerView: 3.2 },
          }}
          loop={true}
          autoplay={{
            delay: 1500,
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
      <div className="flex justify-center space-y-5 my-7">
        <Button label="View More" />
      </div>
    </section>
  );
};

export default NewsAndEvents;
