"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence , Variants} from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const textVariants: Variants  = {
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

const testimonials = [
  {
    id: 1,
    quote:
      "Digimind delivered huge savings, reduced stress and significantly improved our service levels.",
    name: "CFO - Bharat Benz ",
    role: "Design Director",
    company: "Bharat Benz",
    image:
      "https://plus.unsplash.com/premium_photo-1689551671541-31a345ce6ae0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXZhdGFyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    quote:
      "We greatly appreciate Digimind services and efforts. Cockpit system was designed and delivered in less than 6 weeks",
    name: "Manager - Daimler",
    role: "Manager",
    company: "Daimler",
    image:
      "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGF2YXRhcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 3,
    quote:
      "We are pleased with the workforce & facility management system. It did helped us to save a lot of manual work.",
    name: "Country Head - ISS",
    role: "Country Head",
    company: "ISS",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
   {
    id: 4,
    quote:
      "Digimind provided an amazing product and we are satisfied with the results.",
    name: "GM - Wurth",
    role: "General Manager",
    company: "Wurth",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
    {
    id: 5,
    quote:
      "The team is quick in responding and really cares for their client success.",
    name: "President - CII",
    role: "President",
    company: "CII",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const active = testimonials[activeIndex];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Auto-play functionality
  useEffect(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Only start auto-play if not paused and not hovering
    if (!isPaused && !isHovering) {
      intervalRef.current = setInterval(nextTestimonial, 4000); // Change every 4 seconds
    }

    // Cleanup on unmount or when dependencies change
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPaused, isHovering]);

  // Reset timer when manually navigating
  const handleManualNavigate = (index: number) => {
    setActiveIndex(index);
    // Reset the interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    // Restart auto-play if not paused
    if (!isPaused && !isHovering) {
      intervalRef.current = setInterval(nextTestimonial, 4000);
    }
  };

  const togglePause = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPaused(!isPaused);
  };

  return (
    <div className="relative overflow-hidden w-full space-y-15 py-15">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/V1-Draft.mp4" type="video/mp4" />
      </video>
{/* Dark Overlay */}
  <div className="absolute inset-0 bg-white/30 h-full"></div>
      <div className="w-full max-w-5xl mx-auto px-6 py-15">
        <div className="space-y-2 mb-10 relative z-9">
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0}
            variants={textVariants}
            className="text-3xl md:text-3xl text-center lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
          >
            Trusted by the best
          </motion.h1>

          <motion.h2
            initial="hidden"
            animate="visible"
            custom={1}
            variants={textVariants}
            className="text-3xl md:text-3xl text-center lg:text-4xl font-bold text-gray-900"
          >
            <motion.span
              className="bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] text-center bg-[length:200%_100%] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              Read what people are saying
            </motion.span>
          </motion.h2>
        </div>
        <div
          className="relative grid grid-cols-[1fr_auto] gap-12 items-center cursor-pointer group"
          onClick={nextTestimonial}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Left: Quote Content */}
          <div className="space-y-8">
            {/* Company Tag */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.company}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary font-semibold "
              >
                <span className="w-8 h-px bg-muted-foreground/50" />
                {active.company}
              </motion.div>
            </AnimatePresence>

            {/* Quote */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl md:text-4xl font-light leading-[1.3] tracking-tight text-foreground"
                >
                  {active.quote}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Author Info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-px bg-foreground/20" />
                <div>
                  <p className="text-sm font-medium text-foreground ">
                    {active.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{active.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Visual Element */}
          <div className="relative w-48 h-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(20px)", scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <div className="w-full h-full rounded-2xl overflow-hidden border border-border/50">
                  <img
                    src={active.image || "/placeholder.svg"}
                    alt={active.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Click indicator */}
            <motion.div
              animate={{
                opacity: isHovering ? 1 : 0,
                scale: isHovering ? 1 : 0.8,
              }}
              transition={{ duration: 0.2 }}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-muted-foreground"
            >
              <span>Next</span>
              <ArrowUpRight className="w-3 h-3" />
            </motion.div>
          </div>

          {/* Progress Dots */}
          <div className="absolute -bottom-16 left-0 flex items-center gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  handleManualNavigate(index);
                }}
                className="relative p-1 group/dot"
              >
                <span
                  className={`
                  block w-2 h-2 rounded-full transition-all duration-300
                  ${
                    index === activeIndex
                      ? "bg-foreground scale-100"
                      : "bg-muted-foreground/30 scale-75 hover:bg-muted-foreground/50 hover:scale-100"
                  }
                `}
                />
                {index === activeIndex && (
                  <motion.span
                    layoutId="activeDot"
                    className="absolute inset-0 border border-foreground/30 rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Pause/Play Button */}
          <button
            onClick={togglePause}
            className="absolute -bottom-16 right-0 p-2 rounded-full hover:bg-muted/20  shadow-[0_0_0_1px_rgb(0_0_0_/_0.05)] transition-colors z-10"
            aria-label={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? (
              <Play className="w-4 h-4 text-muted-foreground" />
            ) : (
              <Pause className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}