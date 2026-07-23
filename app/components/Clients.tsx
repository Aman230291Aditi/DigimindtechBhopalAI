"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
type Logo = {
  src: string;
  alt: string;
};
const row1: Logo[] = [
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/5836b142b7434a7600de0481735a41a310dd3c3c-171x61.svg",
    alt: "Oracle Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/d5bd03ccb68aceccae91a5e93f104e143b8b930d-170x60.svg",
    alt: "Dell Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/39abce988f8dc7b0c10f36e7e766e5d04d3e2d94-171x61.svg",
    alt: "RBC Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/e8a30bc84caccaef42d84f2c447c58c63443d2fb-170x60.svg",
    alt: "LG CNS Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/bea01a873a54823b1b79c71b16e74e94d7871b14-170x60.svg",
    alt: "Fujitsu Logo",
  },
];

const row2: Logo[] = [
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/38a1f54b2cfcd93209930bedec2bd723a70d5e90-170x61.svg",
    alt: "Bell Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/d1d693711b08a6ea65038d7514ba2dbafcc2e1dc-170x60.svg",
    alt: "Asana Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/9210d325433b4057e78429767006c4886df08ac4-170x60.svg",
    alt: "SAP Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/6fa18af555fccc6529de4bb0f6ceb0f00db62696-171x61.svg",
    alt: "Salesforce Logo",
  },
  {
    src: "https://cdn.sanity.io/images/rjtqmwfu/web3-prod/fb12f73f1982db5501bd5acab9d22fb70dc3192d-171x61.svg",
    alt: "Notion Logo",
  },
];

const rows: Logo[][] = [row1, row2];

const container = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Clients: React.FC = () => {
  const [activeRow, setActiveRow] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRow((prev) => (prev + 1) % rows.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full px-4 lg:px-10 py-4 pb-12 md:pb-20 text-black overflow-hidden">
      <div className="flex flex-col items-center">
        <p className="text-center mb-6 text-black mb-2">
          Trusted by industry leaders and developers worldwide
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRow}
            variants={container}
            initial="hidden"
            animate="show"
            exit={{
              opacity: 0,
              transition: { duration: 0.5, ease: "easeInOut" },
            }}
            className="flex gap-10 justify-center my-4"
          >
            {rows[activeRow].map((logo, index) => (
              <motion.div
                key={index}
                variants={item}
                className="flex h-[60px] w-[170px] justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  width={171}
                  height={61}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Clients;
