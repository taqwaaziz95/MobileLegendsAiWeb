"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import type { Hero, Item, CounterAnalysis } from "@/types";

// --- Heroes ---
export function useHeroes(params?: {
  search?: string;
  role?: string;
  lane?: string;
  page?: number;
  limit?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params?.search) searchParams.set("search", params.search);
  if (params?.role) searchParams.set("role", params.role);
  if (params?.lane) searchParams.set("lane", params.lane);
  if (params?.page) searchParams.set("page", params.page.toString());
  if (params?.limit) searchParams.set("limit", params.limit.toString());

  return useQuery<{ data: Hero[]; meta: { total: number } }>({
    queryKey: ["heroes", params],
    queryFn: () => fetch(`/api/heroes?${searchParams}`).then((r) => r.json()),
  });
}

export function useHero(slug: string) {
  return useQuery<Hero>({
    queryKey: ["hero", slug],
    queryFn: () => fetch(`/api/heroes/${slug}`).then((r) => r.json()),
    enabled: !!slug,
  });
}

// --- Items ---
export function useItems(params?: {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params?.search) searchParams.set("search", params.search);
  if (params?.category) searchParams.set("category", params.category);
  if (params?.page) searchParams.set("page", params.page.toString());
  if (params?.limit) searchParams.set("limit", params.limit.toString());

  return useQuery<{ data: Item[]; meta: { total: number } }>({
    queryKey: ["items", params],
    queryFn: () => fetch(`/api/items?${searchParams}`).then((r) => r.json()),
  });
}

export function useItem(id: string) {
  return useQuery<Item>({
    queryKey: ["item", id],
    queryFn: () => fetch(`/api/items/${id}`).then((r) => r.json()),
    enabled: !!id,
  });
}

// --- Counter Intelligence ---
export function useCounterAnalysis() {
  return useMutation<CounterAnalysis, Error, { enemyIds: string[] }>({
    mutationFn: (body) =>
      fetch("/api/counter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).then((r) => r.json()),
  });
}
