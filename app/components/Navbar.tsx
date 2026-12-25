"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
type DropdownItem = {
  label: string;
  href: string;
  description?: string;
  isNew?: boolean;
  iconColor?: string;
};

type DropdownSection = {
  title?: string;
  items: DropdownItem[];
  image?: {
    src: string;
    alt: string;
    href: string;
    title: string;
    description: string;
  };
};

type NavItem = {
  label: string;
  href: string;
  dropdown?: {
    sections: DropdownSection[];
  };
};

// ----------------------------------------------------------------------
// Menu Data
// ----------------------------------------------------------------------
const navItems: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    dropdown: {
      sections: [
        {
          title: "AI Solutions",
          items: [
            {
              label: "Speech To Text",
              href: "/products/speech-to-text",
              description:
                "Enterprise-ready AI platform for workplace productivity",
              iconColor: "bg-blue-500",
              isNew: true,
            },
            {
              label: "Video Analytics",
              href: "/products/video-analytics",
              description:
                "Intelligent search and discovery for business insights",
              iconColor: "bg-blue-500",
            },
            {
              label: "Web SCADA (IoT)",
              href: "/products/web-scada",
              description: "Real-time industrial monitoring and control",
              iconColor: "bg-blue-500",
            },
          ],
        },
        {
          title: "Business Systems",
          items: [
            {
              label: "ERP",
              href: "/products/erp",
              description: "High-performance scalable language models",
              iconColor: "bg-quartz-500",
            },
            {
              label: "PMIS",
              href: "/products/pmis",
              description: "Project management information system",
              iconColor: "bg-quartz-500",
            },
            {
              label: "FMS",
              href: "/products/fms",
              description: "Facility management solutions",
              iconColor: "bg-quartz-500",
            },
            // {
            //   label: "Sports & Event Management System",
            //   href: "/products/SportManagment",
            //   description:
            //     "Manages sports events, registrations, schedules, and Payment.",
            //   iconColor: "bg-quartz-500",
            // },
          ],
        },
        {
          title: "Management",
          items: [
            // {
            //   label: "GPMS",
            //   href: "/products/gpms",
            //   description: "Multimodal search and retrieval tool",
            //   iconColor: "bg-coral-500",
            // },
            {
              label: "BG Management",
              href: "/products/bg-management",
              description: "Semantic boost to search quality",
              iconColor: "bg-coral-500",
            },
            {
              label: "HRMS",
              href: "/products/hrms",
              description: "Human resource management system",
              iconColor: "bg-coral-500",
            },
            // {
            //   label: "Fleet Management Solution",
            //   href: "/products/fleetManagment",
            //   description:
            //     "Tracks vehicles, drivers, fuel usage, and fleet performance.",
            //   iconColor: "bg-quartz-500",
            // },
          ],
        },
      ],
    },
  },
  {
    label: "Services",
    href: "/services",
    dropdown: {
      sections: [
        {
          items: [
            {
              label: "AI Software Development",
              href: "/services/ai-development",
            },
            { label: "LLM Development", href: "/services/llm-development" },
            { label: "AI Consulting", href: "/services/ai-consulting" },
            { label: "Video Analytics", href: "/services/video-analytics" },
            {
              label: "Technical Consulting",
              href: "/services/technical-consulting",
            },
            { label: "Data Engineering", href: "/services/data-engineering" },
            {
              label: "Product Engineering",
              href: "/services/product-engineering",
            },
            { label: "Cloud Management", href: "/services/cloud-management" },
            {
              label: "Custom Solutions(Web Applications and Mobile Apps)",
              href: "/services/custom-solutions",
            },
          ],
        },
        {
          items: [],
          image: {
            src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/576565d3fd7ed8946389af7b03c5d38a0b652b4e-576x576.png?auto=format&fit=max&q=100&w=288",
            alt: "Model Vault",
            href: "/solutions/model-vault",
            title: "Model Vault",
            description:
              "Your dedicated, secure model inference platform — managed by Digimind",
          },
        },
      ],
    },
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: {
      sections: [
        {
          title: "Industries",
          items: [
            {
              label: "E-Governance",
              href: "/industries/e-governance",
            },
            {
              label: "Sport and Welfare",
              href: "/industries/sport-and-welfare",
            },
            {
              label: "Public Safety & Emergency Services",
              href: "/industries/public-safety-emergency-services",
            },
            {
              label: "Irrigation and Water Supply",
              href: "/industries/irrigation-and-water-supply",
            },
            {
              label: "Manufacturing",
              href: "/industries/manufacturing",
            },
            {
              label: "Construction and Infrastructures",
              href: "/industries/construction-and-infrastructures",
            },
            {
              label: "Fintech",
              href: "/industries/fintech",
            },
          ],
        },
        // {
        //   items: [],
        //   image: {
        //     src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/c0c46b9c5008a6c82db0cf1c2acf23bf7dab0044-576x576.png?auto=format&fit=max&q=100&w=288",
        //     alt: "Digimind Labs",
        //     href: "/research",
        //     title: "Digimind Labs",
        //     description:
        //       "Our research lab that seeks to solve complex ML problems",
        //   },
        // },
      ],
    },
  },

  // {
  //   label: "Case Studies",
  //   href: "/caseStudy",
  //   dropdown: {
  //     sections: [
  //       {
  //         items: [
  //           { label: "Speech To Text", href: "/about" },
  //           { label: "Web SCADA", href: "/careers" },
  //           { label: "Fund Management", href: "/newsroom" },
  //           { label: "PMIS", href: "/partners" },
  //         ],
  //       },
  //     ],
  //   },
  // },
  {
    label: "Company",
    href: "/company",
    dropdown: {
      sections: [
        {
          items: [
            { label: "About Us", href: "/about" },
            { label: "News & Event", href: "/events" },
          ],
        },
      ],
    },
  },
  {
    label: "Contact",
    href: "/contact",
    // dropdown: {
    //   sections: [
    //     {
    //       items: [{ label: "Contact Sales", href: "/contact/sales" }],
    //     },
    //   ],
    // },
  },
  {
    label: "Careers",
    href: "/careers",
    // dropdown: {
    //   sections: [
    //     {
    //       items: [
    //         { label: "Open Positions", href: "/careers/jobs" },
    //         { label: "Internships", href: "/careers/internships" },
    //       ],
    //     },
    //   ],
    // },
  },
];

// ----------------------------------------------------------------------
// Desktop Dropdown Component
// "centerAligned" true  → centered under trigger (default for most items)
// "centerAligned" false → left-aligned to the left edge of the nav container
// ----------------------------------------------------------------------
const DesktopDropdown = ({
  sections,
  centerAligned = true,
}: {
  sections: DropdownSection[];
  centerAligned?: boolean;
}) => {
  return (
    <div
      className={[
        "absolute top-full mt-2 w-max max-w-[90vw] overflow-x-auto rounded-sm border border-neutral-90 bg-white shadow-xl",
        centerAligned
          ? "left-1/2 -translate-x-1/2"
          : "left-[-100] translate-x-0", // ← left-aligned to the trigger's left edge
      ].join(" ")}
    >
      <div className="relative p-6">
        <div className="flex gap-6">
          {sections.map((section, idx) => (
            <div key={idx} className="w-64">
              {section.title && (
                <p className="text-web3-14 uppercase font-eyebrow mb-4 text-primary bold">
                  {section.title}
                </p>
              )}
              {section.items && (
                <ul className="space-y-4">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="group/link relative">
                      <Link href={item.href} className="relative block">
                        <div className="absolute -inset-x-2 -inset-y-2 rounded opacity-0 transition-opacity duration-300 group-hover/link:opacity-100 bg-neutral-100" />
                        <div className="relative flex items-start gap-2">
                          {item.iconColor && (
                            <div
                              className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${item.iconColor}`}
                            />
                          )}
                          <div>
                            <div className="flex items-center gap-1">
                              <p className="text-web3-13 lg:text-web3-15 font-body">
                                {item.label}
                              </p>
                              {item.isNew && (
                                <span className="text-web3-5 uppercase font-eyebrow bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px]">
                                  NEW
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="text-web3-12 font-body mt-1 text-neutral-50">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.image && (
                <Link
                  href={section.image.href}
                  className="group/image block relative rounded-lg overflow-hidden"
                >
                  <img
                    src={section.image.src}
                    alt={section.image.alt}
                    className="w-64 h-64 object-cover transition-transform duration-300 group-hover/image:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-1 mb-1">
                      <p className="text-web3-16 lg:text-web3-18 font-body">
                        {section.image.title}
                      </p>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/image:translate-x-1" />
                    </div>
                    <p className="text-web3-14 font-body text-white/90">
                      {section.image.description}
                    </p>
                  </div>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// Main Navbar Component
// ----------------------------------------------------------------------
export default function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const lastScrollY = useRef(0);
  const [scrollDir, setScrollDir] = useState<"up" | "down">("up");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isSolutionsPage = pathname?.startsWith("/solutions") ?? false;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setScrollDir("down");
      } else {
        setScrollDir("up");
      }
      setScrollY(currentScrollY);
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleMenuEnter = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navbarHidden = scrollDir === "down" && scrollY > 50;
  const isScrolled = scrollY > 10;

  // FIX 1: Build the nav background class string without inline comments
  const navBgClass = isScrolled
    ? "bg-black/65 backdrop-blur-xl shadow-lg"
    : isSolutionsPage
      ? "bg-gradient-to-r from-blue-900/80 to-purple-900/80 backdrop-blur-md"
      : "bg-transparent";

  // FIX 2: Build the solutions border class separately, no comment in template literal
  const solutionsBorderClass = isSolutionsPage
    ? "border-b border-blue-400/30 shadow-blue-500/20"
    : "";

  return (
    <>
      <nav
        className={[
          "fixed top-0 z-50 w-full transition-all duration-500 ease-out",
          navbarHidden
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100",
          navBgClass,
          solutionsBorderClass,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" onClick={closeMobileMenu}>
            <img
              alt="Digimind"
              title="Digimind Technology"
              width="160"
              height="auto"
              className="hidden w-[160px] md:block"
              src="/images/dmt-white.svg"
            />
            <img
              alt="Digimind"
              title="Digimind Technology"
              width="32"
              height="32"
              className="h-8 w-8 md:hidden"
              src="/images/dmt-white.svg"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex flex-1 justify-center items-center gap-8 xl:gap-10">
            {navItems.map((item) => {
              // Solutions megamenu: left-align to trigger; all others: center
              const isSolutions = item.label === "Solutions";

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMenuEnter(item.label)}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link href={item.href} className="relative block py-2">
                    <p
                      className={[
                        "text-web3-14 font-body transition-colors duration-200",
                        isSolutions && isSolutionsPage
                          ? "text-blue-300 font-semibold"
                          : "text-white",
                      ].join(" ")}
                    >
                      {item.label}
                    </p>
                    <div className="relative">
                      {/* Hover underline */}
                      <div
                        aria-hidden="true"
                        className={[
                          "absolute mt-0.5 h-[1.8px] w-0 bg-gradient-to-r from-coral-500  bg-[linear-gradient(to_right,rgb(var(--color-primary-green)),rgb(var(--color-primary-blue)))] transition-[width]",
                          activeMenu === item.label ? "w-full" : "w-0",
                        ].join(" ")}
                      />
                      {/* Active-page underline for Solutions */}
                      {isSolutions && isSolutionsPage && (
                        <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded-full animate-pulse" />
                      )}
                    </div>
                  </Link>

                  {item.dropdown && activeMenu === item.label && (
                    <DesktopDropdown
                      sections={item.dropdown.sections}
                      centerAligned={!isSolutions} // ← Solutions aligns left; others center
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex-shrink-0 w-8 lg:hidden" />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        ref={mobileMenuRef}
        className={[
          "fixed inset-0 z-40 transition-all duration-300 lg:hidden",
          mobileMenuOpen ? "visible" : "invisible delay-300",
        ].join(" ")}
      >
        <div
          className={[
            "absolute inset-0 bg-black/50 transition-opacity duration-300",
            mobileMenuOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
          onClick={closeMobileMenu}
        />
        <div
          className={[
            "absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 ease-out",
            mobileMenuOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="flex flex-col h-full overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-neutral-80">
              <img
                src="/images/Digimind_Logo6.png"
                alt="Digimind"
                className="h-8 w-8"
              />
              <button
                onClick={closeMobileMenu}
                className="p-2 text-neutral-50 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 py-4">
              {navItems.map((item) => (
                <details
                  key={item.label}
                  className="group border-b border-neutral-80"
                >
                  <summary className="flex items-center justify-between px-4 py-4 cursor-pointer list-none">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-coral-500 opacity-0 transition-all group-open:opacity-100 group-open:w-2" />
                      <p className="text-web3-20 font-body">{item.label}</p>
                    </div>
                    <ChevronDown className="w-5 h-5 text-neutral-50 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-4 pb-4">
                    {item.dropdown?.sections.map((section, idx) => (
                      <div key={idx} className="mb-6">
                        {section.title && (
                          <p className="text-web3-14-eyebrow uppercase font-eyebrow text-neutral-50 mb-3">
                            {section.title}
                          </p>
                        )}
                        <ul className="space-y-3">
                          {section.items?.map((subItem, subIdx) => (
                            <li key={subIdx}>
                              <Link
                                href={subItem.href}
                                onClick={closeMobileMenu}
                                className="block py-2 hover:bg-neutral-90/30 rounded-lg px-2 transition-colors"
                              >
                                <p className="text-web3-16 font-body">
                                  {subItem.label}
                                </p>
                                {subItem.description && (
                                  <p className="text-web3-14 text-neutral-50 mt-1">
                                    {subItem.description}
                                  </p>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {section.image && (
                          <Link
                            href={section.image.href}
                            onClick={closeMobileMenu}
                            className="block mt-4 rounded-lg overflow-hidden"
                          >
                            <img
                              src={section.image.src}
                              alt={section.image.alt}
                              className="w-full h-40 object-cover"
                            />
                            <div className="mt-2">
                              <p className="text-web3-16 font-body">
                                {section.image.title}
                              </p>
                              <p className="text-web3-14 text-neutral-50">
                                {section.image.description}
                              </p>
                            </div>
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
