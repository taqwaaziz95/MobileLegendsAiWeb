"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Coins } from "lucide-react";
import { useItem } from "@/hooks/useQueries";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/Card";

interface ItemDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ItemDetailPage({ params }: ItemDetailPageProps) {
  const { id } = use(params);
  const { data: item, isLoading } = useItem(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#070B14] animate-pulse">
        <div className="h-32 bg-[#0D1220]" />
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="h-10 w-48 rounded bg-[#111827] mb-4" />
          <div className="h-4 w-72 rounded bg-[#111827]" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚔️</div>
          <h2 className="font-heading text-2xl font-bold text-white mb-2">
            Item not found
          </h2>
          <Link href="/items" className="text-[#6D4AFF] hover:text-[#8B6FFF]">
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14]">
      {/* Header */}
      <div className="border-b border-[#1e2d47] bg-[#0D1220]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/items"
            className="flex items-center gap-2 text-sm text-[#8899BB] hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Items
          </Link>

          <div className="flex items-start gap-6">
            <div className="h-20 w-20 rounded-2xl bg-[#111827] border border-[#1e2d47] flex items-center justify-center text-4xl flex-shrink-0">
              ⚔️
            </div>
            <div>
              <h1 className="font-heading text-3xl font-bold text-white mb-2">
                {item.itemName}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="muted">{item.itemCategory}</Badge>
                <Badge variant="accent">Tier {item.itemTier}</Badge>
                {item.cost && (
                  <div className="flex items-center gap-1 text-sm text-[#FFC857]">
                    <Coins className="h-4 w-4" />
                    {item.cost}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Modifiers */}
          {item.modifiers && item.modifiers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {item.modifiers.map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-[#8899BB]">{mod.stat}</span>
                    <span className="text-sm font-semibold text-[#00D4FF]">
                      +{mod.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Passives */}
          {item.passives && item.passives.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Passive Abilities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {item.passives.map((passive) => (
                  <div key={passive.id}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#FFC857]">
                        {passive.name}
                      </span>
                      <Badge variant="accent">
                        {passive.type.replace(/_/g, " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#8899BB] leading-relaxed">
                      {passive.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Build Path */}
          {item.buildPath && item.buildPath.length > 0 && (
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Build Path</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-4">
                  {item.buildPath.map((bp, i) => (
                    <div key={bp.id} className="flex items-center gap-2">
                      {i > 0 && <span className="text-[#6D4AFF]">+</span>}
                      <div className="flex flex-col items-center gap-1">
                        <div className="h-12 w-12 rounded-lg bg-[#0D1220] border border-[#1e2d47] flex items-center justify-center text-xl">
                          ⚙️
                        </div>
                        <span className="text-xs text-[#8899BB] text-center max-w-16 truncate">
                          {bp.component}
                        </span>
                        {bp.cost && (
                          <span className="text-xs text-[#FFC857]">
                            {bp.cost}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  {item.buildPath.length > 0 && (
                    <>
                      <span className="text-[#6D4AFF] text-xl">=</span>
                      <div className="flex flex-col items-center gap-1">
                        <div className="h-12 w-12 rounded-lg bg-[#6D4AFF]/20 border border-[#6D4AFF]/40 flex items-center justify-center text-xl">
                          ⚔️
                        </div>
                        <span className="text-xs text-white text-center max-w-16 truncate">
                          {item.itemName}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
