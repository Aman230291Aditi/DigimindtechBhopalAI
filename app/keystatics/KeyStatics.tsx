"use client";
import { animate, motion, useMotionValue, Variants } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Button from "../components/Button"; // ensure this path exists

// Variants for text animations
const textVariants: Variants = {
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

// Variants for the stats grid (staggered)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.5,
    },
  },
};

const statVariants :Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const keystats = [
  { label: "Team", target: 60, suffix: "+", decimal: 1 },
  { label: "Satisfied Clients", target: 120, suffix: "+", decimal: 0 },
  { label: "Activated Projects", target: 345, suffix: "", decimal: 0 },
  { label: "Delivery Centers", target: 2, suffix: "", decimal: 0 },
];



export default function KeyStatics() {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState("0.0");
  const [hasAnimated, setHasAnimated] = useState(false);
  const keystatics = useRef<HTMLDivElement>(null);

  // Refs to store animation controls and unsubscribe for cleanup
  const animationRef = useRef<any>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            // Start the count animation (only for the first stat – adjust as needed)
            const controls = animate(count, 60, {
              duration: 2.5,
              ease: "easeOut",
            });
            animationRef.current = controls;

            const unsubscribe = count.on("change", (latest) => {
              setDisplayValue(latest.toFixed(1));
            });
            unsubscribeRef.current = unsubscribe;

            // Automatically unsubscribe after animation ends (optional)
            const timeout = setTimeout(() => {
              if (unsubscribeRef.current) {
                unsubscribeRef.current();
                unsubscribeRef.current = null;
              }
            }, 2600);

            // Store timeout for cleanup
            animationRef.current = { controls, timeout };
          }
        });
      },
      { threshold: 0.3 }, // removed invalid 'once: true'
    );

    const currentRef = keystatics.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();

      // Clean up animation and subscription
      if (animationRef.current) {
        if (typeof animationRef.current.stop === "function") {
          animationRef.current.stop();
        }
        if (animationRef.current.timeout) {
          clearTimeout(animationRef.current.timeout);
        }
      }
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, [count, hasAnimated]);

  return (
    <>
      <div
        ref={keystatics}
        className="min-h-screen bg-[url('/images/demo-corporate-bg-03.png')] bg-center bg-no-repeat flex flex-col items-center justify-center bg-gradient-to-b from-white to-[#f3f1ff] py-5 px-4 relative overflow-hidden"
      >
        <div className="max-w-4xl w-full text-center space-y-12 relative z-10">
          {/* Headline Section */}
          <div className="space-y-2">
            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0}
              variants={textVariants}
              className="text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
            >
              Innovative Consulting
            </motion.h1>

            <motion.h2
              initial="hidden"
              animate="visible"
              custom={1}
              variants={textVariants}
              className="text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
            >
              for a{" "}
              <motion.span
                className="bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                Dynamic Business Environment
              </motion.span>
            </motion.h2>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={textVariants}
              className="text-gray-500 text-sm md:text-sm max-w-2xl mx-auto mt-2"
            >
              We offer innovative consulting to help your business excel in a
              dynamic world
            </motion.p>
          </div>

          {/* Stats Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-4"
          >
            {keystats.map((stat, idx) => (
              <motion.div variants={statVariants} key={idx}>
                <motion.div
                  className="text-5xl md:text-6xl font-bold bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {stat.target}
                  {stat.suffix}
                </motion.div>
                <span className="text-gray-500 text-sm md:text-base font-medium mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <Button href="/" label="Get Started Now" />
          </motion.div>

          {/* Footer Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="space-y-1 mt-8"
          >
            <p className="text-gray-500 max-w-xl mx-auto">
              Driving Business Growth through Innovation
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-600 text-sm font-medium hover:text-black transition-colors cursor-pointer group">
              <p className="text-gray-500 mx-auto">
                We give you the power to grow! Explore Our Solutions
              </p>
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-3 h-3 mt-0.5 group-hover:translate-x-1 transition-transform"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg> */}
            </div>
          </motion.div>
        </div>
      </div>

   
    </>
  );
}
