"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

// ----- Your event data (exactly as provided) -----
const events = [
  {
    id: 1,
    date: "23rd–27th October 2019",
    title: "Diwali Celebration 2019",
    description:
      "Diwali celebrations start with decorating the home. People often get their houses deep-cleaned in order to make it more aesthetic and pleasing.",
    images: [
      "https://picsum.photos/seed/diwali1/800/600",
      "https://picsum.photos/seed/diwali2/800/600",
      "https://picsum.photos/seed/diwali3/800/600",
    ],
  },
  {
    id: 2,
    date: "25 Sep 2019",
    title: "Nokia Innovation Day 2019",
    description:
      "Nokia has hosted an annual event - Bangalore Innovation Day - showcasing how the 5G technology can transform the way people live and work as well as enhance the industrial productivity in India.",
    images: [
      "https://picsum.photos/seed/nokia1/800/600",
      "https://picsum.photos/seed/nokia2/800/600",
      "https://picsum.photos/seed/nokia3/800/600",
    ],
  },
  {
    id: 3,
    date: "22–23rd August 2019",
    title: "FICCI Smart Policing Awards 2019",
    description: "FICCI Smart Policing Awards 2019 for IVDS",
    images: [
      "https://picsum.photos/seed/police1/800/600",
      "https://picsum.photos/seed/police2/800/600",
      "https://picsum.photos/seed/police3/800/600",
    ],
  },
];

// ----- Image Slider (auto‑plays on hover) -----
function ImageSlider({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isHovering) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 1500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setCurrentIndex(0);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovering, images.length]);

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt="Event"
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>
      {/* Dots indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? "bg-white w-4" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ----- Main Page -----
export default function Page() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">
          Event Timeline
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => {
            // Alternate layout: even -> bottom text, odd -> right text
            const isBottom = index % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {isBottom ? (
                  // -------- 40% text at bottom --------
                  <div className="relative aspect-[4/3] group">
                    <ImageSlider images={event.images} />
                    <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex flex-col justify-end text-white">
                      <div className="text-sm font-medium text-indigo-300">
                        {event.date}
                      </div>
                      <h3 className="text-xl font-bold leading-tight mt-1">
                        {event.title}
                      </h3>
                      <p className="text-sm text-gray-200 line-clamp-2 mt-1">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  // -------- 60% text on right --------
                  <div className="flex flex-col sm:flex-row aspect-[4/3] sm:aspect-auto">
                    <div className="sm:w-[40%] h-48 sm:h-auto relative group">
                      <ImageSlider images={event.images} />
                    </div>
                    <div className="sm:w-[60%] p-5 flex flex-col justify-center bg-white">
                      <div className="text-sm font-medium text-indigo-600">
                        {event.date}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mt-1">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed line-clamp-3">
                        {event.description}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}