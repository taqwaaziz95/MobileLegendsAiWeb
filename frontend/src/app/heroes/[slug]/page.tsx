"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Swords, MapPin, Star } from "lucide-react";
import { useHero } from "@/hooks/useQueries";
import { HeroDetailSkeleton } from "@/components/ui/Skeleton";
import { HeroCard } from "@/components/heroes/HeroCard";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/Card";
import { getRoleBgClass } from "@/lib/utils";

interface HeroDetailPageProps {
  params: Promise<{ slug: string }>;
}

function StatBar({
  label,
  value,
  max = 100,
  color,
}: {
  label: string;
  value: number;
  max?: number;
  color: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[#8899BB] w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-[#1e2d47] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-white w-8 text-right">{value}</span>
    </div>
  );
}

export default function HeroDetailPage({ params }: HeroDetailPageProps) {
  const { slug } = use(params);
  const { data: hero, isLoading } = useHero(slug);

  if (isLoading) return <HeroDetailSkeleton />;
  if (!hero)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="font-heading text-2xl font-bold text-white mb-2">
            Hero not found
          </h2>
          <Link href="/heroes" className="text-[#6D4AFF] hover:text-[#8B6FFF]">
            Back to Heroes
          </Link>
        </div>
      </div>
    );

  const roles = hero.heroClass.split(",").map((r) => r.trim());

  return (
    <div className="min-h-screen bg-[#070B14]">
      {/* Banner */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1220] via-[#111827] to-[#0D1220]" />
        {hero.portrait && (
          <Image
            src={hero.portrait}
            alt={hero.heroName}
            fill
            className="object-cover object-top opacity-30"
            unoptimized
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/60 to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-4 sm:left-8">
          <Link
            href="/heroes"
            className="flex items-center gap-2 text-sm text-[#8899BB] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Heroes
          </Link>
        </div>

        {/* Hero info overlay */}
        <div className="absolute bottom-6 left-4 sm:left-8 flex items-end gap-6">
          <div className="relative h-24 w-24 rounded-2xl overflow-hidden border-2 border-[#6D4AFF]/50 shadow-xl shadow-[#6D4AFF]/20 flex-shrink-0">
            {hero.portrait ? (
              <Image
                src={hero.portrait}
                alt={hero.heroName}
                fill
                className="object-cover object-top"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#111827] text-3xl">
                {hero.heroName.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-2">
              {hero.heroName}
            </h1>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <span
                  key={role}
                  className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold border ${getRoleBgClass(role)}`}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-[#8899BB]" />
                  <span className="text-[#8899BB]">Lane:</span>
                  <span className="text-white">{hero.laning.join(", ")}</span>
                </div>
                {hero.speciality.length > 0 && (
                  <div className="flex items-start gap-2 text-sm">
                    <Star className="h-4 w-4 text-[#8899BB] mt-0.5" />
                    <span className="text-[#8899BB]">Specialty:</span>
                    <div className="flex flex-wrap gap-1">
                      {hero.speciality.map((s) => (
                        <Badge key={s} variant="accent">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Dummy Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Base Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <StatBar label="Durability" value={65} color="#4A90D9" />
                <StatBar label="Offense" value={80} color="#E57C3B" />
                <StatBar label="Ability Effect" value={55} color="#9B59B6" />
                <StatBar label="Difficulty" value={45} color="#F39C12" />
              </CardContent>
            </Card>

            {/* Counter this hero */}
            <Link href={`/counter?enemy=${hero.uid}`}>
              <div className="flex items-center gap-3 rounded-xl border border-[#6D4AFF]/30 bg-[#6D4AFF]/10 px-4 py-3 hover:bg-[#6D4AFF]/20 transition-colors cursor-pointer">
                <Swords className="h-5 w-5 text-[#8B6FFF]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Find Counters
                  </p>
                  <p className="text-xs text-[#8899BB]">
                    Against {hero.heroName}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                {hero.skills && hero.skills.length > 0 ? (
                  <div className="space-y-4">
                    {hero.skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex gap-4 p-3 rounded-lg bg-[#0D1220] border border-[#1e2d47]"
                      >
                        <div className="h-12 w-12 rounded-lg bg-[#1a2436] border border-[#2d4060] flex items-center justify-center flex-shrink-0 text-lg">
                          {skill.type === "passive"
                            ? "⚡"
                            : skill.type === "ultimate"
                              ? "🔱"
                              : "✨"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-white">
                              {skill.name}
                            </h4>
                            <Badge variant="muted">{skill.type}</Badge>
                          </div>
                          {skill.description && (
                            <p className="text-xs text-[#8899BB] leading-relaxed">
                              {skill.description}
                            </p>
                          )}
                          {skill.cooldown && (
                            <p className="text-xs text-[#6D4AFF] mt-1">
                              CD: {skill.cooldown}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#8899BB]">
                    Skill data not available yet.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Counters */}
            {hero.counteredBy && hero.counteredBy.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Strong Against</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {hero.counteredBy
                      .slice(0, 6)
                      .map((c) =>
                        c.counterHero ? (
                          <HeroCard key={c.id} hero={c.counterHero} compact />
                        ) : null,
                      )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Tips & Tricks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-[#6D4AFF]/10 border border-[#6D4AFF]/20">
                    <p className="text-xs font-semibold text-[#8B6FFF] mb-1">
                      Beginner Tip
                    </p>
                    <p className="text-sm text-[#8899BB]">
                      Focus on learning the basic combos before attempting
                      advanced mechanics.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20">
                    <p className="text-xs font-semibold text-[#00D4FF] mb-1">
                      Advanced Tip
                    </p>
                    <p className="text-sm text-[#8899BB]">
                      Master positioning and timing for maximum impact in team
                      fights.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
