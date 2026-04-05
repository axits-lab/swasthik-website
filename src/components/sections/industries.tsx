"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  UtensilsCrossed,
  FlaskConical,
  Atom,
  Flame,
  Fuel,
  Building2,
  FileText,
  Leaf,
  Pill,
  Droplets,
  Candy,
  HardHat,
  type LucideIcon,
} from "lucide-react";

// ─── Data ──────────────────────────────────────────────────────────────────────

interface Industry {
  name: string;
  icon: LucideIcon;
}

const INDUSTRIES: Industry[] = [
  { name: "Food & Beverages", icon: UtensilsCrossed },
  { name: "Chemical & Petrochemical", icon: FlaskConical },
  { name: "Nuclear Power", icon: Atom },
  { name: "Thermal Power", icon: Flame },
  { name: "Oil & Gas Refineries", icon: Fuel },
  { name: "Cement", icon: Building2 },
  { name: "Paper & Pulp", icon: FileText },
  { name: "Fertilizers", icon: Leaf },
  { name: "Pharmaceuticals", icon: Pill },
  { name: "Water Treatment", icon: Droplets },
  { name: "Sugar", icon: Candy },
  { name: "Construction", icon: HardHat },
];

// ─── Main Export ───────────────────────────────────────────────────────────────

export function Industries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="relative w-full bg-white dark:bg-[#080808] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Industries <span className="text-[#E85D26]">We Serve</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-gray-500 dark:text-white/50 max-w-2xl mx-auto">
            Trusted by leading manufacturers and plant operators across diverse sectors for precision-grade metal solutions.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] hover:border-[#E85D26]/30 hover:bg-white dark:hover:bg-white/[0.05] hover:shadow-lg hover:shadow-[#E85D26]/5 transition-all duration-300 cursor-default"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#E85D26]/10 border border-[#E85D26]/15 group-hover:bg-[#E85D26] transition-colors duration-300">
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#E85D26] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-white/60 group-hover:text-gray-800 dark:group-hover:text-white/85 text-center transition-colors duration-300">
                  {industry.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="text-lg text-gray-500 dark:text-white/50">
            Serving <span className="text-[#E85D26] font-bold">12+</span> major industry verticals across{" "}
            <span className="text-[#E85D26] font-bold">28+ states</span> in India
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Industries;
