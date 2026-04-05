"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageSquarePlus, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SubProduct } from "@/data/products";
import InquiryModal from "./inquiry-modal";
import ImagePreview from "./image-preview";

interface SubProductCardProps {
  product: SubProduct;
  categoryName: string;
  index: number;
}

function SubProductCard({ product, categoryName, index }: SubProductCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay: Math.min(index * 0.03, 0.6),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative flex flex-col rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.02] overflow-hidden hover:border-[#E85D26]/30 hover:shadow-xl hover:shadow-[#E85D26]/[0.06] transition-all duration-300"
      >
        {/* Product image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-50 via-gray-100/80 to-gray-50 dark:from-white/[0.04] dark:via-white/[0.02] dark:to-white/[0.04] overflow-hidden p-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
          />
          {/* Subtle radial glow behind product */}
          <div className="absolute inset-0 bg-radial-[at_50%_50%] from-white/60 via-transparent to-transparent dark:from-white/5 pointer-events-none" />

          {/* Overlay gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Zoom button — top right */}
          <button
            onClick={() => setPreviewOpen(true)}
            className={cn(
              "absolute top-2 right-2 z-10",
              "w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center ring-1 ring-white/30",
              "opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-zoom-in",
              "hover:bg-white/30"
            )}
          >
            <ZoomIn size={14} className="text-white" />
          </button>

          {/* Floating inquiry button on hover */}
          <button
            onClick={() => setModalOpen(true)}
            className={cn(
              "absolute bottom-3 left-1/2 -translate-x-1/2 z-10",
              "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl",
              "bg-gradient-to-r from-[#8B1A1A] to-[#E85D26] text-white text-sm font-bold",
              "opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0",
              "transition-all duration-300 shadow-lg shadow-[#E85D26]/20 cursor-pointer whitespace-nowrap"
            )}
          >
            <MessageSquarePlus size={13} />
            Get Inquiry
          </button>
        </div>

        {/* Product name */}
        <div className="px-4 py-4 border-t border-gray-100 dark:border-white/[0.05] bg-white dark:bg-white/[0.01]">
          <h4 className="text-sm md:text-base font-bold text-gray-800 dark:text-white/85 leading-snug text-center group-hover:text-[#8B1A1A] dark:group-hover:text-[#E85D26] transition-colors duration-300 line-clamp-2">
            {product.name}
          </h4>
        </div>
      </motion.div>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={`${product.name} (${categoryName})`}
      />

      <ImagePreview
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        src={product.image}
        alt={product.name}
      />
    </>
  );
}

interface SubProductGridProps {
  products: SubProduct[];
  categoryName: string;
}

export default function SubProductGrid({
  products,
  categoryName,
}: SubProductGridProps) {
  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-5">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
          Individual Products
        </h3>
        <span className="text-sm font-bold px-2.5 py-1 rounded-lg bg-[#E85D26]/10 text-[#E85D26]">
          {products.length} items
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {products.map((product, idx) => (
          <SubProductCard
            key={product.id}
            product={product}
            categoryName={categoryName}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
