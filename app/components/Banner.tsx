"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import FlowField from "@/components/kokonutui/flow-field";



export default function Banner() {
  
  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        {/* <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/banner_video.mp4" type="video/mp4" />
        </video> */}
<FlowField/>
        {/* Content */}
      
      </section>

  
    </>
  );
}
