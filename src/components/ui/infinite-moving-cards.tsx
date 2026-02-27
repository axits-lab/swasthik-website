"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CardItem {
  quote?: string;
  name?: string;
  title?: string;
  [key: string]: unknown;
}

interface InfiniteMovingCardsProps {
  items: CardItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
  renderItem?: (item: CardItem, index: number) => React.ReactNode;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
  renderItem,
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current?.appendChild(duplicatedItem);
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  function getDirection() {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "left" ? "forwards" : "reverse"
      );
    }
  }

  function getSpeed() {
    if (containerRef.current) {
      const durations = { fast: "20s", normal: "40s", slow: "80s" };
      containerRef.current.style.setProperty(
        "--animation-duration",
        durations[speed]
      );
    }
  }

  const defaultRenderItem = (item: CardItem, index: number) => (
    <li
      key={`${item.name}-${index}`}
      className="relative w-[350px] max-w-full flex-shrink-0 rounded-2xl border border-orange-900/30 bg-slate-900/80 px-8 py-6 md:w-[450px]"
    >
      <blockquote>
        <span className="relative z-20 text-sm leading-[1.6] text-slate-300 font-normal">
          {item.quote}
        </span>
        <div className="relative z-20 mt-6 flex flex-row items-center">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-orange-400">
              {item.name}
            </span>
            <span className="text-xs text-slate-500">{item.title}</span>
          </div>
        </div>
      </blockquote>

      {/* Decorative gradient */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 via-transparent to-transparent pointer-events-none" />
    </li>
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            {renderItem ? renderItem(item, idx) : defaultRenderItem(item, idx)}
          </React.Fragment>
        ))}
      </ul>

      <style jsx>{`
        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 0.5rem));
          }
        }
        .animate-scroll {
          animation: scroll var(--animation-duration, 40s)
            var(--animation-direction, forwards) linear infinite;
        }
      `}</style>
    </div>
  );
}
