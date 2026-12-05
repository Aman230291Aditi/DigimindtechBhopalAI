"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

/* =========================================================
   AWARDS JSON
========================================================= */

const awards = {
  Industry: {
    heading: "Leader on G2",
    badges: [
      {
        title: "Amarna",
        image: "/images/awards/1.png",
      },
      {
        title: "Amarsasasna",
        image: "/images/awards/2.png",
      },
      {
        title: "sasasAmarna",
        image: "/images/awards/3.png",
      },
    ],
  },
  Local: {
    heading: "Recognized in the industry",
    badges: [
      {
        title: "Amarna",
        image: "/images/awards/1.png",
      },
      {
        title: "Amarsasasna",
        image: "/images/awards/1.png",
      },
      {
        title: "sasasAmarna",
        image: "/images/awards/1.png",
      },
    ],
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function Awards() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-5">
           <motion.h2
                   initial="hidden"
                   animate="visible"
                   custom={1}
                   variants={textVariants}
                   className="text-5xl md:text-5xl lg:text-5xl font-bold text-center text-gray-900 leading-tight tracking-tight mb-15"
                 >
                   Awards and {" "}
                   <motion.span
                     className="bg-[linear-gradient(90deg,#2d56d7,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
                     animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                     transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                   >
                     Achievments
                   </motion.span>
                 </motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* =========================================
              LEFT - G2
          ========================================= */}
          <div className="border-b border-[#eeeeee] pb-[60px] lg:border-b-0 lg:border-r">
            <h2 className="mb-[32px] text-center text-[21px] font-semibold text-black">
              {awards.Industry.heading}
            </h2>

            <div className="flex justify-center gap-[38px]">
              {awards.Industry.badges.map((badge, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center group  overflow-visible bg-white transition-all duration-300 bg-linear-to-b p-1 from-white to-white/20 border border-[#d0d0d0] relative "
                >
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -left-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -left-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -right-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -right-0.5 z-20"></div>

                  <img
                    src={badge.image}
                    alt={badge.title}
                    className="h-auto w-[100px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Local */}
          <div className="">
            <h2 className="mb-8 text-center text-[21px] font-semibold text-black">
              {awards.Local.heading}
            </h2>

            <div className="flex items-center justify-center gap-8">
              {awards.Local.badges.map((badge, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center group  overflow-visible bg-white transition-all duration-300 bg-linear-to-b p-1 from-white to-white/20 border border-[#d0d0d0]  relative "
                >
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -left-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -left-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -right-0.5 z-20"></div>
                  <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -right-0.5 z-20"></div>

                  <img
                    src={badge.image}
                    alt={badge.title}
                    className="h-auto w-[100px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
