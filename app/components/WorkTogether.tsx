"use client";
import React from "react";
import { Metadata } from "next";
import Button from "./Button";
import { useEffect, useRef } from "react";
import TubesCursor from "threejs-components/build/cursors/tubes1.min.js";
export const metadata: Metadata = {
  title: "Join the Waitlist",
  description: "Start building something truly amazing today.",
};

export default function WorkTogether() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const app = TubesCursor(canvasRef.current, {
      tubes: {
        colors: ["#f967fb", "#53bc28", "#6958d5"],
        lights: {
          intensity: 200,
          colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"],
        },
      },
    });

    const randomColors = (count) =>
      Array.from(
        { length: count },
        () =>
          "#" +
          Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0"),
      );

    const handleClick = () => {
      app.tubes.setColors(randomColors(3));
      app.tubes.setLightsColors(randomColors(4));
    };

    document.body.addEventListener("click", handleClick);

    return () => {
      document.body.removeEventListener("click", handleClick);

      // Destroy if available
      if (app.destroy) app.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 relative bg-[#F5F9FF]">
      {/* 
         Background Green Shape 
         Positioned absolutely to mimic the rounded green block behind the card 
      */}
      {/* <div
        className="absolute bottom-0 left-0 w-full h-[40%] bg-[#BDE865] rounded-t-[4rem] z-0"
        aria-hidden="true"
      /> */}

      <div className="absolute bottom-[85px] left-[128px] w-[266px] h-[266px]  z-5 pointer-events-none transform ">
        <svg
          version="1.2"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 300 297"
        >
          <g id="Digimind_fav-removebg-preview">
            <path
              id="Path 0"
              className="s0"
              d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
            ></path>
            <path
              id="Path 1"
              className="s1"
              d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
            ></path>
          </g>
        </svg>
      </div>
      {/* Main Content Card */}

      <div className="relative z-10 w-full max-w-5xl rounded-3xl  overflow-hidden flex flex-col items-center justify-center px-6 py-20 md:py-20 text-center">
        {/* Background Blur Image (Using a placeholder from Unsplash that resembles the green/yellow blur) */}

        <canvas ref={canvasRef} className="absolute inset-0 z-[-1] " />

        {/* Main Heading */}
        <h1 className="text-4xl md:text-8xl font-semibold text-end text-white tracking-tight leading-[1.1] mb-12 max-w-3xl">
          Let’s Connect
          <br className="hidden sm:block" />
          With Us!
        </h1>

        {/* Input Section */}
        <div className="w-full max-w-md relative">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-gray-100/90 backdrop-blur-sm rounded-xl p-1.5 shadow-sm border border-white/40">
            {/* Email Input */}
            <div className="flex items-center flex-grow px-4 py-3">
              <svg
                className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-semibold"
                required
              />
            </div>

            {/* Submit Button */}
            <Button label="Join Waitlist" />
          </div>
        </div>
      </div>
    </div>
  );
}
