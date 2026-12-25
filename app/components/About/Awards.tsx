
"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

/* =========================================
   PARTNERS & ASSOCIATIONS DATA
========================================= */

const awards = {
  Industry: {
    heading: "Partners & Associations",
    badges: [
      {
        title: "NASSCOM FOUNDATION",
        image: "/images/partners/nasscom.png",
      },
      {
        title: "BSNL",
        image: "/images/partners/BSNL.jpg",
      },
      {
        title: "Centre for Entrepreneurship Development Madhya Pradesh",
        image: "/images/partners/mpp.png",
      },
      {
        title:
          "MICRO, SMALL & MEDIUM ENTERPRISES (MSMEs)",
        image: "/images/partners/msme-1.jpeg",
      },
      {
        title: "CONFEDERATION OF INDIAN INDUSTRY",
        image: "/images/partners/logo-cii_parent_body.jpg",
      },
    ],
  },
};

/* =========================================
   ANIMATION VARIANTS
========================================= */

const textVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.15,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

/* =========================================
   BACKGROUND CIRCLES
========================================= */

const circles = [
  { size: 75, top: "5%", left: "8%", color: "#277c59" },
  { size: 40, top: "4%", left: "16%", color: "#25a56d" },
  { size: 100, top: "10%", left: "23%", color: "#087eb7" },
  { size: 115, top: "3%", left: "30%", color: "#b0b83b" },
  { size: 90, top: "20%", left: "39%", color: "#168b7c" },
  { size: 65, top: "45%", left: "5%", color: "#5b8e4c" },
  { size: 80, top: "55%", left: "11%", color: "#81953c" },
  { size: 25, top: "70%", left: "17%", color: "#168cc2" },
  { size: 55, top: "78%", left: "23%", color: "#29946c" },
  { size: 100, top: "85%", left: "31%", color: "#17865e" },
  { size: 65, top: "75%", left: "45%", color: "#0785bb" },
  { size: 40, top: "15%", left: "48%", color: "#a5ad45" },
];



export default function Awards() {


  const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};
  return (
    <section className="relative w-full overflow-hidden bg-[#414141] py-16 md:py-20">

      {/* =========================================
          ANIMATED BACKGROUND
      ========================================= */}

      {/* <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {circles.map((circle, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full"
            style={{
              width: circle.size,
              height: circle.size,
              top: circle.top,
              left: circle.left,
              backgroundColor: circle.color,
              opacity: 0.35,
              filter: "blur(1px)",
            }}
            animate={{
              y: [0, -15, 0, 15, 0],
              x: [0, 10, 0, -10, 0],
            }}
            transition={{
              duration: 6 + index,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      </div> */}

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <div className="relative z-10 mx-auto max-w-[1200px] px-5">

        {/* Heading */}

         <motion.h2
          initial="hidden"
          animate="visible"
          custom={1}
          variants={textVariants}
          className="text-5xl md:text-5xl lg:text-5xl font-bold text-center text-gray-900 leading-tight tracking-tight mb-15"
        >
          <motion.span
            className="bg-[linear-gradient(90deg,#2d56d7,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          >
            Partnerships & Affiliations
          </motion.span>
        </motion.h2>

        {/* =========================================
            PARTNERS GRID
        ========================================= */}

        <div className="grid grid-cols-1 justify-items-center gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-y-12">

          {awards.Industry.badges.map((badge, index) => (

            <motion.div
              key={badge.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              className={`
                group flex w-full max-w-[310px] flex-col
                items-center text-center
                lg:col-span-2
                ${index === 3 ? "lg:col-start-2" : ""}
                ${index === 4 ? "lg:col-start-4" : ""}
              `}
            >

              {/* Logo Container */}

              <div className="relative flex h-[138px] w-full   rounded-[4px] items-center justify-center overflow-hidden bg-white p-5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)]">

                <img
                  src={badge.image}
                  alt={badge.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              {/* Gradient Line */}

              {/* <div className="mt-3 h-[4px] w-[135px] bg-[linear-gradient(90deg,#087ed1_0%,#16a66a_25%,#a7b735_50%,#f5b323_75%,#dc4035_100%)] transition-all duration-500 group-hover:w-[180px]" /> */}

              {/* Partner Name */}

              <h3 className="mt-3 min-h-[42px] text-center text-sm font-semibold uppercase leading-6 text-white transition-colors duration-300 group-hover:text-[#20c997] md:text-[15px]">
                {badge.title}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}
