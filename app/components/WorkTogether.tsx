"use client";

import Button from "./Button";
import { useEffect, useRef } from "react";
import type { TubesApp } from "threejs-components/build/cursors/tubes1.min.js";

export default function WorkTogether() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<TubesApp | null>(null);
console.log(canvasRef);
 useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!canvasRef.current) return;

      const { default: TubesCursor } = await import(
        "threejs-components/build/cursors/tubes1.min.js"
      );

      if (!mounted || !canvasRef.current) return;

      const app = TubesCursor(canvasRef.current, {
        tubes: {
          colors: ["#f967fb", "#53bc28", "#6958d5"],
          lights: {
            intensity: 200,
            colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"],
          },
        },
      });

      appRef.current = app;

      const handleClick = () => {
        const colors = randomColors(3);
        const lightColors = randomColors(4);

        app.tubes.setColors(colors);
        app.tubes.setLightsColors(lightColors);
      };

      document.body.addEventListener("click", handleClick);

      return () => {
        document.body.removeEventListener("click", handleClick);
      };
    };

    const cleanupPromise = init();

    return () => {
      mounted = false;

      cleanupPromise?.then((cleanup) => cleanup?.());

      appRef.current?.dispose?.();
      appRef.current = null;
    };
  }, []);

  function randomColors(count: number): string[] {
    return new Array(count).fill(0).map(
      () =>
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0"),
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 relative bg-[#F5F9FF]">
     

      <div className="relative z-10 w-full max-w-5xl rounded-3xl overflow-hidden flex flex-col items-center justify-center px-6 py-20 md:py-20 text-center bg-[#000000]">
        {/* Canvas – behind all content */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            zIndex: -1, // <-- critical fix
          }}
        />

        <h1 className="text-7xl md:text-7xl font-semibold text-center text-white tracking-tight leading-[1.1] mb-6 max-w-4xl">
          Let’s Connect
          <br className="hidden sm:block" />
          With Us!
        </h1>

        {/* <h5 className="font-bold text-xl mb-2 md:text-xl italic bg-white text-neutral mb-3 px-3 py-1 rounded-sm x-3">info@digimindtechnology.com</h5> */}
        <p className="text-xs mt-5 text-white  mx-auto mb-5 lg:mb-2">Join founders and teams building the next generation of digital products.</p>
      <div className="w-full max-w-md relative mt-2">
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
