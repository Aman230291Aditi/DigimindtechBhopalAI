"use client";
import { motion, Variants } from "framer-motion";
import React from "react";

type Solution = {
  label: string;
  href: string;
  iconUrl: string;
};

type LargeContent = {
  logoUrl: string;
  logoAlt: string;
  title: string;
  description: string;
  link: string;
  solutions: Solution[];
};

type LargeColumn = {
  type: "large";
  width: string;
  content: LargeContent;
};

type SmallItem = {
  logoUrl: string;
  alt: string;
  link: string;
};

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
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

// JSON data structure for all columns
const columnsData = [
  {
   type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
        "../images/clients/112.png",
      logoAlt: "Coca-Cola Europacific Partners (CCEP)",
      title: "Coca-Cola Europacific Partners (CCEP)",
      description:
        "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
      link: "https://www.rws.com/localization/services/resources/coca-cola-case-study/",
      solutions: [
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
            "https://www.rws.com/media/images/solution-icons_language-platforms_tcm228-287506.svg",
        },
      ],
    },
  },
  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
          "../images/clients/Anushka_power.png",
        alt: "Uber Eats",
        link: "https://www.rws.com/smallworldstudio/uber-eats-case-study/",
      },
      {
        logoUrl:
          "../images/clients/Apicom.png",
        alt: "Uber Eats",
        link: "https://www.rws.com/smallworldstudio/uber-eats-case-study/",
      },
    ],
  },
   {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
          "../images/clients/BBC.png",
        alt: "Uber Eats",
        link: "https://www.rws.com/smallworldstudio/uber-eats-case-study/",
      },
     {
        logoUrl:
          "../images/clients/Aurionpro.png",
        alt: "Uber Eats",
        link: "https://www.rws.com/smallworldstudio/uber-eats-case-study/",
      },
    ],
  },
   {
    type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
        "../images/clients/BMC.png",
      logoAlt: "Coca-Cola Europacific Partners (CCEP)",
      title: "Coca-Cola Europacific Partners (CCEP)",
      description:
        "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
      link: "https://www.rws.com/localization/services/resources/coca-cola-case-study/",
      solutions: [
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
            "https://www.rws.com/media/images/solution-icons_language-platforms_tcm228-287506.svg",
        },
      ],
    },
  },

    {
    type: "small-group" as const,
    width: "220px",
    items: [
     {
        logoUrl: "../images/clients/Biodiversity.jpg",
        alt: "MP Madhyam",
        link: "#",
      },
      {
        logoUrl: "../images/clients/BSNL.png",
        alt: "AIIMS",
        link: "#",
      }
    
    
    ],
  },
   {
    type: "small-group" as const,
    width: "220px",
    items: [
     {
        logoUrl: "../images/clients/MP_Madhyam.jpg",
        alt: "MP Madhyam",
        link: "#",
      },
      {
        logoUrl: "../images/clients/IPE.png",
        alt: "AIIMS",
        link: "#",
      },
    
    
    ],
  },
      {
    type: "small-group" as const,
    width: "220px",
    items: [
     {
        logoUrl: "../images/clients/INDIANBANK.png",
        alt: "MP Madhyam",
        link: "#",
      },
      {
        logoUrl: "../images/clients/directorateoflocalfundaudit.png.png",
        alt: "AIIMS",
        link: "#",
      }
    
    
    ],
  },

  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
         "../images/clients/CII.png",
        alt: "Kingfisher",
        link: "https://www.rws.com/localization/services/resources/kingfisher-case-study/",
      },
      {
        logoUrl:
           "../images/clients/MP_EOW.png",
        alt: "Zoho",
        link: "https://www.rws.com/localization/services/resources/zoho-case-study/",
      },
    ],
  },
  {
    type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
        "../images/clients/Daimler.png",
      logoAlt: "Coca-Cola Europacific Partners (CCEP)",
      title: "Coca-Cola Europacific Partners (CCEP)",
      description:
        "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
      link: "https://www.rws.com/localization/services/resources/coca-cola-case-study/",
      solutions: [
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
            "https://www.rws.com/media/images/solution-icons_language-platforms_tcm228-287506.svg",
        },
      ],
    },
  },
  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
          "../images/clients/MP_Police_Housing.png",
        alt: "Coachhub",
        link: "https://www.rws.com/localization/services/resources/coachhub-case-study/",
      },
      {
        logoUrl:
           "../images/clients/MP_Police.jpg",
        alt: "china airlines",
        link: "https://www.rws.com/content-management/tridion/resources/china-airlines-case-study/",
      },
    ],
  },

  {
    type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
          "../images/clients/MPT.png",
      logoAlt: "Coca-Cola Europacific Partners (CCEP)",
      title: "Coca-Cola Europacific Partners (CCEP)",
      description:
        "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
      link: "https://www.rws.com/localization/services/resources/coca-cola-case-study/",
      solutions: [
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
           "../images/clients/MP_PWD.png",
        },
      ],
    },
  },
  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
           "../images/clients/MSL.png",
        alt: "Raddison",
        link: "https://www.rws.com/content-management/tridion/resources/radisson-hotel-group-case-study/",
      },
      {
        logoUrl:
            "../images/clients/Nokia.png",
        alt: "Intralox",
        link: "https://www.rws.com/content-management/tridion/resources/intralox-case-study/",
      },
    ],
  },
   {
    type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
        "../images/clients/Bharart_benz.png",
      logoAlt: "Coca-Cola Europacific Partners (CCEP)",
      title: "Coca-Cola Europacific Partners (CCEP)",
      description:
        "Coca-Cola Europacific Partners (CCEP) find a more efficient and cost-effective way to meet increasing translation demand.",
      link: "https://www.rws.com/localization/services/resources/coca-cola-case-study/",
      solutions: [
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
            "https://www.rws.com/media/images/solution-icons_language-platforms_tcm228-287506.svg",
        },
      ],
    },
  },
  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
            "../images/clients/Novartis.png",
        alt: "Horiba",
        link: "https://www.rws.com/content-management/tridion/resources/horiba-medical-case-study/",
      },
      {
        logoUrl:
           "../images/clients/Dompe.png",
        alt: "RS components",
        link: "https://www.rws.com/language-weaver/resources/rs-components/",
      },
    ],
  },
  {
    type: "large" as const,
    width: "445px",
    content: {
      logoUrl:
          "../images/clients/People_link.png",
      logoAlt: "NETGEAR",
      title: "NETGEAR",
      description:
        "NETGEAR achieves global growth with localization services and technology",
      link: "https://www.rws.com/localization/services/resources/netgear-study/",
      solutions: [
        {
          label: "Language expert services",
          href: "/localization/language-expert-services/",
          iconUrl:
            "../images/clients/Primus.png",
        },
        {
          label: "Language platforms",
          href: "/localization/language-platforms/",
          iconUrl:
               "../images/clients/Rewa_MC.png",
        },
      ],
    },
  },
  {
    type: "small-group" as const,
    width: "220px",
    items: [
      {
        logoUrl:
            "../images/clients/WCD.jpg",
        alt: "Best Buy",
        link: "https://www.rws.com/language-weaver/resources/best-buy-canada/",
      },
      {
        logoUrl:
             "../images/clients/Wurth.png",
        alt: "Panasonics",
        link: "https://www.rws.com/content-management/tridion/resources/panasonic-case-study/",
      },
    ],
  },
];

// Component to render a single column based on type
const ColumnRenderer = ({ column }: { column: Column }) => {
  if (column.type === "large") {
    const { content } = column;
    return (
      <div
        className="mq-column large flex-shrink-0"
        style={{ width: column.width }}
      >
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

  // small-group type
  return (
    <div
      className="mq-column flex-shrink-0"
      style={{ width: column.width }}
    >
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

export default function TrustedMarquee() {
  // Duplicate the columns to create seamless loop
  const allColumns = [...columnsData, ...columnsData];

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
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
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

        {/* Continuous scrolling marquee with pause on hover */}
        <div
          className="marquee-wrapper overflow-hidden w-full"
          onMouseEnter={(e) => {
            e.currentTarget
              .querySelector(".marquee-track")
              ?.classList.add("paused");
          }}
          onMouseLeave={(e) => {
            e.currentTarget
              .querySelector(".marquee-track")
              ?.classList.remove("paused");
          }}
        >
          <div
            className="marquee-track flex flex-nowrap gap-6"
            style={{ width: "max-content" }}
          >
            {allColumns.map((column, idx) => (
              <ColumnRenderer key={idx} column={column} />
            ))}
          </div>
        </div>

        {/* Plain CSS with scoped class names */}
        <style>{`
          .marquee-track {
            animation: scroll 80s linear infinite;
          }
          .marquee-track.paused {
            animation-play-state: paused;
          }
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}