"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TracingBeamProps {
  children: React.ReactNode;
  className?: string;
}

export function TracingBeam({ children, className }: TracingBeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setSvgHeight(contentRef.current.offsetHeight);
    }
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [50, svgHeight]),
    { stiffness: 500, damping: 90 }
  );
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [50, svgHeight - 200]),
    { stiffness: 500, damping: 90 }
  );

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full max-w-4xl", className)}
    >
      {/* SVG beam track */}
      <div className="absolute -left-8 top-3 hidden md:block">
        <motion.div
          transition={{ duration: 0.2, delay: 0.5 }}
          animate={{ boxShadow: scrollYProgress.get() === 0 ? "none" : "rgba(249, 115, 22, 0.6) 0px 0px 12px 2px" }}
          className="ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border border-orange-500/50 bg-orange-500/20 shadow-sm"
        >
          <div className="h-2 w-2 rounded-full bg-orange-500" />
        </motion.div>

        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="ml-4 block"
          aria-hidden="true"
        >
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="#1e293b"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            className="motion-reduce:hidden"
            transition={{ duration: 10 }}
          />
          <defs>
            <motion.linearGradient
              id="gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#f97316" stopOpacity="0" />
              <stop stopColor="#f97316" />
              <stop offset="0.325" stopColor="#fb923c" />
              <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>

      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
}

interface TracingBeamSectionProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  badge?: string;
}

export function TracingBeamSection({
  children,
  className,
  title,
  badge,
}: TracingBeamSectionProps) {
  return (
    <div className={cn("mb-10", className)}>
      {(title || badge) && (
        <div className="mb-4 flex flex-col gap-1">
          {badge && (
            <span className="inline-block rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400 w-fit">
              {badge}
            </span>
          )}
          {title && (
            <h2 className="text-2xl font-bold text-slate-100">{title}</h2>
          )}
        </div>
      )}
      <div className="text-slate-400">{children}</div>
    </div>
  );
}
