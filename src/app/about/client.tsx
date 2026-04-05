"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  Layers,
  Award,
  Truck,
  Target,
  Eye,
  Heart,
  Lightbulb,
  Handshake,
  CheckCircle,
  Factory,
  Globe,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Quality Assurance", desc: "ISO 9001:2015 certified with CE marking" },
  { icon: Layers, label: "500+ Products", desc: "Comprehensive range across 28 categories" },
  { icon: Award, label: "9+ Years", desc: "Industry experience since 2017" },
  { icon: Truck, label: "Pan-India Delivery", desc: "Efficient logistics across 28 states" },
];

const VALUE_ICONS = [Heart, Target, CheckCircle, ShieldCheck, Lightbulb, Handshake];

const STRENGTHS = [
  { icon: Factory, title: "In-House Inventory", desc: "10,000+ sq ft warehouse stocked with ready-to-ship products across all 28 categories" },
  { icon: Globe, title: "Global Sourcing", desc: "Premium raw materials sourced from trusted mills in India, Japan, South Korea & Europe" },
  { icon: Users, title: "Expert Team", desc: "Experienced metallurgists, quality inspectors & logistics professionals ensuring seamless operations" },
  { icon: ShieldCheck, title: "Zero-Defect Policy", desc: "Every batch tested with Mill Test Certificates, spectro analysis & third-party inspection" },
];

export default function AboutPageClient() {
  const storyRef = useRef<HTMLDivElement>(null);
  const storyInView = useInView(storyRef, { once: true, margin: "-60px" });
  const strengthRef = useRef<HTMLDivElement>(null);
  const strengthInView = useInView(strengthRef, { once: true, margin: "-60px" });
  const valuesRef = useRef<HTMLDivElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-60px" });
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-60px" });

  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="About Swastik Metal Industries"
        subtitle="A trusted name in premium metal supply since 2017. Serving industries across India with quality, reliability, and expertise."
        badge="Our Story"
        image="/images/products/pipe-tubes.jpg"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Story Section */}
      <section className="bg-white dark:bg-[#080808] py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={storyRef}
            initial={{ opacity: 0, y: 30 }}
            animate={storyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-xs font-semibold uppercase tracking-[0.12em] mb-6">
                Established {COMPANY.established}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8 leading-[1.1]">
                Building Trust Through{" "}
                <span className="bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">
                  Quality Metals
                </span>
              </h2>
              <div className="space-y-5 text-lg md:text-xl text-gray-600 dark:text-white/60 leading-relaxed">
                <p>
                  Established in <strong className="text-gray-900 dark:text-white/90">2018</strong>, <strong className="text-gray-900 dark:text-white/90">Swastik Metal Industries</strong> has
                  rapidly evolved into a cornerstone of the global stainless steel market. Under the visionary leadership of{" "}
                  <strong className="text-gray-900 dark:text-white/90">Mr. Ravi Patel</strong>, who brings over{" "}
                  <strong className="text-[#E85D26]">40 years</strong> of profound industry expertise, we have built a reputation for unyielding reliability and excellence.
                </p>
                <p>
                  We specialize as a premier stockist, distributor, and exporter of high-grade stainless steel and exotic alloys. From comprehensive infrastructure projects to specialized manufacturing needs, we provide a vast inventory that includes:
                </p>
                <ul className="space-y-3 text-lg md:text-xl">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#E85D26] shrink-0" />
                    <span><strong className="text-gray-900 dark:text-white/90">Stainless Steel:</strong> Sheets, Plates, Coils, Strips, Pipes, Tubes, and Fittings.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#E85D26] shrink-0" />
                    <span><strong className="text-gray-900 dark:text-white/90">Diverse Grades:</strong> Complete 200, 300, and 400 series, including Duplex and Super Duplex.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#E85D26] shrink-0" />
                    <span><strong className="text-gray-900 dark:text-white/90">Specialty Alloys:</strong> High-nickel grades, including Hastelloy, Inconel, Incoloy, and Monel.</span>
                  </li>
                </ul>
                <p className="border-l-4 border-[#E85D26] pl-5 italic text-gray-700 dark:text-white/55">
                  At Swastik Metal Industries, we don&apos;t just supply metal — we build long-term partnerships through quality assurance, competitive pricing, and global logistics excellence.
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {HIGHLIGHTS.map((h, i) => {
                  const Icon = h.icon;
                  return (
                    <motion.div
                      key={h.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={storyInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                      className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02] hover:border-[#E85D26]/30 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#E85D26]/10 border border-[#E85D26]/20 shrink-0">
                        <Icon size={17} className="text-[#E85D26]" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-base font-bold text-gray-800 dark:text-white/85">{h.label}</p>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-white/40 leading-snug">{h.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Mission / Vision cards */}
            <div className="space-y-6">
              <div className="relative rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] p-8 md:p-10">
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#9B1B1B]/15 border border-[#9B1B1B]/25">
                    <Target size={22} className="text-[#9B1B1B]" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
                </div>
                <p className="text-lg text-gray-600 dark:text-white/55 leading-relaxed">{COMPANY.mission}</p>
              </div>

              <div className="relative rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] p-8 md:p-10">
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#E85D26]/15 border border-[#E85D26]/25">
                    <Eye size={22} className="text-[#E85D26]" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
                </div>
                <p className="text-lg text-gray-600 dark:text-white/55 leading-relaxed">{COMPANY.vision}</p>
              </div>

              {/* Stats strip */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: `${COMPANY.stats.years}+`, label: "Years" },
                  { value: `${COMPANY.stats.products}+`, label: "Products" },
                  { value: `${COMPANY.stats.clients}+`, label: "Clients" },
                ].map((s) => (
                  <div key={s.label} className="text-center py-5 rounded-xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]">
                    <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">{s.value}</div>
                    <div className="text-sm font-semibold text-gray-400 dark:text-white/35 uppercase tracking-wider mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us / Strengths */}
      <section className="relative bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a] py-24 md:py-36 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#E85D26]/[0.04] blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            ref={strengthRef}
            initial={{ opacity: 0, y: 28 }}
            animate={strengthInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-xs font-semibold uppercase tracking-[0.12em] mb-5">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              What Makes Us{" "}
              <span className="bg-gradient-to-r from-[#E85D26] to-[#ff8a50] bg-clip-text text-transparent">
                Different
              </span>
            </h2>
            <p className="mt-5 text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
              We don&apos;t just supply metals — we deliver reliability, precision, and peace of mind with every order.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STRENGTHS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={strengthInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative p-7 rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm hover:border-[#E85D26]/40 hover:bg-white/[0.05] transition-all duration-500"
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl mb-6 bg-gradient-to-br from-[#E85D26]/20 to-[#9B1B1B]/10 border border-[#E85D26]/20 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={26} className="text-[#E85D26]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-base text-white/45 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 dark:bg-[#070707] py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={valuesRef}
            initial={{ opacity: 0, y: 28 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-xs font-semibold uppercase tracking-[0.12em] mb-5">
              What Drives Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              Our Core{" "}
              <span className="bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="mt-5 text-lg md:text-xl text-gray-500 dark:text-white/45 max-w-2xl mx-auto">
              The principles that guide every decision we make and every product we deliver.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY.values.map((value, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={cn(
                    "group relative flex flex-col p-7 rounded-2xl",
                    "border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0e0e]",
                    "hover:border-[#E85D26]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  )}
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 bg-gradient-to-br from-[#E85D26]/15 to-[#9B1B1B]/10 border border-[#E85D26]/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} className="text-[#E85D26]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white/90 mb-3">{value.title}</h3>
                  <p className="text-base text-gray-500 dark:text-white/45 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white dark:bg-[#080808] py-24 md:py-36">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={timelineRef}
            initial={{ opacity: 0, y: 28 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 text-[#E85D26] text-xs font-semibold uppercase tracking-[0.12em] mb-5">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              Key{" "}
              <span className="bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] bg-clip-text text-transparent">
                Milestones
              </span>
            </h2>
            <p className="mt-5 text-lg md:text-xl text-gray-500 dark:text-white/45 max-w-xl mx-auto">
              From a humble beginning to an industry-leading metal supplier.
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#E85D26]/40 via-[#9B1B1B]/25 to-transparent" />

            <div className="space-y-10">
              {COMPANY.milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={cn(
                    "relative flex items-start gap-4 md:gap-8",
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-[#E85D26] to-[#9B1B1B] border-[3px] border-white dark:border-[#080808] z-10 shadow-lg shadow-[#E85D26]/20" />

                  {/* Content */}
                  <div className={cn(
                    "ml-14 md:ml-0 md:w-[44%] p-6 md:p-7 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e] hover:border-[#E85D26]/20 hover:shadow-lg transition-all duration-300",
                    i % 2 === 0 ? "md:text-right" : "md:text-left"
                  )}>
                    <span className="inline-block text-sm font-black text-[#E85D26] uppercase tracking-wider mb-2">{milestone.year}</span>
                    <h3 className="text-base md:text-lg font-bold text-gray-800 dark:text-white/90 mb-2">{milestone.title}</h3>
                    <p className="text-sm md:text-base text-gray-500 dark:text-white/45 leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
