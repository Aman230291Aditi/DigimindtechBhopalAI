"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const floatAnimation: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: [0, -10, 0],
    transition: {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "mirror",
    }
  }
};

export default function Solutionss() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-white px-6 md:px-12 py-12">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* --- Left Column: Text & CTA --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start space-y-6 max-w-lg lg:col-span-4"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-md font-bold text-black tracking-tight leading-[1.1]"
          >
            Turn insights into action
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-500 leading-relaxed"
          >
            TLDR helps you consume content faster and always extracts what
            matters.
          </motion.p>

          <motion.div variants={itemVariants} className="pt-2">
            <button className="group relative flex items-center gap-4 bg-black text-white font-medium px-6 py-3.5 rounded-xl transition-all hover:bg-gray-800 hover:scale-105 active:scale-95 shadow-lg">
              <span className="text-base">Get Started Free</span>
              <div className="flex items-center justify-center w-8 h-8 bg-white rounded-full text-black transition-transform group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" strokeWidth={3} />
              </div>
            </button>
          </motion.div>
        </motion.div>

        {/* --- Right Column: Feature Card --- */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-[#f5f5f5] rounded-3xl lg:col-span-8 p-8 flex flex-col md:flex-row gap-8 w-full shadow-sm"
        >
          {/* Card Text Content */}
          <div className="flex-1 flex flex-col justify-center space-y-4 md:pl-2">
            <div className="inline-flex items-center justify-center w-10 h-8 bg-gray-200/80 rounded-lg text-xs font-semibold text-gray-500">
              01
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-black">
              Summarize content
            </h3>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-xs">
              Articles, videos, podcasts, PDFs, research papers — TLDR handles
              them all.
            </p>
          </div>

          {/* Card Image / Graphic Placeholder */}
          <motion.div
            variants={floatAnimation} // Apply the float animation here
            initial="hidden"
            animate="visible" // Ensure initial load animation completes before floating
            className="flex-1 relative w-full min-h-[200px] md:min-h-[250px] rounded-xl overflow-hidden bg-gradient-to-br from-gray-400 via-gray-300 to-gray-500 shadow-inner flex items-center justify-center"
          >
            {/* 
                NOTE: In your real project, replace this SVG with:
                <Image src="/your-image.png" alt="Summarize" fill className="object-cover" />
             */}
            <SummarizeIcon className="w-3/4 h-3/4 text-white/90 drop-shadow-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Custom SVG Icon to replicate the image styling without external assets
function SummarizeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Abstract Shape that looks like a document with handles */}
      <path
        d="M4 7c0-1.5 1-2.5 2.5-2.5h11C19 4.5 20 5.5 20 7v12c0 1.5-1 2.5-2.5 2.5h-11C5 21.5 4 20.5 4 19V7Z"
        fill="currentColor"
        stroke="none"
        opacity="0.9"
      />
      <path d="M9 9h6" strokeWidth="2.5" />
      <path d="M9 13h4" strokeWidth="2.5" />
      <path d="M9 17h5" strokeWidth="2.5" />

      {/* Side handles */}
      <path
        d="M2 10C2 9 2 8 3 8h1v8H3c-1 0-1-1-1-2v-4Z"
        fill="currentColor"
        stroke="none"
        opacity="0.6"
      />
      <path
        d="M22 10C22 9 22 8 21 8h-1v8h1c1 0 1-1 1-2v-4Z"
        fill="currentColor"
        stroke="none"
        opacity="0.6"
      />
    </svg>
  );
}
