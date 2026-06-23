import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .trim();
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function getRoleColor(role: string): string {
  const colors: Record<string, string> = {
    tank: "#4A90D9",
    fighter: "#E57C3B",
    assassin: "#9B59B6",
    mage: "#5DADE2",
    marksman: "#F39C12",
    support: "#27AE60",
  };
  return colors[role.toLowerCase()] ?? "#6D4AFF";
}

export function getRoleBgClass(role: string): string {
  const map: Record<string, string> = {
    tank: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    fighter: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    assassin: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    mage: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    marksman: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    support: "bg-green-500/20 text-green-400 border-green-500/30",
  };
  return (
    map[role.toLowerCase()] ?? "bg-gray-500/20 text-gray-400 border-gray-500/30"
  );
}

export function calculateCounterScore(params: {
  heroCounterScore: number;
  itemCounterScore: number;
  winRate: number;
  metaStrength: number;
}): number {
  return (
    params.heroCounterScore * 0.4 +
    params.itemCounterScore * 0.3 +
    params.winRate * 0.2 +
    params.metaStrength * 0.1
  );
}
