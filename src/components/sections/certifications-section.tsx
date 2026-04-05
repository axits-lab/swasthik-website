"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, ArrowRight, Verified } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CERTIFICATIONS } from "@/data/certifications";

const tintColors = ["#E85D26", "#0EA5E9", "#10B981", "#F59E0B"];

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="relative bg-[#2D1212] dark:bg-[#1a0a0a] py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-[#E85D26]">Certifications</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-white/50 max-w-xl mx-auto">
            Officially certified and government registered. Every credential available for download.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = cert.icon;
            const color = tintColors[i];

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                className="group"
              >
                <div className="relative flex flex-col h-full rounded-lg bg-white/[0.05] border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.08] transition-all duration-300 overflow-hidden">
                  {/* Top */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="flex items-center justify-center w-12 h-12 rounded-lg border"
                        style={{ borderColor: `${color}30`, backgroundColor: `${color}15` }}
                      >
                        <Icon size={22} strokeWidth={1.5} style={{ color }} />
                      </div>
                      <div
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                        style={{ borderColor: `${color}30`, color, backgroundColor: `${color}10` }}
                      >
                        <Verified size={10} />
                        Verified
                      </div>
                    </div>

                    <h3 className="text-[15px] font-bold text-white/90 mb-2">
                      {cert.name}
                    </h3>
                    <p className="text-[13px] text-white/40 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Download */}
                  <div className="mt-auto border-t border-white/[0.06] px-6 py-4">
                    <a
                      href={cert.downloadUrl}
                      download
                      className="group/dl flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2 text-xs font-semibold text-white/50 group-hover/dl:text-white/80 transition-colors">
                        <Download size={13} strokeWidth={2} />
                        Download
                      </span>
                      <ArrowRight size={13} className="text-white/30 group-hover/dl:text-white/60 group-hover/dl:translate-x-0.5 transition-all" />
                    </a>
                  </div>

                  {/* Bottom accent */}
                  <div
                    className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/certifications"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#E85D26] text-white text-sm font-bold hover:bg-[#d4531e] transition-colors"
          >
            View All Certifications
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
