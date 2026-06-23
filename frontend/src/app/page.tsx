"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search,
  Swords,
  ChevronRight,
  Shield,
  Zap,
  Trophy,
  Target,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATS_DISPLAY } from "@/lib/constants";
import { HeroCard } from "@/components/heroes/HeroCard";
import { useHeroes } from "@/hooks/useQueries";

function StatCounter({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <span className="font-heading text-3xl sm:text-4xl font-bold gradient-text">
        {value}
      </span>
      <span className="text-sm text-[#8899BB] mt-1">{label}</span>
    </motion.div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group rounded-2xl border border-[#1e2d47] bg-[#111827] p-6 hover:border-[#6D4AFF]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#6D4AFF]/5"
    >
      <div
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl"
        style={{
          backgroundColor: `${color}20`,
          border: `1px solid ${color}30`,
        }}
      >
        <Icon className="h-6 w-6" style={{ color }} />
      </div>
      <h3 className="font-heading text-lg font-semibold text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-[#8899BB] leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const { data: heroesData } = useHeroes({ limit: 8 });
  const popularHeroes = heroesData?.data ?? [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/heroes?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[#070B14]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#6D4AFF]/10 via-transparent to-[#00D4FF]/5" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(109,74,255,0.3) 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#6D4AFF]/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#00D4FF]/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#6D4AFF]/30 bg-[#6D4AFF]/10 px-4 py-1.5 text-sm text-[#8B6FFF]"
            >
              <Zap className="h-3.5 w-3.5" />
              The Ultimate MLBB Companion
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            >
              Master Every <span className="gradient-text">Matchup.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-xl text-[#8899BB] max-w-xl mb-10 leading-relaxed"
            >
              Discover heroes, builds, counters, and item strategies to dominate
              the Land of Dawn.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onSubmit={handleSearch}
              className="flex gap-3 mb-8 max-w-lg"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#8899BB] pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search heroes, items..."
                  className="w-full h-14 rounded-2xl border border-[#1e2d47] bg-[#111827]/80 backdrop-blur pl-12 pr-4 text-white placeholder-[#4a5a7a] focus:border-[#6D4AFF] focus:outline-none focus:ring-1 focus:ring-[#6D4AFF]/50 transition-all"
                />
              </div>
              <button
                type="submit"
                className="h-14 px-6 rounded-2xl bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] text-white font-semibold hover:opacity-90 transition-all"
              >
                Search
              </button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/heroes"
                className="group flex items-center gap-2 rounded-xl border border-[#6D4AFF]/40 bg-[#6D4AFF]/10 px-6 py-3 text-[#8B6FFF] font-semibold hover:bg-[#6D4AFF]/20 hover:border-[#6D4AFF] transition-all"
              >
                <Shield className="h-5 w-5" />
                Explore Heroes
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/counter"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] px-6 py-3 text-white font-semibold hover:shadow-lg hover:shadow-[#6D4AFF]/30 hover:scale-105 transition-all"
              >
                <Swords className="h-5 w-5" />
                Counter Finder
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-[#1e2d47] bg-[#0D1220]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS_DISPLAY.map((stat) => (
              <StatCounter
                key={stat.key}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR HEROES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-heading text-2xl sm:text-3xl font-bold text-white"
              >
                Popular Heroes
              </motion.h2>
              <p className="text-[#8899BB] mt-1">Most picked this season</p>
            </div>
            <Link
              href="/heroes"
              className="flex items-center gap-1 text-sm text-[#6D4AFF] hover:text-[#8B6FFF] transition-colors font-medium"
            >
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-4">
            {popularHeroes.length > 0
              ? popularHeroes.map((hero, i) => (
                  <HeroCard key={hero.id} hero={hero} index={i} />
                ))
              : [...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#1e2d47] bg-[#111827] p-4 h-36 animate-pulse"
                  />
                ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0D1220]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4"
            >
              Everything You Need to{" "}
              <span className="gradient-text">Dominate</span>
            </motion.h2>
            <p className="text-[#8899BB] max-w-xl mx-auto">
              From beginner guides to high-level draft strategies — we have you
              covered.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Hero Database",
                description:
                  "Comprehensive info on all 128+ heroes including skills, stats, and lore.",
                color: "#6D4AFF",
              },
              {
                icon: Swords,
                title: "Counter Intelligence",
                description:
                  "AI-powered engine that recommends optimal counters for any enemy lineup.",
                color: "#00D4FF",
              },
              {
                icon: Trophy,
                title: "Build Paths",
                description:
                  "Optimized item builds for every role, playstyle, and matchup.",
                color: "#FFC857",
              },
              {
                icon: Target,
                title: "Meta Analysis",
                description:
                  "Real-time win rates and pick rates to stay ahead of the meta.",
                color: "#27AE60",
              },
            ].map((feat, i) => (
              <FeatureCard key={feat.title} {...feat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-[#6D4AFF]/30 bg-gradient-to-br from-[#6D4AFF]/20 to-[#00D4FF]/10 p-10 text-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-80 bg-[#6D4AFF]/20 blur-3xl rounded-full" />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
                Find the Perfect Counter
              </h2>
              <p className="text-[#8899BB] mb-8 max-w-md mx-auto">
                Select enemy heroes and get instant counter recommendations
                powered by our intelligence engine.
              </p>
              <Link
                href="/counter"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] px-8 py-4 text-lg font-bold text-white hover:shadow-2xl hover:shadow-[#6D4AFF]/30 hover:scale-105 transition-all"
              >
                <Swords className="h-5 w-5" />
                Launch Counter Finder
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
