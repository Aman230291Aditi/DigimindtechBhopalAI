"use client";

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
    className="h-6 w-6"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.33301 3.24268C4.50458 3.24268 3.83301 3.91425 3.83301 4.74268V19.7427C3.83301 20.5711 4.50458 21.2427 5.33301 21.2427H20.333C21.1614 21.2427 21.833 20.5711 21.833 19.7427V4.74268C21.833 3.91425 21.1614 3.24268 20.333 3.24268H5.33301ZM9.35377 7.2454C9.3594 8.20165 8.64362 8.79087 7.79424 8.78665C6.99408 8.78243 6.29658 8.1454 6.3008 7.24681C6.30502 6.40165 6.97299 5.72243 7.84065 5.74212C8.72096 5.76181 9.3594 6.40728 9.35377 7.2454ZM13.1127 10.0044H10.5927H10.5913V18.5643H13.2547V18.3646C13.2547 17.9847 13.2544 17.6047 13.2541 17.2246C13.2533 16.2108 13.2524 15.1959 13.2576 14.1824C13.259 13.9363 13.2702 13.6804 13.3335 13.4455C13.5711 12.568 14.3601 12.0013 15.2404 12.1406C15.8057 12.2291 16.1797 12.5568 16.3372 13.0898C16.4343 13.423 16.4779 13.7816 16.4821 14.129C16.4935 15.1766 16.4919 16.2242 16.4903 17.2719C16.4897 17.6417 16.4891 18.0117 16.4891 18.3815V18.5629H19.161V18.3576C19.161 17.9056 19.1608 17.4537 19.1605 17.0018C19.1605 15.8723 19.1594 14.7428 19.1624 13.6129C19.1638 13.1024 19.109 12.599 18.9838 12.1054C18.7968 11.3713 18.4101 10.7638 17.7815 10.3251C17.3357 10.0129 16.8463 9.81178 16.2993 9.78928C15.8314 9.76477 15.5471 9.74941 15.2797 9.80334C14.5147 9.95662 13.8426 10.3068 13.3349 10.9241C13.2759 10.9949 13.2182 11.0668 13.1321 11.1741L13.1127 11.1984V10.0044ZM6.51465 18.5671H9.16543V10.01H6.51465V18.5671Z"
      fill="currentColor"
    />
  </svg>
);

const socialLinks = [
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


export default function SocialText() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className="group flex h-12 w-12 items-center justify-center
            rounded-full   bg-white/20 backdrop-blur-md
            text-white transition-all duration-300
            hover:-translate-y-1 hover:bg-[#2d56d7] hover:text-white
            hover:shadow-lg"
          >
            <Icon
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        );
      })}
    </div>
  );
}