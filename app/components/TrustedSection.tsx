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
type SmallGroupColumn = { type: "small-group"; width: string; items: SmallItem[] };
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
const RWS = "https://www.rws.com";
const CASE = `${RWS}/localization/services/resources/`;
const TRIDION = `${RWS}/content-management/tridion/resources/`;
const UBER = `${RWS}/smallworldstudio/uber-eats-case-study/`;
const PLATFORM_ICON = `${RWS}/media/images/solution-icons_language-platforms_tcm228-287506.svg`;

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
  solutions: Solution[]
): LargeColumn => ({
  type: "large",
  width: "445px",
  content: { logoUrl: IMG + file, logoAlt: title, title, description, link, solutions },
});

const platforms = (iconUrl: string): Solution => ({
  label: "Language platforms",
  href: "/localization/language-platforms/",
  iconUrl,
});

const coke = (file: string, iconUrl: string = PLATFORM_ICON) =>
  large(
    file,
    "Coca-Cola Europacific Partners (CCEP)",
    "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
    `${CASE}coca-cola-case-study/`,
    [platforms(iconUrl)]
  );

const columnsData: Column[] = [
  large(
    "112.png",
    "Dial 112",
    "Dial 112 is India's integrated Emergency Response Support System, providing citizens with a single helpline for police & emergency services.",
    "#",
    [{ label: "Ai Solution", href: "/services/ai-development" }]
  ),
  small(["Anushka_power.png", "Uber Eats", UBER], ["Apicom.png", "Uber Eats", UBER]),
  small(["BBC.png", "Uber Eats", UBER], ["Aurionpro.png", "Uber Eats", UBER]),
  coke("BMC.png"),
  small(["Biodiversity.jpg", "MP Madhyam", "#"], ["BSNL.png", "BSNL", "#"]),
  small(["MP_Madhyam.jpg", "MP Madhyam", "#"], ["IPE.png", "IPE", "#"]),
  small(
    ["INDIANBANK.png", "MP Madhyam", "#"],
    ["directorateoflocalfundaudit.png.png", "AIIMS", "#"]
  ),
  small(
    ["CII.png", "Kingfisher", `${CASE}kingfisher-case-study/`],
    ["MP_EOW.png", "Zoho", `${CASE}zoho-case-study/`]
  ),
  coke("Daimler.png"),
  small(
    ["MP_Police_Housing.png", "Coachhub", `${CASE}coachhub-case-study/`],
    ["MP_Police.jpg", "china airlines", `${TRIDION}china-airlines-case-study/`]
  ),
  coke("MPT.png", IMG + "MP_PWD.png"),
  small(
    ["MSL.png", "Raddison", `${TRIDION}radisson-hotel-group-case-study/`],
    ["Nokia.png", "Intralox", `${TRIDION}intralox-case-study/`]
  ),
  coke("Bharart_benz.png"),
  small(
    ["Novartis.png", "Horiba", `${TRIDION}horiba-medical-case-study/`],
    ["Dompe.png", "RS components", `${RWS}/language-weaver/resources/rs-components/`]
  ),
  large(
    "People_link.png",
    "NETGEAR",
    "NETGEAR achieves global growth with localization services and technology",
    `${CASE}netgear-study/`,
    [
      {
        label: "Language expert services",
        href: "/localization/language-expert-services/",
        iconUrl: IMG + "Primus.png",
      },
      platforms(IMG + "Rewa_MC.png"),
    ]
  ),
  small(
    ["WCD.jpg", "Best Buy", `${RWS}/language-weaver/resources/best-buy-canada/`],
    ["Wurth.png", "Panasonics", `${TRIDION}panasonic-case-study/`]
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
                <a
                  href={content.link}
                  className="card_inner card_inner__link block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="text_header">
                    <div className="card-logo mb-4">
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
                </a>
              </div>
            </div>
            <div className="grid_cards__card px-6 py-6">
              <div className="grid_cards__card_content">
                <div className="card_inner card_buttons buttons--row flex flex-wrap gap-2 mt-4">
                  <div className="text_header__tagline text-xs font-semibold text-gray-500 w-full">
                    Solutions used
                  </div>
                  {content.solutions.map((solution, idx) => (
                    <a
                      key={idx}
                      href={solution.href}
                      className="btn btn--small btn--outline btn--light inline-flex items-center gap-1 px-3 py-1 border border-gray-300 rounded-full text-sm hover:bg-gray-50"
                    >
                      <span className="icon">
                        <img
                          src={solution.iconUrl}
                          className="left-icon-image w-5 h-5"
                          alt="ai icon"
                          width="24"
                          height="24"
                        />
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
          <a
            key={idx}
            href={item.link}
            className="grid_cards__card bg-white border border-gray-200 rounded-md p-6 flex items-center justify-center h-[160px] hover:shadow-md transition-shadow"
            target="_blank"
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
          </a>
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
    const setWidth = copy.offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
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
      if (!hovering.current && !drag.current.active) move(-PX_PER_SECOND * seconds);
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
            We offer innovative consulting to help your business excel in a dynamic world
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
            drag.current = { active: true, moved: false, startX: e.clientX, lastX: e.clientX };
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