"use client";

export function HeroCardSkeleton() {
  return (
    <div className="rounded-xl border border-[#1e2d47] bg-[#111827] p-4 flex flex-col items-center text-center animate-pulse">
      <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-lg bg-[#1a2436] mb-3" />
      <div className="h-4 w-20 rounded bg-[#1a2436] mb-2" />
      <div className="h-5 w-16 rounded-md bg-[#1a2436]" />
    </div>
  );
}

export function ItemCardSkeleton() {
  return (
    <div className="rounded-xl border border-[#1e2d47] bg-[#111827] p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-12 w-12 rounded-lg bg-[#1a2436] flex-shrink-0" />
        <div className="flex-1">
          <div className="h-4 w-32 rounded bg-[#1a2436] mb-2" />
          <div className="h-3 w-20 rounded bg-[#1a2436]" />
        </div>
      </div>
      <div className="h-3 w-full rounded bg-[#1a2436] mb-2" />
      <div className="h-3 w-3/4 rounded bg-[#1a2436]" />
    </div>
  );
}

export function HeroDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-72 w-full bg-[#0D1220]" />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="h-10 w-48 rounded bg-[#1a2436] mb-4" />
        <div className="h-4 w-72 rounded bg-[#1a2436] mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-40 rounded-xl bg-[#111827]" />
          ))}
        </div>
      </div>
    </div>
  );
}
