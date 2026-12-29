"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import WebThreads from "@/components/WebThreads";
import MicroSlats from "@/components/MicroSlats";
// ------------------------------------------------------------
// Card data
// ------------------------------------------------------------
const cardsData = [
  {
    id: 1,
    title: "E-Governance",
    description:
      "Build secure and scalable digital governance platforms including citizen portals, e-services, digital records, workflow automation, e-office systems, grievance management, and smart government solutions.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Sport and Welfare",
    description:
      "Develop modern sports management and welfare platforms for athlete management, event scheduling, fitness tracking, scholarship programs, community engagement, and welfare administration.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Public Safety & Emergency",
    description:
      "Deliver intelligent emergency response solutions including police management, fire services, ambulance dispatch, disaster management, command centers, and public safety monitoring systems.",
    image:
      "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Irrigation & Water Supply",
    description:
      "Create smart water management solutions featuring SCADA monitoring, irrigation automation, pipeline management, water quality monitoring, asset management, and resource optimization.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Manufacturing",
    description:
      "Enable digital manufacturing through ERP integration, production monitoring, quality control, inventory management, predictive maintenance, and Industry 4.0 technologies.",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Construction & Infra",
    description:
      "Provide end-to-end digital solutions for infrastructure projects including project management, asset lifecycle management, BIM integration, contractor management, and progress tracking.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Fintech",
    description:
      "Develop secure fintech applications including digital payments, banking platforms, lending solutions, financial analytics, compliance systems, and fraud detection technologies.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
  },
];

// Card width and gap (must match CSS)
const CARD_WIDTH = 420;
const GAP = 32;

// ------------------------------------------------------------
// SVG Logo (reusable)
// ------------------------------------------------------------
const LogoSvg = () => (
  <svg
    className="logo-svg"
    viewBox="0 0 300 297"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
      fill="#00ff88"
      opacity="0.9"
    />
    <path
      d="M33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
      fill="#00a3ff"
      opacity="0.9"
    />
  </svg>
);

// ------------------------------------------------------------
// Main Component
// ------------------------------------------------------------
export default function ScrollHorizontal() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Move from 0 to -(total width of all cards + gaps)
  const totalScroll = (cardsData.length - 1) * (CARD_WIDTH + GAP) + 100;
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalScroll]);

  return (
    <>
      <div ref={containerRef} className="scroll-wrap">
        <div className="absolute inset-0 z-0">
          <MicroSlats
            preset="signal"
            color="#0a0a0f"
            glintColor="#2d56d7"
            backgroundColor="#0a0a0f"
            slatWidth={3}
            slatHeight={3}
            gap={10}
            roundness={1}
            interactive
            cursorStrength={2}
            cursorSize={100}
         
            glint={1.5}
            swirl={10}
            trail={1.4}
            lean={0}
            intro
            scale={1.5}
            speed={0.6}
            direction={250}
            chop={0.55}
            stretch={0}
    
            contrast={1.25}
            perspective={0.55}
            // fog={0.55}
            introDuration={1.5}
            paused={false}
          />
        </div>
        <div className="sticky-stage">
          <motion.div className="track px-8 lg:px-8 " style={{ x }}>
            {/* Left panel */}
            <div className="left-panel">
              <h2>
                Powering progress <br />
                across <span className="gradient-text">Industries</span>
              </h2>
              <p>
                End-to-end digital solutions tailored for governance, public
                safety, infrastructure, and beyond.
              </p>
              <div className="scroll-hint">
                <div className="mouse">
                  <div className="dot" />
                </div>
                <span>Scroll to explore</span>
              </div>
            </div>

            {/* Cards */}
            {cardsData.map((card) => (
              <div key={card.id} className="card">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="card-img"
                  sizes="(max-width: 768px) 280px, 420px"
                  priority={card.id <= 2}
                />
                <div className="overlay" />
                <LogoSvg />
                <div className="content">
                  <h3 className="title">{card.title}</h3>
                  <div className="desc-wrap">
                    <div className="line" />
                    <p>{card.description}</p>
                    <a href="#" className="cta">
                      Read more
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ----------------------------------------------
          Custom styles (can be moved to a CSS module)
          ---------------------------------------------- */}
      <style>{`
        .scroll-wrap {
          height: 400vh;
          position: relative;
          background: #0a0a0f;
        }

        .sticky-stage {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          overflow: hidden;
          // background: #2d56d7;
        }

        .track {
          display: flex;
          gap: ${GAP}px;
       
          will-change: transform;
          align-items: center;
          height: 100%;
        }

        /* Left panel */
        .left-panel {
          flex: 0 0 780px;
          max-width: 780px;
          padding-right: 20px;
          z-index: 10;
          pointer-events: none;
        }

        .left-panel .badge {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #00ff88;
          background: rgba(0, 255, 136, 0.10);
          padding: 6px 16px;
          border-radius: 100px;
          border: 1px solid rgba(0, 255, 136, 0.15);
          margin-bottom: 24px;
        }

        .left-panel h2 {
          font-size: clamp(2.4rem, 5vw, 4.2rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin-bottom: 20px;
          color: #fff;
        }

        .left-panel h2 .gradient-text {
          background: linear-gradient(135deg, #00ff88, #00a3ff, #00ff88);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .left-panel p {
          font-size: 1.05rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.7;
          max-width: 90%;
        }

        .left-panel .scroll-hint {
          margin-top: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.50);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .left-panel .scroll-hint .mouse {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 44px;
          border: 2px solid rgba(255, 255, 255, 0.50);
          border-radius: 20px;
          position: relative;
        }

        .left-panel .scroll-hint .mouse .dot {
          width: 4px;
          height: 4px;
          background: #00ff88;
          border-radius: 50%;
          animation: mouseScroll 2.4s ease-in-out infinite;
        }

        @keyframes mouseScroll {
          0% { transform: translateY(-6px); opacity: 0; }
          30% { opacity: 1; }
          60% { transform: translateY(10px); opacity: 0; }
          100% { transform: translateY(-6px); opacity: 0; }
        }

        /* Cards */
        .card {
          flex: 0 0 ${CARD_WIDTH}px;
          height: 520px;
          border-radius: 4px;
          position: relative;
          overflow: hidden;
          background: #15151f;
          transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          will-change: transform;
          cursor: default;
          margin-top: 40px;
        }

        .card .card-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .card .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.82) 10%, rgba(0,0,0,0.20) 55%, transparent 80%);
          transition: background 0.6s ease;
          z-index: 1;
        }

        .card:hover .overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.90) 5%, rgba(0,0,0,0.40) 50%, rgba(0,0,0,0.10) 75%);
        }

        .card:hover .card-img {
          transform: scale(1.06);
        }

        .card .logo-svg {
          position: absolute;
          top: 28px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          width: 44px;
          height: 44px;
          opacity: 0.70;
          transition: opacity 0.4s ease;
        }

        .card:hover .logo-svg {
          opacity: 1;
        }

        .card .content {
          position: absolute;
          bottom: 32px;
          left: 32px;
          right: 32px;
          z-index: 2;
          display: flex;
          flex-direction: column;
        }

        .card .content .title {
          font-size: 1.8rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #fff;
          margin: 0;
          line-height: 1.2;
        }

        .card .content .desc-wrap {
          margin-top: 12px;
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: max-height 0.6s cubic-bezier(0.23, 1, 0.32, 1),
                      opacity 0.5s cubic-bezier(0.23, 1, 0.32, 1),
                      margin 0.4s ease;
        }

        .card:hover .content .desc-wrap {
          max-height: 200px;
          opacity: 1;
          margin-top: 16px;
        }

        .card .content .desc-wrap .line {
          width: 40px;
          height: 2px;
          background: rgba(255,255,255,0.25);
          margin-bottom: 14px;
          border-radius: 4px;
          transition: width 0.5s ease, background 0.4s ease;
        }

        .card:hover .content .desc-wrap .line {
          width: 60px;
          background: #00ff88;
        }

        .card .content .desc-wrap p {
          font-size: 0.92rem;
          font-weight: 400;
          color: rgba(255,255,255,0.72);
          line-height: 1.6;
          margin: 0 0 14px 0;
        }

        .card .content .desc-wrap .cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 500;
          color: rgba(255,255,255,0.60);
          letter-spacing: 0.02em;
          transition: color 0.3s ease, transform 0.3s ease;
          text-decoration: none;
        }

        .card .content .desc-wrap .cta svg {
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
        }

        .card:hover .content .desc-wrap .cta {
          color: #fff;
        }

        .card:hover .content .desc-wrap .cta svg {
          transform: translate(4px, -4px);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .left-panel {
            flex: 0 0 300px;
            max-width: 300px;
          }
          .card {
            flex: 0 0 340px;
            height: 440px;
          }
          .card .content .title {
            font-size: 1.4rem;
          }
        }

        @media (max-width: 768px) {
          .sticky-stage {
            align-items: flex-start;
            padding-top: 10vh;
            overflow-x: auto;
          }
          .track {
            padding: 0 4vw;
            gap: 20px;
            flex-wrap: nowrap;
          }
          .left-panel {
            flex: 0 0 260px;
            max-width: 260px;
            padding-right: 12px;
          }
          .left-panel h2 {
            font-size: 1.8rem;
          }
          .left-panel p {
            font-size: 0.9rem;
          }
          .left-panel .scroll-hint {
            display: none;
          }
          .card {
            flex: 0 0 280px;
            height: 380px;
            border-radius: 18px;
          }
          .card .content {
            bottom: 20px;
            left: 20px;
            right: 20px;
          }
          .card .content .title {
            font-size: 1.2rem;
          }
          .card .content .desc-wrap p {
            font-size: 0.8rem;
          }
          .card .logo-svg {
            width: 32px;
            height: 32px;
            top: 18px;
          }
        }

        @media (max-width: 480px) {
          .left-panel {
            flex: 0 0 200px;
            max-width: 200px;
          }
          .left-panel h2 {
            font-size: 1.4rem;
          }
          .left-panel p {
            font-size: 0.78rem;
          }
          .card {
            flex: 0 0 220px;
            height: 320px;
          }
          .card .content .title {
            font-size: 1rem;
          }
          .card .content .desc-wrap p {
            font-size: 0.7rem;
          }
        }

        /* Reduce motion */
        @media (prefers-reduced-motion: reduce) {
          .track {
            transform: none !important;
          }
          .scroll-wrap {
            height: auto;
          }
          .sticky-stage {
            position: relative;
            height: auto;
            overflow-x: auto;
            padding: 40px 0;
          }
          .card .card-img {
            transition: none !important;
          }
          .card .overlay {
            transition: none !important;
          }
          .card .content .desc-wrap {
            max-height: 200px;
            opacity: 1;
            margin-top: 16px;
          }
          .left-panel .scroll-hint .mouse .dot {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
