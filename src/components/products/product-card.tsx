"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";

interface ProductCardProps {
  product: ProductCategory;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const specs = product.specifications.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.6),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="group relative flex flex-col rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(232,93,38,0.15)] hover:border-[#E85D26]/40"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

          {/* Spec badges */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
            {specs.map((spec, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider text-white/90 bg-white/[0.12] backdrop-blur-md border border-white/[0.15]"
              >
                {spec.label}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-4 pb-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#E85D26] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-white/45 mt-1.5 leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* CTA */}
          <div className="mt-auto pt-4 flex items-center gap-1.5 text-sm font-semibold text-[#E85D26]">
            View Details
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>

        {/* Bottom gradient line on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8B1A1A] via-[#E85D26] to-[#8B1A1A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    </motion.div>
  );
}
