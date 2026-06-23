import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    const hero = await prisma.hero.findFirst({
      where: {
        OR: [{ uid: slug }, { slug: slug }],
      },
      include: {
        skills: true,
        counters: {
          include: {
            counterHero: {
              select: {
                id: true,
                heroName: true,
                uid: true,
                slug: true,
                heroIcon: true,
                portrait: true,
                heroClass: true,
                laning: true,
                speciality: true,
              },
            },
          },
          orderBy: { score: "desc" },
          take: 6,
        },
        counteredBy: {
          include: {
            hero: {
              select: {
                id: true,
                heroName: true,
                uid: true,
                slug: true,
                heroIcon: true,
                portrait: true,
                heroClass: true,
                laning: true,
                speciality: true,
              },
            },
          },
          orderBy: { score: "desc" },
          take: 6,
        },
      },
    });

    if (!hero) {
      return NextResponse.json({ error: "Hero not found" }, { status: 404 });
    }

    return NextResponse.json(hero);
  } catch (error) {
    console.error("[API/heroes/[slug] GET]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
