"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Layers, Award, Truck, Target, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

function Highlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn("font-black bg-gradient-to-r from-orange-500 via-red-500 to-red-700 bg-clip-text text-transparent", className)}
      style={{ WebkitTextFillColor: "transparent" }}
    >
      {children}
    </span>
  );
}

interface HighlightItem { icon: React.ElementType; title: string; description: string; }

function HighlightCard({ item, delay = 0 }: { item: HighlightItem; delay?: number }) {
  const Icon = item.icon;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex gap-4 p-4 rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:bg-gray-50 dark:hover:bg-white/[0.04] hover:border-orange-500/20 transition-all duration-300"
    >
      <div className="shrink-0 flex items-center justify-center size-10 rounded-xl bg-orange-500/10 border border-orange-500/20 group-hover:bg-orange-500/20 group-hover:border-orange-500/40 transition-all duration-300">
        <Icon className="size-5 text-orange-400" strokeWidth={1.8} />
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900 dark:text-white mb-0.5">{item.title}</p>
        <p className="text-xs text-gray-500 dark:text-zinc-500 leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}

function TiltCard({ children, className, intensity = 10 }: { children: React.ReactNode; className?: string; intensity?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setTilt({
      x: -((e.clientY - centerY) / (rect.height / 2)) * intensity,
      y: ((e.clientX - centerX) / (rect.width / 2)) * intensity,
    });
  }, [intensity]);

  return (
    <div style={{ perspective: "1200px" }} className={cn("w-full", className)}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setIsHovered(false); }}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, scale: isHovered ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full rounded-3xl overflow-hidden"
      >
        {children}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${50 - tilt.x * 2}%, rgba(255,255,255,0.07) 0%, transparent 60%)` }}
        />
      </motion.div>
    </div>
  );
}

function MetallicPipe({ className }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 60 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn("pointer-events-none", className)}
      animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
      <defs>
        <linearGradient id="pipe-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#374151" /><stop offset="30%" stopColor="#9ca3af" /><stop offset="50%" stopColor="#e5e7eb" /><stop offset="70%" stopColor="#9ca3af" /><stop offset="100%" stopColor="#374151" /></linearGradient>
        <linearGradient id="pipe-cap" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#1f2937" /><stop offset="50%" stopColor="#6b7280" /><stop offset="100%" stopColor="#1f2937" /></linearGradient>
      </defs>
      <rect x="15" y="20" width="30" height="160" rx="15" fill="url(#pipe-grad)" />
      <ellipse cx="30" cy="20" rx="20" ry="8" fill="url(#pipe-cap)" />
      <ellipse cx="30" cy="180" rx="20" ry="8" fill="url(#pipe-cap)" />
      <rect x="22" y="28" width="6" height="144" rx="3" fill="rgba(255,255,255,0.15)" />
    </motion.svg>
  );
}

const highlights: HighlightItem[] = [
  { icon: ShieldCheck, title: "Quality Assurance", description: "ISO 9001:2015 & CE certified processes ensuring every product meets global standards." },
  { icon: Layers, title: "Wide Product Range", description: "Stainless, carbon, alloy & mild steel in IBR and non-IBR varieties for any application." },
  { icon: Award, title: "Industry Expertise", description: "9+ years serving petrochemicals, nuclear power, foods, fertilizers & more." },
  { icon: Truck, title: "Timely Delivery", description: "Reliable pan-India logistics network ensuring your materials arrive on schedule." },
];

export default function AboutSection() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftInView = useInView(leftRef, { once: true, margin: "-80px" });
  const rightInView = useInView(rightRef, { once: true, margin: "-80px" });

  const stagger = {
    container: { hidden: {}, show: { transition: { staggerChildren: 0.12 } } },
    item: { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } } },
  };

  return (
    <section id="about" className="relative bg-gray-50 dark:bg-zinc-950 py-24 lg:py-32 overflow-hidden">
      {/* Dot pattern — more subtle in light mode */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(249,115,22,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column */}
          <motion.div ref={leftRef} variants={stagger.container} initial="hidden" animate={leftInView ? "show" : "hidden"} className="flex flex-col gap-6">
            <motion.div variants={stagger.item}>
              <Badge className="px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-widest">About Us</Badge>
            </motion.div>
            <motion.h2 variants={stagger.item} className="text-4xl sm:text-5xl lg:text-[3.2rem] font-black leading-[1.05] tracking-tight text-gray-900 dark:text-white">
              Building Trust Through <br className="hidden sm:block" /><Highlight>Quality Metals</Highlight>
            </motion.h2>
            <motion.p variants={stagger.item} className="text-gray-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
              Established in 2017, Swastik Metal Industries has emerged as a trusted leader among metal stockists and suppliers. Located in Ramnagar, Coimbatore, we are dedicated to delivering high-quality materials that power critical industries — from foods and beverages to petrochemicals and nuclear power plants — with unwavering consistency and precision.
            </motion.p>
            <motion.div variants={stagger.item} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {highlights.map((item, i) => <HighlightCard key={item.title} item={item} delay={0.1 * i} />)}
            </motion.div>
            <motion.div variants={stagger.item} className="pt-2">
              <motion.a href="#products" className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors group" whileHover={{ x: 4 }}>
                Explore our product catalogue
                <svg className="size-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column — TiltCard */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 60 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <MetallicPipe className="absolute -left-4 top-8 h-36 opacity-30 lg:opacity-50" />
            <MetallicPipe className="absolute -right-4 bottom-8 h-28 opacity-20 lg:opacity-40" />
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: "radial-gradient(ellipse 60% 60% at 50% 40%, rgba(249,115,22,0.12) 0%, transparent 70%)", filter: "blur(24px)" }}
            />

            <TiltCard intensity={8} className="w-full max-w-sm lg:max-w-none">
              {/* Card shell — white in light mode, dark gradient in dark mode */}
              <div className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-[#18181b]">
                {/* Dark-mode-only gradient overlay */}
                <div className="absolute inset-0 hidden dark:block" style={{ background: "linear-gradient(145deg, #18181b 0%, #0f0f10 50%, #1a0a00 100%)" }} />

                {/* Dot texture — subtle in light, more visible in dark */}
                <div
                  className="absolute inset-0 opacity-5 dark:opacity-10"
                  style={{ backgroundImage: "radial-gradient(circle, rgba(249,115,22,0.4) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
                />
                {/* Orange radial glow — subtle in light mode */}
                <div
                  className="absolute inset-0 opacity-50 dark:opacity-100"
                  style={{ background: "radial-gradient(ellipse 80% 60% at 30% 20%, rgba(249,115,22,0.15) 0%, transparent 60%)" }}
                />

                {/* Industrial image at the top of the card */}
                <div className="relative w-full h-48 overflow-hidden rounded-t-3xl z-10">
                  <Image
                    src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80"
                    alt="Industrial metal facility"
                    fill
                    className="object-cover"
                  />
                  {/* Fade to card background */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#18181b] to-transparent" />
                </div>

                <div className="relative z-10 p-8 lg:p-10">
                  <div className="mb-8 pb-8 border-b border-gray-200 dark:border-white/10">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={rightInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                    >
                      <p
                        className="text-[5rem] lg:text-[6rem] font-black leading-none tracking-tighter"
                        style={{ background: "linear-gradient(135deg, #f97316, #ef4444, #dc2626)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                      >
                        9+
                      </p>
                      <p className="text-lg font-bold text-gray-700 dark:text-zinc-300 mt-1">Years of Excellence</p>
                      <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">Established 2017 · Coimbatore, India</p>
                    </motion.div>
                  </div>

                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 16 }}
                    animate={rightInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.45 }}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="size-7 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                        <Target className="size-3.5 text-orange-400" strokeWidth={2} />
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Our Mission</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed pl-[2.375rem]">
                      To be the most reliable metal supply partner in India by delivering certified-quality materials with absolute precision and speed.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={rightInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="size-7 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                        <Eye className="size-3.5 text-red-400" strokeWidth={2} />
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Our Vision</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed pl-[2.375rem]">
                      To expand our reach globally while maintaining the trusted craftsmanship and quality assurance that defines Swastik Metal Industries.
                    </p>
                  </motion.div>

                  <motion.div
                    className="flex gap-2 mt-8 pt-6 border-t border-gray-200 dark:border-white/10"
                    initial={{ opacity: 0 }}
                    animate={rightInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.75 }}
                  >
                    {["ISO 9001:2015", "CE Certified", "IBR Approved"].map((cert) => (
                      <span key={cert} className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold text-orange-400 dark:text-orange-300 border border-orange-500/25 bg-orange-500/10 uppercase tracking-wide">{cert}</span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-white/10 to-transparent" />
    </section>
  );
}
