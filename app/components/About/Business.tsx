"use client";

import Image from "next/image";
import { Plus, X } from "lucide-react";
import { motion, Variants, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";
import StaggerFromCenter from "./StaggerFromCenterProps";
import SoftBlurIn from "./SoftBlurInProps";
import BottomUpLetters from "./BottomUpLetters";

// --- DATA (Added Bio field for the Sidebar) ---
const leaders = [
  {
    id: 1,
    name: "Abhinav Mandora",
    designation: "Senior Project Manager",
    image: "/images/teams/Abhinav_Mandora.jpeg",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "",
    twitter: "",
    email: "",

  },
  {
    id: 2,
    name: "Rajendra Parauha",
    designation: "Senior Project Manager",
    image: "/images/teams/Rajendra_Parauha.jpeg",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "https://www.linkedin.com/in/rajendra-parauha-0ab2a2112",
    twitter: "",
    email: "",
  },
  {
    id: 3,
    name: "Ravi Joshi",
    designation: "Senior Project Manager",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    image: "/images/teams/Ravi_Joshi.png",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 4,
    name: "Rajesh Kumar Sahu",
    designation: "Senior Project Coordinator",
    image: "/images/teams/Rajesh_Sahu2.png",
     bio: "Rajesh Kumar Sahu is a Business Analyst and Project Coordinator at 'Digimind Technology Services.' He possesses experience in government IT projects, requirements gathering, client coordination, project monitoring, documentation, software testing, and implementation. His primary focus is on ensuring the smooth execution of projects and delivering high-quality software solutions. He is also skilled at communicating effectively with others to explain project requirements and ensure they are followed accurately.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "https://www.linkedin.com/in/rajesh-kumar-sahu-8a8305113",
    twitter: "",
    email: "",
  },
  {
    id: 5,
    name: "Alka Sengar",
    designation: "Project Manager",
    image: "/images/teams/Alka_Sengar.png",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "https://www.linkedin.com/in/alka-sengar-1457b9112",
    twitter: "",
    email: "",
  },
  {
    id: 6,
    name: "Aayush Sharma",
    designation: "Senior Project Coordinator",
     bio: "Ayush Sharma is a Project Coordinator at Digimind Technology Services, with experience in government IT projects, business development, project monitoring, and software implementation.Skilled in coordinating with government departments, understanding business requirements, managing client relationships, identifying business opportunities, and facilitating collaboration between clients and technical teams.Focused on effective project execution, stakeholder coordination, client engagement, and delivering technology-driven solutions that support organizational growth and digital transformation.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    image: "/images/teams/Aayush_Sharma.jpeg",
    linkedin: "https://www.linkedin.com/in/aayush-sharma-497046204",
    twitter: "",
    email: "",
  },
  {
    id: 7,
    name: "Vaibhav Kumar",
    designation: "Senior Project Manager",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    image: "/images/teams/VaibhavKumar_.jpg",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 8,
    name: "Neeraj Upadhyay",
    designation: "Business Analyst",
    image: "/images/teams/Neeraj_Uphadyay.png",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "https://www.linkedin.com/in/neeraj-techno-functional",
    twitter: "",
    email: "",
  },
  {
    id: 9,
    name: "Rishabh Mishra",
    designation: "Business Dev. Management",
    image: "/images/teams/Rishab_Mishra.png",
     bio: "https://www.linkedin.com/in/rishabh-mishra-a1713b120",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 10,
    name: "Tarun Mathankar",
    designation: "Project Coordinator",
    image: "/images/teams/Tarun_Mathankar.png",
     bio: "Tarun Mathankar is a Business Analyst and Project Coordinator at Digimind Technology Services with experience in government IT projects, business analysis, project monitoring support Unit, and software implementation. Skilled in understanding business requirements, coordinating with stakeholders, managing client relationships, and facilitating communication between clients and technical teams. Experienced in the end-to-end software development lifecycle, including requirement gathering, documentation, test scenario creation, quality assurance, and implementation support. Focused on delivering effective technology solutions through structured coordination and business-oriented analysis.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "https://www.linkedin.com/in/tarun-mathankar-66bb64219",
    twitter: "",
    email: "",
  },
  {
    id: 11,
    name: "Pranav Zade",
    designation: "Business Dev. Executive",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    image: "/images/teams/Pranav_Zade.jpeg",
    linkedin: "",
    twitter: "",
    email: "",
  },
  {
    id: 12,
    name: "Shreni Jain",
    designation: "Management Associate",
    image: "/images/teams/Shreni_Jain.jpeg",
     bio: "Shreni Jain is a management professional at Digimind Technology Services with an interest in business operations, innovation and continuous learning. She values collaboration, creative thinking and contributing to the growth and success of the organization.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "http://www.linkedin.com/in/shreni-jain-158947314",
    twitter: "",
    email: "",
  },
  {
    id: 13,
    name: "Muskan Gautam",
    designation: "Procurement Associate",
    image: "/images/teams/Muskan_Gautam.jpeg",
     bio: "Anoop Upadhyay is Digiminid’s Chief executive officer (CEO), leading the company’s global ridesharing strategy, operations & corporate development. Over 15+ years of extensive experience in IT consulting, having developed several customized enterprise software for prestigious corporations across the globe. With a strong and influencing personality, thought-leading Entrepreneur and Strategic Advisory, he has been instrumental in effectuating various technologies like cloud, mobility, big data and analytics, to provide powerful solutions and products for clients in a wide range of industries./n/nDigimind Technology Services Pvt. Ltd. established in 2010 with an aim to revolutionize global IT solutions. He believes that with strategy and innovation every technological challenge can be addressed effectively. Digimind is the fastest growing and globally recognized IT consulting and services company, with multiple delivery centres all over the globe. Digimind is awarded by various reputed organizations for excellently delivering and providing Enterprise Software Solutions, IT consulting and Services across the globe for the past years./n/nAnoop leads a team of over 60+ professionals in 5+ global locations helping forward-looking enterprises re–imagine and transform their businesses. Known for his hands-on approach, motivational content, diligence and deep connect with his teams and clients, Anoop’s leadership style is commendable and recognized by everyone.",
    expertise:'Leadership, strategy, operations, and digital transformation.',
    linkedin: "",
    twitter: "",
    email: "",
  },
];
// --- VARIANTS ---
const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  hover: { y: -8, boxShadow: "0px 20px 40px rgba(0,0,0,0.15)" },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -10 },
  visible: { opacity: 1, scale: 1, rotate: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: 0 },
};

// --- LEADER CARD COMPONENT (Kept exactly as your original) ---
const LeaderCard = ({
  leader,
  onSelect,
}: {
  leader: (typeof leaders)[0];
  onSelect: (leader: (typeof leaders)[0]) => void;
}) => {
  const controls = useAnimation();

  return (
    <div
      className="group relative overflow-visible rounded-md transition-all duration-300"
      onMouseEnter={() => controls.start("visible")}
      onMouseLeave={() => controls.start("hidden")}
    >
      {/* Background cutout div */}
      <div className="bg-white rounded-xl absolute inset-0 z-0 m-0 w-full h-full [clip-path:polygon(100%_0,100%_calc(100%-65px),calc(100%-49px)_calc(100%-47px),calc(100%-65px)_100%,0_100%,0_0)]"></div>

      {/* Image */}
      <div className="relative m-2 h-[320px] overflow-hidden rounded-md">
        <button
          className="w-full h-full relative block"
          onClick={() => onSelect(leader)}
        >
          <Image
            src={leader.image}
            alt={leader.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
          />
        </button>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 z-20 flex h-6 w-6 items-center justify-center rounded-sm bg-white/10 backdrop-blur-md border border-white/20 text-white hover:text-blue-600 transition-colors"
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

        <motion.div
          initial="hidden"
          animate="visible"
          whileHover="hover"
          variants={cardVariants}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.button
            initial="hidden"
            animate={controls}
            whileHover={{ scale: 1.1 }}
            variants={iconVariants}
            transition={{ duration: 0.2, delay: 0.05 }}
            className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-[#2d56d7] backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(80,106,176,0.35)]"
            aria-label="Open Profile"
          >
            <Plus size={16} color="#ffffff" strokeWidth={3} />
          </motion.button>
        </motion.div>
      </div>

      {/* Text Content */}
      <div className="py-4 pl-3 pr-10 relative z-11">
        <h3 className="text-xl font-semibold">{leader.name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
          {leader.designation}
        </p>
      </div>

      {/* Bottom Right SVG Fill */}
      <svg
        className="absolute bottom-0 right-0 z-10 h-[77px] w-[75px]"
        viewBox="0 0 87 90"
        fill="none"
      >
        <path
          fill="#FFFFFF"
          d="M35.43 45.104 23.71 81.57A12.146 12.146 0 0 1 12.145 90C5.438 90 0 84.562 0 77.854V16C0 7.163 7.163 0 16 0h55c8.837 0 16 7.163 16 16v2c0 8.837-7.163 16-16 16H50.663a16 16 0 0 0-15.232 11.104Z"
        />
      </svg>

      {/* Green Button */}
      <button className="absolute bottom-0 right-0 z-20 flex h-10 w-[41px] items-center justify-center">
        <i className="btn-icon relative inline-flex overflow-hidden p-2.5 w-[51px] h-full bg-transparent transition-transform duration-600 ease-[cubic-bezier(.25,1,.5,1)] origin-right scale-100 group-hover:scale-[0.875]">
          <svg
            className="absolute top-0 left-0 w-full h-full z-10"
            xmlns="http://www.w3.org/2000/svg"
            width="51"
            height="48"
            fill="none"
            viewBox="0 0 51 48"
          >
            <path
              d="M6.728 9.09A12 12 0 0 1 18.369 0H39c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12.37C4.561 48-1.167 40.663.727 33.09l6-24Z"
              className="transition-colors duration-600 ease-[cubic-bezier(.25,1,.5,1)] fill-[#12e408] group-hover:fill-[#06a5e7]"
            />
          </svg>
        </i>
      </button>
    </div>
  );
};

// --- NEW MODAL COMPONENT (Matched to Screenshot) ---
const TeamMemberModal = ({
  member,
  onClose,
}: {
  member: (typeof leaders)[0] | null;
  onClose: () => void;
}) => {
  if (!member) return null;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={modalVariants}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 bg-white w-full max-w-6xl h-[90vh] max-h-[800px] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
        >
          <X size={22} color="#1f2937" strokeWidth={2.5} />
        </button>

        {/* --- LEFT COLUMN --- */}
        <div className="w-full md:w-[40%] lg:w-[35%] p-10 pt-16 bg-white flex flex-col items-center justify-center border-r border-gray-100">
          {/* Organic Shape Image Wrapper */}
          <div className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] relative bg-gray-100 shadow-sm overflow-hidden rounded-[42%_58%_70%_30%_/_44%_50%_50%_56%]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Personal Social Media Label */}
          <h4 className="mt-12 mb-4 text-sm text-gray-500 font-medium text-left w-full max-w-[280px]">
            Connect with{" "}
            <span className="font-bold text-[#2d56d7]">{member.name}</span> on
            social media:
          </h4>

          {/* Social Icons Row */}
          <div className="flex items-center gap-4 w-full max-w-[280px]">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="p-1 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                <span className="z-20 flex h-6 w-6 items-center justify-center rounded-sm bg-white/10 backdrop-blur-md border border-white/20 text-blue hover:text-blue-600 transition-colors">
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
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* --- RIGHT COLUMN --- */}
        <div className="w-full md:w-[60%] lg:w-[65%] p-8 md:p-12 overflow-y-auto m-2">
          <div className="max-w-xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2d56d7] mb-6 tracking-tight">
              {member.name}
            </h2>

            {/* Bio */}
            <p className="text-gray-700 text-[15px] sm:text-base leading-[1.75] mb-8 whitespace-pre-line">
              {member.bio}
            </p>

            {/* Expertise Section */}
            <div className="border-t border-gray-100 pt-2">
              <h4 className="text-gray-500 font-bold mb-2">Expertise</h4>
              <p className="text-gray-900 leading-relaxed">
                {member.expertise ||
                  "Leadership, strategy, operations, and digital transformation."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function BusinessPage() {
  const [selectedMember, setSelectedMember] = useState<
    (typeof leaders)[0] | null
  >(null);

  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMember]);

  return (
    <section className="bg-[#F6F5F2] py-20 relative">
      {/* MODAL */}
      {selectedMember && (
        <TeamMemberModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}

      <div className="mx-auto max-w-[1600px] px-6">
        <div className="grid  gap-5 py-5">
          {/* Left Content */}
          <div className="h-fit">
            <div className="flex gap-1 items-start">
              <div className="w-[50px] h-[50px]  z-10 pointer-events-none transform ">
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
                    ></path>
                    <path
                      id="Path 1"
                      className="s1"
                      d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
                    ></path>
                  </g>
                </svg>
              </div>
              <div className="realtive pt-2">
                <SoftBlurIn className="text-4xl md:text-4xl font-bold text-[#2D56D7] leading-tight">
                  Management Team
                </SoftBlurIn>
                <p className=" text-gray-500 text-md leading-relaxed  max-w-5xl">
                  Our Management Team embodies our mission, combining expertise
                  in synthetic biology, chemistry and AI to transform human
                  health and aging.
                </p>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {leaders.map((leader, index) => (
            <LeaderCard
              key={index}
              leader={leader}
              onSelect={setSelectedMember}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
