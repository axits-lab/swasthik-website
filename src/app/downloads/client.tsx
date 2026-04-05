"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { DOWNLOADS, DOWNLOAD_CATEGORIES } from "@/data/downloads";
import { cn } from "@/lib/utils";

export default function DownloadsPageClient() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? DOWNLOADS
    : DOWNLOADS.filter((d) => d.category === activeCategory);

  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Downloads"
        subtitle="Access product catalogues, specification sheets, and quality certificates."
        badge="Resources"
        breadcrumbs={[{ label: "Downloads" }]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {DOWNLOAD_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeCategory === cat.id
                    ? "bg-[#E85D26] text-white"
                    : "border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/50 hover:border-[#E85D26]/30"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Downloads Grid */}
          <div className="space-y-4">
            {filtered.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-5 p-5 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] hover:border-[#E85D26]/25 transition-colors"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#E85D26]/10 border border-[#E85D26]/20 shrink-0">
                    <Icon size={20} className="text-[#E85D26]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-white/85">{item.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-white/40 mt-0.5 line-clamp-1">{item.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-semibold text-gray-400 dark:text-white/25 uppercase">{item.fileType}</span>
                      <span className="text-[10px] text-gray-300 dark:text-white/15">•</span>
                      <span className="text-[10px] text-gray-400 dark:text-white/25">{item.fileSize}</span>
                    </div>
                  </div>
                  <a
                    href={item.fileUrl}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] text-white text-xs font-semibold hover:shadow-lg transition-shadow whitespace-nowrap"
                  >
                    <Download size={13} />
                    Download
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
