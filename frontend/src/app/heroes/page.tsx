"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Filter, SlidersHorizontal } from "lucide-react";
import { useHeroes } from "@/hooks/useQueries";
import { HeroCard } from "@/components/heroes/HeroCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { HeroCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { HERO_ROLES, HERO_LANES } from "@/lib/constants";

const ALL_ROLES = ["All", ...HERO_ROLES];
const ALL_LANES = ["All", ...HERO_LANES];

export default function HeroesPage() {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedLane, setSelectedLane] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading } = useHeroes({
    search: search || undefined,
    role: selectedRole !== "All" ? selectedRole : undefined,
    lane: selectedLane !== "All" ? selectedLane : undefined,
    limit: 100,
  });

  const heroes = data?.data ?? [];

  return (
    <div className="min-h-screen bg-[#070B14]">
      {/* Header */}
      <div className="border-b border-[#1e2d47] bg-[#0D1220]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl sm:text-4xl font-bold text-white mb-2"
          >
            Heroes
          </motion.h1>
          <p className="text-[#8899BB]">
            Find and master your favorite heroes.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search heroes..."
            className="flex-1 max-w-md"
            size="md"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all",
              showFilters
                ? "border-[#6D4AFF] bg-[#6D4AFF]/10 text-[#8B6FFF]"
                : "border-[#1e2d47] bg-[#111827] text-[#8899BB] hover:text-white hover:border-[#2d4060]",
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 rounded-xl border border-[#1e2d47] bg-[#111827] p-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Role Filter */}
              <div>
                <p className="text-xs font-semibold text-[#8899BB] uppercase tracking-wider mb-3">
                  Role
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_ROLES.map((role) => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-sm font-medium border transition-all",
                        selectedRole === role
                          ? "bg-[#6D4AFF]/20 border-[#6D4AFF]/50 text-[#8B6FFF]"
                          : "bg-transparent border-[#1e2d47] text-[#8899BB] hover:text-white hover:border-[#2d4060]",
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
              {/* Lane Filter */}
              <div>
                <p className="text-xs font-semibold text-[#8899BB] uppercase tracking-wider mb-3">
                  Lane
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_LANES.map((lane) => (
                    <button
                      key={lane}
                      onClick={() => setSelectedLane(lane)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-sm font-medium border transition-all",
                        selectedLane === lane
                          ? "bg-[#00D4FF]/20 border-[#00D4FF]/50 text-[#00D4FF]"
                          : "bg-transparent border-[#1e2d47] text-[#8899BB] hover:text-white hover:border-[#2d4060]",
                      )}
                    >
                      {lane}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#8899BB]">
            {isLoading ? "Loading..." : `${heroes.length} heroes`}
          </p>
          {(selectedRole !== "All" || selectedLane !== "All" || search) && (
            <button
              onClick={() => {
                setSelectedRole("All");
                setSelectedLane("All");
                setSearch("");
              }}
              className="text-xs text-[#6D4AFF] hover:text-[#8B6FFF] transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Hero Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {[...Array(18)].map((_, i) => (
              <HeroCardSkeleton key={i} />
            ))}
          </div>
        ) : heroes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-heading text-xl font-semibold text-white mb-2">
              No heroes found
            </h3>
            <p className="text-[#8899BB]">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {heroes.map((hero, i) => (
              <HeroCard key={hero.id} hero={hero} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
