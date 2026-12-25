"use client";

import StackinCard from "../components/About/StackingCard";
import StaggerFromCenter from "../components/About/StaggerFromCenterProps";
import { useRef } from "react";
import { motion, Variants } from "framer-motion";

import BoardofDirector from "../components/About/BoardofDirector";
import BusinessPage from "../components/About/Business";
import DevelopmentTeam from "../components/About/DevelopmentTeam";
import Awards from "../components/About/Awards";
import TrustedSection from "../components/TrustedSection";
// import {
//   AppleHelloEnglishEffect,
//   AppleHelloVietnameseEffect,
// } from "../components/About/hello-effect";
// 👇 Replace this data with your own About content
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
const longParagraph = `Lorem ipsum dolor sit amet,
  consectetur adipiscing elit. Sed do eiusmod tempor
  incididunt ut labore et dolore magna aliqua.
  Ut enim ad minim veniam, quis nostrud exercitation
   ullamco laboris nisi ut aliquip ex ea commodo
   consequat. Duis aute irure dolor in reprehenderit`;

const aboutData = [
  {
    year: "2014",
    title: "Foundation",
    description:
      "Digimind Technology Services Pvt. Ltd. is a team of experienced, energetic, and skilled IT professionals committed to delivering customized technology solutions that enhance productivity and give businesses a competitive edge in today’s evolving digital landscape.\n \n With expertise in software development, project management, and diverse business domains, we leverage moderntechnologies to address complex business challenges and streamline operations. Our capabilities span enterprise applications, web and mobile development, AI and machine learning, cloud solutions, automation, and IT consulting.\n \n Our focus is on understanding business requirements and delivering reliable, scalable, and innovative solutions that simplify operations, improve efficiency, and support long-term growth.\n \n DIGIMIND Technology can bring you the benefits of working with a partner having software skills, project management experience and domain knowledge in every aspect of Information Technology",

    link: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop",
    color: "#5196fd",
    image: "/images/banner/st1.webp",
  },
  {
    year: "",
    title: "Vision, ",
    description:
      "To emerge as a leader in the Indian “Information Technology” industry - through total customer satisfaction & employee motivation. To provide the industry with a broad interconnected variety of software tools that help them reach a high-quality standard. \n\n",
    link: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=500&auto=format&fit=crop",
    color: "#8f89ff",
    image: "/images/banner/st2.webp",
  },
  {
    year: "",
    title: "Mission",
    description:
      "Helping our customers achieve their business objectives through best-in-class consulting, products and services. We also maintain highly professional, employee friendly, and creative work environment, which respects diversity, creative ideas, and hard work.",
    link: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&auto=format&fit=crop",
    color: "#13006c",
    image: "/images/banner/st3.webp",
  },
  {
    year: "",
    title: "Values and Beliefs",
    description:
      "Integrity, Innovation, Customer Focus, Accountability, Collaboration, Continuous Learning",
    link: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop",
    color: "#ed649e",
    image: "/images/banner/st4.webp",
  },
  {
    year: "2025 – present",
    title: "Digimind AI for the enterprise",
    description:
      "In 2025, we launched DIGIMIND AI, an intelligent platform that transforms data into actionable insights and automates complex processes. Our expertise spans AI/ML, Computer Vision, Document Intelligence, and Speech Technologies. We also deliver SCADA solutions, Water Treatment Plant Automation, and Industrial Hardware Integration. By combining intelligent software with advanced hardware, we help businesses improve operational efficiency, optimize resources, and drive innovation.",
    link: "https://images.unsplash.com/photo-1506792006437-256b665541e2?w=500&auto=format&fit=crop",
    color: "#cf491d",
    image: "/images/banner/st5.webp",
  },
];

export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className=" text-white min-h-screen">
        {/* Hero */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover -z-10"
          >
            <source src="/videos/about-video.webm" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Optional Overlay */}
          <div className="absolute inset-0 bg-black/50 -z-10"></div>
          {/* <div
            className="absolute inset-0
    bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(#ffffff14_1px,transparent_1px)]
    [background-size:54px_54px]
    [-webkit-mask-image:radial-gradient(50%_80%_at_50%_0,white_70%,transparent_100%)]
    [mask-image:radial-gradient(50%_80%_at_50%_0,white_70%,transparent_100%)]"
          /> */}

          {/* <AppleHelloEnglishEffect speed={1.1} />

              <h1 className="text-2xl font-bold">Vietnamese</h1>
              <AppleHelloVietnameseEffect speed={1.1} /> */}
          <div className="relative z-10 max-w-4xl pt-12">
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
                  className="w-35 h-35"
                >
                  <g id="Digimind_fav-removebg-preview">
                    <path
                      className="s0"
                      d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                    />
                    <path
                      className="s1"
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

      {/* <section
        ref={sectionRef}
        className="bg-gradient-to-b text-center from-[#f9f6ef] via-[#f6f0e3] via-[#f1e8d7] to-[#ebe0ca] py-20 overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            animate="visible"
            custom={1}
            variants={textVariants}
            className="text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
          >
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
              WHO WE ARE
            </motion.span>
          </motion.h2>
          <StaggerFromCenter className="text-center text-sm">
            Delivering innovative technology solutions that empower businesses
            to grow, transform, and succeed.
          </StaggerFromCenter>
        
          <div className="relative flex items-center justify-center gap-8 py-4">
           
            <motion.img
              src="/images/444.png"
              alt="Left"
              className="w-80 object-contain cursor-grab active:cursor-grabbing"
              initial={{ x: -150, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
           
              drag
              dragConstraints={sectionRef} 
              dragElastic={0.1}
              dragMomentum={false} 
            />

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
            <div className="absolute  bottom-[-18%] -right-30 left-auto">
              <img
                alt="shape"
                className="three"
                src="/images/shape/03.png"
              ></img>
            </div>
            <div className="absolute rotate-[110deg] bottom-[-26%] -left-30 right-auto">
              <img
                alt="shape"
                className="three"
                src="/images/shape/03.png"
              ></img>
            </div>
          </div>
        </div>
      </section> */}

      <BoardofDirector />
      <BusinessPage />
      <DevelopmentTeam />

      <TrustedSection />
      <Awards />
      {/* <div className="mt-44 w-full p-8">
        <ScrollRevealParagraph
          className="text-foreground"
          paragraph={longParagraph}
        />
      </div> */}
    </>
  );
}
