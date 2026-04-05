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

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  value,
  inView,
}: {
  value: string;
  inView: boolean;
}) {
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
      animate(motionValue, numericValue, { duration: 2, ease: "easeOut" });
    }
  }, [inView, numericValue, motionValue]);

  return (
    <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-black text-[#E85D26]">
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </span>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "ISO 9001:2015 certified. Every product undergoes rigorous multi-stage quality checks.",
  },
  {
    icon: Award,
    title: "Industry Expertise",
    description: "9+ years of deep metallurgical knowledge with a team of seasoned professionals.",
  },
  {
    icon: Layers,
    title: "Wide Product Range",
    description: "500+ products across 28+ categories. Ferrous and non-ferrous metals — one source for everything.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    description: "Efficient logistics with pan-India delivery. Stock items dispatched within 24-48 hours.",
  },
  {
    icon: MapPin,
    title: "Pan-India Presence",
    description: "Serving clients across 28+ states with multiple facilities in Coimbatore.",
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description: "Tailor-made solutions with dedicated support. Your requirements drive every decision.",
  },
];

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="why-us" ref={sectionRef} className="relative bg-white dark:bg-[#080808]">
      {/* ── Company Overview ── */}
      <div className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/hero/slide-1.jpg"
                    alt="Stainless steel industrial factory"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden mt-8">
                  <Image
                    src="/images/hero/slide-2.jpg"
                    alt="Metal warehouse"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Experience badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#E85D26] text-white px-8 py-4 rounded-lg shadow-xl text-center">
                <span className="text-3xl font-black block">40+</span>
                <span className="text-xs font-semibold uppercase tracking-wider">Years Expertise</span>
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="text-[#E85D26] text-sm font-bold uppercase tracking-widest mb-3">About Our Company</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white leading-tight mb-5">
                <span className="text-[#E85D26]">Swastik Metal Industries</span>
              </h2>
              <p className="text-[15px] md:text-base text-gray-700 dark:text-white/70 leading-[1.8] mb-5">
                Established in <strong className="text-gray-900 dark:text-white">2018</strong>, Swastik Metal Industries has rapidly evolved into a cornerstone of the global stainless steel market. Under the visionary leadership of <strong className="text-gray-900 dark:text-white">Mr. Ravi Patel</strong>, who brings over <strong className="text-[#E85D26]">40 years</strong> of profound industry expertise, we have built a reputation for unyielding reliability and excellence.
              </p>
              <p className="text-[15px] md:text-base text-gray-700 dark:text-white/70 leading-[1.8] mb-5">
                We specialize as a premier stockist, distributor, and exporter of high-grade stainless steel and exotic alloys. From comprehensive infrastructure projects to specialized manufacturing needs, we provide a vast inventory that includes:
              </p>
              <ul className="space-y-2 mb-5 text-[15px] md:text-base text-gray-700 dark:text-white/70">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E85D26] shrink-0" />
                  <span><strong className="text-gray-900 dark:text-white">Stainless Steel:</strong> Sheets, Plates, Coils, Strips, Pipes, Tubes, and Fittings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E85D26] shrink-0" />
                  <span><strong className="text-gray-900 dark:text-white">Diverse Grades:</strong> Complete 200, 300, and 400 series, including Duplex and Super Duplex.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E85D26] shrink-0" />
                  <span><strong className="text-gray-900 dark:text-white">Specialty Alloys:</strong> High-nickel grades, including Hastelloy, Inconel, Incoloy, and Monel.</span>
                </li>
              </ul>
              <p className="text-[15px] md:text-base text-gray-700 dark:text-white/70 leading-[1.8] mb-6 border-l-4 border-[#E85D26] pl-4 italic">
                At Swastik Metal Industries, we don&apos;t just supply metal &mdash; we build long-term partnerships through quality assurance, competitive pricing, and global logistics excellence.
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { value: "500+", label: "Products" },
                  { value: "1000+", label: "Clients" },
                  { value: "28+", label: "States" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-2 sm:p-4 rounded-lg bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06]">
                    <AnimatedCounter value={stat.value} inView={inView} />
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-500 dark:text-white/50 uppercase tracking-wider mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Why Choose Us Features ── */}
      <div className="bg-gray-50 dark:bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Why Choose <span className="text-[#E85D26]">Swastik Metal Industries</span>
            </h2>
            <div className="flex items-center justify-center gap-2 mb-5">
              <div className="h-[2px] w-12 bg-[#E85D26]" />
              <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
              <div className="h-[2px] w-12 bg-[#E85D26]" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="group relative bg-white dark:bg-[#111] rounded-lg p-6 border border-gray-200 dark:border-white/[0.06] hover:border-[#E85D26]/30 hover:shadow-lg hover:shadow-[#E85D26]/5 transition-all duration-300"
                >
                  <div className={cn(
                    "flex items-center justify-center w-14 h-14 rounded-lg mb-5",
                    "bg-[#E85D26]/10 border border-[#E85D26]/20",
                    "group-hover:bg-[#E85D26] transition-colors duration-300"
                  )}>
                    <Icon
                      size={24}
                      strokeWidth={1.7}
                      className="text-[#E85D26] group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white/90 mb-2 group-hover:text-[#E85D26] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-white/45 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E85D26] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Stats Counter Bar ── */}
      <div className="bg-[#2D1212] dark:bg-[#1a0a0a] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "9+", label: "Years of Experience" },
              { value: "500+", label: "Products Available" },
              { value: "1000+", label: "Clients Served" },
              { value: "28+", label: "States Covered" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="font-heading text-4xl md:text-5xl font-black text-white">
                  <AnimatedCounter value={stat.value} inView={inView} />
                </span>
                <p className="text-sm text-white/60 font-medium mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
