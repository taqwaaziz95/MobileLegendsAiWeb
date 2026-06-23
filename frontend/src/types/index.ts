export interface Hero {
  id: string;
  heroName: string;
  mlid: string;
  uid: string;
  slug: string;
  heroIcon: string;
  portrait?: string | null;
  releaseYear?: string | null;
  laning: string[];
  heroClass: string;
  speciality: string[];
  discordmoji?: string | null;
  skills?: Skill[];
  counters?: Counter[];
  counteredBy?: Counter[];
  synergies?: Synergy[];
}

export interface Skill {
  id: string;
  heroId: string;
  name: string;
  type: string;
  description?: string | null;
  cooldown?: string | null;
  damage?: string | null;
  icon?: string | null;
}

export interface Item {
  id: string;
  itemName: string;
  itemId: string;
  icon: string;
  itemTier: string;
  itemCategory: string;
  cost?: string | null;
  summary?: string | null;
  modifiers?: ItemModifier[];
  passives?: ItemPassive[];
  buildPath?: BuildPath[];
}

export interface ItemModifier {
  id: string;
  itemId: string;
  stat: string;
  value: string;
}

export interface ItemPassive {
  id: string;
  itemId: string;
  name: string;
  description: string;
  type: string;
}

export interface BuildPath {
  id: string;
  itemId: string;
  component: string;
  cost?: string | null;
}

export interface Counter {
  id: string;
  heroId: string;
  counterHeroId: string;
  score: number;
  reason?: string | null;
  winRate?: number | null;
  hero?: Hero;
  counterHero?: Hero;
}

export interface Synergy {
  id: string;
  heroId: string;
  synergyId: string;
  score: number;
  reason?: string | null;
  hero?: Hero;
  synergyHero?: Hero;
}

export interface Emblem {
  id: string;
  emblemName: string;
  emblemRole: string;
  emblemId: string;
  icon: string;
  modifiers?: Record<string, string> | null;
  talents?: EmblemTalent[];
}

export interface EmblemTalent {
  id: string;
  emblemId: string;
  tier: number;
  name: string;
  icon?: string | null;
  passiveAbility?: string | null;
  modifiers?: Record<string, string> | null;
}

// Counter Intelligence Engine types
export interface HeroItemRecommendation {
  item: Item;
  score: number;
  primaryReason: string;   // why this item counters the enemy
  buildReason: string;     // why this item suits this hero
  effectiveAgainst: string[];
  isSynergy: boolean;      // true if item is both counter + class-suited
}

export interface CounterRecommendation {
  hero: Hero;
  counterScore: number;
  heroCounterScore: number;
  itemCounterScore: number;
  winRate: number;
  metaStrength: number;
  reasons: string[];
  counterItems: HeroItemRecommendation[];
}

export interface ItemRecommendation {
  item: Item;
  counterScore: number;
  reasons: string[];
  effectiveAgainst: string[];
}

export interface CounterAnalysis {
  enemyHeroes: Hero[];
  recommendedHeroes: CounterRecommendation[];
  recommendedItems: ItemRecommendation[];
  strategy: {
    earlyGame: string;
    midGame: string;
    lateGame: string;
    teamFight: string;
    objectiveControl: string;
  };
}

// API response types
export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

export interface ApiError {
  error: string;
  message: string;
  status: number;
}
