"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BeamPath {
  d: string;
  delay: number;
  duration: number;
  opacity: number;
}

const beamPaths: BeamPath[] = [
  { d: "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875", delay: 0, duration: 7, opacity: 0.6 },
  { d: "M-373 -197C-373 -197 -305 208 159 335C623 462 691 867 691 867", delay: 0.5, duration: 8, opacity: 0.4 },
  { d: "M-360 -203C-360 -203 -292 202 172 329C636 456 704 861 704 861", delay: 1, duration: 9, opacity: 0.5 },
  { d: "M-350 -210C-350 -210 -282 195 182 322C646 449 714 854 714 854", delay: 1.5, duration: 7.5, opacity: 0.35 },
  { d: "M-340 -218C-340 -218 -272 187 192 314C656 441 724 846 724 846", delay: 2, duration: 8.5, opacity: 0.45 },
  { d: "M-330 -226C-330 -226 -262 179 202 306C666 433 734 838 734 838", delay: 0.8, duration: 9.5, opacity: 0.3 },
  { d: "M-320 -235C-320 -235 -252 170 212 297C676 424 744 829 744 829", delay: 1.2, duration: 7, opacity: 0.55 },
  { d: "M-310 -244C-310 -244 -242 161 222 288C686 415 754 820 754 820", delay: 0.3, duration: 8, opacity: 0.4 },
  { d: "M-300 -254C-300 -254 -232 151 232 278C696 405 764 810 764 810", delay: 1.8, duration: 9, opacity: 0.5 },
  { d: "M-290 -264C-290 -264 -222 141 242 268C706 395 774 800 774 800", delay: 2.2, duration: 7.5, opacity: 0.35 },
];

interface BackgroundBeamsProps {
  className?: string;
}

export function BackgroundBeams({ className }: BackgroundBeamsProps) {
  const id = useId();

  return (
    <div
      className={cn(
        "absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 696 316"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`${id}-radial`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.15" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          {beamPaths.map((_, i) => (
            <linearGradient
              key={`grad-${i}`}
              id={`${id}-grad-${i}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
              <stop offset="30%" stopColor="#f97316" stopOpacity={_.opacity} />
              <stop offset="60%" stopColor="#ef4444" stopOpacity={_.opacity * 0.7} />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </linearGradient>
          ))}
          <filter id={`${id}-blur`}>
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* Background glow */}
        <ellipse
          cx="50%"
          cy="50%"
          rx="40%"
          ry="30%"
          fill={`url(#${id}-radial)`}
          opacity="0.5"
        />

        {beamPaths.map((beam, i) => (
          <motion.path
            key={`beam-${i}`}
            d={beam.d}
            stroke={`url(#${id}-grad-${i})`}
            strokeWidth={i % 3 === 0 ? "2" : "1"}
            strokeOpacity={beam.opacity}
            filter={`url(#${id}-blur)`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1],
              opacity: [0, beam.opacity, 0],
            }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}

        {/* Brighter accent beams */}
        {[0, 3, 6].map((i) => (
          <motion.path
            key={`accent-${i}`}
            d={beamPaths[i].d}
            stroke="#f97316"
            strokeWidth="0.5"
            strokeOpacity="0.8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 0.6, 1],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: beamPaths[i].duration * 0.8,
              delay: beamPaths[i].delay + 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 1,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
