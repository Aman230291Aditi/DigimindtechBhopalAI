"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion, Variants } from "framer-motion";
import { GradientText } from "@/components/ui/gradient-text";
import { TextRotate } from "../components/TextRotate";
import Button from "../components/Button";
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.3, // Much smaller start
    rotate: -5, // Added a slight tilt
    y: 60,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring", // Bouncy spring animation
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

const SolutionSection = () => {
  // Data for the right side cards
  const solutions = [
    {
      id: 1,
      imageSrc: "/images/solutions/solution2.jpg",
      title: "ERP",
      description:
        "Empower your business with intelligent automation, speech recognition, machine learning, and AI-driven decision making.",
      buttonText: "Explore Solutions",
      buttonLink: "/ai-solutions",
    },
    {
      id: 2,
      imageSrc: "/images/solutions/solution1.avif",
      title: "Project Management System",
      description:
        "Driving the next generation of technology through continuous research, innovation, and digital transformation.",
      buttonText: "Learn More",
      buttonLink: "/research-innovation",
    },
    {
      id: 3,
      imageSrc: "/images/solutions/solution2.avif",
      title: "Facility Management Solution",
      description:
        "Strategic consulting services that help organizations adopt modern technologies and achieve business goals.",
      buttonText: "Get Started",
      buttonLink: "/technology-consulting",
    },
    {
      id: 4,
      imageSrc: "/images/solutions/solution3.avif",
      title: "Sports & Event Management System",
      description:
        "Customized enterprise applications designed to improve efficiency, productivity, and business growth.",
      buttonText: "View Solutions",
      buttonLink: "/enterprise-solutions",
    },
    {
      id: 5,
      imageSrc: "/images/solutions/solution4.avif",
      title: "GPMS",
      description:
        "Reliable IT services and outsourcing solutions tailored to meet your business requirements.",
      buttonText: "Discover More",
      buttonLink: "/it-outsourcing",
    },
    {
      id: 6,
      imageSrc: "/images/solutions/solution5.avif",
      title: "BG Management",
      description:
        "Convert spoken language into accurate text with our enterprise-grade speech recognition platform.",
      buttonText: "Learn More",
      buttonLink: "/speech-to-text",
    },
    {
      id: 7,
      imageSrc: "/images/solutions/solution5.avif",
      title: "Human resource management system",
      description:
        "Convert spoken language into accurate text with our enterprise-grade speech recognition platform.",
      buttonText: "Learn More",
      buttonLink: "/speech-to-text",
    },
    {
      id: 8,
      imageSrc: "/images/solutions/solution5.avif",
      title: "Fleet Management Solution",
      description:
        "Convert spoken language into accurate text with our enterprise-grade speech recognition platform.",
      buttonText: "Learn More",
      buttonLink: "/speech-to-text",
    },
  ];

  const servicesmarquee = [
    "AI Software Development",
    "LLM Development",
    "AI Consulting",
    "Video Analytics",
    "Technical Consulting",
    "Data Engineering",
    "Product Engineering",
    "Cloud Management",
    "Custom Solutions (Web Applications and Mobile Apps)",
  ];

  // Calculate total height of right cards to make the container the exact right size
  // Height of 2 cards + Gap: (Height of card) ~400px * 2 + 40px gap = ~840px. We use 850px for safety.
  // Change this value if your cards are taller/shorter.
  const SCROLL_DISTANCE = "50px";
  const marqueeItems = [
    ...servicesmarquee,
    ...servicesmarquee,
    ...servicesmarquee,
  ];

  return (
    <>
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
          {marqueeItems.map((item, index) => (
            <div
              key={index}
              className="mx-8 flex shrink-0 items-center gap-2 whitespace-nowrap"
            >
              <span className="">
                <svg
                  version="1.2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300 297"
                  className="w-4 h-4 "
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
              </span>{" "}
              {/* <LogoIcon /> */}
              <span className="font-bold text-sm md:text-base text-gray-800 x-3">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <section
        className="w-full relative bg-[#F5F9FF] min-h-[calc(100vh+850px)] dots-background "
        style={{ minHeight: `calc(100vh + ${SCROLL_DISTANCE})` }}
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 h-full">
          {/* LEFT COLUMN - STICKY */}
          <div className="sticky top-0 h-screen flex flex-col justify-center items-start py-16 lg:col-span-5">
            <h2 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-2">
              We Are Giving the{" "}
              <LayoutGroup>
                <motion.p className="flex whitespace-pre" layout>
                  <TextRotate
                    texts={[
                      "AI Software Development",
                      "LLM Development",
                      "AI Consulting",
                      "Video Analytics",
                      "Technical Consulting",
                      "Data Engineering",
                      "Product Engineering",
                      "Cloud Management",
                      "Custom Solutions (Web Applications and Mobile Apps)",
                    ]}
                    mainClassName="text-4xl md:text-4xl font-bold text-gray-900 leading-tight  text-primary-blue overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-xs pr-3 pl-1"
                    staggerFrom={"first"}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden "
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={4000}
                  />
                </motion.p>
              </LayoutGroup>
              {/* <GradientText>Best Services For Management.</GradientText> */}
            </h2>
            <p className="text-gray-500 text-md leading-relaxed mb-8 max-w-md">
              We always provide people a complete solution focused of any
              business. We work with the world&apos;s leading forest products, paper.
            </p>

            <Button href="/" label="Get Started Now" />
          </div>

          {/* RIGHT COLUMN - SCROLLING CONTENT */}
          <div className="flex flex-col gap-8 py-16 md:py-20 lg:col-span-7">
            {solutions.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="group relative overflow-hidden rounded-xl p-[1px]"
              >
                {/* Card Content */}

                <div className="relative z-10 flex flex-col md:flex-row rounded-xl bg-white p-2 ">
                  {/* Animated Border */}
                  {/* <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,#06b6d4,#8b5cf6,#06b6d4)]" /> */}

                  {/* Image Section */}
                  <div className="relative w-full md:w-5/12 h-64 md:h-auto min-h-[300px] overflow-hidden rounded-lg">
                    <Image
                      src={service.imageSrc}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>

                    <p className="text-gray-500 mb-6">{service.description}</p>

                    <Link
                      href={service.buttonLink}
                      className="inline-flex items-center px-6 py-2.5 bg-blue-100 text-blue-700 rounded-md"
                    >
                      {service.buttonText}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionSection;
