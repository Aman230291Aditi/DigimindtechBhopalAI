"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Timeline = (el: HTMLDivElement | null) => {
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // LINE GROW ANIMATION
    gsap.fromTo(
      lineRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      }
    );

    // CARDS STAGGER ANIMATION
    gsap.from(itemsRef.current, {
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 80%",
      },
      opacity: 0,
      y: 100,
      stagger: 0.3,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="timeline-container relative py-32 bg-gray-50">
      <div className="max-w-5xl mx-auto relative">

        {/* Vertical Line */}
        <div
          ref={lineRef}
          className="absolute left-1/2 -translate-x-1/2 w-1 bg-blue-500"
          style={{ height: "100%" }}
        ></div>

        {[1, 2, 3, 4].map((item, index) => (
          <div
            key={item}
            ref={(el) => (itemsRef.current[index] = el!)}
            className={`mb-24 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="bg-white p-6 rounded-xl shadow-lg w-80">
              <h3 className="text-xl font-bold mb-2">Step {item}</h3>
              <p className="text-gray-600">
                This is timeline step {item} description. Add your real content here.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;