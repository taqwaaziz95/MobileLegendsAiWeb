"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { cn, getRoleBgClass } from "@/lib/utils";
import type { Hero } from "@/types";

interface HeroCardProps {
  hero: Hero;
  index?: number;
  compact?: boolean;
}

export function HeroCard({ hero, index = 0, compact = false }: HeroCardProps) {
  const roles = hero.heroClass.split(",").map((r) => r.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <Link href={`/heroes/${hero.uid}`}>
        <div
          className={cn(
            "group relative overflow-hidden rounded-xl border border-[#1e2d47] bg-[#111827] cursor-pointer",
            "hover:border-[#6D4AFF]/50 hover:shadow-lg hover:shadow-[#6D4AFF]/10 transition-all duration-300",
            compact ? "p-3" : "p-4",
          )}
        >
          {/* Background glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#6D4AFF]/0 to-[#00D4FF]/0 group-hover:from-[#6D4AFF]/5 group-hover:to-[#00D4FF]/5 transition-all duration-500 rounded-xl" />

          <div
            className={cn(
              "relative z-10",
              compact
                ? "flex items-center gap-3"
                : "flex flex-col items-center text-center",
            )}
          >
            {/* Hero Avatar */}
            <div
              className={cn(
                "relative overflow-hidden rounded-lg bg-gradient-to-br from-[#1a2436] to-[#0D1220] border border-[#1e2d47] group-hover:border-[#6D4AFF]/30 transition-colors",
                compact
                  ? "h-12 w-12 flex-shrink-0"
                  : "h-20 w-20 sm:h-24 sm:w-24 mb-3",
              )}
            >
              {hero.portrait ? (
                <Image
                  src={hero.portrait}
                  alt={hero.heroName}
                  fill
                  className="object-cover object-top"
                  sizes={compact ? "48px" : "96px"}
                  unoptimized
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl">
                  {hero.heroName.charAt(0)}
                </div>
              )}
            </div>

            {/* Info */}
            <div className={compact ? "flex-1 min-w-0" : ""}>
              <h3
                className={cn(
                  "font-semibold text-white group-hover:text-[#6D4AFF] transition-colors truncate",
                  compact ? "text-sm" : "text-sm sm:text-base",
                )}
              >
                {hero.heroName}
              </h3>
              <div
                className={cn(
                  "flex flex-wrap gap-1 mt-1",
                  compact ? "" : "justify-center",
                )}
              >
                {roles.slice(0, 2).map((role) => (
                  <span
                    key={role}
                    className={cn(
                      "inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium border",
                      getRoleBgClass(role),
                    )}
                  >
                    {role}
                  </span>
                ))}
              </div>
              {!compact && hero.laning.length > 0 && (
                <p className="mt-1 text-xs text-[#8899BB] truncate">
                  {hero.laning[0]}
                </p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
