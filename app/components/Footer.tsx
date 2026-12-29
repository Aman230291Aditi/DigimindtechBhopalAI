"use client";

import Link from "next/link";
import { Instagram, Youtube, Facebook, Twitter, Linkedin } from "lucide-react";

interface IconProps {
  d: string;
}

interface LinksProps {
  items: [string, string][];
  base: string;
}

type FooterColumn = [
  title: string,
  href: string,
  base: string,
  items: [string, string][],
];

const cols: FooterColumn[] = [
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

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/digimindtechnology/",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/digimind-technology-services-pvt-ltd/posts/",
    icon: Linkedin,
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

const Icon = ({ d }: IconProps) => (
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

const link =
  "rounded-sm hover:text-black  underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral-500";

const Links = ({ base, items }: LinksProps) => (
  <ul className="space-y-3">
    {items.map(([label, slug]) => (
      <li key={slug}>
        <Link href={`${base}${slug}`} className={link}>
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
          {cols.map(([title, , base, items]) => (
            <div key={title}>
              <h5
                className={`${link} mb-5 block text-web3-16 font-bold text-black`}
              >
                {title}
              </h5>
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
          const SocialIcon = social.icon;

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
              <SocialIcon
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
