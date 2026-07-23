"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const PremiumScrollText = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const text =
    "To foster modern business culture and elevate the global competitiveness of Ukrainian entrepreneurs.";

  const words = text.split(" ");

  return (
    <div className="min-h-[200vh] bg-white flex items-center justify-center">
      <div
        ref={containerRef}
        className="max-w-5xl px-6 flex flex-col gap-10"
      >
        {/* Heading */}
        <h1 className="text-7xl font-bold">Mission</h1>

        {/* Animated Text */}
        <p className="text-3xl leading-relaxed flex flex-wrap">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;

            const opacity = useTransform(
              scrollYProgress,
              [start, end],
              [0.2, 1]
            );

            const blur = useTransform(
              scrollYProgress,
              [start, end],
              ["8px", "0px"]
            );

            const color = useTransform(
              scrollYProgress,
              [start, end],
              ["#9ca3af", "#000000"]
            );

            return (
              <motion.span
                key={i}
                style={{
                  opacity,
                  filter: `blur(${blur})`,
                  color,
                }}
                className="mr-2"
              >
                {word}
              </motion.span>
            );
          })}
        </p>
      </div>
    </div>
  );
};

export default PremiumScrollText;