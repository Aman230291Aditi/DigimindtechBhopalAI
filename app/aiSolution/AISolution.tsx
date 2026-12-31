"use client";

import React, { useState } from "react";
import Link from "next/link";
import SoftBlurIn from "../components/About/SoftBlurInProps";
import ScrollRevealParagraph from "../components/About/ScrollRevealParagraph";
// --- Data for the image accordion ---
const accordionItems = [
  {
    id: 1,
    title: "Speech To Text",
    imageUrl: "./images/solutions/texttospeech.png",
    url: "/products/speech-to-text",
  },
  {
    id: 2,
    title: "Video Analysts",
    imageUrl: "./images/solutions/VIDEO_ANALYTICS.png",
    url: "/products/video-analytics",
  },

  {
    id: 3,
    title: "ERP Software",
    imageUrl: "./images/solutions/ERP.png",
    url: "/products/ERP",
  },
  {
    id: 4,
    title: "Fund Management System",
    imageUrl: "./images/solutions/FMS.png",
    url: "/products/fms",
  },
  {
    id: 5,
    title: "Web Scada (IOT)",
    imageUrl: "./images/solutions/Web_scada.png",
    url: "/products/web-scada",
  },
];

// --- Accordion Item Component ---
const AccordionItem = ({
  item,
  isActive,
  onMouseEnter,
}: {
  item: any;
  isActive: boolean;
  onMouseEnter: () => void;
}) => {
  return (
    <Link
      href={item.url}
      className={`
        relative h-[450px] rounded-sm overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[400px]" : "w-[60px]"}
      `}
      onMouseEnter={onMouseEnter}
    >
      {/* Background Image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/30 to-black/20"></div>

      {/* Caption Text */}
      <span
        className={`
          absolute text-white text-lg font-semibold whitespace-nowrap
          transition-all duration-300 ease-in-out
          ${
            isActive
              ? "bottom-6 left-1/2 -translate-x-1/2 rotate-0" // Active state: horizontal, bottom-center
              : // Inactive state: vertical, positioned at the bottom, for all screen sizes
                "w-auto text-left bottom-24 left-1/2 -translate-x-1/2 rotate-90"
          }
        `}
      >
        {item.title}
      </span>
    </Link>
  );
};

// --- Main App Component ---
export function AISolution() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleItemHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="bg-white">
      <section className="container mx-auto px-8 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side: Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <SoftBlurIn className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-0 block">
              AI moves fast.
            </SoftBlurIn>
            <SoftBlurIn className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-6 block">
              Your reputation moves faster.
            </SoftBlurIn>
            <SoftBlurIn className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md block">
              We always provide people a complete solution focused of any
              business. We work with the world's leading forest products, paper.
            </SoftBlurIn>
          </div>
  
          {/* Right Side: Image Accordion */}
          <div className="w-full md:w-1/2">
            {/* Changed flex-col to flex-row to keep the layout consistent */}
            <div className="flex flex-row items-center justify-center gap-4 overflow-x-auto p-4">
              {accordionItems.map((item, index) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isActive={index === activeIndex}
                  onMouseEnter={() => handleItemHover(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
