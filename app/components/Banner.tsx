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

      <section className="relative px-4 py-4 lg:px-10 pb-10 text-black">
        <div className="relative z-content mx-auto lg:max-w-full md:max-w-120">
          <div className="flex gap-2 md:gap-5">
            <div className="relative overflow-hidden rounded-lg h-64 md:h-140 aspect-9/10 flex-[1.53] md:aspect-3/2 bg-gray-600">
              <iframe
        src="https://broader-shortbread-601556.framer.app/"
        width="100%"
        height="100%"
        style={{ border: "none" }}
      />
            
            </div>

            <div className="relative overflow-hidden rounded-lg h-64 md:h-140 aspect-4/9 flex-[0.75] md:aspect-7/10">
              <img
                alt="Woman speaking on the phone while working."
                className="h-full w-full object-cover"
                src="https://cdn.sanity.io/images/rjtqmwfu/web3-prod/60898fc5b86d38de0dafde5f3520c3c9f19a0a9d-880x1120.png"
                width={440}
                height={560}
                sizes="(max-width: 768px) 220px, (max-width: 1200px) 440px, 660px"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
