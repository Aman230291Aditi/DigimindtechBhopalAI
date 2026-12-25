"use client";

import Link from "next/link";

// ----------------------------------------------------------------------
// Footer link data — mirrors the Navbar structure
// ----------------------------------------------------------------------
const footerColumns = [
  {
    heading: { label: "Solutions", href: "/solutions" },
    items: [
      { label: "Speech To Text", href: "/products/speech-to-text" },
      { label: "Video Analytics", href: "/products/video-analytics" },
      { label: "Web SCADA (IoT)", href: "/products/web-scada" },
      { label: "ERP", href: "/products/erp" },
      { label: "PMIS", href: "/products/pmis" },
      { label: "FMS", href: "/products/fms" },

      { label: "BG Management", href: "/products/bg-management" },
      { label: "HRMS", href: "/products/hrms" },
    ],
  },
  {
    heading: { label: "Services", href: "/services" },
    items: [
      { label: "AI Software Development", href: "/services/ai-development" },
      { label: "LLM Development", href: "/services/llm-development" },
      { label: "AI Consulting", href: "/services/ai-consulting" },
      { label: "Video Analytics", href: "/services/video-analytics" },
      { label: "Software Consulting", href: "/services/software-consulting" },
      { label: "Data Engineering", href: "/services/data-engineering" },
      { label: "Product Engineering", href: "/services/product-engineering" },
      { label: "Cloud Management", href: "/services/cloud-management" },
    ],
  },
  {
    heading: { label: "Industries", href: "/industries" },
    items: [
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Financial Services", href: "/industries/financial-services" },
      { label: "Energy & Utilities", href: "/industries/energy" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Telecommunications", href: "/industries/telecom" },
      { label: "Public Sector", href: "/industries/public-sector" },
    ],
  },
  {
    heading: { label: "Contact", href: "/contact" },
    items: [
      { label: "Contact Sales", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/digimind/",
    alt: "LinkedIn",
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/887d959399f6bf8e33daf171f45def4b6f639db1-20x20.svg",
  },
 
  {
    href: "https://x.com/digimind",
    alt: "X",
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/783361226e7933d923e8efe155fd777c45af9575-20x20.svg",
  },
  {
    href: "mailto:support@digimind.com",
    alt: "Support",
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/d49dca3b830efca8ab6f3b8c35ebd7db55bc7cfa-20x20.svg",
  },
];

// ----------------------------------------------------------------------
// Footer Component
// ----------------------------------------------------------------------
const Footer = () => {
  return (
    <footer role="contentinfo" className="relative border-border border-t">
      <section
        className="relative w-full px-4 lg:px-10 pt-12 md:pt-10 pb-12 md:pb-10 text-black flex min-h-[400px] flex-col bg-neutral-15 md:!pt-20   bg-[url('/images/wave-bg-03-B5LBS6kU.png')]
      bg-cover bg-center bg-no-repeat"
      >
        <div className="absolute inset-0 bg-white/75"></div>
        <div className="relative z-10 mx-auto w-full max-w-web3-full-screen">
          {/* ── Top row: newsletter + nav columns ── */}
          <div className="mb-10 flex flex-col md:mb-20 md:flex-row md:justify-between md:gap-20">
            {/* Newsletter block */}
            <div className="mb-14 md:mb-0 md:max-w-[260px]">
              <div className="mb-5">
                <img
                  src="/images/Digimind_Logo6.png"
                  alt="Digimind"
                  width="180"
                  height="auto"
                />
              </div>

              {/* <div className="mb-9 text-neutral-60 portable-text-breaks">
                <p className="text-web3-11 font-body">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
                  voluptatem inventore conse{" "}
                </p>
              </div> */}

              {/* Email form */}
              {/* <form className="flex w-full min-w-0 items-center gap-2">
                <div className="flex w-full min-w-0 flex-1 flex-col items-stretch gap-0">
                  <div className="flex w-full gap-2">
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      className="min-w-0 flex-1 bg-transparent border-b border-neutral-60 text-left text-pureWhite placeholder:text-neutral-400 focus:outline-none focus:border-white pb-1 text-web3-14 font-body"
                    />
                    <button
                      type="button"
                      className="flex flex-shrink-0 items-center justify-center disabled:opacity-60"
                      aria-label="Subscribe"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="17"
                        viewBox="0 0 16 17"
                        fill="none"
                      >
                        <path
                          d="M13.8445 8.84773C13.6493 9.04299 13.3327 9.04299 13.1374 8.84773L7.81515 3.52547C7.61989 3.3302 7.61989 3.01362 7.81515 2.81836L8.16871 2.46481C8.36397 2.26954 8.68055 2.26954 8.87581 2.46481L14.1981 7.78707C14.3933 7.98233 14.3933 8.29892 14.1981 8.49418L13.8445 8.84773Z"
                          fill="#B3B3B3"
                        />
                        <path
                          d="M13.8445 7.43191C13.6493 7.23665 13.3327 7.23665 13.1374 7.43191L7.81515 12.7542C7.61989 12.9494 7.61989 13.266 7.81515 13.4613L8.16871 13.8148C8.36397 14.0101 8.68055 14.0101 8.87581 13.8148L14.1981 8.49257C14.3933 8.29731 14.3933 7.98073 14.1981 7.78547L13.8445 7.43191Z"
                          fill="#B3B3B3"
                        />
                        <path
                          d="M12.475 7.87639C12.475 7.60025 12.2511 7.3764 11.975 7.3764H8.7158C8.54862 7.3764 8.3925 7.45995 8.29977 7.59906L7.96645 8.09906C7.74493 8.43133 7.98313 8.8764 8.38247 8.8764H11.975C12.2512 8.8764 12.475 8.65254 12.475 8.37639L12.475 7.87639Z"
                          fill="#B3B3B3"
                        />
                        <path
                          d="M1.44825 8.37641C1.44826 8.65255 1.67211 8.8764 1.94825 8.8764H6.20746C6.37464 8.8764 6.53076 8.79285 6.62349 8.65374L6.95681 8.15375C7.17832 7.82147 6.94013 7.3764 6.54078 7.3764H1.94824C1.6721 7.3764 1.44824 7.60026 1.44824 7.87641L1.44825 8.37641Z"
                          fill="#B3B3B3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form> */}
            </div>

            {/* ── Mobile accordion columns ── */}
            <ul className="w-full block md:hidden">
              {footerColumns.map((col) => (
                <li
                  key={col.heading.label}
                  className="w-full border-b border-white/10 py-4 text-white"
                >
                  <details className="group w-full">
                    <summary className="flex w-full cursor-pointer list-none items-center justify-between">
                      <p className="text-web3-16 lg:text-web3-18 font-body">
                        {col.heading.label}
                      </p>
                      <i className="icon-default icon-arrow-down text-[20px] transition duration-300 ease-in-out group-open:rotate-180" />
                    </summary>
                    <div className="mt-5 w-full motion-safe:animate-[fadeInDown_0.2s]">
                      {col.items.map((item) => (
                        <div
                          key={item.label}
                          className="mb-3 flex flex-col text-white"
                        >
                          <Link
                            href={item.href}
                            {...("external" in item && item.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            <p className="text-web3-16 lg:text-web3-18 font-body text-white">
                              {item.label}
                            </p>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ))}
            </ul>

            {/* ── Desktop grid columns ── */}
            <div className="hidden flex-row flex-wrap gap-5 md:flex">
              {footerColumns.map((col) => (
                <ul key={col.heading.label} className="min-w-[200px]">
                  {/* Column heading — styled as a link with arrow */}

                  <li>
                    <Link
                      href={col.heading.href}
                      className="group max-w-full focus-visible:outline-1 focus-visible:outline focus-visible:outline-coral-500 rounded-sm mb-4 flex lg:mb-7"
                    >
                      <span className="flex items-center text-pureWhite visited:text-coral-700">
                        <span className="text-web3-16 lg:text-web3-18 font-body">
                          {col.heading.label}
                        </span>
                        <span className="ml-1 mr-2 flex items-center transition-all duration-300 ease-in-out group-hover:ml-2 group-hover:mr-1">
                          <i className="icon-default icon-arrow-right text-pureWhite visited:text-coral-700" />
                        </span>
                      </span>
                    </Link>
                  </li>
                  {/* Column links */}
                  {col.items.map((item) => (
                    <li key={item.label} className="mb-3 text-nowrap">
                      <Link
                        href={item.href}
                        {...("external" in item && item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <p className="text-web3-14 font-body hover:text-neutral-300 transition-colors duration-200">
                          {item.label}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Legal links */}
          <div className="flex flex-row gap-4 md:justify-end">
            {socialLinks.map((s) => (
              <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
                <img
                  src={s.src}
                  width="20"
                  height="20"
                  alt={s.alt}
                  loading="lazy"
                  className="h-5 w-5 opacity-60 hover:opacity-100 transition-opacity duration-200"
                  style={{ filter: "brightness(0) saturate(100%)" }}
                />
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-row flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
            <p className="text-web3-12 font-body text-neutral-60">
              © {new Date().getFullYear()} Digimind Technology. All rights
              reserved.
            </p>
            <Link href="/privacy-policy">
              <p className="text-web3-12 font-body hover:text-neutral-300 transition-colors duration-200">
                Privacy
              </p>
            </Link>
            <Link href="/terms-of-use">
              <p className="text-web3-12 font-body hover:text-neutral-300 transition-colors duration-200">
                Terms of Use
              </p>
            </Link>

            <button className="cky-banner-element">
              <p className="text-web3-12 font-body hover:text-neutral-300 transition-colors duration-200">
                Manage Cookies
              </p>
            </button>
          </div>
          <div className="mt-2 flex flex-row flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
            <p className="text-web3-12 font-bold text-right text-neutral-60">
            CMMI Level 3 Organization
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
