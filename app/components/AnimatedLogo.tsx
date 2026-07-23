"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AnimatedLogo() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Scale + fade effect on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <div
      ref={ref}
      className="h-[200vh] flex items-center justify-center bg-black"
    >
      <motion.div
        style={{ scale, opacity }}
        className="relative flex items-center justify-center"
      >
        {/* Glow background */}
        <div className="absolute w-64 h-64 bg-purple-500 blur-3xl opacity-40 rounded-full animate-pulse"></div>

        {/* Logo */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="z-10 text-white text-5xl font-bold tracking-widest"
        >
          LOGO
        </motion.div>
      </motion.div>
    </div>
  );
}