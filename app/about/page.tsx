"use client";

import StackinCard from "../components/About/StackingCard";
import StaggerFromCenter from "../components/About/StaggerFromCenterProps";
import {  useRef } from "react";
import { motion } from "framer-motion";
const aboutData = [
  {
    year: "2010",
    title: "Foundation",
    description:
      "DIGIMIND, established in 2010, is a fast-growing enterprise solutions company delivering multi-tenant cloud and mobile-based enterprise software.\n\nDIGIMIND Technology offers a comprehensive range of IT services, including business process solutions, next-generation mobility solutions, consulting solutions, managed services, and e-commerce solutions. We serve clients across Manufacturing, Supply Chain, Healthcare, Automotive, Education, Hospitality, Financial Services, and Telecommunications.",

    link: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop",
    color: "#5196fd",
  },
  {
    year: "2011 – 2018",
    title: "WE VALUE OUR PEOPLE",
    description:
      "EVERYONE, EVERYWHERE, EVERY DAY Acting with integrity – honouring our commitments, upholding this Code, obeying the law and acting responsibly and in good faith.\n\nShowing respect – valuing the diversity of thought and opinions, encouraging open and frank dialogue, and considering the impact of our decisions on stakeholders.\n\nBuilding trust – seeking fair resolutions, making decisions based on the merits, dealing fairly and honestly with all stakeholders and maintaining the appropriate level of transparency in our decision making.",
    link: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=500&auto=format&fit=crop",
    color: "#8f89ff",
  },
  {
    year: "2020",
    title: "WE VALUE OUR CUSTOMER",
    description:
      "We are passionate about our business, our brands and our technology. Our company’s vision – To emerge as a leader in the Indian “Information Technology” industry - through total customer satisfaction & employee motivation. To provide the industry with a broad interconnected variety of software tools that help them reach a top quality standard.",
    link: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&auto=format&fit=crop",
    color: "#13006c",
  },
  {
    year: "2022",
    title: "WE VALUE OUR INVESTORS",
    description:
      "Every day, we take the steps that show the way, with a vision for tomorrow and a plan to get there – together. Along the way, our investors put their trust in us to strive to deliver sustainable performance and create long-term value. We maintain that trust by always being honest, open, direct and reliable.",
    link: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop",
    color: "#ed649e",
  },
  {
    year: "2025 – present",
    title: "Digimind AI for the enterprise",
    description:
      "In 2025, we launched North, our turnkey AI platform for workplace productivity.\n\nSTT agentic AI and advanced retrieval allow teams to automate routine tasks, accelerate complex workflows, and surface insights securely grounded in enterprise data.",
    link: "https://images.unsplash.com/photo-1506792006437-256b665541e2?w=500&auto=format&fit=crop",
    color: "#fd521a",
  },
];

export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className="bg-[#2d56d7] text-white min-h-screen">
        {/* Hero */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
          <div
            className="absolute inset-0
    bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(#ffffff14_1px,transparent_1px)]
    [background-size:54px_54px]
    [-webkit-mask-image:radial-gradient(50%_80%_at_50%_0,white_70%,transparent_100%)]
    [mask-image:radial-gradient(50%_80%_at_50%_0,white_70%,transparent_100%)]"
          />

          {/* <AppleHelloEnglishEffect speed={1.1} />

              <h1 className="text-2xl font-bold">Vietnamese</h1>
              <AppleHelloVietnameseEffect speed={1.1} /> */}
          <div className="relative z-10 max-w-4xl pt-4">
            <div className="py-4">
              <StaggerFromCenter className="text-lg lg:text-md font-bold leading-tight py-5">
                ABOUT
              </StaggerFromCenter>
            </div>

            <StaggerFromCenter className="text-5xl md:text-5xl text-white-400 font-bold leading-tight">
              Transforming Businesses
            </StaggerFromCenter>
          </div>
          <div>
            <StaggerFromCenter className="text-5xl md:text-5xl text-white-400 font-bold leading-tight">
              with Digimind AI Powered Smart Solutions
            </StaggerFromCenter>
          </div>
          <div>
            <div className="py-4">
              <StaggerFromCenter className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
                Digimind builds foundational models and AI solutions that help
                teams turn everyday effort into extraordinary impact.
              </StaggerFromCenter>
            </div>

            <div className="flex py-4 items-center justify-center">
              <motion.span
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              >
                <svg
                  version="1.2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300 297"
                  className="w-40 h-40"
                >
                  <g id="Digimind_fav-removebg-preview">
                    <path
                      className="fill-white"
                      d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                    />
                    <path
                      className="fill-white"
                      d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                    />
                  </g>
                </svg>
              </motion.span>
            </div>
          </div>
        </section>
      </div>
      <StackinCard projects={aboutData} />

      <section
      ref={sectionRef}
      className="bg-gradient-to-b text-center from-[#f9f6ef] via-[#f6f0e3] via-[#f1e8d7] to-[#ebe0ca] py-20 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <StaggerFromCenter className="text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight">
          WHO WE ARE
        </StaggerFromCenter>

        {/* Container for the three cards – no drag on this parent */}
        <div className="relative flex items-center justify-center gap-8 py-4">
          
          {/* Left Card – independently draggable */}
          <motion.img
            src="/images/444.png"
            alt="Left"
            className="w-80 object-contain cursor-grab active:cursor-grabbing"
            initial={{ x: -150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            // 👇 Drag props for this card
            drag
            dragConstraints={sectionRef}   // bound to the section
            dragElastic={0.1}              // slight bounce at edges
            dragMomentum={false}           // stop instantly (or set to true for fling)
          />

          {/* Center Card – independently draggable */}
          <motion.img
            src="/images/333.png"
            alt="Center"
            className="w-90 object-contain cursor-grab active:cursor-grabbing"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            drag
            dragConstraints={sectionRef}
            dragElastic={0.1}
            dragMomentum={false}
          />

          {/* Right Card – independently draggable */}
          <motion.img
            src="/images/555.png"
            alt="Right"
            className="w-80 object-contain cursor-grab active:cursor-grabbing"
            initial={{ x: 150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            drag
            dragConstraints={sectionRef}
            dragElastic={0.1}
            dragMomentum={false}
          />

        </div>
      </div>
    </section>
    </>
  );
}
