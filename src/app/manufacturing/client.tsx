"use client";

import React from "react";
import { motion } from "framer-motion";
import { Warehouse, Truck, ClipboardCheck, Scissors, Scale, Package } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";

const CAPABILITIES = [
  { icon: Warehouse, title: "Warehousing", description: "10,000+ sq ft climate-controlled storage facilities in Coimbatore with organized racking systems." },
  { icon: Scissors, title: "Cut-to-Size", description: "Precision cutting services for sheets, plates, and pipes to your exact specifications." },
  { icon: Scale, title: "Material Testing", description: "In-house testing capabilities including spectrometric analysis and dimensional verification." },
  { icon: ClipboardCheck, title: "Documentation", description: "Full MTC, EN 10204 Type 3.1 certificates, and traceability documentation for every order." },
  { icon: Package, title: "Custom Packaging", description: "Export-quality packaging with wooden crate, bubble wrap, and protective end caps." },
  { icon: Truck, title: "Logistics", description: "Pan-India delivery through trusted partners with full transit insurance coverage." },
];

export default function ManufacturingPageClient() {
  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Manufacturing & Capabilities"
        subtitle="State-of-the-art warehousing, testing, and logistics infrastructure to serve your metal supply needs."
        badge="Our Facilities"
        breadcrumbs={[{ label: "Manufacturing" }]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-[11px] font-semibold uppercase tracking-[0.12em] mb-5">Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              What We{" "}
              <span className="bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">Offer</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group p-6 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] hover:border-[#E85D26]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-gradient-to-br from-[#E85D26]/15 to-[#9B1B1B]/10 border border-[#E85D26]/20">
                    <Icon size={24} className="text-[#E85D26]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 dark:text-white/90 mb-2 group-hover:text-[#E85D26] transition-colors">{cap.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-white/42 leading-relaxed">{cap.description}</p>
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
