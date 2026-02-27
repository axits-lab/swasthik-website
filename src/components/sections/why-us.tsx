"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
  type Variants,
} from "framer-motion";
import {
  ShieldCheck,
  Award,
  Layers,
  Truck,
  MapPin,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

// ─── Types ────────────────────────────────────────────────────────────────────

interface BentoCard {
  id: string;
  title: string;
  body: string;
  icon: React.ElementType;
  stat?: string;
  statLabel?: string;
  span?: "single" | "double";
  variant?: "red" | "orange" | "neutral";
  extra?: "shield" | "map" | "stat";
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const bentoCards: BentoCard[] = [
  {
    id: "quality",
    title: "Quality Assurance",
    body: "ISO 9001:2015 certified with CE Certificate. Every product undergoes rigorous multi-stage quality checks before it leaves our facility.",
    icon: ShieldCheck,
    stat: "ISO",
    statLabel: "9001:2015",
    span: "double",
    variant: "red",
    extra: "shield",
  },
  {
    id: "expertise",
    title: "Industry Expertise",
    body: "9+ years of experience backed by a team of professionals with deep metallurgical and industrial knowledge.",
    icon: Award,
    stat: "9+",
    statLabel: "Years",
    variant: "orange",
    extra: "stat",
  },
  {
    id: "range",
    title: "Wide Product Range",
    body: "500+ products across ferrous and non-ferrous metals, covering every industrial requirement.",
    icon: Layers,
    stat: "500+",
    statLabel: "Products",
    variant: "neutral",
    extra: "stat",
  },
  {
    id: "delivery",
    title: "Timely Delivery",
    body: "Efficient logistics and supply chain management ensuring on-time delivery for every project, nationwide.",
    icon: Truck,
    variant: "orange",
  },
  {
    id: "presence",
    title: "Pan-India Presence",
    body: "Nationwide coverage serving clients across India, with multiple facilities in Coimbatore and an extensive distribution network.",
    icon: MapPin,
    span: "double",
    variant: "red",
    extra: "map",
  },
  {
    id: "customer",
    title: "Customer-Centric",
    body: "Tailor-made solutions with dedicated support for every project. Your requirements are our priority.",
    icon: Users,
    variant: "neutral",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 85,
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

// ─── Animated Counter ─────────────────────────────────────────────────────────

interface AnimatedCounterProps {
  value: string;
  label: string;
  inView: boolean;
}

function AnimatedCounter({ value, label, inView }: AnimatedCounterProps) {
  const numericMatch = value.match(/^(\d+)/);
  const suffix = value.replace(/^\d+/, "");
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : 0;

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 60, damping: 15 });
  const displayValue = useTransform(springValue, (v) =>
    Math.round(v).toString()
  );

  React.useEffect(() => {
    if (inView && numericValue > 0) {
      animate(motionValue, numericValue, { duration: 1.8, ease: "easeOut" });
    }
  }, [inView, numericValue, motionValue]);

  if (!numericValue) {
    return (
      <div className="flex flex-col items-start gap-0.5">
        <span className="text-3xl font-black leading-none tracking-tight text-gray-900 dark:text-white">
          {value}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-white/40">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-0.5">
      <div className="flex items-baseline gap-0.5">
        <motion.span className="text-3xl font-black leading-none tracking-tight text-gray-900 dark:text-white">
          {displayValue}
        </motion.span>
        {suffix && (
          <span className="text-2xl font-black text-gray-900 dark:text-white">{suffix}</span>
        )}
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-white/40">
        {label}
      </span>
    </div>
  );
}

// ─── Shield Graphic ───────────────────────────────────────────────────────────

function ShieldGraphic() {
  return (
    <div className="pointer-events-none absolute right-4 bottom-4 opacity-[0.07] select-none">
      <svg
        width="120"
        height="140"
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gray-300 dark:text-white"
      >
        <path
          d="M60 4L8 24V68C8 97.5 30.8 125.3 60 132C89.2 125.3 112 97.5 112 68V24L60 4Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M60 18L20 34V68C20 91.2 37.8 112.2 60 118C82.2 112.2 100 91.2 100 68V34L60 18Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M42 68L55 82L80 54"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// ─── India Map Graphic ────────────────────────────────────────────────────────

function IndiaMapGraphic() {
  return (
    <div className="pointer-events-none absolute right-2 bottom-2 opacity-[0.065] select-none">
      <svg
        width="160"
        height="170"
        viewBox="0 0 160 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gray-300 dark:text-white"
      >
        {/* Simplified stylised India outline */}
        <path
          d="M65 8 L88 10 L105 22 L118 38 L122 55 L115 72 L120 85 L112 102 L105 118
             L95 130 L80 145 L70 158 L62 148 L52 132 L44 118 L36 102 L28 88 L22 72
             L18 58 L22 42 L30 28 L42 16 L55 9 Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Dotted location pins across India */}
        {[
          [80, 50],
          [95, 75],
          [60, 90],
          [75, 115],
          [50, 65],
          [100, 100],
          [65, 130],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill="currentColor"
            opacity={i === 6 ? "1" : "0.6"}
          />
        ))}
        {/* Lines connecting dots */}
        <line
          x1="80"
          y1="50"
          x2="95"
          y2="75"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.4"
        />
        <line
          x1="95"
          y1="75"
          x2="100"
          y2="100"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.4"
        />
        <line
          x1="60"
          y1="90"
          x2="75"
          y2="115"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.4"
        />
        <line
          x1="75"
          y1="115"
          x2="65"
          y2="130"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

// ─── Single Bento Card ────────────────────────────────────────────────────────

interface BentoCardItemProps {
  card: BentoCard;
  inView: boolean;
}

function BentoCardItem({ card, inView }: BentoCardItemProps) {
  const Icon = card.icon;

  const accentColor =
    card.variant === "red"
      ? { from: "#9B1B1B", to: "#C0392B", glow: "rgba(155,27,27,0.18)" }
      : card.variant === "orange"
      ? { from: "#E85D26", to: "#F07B3F", glow: "rgba(232,93,38,0.18)" }
      : { from: "#555", to: "#777", glow: "rgba(255,255,255,0.06)" };

  const isDouble = card.span === "double";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl",
        "border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0e0e]",
        "cursor-default select-none",
        "transition-[border-color,box-shadow] duration-300",
        "hover:border-gray-300 dark:hover:border-white/[0.13]",
        isDouble ? "md:col-span-2" : "md:col-span-1",
        isDouble ? "min-h-[220px]" : "min-h-[200px]"
      )}
      style={{
        boxShadow: "0 1px 0 0 rgba(255,255,255,0.04) inset",
      }}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
        style={{
          boxShadow: `0 0 0 1px ${accentColor.glow}, 0 8px 40px -8px ${accentColor.glow}`,
        }}
      />

      {/* Subtle top gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-40 rounded-t-2xl"
        style={{
          background: `linear-gradient(180deg, ${accentColor.from}14 0%, transparent 100%)`,
        }}
      />

      {/* Extra decorative graphic */}
      {card.extra === "shield" && <ShieldGraphic />}
      {card.extra === "map" && <IndiaMapGraphic />}

      {/* Image strip for double-width cards */}
      {card.extra === "shield" && (
        <div className="relative w-full h-32 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80"
            alt="Quality metal surface"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-[#0e0e0e]" />
        </div>
      )}

      {/* Image for Pan-India card */}
      {card.extra === "map" && (
        <div className="relative w-full h-32 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80"
            alt="Industrial manufacturing facility"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-[#0e0e0e]" />
        </div>
      )}

      <div className="relative flex flex-1 flex-col p-6">
        {/* Icon + stat row */}
        <div className="mb-5 flex items-start justify-between">
          {/* Icon pill */}
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105"
            style={{
              background: `linear-gradient(145deg, ${accentColor.from}30, ${accentColor.to}18)`,
              border: `1px solid ${accentColor.from}30`,
            }}
          >
            <Icon
              className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
              style={{ color: accentColor.from }}
              strokeWidth={1.7}
            />
          </div>

          {/* Stat badge (only on double cards or stat extra) */}
          {card.stat && card.extra === "stat" && (
            <AnimatedCounter
              value={card.stat}
              label={card.statLabel ?? ""}
              inView={inView}
            />
          )}

          {/* ISO badge for quality card */}
          {card.stat && card.extra === "shield" && (
            <div className="flex flex-col items-end gap-0.5">
              <div
                className="rounded-lg px-3 py-1.5 text-center"
                style={{
                  background: `linear-gradient(135deg, ${accentColor.from}25, ${accentColor.to}15)`,
                  border: `1px solid ${accentColor.from}35`,
                }}
              >
                <div className="text-[11px] font-black uppercase tracking-widest text-gray-900 dark:text-white">
                  {card.stat}
                </div>
                <div className="text-[10px] font-semibold text-gray-500 dark:text-white/50">
                  {card.statLabel}
                </div>
              </div>
              <span className="text-[10px] text-gray-400 dark:text-white/30">Certified</span>
            </div>
          )}

          {/* Map presence indicator */}
          {card.extra === "map" && (
            <div className="flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/[0.08] bg-gray-100 dark:bg-white/[0.04] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-semibold text-gray-500 dark:text-white/60">
                Pan-India
              </span>
            </div>
          )}
        </div>

        {/* Text content */}
        <h3 className="mb-2 text-[16px] font-bold tracking-tight text-gray-800 dark:text-white/90 transition-colors duration-300 group-hover:text-gray-900 dark:group-hover:text-white">
          {card.title}
        </h3>
        <p className="text-sm leading-relaxed text-gray-500 dark:text-white/42 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-white/60">
          {card.body}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 ease-out group-hover:w-full"
        style={{
          background: `linear-gradient(90deg, ${accentColor.from}, ${accentColor.to})`,
        }}
      />
    </motion.div>
  );
}

// ─── Stats Strip ──────────────────────────────────────────────────────────────

interface StripStatProps {
  value: string;
  label: string;
  inView: boolean;
}

function StripStat({ value, label, inView }: StripStatProps) {
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-4">
      <AnimatedCounter value={value} label={label} inView={inView} />
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function WhyUsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });
  const stripInView = useInView(stripRef, { once: true, margin: "-40px" });

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-gray-50 dark:bg-[#070707] py-24 md:py-32"
    >
      {/* ── Background Decoration ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Large radial blobs */}
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#9B1B1B]/[0.06] blur-[140px] opacity-30 dark:opacity-100" />
        <div className="absolute -bottom-32 left-1/4 h-[400px] w-[600px] rounded-full bg-[#E85D26]/[0.04] blur-[120px] opacity-30 dark:opacity-100" />
        <div className="absolute -bottom-32 right-1/4 h-[400px] w-[600px] rounded-full bg-[#9B1B1B]/[0.05] blur-[120px] opacity-30 dark:opacity-100" />

        {/* Horizontal rule at top */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B1B1B]/30 to-transparent" />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.018]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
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
              "border-[#9B1B1B]/35 bg-[#9B1B1B]/10 text-[#E85D26]",
              "text-[11px] font-semibold uppercase tracking-[0.12em]"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D26] animate-pulse" />
            Why Choose SMI
          </Badge>

          <h2 className="mb-5 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            Built on{" "}
            <span className="bg-gradient-to-r from-[#9B1B1B] via-[#E85D26] to-[#F07B3F] bg-clip-text text-transparent">
              Trust,
            </span>{" "}
            Delivered with{" "}
            <span className="bg-gradient-to-r from-[#E85D26] to-[#F07B3F] bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-500 dark:text-white/48 md:text-lg">
            Swastik Metal Industries is more than a supplier — we are a
            long-term partner committed to quality, consistency, and your
            project&apos;s success.
          </p>

          {/* Divider */}
          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#9B1B1B]/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
            <div className="h-px w-28 bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#E85D26]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#9B1B1B]/60" />
          </div>
        </motion.div>

        {/* ── Bento Grid ── */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
        >
          {bentoCards.map((card) => (
            <BentoCardItem key={card.id} card={card} inView={gridInView} />
          ))}
        </motion.div>

        {/* ── Stats Strip ── */}
        <motion.div
          ref={stripRef}
          initial={{ opacity: 0, y: 28 }}
          animate={stripInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 md:mt-12"
        >
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-[#0d0d0d]">
            {/* Top accent line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B1B1B]/50 to-transparent" />

            <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-white/[0.05] md:grid-cols-4">
              {[
                { value: "9+", label: "Years Active" },
                { value: "500+", label: "Products" },
                { value: "1000+", label: "Clients Served" },
                { value: "28+", label: "States Covered" },
              ].map((stat, i) => (
                <React.Fragment key={stat.label}>
                  {i === 2 && (
                    <div className="col-span-2 border-t border-gray-200 dark:border-white/[0.05] md:hidden" />
                  )}
                  <StripStat
                    value={stat.value}
                    label={stat.label}
                    inView={stripInView}
                  />
                </React.Fragment>
              ))}
            </div>

            {/* Bottom accent line */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E85D26]/30 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
