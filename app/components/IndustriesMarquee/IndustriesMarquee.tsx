"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";


const PX_PER_SECOND = 40; // scroll speed: lower = slower

export default function MarqueeSwiper({ items: list }: { items: string[] }) {
  // Three copies so the loop never reaches an end
  const items = [...list, ...list, ...list];
  const swiperRef = useRef<SwiperType | null>(null);
  const position = useRef(0);
  const hovering = useRef(false);
  const dragging = useRef(false);

  const wrap = (swiper: SwiperType, x: number) => {
    const setWidth = swiper.slidesGrid[list.length];
    if (!setWidth) return x;
    while (x > -setWidth) x -= setWidth;
    while (x <= -2 * setWidth) x += setWidth;
    return x;
  };

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      const swiper = swiperRef.current;
      if (swiper && !swiper.destroyed && !hovering.current && !dragging.current) {
        position.current = wrap(swiper, position.current - PX_PER_SECOND * seconds);
        swiper.setTranslate(position.current);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="w-full overflow-hidden bg-amber-100 py-6"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovering.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") hovering.current = false;
      }}
    >
      <Swiper
        modules={[FreeMode]}
        slidesPerView="auto"
        freeMode={{ enabled: true, momentum: false }}
        roundLengths={false}
        observer
        observeSlideChildren
        grabCursor
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onTouchStart={(swiper) => {
          dragging.current = true;
          swiper.setTranslate(wrap(swiper, swiper.translate));
        }}
        onTouchEnd={(swiper) => {
          position.current = swiper.translate;
          dragging.current = false;
        }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index} style={{ width: "auto" }}>
            <div className="mx-8 flex shrink-0 items-center gap-2 whitespace-nowrap select-none">
              <span>
                <svg
                  version="1.2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300 297"
                  className="w-4 h-4"
                >
                  <g id="Digimind_fav-removebg-preview">
                    <path
                      className="s0"
                      d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
                    />
                    <path
                      className="s1"
                      d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                    />
                  </g>
                </svg>
              </span>
              <span className="font-bold text-sm md:text-base text-gray-800">
                {item}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}