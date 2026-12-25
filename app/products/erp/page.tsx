"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

import SoftBlurIn from "@/app/components/About/SoftBlurInProps";
import Button from "@/app/components/Button";
import ErpModuleTabs from "@/app/components/ERP/ErpModuleTabs";
import EnterpriseDataSection from "@/app/components/ERP/EnterpriseDataSection";
import TrustedSection from "@/app/components/TrustedSection";
import ERPCardImages from "@/app/components/ERP/ERPCardImages";
import ErpAccessSection from "@/app/components/ERP/ErpAccessSection";
import PaymentWorkflowSection from "@/app/components/ERP/PaymentWorkflowSection";
export default function ERPPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scrolling inside the video section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Video expansion animation
  const videoWidth = useTransform(
    scrollYProgress,
    [0, 0.015],
    ["83.333%", "83.333%"],
  );
  console.log(videoWidth);
  const videoScale = useTransform(scrollYProgress, [0.11, 2.5], [1.2, 1]);

  const videoRadius = useTransform(scrollYProgress, [0, 1.5], [4, 0]);

  return (
    <>
      <div className="relative overflow-hidden">
        
        <section className="relative erp_bg w-full px-4 pt-28 md:pt-40 pb-10 md:pb-20">
          {/* HERO CONTENT */}
          <div className="z-20 w-full items-end justify-end md:grid md:grid-cols-12">
            <div className="px-4 md:col-span-8 md:col-start-3">
              <div className="flex flex-col items-center justify-center gap-8 text-center">
                <div className="text-center">
                  {/* LOGO */}
                  <span className="flex items-center justify-center">
                    <svg
                      version="1.2"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 300 297"
                      className="w-20 h-20"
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
                  </span>

                  {/* HEADING */}
                  <h2 className="text-web3-32 lg:text-web3-60 font-body bottom-words text-white">
                    <div>
                      <SoftBlurIn className="text-white text-web3-32 lg:text-web3-60 font-body">
                        A New era of ERP software
                      </SoftBlurIn>
                    </div>

                    <div>
                      <SoftBlurIn className="text-white text-web3-32 lg:text-web3-60 font-body">
                        from Digimind Technology
                      </SoftBlurIn>
                    </div>
                  </h2>

                  <p className="mt-2 mb-4 text-lg leading-[1.5] text-white">
                    Transform the way you manage your business with intelligent
                    workflows, real-time insights, automated processes, and
                    centralized control. Empower your teams to work smarter,
                    faster, and more efficiently.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* VIDEO SECTION */}
          <div ref={containerRef} className="relative w-full ">
            {/* VIDEO BACKGROUND */}
            <div className="relative w-full bg-cover bg-center bg-no-repeat " />

            {/* STICKY VIDEO AND CONTENT */}
            <div className="sticky top-0 z-10 flex min-h-screen flex-col justify-around gap-10 py-10 md:gap-[10vh]">
              {/* YOUTUBE VIDEO */}
              <div className="relative z-10 mx-auto grid w-full max-w-web3-full-screen grid-cols-12 px-4 md:px-4 lg:px-10">
                <motion.div
                  style={{
                    width: videoWidth,
                    scale: videoScale,
                    borderRadius: videoRadius,
                    gridColumn: "2 / span 10",
                    margin: "0 auto",
                  }}
                  className="overflow-hidden"
                >
                  <iframe
                    src="https://www.youtube.com/embed/nC0x-rK7tNk?si=UQaq8TY8YsLrEANR"
                    title="YouTube video player"
                    className="aspect-video w-full rounded-lg border-8 border border-white/20 object-cover"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </motion.div>
              </div>

              {/* BOTTOM CONTENT */}
              <div className="z-20 w-full items-end justify-end md:grid md:grid-cols-12">
                <div className="px-4 md:col-span-8 md:col-start-3">
                  <div className="flex flex-col items-center justify-center gap-8 text-center">
                    <div className="text-center">
                      <h2 className="text-web3-32 lg:text-web3-60 font-body bottom-words text-white">
                        <div>
                          All your business on one ERP platform. Simple,
                          efficient, yet affordable!
                        </div>
                      </h2>
                    </div>

                    <Button href="/" label="Click to Download PDF" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="realtive">
        <EnterpriseDataSection />
        <ErpModuleTabs defaultId="inventory" />
      </div>

      <div>
        <PaymentWorkflowSection />
        {/* <ERPCardImages /> */}
      </div>
      <div className="relative">
        <TrustedSection />
      </div>
      <ErpAccessSection />
    </>
  );
}
