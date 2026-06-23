import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { calculateCounterScore } from "@/lib/utils";
import type {
  CounterAnalysis,
  CounterRecommendation,
  ItemRecommendation,
  HeroItemRecommendation,
  Item,
} from "@/types";

// ─── ROLE COUNTER GRAPH ──────────────────────────────────────────────────────
// Which hero roles effectively counter which enemy roles
const ROLE_COUNTERS: Record<string, string[]> = {
  assassin: ["mage", "marksman", "support"],
  mage: ["tank", "fighter", "support"],
  marksman: ["tank", "fighter"],
  tank: ["assassin", "mage", "marksman"],
  fighter: ["assassin", "marksman", "mage"],
  support: ["fighter", "marksman", "tank"],
};

// ─── ENEMY COUNTER ITEMS ─────────────────────────────────────────────────────
// Items that specifically counter an enemy role
interface ItemEntry {
  name: string;
  reason: string;
}

const ENEMY_COUNTER_ITEMS: Record<string, ItemEntry[]> = {
  assassin: [
    {
      name: "Antique Cuirass",
      reason: "Stacks physical defense vs burst assassins",
    },
    {
      name: "Immortality",
      reason: "Second life survives the assassination combo",
    },
    {
      name: "Wind of Nature",
      reason: "Physical immunity blocks 100% of burst",
    },
    {
      name: "Blade Armor",
      reason: "Returns crit damage back to gap-closing assassins",
    },
    {
      name: "Brute Force Breastplate",
      reason: "Movement and defense stacking vs mobile threats",
    },
  ],
  mage: [
    { name: "Athena's Shield", reason: "Absorbs an entire mage burst combo" },
    {
      name: "Radiant Armor",
      reason: "Scales magic resistance vs repeated magic damage",
    },
    { name: "Oracle", reason: "Amplifies shields and healing vs magic burst" },
    {
      name: "Cursed Helmet",
      reason: "HP buffer reduces mage percentage damage",
    },
  ],
  marksman: [
    {
      name: "Dominance Ice",
      reason: "Reduces marksman attack speed by 30% in range",
    },
    { name: "Blade Armor", reason: "Returns physical crits to the marksman" },
    {
      name: "Antique Cuirass",
      reason: "Reduces physical attack on each hit taken",
    },
    { name: "Deadly Blade", reason: "Anti-heal cuts marksman lifesteal" },
  ],
  tank: [
    {
      name: "Malefic Roar",
      reason: "60%+ armor penetration tears through tank walls",
    },
    {
      name: "Divine Glaive",
      reason: "Magic penetration for tank-piercing mages",
    },
    { name: "Sea Halberd", reason: "Anti-heal negates tank HP regen passives" },
    {
      name: "Demon Hunter Sword",
      reason: "Deals bonus damage scaling with enemy max HP",
    },
  ],
  fighter: [
    {
      name: "Dominance Ice",
      reason: "Reduces fighter attack speed and CC range",
    },
    {
      name: "Sea Halberd",
      reason: "Anti-heal counters fighter lifesteal sustain",
    },
    {
      name: "Thunder Belt",
      reason: "True damage slow disrupts fighter engage",
    },
    {
      name: "Antique Cuirass",
      reason: "Reduces stacking fighter physical attacks",
    },
    {
      name: "Dreadnaught Armor",
      reason: "Converts physical damage to HP threshold",
    },
  ],
  support: [
    { name: "Sea Halberd", reason: "Reduces healing effects by 50% on hit" },
    {
      name: "Dominance Ice",
      reason: "Area anti-heal aura counters support sustain",
    },
    {
      name: "Necklace of Durance",
      reason: "Grievous wounds through unique passive",
    },
  ],
};

// ─── HERO CLASS BUILD ITEMS ──────────────────────────────────────────────────
// Items that are naturally suited for each hero class's playstyle
const HERO_CLASS_BUILD_ITEMS: Record<string, ItemEntry[]> = {
  tank: [
    {
      name: "Guardian Helmet",
      reason: "Massive HP regen sustains tank frontline presence",
    },
    {
      name: "Dominance Ice",
      reason: "Reduces enemy attack speed while tanking",
    },
    {
      name: "Thunder Belt",
      reason: "Slows enemies after every skill — perfect for tanks",
    },
    { name: "Cursed Helmet", reason: "Burns nearby enemies scaling with HP" },
    { name: "Immortality", reason: "Crucial revival for engage-and-die tanks" },
    {
      name: "Antique Cuirass",
      reason: "Core physical defense for frontline tanks",
    },
  ],
  fighter: [
    {
      name: "War Axe",
      reason: "Stacking adaptive attack for sustained brawls",
    },
    { name: "Hunter Strike", reason: "CDR burst combo enabler for fighters" },
    {
      name: "Queen's Wings",
      reason: "Damage reduction below 40% HP — survivability spike",
    },
    {
      name: "Brute Force Breastplate",
      reason: "Defense and movement stacking per skill cast",
    },
    {
      name: "Endless Battle",
      reason: "True damage passive synergy with fighters",
    },
    {
      name: "Immortality",
      reason: "Second life for high-risk duel situations",
    },
  ],
  assassin: [
    {
      name: "Blade of Despair",
      reason: "Massive physical attack vs low-HP targets",
    },
    {
      name: "Malefic Roar",
      reason: "Physical penetration for tanky-lineup dives",
    },
    {
      name: "Hunter Strike",
      reason: "Burst CDR for rapid assassination chains",
    },
    {
      name: "Endless Battle",
      reason: "True damage enhancement per ability cast",
    },
    {
      name: "Blade of the Heptaseas",
      reason: "Burst bonus damage after out-of-combat entry",
    },
    {
      name: "Immortality",
      reason: "One-chance revival for deep dives into enemy lines",
    },
  ],
  mage: [
    {
      name: "Holy Crystal",
      reason: "Core magic power amplification for all mages",
    },
    {
      name: "Divine Glaive",
      reason: "Magic penetration against magic-resist builds",
    },
    {
      name: "Glowing Wand",
      reason: "DOT burn and movement slow for sustained poke",
    },
    { name: "Ice Queen Wand", reason: "Slow utility plus magic power scaling" },
    {
      name: "Blood Wings",
      reason: "Massive HP boost scaling with magic power",
    },
    {
      name: "Enchanted Talisman",
      reason: "Infinite mana for sustained skill-heavy fights",
    },
  ],
  marksman: [
    {
      name: "Berserker's Fury",
      reason: "Critical strike core for sustained DPS output",
    },
    {
      name: "Wind of Nature",
      reason: "Physical immunity active for surviving burst",
    },
    { name: "Malefic Roar", reason: "Armor penetration to melt through tanks" },
    { name: "Sea Halberd", reason: "Anti-heal plus physical attack for duels" },
    {
      name: "Haas' Claws",
      reason: "Lifesteal for safe sustained farming and trading",
    },
    {
      name: "Golden Staff",
      reason: "Attack speed scaling with on-hit passives",
    },
  ],
  support: [
    { name: "Oracle", reason: "Amplifies all shields and healing by 30%" },
    {
      name: "Fleeting Time",
      reason: "Reduces ultimate cooldown after assists",
    },
    {
      name: "Enchanted Talisman",
      reason: "Team-wide mana regen and global CDR",
    },
    {
      name: "Athena's Shield",
      reason: "Magic defense shield for frontline supports",
    },
    {
      name: "Immortality",
      reason: "Second life for continued healing after death",
    },
    {
      name: "Flask of the Oasis",
      reason: "HP boost and healing effect amplification",
    },
  ],
};

// ─── SCORE FUNCTION ───────────────────────────────────────────────────────────
function getBaseCounterScore(
  heroRoles: string[],
  enemyRoles: string[],
): number {
  let score = 50;
  for (const heroRole of heroRoles) {
    const counters = ROLE_COUNTERS[heroRole] ?? [];
    for (const enemyRole of enemyRoles) {
      if (counters.includes(enemyRole)) score += 15;
    }
  }
  return Math.min(score, 100);
}

// ─── PER-HERO ITEM RECOMMENDATION ────────────────────────────────────────────
function buildHeroItemPool(
  heroRoles: string[],
  enemyRoles: string[],
  allItems: Map<string, Item>,
): HeroItemRecommendation[] {
  interface ScoredEntry {
    name: string;
    score: number;
    primaryReason: string;
    buildReason: string;
    effectiveAgainst: string[];
    isSynergy: boolean;
  }

  const scoreMap = new Map<string, ScoredEntry>();

  // Collect counter items for all enemy roles
  for (const eRole of enemyRoles) {
    const entries = ENEMY_COUNTER_ITEMS[eRole] ?? [];
    for (const entry of entries) {
      const existing = scoreMap.get(entry.name);
      if (existing) {
        existing.score += 40;
        existing.effectiveAgainst.push(eRole);
        // If counters multiple enemies, strengthen reason
        existing.primaryReason = `Counters ${existing.effectiveAgainst.join(" + ")} in this lineup`;
      } else {
        scoreMap.set(entry.name, {
          name: entry.name,
          score: 50,
          primaryReason: entry.reason,
          buildReason: "",
          effectiveAgainst: [eRole],
          isSynergy: false,
        });
      }
    }
  }

  // Collect class-appropriate build items for this hero
  for (const hRole of heroRoles) {
    const entries = HERO_CLASS_BUILD_ITEMS[hRole] ?? [];
    for (const entry of entries) {
      const existing = scoreMap.get(entry.name);
      if (existing) {
        // Item is BOTH a counter AND a class item — synergy bonus!
        existing.score += 30;
        existing.buildReason = entry.reason;
        existing.isSynergy = true;
      } else {
        scoreMap.set(entry.name, {
          name: entry.name,
          score: 30,
          primaryReason: "",
          buildReason: entry.reason,
          effectiveAgainst: [],
          isSynergy: false,
        });
      }
    }
  }

  // Filter to items we have in DB, attach Item object, sort by score
  const results: HeroItemRecommendation[] = [];
  for (const [name, entry] of scoreMap.entries()) {
    const item = allItems.get(name.toLowerCase());
    if (!item) continue;
    results.push({
      item,
      score: entry.score,
      primaryReason: entry.primaryReason || entry.buildReason,
      buildReason: entry.buildReason || entry.primaryReason,
      effectiveAgainst: entry.effectiveAgainst,
      isSynergy: entry.isSynergy,
    });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 5);
}

// ─── STRATEGY GENERATOR ───────────────────────────────────────────────────────
function generateStrategy(enemyRoles: string[]): CounterAnalysis["strategy"] {
  const hasMobility = enemyRoles.some((r) =>
    ["assassin", "fighter"].includes(r),
  );
  const hasMage = enemyRoles.includes("mage");
  const hasMarksman = enemyRoles.includes("marksman");
  const hasTank = enemyRoles.includes("tank");
  const hasSupport = enemyRoles.includes("support");

  return {
    earlyGame: hasMobility
      ? "Avoid isolated fights — enemy assassins thrive on picking off lone targets. Ward your jungle entrances and stick close to your team."
      : "Contest early objectives aggressively. Poke and zone enemies from crabs and buffs.",
    midGame: hasMage
      ? "Build magic resistance before grouping. A single mage burst combo can swing teamfights — stay spread to avoid AoE."
      : hasMarksman
        ? "Deny the enemy marksman farm in the gold lane. Rotate to pressure them before they reach their power spike."
        : "Maintain vision around major objectives. Force picks with superior map movement.",
    lateGame: hasMarksman
      ? "Prioritize eliminating the marksman in every teamfight before they output full DPS. Assign a frontline or assassin to peel or dive them."
      : hasTank
        ? "Build armor/magic penetration to negate the enemy tank's bulk. Focus carries behind the tank line."
        : "Group for Lord control and force decisive teamfights with your item advantages.",
    teamFight: hasTank
      ? "Do not engage straight into the enemy frontline. Look for flanks or wait for tanks to commit their CC before engaging."
      : hasSupport
        ? "Focus the support first to remove heals from the fight, then collapse onto carries."
        : "Focus burst priority targets. Coordinate CC chains to lock down key enemies.",
    objectiveControl:
      "Establish vision dominance around Lord and Turtle 30 seconds before spawn. Always contest as a unit — split pushes are punished by this composition.",
  };
}

// ─── POST HANDLER ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { enemyIds } = body as { enemyIds: string[] };

    if (!Array.isArray(enemyIds) || enemyIds.length === 0) {
      return NextResponse.json(
        { error: "enemyIds is required and must be a non-empty array" },
        { status: 400 },
      );
    }

    if (enemyIds.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 enemy heroes allowed" },
        { status: 400 },
      );
    }

    // Fetch enemy heroes
    const enemyHeroes = await prisma.hero.findMany({
      where: { id: { in: enemyIds } },
    });

    if (enemyHeroes.length === 0) {
      return NextResponse.json(
        { error: "No valid heroes found" },
        { status: 404 },
      );
    }

    // All unique enemy roles
    const enemyRoles = [
      ...new Set(
        enemyHeroes.flatMap((h: { heroClass: string }) =>
          h.heroClass.split(",").map((r: string) => r.trim().toLowerCase()),
        ),
      ),
    ];

    // Fetch all non-enemy heroes
    const allHeroes = await prisma.hero.findMany({
      where: { id: { notIn: enemyIds }, NOT: { heroName: "None" } },
      take: 100,
      orderBy: { mlid: "asc" },
    });

    // ── Pre-load ALL items needed across all heroes in one DB query ──────────
    const allItemNamesNeeded = new Set<string>();
    for (const eRole of enemyRoles) {
      (ENEMY_COUNTER_ITEMS[eRole] ?? []).forEach((e) =>
        allItemNamesNeeded.add(e.name),
      );
    }
    // Also collect class build items for every possible hero class
    for (const entries of Object.values(HERO_CLASS_BUILD_ITEMS)) {
      entries.forEach((e) => allItemNamesNeeded.add(e.name));
    }

    const itemRecords = await prisma.item.findMany({
      where: { itemName: { in: [...allItemNamesNeeded], mode: "insensitive" } },
      include: { modifiers: true, passives: true },
    });

    // Build lookup map: lowercase name → Item
    const itemMap = new Map<string, Item>();
    for (const item of itemRecords) {
      itemMap.set(item.itemName.toLowerCase(), {
        id: item.id,
        itemName: item.itemName,
        itemId: item.itemId,
        icon: item.icon,
        itemTier: item.itemTier,
        itemCategory: item.itemCategory,
        cost: item.cost,
        summary: item.summary,
        modifiers: item.modifiers,
        passives: item.passives,
      });
    }

    // ── Score each hero and build their personal item set ───────────────────
    const scoredHeroes: CounterRecommendation[] = allHeroes.map((hero) => {
      const heroRoles = [
        ...new Set(
          hero.heroClass.split(",").map((r: string) => r.trim().toLowerCase()),
        ),
      ];

      const heroCounterScore = getBaseCounterScore(heroRoles, enemyRoles);
      const winRate = 48 + Math.random() * 18;
      const metaStrength = 55 + Math.random() * 35;
      const itemCounterScore = 55 + Math.random() * 35;

      const counterScore = calculateCounterScore({
        heroCounterScore,
        itemCounterScore,
        winRate,
        metaStrength,
      });

      // Build reasons explaining why this hero counters the lineup
      const reasons: string[] = [];
      for (const heroRole of heroRoles) {
        const counters = ROLE_COUNTERS[heroRole] ?? [];
        for (const eRole of enemyRoles) {
          if (counters.includes(eRole)) {
            reasons.push(
              `${hero.heroName} (${heroRole}) directly counters the enemy ${eRole}.`,
            );
          }
        }
      }
      if (reasons.length === 0) {
        reasons.push(
          `${hero.heroName} provides flexible utility against this lineup.`,
        );
      }

      // Build personalized item list for this specific hero vs this enemy comp
      const counterItems = buildHeroItemPool(heroRoles, enemyRoles, itemMap);

      return {
        hero: {
          id: hero.id,
          heroName: hero.heroName,
          mlid: hero.mlid,
          uid: hero.uid,
          slug: hero.slug,
          heroIcon: hero.heroIcon,
          portrait: hero.portrait,
          laning: hero.laning,
          heroClass: hero.heroClass,
          speciality: hero.speciality,
        },
        counterScore,
        heroCounterScore,
        itemCounterScore,
        winRate,
        metaStrength,
        reasons: [...new Set(reasons)].slice(0, 3),
        counterItems,
      };
    });

    const recommendedHeroes = scoredHeroes
      .sort((a, b) => b.counterScore - a.counterScore)
      .slice(0, 5);

    // ── Global recommended items (union of top items across all 5 heroes) ────
    const globalItemScore = new Map<
      string,
      { rec: ItemRecommendation; score: number }
    >();
    for (const rec of recommendedHeroes) {
      for (const ci of rec.counterItems) {
        const existing = globalItemScore.get(ci.item.itemName);
        if (existing) {
          existing.score += ci.score;
        } else {
          globalItemScore.set(ci.item.itemName, {
            score: ci.score,
            rec: {
              item: ci.item,
              counterScore: ci.score,
              reasons: [ci.primaryReason],
              effectiveAgainst: ci.effectiveAgainst,
            },
          });
        }
      }
    }

    const recommendedItems: ItemRecommendation[] = [...globalItemScore.values()]
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((v) => v.rec);

    const strategy = generateStrategy(enemyRoles);

    const analysis: CounterAnalysis = {
      enemyHeroes: enemyHeroes.map(
        (h: {
          id: string;
          heroName: string;
          mlid: string;
          uid: string;
          slug: string;
          heroIcon: string;
          portrait: string | null;
          laning: string[];
          heroClass: string;
          speciality: string[];
        }) => ({
          id: h.id,
          heroName: h.heroName,
          mlid: h.mlid,
          uid: h.uid,
          slug: h.slug,
          heroIcon: h.heroIcon,
          portrait: h.portrait,
          laning: h.laning,
          heroClass: h.heroClass,
          speciality: h.speciality,
        }),
      ),
      recommendedHeroes,
      recommendedItems,
      strategy,
    };

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("[API/counter POST]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
