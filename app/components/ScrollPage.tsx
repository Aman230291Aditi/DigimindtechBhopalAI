"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ScrollPage = () => {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(boxRef.current, {
      scrollTrigger: {
        trigger: boxRef.current,
        start: "top 75%",
        end: "top 25%",
        scrub: true,
      },
      y: 150,
      opacity: 0,
      duration: 1,
    });
  }, []);

  return (
    <div>
      <div className="h-screen flex items-center justify-center">
        <h1>Scroll Down 👇</h1>
      </div>

      <div
        ref={boxRef}
        className="w-40 h-40 bg-blue-500 mx-auto"
      ></div>

      <div className="h-screen"></div>
    </div>
  );
};

export default ScrollPage;