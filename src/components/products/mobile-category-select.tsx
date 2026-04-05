"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRODUCT_CATEGORIES } from "@/data/products";

export default function MobileCategorySelect() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentCategory = PRODUCT_CATEGORIES.find(
    (c) => pathname === `/products/${c.slug}`
  );
  const label = currentCategory ? currentCategory.shortName : "All Products";

  return (
    <div className="lg:hidden relative mb-4">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl",
          "bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10",
          "text-sm font-semibold text-gray-900 dark:text-white",
          "transition-all duration-200"
        )}
      >
        <span className="flex items-center gap-2">
          <LayoutGrid size={15} className="text-[#E85D26]" />
          {label}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "text-gray-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 max-h-80 overflow-y-auto rounded-xl bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 shadow-xl">
          <Link
            href="/products"
            onClick={() => setOpen(false)}
            className={cn(
              "block px-4 py-2.5 text-sm font-medium transition-colors",
              pathname === "/products"
                ? "bg-[#E85D26]/10 text-[#E85D26]"
                : "text-gray-600 dark:text-white/60 hover:bg-gray-50 dark:hover:bg-white/5"
            )}
          >
            All Products ({PRODUCT_CATEGORIES.length})
          </Link>
          <div className="h-px bg-gray-200 dark:bg-white/[0.06]" />
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = pathname === `/products/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#E85D26]/10 text-[#E85D26]"
                    : "text-gray-600 dark:text-white/60 hover:bg-gray-50 dark:hover:bg-white/5"
                )}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
