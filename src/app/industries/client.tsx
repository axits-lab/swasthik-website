"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import { INDUSTRIES } from "@/data/industries";
import { cn } from "@/lib/utils";

export default function IndustriesPageClient() {
  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Industries We Serve"
        subtitle="From food processing to nuclear power — we supply precision-grade metals to India's most demanding industries."
        badge="16+ Industries"
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry, i) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                >
                  <Link href={`/industries/${industry.slug}`} className="group block h-full">
                    <div className={cn(
                      "relative flex flex-col p-6 rounded-2xl h-full",
                      "border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0e0e]",
                      "hover:border-[#E85D26]/30 hover:shadow-lg transition-all duration-300"
                    )}>
                      <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-gradient-to-br from-[#E85D26]/15 to-[#9B1B1B]/10 border border-[#E85D26]/20 group-hover:from-[#E85D26]/25 group-hover:border-[#E85D26]/35 transition-all duration-300">
                        <Icon size={24} strokeWidth={1.5} className="text-[#E85D26]" />
                      </div>
                      <h3 className="text-base font-bold text-gray-800 dark:text-white/90 mb-2 group-hover:text-[#E85D26] transition-colors">{industry.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-white/42 leading-relaxed flex-1 line-clamp-3">{industry.description}</p>
                      <div className="mt-4 flex items-center gap-1.5 text-[13px] font-semibold text-[#E85D26]/70 group-hover:text-[#E85D26] transition-colors">
                        Learn More
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
