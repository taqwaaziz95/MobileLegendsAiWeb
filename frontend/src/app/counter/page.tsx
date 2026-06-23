"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Swords,
  X,
  Plus,
  Zap,
  Target,
  Shield,
  Loader2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Package,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useHeroes, useCounterAnalysis } from "@/hooks/useQueries";
import { useCounterStore } from "@/store/counterStore";
import { SearchBar } from "@/components/ui/SearchBar";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/Card";
import { cn, getRoleBgClass } from "@/lib/utils";
import type {
  Hero,
  CounterRecommendation,
  ItemRecommendation,
  HeroItemRecommendation,
} from "@/types";

// ─── Enemy Chip ───────────────────────────────────────────────────────────────
function EnemyChip({ hero, onRemove }: { hero: Hero; onRemove: () => void }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 group"
    >
      <div className="relative h-8 w-8 rounded-lg overflow-hidden bg-[#111827] flex-shrink-0">
        {hero.portrait ? (
          <Image
            src={hero.portrait}
            alt={hero.heroName}
            fill
            className="object-cover object-top"
            unoptimized
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs">
            {hero.heroName.charAt(0)}
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-white truncate">
          {hero.heroName}
        </p>
        <p className="text-xs text-[#8899BB] truncate">
          {hero.heroClass.split(",")[0]}
        </p>
      </div>
      <button
        onClick={onRemove}
        className="rounded p-0.5 text-red-400 hover:bg-red-500/20 transition-colors opacity-0 group-hover:opacity-100"
        aria-label={`Remove ${hero.heroName}`}
      >
        <X className="h-3 w-3" />
      </button>
    </motion.div>
  );
}

// ─── Score Bar ────────────────────────────────────────────────────────────────
function ScoreBar({ score, label }: { score: number; label: string }) {
  const pct = Math.round(score);
  const color = pct >= 75 ? "#27AE60" : pct >= 55 ? "#FFC857" : "#E57C3B";
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-[#8899BB]">{label}</span>
        <span className="font-semibold" style={{ color }}>
          {pct}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1e2d47] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

// ─── Per-Hero Counter Item Chip ───────────────────────────────────────────────
function CounterItemChip({ rec }: { rec: HeroItemRecommendation }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 p-2 rounded-lg border transition-all",
        rec.isSynergy
          ? "border-[#6D4AFF]/40 bg-[#6D4AFF]/10"
          : "border-[#1e2d47] bg-[#0D1220]",
      )}
    >
      {/* Item icon placeholder */}
      <div
        className={cn(
          "h-9 w-9 rounded-md flex items-center justify-center text-base flex-shrink-0 border",
          rec.isSynergy
            ? "bg-[#6D4AFF]/20 border-[#6D4AFF]/30"
            : "bg-[#111827] border-[#1e2d47]",
        )}
      >
        ⚔️
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-semibold text-white truncate">
            {rec.item.itemName}
          </p>
          {rec.isSynergy && (
            <span className="flex-shrink-0 text-[10px] px-1 py-0.5 rounded bg-[#6D4AFF]/30 text-[#8B6FFF] font-medium">
              ★ SYNERGY
            </span>
          )}
        </div>
        <p className="text-[10px] text-[#8899BB] truncate mt-0.5 leading-tight">
          {rec.primaryReason}
        </p>
        {rec.effectiveAgainst.length > 0 && (
          <p className="text-[10px] text-[#00D4FF] truncate mt-0.5">
            vs {rec.effectiveAgainst.join(", ")}
          </p>
        )}
      </div>
      {rec.item.cost && (
        <span className="text-[10px] text-[#FFC857] flex-shrink-0 font-medium">
          {rec.item.cost}g
        </span>
      )}
    </div>
  );
}

// ─── Counter Result Card ──────────────────────────────────────────────────────
function CounterResultCard({
  rec,
  rank,
}: {
  rec: CounterRecommendation;
  rank: number;
}) {
  const [expanded, setExpanded] = useState(rank === 0); // first hero expanded by default
  const score = Math.round(rec.counterScore);
  const scoreColor =
    score >= 75 ? "#27AE60" : score >= 55 ? "#FFC857" : "#E57C3B";
  const synergyCount = rec.counterItems.filter((i) => i.isSynergy).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.08 }}
      className={cn(
        "rounded-xl border bg-[#111827] transition-all duration-300",
        expanded
          ? "border-[#6D4AFF]/40 shadow-lg shadow-[#6D4AFF]/5"
          : "border-[#1e2d47]",
      )}
    >
      {/* ── Card Header ── */}
      <div
        className="flex items-start gap-3 p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Rank badge */}
        <div className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D1220] text-xs font-bold text-[#8899BB]">
          #{rank + 1}
        </div>

        {/* Hero avatar */}
        <div className="relative h-14 w-14 rounded-xl overflow-hidden border border-[#1e2d47] flex-shrink-0">
          {rec.hero.portrait ? (
            <Image
              src={rec.hero.portrait}
              alt={rec.hero.heroName}
              fill
              className="object-cover object-top"
              unoptimized
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0D1220] text-xl">
              {rec.hero.heroName.charAt(0)}
            </div>
          )}
        </div>

        {/* Summary info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-semibold text-white truncate">
              {rec.hero.heroName}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-sm font-bold" style={{ color: scoreColor }}>
                {score}%
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4 text-[#8899BB]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#8899BB]" />
              )}
            </div>
          </div>

          {/* Role badges */}
          <div className="flex flex-wrap gap-1 mb-2">
            {rec.hero.heroClass.split(",").map((r) => (
              <span
                key={r}
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded border",
                  getRoleBgClass(r.trim()),
                )}
              >
                {r.trim()}
              </span>
            ))}
          </div>

          {/* Score bars */}
          <div className="space-y-1.5">
            <ScoreBar score={rec.heroCounterScore} label="Counter Score" />
            <ScoreBar score={rec.winRate} label="Est. Win Rate" />
          </div>

          {/* Item count pill */}
          {!expanded && rec.counterItems.length > 0 && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-[#8899BB]">
              <Package className="h-3 w-3" />
              <span>{rec.counterItems.length} counter items</span>
              {synergyCount > 0 && (
                <span className="text-[#6D4AFF]">· {synergyCount} synergy</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Expanded Panel ── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-[#1e2d47] pt-4 space-y-4">
              {/* Why this hero */}
              {rec.reasons.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[#8899BB] uppercase tracking-wider mb-2">
                    Why pick {rec.hero.heroName}?
                  </p>
                  <ul className="space-y-1">
                    {rec.reasons.map((r, i) => (
                      <li
                        key={i}
                        className="text-xs text-[#8899BB] flex items-start gap-1.5"
                      >
                        <span className="text-[#6D4AFF] mt-0.5 flex-shrink-0">
                          •
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Counter items for THIS hero */}
              {rec.counterItems.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#FFC857]" />
                    <p className="text-xs font-semibold text-[#FFC857] uppercase tracking-wider">
                      Recommended Build vs This Enemy Comp
                    </p>
                    {synergyCount > 0 && (
                      <span className="text-xs text-[#6D4AFF] ml-auto">
                        {synergyCount} synergy item{synergyCount > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {rec.counterItems.map((ci) => (
                      <CounterItemChip key={ci.item.id} rec={ci} />
                    ))}
                  </div>
                  <p className="text-[10px] text-[#4a5a7a] mt-2">
                    ★ Synergy = item both counters the enemy AND fits this
                    hero's playstyle
                  </p>
                </div>
              )}

              {/* Hero detail link */}
              <Link
                href={`/heroes/${rec.hero.uid}`}
                className="flex items-center justify-center gap-1.5 text-xs text-[#6D4AFF] hover:text-[#8B6FFF] transition-colors pt-1"
                onClick={(e) => e.stopPropagation()}
              >
                View full hero profile →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CounterPage() {
  const [search, setSearch] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const { selectedEnemies, addEnemy, removeEnemy, clearEnemies } =
    useCounterStore();
  const { data: heroesData } = useHeroes({
    search: search || undefined,
    limit: 20,
  });
  const { mutate: analyze, data: analysis, isPending } = useCounterAnalysis();

  const heroes = heroesData?.data ?? [];

  const handleAnalyze = () => {
    if (selectedEnemies.length === 0) return;
    analyze({ enemyIds: selectedEnemies.map((h) => h.id) });
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      {/* Header */}
      <div className="border-b border-[#1e2d47] bg-[#0D1220]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D4AFF] to-[#00D4FF]">
              <Swords className="h-5 w-5 text-white" />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-3xl sm:text-4xl font-bold text-white"
            >
              Counter Intelligence
            </motion.h1>
          </div>
          <p className="text-[#8899BB]">
            Each recommended hero gets a personalized item build tailored to
            counter this enemy lineup.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── LEFT: Enemy Selection Panel ── */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Enemy Heroes</CardTitle>
                  <span className="text-xs text-[#8899BB]">
                    {selectedEnemies.length}/5
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                {/* Selected enemies */}
                <div className="min-h-[80px] mb-4">
                  <AnimatePresence>
                    {selectedEnemies.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {selectedEnemies.map((hero) => (
                          <EnemyChip
                            key={hero.id}
                            hero={hero}
                            onRemove={() => removeEnemy(hero.id)}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex h-20 items-center justify-center rounded-xl border border-dashed border-[#1e2d47] text-sm text-[#4a5a7a]">
                        Add up to 5 enemy heroes
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Add hero picker */}
                {selectedEnemies.length < 5 && (
                  <button
                    onClick={() => setShowPicker(!showPicker)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#2d4060] py-2.5 text-sm text-[#8899BB] hover:border-[#6D4AFF] hover:text-[#8B6FFF] transition-all"
                  >
                    <Plus className="h-4 w-4" />
                    Add Enemy Hero
                  </button>
                )}

                {/* Hero picker dropdown */}
                <AnimatePresence>
                  {showPicker && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 space-y-3"
                    >
                      <SearchBar
                        value={search}
                        onChange={setSearch}
                        placeholder="Search heroes..."
                        size="sm"
                      />
                      <div className="max-h-64 overflow-y-auto space-y-1 rounded-lg">
                        {heroes.map((hero) => {
                          const isSelected = selectedEnemies.some(
                            (e) => e.id === hero.id,
                          );
                          return (
                            <button
                              key={hero.id}
                              disabled={isSelected}
                              onClick={() => {
                                addEnemy(hero);
                                setShowPicker(false);
                                setSearch("");
                              }}
                              className={cn(
                                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all",
                                isSelected
                                  ? "opacity-40 cursor-not-allowed"
                                  : "hover:bg-[#1a2436] cursor-pointer",
                              )}
                            >
                              <div className="relative h-8 w-8 rounded-lg overflow-hidden bg-[#0D1220] flex-shrink-0">
                                {hero.portrait ? (
                                  <Image
                                    src={hero.portrait}
                                    alt={hero.heroName}
                                    fill
                                    className="object-cover object-top"
                                    unoptimized
                                  />
                                ) : (
                                  <span className="flex h-full w-full items-center justify-center text-xs">
                                    {hero.heroName.charAt(0)}
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                  {hero.heroName}
                                </p>
                                <p className="text-xs text-[#8899BB] truncate">
                                  {hero.heroClass}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="mt-4 flex gap-3">
                  {selectedEnemies.length > 0 && (
                    <button
                      onClick={clearEnemies}
                      className="flex-1 py-2 rounded-xl border border-[#1e2d47] text-sm text-[#8899BB] hover:text-white hover:border-[#2d4060] transition-all"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={handleAnalyze}
                    disabled={selectedEnemies.length === 0 || isPending}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />{" "}
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4" /> Find Counters
                      </>
                    )}
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Counter score formula */}
            <Card>
              <CardHeader>
                <CardTitle>Score Formula</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  {
                    label: "Hero Counter Score",
                    weight: "×40%",
                    color: "#6D4AFF",
                  },
                  {
                    label: "Item Counter Score",
                    weight: "×30%",
                    color: "#00D4FF",
                  },
                  { label: "Win Rate", weight: "×20%", color: "#27AE60" },
                  { label: "Meta Strength", weight: "×10%", color: "#FFC857" },
                ].map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-[#8899BB]">{f.label}</span>
                    <span className="font-bold" style={{ color: f.color }}>
                      {f.weight}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#1e2d47]">
                  <p className="text-[10px] text-[#4a5a7a] leading-relaxed">
                    Item synergy = item counters the enemy AND suits this hero's
                    class. Synergy items are scored higher and shown first.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ── RIGHT: Results ── */}
          <div className="lg:col-span-2">
            {!analysis && !isPending && (
              <div className="flex h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-[#1e2d47] text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6D4AFF]/10 border border-[#6D4AFF]/20">
                  <Swords className="h-8 w-8 text-[#6D4AFF]" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white mb-2">
                  Select Enemy Heroes
                </h3>
                <p className="text-[#8899BB] max-w-xs text-sm">
                  Each recommended hero will get a personalized item build
                  tailored to counter your specific enemy lineup.
                </p>
              </div>
            )}

            {isPending && (
              <div className="flex h-96 flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-[#6D4AFF]" />
                <div className="text-center">
                  <p className="text-white font-semibold mb-1">
                    Analyzing enemy lineup...
                  </p>
                  <p className="text-[#8899BB] text-sm">
                    Building personalized item sets per counter hero
                  </p>
                </div>
              </div>
            )}

            {analysis && !isPending && (
              <div className="space-y-8">
                {/* Recommended Heroes with Per-Hero Items */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-[#6D4AFF]" />
                    <h2 className="font-heading text-xl font-bold text-white">
                      Recommended Heroes
                    </h2>
                    <span className="text-xs text-[#8899BB] ml-auto">
                      Click a card to see their item build
                    </span>
                  </div>
                  <div className="space-y-3">
                    {analysis.recommendedHeroes.map((rec, i) => (
                      <CounterResultCard key={rec.hero.id} rec={rec} rank={i} />
                    ))}
                  </div>
                </div>

                {/* Global Top Items (union across all heroes) */}
                {analysis.recommendedItems.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="h-5 w-5 text-[#FFC857]" />
                      <h2 className="font-heading text-xl font-bold text-white">
                        Top Counter Items
                      </h2>
                      <span className="text-xs text-[#8899BB] ml-auto">
                        Most recommended across all counter heroes
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {analysis.recommendedItems.map((rec, i) => (
                        <motion.div
                          key={rec.item.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="flex items-center gap-3 p-3 rounded-xl border border-[#1e2d47] bg-[#111827]"
                        >
                          <div className="h-12 w-12 rounded-lg bg-[#0D1220] border border-[#1e2d47] flex items-center justify-center text-xl flex-shrink-0">
                            ⚔️
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white truncate">
                              {rec.item.itemName}
                            </p>
                            <p className="text-xs text-[#8899BB] truncate">
                              {rec.item.itemCategory}
                            </p>
                            {rec.reasons[0] && (
                              <p className="text-xs text-[#6D4AFF] mt-0.5 truncate">
                                {rec.reasons[0]}
                              </p>
                            )}
                          </div>
                          {rec.item.cost && (
                            <span className="text-xs text-[#FFC857] flex-shrink-0 font-medium">
                              {rec.item.cost}g
                            </span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Strategy */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="h-5 w-5 text-[#00D4FF]" />
                    <h2 className="font-heading text-xl font-bold text-white">
                      Counter Strategy
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        label: "Early Game",
                        text: analysis.strategy.earlyGame,
                        color: "#27AE60",
                      },
                      {
                        label: "Mid Game",
                        text: analysis.strategy.midGame,
                        color: "#FFC857",
                      },
                      {
                        label: "Late Game",
                        text: analysis.strategy.lateGame,
                        color: "#E57C3B",
                      },
                      {
                        label: "Team Fight",
                        text: analysis.strategy.teamFight,
                        color: "#6D4AFF",
                      },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="p-4 rounded-xl border border-[#1e2d47] bg-[#111827]"
                        style={{ borderLeftColor: s.color, borderLeftWidth: 3 }}
                      >
                        <p
                          className="text-xs font-semibold mb-1.5 uppercase tracking-wide"
                          style={{ color: s.color }}
                        >
                          {s.label}
                        </p>
                        <p className="text-sm text-[#8899BB] leading-relaxed">
                          {s.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
