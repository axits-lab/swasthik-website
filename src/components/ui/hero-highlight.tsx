"use client";

import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroHighlightProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export function HeroHighlight({
  children,
  className,
  containerClassName,
}: HeroHighlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        "group relative flex min-h-[40rem] w-full items-center justify-center bg-slate-950",
        containerClassName
      )}
      onMouseMove={handleMouseMove}
    >
      {/* Dot grid base */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, #f97316 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Interactive spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(249, 115, 22, 0.12),
              transparent 80%
            )
          `,
        }}
      />

      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
}

interface HighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function Highlight({ children, className }: HighlightProps) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 0.6, ease: "easeInOut", delay: 0.5 }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        "relative inline-block pb-1 px-1 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500",
        className
      )}
    >
      {children}
    </motion.span>
  );
}

interface AnimatedHighlightProps {
  text: string;
  highlightWords: string[];
  className?: string;
  highlightClassName?: string;
}

export function AnimatedHighlight({
  text,
  highlightWords,
  className,
  highlightClassName,
}: AnimatedHighlightProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => {
        const shouldHighlight = highlightWords.some(
          (hw) => word.toLowerCase().includes(hw.toLowerCase())
        );

        if (shouldHighlight) {
          return (
            <React.Fragment key={i}>
              <Highlight className={highlightClassName}>{word}</Highlight>{" "}
            </React.Fragment>
          );
        }

        return <React.Fragment key={i}>{word} </React.Fragment>;
      })}
    </span>
  );
}
