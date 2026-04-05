import React from "react";
import { cn } from "@/lib/utils";

interface GradeBadgeProps {
  grade: string;
  variant?: "default" | "outline";
  size?: "sm" | "md";
}

const GRADE_COLORS: Record<string, string> = {
  "304": "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  "304L": "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  "316": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  "316L": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  "321": "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20",
  "904L": "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  CS: "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20",
  AS: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
};

const DEFAULT_COLOR = "bg-[#E85D26]/10 text-[#E85D26] border-[#E85D26]/20";

export default function GradeBadge({ grade, variant = "default", size = "sm" }: GradeBadgeProps) {
  const colorKey = Object.keys(GRADE_COLORS).find((k) => grade.includes(k));
  const colors = colorKey ? GRADE_COLORS[colorKey] : DEFAULT_COLOR;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-semibold border",
        colors,
        size === "sm" ? "px-2 py-0.5 text-[10px] tracking-wider" : "px-2.5 py-1 text-xs tracking-wide",
        variant === "outline" && "bg-transparent"
      )}
    >
      {grade}
    </span>
  );
}
