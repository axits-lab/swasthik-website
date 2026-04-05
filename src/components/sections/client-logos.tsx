"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const CLIENTS = [
  { name: "Tata Steel", logo: "/images/clients/tata-steel.png" },
  { name: "Larsen & Toubro", logo: "/images/clients/larsen-toubro.png" },
  { name: "Reliance Industries", logo: "/images/clients/reliance-industries.png" },
  { name: "BHEL", logo: "/images/clients/bhel.png" },
  { name: "ONGC", logo: "/images/clients/ongc.png" },
  { name: "Indian Oil", logo: "/images/clients/indian-oil.png" },
  { name: "Hindustan Unilever", logo: "/images/clients/hindustan-unilever.png" },
  { name: "Adani Group", logo: "/images/clients/adani-group.png" },
  { name: "JSW Steel", logo: "/images/clients/jsw-steel.png" },
  { name: "Essar", logo: "/images/clients/essar.png" },
  { name: "NTPC", logo: "/images/clients/ntpc.png" },
  { name: "SAIL", logo: "/images/clients/sail.png" },
  { name: "Vedanta", logo: "/images/clients/vedanta.png" },
  { name: "Ashok Leyland", logo: "/images/clients/ashok-leyland.png" },
  { name: "TVS", logo: "/images/clients/tvs.png" },
  { name: "Godrej", logo: "/images/clients/godrej.png" },
];

export default function ClientLogos() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section ref={sectionRef} className="relative bg-gray-50 dark:bg-[#0a0a0a] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Our <span className="text-[#E85D26]">Trusted Clients</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-gray-500 dark:text-white/50 max-w-2xl mx-auto">
            Trusted by major corporations and industrial leaders across India for reliable metal supply solutions.
          </p>
        </motion.div>

        {/* Client Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {CLIENTS.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.03 * i }}
              title={client.name}
              className="flex items-center justify-center p-3 h-24 rounded-lg border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-[#E85D26]/30 hover:shadow-md hover:shadow-[#E85D26]/5 transition-all duration-300 group"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={160}
                height={64}
                className="object-contain max-h-14 w-auto opacity-85 hover:opacity-100 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
