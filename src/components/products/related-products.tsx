"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

interface RelatedProductsProps {
  currentSlug: string;
}

export default function RelatedProducts({ currentSlug }: RelatedProductsProps) {
  const related = PRODUCT_CATEGORIES.filter((p) => p.slug !== currentSlug).slice(0, 6);

  if (related.length === 0) return null;

  return (
    <section className="mt-12 pt-10 border-t border-gray-200 dark:border-white/[0.06]">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
        Related Products
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {related.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group relative flex flex-col rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-[#E85D26]/30 transition-colors"
          >
            <div className="relative w-full h-28 bg-gray-100 dark:bg-white/[0.03]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 200px"
              />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-gray-700 dark:text-white/70 group-hover:text-[#E85D26] transition-colors line-clamp-1">
                {product.name}
              </span>
              <ArrowRight size={12} className="text-gray-300 dark:text-white/20 group-hover:text-[#E85D26] shrink-0 transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
