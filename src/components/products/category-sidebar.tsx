"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PRODUCT_CATEGORIES } from "@/data/products";
import {
  Cylinder,
  AlignJustify,
  LayoutGrid,
  CircleDot,
  Settings2,
  Wrench,
  Droplets,
  Milk,
  Triangle,
  Gauge,
  Disc3,
  Cable,
  Minus,
  Bolt,
  Atom,
  Layers,
  ScanLine,
  Cog,
  FlaskConical,
  Pipette,
  Grip,
  RotateCcw,
  Link2,
  SprayCan,
  Plug,
  Grid3x3,
  HardHat,
  Fence,
  Grid2x2,
  Package,
  PanelsTopLeft,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  "pipe-tubes": Cylinder,
  bars: AlignJustify,
  "sheet-plate": LayoutGrid,
  flanges: CircleDot,
  "buttweld-fittings": Settings2,
  "socket-weld-fittings": Wrench,
  "ferrule-fittings": Droplets,
  "dairy-fittings": Milk,
  "angle-channel": Triangle,
  "ibr-fittings": Gauge,
  circle: Disc3,
  "flexible-hose": Cable,
  "flats-strips": Minus,
  "commercial-railings-grating": Grid2x2,
  valves: Cog,
  "non-ferrous-metal": Atom,
  "tmt-bars": Layers,
  fasteners: Bolt,
  "self-tapping-screw": ScanLine,
  "ss-instrumental-ferrule-fittings": FlaskConical,
  "ss-tc-fittings-valves": Pipette,
  "clamps-accessories": Grip,
  "tc-bends-reducers": RotateCcw,
  "sms-unions-fittings": Link2,
  "spray-balls-cleaning": SprayCan,
  "general-industrial-valves": Plug,
  "other-industrial-products": Grid3x3,
  "industrial-construction-products": HardHat,
  "railings-turnkey-projects": Fence,
  "commercial-railings": Fence,
  "ss-grating": Grid2x2,
  gaskets: Package,
  "exterior-hpl-cladding": PanelsTopLeft,
};

export default function CategorySidebar() {
  const pathname = usePathname();
  const isAllProducts = pathname === "/products";

  return (
    <nav className="relative">
      {/* Decorative top accent */}
      <div className="absolute -top-1 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#8B1A1A] via-[#E85D26] to-[#8B1A1A] opacity-40" />

      {/* All Products link */}
      <Link
        href="/products"
        className={cn(
          "group relative flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-bold transition-all duration-300 mt-1",
          isAllProducts
            ? "bg-gradient-to-r from-[#8B1A1A] to-[#E85D26] text-white shadow-lg shadow-[#8B1A1A]/25 scale-[1.02]"
            : "text-gray-700 dark:text-white/70 hover:bg-gradient-to-r hover:from-[#8B1A1A]/5 hover:to-[#E85D26]/5 hover:text-gray-900 dark:hover:text-white"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-center w-7 h-7 rounded-md transition-all duration-300",
            isAllProducts
              ? "bg-white/20"
              : "bg-gray-100 dark:bg-white/[0.06] group-hover:bg-[#8B1A1A]/10 dark:group-hover:bg-[#E85D26]/10"
          )}
        >
          <LayoutGrid
            size={14}
            className={cn(
              "transition-all duration-300",
              isAllProducts
                ? "text-white"
                : "text-gray-400 dark:text-white/40 group-hover:text-[#8B1A1A] dark:group-hover:text-[#E85D26]"
            )}
          />
        </div>
        <span className="relative z-10">All Products</span>
        <span
          className={cn(
            "ml-auto text-[10px] font-black px-1.5 py-0.5 rounded-md tabular-nums transition-all duration-300",
            isAllProducts
              ? "bg-white/25 text-white"
              : "bg-gray-100 dark:bg-white/[0.06] text-gray-400 dark:text-white/30 group-hover:bg-[#8B1A1A]/10 group-hover:text-[#8B1A1A] dark:group-hover:text-[#E85D26]"
          )}
        >
          {PRODUCT_CATEGORIES.length}
        </span>
      </Link>

      {/* Divider with dot accent */}
      <div className="relative my-2 mx-2 flex items-center gap-2">
        <div className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent dark:from-white/[0.08] dark:to-transparent" />
        <div className="w-1 h-1 rounded-full bg-[#E85D26]/30" />
        <div className="flex-1 h-px bg-gradient-to-l from-gray-200 to-transparent dark:from-white/[0.08] dark:to-transparent" />
      </div>

      {/* Category links - compact grid */}
      <div className="space-y-0.5">
        {PRODUCT_CATEGORIES.map((cat, i) => {
          const isActive = pathname === `/products/${cat.slug}`;
          const Icon = CATEGORY_ICONS[cat.slug] || CircleDot;
          return (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className={cn(
                "group relative flex items-center gap-2 px-2.5 py-[7px] rounded-lg text-[13px] font-medium transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-[#8B1A1A]/10 to-[#E85D26]/5 text-[#8B1A1A] dark:text-[#E85D26] font-semibold"
                  : "text-gray-600 dark:text-white/50 hover:bg-gray-50 dark:hover:bg-white/[0.03] hover:text-gray-900 dark:hover:text-white hover:pl-3.5"
              )}
            >
              {/* Active indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full bg-gradient-to-b from-[#8B1A1A] to-[#E85D26]" />
              )}

              {/* Icon with background */}
              <div
                className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-md transition-all duration-200 shrink-0",
                  isActive
                    ? "bg-[#8B1A1A]/10 dark:bg-[#E85D26]/10"
                    : "bg-transparent group-hover:bg-gray-100 dark:group-hover:bg-white/[0.05]"
                )}
              >
                <Icon
                  size={13}
                  className={cn(
                    "transition-all duration-200",
                    isActive
                      ? "text-[#8B1A1A] dark:text-[#E85D26]"
                      : "text-gray-400 dark:text-white/25 group-hover:text-gray-600 dark:group-hover:text-white/50"
                  )}
                />
              </div>

              <span className="truncate leading-tight">{cat.shortName}</span>

              {/* Active dot indicator */}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#8B1A1A] to-[#E85D26] shrink-0" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Bottom fade */}
      <div className="mt-3 mx-2">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-white/[0.06]" />
      </div>
    </nav>
  );
}
