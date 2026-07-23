"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { url } from "inspector";
import Clients from "@/app/components/Clients";
import CardImages from "@/app/components/CardImages";

export default function ERPPage() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = containerRef.current;
    const video = videoRef.current;

    gsap.fromTo(
      video,
      {
        scale: 0.95,
        borderRadius: "20px",
      },
      {
        scale: 1.1,
        borderRadius: "20px",
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top-=80 top",
          end: "+=80", // 👈 control duration
          scrub: 1,
          pin: true,
          pinSpacing: true, // 👈 IMPORTANT
        },
      },
    );
  }, []);

  return (
    <>
      <div className="relative overflow-hidden">
        <section className="relative w-full px-4 lg:px-10 pt-28 md:pt-40 pb-10 md:pb-20 text-pureWhite flex bg-[#062c22] h-[60vh] items-center md:h-[35vh] lg:h-[60vh] md:[&>*]:grid md:[&>*]:grid-cols-12 gap-4">
          <div className="relative z-content mx-auto w-full max-w-web3-full-screen">
            <div className="mb-7 h-12 w-12 md:col-span-1 md:mb-0 md:h-24 md:w-24">
              <div className="[&>;*]:w-full"></div>
            </div>
            <div className="flex flex-col gap-7 md:col-span-8 md:col-start-3 md:gap-9">
              <h1 className="text-white lg:text-web3-72 font-body-web2">
                AI for business that turns complexity into clarity
              </h1>
            </div>
          </div>
        </section>
        <section className="relative">
          <div className="h-10 md:h-[10vh] lg:h-[20vh] bg-[#062c22]"></div>
          <div
            style={{
              backgroundImage:
                "url('https://cdn.sanity.io/images/rjtqmwfu/web3-prod/08b781b4707e07794d63a49dd015d9c1476d6aef-2880x3120.jpg')",
              backgroundAttachment: "fixed",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="relative h-[650px] w-full bg-cover bg-center bg-no-repeat md:h-[80vh] lg:h-[1200px] xl:h-[1400px] 2xl:h-[1600px] 3xl:h-[2100px] "
          ></div>
          <div
            ref={containerRef}
            className="absolute left-0 top-0 z-10 flex flex-col gap-20 md:h-[100vh] md:gap-[20vh] lg:h-[150vh] lg:gap-[30vh]"
          >
            <div className="relative z-10 mx-auto grid w-full max-w-web3-full-screen grid-cols-12 px-4 md:top-0 md:px-4 lg:px-10">
              {/* <video
              className="aspect-video rounded-lg border-8 border-white border-opacity-20 object-cover col-span-12 w-full md:col-span-8 md:col-start-3"
              poster="../cdn.sanity.io/images/rjtqmwfu/web3-prod/0aaad9f899c913ca1d3cab55b011e97c1ad6599b-1800x1016.png"
              playsInline=""
              muted=""
              controls=""
              crossorigin="anonymous"
            ></video> */}

              <video
                ref={videoRef}
                autoPlay
                muted
                controls
                loop
                playsInline
                className="aspect-video rounded-lg border-8 border border-white/20 object-cover col-span-12 w-full md:col-span-10 md:col-start-2"
              >
                <source
                  src="https://stream.mux.com/SYOXWByVeant56oCgrWP5OMQH97s6qdFXSshJCWiZgE.m3u8?max_resolution=1080p"
                  type="video/mp4"
                />
              </video>
            </div>
            <div className="z-20 w-full items-end justify-end md:grid md:grid-cols-12">
              <div className="px-4 md:col-span-8 md:col-start-3">
                <div className="flex flex-col items-center justify-center gap-8 text-center">
                  <div className="text-center">
                    <h2 className="text-web3-32 lg:text-web3-60 font-body bottom-words text-white">
                      <div>
                        Empower your workforce with AI agents that operate in
                        lockstep with your people, data, and tools.
                      </div>
                    </h2>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
                    <div className="group relative z-10 inline-block">
                      <div className="absolute inset-0 -z-10 -m-0.5 rounded-full bg-gradient-to-r from-coral-500 to-quartz-500 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100"></div>
                      <a
                        target="_self"
                        aria-disabled="false"
                        className="relative flex w-fit items-center justify-center transition-all duration-300 ease-button-gradient cursor-pointer bg-pureWhite text-neutral-15 web3-primary-solid-btn rounded-full py-3 px-6 [&amp;&gt;*]:text-web3-18 outline-none focus:outline-none"
                        href="#north-contact"
                      >
                        <span className="text-web3-16 lg:text-web3-18 font-body">
                          Request a demo
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="py-4">
        <Clients />
      </div>
      <div>
        <CardImages/>
      </div>
    </>
  );
}
