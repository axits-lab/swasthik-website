"use client";

import React from "react";
import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import {
  UtensilsCrossed,
  FlaskConical,
  Atom,
  Flame,
  Fuel,
  Building2,
  FileText,
  Leaf,
  Pill,
  Droplets,
  Candy,
  HardHat,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ─── Data ──────────────────────────────────────────────────────────────────────

interface Industry {
  name: string;
  icon: LucideIcon;
}

const INDUSTRIES: Industry[] = [
  { name: "Food & Beverages", icon: UtensilsCrossed },
  { name: "Chemical & Petrochemical", icon: FlaskConical },
  { name: "Nuclear Power", icon: Atom },
  { name: "Thermal Power", icon: Flame },
  { name: "Oil & Gas Refineries", icon: Fuel },
  { name: "Cement", icon: Building2 },
  { name: "Paper & Pulp", icon: FileText },
  { name: "Fertilizers", icon: Leaf },
  { name: "Pharmaceuticals", icon: Pill },
  { name: "Water Treatment", icon: Droplets },
  { name: "Sugar", icon: Candy },
  { name: "Construction", icon: HardHat },
];

// ─── Industry Card ─────────────────────────────────────────────────────────────

interface IndustryCardProps {
  industry: Industry;
  index: number;
}

function IndustryCard({ industry }: IndustryCardProps) {
  const Icon = industry.icon;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.03 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col items-center gap-4 px-8 py-7 mx-3",
        "rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.025]",
        "backdrop-blur-sm cursor-default select-none shrink-0",
        "min-w-[190px] w-[190px]",
        "hover:border-orange-500/30 hover:bg-white/[0.055]",
        "transition-colors duration-300"
      )}
    >
      {/* Top glow wash */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-orange-500/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-2/3 rounded-full bg-gradient-to-r from-transparent via-orange-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

      {/* Outer ring glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-orange-500/20 via-transparent to-[#9B1B1B]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

      {/* Icon container */}
      <div
        className={cn(
          "relative flex items-center justify-center w-14 h-14 rounded-xl",
          "bg-gradient-to-br from-[#E85D26]/15 to-[#9B1B1B]/15",
          "border border-orange-500/20",
          "group-hover:from-[#E85D26]/25 group-hover:to-[#9B1B1B]/25",
          "group-hover:border-orange-500/40",
          "transition-all duration-300"
        )}
      >
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#E85D26]/8 to-[#9B1B1B]/8 blur-md" />
        <Icon
          size={22}
          strokeWidth={1.6}
          className="relative z-10 text-orange-400 group-hover:text-orange-300 transition-colors duration-300"
        />
      </div>

      {/* Label */}
      <span className="text-sm font-medium text-gray-500 dark:text-white/60 group-hover:text-gray-800 dark:group-hover:text-white/85 text-center leading-snug transition-colors duration-300">
        {industry.name}
      </span>
    </motion.div>
  );
}

// ─── Marquee Row ───────────────────────────────────────────────────────────────

interface MarqueeRowProps {
  items: Industry[];
  direction?: "left" | "right";
  speed?: number;
}

function MarqueeRow({ items, direction = "left", speed = 30 }: MarqueeRowProps) {
  const x = useMotionValue(0);
  // Each card is min-w-[190px] + mx-3 (6px * 2) = 202px approx
  const CARD_WIDTH = 202;
  const totalWidth = items.length * CARD_WIDTH;

  useAnimationFrame((_time, delta) => {
    const px = (speed / 1000) * delta;
    const current = x.get();

    if (direction === "left") {
      const next = current - px;
      // Reset when the first copy is fully off-screen
      x.set(next <= -totalWidth ? 0 : next);
    } else {
      const next = current + px;
      // Start at -totalWidth so right-scroll begins from left
      x.set(next >= 0 ? -totalWidth : next);
    }
  });

  // Triple the array so the loop is seamless at any viewport width
  const tripled = [...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-2">
      {/* Left fade mask */}
      <div className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none bg-gradient-to-r from-white via-white/80 dark:from-[#080808] dark:via-[#080808]/80 to-transparent" />
      {/* Right fade mask */}
      <div className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none bg-gradient-to-l from-white via-white/80 dark:from-[#080808] dark:via-[#080808]/80 to-transparent" />

      <motion.div
        style={{ x }}
        className="flex will-change-transform"
        initial={{ x: direction === "right" ? -totalWidth : 0 }}
      >
        {tripled.map((industry, idx) => (
          <IndustryCard
            key={`${direction}-${industry.name}-${idx}`}
            industry={industry}
            index={idx}
          />
        ))}
      </motion.div>
    </div>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col items-center text-center gap-5 mb-16"
    >
      <Badge
        className={cn(
          "px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase",
          "bg-orange-500/10 text-orange-400 border border-orange-500/25",
          "rounded-full"
        )}
      >
        Industries
      </Badge>

      <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]">
        <span className="text-gray-900 dark:text-white">Powering Industries</span>
        <br />
        <span className="bg-gradient-to-r from-[#E85D26] via-orange-400 to-[#c0392b] bg-clip-text text-transparent">
          Across India
        </span>
      </h2>

      <p className="max-w-lg text-gray-500 dark:text-white/45 text-base md:text-lg leading-relaxed">
        Trusted by leading manufacturers and plant operators across diverse
        sectors for precision-grade piping solutions.
      </p>
    </motion.div>
  );
}

// ─── Statement Text ────────────────────────────────────────────────────────────

function StatementText() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
      className="relative mt-20 px-4 text-center"
    >
      {/* Vertical accent line */}
      <div className="mx-auto mb-8 w-px h-14 bg-gradient-to-b from-transparent via-orange-500/40 to-transparent" />

      {/* Opening quote glyph */}
      <span
        aria-hidden
        className="block mb-2 text-8xl leading-none font-serif text-orange-500/15 select-none"
      >
        &ldquo;
      </span>

      <blockquote className="mx-auto max-w-3xl text-xl md:text-2xl lg:text-[1.65rem] font-medium text-gray-600 dark:text-white/55 leading-relaxed">
        From{" "}
        <span className="text-gray-900 dark:text-white font-semibold">small-scale projects</span>{" "}
        to{" "}
        <span className="bg-gradient-to-r from-[#E85D26] to-orange-400 bg-clip-text text-transparent font-semibold">
          large industrial applications
        </span>
        , we have the resources and expertise to fulfill your requirements.
      </blockquote>

      {/* Decorative divider */}
      <div className="mx-auto mt-10 flex items-center justify-center gap-3">
        <div className="h-px w-20 bg-gradient-to-r from-transparent to-orange-500/40" />
        <div className="h-2 w-2 rounded-full bg-gradient-to-br from-[#E85D26] to-[#9B1B1B] opacity-70" />
        <div className="h-px w-20 bg-gradient-to-l from-transparent to-orange-500/40" />
      </div>
    </motion.div>
  );
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export function Industries() {
  return (
    <section
      id="industries"
      className="relative w-full overflow-hidden bg-white dark:bg-[#080808] py-24 md:py-32"
    >
      {/* Dot-grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(255 255 255) 1px, transparent 0)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Ambient glow orbs */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/3 w-[500px] h-[500px] rounded-full bg-[#E85D26]/[0.04] blur-3xl pointer-events-none opacity-30 dark:opacity-100"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 right-1/3 w-[500px] h-[500px] rounded-full bg-[#9B1B1B]/[0.04] blur-3xl pointer-events-none opacity-30 dark:opacity-100"
      />

      {/* Header — constrained */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />
      </div>

      {/* Industrial image strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 mb-14"
      >
        <div className="relative w-full h-48 md:h-64 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/[0.07]">
          <Image
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80"
            alt="Industrial manufacturing facility"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-white/70 dark:from-[#080808]/80 dark:via-[#080808]/40 dark:to-[#080808]/80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-lg md:text-xl font-semibold text-gray-800 dark:text-white/80 tracking-wide text-center px-4">
              Serving <span className="text-[#E85D26]">12+</span> major industry verticals across India
            </p>
          </div>
        </div>
      </motion.div>

      {/* Full-bleed marquee rows */}
      <div className="flex flex-col gap-5">
        <MarqueeRow items={INDUSTRIES} direction="left" speed={30} />
        <MarqueeRow
          items={[...INDUSTRIES].reverse()}
          direction="right"
          speed={25}
        />
      </div>

      {/* Statement — constrained */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <StatementText />
      </div>
    </section>
  );
}

export default Industries;
