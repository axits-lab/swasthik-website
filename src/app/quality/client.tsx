"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Microscope, FileCheck, Ruler, Gauge, Award, CheckCircle } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import { CERTIFICATIONS } from "@/data/certifications";
import { cn } from "@/lib/utils";

const TESTING_CAPABILITIES = [
  { icon: Microscope, title: "Chemical Analysis", description: "Spectrometric analysis to verify material composition against international standards." },
  { icon: Ruler, title: "Dimensional Inspection", description: "Precision measurements using calibrated instruments for diameter, wall thickness, and length." },
  { icon: Gauge, title: "Pressure Testing", description: "Hydrostatic and pneumatic testing to verify leak-proof integrity under rated pressures." },
  { icon: FileCheck, title: "Visual & Surface", description: "Visual inspection for surface defects, finish quality, and marking verification." },
  { icon: ShieldCheck, title: "Non-Destructive Testing", description: "Ultrasonic, radiographic, and magnetic particle testing for critical applications." },
  { icon: Award, title: "Documentation", description: "Full Material Test Certificates (MTC) with EN 10204 Type 3.1 certification." },
];

const QUALITY_STEPS = [
  "Incoming material inspection and verification",
  "Chemical composition testing via spectrometer",
  "Dimensional checks against specification tolerances",
  "Visual and surface quality inspection",
  "Pressure and leak testing where applicable",
  "Final documentation and certificate generation",
  "Packaging and dispatch with full traceability",
];

export default function QualityPageClient() {
  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Quality Assurance"
        subtitle="Our ISO 9001:2015 certified quality management system ensures every product meets the highest international standards."
        badge="Zero Compromise"
        breadcrumbs={[{ label: "Quality" }]}
      />

      {/* Quality Process */}
      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-[11px] font-semibold uppercase tracking-[0.12em] mb-6">
                Our Process
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                7-Step Quality{" "}
                <span className="bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">
                  Control Process
                </span>
              </h2>
              <p className="text-gray-600 dark:text-white/55 leading-relaxed mb-8">
                Every product that leaves our facility undergoes our comprehensive 7-step quality control process, ensuring consistency and reliability.
              </p>

              <div className="space-y-4">
                {QUALITY_STEPS.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex items-center justify-center shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#9B1B1B] to-[#E85D26] text-white text-xs font-bold">
                      {i + 1}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-white/60 leading-relaxed pt-1">{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Testing Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TESTING_CAPABILITIES.map((cap, i) => {
                const Icon = cap.icon;
                return (
                  <motion.div
                    key={cap.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="p-5 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] hover:border-[#E85D26]/25 transition-colors"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl mb-4 bg-[#E85D26]/10 border border-[#E85D26]/20">
                      <Icon size={18} className="text-[#E85D26]" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 dark:text-white/85 mb-1">{cap.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-white/40 leading-relaxed">{cap.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="bg-gray-50 dark:bg-[#070707] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert) => {
              const CertIcon = cert.icon;
              return (
                <div key={cert.id} className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0e0e]">
                  <CertIcon size={32} className="text-[#E85D26] mb-3" />
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white/85">{cert.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-white/40 mt-1">{cert.shortName}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
