"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, ClipboardCheck, Warehouse, Truck, CheckCircle, HeadphonesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: Search,
    title: "Material Sourcing",
    description: "Premium-grade metals from certified mills and manufacturers worldwide.",
  },
  {
    icon: ClipboardCheck,
    title: "Quality Inspection",
    description: "Multi-stage quality checks including dimensional and chemical analysis.",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Climate-controlled storage in Coimbatore ensuring material integrity.",
  },
  {
    icon: Truck,
    title: "Logistics & Dispatch",
    description: "Efficient supply chain with pan-India delivery through trusted partners.",
  },
  {
    icon: CheckCircle,
    title: "Delivery & Verification",
    description: "On-time delivery with full material test certificates and documentation.",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Support",
    description: "Dedicated team for technical assistance and custom requirement support.",
  },
];

export default function ManufacturingProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-white dark:bg-[#080808] py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Our <span className="text-[#E85D26]">Process</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-gray-500 dark:text-white/50 max-w-2xl mx-auto">
            A streamlined 6-step process ensuring every product meets the highest quality standards.
          </p>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Connection line — desktop */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[8%] right-[8%] h-px bg-[#E85D26]/20" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-5">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step number */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold text-white bg-[#E85D26] shadow-md">
                      {index + 1}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={cn(
                    "relative flex items-center justify-center w-16 h-16 rounded-full mb-4 mt-3",
                    "border-2 border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03]",
                    "group-hover:border-[#E85D26]/40 group-hover:bg-[#E85D26]/10 transition-all duration-300"
                  )}>
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-[#E85D26] group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="text-sm font-bold text-gray-800 dark:text-white/85 mb-2 group-hover:text-[#E85D26] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-white/40 leading-relaxed max-w-[180px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
