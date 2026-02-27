"use client";

import React, { useId, useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Sparkle {
  id: string;
  createdAt: number;
  color: string;
  size: number;
  style: {
    top: string;
    left: string;
    zIndex: number;
  };
}

const DEFAULT_COLORS = ["#f97316", "#fb923c", "#fdba74", "#fbbf24", "#fcd34d"];

function generateSparkle(colors: string[]): Sparkle {
  return {
    id: String(Math.random()),
    createdAt: Date.now(),
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.floor(Math.random() * 20) + 10,
    style: {
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      zIndex: 2,
    },
  };
}

interface SparkleInstanceProps {
  size: number;
  color: string;
  style: React.CSSProperties;
}

function SparkleInstance({ size, color, style }: SparkleInstanceProps) {
  return (
    <motion.span
      className="absolute inline-block pointer-events-none"
      style={style}
      initial={{ scale: 0, rotate: 0, opacity: 0 }}
      animate={{
        scale: [0, 1, 0],
        rotate: [0, 90, 180],
        opacity: [0, 1, 0],
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 68 68"
        fill="none"
        style={{ display: "block" }}
      >
        <path
          d="M26.5 25.5C19.0043 33.3697 0 34 0 34C0 34 19.1013 35.3684 26.5 43.5C33.234 50.901 34 68 34 68C34 68 36.9884 50.7065 44.5 43.5C51.6431 36.647 68 34 68 34C68 34 51.6947 32.0939 44.5 25.5C36.5605 18.2235 34 0 34 0C34 0 33.6591 17.9837 26.5 25.5Z"
          fill={color}
        />
      </svg>
    </motion.span>
  );
}

interface SparklesProps {
  children?: React.ReactNode;
  className?: string;
  colors?: string[];
  sparkleCount?: number;
}

export function Sparkles({
  children,
  className,
  colors = DEFAULT_COLORS,
  sparkleCount = 3,
}: SparklesProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const addSparkle = useCallback(() => {
    if (prefersReducedMotion.current) return;
    const sparkle = generateSparkle(colors);
    setSparkles((prev) => [...prev.slice(-sparkleCount + 1), sparkle]);

    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== sparkle.id));
    }, 1000);
  }, [colors, sparkleCount]);

  useEffect(() => {
    const interval = setInterval(addSparkle, 350);
    return () => clearInterval(interval);
  }, [addSparkle]);

  return (
    <span className={cn("relative inline-block", className)}>
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <SparkleInstance
            key={sparkle.id}
            color={sparkle.color}
            size={sparkle.size}
            style={sparkle.style}
          />
        ))}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </span>
  );
}

interface FloatingSparklesProps {
  className?: string;
  quantity?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
}

export function FloatingSparkles({
  className,
  quantity = 30,
  colors = DEFAULT_COLORS,
  minSize = 4,
  maxSize = 12,
}: FloatingSparklesProps) {
  const id = useId();

  const particles = Array.from({ length: quantity }, (_, i) => ({
    id: `${id}-${i}`,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * (maxSize - minSize) + minSize,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 3,
    xDrift: (Math.random() - 0.5) * 60,
    yDrift: -(Math.random() * 80 + 40),
  }));

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={{
            y: [0, p.yDrift],
            x: [0, p.xDrift],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
