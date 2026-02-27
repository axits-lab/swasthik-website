"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Data ──────────────────────────────────────────────────────────────────────

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  decimals?: number;
}

const STATS: StatItem[] = [
  {
    value: 9,
    suffix: "+",
    label: "Years of Excellence",
    sublabel: "Delivering quality since 2015",
  },
  {
    value: 500,
    suffix: "+",
    label: "Products Available",
    sublabel: "Comprehensive piping catalogue",
  },
  {
    value: 1000,
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Across India and beyond",
  },
  {
    value: 50,
    suffix: "+",
    label: "Industries Served",
    sublabel: "From pharma to power plants",
  },
];

// ─── Floating Particle ─────────────────────────────────────────────────────────

interface ParticleProps {
  style: React.CSSProperties;
  duration: number;
  delay: number;
}

function FloatingParticle({ style, duration, delay }: ParticleProps) {
  return (
    <motion.div
      className="absolute rounded-full bg-orange-500 pointer-events-none"
      style={style}
      animate={{
        y: [0, -24, 0],
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// ─── Animated Counter ──────────────────────────────────────────────────────────

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  shouldAnimate: boolean;
  duration?: number;
}

function AnimatedCounter({
  value,
  suffix,
  shouldAnimate,
  duration = 2.2,
}: AnimatedCounterProps) {
  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    stiffness: 60,
    damping: 18,
    restDelta: 0.01,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = springVal.on("change", (v) => {
      setDisplay(Math.round(v));
    });
    return unsubscribe;
  }, [springVal]);

  useEffect(() => {
    if (!shouldAnimate) return;
    const controls = animate(motionVal, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [shouldAnimate, value, duration, motionVal]);

  return (
    <span className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────

interface StatCardProps {
  stat: StatItem;
  index: number;
  shouldAnimate: boolean;
}

// Pre-generated particle positions to avoid hydration issues
const PARTICLE_CONFIGS = [
  [
    { left: "15%", top: "20%", width: 3, height: 3 },
    { left: "80%", top: "70%", width: 2, height: 2 },
    { left: "50%", top: "85%", width: 4, height: 4 },
    { left: "90%", top: "25%", width: 2, height: 2 },
    { left: "25%", top: "65%", width: 3, height: 3 },
  ],
  [
    { left: "70%", top: "15%", width: 3, height: 3 },
    { left: "10%", top: "75%", width: 2, height: 2 },
    { left: "55%", top: "90%", width: 4, height: 4 },
    { left: "85%", top: "40%", width: 2, height: 2 },
    { left: "30%", top: "55%", width: 3, height: 3 },
  ],
  [
    { left: "20%", top: "80%", width: 3, height: 3 },
    { left: "75%", top: "20%", width: 2, height: 2 },
    { left: "45%", top: "10%", width: 4, height: 4 },
    { left: "88%", top: "60%", width: 2, height: 2 },
    { left: "12%", top: "40%", width: 3, height: 3 },
  ],
  [
    { left: "60%", top: "78%", width: 3, height: 3 },
    { left: "18%", top: "22%", width: 2, height: 2 },
    { left: "40%", top: "88%", width: 4, height: 4 },
    { left: "82%", top: "45%", width: 2, height: 2 },
    { left: "35%", top: "30%", width: 3, height: 3 },
  ],
];

const PARTICLE_TIMINGS = [
  [{ duration: 3.2, delay: 0 }, { duration: 4.1, delay: 0.8 }, { duration: 2.8, delay: 1.5 }, { duration: 3.6, delay: 0.3 }, { duration: 4.4, delay: 1.1 }],
  [{ duration: 3.5, delay: 0.4 }, { duration: 4.0, delay: 1.2 }, { duration: 2.9, delay: 0.1 }, { duration: 3.3, delay: 1.8 }, { duration: 4.2, delay: 0.7 }],
  [{ duration: 3.8, delay: 0.6 }, { duration: 4.3, delay: 0.2 }, { duration: 3.1, delay: 1.4 }, { duration: 3.7, delay: 0.9 }, { duration: 4.5, delay: 1.6 }],
  [{ duration: 3.0, delay: 1.0 }, { duration: 4.2, delay: 0.5 }, { duration: 2.7, delay: 1.7 }, { duration: 3.4, delay: 0.1 }, { duration: 4.6, delay: 1.3 }],
];

function StatCard({ stat, index, shouldAnimate }: StatCardProps) {
  const particles = PARTICLE_CONFIGS[index % PARTICLE_CONFIGS.length];
  const timings = PARTICLE_TIMINGS[index % PARTICLE_TIMINGS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={cn(
        "group relative flex flex-col items-center justify-center",
        "py-10 px-6 rounded-3xl text-center",
        "border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]",
        "backdrop-blur-sm overflow-hidden",
        "hover:border-orange-500/20 hover:bg-gray-50 dark:hover:bg-white/[0.04]",
        "transition-colors duration-500"
      )}
    >
      {/* Particle field */}
      {particles.map((p, i) => (
        <FloatingParticle
          key={i}
          style={{
            left: p.left,
            top: p.top,
            width: p.width,
            height: p.height,
            opacity: 0.3,
          }}
          duration={timings[i].duration}
          delay={timings[i].delay}
        />
      ))}

      {/* Top glow sweep */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-radial-at-center from-orange-500/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

      {/* Large number */}
      <div
        className={cn(
          "text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight leading-none mb-4",
          "bg-gradient-to-br from-[#E85D26] via-orange-400 to-[#c0392b]",
          "bg-clip-text text-transparent",
          "drop-shadow-[0_0_30px_rgba(232,93,38,0.25)]"
        )}
      >
        <AnimatedCounter
          value={stat.value}
          suffix={stat.suffix}
          shouldAnimate={shouldAnimate}
          duration={2 + index * 0.15}
        />
      </div>

      {/* Label */}
      <p className="text-base md:text-lg font-semibold text-gray-800 dark:text-white/85 mb-1.5 tracking-wide">
        {stat.label}
      </p>

      {/* Sublabel */}
      <p className="text-xs md:text-sm text-gray-400 dark:text-white/35 leading-snug">
        {stat.sublabel}
      </p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}

// ─── Lamp-style background ─────────────────────────────────────────────────────

function LampBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main lamp cone — top center */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -top-40 w-[900px] h-[600px] dark:opacity-[0.12] opacity-[0.06]"
        style={{
          background:
            "conic-gradient(from 268deg at 50% 0%, transparent 0deg, #E85D26 5deg, #9B1B1B 12deg, transparent 20deg)",
          filter: "blur(2px)",
        }}
      />

      {/* Soft horizontal band at top */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-[#E85D26]/[0.06] to-transparent dark:opacity-100 opacity-50" />

      {/* Center glow ellipse */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[300px] rounded-full dark:opacity-100 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(232,93,38,0.12) 0%, rgba(155,27,27,0.06) 50%, transparent 80%)",
          filter: "blur(20px)",
        }}
      />

      {/* Reflection line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Dark vignette at bottom */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-gray-50 dark:from-[#060606] to-transparent" />
    </div>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col items-center text-center gap-4 mb-16"
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-2.5">
        <div className="h-px w-10 bg-gradient-to-r from-transparent to-orange-500/60" />
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-orange-400/80">
          By The Numbers
        </span>
        <div className="h-px w-10 bg-gradient-to-l from-transparent to-orange-500/60" />
      </div>

      <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]">
        <span className="text-gray-900 dark:text-white">Our Track Record</span>
        <br />
        <span className="bg-gradient-to-r from-[#E85D26] via-orange-400 to-[#c0392b] bg-clip-text text-transparent">
          Speaks for Itself
        </span>
      </h2>

      <p className="max-w-lg text-gray-500 dark:text-white/40 text-base leading-relaxed">
        Numbers that reflect our commitment to quality, reliability, and
        long-standing partnerships across India.
      </p>
    </motion.div>
  );
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gray-50 dark:bg-[#060606] py-28 md:py-36"
    >
      <LampBackground />

      {/* Background industrial image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1400&q=75"
          alt=""
          fill
          className="object-cover opacity-[0.04] dark:opacity-[0.06]"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              shouldAnimate={isInView}
            />
          ))}
        </div>

        {/* Bottom flourish */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16 mx-auto max-w-xs h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent origin-center"
        />
      </div>
    </section>
  );
}

export default Stats;
