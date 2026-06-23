"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { useItems } from "@/hooks/useQueries";
import { SearchBar } from "@/components/ui/SearchBar";
import { ItemCardSkeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { ITEM_CATEGORIES } from "@/lib/constants";

const ALL_CATS = ["All", ...ITEM_CATEGORIES];

function ItemCard({
  item,
  index,
}: {
  item: import("@/types").Item;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ y: -3 }}
    >
      <Link href={`/items/${item.itemId}`}>
        <div className="group rounded-xl border border-[#1e2d47] bg-[#111827] p-4 hover:border-[#6D4AFF]/40 hover:shadow-lg hover:shadow-[#6D4AFF]/5 transition-all duration-300 cursor-pointer">
          <div className="flex items-start gap-3">
            <div className="relative h-14 w-14 rounded-lg bg-[#0D1220] border border-[#1e2d47] overflow-hidden flex-shrink-0 flex items-center justify-center">
              <span className="text-2xl">⚔️</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white group-hover:text-[#6D4AFF] transition-colors truncate mb-1">
                {item.itemName}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="muted">{item.itemCategory}</Badge>
                {item.cost && (
                  <span className="text-xs text-[#FFC857]">💰 {item.cost}</span>
                )}
              </div>
              {item.summary && (
                <p className="text-xs text-[#8899BB] truncate">
                  {item.summary}
                </p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ItemsPage() {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading } = useItems({
    search: search || undefined,
    category: selectedCat !== "All" ? selectedCat : undefined,
    limit: 200,
  });

  const items = data?.data ?? [];

  return (
    <div className="min-h-screen bg-[#070B14]">
      <div className="border-b border-[#1e2d47] bg-[#0D1220]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl sm:text-4xl font-bold text-white mb-2"
          >
            Items
          </motion.h1>
          <p className="text-[#8899BB]">Browse all items and their effects.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search items..."
            className="flex-1 max-w-md"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all",
              showFilters
                ? "border-[#6D4AFF] bg-[#6D4AFF]/10 text-[#8B6FFF]"
                : "border-[#1e2d47] bg-[#111827] text-[#8899BB] hover:text-white",
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Category
          </button>
        </div>

        {/* Category Filter */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 rounded-xl border border-[#1e2d47] bg-[#111827] p-4"
          >
            <div className="flex flex-wrap gap-2">
              {ALL_CATS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium border transition-all",
                    selectedCat === cat
                      ? "bg-[#FFC857]/20 border-[#FFC857]/50 text-[#FFC857]"
                      : "bg-transparent border-[#1e2d47] text-[#8899BB] hover:text-white",
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#8899BB]">
            {isLoading ? "Loading..." : `${items.length} items`}
          </p>
          {(selectedCat !== "All" || search) && (
            <button
              onClick={() => {
                setSelectedCat("All");
                setSearch("");
              }}
              className="text-xs text-[#6D4AFF] hover:text-[#8B6FFF] transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <ItemCardSkeleton key={i} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-heading text-xl font-semibold text-white mb-2">
              No items found
            </h3>
            <p className="text-[#8899BB]">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
