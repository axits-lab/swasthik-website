"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  className?: string;
  children: React.ReactNode;
}

export function BentoGrid({ className, children }: BentoGridProps) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoGridItemProps {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  href?: string;
  onClick?: () => void;
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  colSpan = 1,
  rowSpan = 1,
  href,
  onClick,
}: BentoGridItemProps) {
  const colSpanClass = {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
  }[colSpan];

  const rowSpanClass = {
    1: "",
    2: "md:row-span-2",
  }[rowSpan];

  const Wrapper = href ? "a" : "div";

  return (
    <motion.div
      className={cn(
        "group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-2xl border border-orange-900/20 bg-slate-900/60 p-6 shadow-xl transition-all duration-300",
        "hover:border-orange-500/40 hover:shadow-orange-500/10 hover:shadow-2xl",
        "backdrop-blur-sm",
        colSpanClass,
        rowSpanClass,
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Wrapper
        href={href}
        onClick={onClick}
        className={cn("flex h-full flex-col", href && "cursor-pointer")}
      >
        {/* Header area */}
        {header && (
          <div className="mb-4 overflow-hidden rounded-xl">{header}</div>
        )}

        {/* Content area */}
        <div className="flex flex-1 flex-col">
          {icon && (
            <div className="mb-3 w-fit rounded-lg bg-orange-500/10 p-2 text-orange-400 transition-colors group-hover/bento:bg-orange-500/20">
              {icon}
            </div>
          )}

          {title && (
            <div className="mb-2 font-semibold text-slate-100 transition-colors group-hover/bento:text-orange-300">
              {title}
            </div>
          )}

          {description && (
            <div className="text-sm text-slate-400 leading-relaxed">
              {description}
            </div>
          )}
        </div>

        {/* Gradient overlay on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/bento:opacity-100" />
      </Wrapper>
    </motion.div>
  );
}

interface BentoGridSectionProps {
  items: Array<{
    title: string;
    description: string;
    icon?: React.ReactNode;
    header?: React.ReactNode;
    className?: string;
    colSpan?: 1 | 2 | 3;
  }>;
  className?: string;
}

export function BentoGridSection({ items, className }: BentoGridSectionProps) {
  return (
    <BentoGrid className={className}>
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          icon={item.icon}
          header={item.header}
          className={item.className}
          colSpan={item.colSpan}
        />
      ))}
    </BentoGrid>
  );
}
