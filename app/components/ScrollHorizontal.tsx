"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

import Image from "next/image";

// Card data structured as JSON
const cardsData = [
  {
    "id": 1,
    "title": "E-Governance",
    "description": "Build secure and scalable digital governance platforms including citizen portals, e-services, digital records, workflow automation, e-office systems, grievance management, and smart government solutions.",
    "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 2,
    "title": "Sport and Welfare",
    "description": "Develop modern sports management and welfare platforms for athlete management, event scheduling, fitness tracking, scholarship programs, community engagement, and welfare administration.",
    "image": "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 3,
    "title": "Public Safety & Emergency Services",
    "description": "Deliver intelligent emergency response solutions including police management, fire services, ambulance dispatch, disaster management, command centers, and public safety monitoring systems.",
    "image": "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 4,
    "title": "Irrigation and Water Supply",
    "description": "Create smart water management solutions featuring SCADA monitoring, irrigation automation, pipeline management, water quality monitoring, asset management, and resource optimization.",
    "image": "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 5,
    "title": "Manufacturing",
    "description": "Enable digital manufacturing through ERP integration, production monitoring, quality control, inventory management, predictive maintenance, and Industry 4.0 technologies.",
    "image": "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 6,
    "title": "Construction and Infrastructures",
    "description": "Provide end-to-end digital solutions for infrastructure projects including project management, asset lifecycle management, BIM integration, contractor management, and progress tracking.",
    "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "id": 7,
    "title": "Fintech",
    "description": "Develop secure fintech applications including digital payments, banking platforms, lending solutions, financial analytics, compliance systems, and fraud detection technologies.",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function ScrollHorizontal() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    })

    // Move from first item centered to last item centered
    const totalDistance = (items.length - 1) * (ITEM_WIDTH + GAP)
    const x = useTransform(scrollYProgress, [0, 1.1], [0, -totalDistance])

    return (
       
        <div id="example">
            <section className="intro-section">
                <h2 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-2">Powering progress across {" "} 
             <motion.span
              className=" bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] bg-[length:200%_100%] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              Industries
            </motion.span></h2>
            </section>

            <div ref={containerRef} className="scroll-container">
                <div className="sticky-wrapper">
                    <motion.div className="gallery flex w-full max-w-6xl flex-col gap-6 md:flex-row" style={{ x }}>
                        {cardsData.map((card) => (
                            <div
                                key={card.id}
                                className="gallery-item group relative h-[500px] w-full overflow-hidden rounded-3xl bg-gray-100 shadow-lg md:w-1/3"
                               
                            >
                                  <Image
                                              src={card.image}
                                              alt={card.title}
                                              fill
                                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                              sizes="(max-width: 768px) 100vw, 33vw"
                                            />
                                
                                            {/* Gradient Overlay for Text Readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:via-black/40" />
                                

                               {/* Top Center Logo (Three overlapping circles) */}
            <div className="absolute left-1/2 top-8 -translate-x-1/2 text-white">
             <svg className="h-10 w-10" version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 297"><g id="Digimind_fav-removebg-preview"><path id="Path 0" className="s0" d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"></path><path id="Path 1" className="s1" d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"></path></g></svg>
            </div>

            {/* Text Content Area */}
            <div className="absolute bottom-10 left-8 right-8 z-10 flex flex-col text-white">
              <h2 className="text-4xl font-light tracking-wide text-white">{card.title}</h2>

              {/* ANIMATED BLOCK: Flows up on hover */}
              <div className="mt-4 flex flex-col space-y-3 transition-all duration-500 ease-in-out translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                
                {/* Separator Line */}
                <div className="h-px w-12 bg-white/70" />

                {/* Description */}
                <p className="text-sm font-light leading-relaxed text-white/90">
                  {card.description}
                </p>

                {/* Call to Action */}
              <div className="flex items-center text-white text-sm font-medium hover:text-blue-200 transition-colors group/link"><span>Read more</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right ml-1 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg></div>
              </div>
            </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
            <StyleSheet />
        </div>
     
    )
}

/**
 * ==============   Styles   ================
 */

function StyleSheet() {
    return (
        <style>{`
            body {
                overflow-x: hidden;
            }

            #example {
                height: auto;
                overflow: visible;
            }

            .intro-section {
                height: 18vh;
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                align-items: center;
                text-align: center;
                
            }

            .intro-section h1 {
                font-size: clamp(36px, 8vw, 72px);
                color: var(--white);
                margin: 0;
                text-transform: uppercase;
            }

            .scroll-container {
                height: 300vh;
                position: relative;
            }

            .sticky-wrapper {
                position: sticky;
                top: 0;
                height: 100vh;
                width: 400px;
                margin: 0 auto;
                display: flex;
                align-items: center;
                justify-content: flex-start;
                overflow: visible;
            }

            .gallery {
                display: flex;
                gap: 30px;
                will-change: transform;
            }

            .gallery-item {
                flex-shrink: 0;
                width: 400px;
                height: 500px;
                border-radius: 12px;
                position: relative;
                overflow: hidden;
                background-image: var(--item-image);
                background-size: cover;
                background-position: center;
            }

            .gallery-item::before {
                content: "";
                position: absolute;
                inset: 0;
                background: linear-gradient(
                    to bottom,
                    transparent 60%,
                    var(--item-color)
                );
                mix-blend-mode: multiply;
            }

            .item-content {
                position: absolute;
                bottom: 30px;
                left: 30px;
                z-index: 1;
            }

            .item-number {
                font-size: 14px;
                color: var(--item-color);
                font-family: "Geist Mono", monospace;
                display: block;
                margin-bottom: 8px;
            }

            .gallery-item h2 {
                font-size: 28px;
                font-weight: 600;
                color: var(--white);
                margin: 0;
            }

            .outro-section {
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            @media (max-width: 600px) {
                .sticky-wrapper {
                    width: 280px;
                }

                .gallery {
                    gap: 15px;
                }

                .gallery-item {
                    width: 280px;
                    height: 350px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .gallery {
                    transform: none !important;
                }
                .scroll-container {
                    height: auto;
                }
                .sticky-wrapper {
                    position: relative;
                    height: auto;
                    width: 100%;
                    overflow-x: auto;
                    padding: 50px 0;
                }
            }
        `}</style>
    )
}

/**
 * ==============   Data   ================
 */

const items = [
    { id: 1, color: "var(--hue-1)", label: "AI Software Development", image: "/images/solutions/solution2.jpg" },
    { id: 2, color: "var(--hue-2)", label: "LLM Development", image: "/images/solutions/solution2.jpg" },
    { id: 3, color: "var(--hue-3)", label: "AI Consulting", image: "/images/solutions/solution2.jpg" },
    { id: 4, color: "var(--hue-4)", label: "Video Analytics", image: "/images/solutions/solution2.jpg" },
    { id: 5, color: "var(--hue-5)", label: "Technical Consulting", image: "/images/solutions/solution2.jpg" },
    { id: 6, color: "var(--hue-1)", label: "Data Engineering", image: "/images/solutions/solution2.jpg" },
    { id: 7, color: "var(--hue-2)", label: "Product Engineering", image: "/images/solutions/solution2.jpg" },
    { id: 8, color: "var(--hue-3)", label: "Cloud Management", image: "/images/solutions/solution2.jpg" },
    { id: 9, color: "var(--hue-4)", label: "Custom Solutions (Web Applications and Mobile Apps)", image: "/images/solutions/solution2.jpg" },

]

const ITEM_WIDTH = 400
const GAP = 30
