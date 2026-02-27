"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Spotlight } from "@/components/ui/spotlight";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  charStyle?: React.CSSProperties;
}

const SplitText = React.forwardRef<HTMLSpanElement, SplitTextProps>(
  function SplitText({ text, className, charClassName, charStyle }, ref) {
    return (
      <span ref={ref} className={className} aria-label={text}>
        {text.split("").map((char, i) => (
          <span
            key={i}
            className={cn("inline-block", charClassName)}
            data-char
            style={{ willChange: "transform, opacity", ...charStyle }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    );
  }
);
SplitText.displayName = "SplitText";

function AnimatedCounter({ to, suffix = "", duration = 2.2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started || !ref.current) return;
    setStarted(true);
    const node = ref.current;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        node.textContent = `${Math.round(value)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, started, to, duration, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

function FloatingShape({ size = 80, x, y, delay = 0, duration = 8, shape = "circle" }: {
  size?: number; x: number; y: number; delay?: number; duration?: number; shape?: "circle" | "ring" | "pill";
}) {
  const baseClass =
    shape === "ring"
      ? "rounded-full border-2 border-orange-500/20 bg-transparent"
      : shape === "pill"
        ? "rounded-full bg-gradient-to-br from-white/5 to-white/[0.02]"
        : "rounded-full bg-gradient-to-br from-orange-500/10 to-red-700/5";

  return (
    <motion.div
      className={cn("absolute pointer-events-none", baseClass)}
      style={{ width: size, height: shape === "pill" ? size * 0.3 : size, left: `${x}%`, top: `${y}%`, filter: "blur(0.5px)" }}
      animate={{ y: [0, -24, 0], x: [0, 8, 0], rotate: shape === "pill" ? [0, 15, 0] : [0, 360], scale: [1, 1.05, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut", rotate: { duration: duration * 4, repeat: Infinity, ease: "linear" } }}
    />
  );
}

function TextGenerateEffect({ text, className, delay = 1.4 }: { text: string; className?: string; delay?: number }) {
  return (
    <p className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.3em]"
          initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.5, delay: delay + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

function MovingBorderButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-gray-900 dark:text-white font-semibold text-sm overflow-hidden group"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      <span className="absolute inset-0 rounded-full p-px">
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ background: "conic-gradient(from 0deg, transparent 0deg, #f97316 60deg, #ef4444 120deg, transparent 180deg)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <span className="absolute inset-px rounded-full bg-white dark:bg-zinc-950" />
      </span>
      <span className="absolute inset-0 rounded-full border border-gray-300 dark:border-white/20 group-hover:border-orange-500/60 transition-colors duration-300" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

function BackgroundBeams() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg className="absolute w-full h-full opacity-10 dark:opacity-30" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="rg1" cx="20%" cy="30%" r="60%"><stop offset="0%" stopColor="#f97316" stopOpacity="0.15" /><stop offset="100%" stopColor="transparent" stopOpacity="0" /></radialGradient>
          <radialGradient id="rg2" cx="80%" cy="70%" r="50%"><stop offset="0%" stopColor="#ef4444" stopOpacity="0.1" /><stop offset="100%" stopColor="transparent" stopOpacity="0" /></radialGradient>
          <linearGradient id="bl1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f97316" stopOpacity="0" /><stop offset="50%" stopColor="#f97316" stopOpacity="0.4" /><stop offset="100%" stopColor="#f97316" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#rg1)" />
        <rect width="100%" height="100%" fill="url(#rg2)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={-200 + i * 150} y1="0" x2={400 + i * 150} y2="900" stroke="url(#bl1)" strokeWidth="1" strokeOpacity={0.15 + (i % 3) * 0.05} />
        ))}
      </svg>
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
    </div>
  );
}

export default function HeroSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const line1Chars = line1Ref.current?.querySelectorAll("[data-char]");
    const line2Chars = line2Ref.current?.querySelectorAll("[data-char]");
    if (!line1Chars || !line2Chars) return;

    gsap.timeline({ delay: 0.2 })
      .from(Array.from(line1Chars), {
        y: 100, opacity: 0, rotationX: -90, transformOrigin: "50% 100%",
        stagger: 0.022, duration: 0.8, ease: "back.out(1.7)",
      })
      .from(Array.from(line2Chars), {
        y: 100, opacity: 0, rotationX: -90, transformOrigin: "50% 100%",
        stagger: 0.022, duration: 0.8, ease: "back.out(1.7)",
      }, "-=0.55");
  }, { scope: headingRef });

  const stats = [
    { value: 9, suffix: "+", label: "Years Experience" },
    { value: 500, suffix: "+", label: "Products" },
    { value: 1000, suffix: "+", label: "Clients Served" },
    { value: 28, suffix: "", label: "States · Pan India" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-gray-100 dark:bg-zinc-950 overflow-hidden">
      {/* Background video — industrial/welding ambiance */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.35] dark:opacity-[0.4]"
          poster="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80"
        >
          <source
            src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>
        {/* Soft gradient to keep text readable — mostly transparent in center */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-100/40 via-transparent to-gray-100/60 dark:from-zinc-950/50 dark:via-transparent dark:to-zinc-950/70" />
      </div>

      <BackgroundBeams />
      <div className="absolute inset-0 dark:block hidden pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 40%, rgba(0,0,0,0.5) 100%)" }} />
      <div className="absolute inset-0 z-10 opacity-30 dark:opacity-100">
        <Spotlight className="w-full h-full" fill="rgba(249,115,22,0.6)" />
      </div>

      {/* Floating shapes — subtle in light mode */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-30 dark:opacity-100" aria-hidden="true">
        <FloatingShape shape="ring" size={220} x={-6} y={10} delay={0} duration={9} />
        <FloatingShape shape="ring" size={140} x={85} y={5} delay={1.5} duration={11} />
        <FloatingShape shape="circle" size={60} x={8} y={55} delay={2} duration={7} />
        <FloatingShape shape="circle" size={40} x={90} y={60} delay={0.5} duration={8} />
        <FloatingShape shape="pill" size={180} x={70} y={20} delay={3} duration={10} />
        <FloatingShape shape="pill" size={120} x={15} y={78} delay={1} duration={12} />
        <FloatingShape shape="ring" size={300} x={60} y={50} delay={4} duration={15} />
        <div className="absolute rounded-full" style={{ width: 600, height: 600, left: "-15%", top: "-20%", background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute rounded-full" style={{ width: 500, height: 500, right: "-10%", bottom: "0%", background: "radial-gradient(circle, rgba(239,68,68,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />
      </div>

      <div className="relative z-20 flex flex-col flex-1 items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400 text-xs font-semibold uppercase tracking-widest">
            <span className="size-1.5 rounded-full bg-orange-400 animate-pulse" />
            ISO 9001:2015 Certified · CE Certified
          </span>
        </motion.div>

        <div ref={headingRef} className="text-center mb-6" style={{ perspective: "1000px" }}>
          <div className="overflow-hidden mb-1">
            <SplitText
              ref={line1Ref}
              text="Precision Metals."
              className="block text-[clamp(3rem,9vw,7.5rem)] font-black leading-[0.9] tracking-tight text-gray-900 dark:text-white"
            />
          </div>
          <div className="overflow-hidden">
            <SplitText
              ref={line2Ref}
              text="Industrial Strength."
              className="block text-[clamp(3rem,9vw,7.5rem)] font-black leading-[0.9] tracking-tight"
              charClassName="bg-gradient-to-r from-orange-500 via-red-500 to-red-700 bg-clip-text text-transparent"
              charStyle={{ WebkitTextFillColor: "transparent" }}
            />
          </div>
        </div>

        <div className="max-w-2xl text-center mb-10">
          <TextGenerateEffect
            text="Premium stockists and suppliers of stainless steel, carbon steel & alloy metals serving industries across India since 2017."
            className="text-[clamp(0.95rem,2vw,1.15rem)] text-gray-600 dark:text-zinc-400 leading-relaxed font-medium"
            delay={1.4}
          />
        </div>

        <motion.div className="flex flex-col sm:flex-row items-center gap-4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 2.0 }}>
          <motion.a
            href="#products"
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold text-white overflow-hidden shadow-lg shadow-orange-600/25"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 60px -10px rgba(249,115,22,0.5)" }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #dc2626 100%)" }} />
            <span className="relative z-10 flex items-center gap-2.5">
              Explore Products
              <ArrowRight className="size-4" strokeWidth={2.5} />
            </span>
          </motion.a>
          <MovingBorderButton onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            <MessageSquare className="size-4" strokeWidth={2} />
            Get a Quote
          </MovingBorderButton>
        </motion.div>

        <motion.p
          className="mt-8 text-xs text-gray-400 dark:text-zinc-600 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          Trusted by industries across India — Foods · Chemicals · Power · Petrochemicals
        </motion.p>
      </div>

      {/* Stats bar */}
      <motion.div className="relative z-20 w-full" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.2 }}>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 dark:via-white/10 to-transparent" />
        <div className="w-full bg-gray-50/90 dark:bg-black/50 backdrop-blur-md">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.4 + i * 0.1 }}
                className={cn(
                  "flex flex-col items-center gap-1 px-6 py-5",
                  i < 3 && "border-r border-gray-200 dark:border-white/[0.06]",
                  i < 2 && "border-b border-gray-200 dark:border-white/[0.06] lg:border-b-0"
                )}
              >
                <span className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} duration={2.2} />
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-500 dark:text-zinc-500 uppercase tracking-[0.15em] text-center">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-[8.5rem] sm:bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.8 }}
      >
        <span className="text-[10px] text-gray-400 dark:text-zinc-600 uppercase tracking-[0.2em] font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="size-5 text-gray-400 dark:text-zinc-600" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
