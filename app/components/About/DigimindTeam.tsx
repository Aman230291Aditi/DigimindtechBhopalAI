"use client";

import Image from "next/image";
import { Plus, X } from "lucide-react";
import { motion, Variants, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";

// --- DATA (Added Bio field for the Sidebar) ---
const leaders = [
  {
    name: "Felix Wong, PhD",
    role: "Chief Executive Officer & Co-Founder",
    image: "/images/teams/anoop.jpg",
    bio: "Felix is driven by the conviction that biology is the ultimate engineering challenge. In his role at Integrated Bio, he leads the overall scientific vision and corporate strategy.",
  },
  {
    name: "Max Wilson, PhD",
    role: "Chief Technology Officer & Co-Founder",
    image: "/images/teams/ashish_pyasi.jpg",
    bio: "Max is driven by the conviction that biology is the ultimate engineering challenge. In his role at Integrated Bio, Max leads high-throughput screening technology and assay development. He is an Associate Professor at UC Santa Barbara, where since 2018 he has pioneered optogenetic systems. Max holds degrees in molecular biology and biophysics from Princeton.",
  },
  {
    name: "Sarah Carter",
    role: "Chief Operating Officer",
    image: "/images/teams/biren.jpg",
    bio: "Sarah is driven by building operational excellence. She manages cross-functional teams to ensure seamless integration of research and commercialization. Her expertise lies in scaling biotech startups.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
    bio: "Emily leads the research division with a focus on developing next-generation genetic screening tools. Her background in RNA biology and computational genomics allows the team to accelerate target discovery.",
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

const sidebarVariants = {
  hidden: { x: "100%", opacity: 0.5 },
  visible: { x: 0, opacity: 1 },
};

// --- LEADER CARD COMPONENT (With your exact styles & Sidebar Trigger) ---
const LeaderCard = ({
  leader,
  onSelect,
}: {
  leader: (typeof leaders)[0];
  onSelect: (leader: (typeof leaders)[0]) => void;
}) => {
  const controls = useAnimation();

  return (
    <div
      className="group  overflow-visible bg-white transition-all duration-300 bg-linear-to-b p-1 from-white to-white/20 border border-white relative  "
      onMouseEnter={() => controls.start("visible")}
      onMouseLeave={() => controls.start("hidden")}
    >
      <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -left-0.5 z-20"></div>
      <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -left-0.5 z-20"></div>
      <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -top-0.5 -right-0.5 z-20"></div>
      <div className="bg-[#CBCBCB] w-[5px] h-[5px] absolute -bottom-0.5 -right-0.5 z-20"></div>

      {/* Image */}
      <div className="relative m-1 h-[210px] overflow-hidden rounded-md">
        {/* CLICK TRIGGER FOR SIDEBAR */}
        <button
          className="w-full h-full relative block"
          onClick={() => onSelect(leader)}
        >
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
          {leader.role}
        </p>
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function Digimindteam() {
  const [selectedMember, setSelectedMember] = useState<
    (typeof leaders)[0] | null
  >(null);

  return (
    <section className="bg-[#F6F5F2] pt-10 pb-10 relative border-t border-white">
      <div className="mx-auto  px-6">
        {/* Left Content */}
        <div className="grid lg:grid-cols-[475px_1fr] gap-5 py-5">
          {/* Left Content */}
          <div className="h-fit">
            <h4 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-2 py-3">
              Development Team
            </h4>
          </div>
          <div className="mb-5">
            <p className=" text-3xl font-bold  leading-[1.35]  text-[#2d56d7]">
              Our Leadership Team embodies our mission, combining expertise in
              synthetic biology, chemistry and AI to transform human health and
              aging.
            </p>
          </div>
          {/* Cards Grid */}
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {leaders.map((leader, index) => (
            <LeaderCard
              key={index}
              leader={leader}
              onSelect={setSelectedMember}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
