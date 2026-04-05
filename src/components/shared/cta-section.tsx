"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/data/company";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export function CTASection({
  title = "Ready to Get Started?",
  subtitle = "Connect with our team of metal supply specialists for a custom quote tailored to your requirements.",
  primaryLabel = "Request a Quote",
  primaryHref = "/contact",
  secondaryLabel = "Call Us Now",
  secondaryHref = `tel:${COMPANY.phones[0].replace(/\s/g, "")}`,
  className,
}: CTASectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={cn("py-20 md:py-24", className)}
    >
      <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0d0d0d] px-8 py-14 text-center md:px-16 md:py-20">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9B1B1B]/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E85D26]/30 to-transparent" />
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#9B1B1B]/[0.07] blur-[90px] opacity-30 dark:opacity-100" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#E85D26]/[0.06] blur-[90px] opacity-30 dark:opacity-100" />
        </div>

        <div className="relative z-10">
          <div className="mb-3 flex items-center justify-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#E85D26]" strokeWidth={1.8} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E85D26]/80">
              Get in Touch
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mb-10 max-w-lg text-base text-gray-500 dark:text-white/48">
            {subtitle}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] text-white text-sm font-semibold shadow-lg shadow-[#9B1B1B]/25 hover:shadow-xl hover:shadow-[#E85D26]/30 hover:brightness-110 transition-all duration-300"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
            </Link>

            <a
              href={secondaryHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-gray-200 dark:border-white/[0.12] bg-white/50 dark:bg-white/[0.04] text-gray-700 dark:text-white/70 text-sm font-semibold hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-white/20 transition-all duration-200"
            >
              <Phone size={15} className="text-[#E85D26]" />
              {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
