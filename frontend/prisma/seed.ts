import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { readFileSync } from "fs";
import { join } from "path";
import * as dotenv from "dotenv";

dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .trim();
}

async function seedHeroes() {
  console.log("🦸 Seeding heroes...");

  // Load hero data from the MLBB-API folder
  const heroDataPath = join(
    process.cwd(),
    "..",
    "MLBB-API",
    "v1",
    "hero-meta-final.json",
  );
  let heroRaw: {
    data: Array<{
      hero_name: string;
      mlid: string;
      uid: string;
      id: string;
      hero_icon: string;
      portrait?: string;
      release_year?: string;
      laning?: string[];
      class?: string;
      speciality?: string[];
      discordmoji?: string;
      skills?: Array<{
        skill_name?: string;
        name?: string;
        type?: string;
        description?: string;
        cooldown?: string;
        damage?: string;
        icon?: string;
      }>;
      counters?: Array<{ hero_uid?: string; score?: number; reason?: string }>;
      synergies?: Array<{ hero_uid?: string; score?: number; reason?: string }>;
    }>;
  };

  try {
    heroRaw = JSON.parse(readFileSync(heroDataPath, "utf-8"));
  } catch {
    console.warn(
      "Could not load hero data from MLBB-API folder, using sample data",
    );
    heroRaw = { data: [] };
  }

  const validHeroes = heroRaw.data.filter(
    (h) => h.hero_name && h.hero_name !== "None" && h.mlid,
  );

  for (const h of validHeroes) {
    const laning = (h.laning ?? []).flatMap((l) =>
      l.split(",").map((s) => s.trim().toLowerCase()),
    );

    await prisma.hero.upsert({
      where: { uid: h.uid || slugify(h.hero_name) },
      update: {},
      create: {
        heroName: h.hero_name,
        mlid: h.mlid,
        uid: h.uid || slugify(h.hero_name),
        slug: slugify(h.hero_name),
        heroIcon: h.hero_icon || `${slugify(h.hero_name)}.png`,
        portrait: h.portrait ?? null,
        releaseYear: h.release_year ?? null,
        laning,
        heroClass: h.class || "Fighter",
        speciality: h.speciality ?? [],
        discordmoji: h.discordmoji ?? null,
      },
    });
  }

  console.log(`✅ Seeded ${validHeroes.length} heroes`);
}

async function seedItems() {
  console.log("⚔️ Seeding items...");

  const itemDataPath = join(
    process.cwd(),
    "..",
    "MLBB-API",
    "v1",
    "item-meta-final.json",
  );
  let itemRaw: {
    data: Array<{
      item_name: string;
      id: string;
      icon: string;
      item_tier: string;
      item_category: string;
      data?: Array<{
        cost?: string;
        summary?: string;
        modifiers?: Array<Record<string, string>>;
        passive?: Array<{ name?: string; description?: string }>;
        unique_passive?: Array<{ name?: string; description?: string }>;
        build_path?: Array<{ item?: string; cost?: string }>;
      }>;
    }>;
  };

  try {
    itemRaw = JSON.parse(readFileSync(itemDataPath, "utf-8"));
  } catch {
    console.warn("Could not load item data from MLBB-API folder");
    itemRaw = { data: [] };
  }

  for (const item of itemRaw.data) {
    const itemData = item.data?.[0];

    const created = await prisma.item.upsert({
      where: { itemId: item.id },
      update: {},
      create: {
        itemName: item.item_name,
        itemId: item.id,
        icon: item.icon,
        itemTier: item.item_tier,
        itemCategory: item.item_category,
        cost: itemData?.cost ?? null,
        summary: itemData?.summary ?? null,
      },
    });

    // Seed modifiers
    if (itemData?.modifiers) {
      for (const mod of itemData.modifiers) {
        for (const [stat, value] of Object.entries(mod)) {
          await prisma.itemModifier.upsert({
            where: { id: `${created.id}-${stat}` },
            update: {},
            create: {
              id: `${created.id}-${stat}`,
              itemId: created.id,
              stat,
              value: String(value),
            },
          });
        }
      }
    }

    // Seed passives
    const passives = [
      ...(itemData?.unique_passive ?? []).map((p) => ({
        ...p,
        type: "unique_passive",
      })),
      ...(itemData?.passive ?? []).map((p) => ({ ...p, type: "passive" })),
    ];

    for (const passive of passives) {
      if (passive.name && passive.description) {
        await prisma.itemPassive
          .create({
            data: {
              itemId: created.id,
              name: passive.name,
              description: passive.description,
              type: passive.type,
            },
          })
          .catch(() => {}); // ignore duplicate
      }
    }
  }

  console.log(`✅ Seeded ${itemRaw.data.length} items`);
}

async function seedEmblems() {
  console.log("🏅 Seeding emblems...");

  const emblemDataPath = join(
    process.cwd(),
    "..",
    "MLBB-API",
    "v1",
    "emblem-meta-final.json",
  );
  let emblemRaw: {
    data: Array<{
      emblem_name: string;
      emblem_role: string;
      id: string;
      icon: string;
      modifiers?: Array<Record<string, string>>;
      data?: Array<{
        tier3?: Array<{
          name: string;
          icon?: string;
          passive_ability?: string;
          modifiers?: Record<string, string>[];
        }>;
      }>;
    }>;
  };

  try {
    emblemRaw = JSON.parse(readFileSync(emblemDataPath, "utf-8"));
  } catch {
    console.warn("Could not load emblem data");
    emblemRaw = { data: [] };
  }

  for (const emb of emblemRaw.data) {
    const emblem = await prisma.emblem.upsert({
      where: { emblemId: emb.id },
      update: {},
      create: {
        emblemName: emb.emblem_name,
        emblemRole: emb.emblem_role,
        emblemId: emb.id,
        icon: emb.icon,
        modifiers: emb.modifiers?.[0] ?? undefined,
      },
    });

    // Seed tier 3 talents
    const tier3 = emb.data?.[0]?.tier3 ?? [];
    for (const talent of tier3) {
      await prisma.emblemTalent
        .create({
          data: {
            emblemId: emblem.id,
            tier: 3,
            name: talent.name,
            icon: talent.icon ?? null,
            passiveAbility: talent.passive_ability ?? null,
            modifiers: talent.modifiers?.[0] ?? undefined,
          },
        })
        .catch(() => {}); // ignore duplicate
    }
  }

  console.log(`✅ Seeded ${emblemRaw.data.length} emblems`);
}

async function main() {
  console.log("🌱 Starting database seed...\n");

  await seedHeroes();
  await seedItems();
  await seedEmblems();

  console.log("\n✅ Seed complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
