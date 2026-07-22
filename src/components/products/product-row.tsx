"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquarePlus, ZoomIn, ShieldCheck, Phone, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/data/products";
import InquiryModal from "./inquiry-modal";
import ImagePreview from "./image-preview";
import SubProductGrid from "./sub-product-grid";
import SpecificationTable from "./spec-table";

interface ProductRowProps {
  product: ProductCategory;
  index: number;
}

export default function ProductRow({ product, index }: ProductRowProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: Math.min(index * 0.04, 0.4),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group"
      >
        {/* ── Product Hero Section — like dmmetals.com ── */}
        <div className="py-8 md:py-10">
          {/* Large Product Title */}
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-gray-900 dark:text-white leading-tight mb-2">
            {(product.titlePrefix ?? "Stainless Steel") && (
              <>{product.titlePrefix ?? "Stainless Steel"} </>
            )}
            <span className="text-[#E85D26]">{product.name}</span>
          </h2>
          <p className="text-sm text-[#E85D26] font-semibold uppercase tracking-wider mb-6">
            Manufacturer, Supplier & Stockist
          </p>

          {/* Main Content: Image + Description side by side */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-8">
            {/* Product Image */}
            <div className="relative w-full lg:w-[420px] h-64 md:h-80 shrink-0 rounded-lg overflow-hidden bg-white dark:bg-white/[0.03] shadow-lg ring-1 ring-gray-200/80 dark:ring-white/[0.06]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-4 transition-all duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 420px"
              />
              {/* Zoom icon */}
              <button
                onClick={() => setPreviewOpen(true)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-zoom-in z-10 hover:bg-black/20"
              >
                <ZoomIn size={16} className="text-gray-700 dark:text-white" />
              </button>
            </div>

            {/* Description & Quick Info */}
            <div className="flex-1 min-w-0">
              {/* Company intro line */}
              <p className="text-base md:text-lg text-gray-700 dark:text-white/70 leading-relaxed mb-5">
                <strong className="text-gray-900 dark:text-white">Swastik Metal Industries</strong> is one of the leading manufacturers, suppliers and stockists of{" "}
                <strong className="text-[#E85D26]">{product.name}</strong> in India.{" "}
                {product.description}
              </p>

              {/* Detailed Description */}
              {product.detailedDescription && (
                <p className="text-[15px] text-gray-600 dark:text-white/55 leading-relaxed mb-6">
                  {product.detailedDescription}
                </p>
              )}

              {/* Quick highlights */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E85D26]/8 border border-[#E85D26]/15 text-sm font-semibold text-[#E85D26]">
                  <ShieldCheck size={14} />
                  ISO 9001:2015 Certified
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-sm font-medium text-gray-600 dark:text-white/60">
                  Pan-India Delivery
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.06] text-sm font-medium text-gray-600 dark:text-white/60">
                  Material Test Certificates
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setModalOpen(true)}
                  className={cn(
                    "inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm",
                    "bg-[#E85D26] text-white text-sm font-bold",
                    "hover:bg-[#d4531e] transition-colors duration-200",
                    "shadow-lg cursor-pointer"
                  )}
                >
                  <MessageSquarePlus size={16} />
                  Request a Quote
                  <ArrowRight size={15} />
                </button>
                <a
                  href="tel:+917666005007"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border-2 border-[#E85D26] text-[#E85D26] text-sm font-bold hover:bg-[#E85D26]/5 transition-colors cursor-pointer"
                >
                  <Phone size={15} />
                  Call: +91 76660 05007
                </a>
                {product.downloads?.map((doc) => (
                  <a
                    key={doc.fileUrl}
                    href={doc.fileUrl}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border-2 border-gray-300 dark:border-white/20 text-gray-700 dark:text-white/80 text-sm font-bold hover:border-[#E85D26] hover:text-[#E85D26] transition-colors cursor-pointer"
                  >
                    <Download size={15} />
                    {doc.label}
                    <span className="text-[11px] font-semibold text-gray-400 dark:text-white/40">
                      {doc.fileType} · {doc.fileSize}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Specifications Card — full width ── */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="h-6 w-1 rounded-full bg-[#E85D26]" />
              Specifications & Grades
            </h3>
            <div className="rounded-lg border border-gray-200 dark:border-white/[0.06] overflow-hidden bg-white dark:bg-white/[0.02]">
              {product.specifications.map((spec, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col sm:flex-row sm:gap-4 px-5 py-3",
                    i % 2 === 0
                      ? "bg-gray-50/80 dark:bg-white/[0.015]"
                      : "bg-white dark:bg-transparent",
                    i !== product.specifications.length - 1 &&
                      "border-b border-gray-100 dark:border-white/[0.04]"
                  )}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E85D26] shrink-0 sm:w-48 lg:w-56 py-0.5">
                    {spec.label}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-white/65 leading-relaxed">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Email CTA — like dmmetals.com ── */}
          <div className="rounded-lg bg-[#2D1212] dark:bg-[#1a0a0a] p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white font-bold text-lg">
                Interested in {product.name}?
              </p>
              <p className="text-white/60 text-sm mt-1">
                Send us your requirements and we&apos;ll provide the best quote within 24 hours.
              </p>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-[#E85D26] text-white text-sm font-bold rounded-sm hover:bg-[#d4531e] transition-colors cursor-pointer"
            >
              Send Enquiry
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Specification tables */}
        {product.specTables && product.specTables.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
              <span className="h-6 w-1 rounded-full bg-[#E85D26]" />
              Dimensional Specification Tables
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#E85D26]/10 text-[#E85D26]">
                {product.specTables.length}{" "}
                {product.specTables.length === 1 ? "table" : "tables"}
              </span>
            </h3>
            {product.specTables.map((table, idx) => (
              <SpecificationTable key={idx} table={table} index={idx} />
            ))}
          </div>
        )}

        {/* Sub-products grid */}
        {product.subProducts && product.subProducts.length > 0 && (
          <SubProductGrid
            products={product.subProducts}
            categoryName={product.name}
          />
        )}

        {/* Separator line */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/[0.08] to-transparent mt-8" />
      </motion.div>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={product.name}
      />

      {/* Image Preview Lightbox */}
      <ImagePreview
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        src={product.image}
        alt={product.name}
      />
    </>
  );
}
