"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Table2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SpecTable } from "@/data/products";

interface SpecificationTableProps {
  table: SpecTable;
  index: number;
}

export default function SpecificationTable({
  table,
  index,
}: SpecificationTableProps) {
  const [expanded, setExpanded] = useState(false);

  // Show first 5 rows when collapsed
  const visibleRows = expanded ? table.rows : table.rows.slice(0, 5);
  const hasMore = table.rows.length > 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mt-6"
    >
      {/* Table title */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8B1A1A]/10 to-[#E85D26]/10 dark:from-[#E85D26]/10 dark:to-[#E85D26]/5 flex items-center justify-center shrink-0">
          <Table2
            size={14}
            className="text-[#8B1A1A] dark:text-[#E85D26]"
          />
        </div>
        <h4 className="text-sm font-bold text-gray-800 dark:text-white/85 leading-snug">
          {table.title}
        </h4>
      </div>

      {/* Scrollable table container */}
      <div className="relative rounded-xl border border-gray-200 dark:border-white/[0.08] overflow-hidden bg-white dark:bg-white/[0.02]">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-xs border-collapse min-w-max">
            {/* Header */}
            <thead>
              <tr className="bg-gradient-to-r from-[#8B1A1A] to-[#E85D26]">
                {table.headers.map((header, i) => (
                  <th
                    key={i}
                    className={cn(
                      "px-3 py-2.5 text-left font-semibold text-white whitespace-nowrap",
                      "border-r border-white/10 last:border-r-0",
                      i === 0 && "sticky left-0 z-10 bg-[#8B1A1A]"
                    )}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {visibleRows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className={cn(
                    "transition-colors",
                    rowIdx % 2 === 0
                      ? "bg-white dark:bg-white/[0.01]"
                      : "bg-gray-50/70 dark:bg-white/[0.03]",
                    "hover:bg-[#E85D26]/[0.04] dark:hover:bg-[#E85D26]/[0.06]"
                  )}
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={cn(
                        "px-3 py-2 text-gray-700 dark:text-white/65 whitespace-nowrap",
                        "border-r border-gray-100 dark:border-white/[0.05] last:border-r-0",
                        "border-b border-gray-100 dark:border-white/[0.05]",
                        cellIdx === 0 &&
                          "sticky left-0 z-10 font-semibold text-gray-900 dark:text-white/85 bg-inherit"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fade overlay + expand button */}
        {hasMore && (
          <div className="relative">
            {!expanded && (
              <div className="absolute bottom-full left-0 right-0 h-10 bg-gradient-to-t from-white dark:from-[#0a0a0a] to-transparent pointer-events-none" />
            )}
            <button
              onClick={() => setExpanded(!expanded)}
              className={cn(
                "w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold",
                "text-[#E85D26] hover:text-[#8B1A1A] dark:hover:text-[#E85D26]/80",
                "bg-gray-50/50 dark:bg-white/[0.02] border-t border-gray-100 dark:border-white/[0.05]",
                "transition-colors cursor-pointer"
              )}
            >
              {expanded
                ? "Show less"
                : `Show all ${table.rows.length} rows`}
              <ChevronDown
                size={14}
                className={cn(
                  "transition-transform duration-300",
                  expanded && "rotate-180"
                )}
              />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
