"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Building,
  Clock,
  ChevronDown,
  MessageCircle,
  Send,
  ArrowRight,
  Globe,
  Package,
  Sparkles,
  Zap,
  ChevronRight,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer: string;
}

/* ─── Animated Counter Hook ────────────────────────────────────────────────── */

function useCounter(end: number, duration = 2000, delay = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0;
      const step = end / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }, delay);
    return () => clearTimeout(timeout);
  }, [end, duration, delay]);
  return count;
}

/* ─── Orbiting Ring ───────────────────────────────────────────────────────── */

function OrbitRing({ radius, duration, dotCount, color, reverse = false }: {
  radius: number; duration: number; dotCount: number; color: string; reverse?: boolean;
}) {
  return (
    <motion.div
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0"
      style={{ width: radius * 2, height: radius * 2, left: `calc(50% - ${radius}px)`, top: `calc(50% - ${radius}px)` }}
    >
      {Array.from({ length: dotCount }).map((_, i) => {
        const angle = (360 / dotCount) * i;
        const rad = (angle * Math.PI) / 180;
        const x = radius + radius * Math.cos(rad) - 3;
        const y = radius + radius * Math.sin(rad) - 3;
        return (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: x,
              top: y,
              backgroundColor: color,
              opacity: 0.15 + (i / dotCount) * 0.6,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        );
      })}
      {/* Main glowing dot */}
      <div
        className="absolute w-3 h-3 rounded-full"
        style={{
          left: radius + radius - 6,
          top: radius - 6,
          backgroundColor: color,
          boxShadow: `0 0 20px ${color}, 0 0 40px ${color}40`,
        }}
      />
    </motion.div>
  );
}

/* ─── Magnetic Button ─────────────────────────────────────────────────────── */

function MagneticButton({ children, href, className }: {
  children: React.ReactNode; href: string; className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  function handleMouse(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.3);
    y.set((e.clientY - cy) * 0.3);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}

/* ─── Typing Text Effect ──────────────────────────────────────────────────── */

function TypingText({ texts, className }: { texts: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];
    let timeout: NodeJS.Timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, texts]);

  return (
    <span className={className}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[3px] h-[1em] bg-[#E85D26] ml-1 align-middle"
      />
    </span>
  );
}

/* ─── Particle Field ──────────────────────────────────────────────────────── */

function ParticleField() {
  const particles = useRef(
    Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#E85D26]"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: [0, -200, 0],
            x: [0, Math.sin(i) * 50, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── CRAZY Contact Hero ──────────────────────────────────────────────────── */

function ContactHero() {
  const containerRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  // Parallax transforms
  const orbX = useTransform(smoothX, [0, 1], [-30, 30]);
  const orbY = useTransform(smoothY, [0, 1], [-30, 30]);
  const gridX = useTransform(smoothX, [0, 1], [-10, 10]);
  const gridY = useTransform(smoothY, [0, 1], [-10, 10]);

  const yearsCount = useCounter(40, 2000, 800);
  const productsCount = useCounter(1000, 2500, 1000);
  const statesCount = useCounter(28, 1500, 1200);

  function handleMouseMove(e: React.MouseEvent) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  const headlineWords = ["Let's", "Build", "Something", "Together"];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#060606] pt-24 pb-16 md:pt-28 md:pb-20 min-h-[80vh] flex items-center"
    >
      {/* ── Animated grid that reacts to mouse ── */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: gridX, y: gridY }}>
        <div
          className="absolute inset-[-50px] opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(232,93,38,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(232,93,38,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#060606_70%)]" />
      </motion.div>

      {/* ── Particle field ── */}
      <ParticleField />

      {/* ── Mouse-reactive glowing orbs ── */}
      <motion.div style={{ x: orbX, y: orbY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#E85D26]/[0.06] blur-[140px]" />
        <div className="absolute bottom-[5%] left-[5%] w-[350px] h-[350px] rounded-full bg-[#9B1B1B]/[0.07] blur-[120px]" />
      </motion.div>

      {/* ── Orbiting rings (right side) ── */}
      <div className="absolute right-[2%] top-1/2 -translate-y-1/2 w-[360px] h-[360px] hidden lg:block opacity-50">
        <OrbitRing radius={180} duration={30} dotCount={16} color="#E85D26" />
        <OrbitRing radius={135} duration={22} dotCount={12} color="#FF7A45" reverse />
        <OrbitRing radius={90} duration={16} dotCount={8} color="#9B1B1B" />
        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[#E85D26]/[0.12] blur-[40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#E85D26]/25 blur-lg" />
      </div>

      {/* ── Horizontal light streak ── */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: "200%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
        className="absolute top-[40%] left-0 w-[30%] h-px bg-gradient-to-r from-transparent via-[#E85D26]/60 to-transparent pointer-events-none"
      />
      <motion.div
        initial={{ x: "200%", opacity: 0 }}
        animate={{ x: "-100%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 7, ease: "easeInOut", delay: 3 }}
        className="absolute top-[65%] left-0 w-[20%] h-px bg-gradient-to-r from-transparent via-[#FF7A45]/40 to-transparent pointer-events-none"
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Breadcrumbs
          items={[{ label: "Contact" }]}
          className="[&_a]:text-white/30 [&_span]:text-white/50 [&_svg]:text-white/20 mb-6"
        />

        {/* Badge with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          className="mb-5"
        >
          <span className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/[0.06] backdrop-blur-md">
            <span className="absolute inset-0 rounded-full bg-[#E85D26]/[0.05] animate-pulse" />
            <Zap size={12} className="text-[#E85D26] relative z-10" />
            <span className="text-[10px] font-bold text-[#E85D26] uppercase tracking-[0.15em] relative z-10">
              Respond in 24 Hours
            </span>
          </span>
        </motion.div>

        {/* ── Headline with per-word stagger ── */}
        <h1 className="mb-3">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 40, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.12,
                type: "spring",
                stiffness: 100,
              }}
              className={cn(
                "inline-block mr-3 md:mr-4 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[0.95]",
                word === "Something"
                  ? "bg-gradient-to-r from-[#E85D26] via-[#FF7A45] to-[#E85D26] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_ease-in-out_infinite]"
                  : "text-white"
              )}
              style={word === "Something" ? { WebkitBackgroundClip: "text" } : undefined}
            >
              {word}
              {i === 1 && <br className="hidden md:block" />}
              {i === 2 && <br className="hidden md:block" />}
            </motion.span>
          ))}
        </h1>

        {/* ── Typing subtitle ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mb-8 text-base md:text-lg text-white/40 font-light max-w-md"
        >
          We specialize in{" "}
          <TypingText
            texts={[
              "instant quotes",
              "custom metal solutions",
              "technical support",
              "pan-India delivery",
              "export services",
            ]}
            className="text-[#E85D26] font-medium"
          />
        </motion.div>

        {/* ── Animated stat counters ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-wrap gap-6 md:gap-10 mb-10"
        >
          {[
            { value: yearsCount, suffix: "+", label: "Years Experience" },
            { value: productsCount, suffix: "+", label: "Products Range" },
            { value: statesCount, suffix: "", label: "States Served" },
          ].map((stat) => (
            <div key={stat.label} className="group cursor-default">
              <motion.p
                className="text-3xl md:text-4xl font-black text-white tabular-nums tracking-tight"
                whileHover={{ scale: 1.1, color: "#E85D26" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {stat.value}
                <span className="text-[#E85D26]">{stat.suffix}</span>
              </motion.p>
              <p className="text-[10px] text-white/30 font-medium mt-0.5 uppercase tracking-wider group-hover:text-white/50 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* ── Magnetic CTA buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap gap-3"
        >
          <MagneticButton
            href={`tel:${COMPANY.phoneDomestic.replace(/\s/g, "")}`}
            className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white font-semibold text-sm overflow-hidden"
          >
            {/* Animated gradient bg */}
            <span className="absolute inset-0 bg-gradient-to-r from-[#E85D26] via-[#D14D1A] to-[#9B1B1B] bg-[length:200%_100%] animate-[shimmer_3s_ease-in-out_infinite]" />
            {/* Glowing border */}
            <span className="absolute -inset-px rounded-xl bg-gradient-to-r from-[#E85D26] to-[#FF7A45] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md" />
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E85D26] via-[#D14D1A] to-[#9B1B1B]" />
            {/* Shimmer sweep */}
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <Phone size={16} strokeWidth={2.5} className="relative z-10" />
            <span className="relative z-10">Call Now</span>
            <ChevronRight size={15} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
          </MagneticButton>

          <MagneticButton
            href={`mailto:${COMPANY.email}`}
            className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-white font-semibold text-sm hover:bg-white/[0.08] hover:border-[#E85D26]/30 transition-all duration-500 overflow-hidden"
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#E85D26]/[0.05] to-transparent" />
            <Mail size={16} strokeWidth={2} className="relative z-10 group-hover:text-[#E85D26] transition-colors" />
            <span className="relative z-10">Send Email</span>
          </MagneticButton>

          <MagneticButton
            href={`https://wa.me/${COMPANY.whatsapp}`}
            className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-white font-semibold text-sm hover:bg-emerald-500/[0.08] hover:border-emerald-500/30 transition-all duration-500 overflow-hidden"
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-emerald-500/[0.05] to-transparent" />
            <MessageCircle size={16} strokeWidth={2} className="relative z-10 group-hover:text-emerald-400 transition-colors" />
            <span className="relative z-10 group-hover:text-emerald-400 transition-colors">WhatsApp</span>
          </MagneticButton>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-4 h-6 rounded-full border border-white/15 flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1], height: [4, 8, 4] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 rounded-full bg-[#E85D26]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom edge — clean line, no gradient blend */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#E85D26]" />
    </section>
  );
}

/* ─── Animated Background Orbs ─────────────────────────────────────────────── */

function BackgroundOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#E85D26]/[0.04] blur-[100px]" />
      <div className="absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full bg-[#8B1A1A]/[0.03] blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#E85D26]/[0.02] blur-[80px]" />
    </div>
  );
}

/* ─── Inquiry Type Cards (Domestic / Export) ───────────────────────────────── */

function InquiryTypeCard({
  type,
  icon: Icon,
  title,
  subtitle,
  email,
  phone,
  gradient,
  delay,
}: {
  type: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  gradient: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" style={{ backgroundImage: gradient }} />
      <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 md:p-8 hover:border-[#E85D26]/30 dark:hover:border-[#E85D26]/20 transition-all duration-500 hover:shadow-2xl hover:shadow-[#E85D26]/5">
        {/* Shimmer overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E85D26]/[0.03] to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
        </div>

        <div className="relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E85D26]/25 bg-[#E85D26]/[0.08] mb-5">
            <Icon size={13} strokeWidth={2} className="text-[#E85D26]" />
            <span className="text-[10px] font-bold text-[#E85D26] uppercase tracking-[0.15em]">{type}</span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1.5">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-white/40 mb-6">{subtitle}</p>

          {/* Contact details */}
          <div className="space-y-3">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06] hover:border-[#E85D26]/30 transition-colors group/link"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E85D26]/10 flex items-center justify-center shrink-0 group-hover/link:bg-[#E85D26] transition-colors duration-300">
                <Mail size={15} className="text-[#E85D26] group-hover/link:text-white transition-colors duration-300" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-gray-400 dark:text-white/30 uppercase tracking-widest">Email</p>
                <p className="text-sm font-medium text-gray-700 dark:text-white/70 truncate">{email}</p>
              </div>
              <ArrowRight size={14} className="text-gray-300 dark:text-white/15 ml-auto shrink-0 group-hover/link:text-[#E85D26] transition-colors" />
            </a>

            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06] hover:border-[#E85D26]/30 transition-colors group/link"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E85D26]/10 flex items-center justify-center shrink-0 group-hover/link:bg-[#E85D26] transition-colors duration-300">
                <Phone size={15} className="text-[#E85D26] group-hover/link:text-white transition-colors duration-300" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-gray-400 dark:text-white/30 uppercase tracking-widest">Phone</p>
                <p className="text-sm font-medium text-gray-700 dark:text-white/70">{phone}</p>
              </div>
              <ArrowRight size={14} className="text-gray-300 dark:text-white/15 ml-auto shrink-0 group-hover/link:text-[#E85D26] transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Office Location Card ─────────────────────────────────────────────────── */

function OfficeCard({
  icon: Icon,
  label,
  line1,
  line2,
  highlight,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  line1: string;
  line2: string;
  highlight?: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "group relative flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300",
        highlight
          ? "border-[#E85D26]/20 bg-gradient-to-br from-[#E85D26]/[0.04] to-transparent hover:border-[#E85D26]/35"
          : "border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.02] hover:border-[#E85D26]/25"
      )}
    >
      <div className={cn(
        "flex items-center justify-center shrink-0 w-11 h-11 rounded-xl transition-all duration-300",
        highlight
          ? "bg-[#E85D26] shadow-lg shadow-[#E85D26]/20"
          : "bg-[#E85D26]/10 border border-[#E85D26]/20 group-hover:bg-[#E85D26] group-hover:shadow-lg group-hover:shadow-[#E85D26]/20"
      )}>
        <Icon size={18} strokeWidth={1.8} className={cn(
          "transition-colors duration-300",
          highlight ? "text-white" : "text-[#E85D26] group-hover:text-white"
        )} />
      </div>
      <div className="min-w-0">
        <p className={cn(
          "text-[10px] font-bold uppercase tracking-[0.14em] mb-1.5",
          highlight ? "text-[#E85D26]" : "text-gray-400 dark:text-white/35"
        )}>{label}</p>
        <p className="text-sm text-gray-700 dark:text-white/70 leading-relaxed">{line1}</p>
        <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">{line2}</p>
      </div>
    </motion.div>
  );
}

/* ─── Contact Form (Redesigned) ────────────────────────────────────────────── */

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full bg-[#E85D26]/20 animate-ping" />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#E85D26] to-[#8B1A1A] flex items-center justify-center shadow-xl shadow-[#E85D26]/20">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Inquiry Sent!</h3>
        <p className="text-sm text-gray-500 dark:text-white/45 mb-6 max-w-xs mx-auto">
          Our team will get back to you within one business day.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center gap-2 text-sm text-[#E85D26] font-semibold hover:underline"
        >
          Send another inquiry
          <ArrowRight size={14} />
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
          { id: "email", label: "Email Address", type: "email", placeholder: "you@company.com" },
          { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
          { id: "company", label: "Company Name", type: "text", placeholder: "Your company" },
        ].map((f) => (
          <div key={f.id} className="group/input flex flex-col gap-1.5">
            <label
              htmlFor={f.id}
              className="text-[10px] font-bold text-gray-400 dark:text-white/35 uppercase tracking-[0.12em] group-focus-within/input:text-[#E85D26] transition-colors"
            >
              {f.label}
            </label>
            <input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              className="w-full px-4 py-3.5 rounded-xl text-sm bg-gray-50/80 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] outline-none focus:border-[#E85D26]/50 focus:ring-2 focus:ring-[#E85D26]/10 focus:bg-white dark:focus:bg-white/[0.06] transition-all duration-200 text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20"
            />
          </div>
        ))}
      </div>

      <div className="group/input flex flex-col gap-1.5">
        <label
          htmlFor="product"
          className="text-[10px] font-bold text-gray-400 dark:text-white/35 uppercase tracking-[0.12em] group-focus-within/input:text-[#E85D26] transition-colors"
        >
          Product Interest
        </label>
        <select
          id="product"
          className="w-full px-4 py-3.5 rounded-xl text-sm bg-gray-50/80 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] outline-none focus:border-[#E85D26]/50 focus:ring-2 focus:ring-[#E85D26]/10 transition-all duration-200 text-gray-900 dark:text-white/85 appearance-none cursor-pointer"
        >
          <option value="">Select a product category...</option>
          <option value="pipes-tubes">Pipes & Tubes</option>
          <option value="sheets-plates">Sheets & Plates</option>
          <option value="flanges">Flanges</option>
          <option value="fittings">Fittings</option>
          <option value="valves">Valves</option>
          <option value="fasteners">Fasteners</option>
          <option value="round-bars">Round Bars</option>
          <option value="wire-rods">Wire & Rods</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="group/input flex flex-col gap-1.5">
        <label
          htmlFor="message"
          className="text-[10px] font-bold text-gray-400 dark:text-white/35 uppercase tracking-[0.12em] group-focus-within/input:text-[#E85D26] transition-colors"
        >
          Your Requirements
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about the grade, size, quantity, and any specific requirements..."
          className="w-full px-4 py-3.5 rounded-xl text-sm bg-gray-50/80 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] outline-none focus:border-[#E85D26]/50 focus:ring-2 focus:ring-[#E85D26]/10 focus:bg-white dark:focus:bg-white/[0.06] transition-all duration-200 text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="relative w-full group/btn overflow-hidden py-4 rounded-xl bg-gradient-to-r from-[#E85D26] to-[#9B1B1B] text-white text-sm font-bold shadow-lg hover:shadow-xl hover:shadow-[#E85D26]/15 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
        <span className="relative flex items-center justify-center gap-2.5">
          {submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} strokeWidth={2} />
              Send Inquiry
              <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
            </>
          )}
        </span>
      </button>

      <p className="text-[11px] text-gray-400 dark:text-white/25 text-center">
        We typically respond within 2-4 hours during business hours.
      </p>
    </form>
  );
}

/* ─── FAQ Accordion ────────────────────────────────────────────────────────── */

function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={cn(
        "border rounded-2xl overflow-hidden transition-all duration-300",
        open
          ? "border-[#E85D26]/20 bg-[#E85D26]/[0.02] shadow-lg shadow-[#E85D26]/5"
          : "border-gray-200 dark:border-white/[0.07] hover:border-gray-300 dark:hover:border-white/[0.12]"
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
      >
        <div className="flex items-center gap-4 pr-4">
          <span className={cn(
            "flex items-center justify-center shrink-0 w-8 h-8 rounded-lg text-[11px] font-bold transition-all duration-300",
            open
              ? "bg-[#E85D26] text-white shadow-md shadow-[#E85D26]/20"
              : "bg-gray-100 dark:bg-white/[0.06] text-gray-400 dark:text-white/30"
          )}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-semibold text-gray-800 dark:text-white/85">{faq.question}</span>
        </div>
        <ChevronDown
          size={16}
          className={cn(
            "text-gray-400 shrink-0 transition-all duration-300",
            open && "rotate-180 text-[#E85D26]"
          )}
        />
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="px-5 md:px-6 pb-5 md:pb-6 pl-[4.25rem] md:pl-[4.75rem]"
        >
          <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">{faq.answer}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ─── Social Icon ──────────────────────────────────────────────────────────── */

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  if (href === "#") return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] hover:border-[#E85D26]/30 hover:bg-[#E85D26]/5 text-gray-500 dark:text-white/40 hover:text-[#E85D26] transition-all duration-300"
    >
      {children}
    </a>
  );
}

/* ─── World Map SVG (simplified continents) ────────────────────────────────── */

function WorldMapSVG() {
  return (
    <svg viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Continents - simplified paths */}
      <g className="text-gray-200 dark:text-white/[0.07]" fill="currentColor">
        {/* North America */}
        <path d="M150,80 Q170,60 200,55 Q230,50 260,60 Q280,55 300,65 Q310,80 305,100 Q295,115 280,120 Q270,140 255,155 Q240,165 220,170 Q200,175 185,168 Q175,160 168,148 Q160,135 155,120 Q148,105 150,80Z" />
        {/* Central America */}
        <path d="M185,168 Q195,178 200,190 Q198,200 190,208 Q185,205 183,195 Q180,185 185,168Z" />
        {/* South America */}
        <path d="M220,215 Q240,205 255,215 Q270,230 275,255 Q278,280 272,305 Q265,330 255,350 Q245,365 235,370 Q225,368 220,355 Q215,340 212,320 Q210,300 212,280 Q214,260 215,240 Q218,225 220,215Z" />
        {/* Europe */}
        <path d="M440,65 Q460,58 480,62 Q500,60 515,68 Q525,75 520,85 Q515,95 508,100 Q500,108 490,112 Q478,115 465,110 Q455,105 448,95 Q442,85 440,65Z" />
        {/* Africa */}
        <path d="M455,130 Q475,125 495,130 Q510,140 518,160 Q522,185 520,210 Q515,240 508,265 Q500,285 490,300 Q480,308 470,305 Q460,298 455,280 Q450,260 448,235 Q446,210 448,185 Q450,160 455,130Z" />
        {/* Middle East */}
        <path d="M520,100 Q540,95 555,105 Q565,115 560,130 Q555,140 545,145 Q535,142 525,135 Q518,125 520,100Z" />
        {/* India */}
        <path d="M580,130 Q600,120 615,130 Q625,145 622,165 Q618,185 610,200 Q600,210 590,205 Q582,195 578,178 Q575,160 575,145 Q578,135 580,130Z" />
        {/* Russia/Central Asia */}
        <path d="M480,40 Q520,30 570,35 Q620,32 670,38 Q720,35 760,42 Q780,50 770,60 Q760,68 740,72 Q720,70 700,65 Q680,62 660,60 Q640,58 620,62 Q600,65 580,68 Q560,70 540,68 Q520,65 505,60 Q490,55 480,40Z" />
        {/* East Asia */}
        <path d="M680,70 Q710,65 735,75 Q750,85 748,100 Q742,115 730,125 Q718,130 705,125 Q695,118 688,108 Q682,95 680,70Z" />
        {/* Southeast Asia */}
        <path d="M660,145 Q680,138 695,148 Q700,160 695,172 Q688,180 678,178 Q668,175 662,165 Q658,155 660,145Z" />
        {/* Japan */}
        <path d="M762,78 Q770,72 775,80 Q778,92 775,105 Q770,112 765,108 Q760,100 760,90 Q762,82 762,78Z" />
        {/* Australia */}
        <path d="M700,290 Q730,278 760,285 Q780,295 785,315 Q782,335 770,348 Q755,355 738,350 Q720,342 710,328 Q702,315 700,290Z" />
        {/* New Zealand */}
        <path d="M800,345 Q808,340 812,348 Q815,360 810,368 Q805,365 802,358 Q800,352 800,345Z" />
        {/* UK/Ireland */}
        <path d="M430,58 Q436,52 440,58 Q442,65 438,70 Q434,68 430,58Z" />
        {/* Greenland */}
        <path d="M280,25 Q300,18 320,22 Q335,30 330,42 Q320,50 305,48 Q290,45 282,35 Q280,28 280,25Z" />
      </g>
    </svg>
  );
}

/* ─── Location Pin with pulse ──────────────────────────────────────────────── */

const LOCATIONS = [
  { name: "Coimbatore", subtitle: "Head Office", x: "58.5%", y: "37%", isPrimary: true },
  { name: "Mumbai", subtitle: "RPM Export", x: "55.5%", y: "33%", isPrimary: true },
  { name: "Middle East", subtitle: "Export Region", x: "53%", y: "25%", isPrimary: false },
  { name: "Europe", subtitle: "Export Region", x: "47%", y: "16%", isPrimary: false },
  { name: "SE Asia", subtitle: "Export Region", x: "68%", y: "35%", isPrimary: false },
  { name: "Africa", subtitle: "Export Region", x: "48%", y: "48%", isPrimary: false },
];

function LocationPin({ name, subtitle, x, y, isPrimary, delay }: {
  name: string;
  subtitle: string;
  x: string;
  y: string;
  isPrimary: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 200 }}
      className="absolute group cursor-pointer"
      style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
    >
      {/* Pulse ring */}
      {isPrimary && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-[#E85D26]/20 animate-ping" />
        </div>
      )}
      {/* Pin dot */}
      <div className={cn(
        "relative z-10 rounded-full border-2 border-white dark:border-[#111] shadow-lg",
        isPrimary
          ? "w-4 h-4 bg-[#E85D26] shadow-[#E85D26]/30"
          : "w-2.5 h-2.5 bg-[#E85D26]/60"
      )} />
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 pointer-events-none shadow-xl">
        <div>{name}</div>
        <div className="text-[9px] font-normal text-white/60 dark:text-gray-500">{subtitle}</div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-gray-900 dark:bg-white rotate-45" />
      </div>
    </motion.div>
  );
}

/* ─── Global Supply Section ────────────────────────────────────────────────── */

function GlobalSupplySection() {
  const stats = [
    { value: "28+", label: "States Covered" },
    { value: "15+", label: "Countries Exported" },
    { value: "1000+", label: "Active Clients" },
    { value: "48hr", label: "Dispatch Time" },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#0a0a0a] to-[#111] py-24 md:py-32 overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#E85D26]/[0.03] blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/25 bg-[#E85D26]/[0.08] text-[#E85D26] text-[10px] font-bold uppercase tracking-[0.14em] mb-6">
              <Globe size={12} />
              Our Reach
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-[1.1]">
              Global Supply,{" "}
              <span className="relative">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E85D26] via-[#f08040] to-[#E85D26] bg-[length:200%_100%]" style={{ animation: "text-shimmer 4s ease infinite" }}>
                  Expertise
                </span>
              </span>
              {" "}& Support.
            </h2>

            <p className="text-base text-white/50 leading-relaxed mb-10 max-w-lg">
              With our offices in Coimbatore and Mumbai, along with a growing export network across the Middle East, Europe, Southeast Asia, and Africa — you always have access to in-region supply, competitive pricing, and personalized support that no other partner can provide.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="relative p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
                >
                  <div className="text-2xl md:text-3xl font-bold text-[#E85D26] mb-1">{stat.value}</div>
                  <div className="text-[10px] font-semibold text-white/35 uppercase tracking-[0.1em]">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              href="#contact-form"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#E85D26] to-[#d4531e] text-white text-sm font-bold shadow-xl shadow-[#E85D26]/15 hover:shadow-2xl hover:shadow-[#E85D26]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <MapPin size={16} />
              Find a Location Near You
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Right — World Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Map container */}
            <div className="relative aspect-[2/1] w-full">
              {/* Connection lines (animated) */}
              <svg className="absolute inset-0 w-full h-full z-[1]" viewBox="0 0 100 50" preserveAspectRatio="none">
                {/* Lines from Coimbatore to export regions */}
                <motion.line
                  x1="58.5" y1="37" x2="53" y2="25"
                  stroke="#E85D26"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <motion.line
                  x1="58.5" y1="37" x2="47" y2="16"
                  stroke="#E85D26"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.7 }}
                />
                <motion.line
                  x1="58.5" y1="37" x2="68" y2="35"
                  stroke="#E85D26"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.9 }}
                />
                <motion.line
                  x1="58.5" y1="37" x2="48" y2="48"
                  stroke="#E85D26"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 1.1 }}
                />
                {/* Line from Coimbatore to Mumbai */}
                <motion.line
                  x1="58.5" y1="37" x2="55.5" y2="33"
                  stroke="#E85D26"
                  strokeWidth="0.2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </svg>

              {/* Map */}
              <div className="absolute inset-0">
                <WorldMapSVG />
              </div>

              {/* Location pins */}
              {LOCATIONS.map((loc, i) => (
                <LocationPin
                  key={loc.name}
                  {...loc}
                  delay={0.4 + i * 0.15}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E85D26] border-2 border-white/20" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Our Offices</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E85D26]/60" />
                <span className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Export Regions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ────────────────────────────────────────────────────────────── */

export default function ContactPageClient({ faqs }: { faqs: FAQ[] }) {
  return (
    <main className="relative overflow-hidden">
      {/* ── CRAZY Dynamic Contact Hero ─────────────────────────────────────── */}
      <ContactHero />

      {/* ── Inquiry Type Section ───────────────────────────────────────────── */}
      <section className="relative bg-white dark:bg-[#080808] py-20 md:py-28">
        <BackgroundOrbs />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/25 bg-[#E85D26]/[0.06] text-[#E85D26] text-[10px] font-bold uppercase tracking-[0.14em] mb-5">
              <Sparkles size={12} />
              Quick Connect
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              How Can We <span className="text-[#E85D26]">Help You?</span>
            </h2>
            <p className="text-sm text-gray-500 dark:text-white/40 max-w-lg mx-auto">
              Choose your inquiry type for the fastest response from the right team.
            </p>
          </motion.div>

          {/* Domestic + Export cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <InquiryTypeCard
              type="Domestic"
              icon={Package}
              title="Domestic Inquiries"
              subtitle="For orders within India — all 28 states covered with fast dispatch."
              email={COMPANY.emailDomestic}
              phone={COMPANY.phoneDomestic}
              gradient="linear-gradient(135deg, rgba(232,93,38,0.08), rgba(139,26,26,0.04))"
              delay={0}
            />
            <InquiryTypeCard
              type="Export"
              icon={Globe}
              title="Export Inquiries"
              subtitle="International orders — competitive pricing with global logistics support."
              email={COMPANY.emailExport}
              phone={COMPANY.phoneExport}
              gradient="linear-gradient(135deg, rgba(139,26,26,0.08), rgba(232,93,38,0.04))"
              delay={0.1}
            />
          </div>

          {/* Quick actions row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {/* WhatsApp */}
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-sm font-semibold shadow-lg shadow-[#25D366]/20 hover:shadow-xl hover:shadow-[#25D366]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <MessageCircle size={18} strokeWidth={2} />
              Chat on WhatsApp
            </a>

            {/* Call now */}
            <a
              href={`tel:${COMPANY.phoneDomestic.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border-2 border-[#E85D26] text-[#E85D26] text-sm font-semibold hover:bg-[#E85D26] hover:text-white hover:shadow-lg hover:shadow-[#E85D26]/15 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Phone size={16} strokeWidth={2} />
              Call Now
            </a>

            {/* Social links */}
            <div className="flex items-center gap-2 ml-2">
              <SocialLink href={COMPANY.social.instagram} label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </SocialLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Form + Offices Section ─────────────────────────────────────────── */}
      <section className="relative bg-gray-50 dark:bg-[#060606] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-14">
            {/* Left — Offices + Info (2 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-5"
            >
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Our Offices</h2>
                <p className="text-sm text-gray-500 dark:text-white/40">
                  Visit us at any of our locations across India.
                </p>
              </div>

              <OfficeCard
                icon={MapPin}
                label="Head Office — Coimbatore"
                line1={COMPANY.addresses.head.line1 + ","}
                line2={COMPANY.addresses.head.line2}
                highlight
                delay={0}
              />

              <OfficeCard
                icon={Building}
                label="Branch Office — Coimbatore"
                line1={COMPANY.addresses.branch.line1 + ","}
                line2={COMPANY.addresses.branch.line2}
                delay={0.1}
              />

              <OfficeCard
                icon={Globe}
                label="Mumbai Branch — RPM Export"
                line1={COMPANY.addresses.mumbai.line1 + ","}
                line2={COMPANY.addresses.mumbai.line2}
                delay={0.2}
              />

              {/* Working hours */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-dashed border-[#E85D26]/20 bg-[#E85D26]/[0.02]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#E85D26]/10 flex items-center justify-center shrink-0">
                  <Clock size={15} className="text-[#E85D26]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#E85D26] uppercase tracking-[0.12em]">Working Hours</p>
                  <p className="text-sm text-gray-600 dark:text-white/55">{COMPANY.workingHours}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Form (3 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <div className="relative rounded-3xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.025] p-6 md:p-10 shadow-xl shadow-black/[0.03] dark:shadow-black/20">
                {/* Accent line */}
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#E85D26] to-transparent rounded-full" />

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1.5">Send an Inquiry</h3>
                  <p className="text-sm text-gray-500 dark:text-white/40">
                    Fill in the details below and our specialists will get back to you with a quote.
                  </p>
                </div>

                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Global Supply & Reach Section ──────────────────────────────── */}
      <GlobalSupplySection />

      {/* ── Map Section ────────────────────────────────────────────────────── */}
      <section className="relative bg-white dark:bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl overflow-hidden border border-gray-200 dark:border-white/[0.08] shadow-lg"
          >
            <iframe
              title="Swastik Metal Industries Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5!2d76.96!3d11.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzM2LjAiTiA3NsKwNTcnMzYuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ────────────────────────────────────────────────────── */}
      <section className="relative bg-gray-50 dark:bg-[#060606] py-20 md:py-28">
        <BackgroundOrbs />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E85D26]/25 bg-[#E85D26]/[0.06] text-[#E85D26] text-[10px] font-bold uppercase tracking-[0.14em] mb-5">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Frequently Asked <span className="text-[#E85D26]">Questions</span>
            </h2>
            <p className="text-sm text-gray-500 dark:text-white/40 max-w-md mx-auto">
              Quick answers to common questions about ordering, delivery, and more.
            </p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-gray-500 dark:text-white/40 mb-4">
              Still have questions?
            </p>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=Hi%2C%20I%20have%20a%20question%20about%20your%20products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#E85D26] to-[#9B1B1B] text-white text-sm font-semibold shadow-lg hover:shadow-xl hover:shadow-[#E85D26]/15 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <MessageCircle size={16} />
              Chat with us directly
              <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
