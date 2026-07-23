"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const row1 = ["Oracle", "Dell", "RBC", "LG", "Fujitsu"];
const row2 = ["Bell", "Asana", "SAP", "Salesforce", "Notion"];
const row3 = ["Google", "Microsoft", "Amazon", "Netflix", "Meta"];

const rows = [row1, row2, row3];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 }
};

export default function Clients() {
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRow((prev) => (prev + 1) % rows.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full py-16 flex justify-center overflow-hidden">
      <div className="relative h-[100px]">

        <AnimatePresence mode="wait">

          <motion.div
            key={activeRow}
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="flex gap-10 absolute left-1/2 -translate-x-1/2"
          >
            {rows[activeRow].map((logo, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-gray-200 px-6 py-4 rounded"
              >
                {logo}
              </motion.div>
            ))}
          </motion.div>

        </AnimatePresence>

      </div>
    </section>
  );
}