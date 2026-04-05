"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, AlertTriangle, Wrench } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import { INDUSTRIES } from "@/data/industries";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";

interface SerializedIndustry {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantProductSlugs: string[];
  image: string;
}

export default function IndustryDetailClient({ industry }: { industry: SerializedIndustry }) {
  // Look up icon from the original data
  const fullIndustry = INDUSTRIES.find((i) => i.slug === industry.slug);
  const Icon = fullIndustry?.icon;
  const relatedProducts = PRODUCT_CATEGORIES.filter((p) =>
    industry.relevantProductSlugs.includes(p.slug)
  );

  return (
    <main className="relative overflow-hidden">
      <PageHero
        title={industry.name}
        subtitle={industry.description}
        badge={`${industry.shortName} Solutions`}
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Challenges */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <AlertTriangle size={18} className="text-amber-500" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Challenges</h2>
              </div>
              <ul className="space-y-4">
                {industry.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-white/55">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#E85D26]/10 border border-[#E85D26]/20">
                  <Wrench size={18} className="text-[#E85D26]" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Our Solutions</h2>
              </div>
              <ul className="space-y-4">
                {industry.solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-white/55">
                    <CheckCircle size={16} className="text-[#E85D26] shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Products */}
            <div className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] p-8">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Relevant Products</h2>
              <div className="space-y-3">
                {relatedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex items-center justify-between p-3 rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:border-[#E85D26]/30 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-white/70 group-hover:text-[#E85D26] transition-colors">{product.name}</span>
                    <ArrowRight size={14} className="text-gray-300 dark:text-white/20 group-hover:text-[#E85D26] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection title={`Need ${industry.shortName} Solutions?`} subtitle={`Get a custom quote for ${industry.name.toLowerCase()} applications.`} />
    </main>
  );
}
