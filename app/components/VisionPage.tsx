"use client";

import { useState } from "react";
import { motion, LayoutGroup, Transition } from "framer-motion";
import { Linkedin } from "lucide-react";
import Image from "next/image";
import Button from "./Button";
import SoftBlurIn from "./About/SoftBlurInProps";

// --- Types ---
type TabData = {
  id: string;
  label: string;
  quote?: string;
  imageSrc?: string;
  videoSrc?: string;
  type: "content" | "team";
};

type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin: string;
};

// --- Data (Tabs) ---
const TABS_CONTENT: TabData[] = [
  {
    id: "who-we-are",
    label: "Who we are",
    quote:
      "Empowered by 9+ years of experience, our pioneering vision of reshaping businesses for the digital era is now making a mark in IT industry. We provide services in cloud based custom software development, SAAS based products and mobile application development. We design and deliver the best in class solutions and stand on our commitments by going one extra mile to meet our client needs",
    imageSrc:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop",
    type: "content",
  },
  {
    id: "what-we-do",
    label: "What we Do",
    quote:
      "We make IT, possible for all your business needs! DIGIMIND has been helping companies across various industries to optimize business processes through end-to-end IT Solutions. With our specialized team of IT professionals, we serve customers worldwide and help them transform their businesses with cloud-native custom software solutions. With our lean product development approach, we build scalable software applications that solve complex business problems.",
    imageSrc:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
    type: "content",
  },
  {
    id: "how-we-work",
    label: "How Digimind work for you",
    videoSrc: "https://www.digimindtechnology.com/assets/document/BUILDESK.mp4",
    type: "content",
  },
  {
    id: "our-expert",
    label: "Our Expert",
    type: "team",
  },
];

// --- Team Members Data ---
const teamData: TeamMember[] = [
  {
    id: 1,
    name: "Anoop Upadhyay",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2671&auto=format&fit=crop",
    bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries. Digimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years. Anoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    linkedin: "https://linkedin.com/in/anoopupadhyay",
  },
  {
    id: 2,
    name: "Ashish Pyasi",
    role: "Chief Operations Officer",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1668d4?q=80&w=2487&auto=format&fit=crop",
    bio: "Ashish Pyasi is Digiminid’s Founder and Director, leading the company’s global ridesharing strategy, designing and implementing production operations, corporate development, software development and writing, internal audit and treasury functions. Over 15+ years of extensive experience in software coding, writing IT solutions, designing, factoring, writing & re-writing solutions, producing low-latency, more responsive and scalable several customized enterprise software’s for prestigious corporations across the globe. With a strong and authoritative personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data, Javascript, Ajax, jQuery, XML, ASP.NET MVC, C#, Server Architecture, and analytics, to provide powerful solutions and products for clients in a wide range of industries including: e-Commerce, finance, automobile, retail, logistics, energy, manufacturing, healthcare, telecommunications, media & entertainment, and travel. Digimind established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company based in Bhopal with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years. Ashish is known for his expertise in technical skills, technical guidance to the team, diligence and deep connect with his clients, Ashish’s leadership style is commendable and recognized by everyone.",
    linkedin: "https://linkedin.com/in/ashishpyasi",
  },
  {
    id: 3,
    name: "Abhinav Mandora",
    role: "Manager Product Development",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2487&auto=format&fit=crop",
    bio: "Abhinav Mandora is the Manager of Product Development at Digimind, where he oversees the end-to-end lifecycle of innovative software products. With a sharp focus on bridging the gap between business goals and technical execution, Abhinav leads cross-functional agile teams to deliver high-quality, scalable solutions. He possesses deep expertise in product strategy, UX/UI principles, and modern development frameworks, ensuring that every product not only meets market demands but also exceeds user expectations. An advocate for continuous improvement and digital transformation, he has successfully launched multiple enterprise-grade platforms that have driven significant growth for clients. Known for his proactive problem-solving, collaborative spirit, and ability to adapt to rapidly changing technologies, Abhinav plays a crucial role in maintaining Digimind's reputation for excellence in product engineering and timely delivery.",
    linkedin: "https://linkedin.com/in/abhinavmandora",
  },
];

export default function VisionPage() {
  const [activeTabId, setActiveTabId] = useState<string>("who-we-are");
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [expandedBioId, setExpandedBioId] = useState<number | null>(null);

  const toggleBio = (id: number) => {
    setExpandedBioId((prev) => (prev === id ? null : id));
  };

  const activeContent = TABS_CONTENT.find((tab) => tab.id === activeTabId)!;

  // Shared spring transition for absolute buttery smoothness
  const springTransition: Transition = {
    type: "spring",
    stiffness: 400,
    damping: 30,
  };

  return (
    <div className="min-h-screen p-4 md:p-10 flex items-center justify-center relative">
      <div className="bg-[repeating-linear-gradient(90deg,rgba(204,204,204,0.27)_0px,rgba(204,204,204,0.27)_1px,transparent_1px,transparent_96px),repeating-linear-gradient(0deg,rgba(204,204,204,0.27)_0px,rgba(204,204,204,0.27)_1px,transparent_1px,transparent_96px),repeating-linear-gradient(0deg,rgba(255,255,255,0.09)_0px,rgba(255,255,255,0.09)_1px,transparent_1px,transparent_12px),repeating-linear-gradient(90deg,rgba(255,255,255,0.09)_0px,rgba(255,255,255,0.09)_1px,transparent_1px,transparent_12px)] bg-white bg-origin-content relative w-full max-w-6xl border border-gray-200 rounded-sm p-8 md:p-14 overflow-hidden shadow-sm">
        {/* Top Right Decorative Graphic */}
        <div className="absolute top-2 right-2 w-[210px] h-[210px] opacity-80 z-10 pointer-events-none transform ">
          <svg
            version="1.2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 300 297"
          >
            <g id="Digimind_fav-removebg-preview">
              <path
                id="Path 0"
                className="s0"
                d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
              />
              <path
                id="Path 1"
                className="s1"
                d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
              />
            </g>
          </svg>
        </div>

        {/* Main Content Container */}
        <div className="relative z-20">
          {/* Header Section */}
          <div className="text-center mb-10">
            <SoftBlurIn className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 block">
              We create a culture that inspires us to together
            </SoftBlurIn>

               <motion.h5
              className="text-3xl md:text-4xl font-bold bg-[linear-gradient(90deg,#00ff88,#00a3ff,#00ff88)] text-center bg-[length:200%_100%] bg-clip-text text-transparent block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
            Work smart.
            </motion.h5>
          
          </div>

          {/* Custom Tab Navigation */}
          <div className="relative flex flex-wrap justify-center gap-3 mb-8 bg-[#f5f5f5] px-[13px] py-[10px] max-w-[654px] mx-auto rounded-[36px]">
            <LayoutGroup>
              {TABS_CONTENT.map((tab) => {
                const isActive = activeTabId === tab.id;
                return (
                  <div key={tab.id} className="relative">
                    {isActive && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ background: "#ffffff" }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                    <motion.button
                      onClick={() => {
                        setActiveTabId(tab.id);
                        setExpandedBioId(null);
                      }}
                      initial={{ y: 0 }}
                      animate={{ y: [0, -3, 0] }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-4 py-2 rounded-full text-sm transition-colors duration-200 ease-in-out z-10 cursor-pointer tracking-[1px]
                        ${isActive ? "text-[#06a5e7] font-normal" : "text-gray-600 hover:text-gray-900 bg-transparent"}
                      `}
                    >
                      {tab.label}
                    </motion.button>
                  </div>
                );
              })}
            </LayoutGroup>
          </div>

          {/* Animated Content Card */}
          <div
            className="border bg-white border-gray-100 rounded-xl px-6 py-8 md:py-15 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative min-h-[400px]"
            onMouseEnter={() => setIsCardHovered(true)}
            onMouseLeave={() => setIsCardHovered(false)}
          >
            <motion.div
              key={activeTabId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full relative z-1"
            >
              {activeTabId === "our-expert" ? (
                <>
                  {/* TEAM GRID LAYOUT */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
                    {teamData.map((member) => {
                      const isExpanded = expandedBioId === member.id;
                      return (
                        <motion.div
                          layout
                          key={member.id}
                          transition={springTransition}
                          className="bg-white rounded-sm border border-gray overflow-hidden hover:shadow-sm relative"
                        >
                          {/* Container that shrinks the large image */}
                          <motion.div
                            layout
                            transition={springTransition}
                            className="relative w-full cursor-pointer overflow-hidden"
                            onClick={() => toggleBio(member.id)}
                          >
                            {/* Image Transforms from Large to Small, and moves Up */}
                            <motion.div
                              layoutId={`image-${member.id}`}
                              transition={springTransition}
                              className={`relative ${
                                isExpanded
                                  ? "w-[100px] h-[100px] shrink-0 mt-2 ml-2 "
                                  : "w-full aspect-square rounded-xl"
                              }`}
                            >
                              <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className={
                                  isExpanded
                                    ? "rounded-sm object-cover border border-grey p-1"
                                    : "object-cover"
                                }
                                sizes="(max-width: 768px) 100vw, 33vw"
                              />
                            </motion.div>
                          </motion.div>

                          {/* Container for Name, Role, and Bio (Height fluctuates naturally here) */}
                          <motion.div
                            layout
                            transition={springTransition}
                            className={`p-5 ${isExpanded ? "relative z-10" : ""}`}
                          >
                            {/* Name and Role */}
                            <motion.div
                              layout
                              transition={springTransition}
                              className="flex justify-between items-start"
                            >
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                  {member.name}
                                </h3>
                                <p className="text-gray-500 text-sm mt-1">
                                  {member.role}
                                </p>
                              </div>
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-blue-600 transition-colors"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="100%"
                                  viewBox="0 0 25 24"
                                  fill="none"
                                  className="h-5 w-5"
                                >
                                  <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M5.33301 3.24268C4.50458 3.24268 3.83301 3.91425 3.83301 4.74268V19.7427C3.83301 20.5711 4.50458 21.2427 5.33301 21.2427H20.333C21.1614 21.2427 21.833 20.5711 21.833 19.7427V4.74268C21.833 3.91425 21.1614 3.24268 20.333 3.24268H5.33301ZM9.35377 7.2454C9.3594 8.20165 8.64362 8.79087 7.79424 8.78665C6.99408 8.78243 6.29658 8.1454 6.3008 7.24681C6.30502 6.40165 6.97299 5.72243 7.84065 5.74212C8.72096 5.76181 9.3594 6.40728 9.35377 7.2454ZM13.1127 10.0044H10.5927H10.5913V18.5643H13.2547V18.3646C13.2547 17.9847 13.2544 17.6047 13.2541 17.2246C13.2533 16.2108 13.2524 15.1959 13.2576 14.1824C13.259 13.9363 13.2702 13.6804 13.3335 13.4455C13.5711 12.568 14.3601 12.0013 15.2404 12.1406C15.8057 12.2291 16.1797 12.5568 16.3372 13.0898C16.4343 13.423 16.4779 13.7816 16.4821 14.129C16.4935 15.1766 16.4919 16.2242 16.4903 17.2719C16.4897 17.6417 16.4891 18.0117 16.4891 18.3815V18.5629H19.161V18.3576C19.161 17.9056 19.1608 17.4537 19.1605 17.0018C19.16 15.8723 19.1594 14.7428 19.1624 13.6129C19.1638 13.1024 19.109 12.599 18.9838 12.1054C18.7968 11.3713 18.4101 10.7638 17.7815 10.3251C17.3357 10.0129 16.8463 9.81178 16.2993 9.78928C16.237 9.78669 16.1742 9.7833 16.1111 9.77989C15.8314 9.76477 15.5471 9.74941 15.2797 9.80334C14.5147 9.95662 13.8426 10.3068 13.3349 10.9241C13.2759 10.9949 13.2182 11.0668 13.1321 11.1741L13.1127 11.1984V10.0044ZM6.51465 18.5671H9.16543V10.01H6.51465V18.5671Z"
                                    fill="currentColor"
                                  ></path>
                                </svg>
                              </a>
                            </motion.div>

                            {/* Smoothly expanding Bio Text */}
                            {isExpanded && (
                              <motion.div
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{
                                  ...springTransition,
                                  opacity: { duration: 0.2 },
                                }}
                                className="overflow-hidden pt-3"
                              >
                                <div className="max-h-[200px] overflow-y-auto pr-2 text-gray-700 text-sm leading-relaxed border-t border-gray-100 pt-3">
                                  {member.bio}
                                </div>
                              </motion.div>
                            )}
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="flex justify-center my-10">
                    <Button href="/ourTeam" label="Our Team" />
                  </div>
                </>
              ) : /* --- CONTENT SECTION --- */
              activeTabId === "how-we-work" ? (
                <div className="w-full">
                  <div className="relative h-[350px] md:h-[500px] rounded-lg overflow-hidden bg-gray-100 w-full">
                    <video
                      src={activeContent.videoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={activeContent.imageSrc || ""}
                      alt={activeContent.label}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-col justify-between h-full py-5">
                    <div>
                      <div className="flex items-center gap-2 mb-8 text-2xl font-extrabold text-primary-500 tracking-[0.5px]">
                        <span className="relative inline-block before:content-[''] before:absolute before:left-0 before:bottom-[-2px] before:w-full before:h-[1.8px] before:bg-[linear-gradient(to_right,rgb(var(--color-primary-green)),rgb(var(--color-primary-blue)))]">
                          {activeContent.label}
                        </span>
                      </div>
                      {activeContent.quote && (
                        <p className="text-gray-800 leading-relaxed mb-6 font-medium">
                          &quot;{activeContent.quote}&quot;
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
