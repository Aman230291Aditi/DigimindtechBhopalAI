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

const industriesItems = [
  "E-Governance",
  "Sport and Welfare",
  "Public Safety & Emergency Services",
  "Irrigation and Water Supply",
  "Manufacturing",
  "Construction and Infrastructures",
  "Fintech",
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

      {/* Industries Marquee */}
      <div className="w-full overflow-hidden bg-amber-100 py-6">
        <motion.div
          className="flex w-max items-center"
          animate={{
            x: ["0%", "-33.333%"],
          }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {industriesItems.map((item, index) => (
            <div
              key={index}
              className="mx-8 flex shrink-0 items-center gap-2 whitespace-nowrap"
            >
              <span>
                <svg
                  version="1.2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300 297"
                  className="w-4 h-4"
                >
                  <g id="Digimind_fav-removebg-preview">
                    <path
                      id="Path 0"
                      className="s0"
                      d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                    />
                    <path
                      id="Path 1"
                      className="s1"
                      d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                    />
                  </g>
                </svg>
              </span>
              <span className="font-bold text-sm md:text-base text-gray-800">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
