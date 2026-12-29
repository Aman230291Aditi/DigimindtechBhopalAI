"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import Image from "next/image";
import { slides, SlideType } from "../lib/slider-data";
import Link from "next/link";

// ... variants

export default function HeroSlider() {
  const [[current, direction], setCurrent] = useState<[number, number]>([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const currentIndex = current;
  const wrappedIndex =
    ((currentIndex % slides.length) + slides.length) % slides.length;
  const currentSlide = slides[wrappedIndex];

  const paginate = useCallback(
    (newDirection: number) => {
      setCurrent([currentIndex + newDirection, newDirection]);
      resetAutoPlay();
    },
    [currentIndex],
  );

  const goTo = useCallback(
    (index: number) => {
      const newDirection = index > currentIndex ? 1 : -1;
      setCurrent([index, newDirection]);
      resetAutoPlay();
    },
    [currentIndex],
  );

  const resetAutoPlay = () => {
    if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    if (!isAutoPlaying) return;

    autoPlayTimer.current = setInterval(() => {
      setCurrent(([prev]) => [prev + 1, 1]);
    }, 5000);
  };

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isAutoPlaying, currentIndex]);

  // Mouse parallax handler
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x * 20); // Max 20px shift
      mouseY.set(y * 20);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paginate]);
  const MotionLink = motion.create(Link);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero Slider"
      onMouseMove={handleMouseMove}
      tabIndex={-1}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide.id}
          custom={direction}
          //   variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
          }}
          className="absolute inset-0 h-full w-full"
        >
          {/* Background with parallax */}
          <motion.div
            className="absolute inset-0"
            style={{
              x: springX,
              y: springY,
            }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 5, ease: "linear" }}
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          </motion.div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6 lg:px-16 xl:px-24">
              <div className="flex items-end justify-between">
                <motion.div className="max-w-3xl">
                  {/* Title with clip reveal */}
                  <div className="overflow-hidden mb-6">
                    <motion.h1
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{
                        delay: 0.4,
                        duration: 0.8,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      className="text-3xl font-black tracking-wide text-white sm:text-6xl lg:text-4xl xl:text-5xl"
                    >
                      {currentSlide.title}
                    </motion.h1>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="max-w-xl text-lg font-light leading-relaxed text-white/80 sm:text-xl"
                  >
                    {currentSlide.description}
                  </motion.p>

                  <MotionLink
                    href={currentSlide.url}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255,255,255,0.2)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-10 inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-white backdrop-blur-md transition-all"
                  >
                    Know More
                    <ChevronRight size={18} />
                  </MotionLink>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Bar with dots */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10">
        <motion.div
          key={currentSlide.id}
          className="h-full bg-gradient-to-r from-coral-500  bg-[linear-gradient(to_right,rgb(var(--color-primary-green)),rgb(var(--color-primary-blue)))]  "
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          onAnimationComplete={() => {
            if (isAutoPlaying) setCurrent(([prev]) => [prev + 1, 1]);
          }}
        />
        {/* Dot indicators */}
        {/* <div className="absolute -top-1 left-0 right-0 flex justify-between px-4">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                wrappedIndex === index
                  ? "bg-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                  : "bg-white/40"
              }`}
            />
          ))}
        </div> */}
      </div>

      {/* Slide number */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className=" absolute bottom-10 right-15 z-20 mb-2 text-6xl font-light text-white/20 md:text-8xl"
      >
        {String(wrappedIndex + 1).padStart(2, "0")}
        <span className="text-xl md:text-2xl text-white/50 ml-2">
          / {String(slides.length).padStart(2, "0")}
        </span>
      </motion.div>

      {/* Autoplay toggle */}
      <button
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="absolute bottom-25 right-14 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all hover:bg-white/20"
        aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        {isAutoPlaying ? (
          <Pause size={16} className="text-white" />
        ) : (
          <Play size={16} className="text-white" />
        )}
      </button>

      {/* Pill-shaped dots */}
      <div className="absolute bottom-10 right-11 flex ">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => goTo(index)}
            style={{
              width: "20px",
              height: "6px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "inline-block",
              backgroundColor: wrappedIndex === index ? "#3b82f6" : "#b0b0b0",
              position: "relative",
              marginRight: "15px",
            }}
            className={`transition-all duration-300 ease-in-out ${
              wrappedIndex === index ? "active-dot" : ""
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      {/* <button
        onClick={() => paginate(-1)}
        className="group absolute left-4 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all hover:bg-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] md:left-8"
        aria-label="Previous slide"
      >
        <ChevronLeft
          className="text-white transition-transform group-hover:scale-110"
          size={28}
        />
      </button>

      <button
        onClick={() => paginate(1)}
        className="group absolute right-4 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all hover:bg-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] md:right-8"
        aria-label="Next slide"
      >
        <ChevronRight
          className="text-white transition-transform group-hover:scale-110"
          size={28}
        />
      </button> */}

      <div className="sr-only" aria-live="polite">
        Showing slide {wrappedIndex + 1} of {slides.length}:{" "}
        {currentSlide.title}
      </div>
    </section>
  );
}
