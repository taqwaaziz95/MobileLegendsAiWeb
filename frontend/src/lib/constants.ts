export const SITE_NAME = "MLBB Counter Intelligence";
export const SITE_DESCRIPTION =
  "Master every matchup. Discover heroes, builds, counters, and item strategies to dominate the Land of Dawn.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mlbb-counter.vercel.app";

export const HERO_ROLES = [
  "Tank",
  "Fighter",
  "Assassin",
  "Mage",
  "Marksman",
  "Support",
] as const;
export type HeroRole = (typeof HERO_ROLES)[number];

export const HERO_LANES = [
  "EXP Lane",
  "Gold Lane",
  "Mid Lane",
  "Roam",
  "Jungle",
] as const;
export type HeroLane = (typeof HERO_LANES)[number];

export const ITEM_CATEGORIES = [
  "Attack",
  "Attack & Magic",
  "Attack, Magic & Defense",
  "Magic",
  "Defense",
  "Movement",
] as const;

export const ROLE_ICONS: Record<string, string> = {
  Tank: "🛡️",
  Fighter: "⚔️",
  Assassin: "🗡️",
  Mage: "🔮",
  Marksman: "🏹",
  Support: "💚",
};

export const LANE_ICONS: Record<string, string> = {
  "EXP Lane": "🌿",
  "Gold Lane": "💰",
  "Mid Lane": "🎯",
  Roam: "🌀",
  Jungle: "🌲",
};

export const COUNTER_SCORE_WEIGHTS = {
  heroCounterScore: 0.4,
  itemCounterScore: 0.3,
  winRate: 0.2,
  metaStrength: 0.1,
} as const;

export const STATS_DISPLAY = [
  { key: "heroes", label: "Heroes", value: "128+" },
  { key: "items", label: "Items", value: "200+" },
  { key: "skills", label: "Skills", value: "1000+" },
  { key: "matchups", label: "Strategies", value: "∞" },
] as const;
