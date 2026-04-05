"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, type Variants } from "framer-motion";
import Link from "next/link";
import {
  Cylinder,
  LayoutGrid,
  AlignJustify,
  CircleDot,
  Settings2,
  Wrench,
  Droplets,
  Milk,
  Gauge,
  Bolt,
  Triangle,
  Atom,
  ArrowRight,
  MessageSquarePlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCT_CATEGORIES } from "@/data/products";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: React.ElementType;
  accentFrom: string;
  accentTo: string;
  tag?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const productCategories: ProductCategory[] = [
  {
    id: "pipes-tubes",
    slug: "pipe-tubes",
    name: "Pipes & Tubes",
    description: 'Stainless Steel, Carbon Steel, Alloy Steel. Sizes 1/2" to 24" NB',
    icon: Cylinder,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
    tag: "Most Popular",
  },
  {
    id: "sheets-plates",
    slug: "sheet-plate",
    name: "Sheets & Plates",
    description: "SS Coils, Sheets & Plates. ASTM A312 TP grades",
    icon: LayoutGrid,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
  {
    id: "bars-rods",
    slug: "bars",
    name: "Bars & Rods",
    description: "Round, Square, Hex. 3mm to 75mm dia",
    icon: AlignJustify,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
  },
  {
    id: "flanges",
    slug: "flanges",
    name: "Flanges",
    description: "Weldneck, Slip-on, Blind, Socket Weld. Class 150# to 2500#",
    icon: CircleDot,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
  {
    id: "buttweld-fittings",
    slug: "buttweld-fittings",
    name: "Buttweld Fittings",
    description: 'Elbow, Tee, Reducer, Cross. 1/4" to 32" NB',
    icon: Settings2,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
  },
  {
    id: "socket-weld-fittings",
    slug: "socket-weld-fittings",
    name: "Socket Weld Fittings",
    description: "Elbow, Tee, Union, Cross, Coupling. Class 3000# to 9000#",
    icon: Wrench,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
  {
    id: "ferrule-fittings",
    slug: "ferrule-fittings",
    name: "Ferrule Fittings",
    description: "Nipples, Unions, Crosses, Adaptors, Reducers",
    icon: Droplets,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
  },
  {
    id: "dairy-fittings",
    slug: "dairy-fittings",
    name: "Dairy Fittings",
    description: "TC Fittings, Valves, Clamps, Bends",
    icon: Milk,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
  {
    id: "valves",
    slug: "valves",
    name: "Valves",
    description: 'Ball, Butterfly, Gate, Globe, Check Valves. 1/4" to 60"',
    icon: Gauge,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
    tag: "Wide Range",
  },
  {
    id: "fasteners",
    slug: "fasteners",
    name: "Fasteners",
    description: "Bolts, Nuts, Washers, Studs, Anchors",
    icon: Bolt,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
  {
    id: "angle-channel",
    slug: "angle-channel",
    name: "Angle / Channel",
    description: "Stainless Steel, Carbon Steel, Nickel alloys",
    icon: Triangle,
    accentFrom: "#9B1B1B",
    accentTo: "#C0392B",
  },
  {
    id: "non-ferrous",
    slug: "non-ferrous-metal",
    name: "Non-Ferrous Metals",
    description: "Copper, Brass, Aluminium, Bronze",
    icon: Atom,
    accentFrom: "#E85D26",
    accentTo: "#F07B3F",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 16,
      mass: 0.9,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Product Card Component ───────────────────────────────────────────────────

interface ProductCardProps {
  product: ProductCategory;
}

function ProductCard({ product }: ProductCardProps) {
  const Icon = product.icon;

  return (
    <Link href={`/products/${product.slug}`}>
      <motion.div
        variants={cardVariants}
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 280, damping: 20 }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/[0.06] bg-gradient-to-b from-gray-50 to-white dark:from-[#111111] dark:to-[#0d0d0d] cursor-pointer transition-[border-color,box-shadow] duration-300 hover:border-[#E85D26]/50 hover:shadow-[0_8px_40px_-8px_rgba(232,93,38,0.25),0_2px_12px_-2px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_8px_40px_-8px_rgba(232,93,38,0.22)] h-full shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]"
      >
        {/* Metallic sheen overlay on hover */}
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#E85D26]/[0.04] via-transparent to-transparent dark:from-white/[0.035] rounded-2xl" />

        {/* Top gradient icon area */}
        <div
          className="relative flex items-start justify-between px-5 pt-5 pb-4"
          style={{
            background: `linear-gradient(160deg, ${product.accentFrom}15 0%, transparent 60%)`,
          }}
        >
          {/* Icon container */}
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#161616] shadow-sm transition-all duration-300 group-hover:border-[#E85D26]/30 group-hover:shadow-[0_0_20px_-4px_rgba(232,93,38,0.28)]"
          >
            <Icon
              className="h-5 w-5 transition-all duration-300 group-hover:scale-110"
              style={{ color: product.accentFrom }}
              strokeWidth={1.6}
            />
          </div>

          {/* Tag badge */}
          {product.tag && (
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md"
              style={{
                background: `linear-gradient(90deg, ${product.accentFrom}, ${product.accentTo})`,
              }}
            >
              {product.tag}
            </span>
          )}
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col px-5 pb-5 pt-1">
          <h3 className="mb-2 text-[15px] font-bold tracking-tight text-gray-900 dark:text-white/90 transition-colors duration-300 group-hover:text-[#9B1B1B] dark:group-hover:text-white">
            {product.name}
          </h3>
          <p className="flex-1 text-sm leading-relaxed text-gray-600 dark:text-white/42 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-white/60">
            {product.description}
          </p>

          {/* Learn More link */}
          <div className="mt-4 flex items-center gap-1.5">
            <span
              className="text-[13px] font-semibold transition-colors duration-300"
              style={{ color: product.accentFrom }}
            >
              Learn More
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 translate-x-0 transition-all duration-300 group-hover:translate-x-1"
              style={{ color: product.accentFrom }}
              strokeWidth={2.5}
            />
          </div>
        </div>

        {/* Bottom accent bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 ease-out group-hover:w-full"
          style={{
            background: `linear-gradient(90deg, ${product.accentFrom}, ${product.accentTo}, ${product.accentFrom})`,
          }}
        />
      </motion.div>
    </Link>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function ProductsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-60px" });

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-gray-50/50 dark:bg-[#080808] py-24 md:py-32"
    >
      {/* ── Background decoration ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-48 -top-48 h-[640px] w-[640px] rounded-full bg-[#9B1B1B]/[0.055] blur-[130px] opacity-30 dark:opacity-100" />
        <div className="absolute -bottom-48 -left-48 h-[560px] w-[560px] rounded-full bg-[#E85D26]/[0.045] blur-[110px] opacity-30 dark:opacity-100" />
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.022]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          ref={headerRef}
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-16 text-center md:mb-20"
        >
          <Badge
            className={cn(
              "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5",
              "border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26]",
              "text-[11px] font-semibold uppercase tracking-[0.12em]"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D26] animate-pulse" />
            Our Products
          </Badge>

          <h2 className="mb-5 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-[3.6rem] lg:leading-[1.1]">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-[#9B1B1B] via-[#E85D26] to-[#F07B3F] bg-clip-text text-transparent">
              Metal Solutions
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 dark:text-white/48 md:text-lg">
            From precision-engineered pipes to industrial-grade valves, we
            supply the complete spectrum of metal products — built to global
            standards, delivered with reliability.
          </p>

          {/* Decorative divider */}
          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#9B1B1B]/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
            <div className="h-px w-28 bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#9B1B1B]/60" />
          </div>
        </motion.div>

        {/* Product showcase image strip */}
        <div className="relative w-full h-56 md:h-72 rounded-2xl overflow-hidden mb-14 border border-gray-200 dark:border-white/[0.06]">
          <Image
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1400&q=80"
            alt="Steel pipes and tubes in warehouse"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-end p-8">
            <div>
              <p className="text-white text-xs font-semibold uppercase tracking-widest mb-2 opacity-80">Our Warehouse</p>
              <p className="text-white text-2xl md:text-3xl font-bold">500+ Products in Stock</p>
              <p className="text-white/70 text-sm mt-1">Ready for immediate dispatch across India</p>
            </div>
          </div>
        </div>

        {/* ── Products Grid ── */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4"
        >
          {productCategories.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* ── View All Products ── */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] text-white text-sm font-semibold shadow-lg shadow-[#9B1B1B]/20 hover:shadow-xl hover:shadow-[#E85D26]/30 hover:brightness-110 transition-all duration-300"
          >
            View All {PRODUCT_CATEGORIES.length} Product Categories
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </Link>
        </div>

        {/* ── CTA Banner ── */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 32 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 md:mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0d0d0d] px-8 py-12 text-center md:px-16 md:py-16">
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1400&q=80"
                alt=""
                fill
                className="object-cover opacity-[0.15] dark:opacity-[0.1]"
              />
            </div>

            {/* Inset top/bottom highlight lines */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B1B1B]/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E85D26]/30 to-transparent" />
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#9B1B1B]/[0.07] blur-[90px] opacity-30 dark:opacity-100" />
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#E85D26]/[0.06] blur-[90px] opacity-30 dark:opacity-100" />
            </div>

            <div className="relative z-10">
              <div className="mb-3 flex items-center justify-center gap-2">
                <MessageSquarePlus
                  className="h-4 w-4 text-[#E85D26]"
                  strokeWidth={1.8}
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E85D26]/80">
                  Custom Requirements
                </span>
              </div>

              <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white md:text-[1.9rem]">
                Can&apos;t find what you&apos;re looking for?
              </h3>
              <p className="mx-auto mb-8 max-w-lg text-base text-gray-600 dark:text-white/48">
                We source and supply beyond our standard catalogue. Tell us your
                specifications and our team will respond within 24 hours.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  className={cn(
                    "group relative overflow-hidden rounded-xl border-0 px-8 py-2.5 text-sm font-semibold text-white",
                    "bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]",
                    "shadow-lg shadow-[#9B1B1B]/25 transition-all duration-300",
                    "hover:shadow-xl hover:shadow-[#E85D26]/30 hover:brightness-110"
                  )}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Request Custom Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2.5}
                    />
                  </span>
                  {/* Shimmer sweep */}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </Button>

                <span className="text-xs text-gray-400 dark:text-white/25">or</span>

                <a
                  href="tel:+919876543210"
                  className="group flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-white/50 transition-colors duration-300 hover:text-gray-900 dark:hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Call us directly
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                  />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
