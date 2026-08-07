"use client";

import Image from "next/image";
import { Plus, X } from "lucide-react";
import { motion, Variants, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";
import StaggerFromCenter from "./StaggerFromCenterProps";
import SoftBlurIn from "./SoftBlurInProps";
import BottomUpLetters from "./BottomUpLetters";

// --- DATA (Added Bio field for the Sidebar) ---
const leaders = [
  {
    id: 1,
    name: "Indar Rathore",
    designation: "Chief Technical Officer",
    image: "/images/teams/team5.jpg",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 2,
    name: "Abhinav Mandora",
    designation: "Manager Product Development",
    image: "/images/teams/abhinav.jpg",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 3,
    name: "Rajendra Parahua",
    designation: "Manager Business Development",
    image: "/images/teams/team6.jpg",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 4,
    name: "Abhinav Mandora",
    designation: "Manager Product Development",
    image: "/images/teams/abhinav.jpg",
    linkedin: "",
    twitter: "",
    email: "",
  },
];

// --- VARIANTS ---
const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  hover: { y: -8, boxShadow: "0px 20px 40px rgba(0,0,0,0.15)" },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -10 },
  visible: { opacity: 1, scale: 1, rotate: 0 },
};

// --- LEADER CARD COMPONENT (With your exact styles & Sidebar Trigger) ---
const LeaderCard = ({ leader }: { leader: (typeof leaders)[0] }) => {
  const controls = useAnimation();
  return (
    <div
      className="group relative overflow-visible rounded-md transition-all duration-300"
      onMouseEnter={() => controls.start("visible")}
      onMouseLeave={() => controls.start("hidden")}
    >
      {/* Background cutout div */}
      <div className="bg-white rounded-xl absolute inset-0 z-0 m-0 w-full h-full [clip-path:polygon(100%_0,100%_calc(100%-65px),calc(100%-49px)_calc(100%-47px),calc(100%-65px)_100%,0_100%,0_0)]"></div>

      {/* Image */}
      <div className="relative m-2 h-[320px] overflow-hidden rounded-md">
        {/* CLICK TRIGGER FOR SIDEBAR */}
        <button className="w-full h-full relative block">
          <Image
            src={leader.image}
            alt={leader.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
          />
        </button>

        {/* Bottom Right LinkedIn Icon (Always visible) */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 z-20 flex h-6 w-6 items-center justify-center rounded-sm bg-white/10 backdrop-blur-md border border-white/20 text-white hover:text-blue-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            viewBox="0 0 25 24"
            fill="none"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.33301 3.24268C4.50458 3.24268 3.83301 3.91425 3.83301 4.74268V19.7427C3.83301 20.5711 4.50458 21.2427 5.33301 21.2427H20.333C21.1614 21.2427 21.833 20.5711 21.833 19.7427V4.74268C21.833 3.91425 21.1614 3.24268 20.333 3.24268H5.33301ZM9.35377 7.2454C9.3594 8.20165 8.64362 8.79087 7.79424 8.78665C6.99408 8.78243 6.29658 8.1454 6.3008 7.24681C6.30502 6.40165 6.97299 5.72243 7.84065 5.74212C8.72096 5.76181 9.3594 6.40728 9.35377 7.2454ZM13.1127 10.0044H10.5927H10.5913V18.5643H13.2547V18.3646C13.2547 17.9847 13.2544 17.6047 13.2541 17.2246C13.2533 16.2108 13.2524 15.1959 13.2576 14.1824C13.259 13.9363 13.2702 13.6804 13.3335 13.4455C13.5711 12.568 14.3601 12.0013 15.2404 12.1406C15.8057 12.2291 16.1797 12.5568 16.3372 13.0898C16.4343 13.423 16.4779 13.7816 16.4821 14.129C16.4935 15.1766 16.4919 16.2242 16.4903 17.2719C16.4897 17.6417 16.4891 18.0117 16.4891 18.3815V18.5629H19.161V18.3576C19.161 17.9056 19.1608 17.4537 19.1605 17.0018C19.16 15.8723 19.1594 14.7428 19.1624 13.6129C19.1638 13.1024 19.109 12.599 18.9838 12.1054C18.7968 11.3713 18.4101 10.7638 17.7815 10.3251C17.3357 10.0129 16.8463 9.81178 16.2993 9.78928C16.237 9.78669 16.1742 9.7833 16.1111 9.77989C15.8314 9.76477 15.5471 9.74941 15.2797 9.80334C14.5147 9.95662 13.8426 10.3068 13.3349 10.9241C13.2759 10.9949 13.2182 11.0668 13.1321 11.1741L13.1127 11.1984V10.0044ZM6.51465 18.5671H9.16543V10.01H6.51465V18.5671Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>

      {/* Text Content */}
      <div className="py-4 pl-3 pr-10 relative z-11">
        <h3 className="text-xl font-semibold">{leader.name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
          {leader.designation}
        </p>
      </div>

      {/* Bottom Right SVG Fill */}
      <svg
        className="absolute bottom-0 right-0 z-10 h-[77px] w-[75px]"
        viewBox="0 0 87 90"
        fill="none"
      >
        <path
          fill="#FFFFFF"
          d="M35.43 45.104 23.71 81.57A12.146 12.146 0 0 1 12.145 90C5.438 90 0 84.562 0 77.854V16C0 7.163 7.163 0 16 0h55c8.837 0 16 7.163 16 16v2c0 8.837-7.163 16-16 16H50.663a16 16 0 0 0-15.232 11.104Z"
        />
      </svg>

      {/* Green Button */}
      <button className="absolute bottom-0 right-0 z-20 flex h-10 w-[41px] items-center justify-center">
        <i className="btn-icon relative inline-flex overflow-hidden p-2.5 w-[51px] h-full bg-transparent transition-transform duration-600 ease-[cubic-bezier(.25,1,.5,1)] origin-right scale-100 group-hover:scale-[0.875]">
          <svg
            className="absolute top-0 left-0 w-full h-full z-10"
            xmlns="http://www.w3.org/2000/svg"
            width="51"
            height="48"
            fill="none"
            viewBox="0 0 51 48"
          >
            <path
              d="M6.728 9.09A12 12 0 0 1 18.369 0H39c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12.37C4.561 48-1.167 40.663.727 33.09l6-24Z"
              className="transition-colors duration-600 ease-[cubic-bezier(.25,1,.5,1)] fill-[#12e408] group-hover:fill-[#06a5e7]"
            />
          </svg>
        </i>
      </button>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function BusinessPage() {
  return (
    <section className="bg-[#F6F5F2] pt-10 pb-10 relative border-t border-white">
      {/* SIDEBAR OVERLAY */}

      <div className="mx-auto max-w-[1600px] px-6">
        <div className="grid  gap-5 py-5">
          {/* Left Content */}
          <div className="h-fit">
            <div className="flex gap-1 items-start">
              <div className="w-[50px] h-[50px]  z-10 pointer-events-none transform ">
                <svg
                  version="1.2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300 297"
                >
                  <g id="Digimind_fav-removebg-preview">
                    <path
                      id="Path 0"
                      className="s0"
                      d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                    ></path>
                    <path
                      id="Path 1"
                      className="s1"
                      d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                    ></path>
                  </g>
                </svg>
              </div>
              <div className="realtive pt-2">
                <SoftBlurIn className="text-4xl md:text-4xl font-bold text-[#2D56D7] leading-tight">
                  Leadership Team
                </SoftBlurIn>
                <p className=" text-gray-500 text-md leading-relaxed  max-w-5xl">
                  Our Leadership Team embodies our mission, combining expertise
                  in synthetic biology, chemistry and AI to transform human
                  health and aging.
                </p>
              </div>
            </div>
          </div>
       
          {/* Cards Grid */}
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {leaders.map((leader, index) => (
            <LeaderCard key={index} leader={leader} />
          ))}
        </div>
      </div>
    </section>
  );
}
