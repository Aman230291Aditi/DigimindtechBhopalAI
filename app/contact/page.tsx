"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Button from "../components/Button";
import {
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Github,
  Twitter,
  Music2,
} from "lucide-react";
import HoverCanvas from "../hook/HoverCanvas";
/* Hallmark · contact page · dark hero + light form · signature: hover-lit canvas */
const tokens = `

.contact-page{--main:#2d56d7;--focus:#06a5e7;--cta:#12e408;--night:#0a1230;--ink:#1f2023;--muted:#5c6068;--soft:#f3f6fe;--line:#d5ddf2;--white:#ffffff;}
.contact-page{}
.contact-page :is(h1,h2,h3)
html,body{overflow-x:clip}
.contact-page :focus-visible{outline:3px solid var(--focus);outline-offset:3px}
`;



const field =
  "mt-2 w-full  rounded-[4px] border border-[var(--line)] bg-[var(--white)] px-4 py-3 text-base text-[var(--ink)] placeholder:text-[var(--muted)]";

const inputs = [
  {
    name: "firstName",
    label: "First Name",
    hint: "First Name",
    type: "text",
    auto: "given-name",
  },
  {
    name: "lastName",
    label: "Last Name",
    hint: "Last Name",
    type: "text",
    auto: "family-name",
  },
  {
    name: "email",
    label: "Email",
    hint: "Your Email",
    type: "email",
    auto: "email",
    wide: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    hint: "Your Number",
    type: "tel",
    auto: "tel",
  },
  {
    name: "country",
    label: "Country",
    hint: "Your Country",
    type: "text",
    auto: "country-name",
  },
];

const stats = [
  { value: "12+", unit: "Years", label: "Field Experience" },
  { value: "345+", unit: "Projects", label: "Done Around World" },
  { value: "60+", unit: "Team", label: "Around World" },
  { value: "99%", unit: "", label: "Client Satisfaction" },
  { value: "2014", unit: "Year", label: "Established On" },
  { value: "2", unit: "Mins", label: "Response Time" },
];

const figures = [
  ["2014", "We Established On", "Our company have a great history."],
  ["60+", "Team", "Our teams are from many countries."],
  ["345+", "Activated Projects", "We are spread around the world."],
  ["120+", "Client Satisfaction", "Our clients a happy with our service."],
];

function Checks({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`flex flex-wrap justify-between gap-5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid h-5 w-5 place-items-center  rounded-[4px] bg-[var(--cta)] text-xs font-bold text-white"
          >
            ✓
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function Photo({
  src,
  alt,
  className,
}: {
  src?: string;
  alt: string;
  className: string;
}) {
  return src ? (
    <img
      src={src}
      alt={alt}
      className={`w-full   rounded-[4px] object-cover ${className}`}
    />
  ) : (
    <div
      role="img"
      aria-label={alt}
      className={`grid w-full place-items-center   rounded-[4px] bg-[var(--line)] text-[var(--ink)] ${className}`}
    >
      {alt}
    </div>
  );
}

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 25 24"
    fill="none"
    className="h-5 w-5 text-[var(--main)]"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.33301 3.24268C4.50458 3.24268 3.83301 3.91425 3.83301 4.74268V19.7427C3.83301 20.5711 4.50458 21.2427 5.33301 21.2427H20.333C21.1614 21.2427 21.833 20.5711 21.833 19.7427V4.74268C21.833 3.91425 21.1614 3.24268 20.333 3.24268H5.33301ZM9.35377 7.2454C9.3594 8.20165 8.64362 8.79087 7.79424 8.78665C6.99408 8.78243 6.29658 8.1454 6.3008 7.24681C6.30502 6.40165 6.97299 5.72243 7.84065 5.74212C8.72096 5.76181 9.3594 6.40728 9.35377 7.2454ZM13.1127 10.0044H10.5927H10.5913V18.5643H13.2547V18.3646C13.2547 17.9847 13.2544 17.6047 13.2541 17.2246C13.2533 16.2108 13.2524 15.1959 13.2576 14.1824C13.259 13.9363 13.2702 13.6804 13.3335 13.4455C13.5711 12.568 14.3601 12.0013 15.2404 12.1406C15.8057 12.2291 16.1797 12.5568 16.3372 13.0898C16.4343 13.423 16.4779 13.7816 16.4821 14.129C16.4935 15.1766 16.4919 16.2242 16.4903 17.2719C16.4897 17.6417 16.4891 18.0117 16.4891 18.3815V18.5629H19.161V18.3576C19.161 17.9056 19.1608 17.4537 19.1605 17.0018C19.1605 15.8723 19.1594 14.7428 19.1624 13.6129C19.1638 13.1024 19.109 12.599 18.9838 12.1054C18.7968 11.3713 18.4101 10.7638 17.7815 10.3251C17.3357 10.0129 16.8463 9.81178 16.2993 9.78928C15.8314 9.76477 15.5471 9.74941 15.2797 9.80334C14.5147 9.95662 13.8426 10.3068 13.3349 10.9241C13.2759 10.9949 13.2182 11.0668 13.1321 11.1741L13.1127 11.1984V10.0044ZM6.51465 18.5671H9.16543V10.01H6.51465V18.5671Z"
      fill="currentColor"
    />
  </svg>
);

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

function Icon({ d, size = "h-5 w-5" }: { d: string; size?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${size} shrink-0 fill-none stroke-[var(--main)] stroke-[1.6]`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

type Props = {
  onSubmit?: (data: FormData) => Promise<void>;
  buildingImage?: string;
  officeImage?: string;
};

export default function ContactPage({
  onSubmit,
  buildingImage,
  officeImage,
}: Props) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!onSubmit) {
      setStatus(
        "This form isn’t connected yet. Please email corporate@digimindtechnology.com.",
      );
      return;
    }
    setSending(true);
    setStatus("");
    try {
      await onSubmit(new FormData(form));
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus(
        "Your message didn’t send. Try again or email corporate@digimindtechnology.com.",
      );
    } finally {
      setSending(false);
    }
  }

  const cta =
    "rounded-full bg-[var(--cta)] px-7 py-3.5 font-bold text-[var(--night)] hover:brightness-95 active:translate-y-px disabled:opacity-60";

  return (
    <main className="contact-page bg-[var(--white)] text-[var(--ink)]">
      <style>{tokens}</style>

      <section className="relative isolate bg-[var(--night)] text-center text-[var(--white)]">
       <HoverCanvas/>
        <div className="relative mx-auto max-w-5xl px-6 pb-44 pt-24">
          <h1 className="mx-auto mt-6 min-w-0 max-w-3xl break-words text-5xl font-bold leading-none md:text-6xl">
            Our company provide a best horizon tech solutions
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 opacity-80">
            Experience the transformative power of innovation and seamless
            solutions with dynamics. Our journey doesn’t end with the delivery
            of a solution.
          </p>
        </div>
      </section>

      <div className="relative mx-auto -mt-20 max-w-6xl px-6">
        <ul className="grid gap-6 border-b border-[var(--line)] pb-24 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map(([value, title, text]) => (
            <li
              key={title}
              className="  rounded-[4px] bg-[var(--white)] px-12 py-12 shadow-xl"
            >
              <p className="text-4xl font-bold text-[var(--main)]">{value}</p>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm text-[var(--muted)]">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="  rounded-[4px] bg-[var(--soft)] p-6 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--main)]">
                Our company
              </p>
              <h2 className="mt-2 text-4xl font-bold">
                Why our company is too popular?
              </h2>
              <p className="mt-2">Contact us today to begin your journey!</p>
            </div>
            {/* <a href="#form" className={cta}>Contact Us</a> */}
          </div>
          <Photo
            src={buildingImage}
            alt="Office building"
            className="mt-12 h-72"
          />
          <div className="px-2 sm:px-10">
            <p className="mt-10 border-b border-[var(--line)] pb-8 leading-8">
              Our team is a collective force of top talents, pros, experts, and
              visionaries from diverse fields. With a passion for excellence,
              our professionals bring a wealth of experience and knowledge to
              every project. We are committed to delivering nothing short of
              excellence. From concept to implementation, we maintain the
              highest standards of quality and craftsmanship, leaving no room
              for compromise.
            </p>
            <Checks
              className="py-8"
              items={[
                "Managed Services and Products",
                "Flexibility and Adaptability",
                "Competitive Advantage",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mt-12 bg-[var(--ink)] text-[var(--white)]">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <Photo src={officeImage} alt="Meeting room" className="h-80" />
          <div>
            <h2 className="text-4xl font-bold">
              Why our services are better than others?
            </h2>
            <p className="mt-6 leading-8">
              We don’t believe in a one-size-fit-all approach. Our services are
              carefully customized to suit your specific need, ensuring you to
              achieve your goals.
            </p>
            <p className="mt-6 leading-8">
              We believe in delivering value that extends your beyond the
              immediate project. Our services are designed to provide a
              long-term benefits.
            </p>
            <Checks
              className="mt-8 !justify-start gap-x-12"
              items={["PPD Development", "Quick Response"]}
            />
          </div>
        </div>
      </section>

      <section
        id="form"
        className="mx-auto grid max-w-6xl gap-6 px-4 py-24 sm:px-6 lg:grid-cols-[minmax(0,1.83fr)_minmax(0,1.07fr)_minmax(0,1fr)]"
      >
        <div className="  rounded-[4px] bg-[var(--soft)] p-6 sm:p-14">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--main)]">
            Contact
          </p>
          <h2 className="mt-3 text-4xl font-bold">Lets get in touch</h2>
          <p className="mt-4 border-b border-[var(--line)] pb-8">
            You can reach us anytime via{" "}
            <a
              href="mailto:corporate@digimindtechnology.com"
              className="font-bold text-[var(--main)]"
            >
              corporate@digimindtechnology.com
            </a>
          </p>
          <form
            onSubmit={submit}
            className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-9"
          >
            {inputs.map((f) => (
              <label
                key={f.name}
                className={`text-sm ${f.wide ? "sm:col-span-2" : ""}`}
              >
                {f.label}
                <input
                  name={f.name}
                  type={f.type}
                  autoComplete={f.auto}
                  placeholder={f.hint}
                  required
                  className={field}
                />
              </label>
            ))}
            <label className="text-sm sm:col-span-2">
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Leave us a message...."
                required
                className={field}
              />
            </label>
            <label className="flex items-center gap-3 text-sm sm:col-span-2">
              <input
                type="checkbox"
                name="terms"
                required
                className="h-5 w-5 accent-[var(--cta)]"
              />
              <span>
                You agree to our{" "}
                <a href="/terms" className="underline">
                  terms and conditions.
                </a>
              </span>
            </label>
            <div className="sm:col-span-2">
              <Button href="/" label="Get Started" />
              {/* <button type="submit" disabled={sending} className={`${cta} w-full !rounded-lg`}>
                {sending ? "Sending…" : "Get Started"}
              </button>
              <p role="status" className="mt-3 text-sm text-[var(--muted)]">{status}</p> */}
            </div>
          </form>
        </div>

        <ul className="divide-y divide-[var(--line)]   rounded-[4px] bg-[var(--soft)] px-10 py-14">
          {stats.map((s) => (
            <li key={s.label} className="py-8">
              <p>
                <span className="text-3xl font-medium">{s.value}</span>{" "}
                <span className="ml-1">{s.unit}</span>
              </p>
              <p className="text-[var(--main)]">{s.label}</p>
            </li>
          ))}
        </ul>

        <aside className="  rounded-[4px] bg-[var(--soft)] px-10 py-20">
          <Icon
            size="h-8 w-8"
            d="M4 14v-3a8 8 0 0116 0v3M4 13h3v5H4zM17 13h3v5h-3zM19 18c0 2-2 3-6 3"
          />
          <h2 className="mt-5 text-lg font-bold">Contact Info</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            <a href="tel:+14551482236">+91 92329 96491</a>
            <br />
            <a href="mailto:corporate@digimindtechnology.com">
              corporate@digimindtechnology.com
            </a>
          </p>
          <div className="my-8 border-t border-[var(--line)]" />
          <Icon
            size="h-8 w-8"
            d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"
          />
          <h2 className="mt-5 text-lg font-bold">Visit our office</h2>
          <address className="mt-4 text-sm not-italic leading-7 text-[var(--muted)]">
            E-4, 271, Arera Colony,
            <br />
            Bhopal, Madhya Pradesh 462016
          </address>
            <address className="mt-4 text-sm not-italic leading-7 text-[var(--muted)]">
           114,G&H, MG Road, TASS Industrial Estate,   SIDCO,
            <br />
            Ambattur, Chennai, Tamilnadu , INDIA PIN-600098
          </address>
          <ul className="mt-8 space-y-4 border-t border-[var(--line)] pt-8 text-sm">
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
                  className="flex items-center  gap-3 hover:underline"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className="text-[var(--main)] transition-transform duration-300 group-hover:scale-110 "
                  />{" "}
                  {social.name}
                </a>
              );
            })}
          </ul>
        </aside>
      </section>
    </main>
  );
}
