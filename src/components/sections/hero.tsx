"use client";

import React, { useState, useEffect, useCallback, useRef, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, MessageSquare } from "lucide-react";

interface HeroSlide {
  background: string;
  objectPosition?: string;
  tagline: string;
  products: { image: string; label: string }[];
}

const SLIDES: HeroSlide[] = [
  {
    background: "/images/hero/slide-1-desktop.jpg?v=3",
    tagline: "India\u2019s most reliable stockist and supplier of stainless steel",
    products: [
      { image: "/images/products/sheet-plate.jpg", label: "Sheets & Coils" },
      { image: "/images/products/pipe-tubes.jpg", label: "Pipes & Tubes" },
      { image: "/images/products/flanges.jpg", label: "Flanges" },
      { image: "/images/products/valves.jpg", label: "Valves & Fittings" },
    ],
  },
  {
    background: "/images/hero/slide-2-desktop.jpg?v=3",
    objectPosition: "top",
    tagline: "Premium quality pipes, flanges, fittings & valves for every industry",
    products: [
      { image: "/images/products/buttweld-fittings.jpg", label: "Buttweld Fittings" },
      { image: "/images/products/bars.jpg", label: "Bars & Rods" },
      { image: "/images/products/ferrule-fittings.jpg", label: "Ferrule Fittings" },
      { image: "/images/products/gaskets.jpg", label: "Gaskets" },
    ],
  },
  {
    background: "/images/hero/slide-3-desktop.jpg?v=2",
    tagline: "ISO 9001:2015 certified \u2014 delivering excellence since 2017",
    products: [
      { image: "/images/products/pipe-tubes.jpg", label: "Pipes & Tubes" },
      { image: "/images/products/sheet-plate.jpg", label: "Sheets & Plates" },
      { image: "/images/products/flanges.jpg", label: "Flanges" },
      { image: "/images/products/valves.jpg", label: "Valves" },
    ],
  },
  {
    background: "/images/hero/slide-4-desktop.jpg",
    tagline: "Bulk supply of SS coils, sheets & plates for large-scale projects",
    products: [
      { image: "/images/products/steel-coils.jpg", label: "SS Coils" },
      { image: "/images/products/sheet-plate.jpg", label: "Sheets & Plates" },
      { image: "/images/products/screwed-fittings.jpg", label: "Socket Weld Fittings" },
      { image: "/images/products/railings-turnkey-projects.jpg", label: "Railings" },
    ],
  },
  {
    background: "/images/hero/slide-5-desktop.jpg",
    tagline: "Trusted by India\u2019s leading industries for critical metal supply",
    products: [
      { image: "/images/products/flanges.jpg", label: "Flanges" },
      { image: "/images/products/buttweld-fittings.jpg", label: "Fittings" },
      { image: "/images/products/valves.jpg", label: "Valves" },
      { image: "/images/products/pipe-tubes.jpg", label: "Pipes & Tubes" },
    ],
  },
];

const DURATION = 5000; // Faster: 5s instead of 6s

/* ─── Optimized: CSS-only word animation (no filter: blur) ────────────────── */

const wordVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const AnimatedWords = memo(function AnimatedWords({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block mr-[0.28em] will-change-transform"
          variants={wordVariants}
          initial="hidden"
          animate="visible"
          custom={i}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
});

/* ─── Optimized: No infinite float animation, GPU-accelerated ─────────────── */

const FloatingProduct = memo(function FloatingProduct({
  image,
  label,
  delay,
  index,
}: {
  image: string;
  label: string;
  delay: number;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col items-center gap-2 will-change-transform ${index >= 3 ? "hidden sm:flex" : ""}`}
    >
      <div className="relative w-[22vw] h-[22vw] sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 xl:w-48 xl:h-48 rounded-full overflow-hidden border-[3px] border-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] bg-white group hover:scale-110 hover:border-[#E85D26]/50 transition-transform duration-500 cursor-pointer">
        <Image
          src={image}
          alt={label}
          fill
          className={`${image.includes("gate-valve") ? "object-contain p-3" : image.includes("valves.jpg") ? "object-contain" : "object-cover"} group-hover:scale-110 transition-transform duration-700`}
          sizes="(max-width: 640px) 22vw, (max-width: 768px) 112px, (max-width: 1024px) 144px, 192px"
        />
      </div>
      <span className="text-white/70 text-[11px] sm:text-xs font-medium text-center drop-shadow-lg hidden sm:block tracking-wide">
        {label}
      </span>
    </motion.div>
  );
});

/* ─── Slide progress bar (memoized) ───────────────────────────────────────── */

const SlideProgress = memo(function SlideProgress({
  active,
  total,
  duration,
  onSelect,
}: {
  active: number;
  total: number;
  duration: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="group relative h-8 flex items-center"
          aria-label={`Slide ${i + 1}`}
        >
          <div className="relative h-[3px] w-8 sm:w-12 rounded-full overflow-hidden bg-white/15">
            {i === active && (
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#E85D26] to-[#F07B3F] will-change-transform"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: duration / 1000, ease: "linear" }}
                key={`progress-${active}`}
              />
            )}
            {i < active && <div className="absolute inset-0 bg-white/40 rounded-full" />}
          </div>
        </button>
      ))}
    </div>
  );
});

/* ─── Background slide transition variants ────────────────────────────────── */

// Use "sync" crossfade instead of "wait" — both images overlap for smooth transition
const bgVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  exit: { opacity: 0, transition: { duration: 0.6, ease: "easeIn" as const } },
};

const contentVariants = {
  enter: { opacity: 0, y: 20 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
};

/* ─── Main Hero Component ─────────────────────────────────────────────────── */

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);
  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, DURATION);
    return () => clearInterval(timer);
  }, [current, paused, next]);

  // Touch/swipe handling with proper threshold
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);
  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      const dy = touchStartY.current - e.changedTouches[0].clientY;
      // Only trigger if horizontal swipe is dominant and > 40px
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        dx > 0 ? next() : prev();
      }
    },
    [next, prev]
  );

  const slide = SLIDES[current];
  // Preload next slide image
  const nextSlide = SLIDES[(current + 1) % SLIDES.length];

  return (
    <section
      id="home"
      className="relative min-h-[85vh] md:min-h-screen flex flex-col bg-zinc-950 overflow-hidden touch-pan-y"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background — crossfade mode (not "wait") for instant transitions */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 z-0 will-change-[opacity]"
        >
          <Image
            src={slide.background}
            alt="Industrial steel manufacturing"
            fill
            className="object-cover"
            style={{ objectPosition: slide.objectPosition || "center" }}
            priority={current <= 1}
            sizes="100vw"
            quality={75}
          />
        </motion.div>
      </AnimatePresence>

      {/* Preload next slide */}
      <link rel="preload" as="image" href={nextSlide.background} />

      {/* Overlays — simplified: clean dark overlay, no bottom fade-to-white */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
      </div>

      {/* Floating Glow — hidden on mobile for performance */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden hidden md:block">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#E85D26]/[0.06] blur-[120px]" />
        <div className="absolute -bottom-48 -right-48 w-[500px] h-[500px] rounded-full bg-[#9B1B1B]/[0.05] blur-[150px]" />
      </div>

      {/* Decorative Side Line — desktop only */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 z-[3] pointer-events-none">
        <div className="flex flex-col items-center gap-3">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#E85D26]/40 to-transparent" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#E85D26] animate-pulse" />
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col flex-1 items-center justify-center px-4 sm:px-6 pt-40 md:pt-48 pb-20">
        {/* Company Badge */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`badge-${current}`}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/10 backdrop-blur-md text-[#E85D26] text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E85D26] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E85D26]" />
              </span>
              Swastik Metal Industries
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Floating Products */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`products-${current}`}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-10 px-2 mb-8 md:mb-12"
          >
            {slide.products.map((product, i) => (
              <FloatingProduct
                key={product.label}
                image={product.image}
                label={product.label}
                delay={0.1 + i * 0.08}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence mode="popLayout">
          <motion.h1
            key={`tagline-${current}`}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="mb-4 text-center"
          >
            <AnimatedWords
              text={slide.tagline}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.5rem] font-black leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            />
          </motion.h1>
        </AnimatePresence>

        {/* Stats — no motion, just CSS fade */}
        <p className="text-white/50 text-sm sm:text-base tracking-wide mb-10 text-center animate-[fadeIn_0.6s_ease_0.8s_both]">
          ISO 9001:2015 Certified &bull; 500+ Products &bull; Pan-India Delivery
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-[fadeIn_0.7s_ease_0.9s_both]">
          <Link
            href="/products"
            className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-lg text-sm font-bold text-white overflow-hidden bg-gradient-to-r from-[#E85D26] to-[#9B1B1B] shadow-[0_8px_32px_rgba(232,93,38,0.35)] hover:shadow-[0_12px_48px_rgba(232,93,38,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative flex items-center gap-2">
              Explore Products
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
            </span>
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-9 py-4 rounded-lg text-sm font-bold text-white/90 border border-white/15 bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.08] hover:border-white/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <MessageSquare className="size-4" strokeWidth={2} /> Get a Quote
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 pb-8 bg-gradient-to-t from-black via-black/95 to-transparent">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5 mx-8" />
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={prev}
            className="group flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md text-white/50 hover:text-white hover:border-white/20 hover:bg-white/[0.08] active:scale-95 transition-all duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <SlideProgress active={current} total={SLIDES.length} duration={DURATION} onSelect={setCurrent} />
          <button
            onClick={next}
            className="group flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md text-white/50 hover:text-white hover:border-white/20 hover:bg-white/[0.08] active:scale-95 transition-all duration-200"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
