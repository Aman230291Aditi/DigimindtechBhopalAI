"use client";

import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    year: "2024",
    tags: ["ART DIRECTION", "SHOWCASE WEBSITE"],
    title: "Sicame Group",
    subtitle: "Solutions for MV/LV lines",
    image: "https://placehold.co/600x400/1a1a1a/fff?text=Sicame", // Replace with your image
    hoverColor: "bg-[#f0ede6]", // Warm off-white hover
  },
  {
    id: 2,
    year: "2024",
    tags: ["ART DIRECTION", "SHOWCASE WEBSITE"],
    title: "Moon studio",
    subtitle: "Art and science",
    image: "https://placehold.co/600x400/4a5f4f/fff?text=Moon", // Replace with your image
    hoverColor: "bg-[#82958c]", // Sage green hover (like your screenshot)
  },
  {
    id: 3,
    year: "2020",
    tags: ["ART DIRECTION", "E-COMMERCE"],
    title: "Ubac store",
    subtitle: "Premium footwear",
    image: "https://placehold.co/600x400/2d2d2d/fff?text=Ubac", // Replace with your image
    hoverColor: "bg-[#e5e7eb]", // Light gray hover
  },
  {
    id: 4,
    year: "2020",
    tags: ["ART DIRECTION", "SHOWCASE WEBSITE"],
    title: "Avoriaz",
    subtitle: "High-altitude resort",
    image: "https://placehold.co/600x400/1f2937/fff?text=Avoriaz", // Replace with your image
    hoverColor: "bg-[#dbeafe]", // Soft blue hover
  },
];

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col sm:flex-row h-auto min-h-[300px] sm:h-[350px] border border-gray-200 cursor-pointer 
                 bg-white transition-colors duration-700 ease-in-out ${project.hoverColor}`}
    >
      {/* Left side: Image */}
      <div className="w-full sm:w-[40%] h-[200px] sm:h-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Right side: Content */}
      <div className="w-full sm:w-[60%] p-6 sm:p-8 flex flex-col justify-between relative z-10">
        {/* Top Row: Year & Tags */}
        <div className="flex justify-between items-start">
          <span className="px-4 py-1 rounded-full border border-black text-xs font-bold uppercase">
            {project.year}
          </span>
          <div className="flex flex-col items-end text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-700">
            {project.tags.map((tag: string, i: number) => (
              <span key={i}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Bottom Section: Title & Subtitle */}
        <div className="mt-auto pt-4">
          <h2 className="text-2xl sm:text-4xl font-bold text-black mb-1">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            {project.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white text-black font-sans px-4 md:px-8 py-12 md:py-20">
      
      {/* Heading (Optional - replace with your actual text) */}
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
          Selected Works
        </h1>
      </div>

      <div className="w-full max-w-7xl px-6 md:px-10 mb-6 md:mb-10 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-xs md:text-sm font-medium text-gray-700"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange-300"></span> E-commerce <span className="font-bold">13</span></div><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Showcase website <span className="font-bold">17</span></div><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-pink-400"></span> Art Direction <span className="font-bold">28</span></div><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-400"></span> Digital experience <span className="font-bold">12</span></div></div>

      {/* Grid Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-gray-200">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      
    </main>
  );
}