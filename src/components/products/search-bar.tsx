"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount?: number;
}

export default function SearchBar({
  value,
  onChange,
  resultCount,
}: SearchBarProps) {
  return (
    <div className="relative">
      <div className="relative flex items-center">
        <Search
          size={18}
          className="absolute left-4 text-gray-400 dark:text-white/30 pointer-events-none"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search products by name, material, grade, or type..."
          className={cn(
            "w-full pl-11 pr-20 py-3.5 rounded-xl",
            "bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10",
            "text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25",
            "focus:outline-none focus:ring-2 focus:ring-[#E85D26]/30 focus:border-[#E85D26]/40",
            "transition-all duration-200"
          )}
        />
        <div className="absolute right-3 flex items-center gap-2">
          {value && (
            <button
              onClick={() => onChange("")}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              <X size={14} className="text-gray-400" />
            </button>
          )}
          {resultCount !== undefined && (
            <span className="text-[11px] font-semibold text-gray-400 dark:text-white/30 tabular-nums">
              {resultCount} result{resultCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
