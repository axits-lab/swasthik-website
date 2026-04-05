"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  badge,
  title,
  description,
  className,
  align = "center",
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-16 md:mb-20",
        align === "center" && "text-center",
        className
      )}
    >
      <Badge
        className={cn(
          "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5",
          "border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26]",
          "text-[11px] font-semibold uppercase tracking-[0.12em]"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#E85D26] animate-pulse" />
        {badge}
      </Badge>

      <h2 className="mb-5 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "text-base leading-relaxed text-gray-500 dark:text-white/48 md:text-lg",
            align === "center" && "mx-auto max-w-2xl"
          )}
        >
          {description}
        </p>
      )}

      {/* Decorative divider */}
      <div
        className={cn(
          "mt-8 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#9B1B1B]/60" />
        <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
        <div className="h-px w-28 bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]" />
        <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#9B1B1B]/60" />
      </div>
    </motion.div>
  );
}
