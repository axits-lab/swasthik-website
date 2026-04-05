"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import { CERTIFICATIONS } from "@/data/certifications";

export default function CertificationsPageClient() {
  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Certifications"
        subtitle="Our certifications reflect our unwavering commitment to quality, safety, and international standards compliance."
        badge="Quality Credentials"
        breadcrumbs={[{ label: "Certifications" }]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {CERTIFICATIONS.map((cert, i) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-start p-8 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e]"
                >
                  <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E85D26]/15 to-[#9B1B1B]/10 border border-[#E85D26]/20">
                    <Icon size={36} className="text-[#E85D26]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{cert.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-white/50 mb-3 leading-relaxed">{cert.details}</p>
                    <p className="text-xs text-gray-400 dark:text-white/30">Issued by: {cert.issuedBy}</p>
                  </div>
                  {cert.downloadUrl ? (
                    <a
                      href={cert.downloadUrl}
                      download
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-sm font-semibold hover:bg-[#E85D26]/20 transition-colors whitespace-nowrap"
                    >
                      <Download size={14} />
                      Download
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-gray-400 dark:text-white/30 text-sm font-semibold whitespace-nowrap cursor-not-allowed">
                      <Download size={14} />
                      Coming Soon
                    </span>
                  )}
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
