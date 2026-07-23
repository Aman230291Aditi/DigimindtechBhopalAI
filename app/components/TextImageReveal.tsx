"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollMaskZoom() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // TEXT SCALE (start later)
  const scale = useTransform(scrollYProgress, [0.3, 0.7], [3, 1]);

  // TEXT OPACITY (appear after scroll starts)
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);

  // IMAGE ZOOM
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  // FULL IMAGE FADE OUT
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);

  return (
    <div ref={ref} className="h-[250vh]">
      
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* FULL IMAGE FIRST */}
        <motion.img
          src="/images/banner-1.jpg"
          className="absolute w-full h-full object-cover"
          style={{ scale: imageScale, opacity: imageOpacity }}
        />

        {/* MASK TEXT */}
        <motion.svg
          style={{ scale, opacity: textOpacity }}
          viewBox="0 0 1200 600"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <clipPath id="clipText">
              <text
                x="50%"
                y="45%"
                textAnchor="middle"
                fontSize="180"
                fontWeight="800"
                fontFamily="Poppins, sans-serif"
                fill="white"
              >
                Faster
              </text>
              <text
                x="50%"
                y="75%"
                textAnchor="middle"
                fontSize="180"
                fontWeight="800"
                fontFamily="Poppins, sans-serif"
                fill="white"
              >
                Together
              </text>
            </clipPath>
          </defs>

          {/* IMAGE INSIDE TEXT */}
          <image
            href="/images/banner-1.jpg"
            width="1200"
            height="600"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#clipText)"
          />
        </motion.svg>

      </div>
    </div>
  );
}