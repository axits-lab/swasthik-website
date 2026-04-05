"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

const TOP_CATEGORIES = [
  { slug: "pipe-tubes" },
  { slug: "sheet-plate" },
  { slug: "flanges" },
  { slug: "buttweld-fittings" },
  { slug: "valves" },
  { slug: "bars" },
  { slug: "ferrule-fittings" },
  { slug: "gaskets" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProductCategoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const categories = TOP_CATEGORIES.map((item) => {
    const cat = PRODUCT_CATEGORIES.find((c) => c.slug === item.slug);
    return cat || null;
  }).filter(Boolean);

  return (
    <section id="products" className="relative bg-gray-50 dark:bg-[#0a0a0a] py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Our <span className="text-[#E85D26]">Product Range</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-gray-500 dark:text-white/50 max-w-2xl mx-auto">
            Comprehensive range of stainless steel, carbon steel, alloy steel and non-ferrous metal products for every industrial application.
          </p>
        </motion.div>

        {/* Product Grid — 4 columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {categories.map((cat) => {
            if (!cat) return null;
            return (
              <motion.div key={cat.id} variants={cardVariants}>
                <Link href={`/products/${cat.slug}`} className="group block h-full">
                  <div className="relative flex flex-col overflow-hidden rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#111] transition-all duration-300 hover:shadow-xl hover:shadow-[#E85D26]/10 hover:border-[#E85D26]/30 h-full">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-white dark:bg-white/5">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-contain p-3 group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-[15px] font-bold text-gray-800 dark:text-white/90 mb-2 group-hover:text-[#E85D26] transition-colors duration-300">
                        {cat.name}
                      </h3>
                      <p className="flex-1 text-sm text-gray-500 dark:text-white/40 leading-relaxed line-clamp-2 mb-4">
                        {cat.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-[#E85D26]">
                        <span className="text-xs font-semibold">View Details</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                      </div>
                    </div>

                    {/* Bottom accent line on hover */}
                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E85D26] transition-all duration-500 group-hover:w-full" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#E85D26] text-white text-sm font-bold rounded-sm hover:bg-[#d4531e] transition-colors duration-200 tracking-wide shadow-lg"
          >
            View All {PRODUCT_CATEGORIES.length} Product Categories
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
