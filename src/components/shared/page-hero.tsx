"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  className?: string;
}

export function PageHero({
  title,
  subtitle,
  badge,
  breadcrumbs,
  image,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gray-100 dark:bg-zinc-950 pt-24 pb-16 md:pt-28 md:pb-20",
        className
      )}
    >
      {/* Background image with parallax */}
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover opacity-20 dark:opacity-15 scale-110"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-100/80 via-gray-100/60 to-gray-100 dark:from-zinc-950/80 dark:via-zinc-950/60 dark:to-zinc-950" />
        </div>
      )}

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E85D26]/[0.06] blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#9B1B1B]/[0.06] blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-[11px] font-semibold uppercase tracking-[0.12em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D26] animate-pulse" />
              {badge}
            </span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 max-w-2xl text-lg text-gray-500 dark:text-white/50 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 flex items-center gap-3 origin-left"
        >
          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
        </motion.div>
      </div>
    </section>
  );
}
