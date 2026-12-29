"use client";

import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Github,
  Twitter,
  Music2,
} from "lucide-react";
const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 25 24"
    fill="none"
    className="h-5 w-5"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.33301 3.24268C4.50458 3.24268 3.83301 3.91425 3.83301 4.74268V19.7427C3.83301 20.5711 4.50458 21.2427 5.33301 21.2427H20.333C21.1614 21.2427 21.833 20.5711 21.833 19.7427V4.74268C21.833 3.91425 21.1614 3.24268 20.333 3.24268H5.33301ZM9.35377 7.2454C9.3594 8.20165 8.64362 8.79087 7.79424 8.78665C6.99408 8.78243 6.29658 8.1454 6.3008 7.24681C6.30502 6.40165 6.97299 5.72243 7.84065 5.74212C8.72096 5.76181 9.3594 6.40728 9.35377 7.2454ZM13.1127 10.0044H10.5927H10.5913V18.5643H13.2547V18.3646C13.2547 17.9847 13.2544 17.6047 13.2541 17.2246C13.2533 16.2108 13.2524 15.1959 13.2576 14.1824C13.259 13.9363 13.2702 13.6804 13.3335 13.4455C13.5711 12.568 14.3601 12.0013 15.2404 12.1406C15.8057 12.2291 16.1797 12.5568 16.3372 13.0898C16.4343 13.423 16.4779 13.7816 16.4821 14.129C16.4935 15.1766 16.4919 16.2242 16.4903 17.2719C16.4897 17.6417 16.4891 18.0117 16.4891 18.3815V18.5629H19.161V18.3576C19.161 17.9056 19.1608 17.4537 19.1605 17.0018C19.1605 15.8723 19.1594 14.7428 19.1624 13.6129C19.1638 13.1024 19.109 12.599 18.9838 12.1054C18.7968 11.3713 18.4101 10.7638 17.7815 10.3251C17.3357 10.0129 16.8463 9.81178 16.2993 9.78928C15.8314 9.76477 15.5471 9.74941 15.2797 9.80334C14.5147 9.95662 13.8426 10.3068 13.3349 10.9241C13.2759 10.9949 13.2182 11.0668 13.1321 11.1741L13.1127 11.1984V10.0044ZM6.51465 18.5671H9.16543V10.01H6.51465V18.5671Z"
      fill="currentColor"
    />
  </svg>
);
const cols = [
  [
    "Solutions",
    "/solutions",
    "/products/",
    [
      ["Speech To Text", "speech-to-text"],
      ["Video Analytics", "video-analytics"],
      ["Web SCADA (IoT)", "web-scada"],
      ["ERP", "erp"],
      ["PMIS", "pmis"],
      ["FMS", "fms"],
      ["BG Management", "bg-management"],
      ["HRMS", "hrms"],
    ],
  ],
  [
    "Services",
    "/services",
    "/services/",
    [
      ["AI Software Development", "ai-development"],
      ["LLM Development", "llm-development"],
      ["AI Consulting", "ai-consulting"],
      ["Video Analytics", "video-analytics"],
      ["Software Consulting", "software-consulting"],
      ["Data Engineering", "data-engineering"],
      ["Product Engineering", "product-engineering"],
      ["Cloud Management", "cloud-management"],
    ],
  ],
  [
    "Industries",
    "/industries",
    "/industries/",
    [
      ["Manufacturing", "manufacturing"],
      ["Healthcare", "healthcare"],
      ["Financial Services", "financial-services"],
      ["Energy & Utilities", "energy"],
      ["Retail", "retail"],
      ["Telecommunications", "telecom"],
      ["Public Sector", "public-sector"],
    ],
  ],
  [
    "Company",
    "/contact",
    "/",
    [
      ["Contact Sales", "contact"],
      ["Careers", "careers"],
    ],
  ],
];

const certs = ["CMMI Level 3", "ISO 9001:2015", "ISO/IEC 27001:2022 Certified"];

const cdn = "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/";
const socials = [
{
    name: "Instagram",
    href: "https://www.instagram.com/digimindtechnology/",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/digimind-technology-services-pvt-ltd/posts/",
    icon: LinkedInIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@DigimindTechnology",
    icon: Youtube,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/DigiMind.Technology/",
    icon: Facebook,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/dmtservices",
    icon: Twitter,
  },
];

const Icon = ({ d }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mt-0.5 h-4 w-4 flex-shrink-0"
  >
    <path d={d} />
  </svg>
);

const pin =
  "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const phone =
  "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z";
const mail = "M3 6h18v12H3zM3 7l9 7 9-7";
const globe =
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18";

const link =
  "rounded-sm hover:text-black hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral-500";

const Links = ({ base, items }) => (
  <ul className="space-y-3">
    {items.map(([label, slug]) => (
      <li key={slug}>
        <Link href={base + slug} className={link}>
          {label}
        </Link>
      </li>
    ))}
  </ul>
);

const Footer = () => (
  <footer
    role="contentinfo"
    className="relative border-t border-border bg-neutral-15 bg-[url('/images/wave-bg-03-B5LBS6kU.png')] bg-cover bg-center bg-no-repeat font-body text-web3-14 text-neutral-60"
  >
    <div className="absolute inset-0 bg-white/80"></div>
    <div className="relative z-10 mx-auto max-w-web3-full-screen px-4 py-12 lg:px-10 md:py-16">
      <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
        <div>
          <img src="/images/Digimind_Logo6.png" alt="Digimind" width="180" />
          <ul className="mt-4 flex flex-wrap gap-2">
            {certs.map((c) => (
              <li
                key={c}
                className="rounded border border-black/15 bg-white px-2 py-1 text-web3-12 font-bold text-black"
              >
                {c}
              </li>
            ))}
          </ul>

          <address className="mt-6 space-y-2 not-italic">
            <p className="flex gap-3">
              <Icon d={pin} />
              <span>
                E-4, 271, Arera Colony,
                <br />
                Bhopal, Madhya Pradesh 462016
              </span>
            </p>
            <p className="flex gap-3">
              <Icon d={phone} />
              <a href="tel:+919232996491" className={link}>
                +91 92329 96491
              </a>
            </p>
            <p className="flex gap-3">
              <Icon d={mail} />
              <a
                href="mailto:corporate@digimindtechnology.com"
                className={`${link} break-all`}
              >
                corporate@digimindtechnology.com
              </a>
            </p>
          </address>
        </div>

        {/* Desktop and tablet columns */}
        <nav
          aria-label="Footer"
          className="hidden grid-cols-2 gap-8 md:grid xl:grid-cols-4"
        >
          {cols.map(([title, href, base, items]) => (
            <div key={title}>
              <Link
                href={href}
                className={`${link} mb-5 block text-web3-16 font-bold text-black`}
              >
                {title}
              </Link>
              <Links base={base} items={items} />
            </div>
          ))}
        </nav>

        {/* Mobile accordion */}
        <nav aria-label="Footer" className="md:hidden">
          {cols.map(([title, , base, items]) => (
            <details key={title} className="group border-b border-black/10">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-web3-16 font-bold text-black">
                {title}
                <span className="transition-transform group-open:rotate-180">
                  <Icon d="M6 9l6 6 6-6" />
                </span>
              </summary>
              <div className="pb-5">
                <Links base={base} items={items} />
              </div>
            </details>
          ))}
        </nav>
      </div>

      <div className="mt-12 flex flex-row gap-4 md:justify-end">
         {socials.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
         className="h-5 w-5"
          >
            <Icon
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        );
      })}
        {/* {socials.map(([name, href, id]) => (
          <a key={name} href={href} target="_blank" rel="noreferrer">
            <img
              src={`${cdn}${id}-20x20.svg`}
              alt={name}
              width="20"
              height="20"
              loading="lazy"
              className="h-5 w-5 opacity-60 hover:opacity-100 transition-opacity duration-200"
              style={{ filter: "brightness(0) saturate(100%)" }}
            />
          </a>
        ))} */}
      </div>
      <div className="mt-6 flex flex-row flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
        <p className="text-web3-12 font-body text-neutral-60">
          © {new Date().getFullYear()} Digimind Technology. All rights reserved.
        </p>
        <Link href="/privacy-policy">
          <p className="text-web3-12 font-body text-black hover:text-neutral-300 transition-colors duration-200">
            Privacy
          </p>
        </Link>
        <Link href="/terms-of-use">
          <p className="text-web3-12 font-body text-black hover:text-neutral-300 transition-colors duration-200">
            Terms of Use
          </p>
        </Link>
        <button className="cky-banner-element">
          <p className="text-web3-12 font-body text-black hover:text-neutral-300 transition-colors duration-200">
            Manage Cookies
          </p>
        </button>
      </div>
      <p className="flex mt-3 justify-end text-xs">
        <span>
          Global:{" "}
          <a
            href="https://www.digimindtechnology.com/contact.php"
            className={link}
          >
            USA
          </a>
          {" | "}
          <a
            href="https://www.digimindtechnology.com/#contact.php"
            className={link}
          >
            India
          </a>
        </span>
      </p>
    </div>
  </footer>
);

export default Footer;
