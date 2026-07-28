"use client"
import { personalInfo, experience, education } from "../data/Portfolio";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useIsMobile } from "../hook/use-mobile";
// import MobileNavigation from "@/components/MobileNavigation";
import { MapPin, Mail, Globe, AtSign, Phone } from "lucide-react";

export default function ExpertDetails() {
  const [activeSection, setActiveSection] = useState<string>("about-section");
  const [showBio, setShowBio] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "about-section",
        "experience-section",
        "education-section",
        "skills-section",
        "contact-section",
      ];

      // Find which section is currently in view
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is in viewport (with some offset for better UX)
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }

      // Detect if sidebar is stuck - show bio when sidebar reaches its sticky position
      const sidebar = document.querySelector('.md\\:sticky');
      if (sidebar) {
        const rect = sidebar.getBoundingClientRect();
        // Show bio when sidebar is at or near its sticky position (32px from top)
        setShowBio(rect.top <= 32);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Black Background Layer */}
      <div className="fixed inset-0 -z-20 bg-black" />

      {/* Background Image Layer with Opacity */}
      <div
        className="fixed inset-0 -z-10 opacity-70"
        style={{
          backgroundImage: `url('/images/Demo-2.webp')`,
          backgroundSize: "cover",
          backgroundPosition: isMobile ? "center top" : "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content Layer */}
      <div className="relative">
        <main className="w-full max-w-[1728px] mx-auto">
          {/* Hero Section - Mobile */}
          {isMobile ? (
            <motion.section 
              id="hero" 
              className="px-5 pt-12 pb-8"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {/* Left-aligned Photo */}
              <motion.div 
                className="flex justify-start mb-6"
                variants={itemVariants}
              >
                <div className="w-28 h-28 bg-white p-1 shadow-xl rounded-sm">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Name & Title - Left aligned with fluid typography */}
              <motion.div 
                className="text-left mb-6"
                variants={itemVariants}
              >
                <h1 
                  className="font-sans font-normal tracking-[-0.04em] text-white mb-2 leading-[84%]"
                  style={{
                    fontSize: "calc(36px + ((54 - 36) * (100vw - 320px) / (768 - 320)))",
                  }}
                >
                  {personalInfo.name}
                </h1>
                <p className="text-lg text-white/80 font-light">
                  {personalInfo.title}
                </p>
              </motion.div>

              {/* Contact Links - Proper list semantics */}
              <motion.ul 
                className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide list-none"
                variants={itemVariants}
              >
                {personalInfo.address && (
                  <li>
                    <a 
                      href={`https://maps.google.com/?q=${encodeURIComponent(personalInfo.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm whitespace-nowrap active:scale-95 transition-transform touch-target"
                    >
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>San Francisco</span>
                    </a>
                  </li>
                )}
                {personalInfo.email && (
                  <li>
                    <a 
                      href={`mailto:${personalInfo.email}`}
                      className="flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm whitespace-nowrap active:scale-95 transition-transform touch-target"
                    >
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span>Email</span>
                    </a>
                  </li>
                )}
                {personalInfo.website && (
                  <li>
                    <a 
                      href={`https://${personalInfo.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm whitespace-nowrap active:scale-95 transition-transform touch-target"
                    >
                      <Globe className="w-4 h-4 flex-shrink-0" />
                      <span>Website</span>
                    </a>
                  </li>
                )}
                {personalInfo.social && (
                  <li>
                    <a 
                      href={`https://twitter.com/${personalInfo.social.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm whitespace-nowrap active:scale-95 transition-transform touch-target"
                    >
                      <AtSign className="w-4 h-4 flex-shrink-0" />
                      <span>{personalInfo.social}</span>
                    </a>
                  </li>
                )}
              </motion.ul>
            </motion.section>
          ) : (
            /* Hero Section - Desktop/Tablet */
            <section id="hero" className="grid grid-cols-24 gap-0 py-20">
              <div
                className="section-title-h1 font-sans font-normal leading-[84%] tracking-[-0.06em] flex flex-col mb-8 md:mb-12 text-white order-2 md:order-none col-start-2 md:col-start-5 col-span-20 md:col-span-13"
                style={{
                  fontSize: "calc(54px + ((114 - 54) * (100vw - 390px) / (1728 - 390)))",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                <h1>{personalInfo.name}</h1>
                <p>{personalInfo.title}</p>
              </div>

              <div
                className="flex items-start justify-center md:justify-end mb-6 md:mb-0 order-1 md:order-none col-start-2 md:col-start-18 col-span-5 md:col-span-3"
                style={{
                  gridRow: "1",
                }}
              >
                <div
                  className="bg-white p-1 shadow-lg max-w-[150px] md:max-w-none"
                  style={{
                    aspectRatio: "1 / 1",
                    maxHeight: "200px",
                  }}
                >
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="col-start-2 md:col-start-5 col-span-20 md:col-span-13 space-y-2 text-body-lg text-white order-3">
                {personalInfo.address && <p>{personalInfo.address}</p>}
                {personalInfo.phone && <p>{personalInfo.phone}</p>}
                {personalInfo.email && (
                  <p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="hover:text-white/80 transition-colors cursor-pointer"
                    >
                      {personalInfo.email}
                    </a>
                  </p>
                )}
                {personalInfo.website && (
                  <p>
                    <a
                      href={`https://${personalInfo.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white/80 transition-colors cursor-pointer"
                    >
                      {personalInfo.website}
                    </a>
                  </p>
                )}
                {personalInfo.social && (
                  <p>
                    <a
                      href={`https://twitter.com/${personalInfo.social.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white/80 transition-colors cursor-pointer"
                    >
                      {personalInfo.social}
                    </a>
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Blog-Style Layout Section */}
          <motion.div 
            className={`${isMobile ? '' : 'grid grid-cols-24 gap-0'}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <section
              className={`
                ${isMobile 
                  ? 'mx-5 px-5 py-10 rounded-2xl mobile-nav-spacing' 
                  : 'col-start-2 md:col-start-5 col-span-22 md:col-span-16 grid grid-cols-24 gap-0 px-6 md:px-12 py-10 md:py-16 rounded-lg'
                }
                shadow-lg bg-background/85 backdrop-blur-custom
              `}
            >
              {/* Sidebar Navigation - Hidden on Mobile */}
              {!isMobile && (
                <div
                  className="col-span-24 md:col-start-1 md:col-span-6 self-start md:sticky"
                  style={{
                    top: "2rem",
                  }}
                >
                  {/* Sticky Bio Section - fades in when sidebar sticks */}
                  <div
                    className={`transition-opacity duration-500 mb-3 ${
                      showBio ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      pointerEvents: showBio ? 'auto' : 'none'
                    }}
                  >
                    {/* Photo */}
                    <div className="mb-3 -ml-2">
                      <div className="w-12 h-12 bg-white p-0.5">
                        <img
                          src={personalInfo.avatar}
                          alt={personalInfo.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="font-medium -ml-2">
                      {personalInfo.name}
                    </h3>

                    {/* Role */}
                    <p className="text-body text-muted-foreground -ml-2">
                      {personalInfo.title}
                    </p>

                    {/* Email */}
                    {personalInfo.email && (
                      <div className="text-body mb-4 -ml-2">
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="transition-colors cursor-pointer"
                          style={{ color: "#d63f31" }}
                        >
                          Email me
                        </a>
                      </div>
                    )}

                    {/* Divider */}
                    <div className="border-t border-border -ml-2"></div>
                  </div>

                  <nav className={`flex flex-col gap-4 transition-all duration-500 ease-out ${showBio ? 'translate-y-0 opacity-100' : '-translate-y-[160px] opacity-80'}`}>
                    <button
                      onClick={() => scrollToSection("about-section")}
                      className={`w-full text-left transition-all border-l-2 touch-target ${
                        activeSection === "about-section"
                          ? "nav-item-active"
                          : "nav-item border-l-transparent"
                      }`}
                    >
                      About
                    </button>

                    <button
                      onClick={() => scrollToSection("experience-section")}
                      className={`w-full text-left transition-all border-l-2 touch-target ${
                        activeSection === "experience-section"
                          ? "nav-item-active"
                          : "nav-item border-l-transparent"
                      }`}
                    >
                      Experience
                    </button>

                    <button
                      onClick={() => scrollToSection("education-section")}
                      className={`w-full text-left transition-all border-l-2 touch-target ${
                        activeSection === "education-section"
                          ? "nav-item-active"
                          : "nav-item border-l-transparent"
                      }`}
                    >
                      Education
                    </button>

                    <button
                      onClick={() => scrollToSection("skills-section")}
                      className={`w-full text-left transition-all border-l-2 touch-target ${
                        activeSection === "skills-section"
                          ? "nav-item-active"
                          : "nav-item border-l-transparent"
                      }`}
                    >
                      Skills
                    </button>

                    <button
                      onClick={() => scrollToSection("contact-section")}
                      className={`w-full text-left transition-all border-l-2 touch-target ${
                        activeSection === "contact-section"
                          ? "nav-item-active"
                          : "nav-item border-l-transparent"
                      }`}
                    >
                      Contact
                    </button>
                  </nav>
                </div>
              )}

              {/* Content Area */}
              <div className={`${isMobile ? '' : 'col-span-24 md:col-start-7 md:col-span-18'} self-start`}>
                <div className="space-y-12 md:space-y-16 text-foreground">
                  {/* About Section */}
                  <div id="about-section" className="scroll-mt-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-6 md:mb-8">About</h2>
                    <div>
                      <p className="text-base md:text-body-lg leading-relaxed">{personalInfo.bio}</p>
                    </div>
                  </div>

                  {/* Experience Section */}
                  <div id="experience-section" className="scroll-mt-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-4 pb-4 border-b border-foreground/20">Experience</h2>
                    {experience.map((exp) => (
                      <div
                        key={exp.id}
                        className={`${isMobile ? 'py-6' : 'grid grid-cols-[140px_1fr] gap-8 py-6'}`}
                      >
                        <div className={`flex items-start ${isMobile ? 'mb-3' : ''}`}>
                          <span className="mr-2">■</span>
                          <span className="text-body text-muted-foreground">
                            {exp.startDate}-{exp.endDate}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium">{exp.role}</h3>
                          <p className="text-muted-foreground">
                            {exp.company}
                          </p>
                          <p className="mt-2 text-sm md:text-base leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Education Section */}
                  <div id="education-section" className="scroll-mt-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-4 pb-4 border-b border-foreground/20">Education</h2>
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className={`${isMobile ? 'py-6' : 'grid grid-cols-[140px_1fr] gap-8 py-6'}`}
                      >
                        <div className={`flex items-start ${isMobile ? 'mb-3' : ''}`}>
                          <span className="mr-2">■</span>
                          <span className="text-body text-muted-foreground">
                            {edu.startYear}-{edu.endYear}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium">{edu.degree}</h3>
                          <p className="text-muted-foreground">
                            {edu.institution}
                          </p>
                          {edu.details && (
                            <p className="mt-2 text-sm md:text-base leading-relaxed">
                              {edu.details}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Skills Section */}
                  <div id="skills-section" className="scroll-mt-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-6 md:mb-8">Skills</h2>
                    <div>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                        {personalInfo.skills.split(",").map((item:any, index:number) => (
                          <span
                            key={index}
                            className="px-3 md:px-4 py-2 md:py-2 bg-secondary text-secondary-foreground text-sm md:text-body rounded-md active:scale-95 transition-transform"
                          >
                            {item.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div id="contact-section" className="scroll-mt-8">
                    <h2 className="text-xl md:text-2xl font-semibold mb-6 md:mb-8">Contact</h2>
                    <div className="space-y-4">
                      {personalInfo.address && (
                        <a 
                          href={`https://maps.google.com/?q=${encodeURIComponent(personalInfo.address)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-base md:text-body-lg hover:text-primary transition-colors touch-target"
                        >
                          <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          <span>{personalInfo.address}</span>
                        </a>
                      )}
                      {personalInfo.phone && (
                        <a 
                          href={`tel:${personalInfo.phone}`}
                          className="flex items-center gap-3 text-base md:text-body-lg hover:text-primary transition-colors touch-target"
                        >
                          <Phone className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          <span>{personalInfo.phone}</span>
                        </a>
                      )}
                      {personalInfo.email && (
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="flex items-center gap-3 text-base md:text-body-lg transition-colors touch-target"
                          style={{ color: "#d63f31" }}
                        >
                          <Mail className="w-5 h-5 flex-shrink-0" />
                          <span>{personalInfo.email}</span>
                        </a>
                      )}
                      {personalInfo.website && (
                        <a
                          href={`https://${personalInfo.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-base md:text-body-lg transition-colors touch-target"
                          style={{ color: "#d63f31" }}
                        >
                          <Globe className="w-5 h-5 flex-shrink-0" />
                          <span>{personalInfo.website}</span>
                        </a>
                      )}
                      {personalInfo.social && (
                        <a
                          href={`https://twitter.com/${personalInfo.social.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-base md:text-body-lg transition-colors touch-target"
                          style={{ color: "#d63f31" }}
                        >
                          <AtSign className="w-5 h-5 flex-shrink-0" />
                          <span>{personalInfo.social}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        </main>
      </div>

      {/* Mobile Bottom Navigation
      {isMobile && (
        <MobileNavigation 
          activeSection={activeSection} 
          onNavigate={scrollToSection} 
        />
      )} */}
    </div>
  );
}
