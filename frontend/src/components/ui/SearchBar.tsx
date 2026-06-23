"use client";

import { useState, useCallback } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function SearchBar({
  placeholder = "Search...",
  value,
  onChange,
  className,
  size = "md",
}: SearchBarProps) {
  const sizes = {
    sm: "h-9 text-sm pl-9 pr-3",
    md: "h-11 text-sm pl-10 pr-4",
    lg: "h-14 text-base pl-12 pr-4",
  };

  const iconSizes = {
    sm: "h-4 w-4 left-2.5",
    md: "h-4 w-4 left-3",
    lg: "h-5 w-5 left-4",
  };

  return (
    <div className={cn("relative", className)}>
      <Search
        className={cn(
          "absolute top-1/2 -translate-y-1/2 text-[#8899BB] pointer-events-none",
          iconSizes[size],
        )}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border border-[#1e2d47] bg-[#111827] text-white placeholder-[#4a5a7a]",
          "focus:border-[#6D4AFF] focus:outline-none focus:ring-1 focus:ring-[#6D4AFF]/50",
          "transition-all duration-200",
          sizes[size],
        )}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8899BB] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
