import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const role = searchParams.get("role") ?? "";
    const lane = searchParams.get("lane") ?? "";
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 200);
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {
      NOT: { heroName: "None" },
    };

    if (search) {
      where.heroName = { contains: search, mode: "insensitive" };
    }
    if (role) {
      where.heroClass = { contains: role, mode: "insensitive" };
    }
    if (lane) {
      where.laning = { hasSome: [lane.toLowerCase()] };
    }

    const [total, heroes] = await Promise.all([
      prisma.hero.count({ where }),
      prisma.hero.findMany({
        where,
        skip,
        take: limit,
        orderBy: { mlid: "asc" },
        select: {
          id: true,
          heroName: true,
          mlid: true,
          uid: true,
          slug: true,
          heroIcon: true,
          portrait: true,
          laning: true,
          heroClass: true,
          speciality: true,
        },
      }),
    ]);

    return NextResponse.json({ data: heroes, meta: { total, page, limit } });
  } catch (error) {
    console.error("[API/heroes GET]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
