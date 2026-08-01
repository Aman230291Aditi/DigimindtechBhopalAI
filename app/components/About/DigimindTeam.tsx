"use client";

import Image from "next/image";
import { ArrowRight, Linkedin } from "lucide-react";

const leaders = [
  {
    name: "Felix Wong, PhD",
    role: "Chief Executive Officer & Co-Founder",
    image: "/images/teams/anoop.jpg",
  },
  {
    name: "Max Wilson, PhD",
    role: "Chief Technology Officer & Co-Founder",
    image: "/images/teams/ashish_pyasi.jpg",
  },
  {
    name: "Sarah Carter",
    role: "Chief Operating Officer",
    image: "/images/teams/biren.jpg",
  },
  {
    name: "Emily Stone",
    role: "VP, Research",
    image: "/images/teams/team3.jpg",
  },
];

export default function LeadershipPage() {
  return (
    <section className="bg-[#F6F5F2] py-20">
      <div className="mx-auto max-w-[1600px] px-6">
        <div className="grid lg:grid-cols-[380px_1fr] gap-2">
          {/* Left Content */}
          <div className="lg:sticky lg:top-20 h-fit">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-400"></span>
              <span className="text-sm font-medium uppercase tracking-wide text-gray-700">
                Leadership
              </span>
            </div>

            <p className="mt-10 text-lg leading-[1.35] font-light text-zinc-800">
              Our leadership team embodies our mission, combining expertise in
              synthetic biology, chemistry and AI to transform human health and
              aging.
            </p>
          </div>
 {/* [clip-path:polygon(100%_0,100%_calc(100%-75px),calc(100%-75px)_calc(100%-75px),calc(100%-75px)_100%,0_100%,0_0)] */}
          {/* Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {leaders.map((leader, index) => (
              <a href="#"
                key={index}
                className="group relative overflow-visible rounded-md 
 
  transition-all duration-300 "
              >
                <div className="bg-white rounded-xl absolute inset-0 z-0 m-0 w-full h-full [clip-path:polygon(100%_0,100%_calc(100%-65px),calc(100%-49px)_calc(100%-47px),calc(100%-65px)_100%,0_100%,0_0)]"></div>
                {/* Image */}
                <div className="relative m-2 h-[320px] overflow-hidden rounded-md">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <button className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-lg bg-black text-white">
                    <Linkedin size={18} />
                  </button>
                </div>

                {/* Content */}
                <div className="px-4 py-3 relative z-11">
                  <h3 className="text-xl font-semibold">{leader.name}</h3>

                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
                    {leader.role}
                  </p>
                </div>

                {/* Footer */}
               

                {/* SVG fills clipped area */}
                <svg
                  className="absolute bottom-0 right-0 z-10 h-[77px] w-[75px]"
                  viewBox="0 0 87 90"
                  fill="none"
                >
                  <path
                    fill="#FFFFFF" // Page background color
                    d="M35.43 45.104 23.71 81.57A12.146 12.146 0 0 1 12.145 90C5.438 90 0 84.562 0 77.854V16C0 7.163 7.163 0 16 0h55c8.837 0 16 7.163 16 16v2c0 8.837-7.163 16-16 16H50.663a16 16 0 0 0-15.232 11.104Z"
                  />
                </svg>

                {/* Green Button */}
                <button className="absolute bottom-0 right-0 z-20 flex h-10 w-[41px] items-center justify-center">
                  <svg
                    width="51"
                    height="48"
                    viewBox="0 0 51 48"
                    className="text-lime-300 transition group-hover:text-lime-400"
                    fill="none"
                  >
                    <path
                      fill="currentColor"
                      d="M6.728 9.09A12 12 0 0 1 18.369 0H39c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12.37C4.561 48-1.167 40.663.727 33.09l6-24Z"
                       className="transition-colors duration-600 ease-[cubic-bezier(.25,1,.5,1)] 
                         fill-[#06a5e7] group-hover:fill-[#12e408]"
                    />
                  </svg>

                  <ArrowRight className="absolute transition-transform duration-600 ease-[cubic-bezier(.25,1,.5,1)] 
                    origin-right scale-100 group-hover:scale-[0.875] h-4 w-4 text-black" />
                </button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
