"use client";
import { motion, Variants } from "framer-motion";
import React, { useEffect, useRef } from "react";

type Solution = { label: string; href: string; iconUrl?: string };

type LargeColumn = {
  type: "large";
  width: string;
  content: {
    logoUrl: string;
    logoAlt: string;
    title: string;
    description: string;
    link: string;
    solutions: Solution[];
  };
};

type SmallItem = { logoUrl: string; alt: string; link: string };
type SmallGroupColumn = {
  type: "small-group";
  width: string;
  items: SmallItem[];
};
type Column = LargeColumn | SmallGroupColumn;

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

// ---------- Data ----------
const IMG = "../images/clients/";
const DMT = "";
const CASE = `${DMT}`;
const DIGI = `${DMT}`;
const DMTS = `${DMT}`;
const PLATFORM_ICON = `${DMT}`;

// [file, alt, link]
const small = (...items: [string, string, string][]): SmallGroupColumn => ({
  type: "small-group",
  width: "220px",
  items: items.map(([file, alt, link]) => ({ logoUrl: IMG + file, alt, link })),
});

const large = (
  file: string,
  title: string,
  description: string,
  link: string,
  solutions: Solution[],
): LargeColumn => ({
  type: "large",
  width: "445px",
  content: {
    logoUrl: IMG + file,
    logoAlt: title,
    title,
    description,
    link,
    solutions,
  },
});

// const platforms = (iconUrl: string): Solution => ({
//   label: "Language platforms",
//   href: "/localization/language-platforms/",
//   iconUrl,
  
// });



const columnsData: Column[] = [
  large(
    "112.png",
    "Dial 112",
    "Dial 112 is India's integrated Emergency Response Support System, providing citizens with a single helpline for police & emergency services.",
    "#",
    [{ label: "Ai Solution", href: "/services/ai-development" } , { label: "HRMS", href: "products/hrms" }],
  ),
  small(
    ["Anushka_power.png", "DMTS Eats", DMTS],
    ["Apicom.png", "DMTS Eats", DMTS],
  ),
  small(["BBC.png", "DMTS Eats", DMTS], ["Aurionpro.png", "DMTS Eats", DMTS]),
  large(
    "AIIMS.png",
    "AIIMS",
    "AIIMS Tender EMD simplifies online Earnest Money Deposit submissions. Ensures secure transactions and transparent tender management.",
    "#",
    [{ label: "Fund Management System", href: "/products/fms" }],
  ),
  // coke("BMC.png"),
  small(["directorateoflocalfundaudit.png", "directorateoflocalfundaudit", "#"], ["BSNL.png", "BSNL", "#"]),

   large(
    "Nirasys.png",
    "Nirasys",
    "Niraysys Video Analytics provides AI-powered video surveillance and real-time monitoring. It enables intelligent detection, security analysis, and automated alerts. \n",
    "#",
    [{ label: "HRMS", href: "/products/fms" },{ label: "Video Analytics", href: "/products/fms" }],
  ),
  small(["Katyayni.jpg", "Katyayni", "#"], ["IPE.png", "IPE", "#"]),
  small(
    ["Jansampark.jpeg", "Jansampark", "#"],
    ["Mercedes.png", "Mercedes", "#"],
  ),
  large(
    "MP_Madhyam.jpg",
    "Madhyam",
    "Madhyam manages 35,000 virtual accounts for secure and efficient financial transactions, ensuring seamless payment tracking and management.",
    "#",
    [{ label: "Fund Management System", href: "/products/fms" }],
  ),
  small(
    ["CII.png", "Kingfisher", `${CASE}kingfisher-case-study/`],
    ["MP_EOW.png", "EOW", "#"],
  ),
  // coke("Daimler.png"),

  large(
    "Laxmi.png",
    "LAXMI",
    "Laxmi Web SCADA IoT enables real-time industrial monitoring and control. It provides centralized data visualization, remote operations, and smart automation",
    "#",
    [{ label: "Web Scada IOT", href: "/products/fms" }],
  ),
  small(
    ["MP_Police_Housing.png", "Coachhub", "#"],
    ["MP_Police.jpg", "MP_Police", "#"],
  ),
  // coke("MPT.png", IMG + "MP_PWD.png"),
   large(
    "Waarta.png",
    "Waarta",
    "Waarta Connections delivers smart SCADA, IoT, and industrial automation solutions for irrigation, water management, power, and infrastructure.",
    "#",
    [{ label: "ERP Soution", href: "/products/erp" }, { label: "PMIS", href: "/products/pmis" } , { label: "Web Scada IOT", href: "/products/web-scada" }],
  ),
  small(
    ["MSL.png", "Raddison", `${DIGI}radisson-hotel-group-case-study/`],
    ["Nokia.png", "Intralox", `${DIGI}intralox-case-study/`],
  ),
 large(
    "MP_Police_Housing.png",
    "MP Police Housing",
    "MP Police – Technology solutions deployed for Simhastha Kumbh, including PMIS, EBG, and HRMS for efficient event, workforce, and resource management.",
    "#",
    [ { label: "PMIS", href: "/products/pmis" } , { label: "BG Management", href: "/products/bg-management" }],
  ),
  small(
    ["Novartis.png", "Horiba", `${DIGI}horiba-medical-case-study/`],
    [
      "Dompe.png",
      "RS components",
      `${DMT}/language-weaver/resources/rs-components/`,
    ],
  ),
 large(
    "INDIANBANK.png",
    "INDIANBANK",
    "Indian Bank – PMIS solution for efficient project monitoring, workflow management, progress tracking, and centralized reporting.",
    "#",
    [ { label: "PMIS", href: "/products/pmis" }],
  ),
   large(
    "ICICI.png",
    "ICIC Bank",
    "ICICI Bank – Digital solutions for streamlined banking operations, workflow management, process automation, and efficient data management.",
    "#",
    [ { label: "Fund Management System", href: "/products/fms" } , { label: "ERP", href: "/products/erp" }],
  ),
   large(
    "HDFC.png",
    "HDFC",
    "HDFC – FMS and PMIS solutions for streamlined facility management, project monitoring, workflow automation, and centralized reporting.",
    "#",
    [ { label: "PMIS", href: "/products/pmis" } , { label: "Fund Management System", href: "/products/fms" }],
  ),
  large(
    "SBI.png",
    "SBI",
    "SBI – FMS solutions for streamlined facility management, project monitoring, workflow automation, and centralized reporting.",
    "#",
    [{ label: "Fund Management System", href: "/products/fms" }],
  ),
  small(
    [
      "WCD.jpg",
      "Best Buy",
      `${DMT}/language-weaver/resources/best-buy-canada/`,
    ],
    ["Wurth.png", "Panasonics", `${DIGI}panasonic-case-study/`],
  ),

   large(
    "BMC.png",
    "BMC",
    "BMC Bhopal – PMIS solution for project monitoring, work progress tracking, resource management, and centralized reporting.",
    "#",
    [{ label: "PMIS", href: "/products/pmis" }],
  ),
   large(
    "MP_PWD.png",
    "MPPWD",
    "MP PWD Bhopal – PMIS solution for project monitoring, work progress tracking, resource management, and centralized reporting.",
    "#",
    [{ label: "PMIS", href: "/products/pmis" }],
  ),
   large(
    "MPRDC.png",
    "MPRDC",
    "MPRDC – PMIS solution for project monitoring, work progress tracking, resource management, and centralized reporting.",
    "#",
    [{ label: "PMIS", href: "/products/pmis" }],
  ),
  small(
    ["Rewa_MC.png", "REWA", "#"],
    ["Primus.png", "Primus", "#"],
  ),
  small(
    ["Technosys.png", "Technosys", "#"],
    ["Knight.jpg", "Knight", "#"],
  ),
];

// ---------- Column ----------
const ColumnRenderer = ({ column }: { column: Column }) => {
  if (column.type === "large") {
    const { content } = column;
    return (
      <div className="mq-column large flex-shrink-0" style={{ width: "100%" }}>
        <div className="mq-column-group">
          <div className="bg-white border rounded-md ">
            <div className="grid_cards__card border-b px-6 py-6 pb-7">
              <div className="grid_cards__card_content">
                <div
                  // href={content.link}
                  className="card_inner card_inner__link block"
                  // target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="text_header">
                    <div className="card-logo mb-2">
                      <img
                        alt={content.logoAlt}
                        className="card-logo-image h-[70px] w-[70px] object-contain"
                        height="70"
                        src={content.logoUrl}
                        width="70"
                        loading="eager"
                      />
                    </div>
                    <div className="text_header__description text-gray-600 text-md">
                      <p className="text-sm">{content.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid_cards__card px-6 py-6">
              <div className="grid_cards__card_content">
                <div className="card_inner card_buttons buttons--row flex flex-wrap gap-2">
                  <div className="text_header__tagline text-xs font-semibold text-gray-500 w-full">
                    Solutions used
                  </div>
                  {content.solutions.map((solution, idx) => (
                    <a
                      key={idx}
                      href={solution.href}
                      className="btn btn--small btn--outline btn--light inline-flex items-center gap-1 px-3 py-1 border border-gray-300 rounded-[4px] text-sm hover:bg-gray-50"
                    >
                      <span className="icon">
                        <svg className="left-icon-image w-3 h-3" version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 297"><g id="Digimind_fav-removebg-preview"><path id="Path 0" className="s0" d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"></path><path id="Path 1" className="s1" d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"></path></g></svg>
                        {/* <img
                          src={solution.iconUrl}
                          className="left-icon-image w-5 h-5"
                          alt="ai icon"
                          width="24"
                          height="24"
                        /> */}
                      </span>
                      <span className="btn--text">{solution.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mq-column flex-shrink-0" style={{ width: "100%" }}>
      <div className="mq-column-group flex flex-col gap-4">
        {column.items.map((item, idx) => (
          <div
            key={idx}
            // href={item.link}
            className="grid_cards__card bg-white border border-gray-200 rounded-md p-6 flex items-center justify-center h-[160px] hover:shadow-md transition-shadow"
          
            rel="noopener noreferrer"
          >
            <div className="grid_cards__card_content">
              <div className="card_inner card-logo card_inner__link">
                <img
                  alt={item.alt}
                  className="card-logo-image h-[70px] w-[70px] object-contain"
                  height="70"
                  src={item.logoUrl}
                  width="70"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Slider ----------
const PX_PER_SECOND = 65; // higher = faster
export default function TrustedMarquee() {
  const allColumns = [...columnsData, ...columnsData];
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ active: false, moved: false, startX: 0, lastX: 0 });

  // Move the track, wrapping after one full set so the loop is endless
  const move = (dx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const copy = track.children[columnsData.length] as HTMLElement;
    const setWidth =
      copy.offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
    if (!setWidth) return;
    offset.current = (offset.current + dx) % setWidth;
    if (offset.current > 0) offset.current -= setWidth;
    track.style.transform = `translate3d(${offset.current}px, 0, 0)`;
  };

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      if (!hovering.current && !drag.current.active)
        move(-PX_PER_SECOND * seconds);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const endDrag = () => (drag.current.active = false);

  return (
    <section className="min-h-screen bg-center bg-no-repeat bg-contain">
      <div className="py-15">
        <div className="space-y-2 mb-10">
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0}
            variants={textVariants}
            className="text-3xl md:text-3xl text-center lg:text-4xl font-bold text-gray-900 leading-tight tracking-tight"
          >
            Trusted by the best
          </motion.h1>

          <motion.h2
            initial="hidden"
            animate="visible"
            custom={1}
            variants={textVariants}
            className="text-3xl md:text-3xl text-center lg:text-4xl font-bold text-gray-900"
          >
            <motion.span
              className="bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] text-center bg-[length:200%_100%] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
              Featured partners
            </motion.span>
          </motion.h2>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={textVariants}
            className="text-gray-500 text-sm md:text-sm max-w-2xl mx-auto mt-2 text-center"
          >
            We offer innovative consulting to help your business excel in a
            dynamic world
          </motion.p>
        </div>

        <div
          className="marquee-wrapper overflow-hidden w-full cursor-grab active:cursor-grabbing select-none"
          style={{ touchAction: "pan-y" }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hovering.current = true;
          }}
          onPointerLeave={(e) => {
            hovering.current = false;
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) endDrag();
          }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            drag.current = {
              active: true,
              moved: false,
              startX: e.clientX,
              lastX: e.clientX,
            };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d.active) return;
            if (!d.moved && Math.abs(e.clientX - d.startX) > 5) {
              d.moved = true;
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            if (d.moved) {
              move(e.clientX - d.lastX);
              d.lastX = e.clientX;
            }
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // A drag should not open the card's link
            if (drag.current.moved) e.preventDefault();
            drag.current.moved = false;
          }}
        >
          <div
            ref={trackRef}
            className="marquee-track flex flex-nowrap gap-4 sm:gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {allColumns.map((column, idx) => (
              <div
                key={idx}
                className="flex-shrink-0"
                style={{
                  width: `min(${column.width}, ${column.type === "large" ? "85vw" : "42vw"})`,
                }}
              >
                <ColumnRenderer column={column} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
