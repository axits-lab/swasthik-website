"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  motion,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TooltipItem {
  id: number;
  name: string;
  designation: string;
  image: string;
}

interface AnimatedTooltipProps {
  items: TooltipItem[];
  className?: string;
}

export function AnimatedTooltip({ items, className }: AnimatedTooltipProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const springConfig = { stiffness: 100, damping: 5 };

  const x = useMotionValue(0);
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const halfWidth = event.currentTarget.offsetWidth / 2;
    x.set(event.nativeEvent.offsetX - halfWidth);
  }

  return (
    <div className={cn("flex flex-row items-center justify-center", className)}>
      {items.map((item) => (
        <div
          className="group relative -mr-4"
          key={item.id}
          onMouseEnter={() => setHoveredIndex(item.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence mode="popLayout">
            {hoveredIndex === item.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{ rotate, translateX }}
                className="absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-xl bg-slate-800 px-4 py-2 text-xs shadow-xl"
              >
                {/* Tooltip arrow */}
                <div className="absolute -bottom-px left-1/2 -translate-x-1/2 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

                <div className="relative z-30 whitespace-nowrap text-center font-bold text-white">
                  {item.name}
                </div>
                <div className="whitespace-nowrap text-slate-400">
                  {item.designation}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div onMouseMove={handleMouseMove}>
            <Image
              src={item.image}
              alt={item.name}
              width={56}
              height={56}
              className={cn(
                "relative h-14 w-14 rounded-full border-2 object-cover transition-all duration-300 group-hover:z-30 group-hover:scale-105",
                hoveredIndex === item.id
                  ? "border-orange-400"
                  : "border-slate-700"
              )}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface TooltipWrapperProps {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
}

export function TooltipWrapper({
  children,
  content,
  className,
}: TooltipWrapperProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 z-50 rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-sm text-slate-200 shadow-xl whitespace-nowrap"
          >
            {content}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
