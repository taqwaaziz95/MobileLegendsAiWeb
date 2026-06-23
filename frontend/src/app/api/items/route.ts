import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") ?? "";
    const category = searchParams.get("category") ?? "";
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 300);
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (search) {
      where.itemName = { contains: search, mode: "insensitive" };
    }
    if (category) {
      where.itemCategory = { contains: category, mode: "insensitive" };
    }

    const [total, items] = await Promise.all([
      prisma.item.count({ where }),
      prisma.item.findMany({
        where,
        skip,
        take: limit,
        orderBy: { itemName: "asc" },
        include: {
          modifiers: true,
          passives: true,
          buildPath: true,
        },
      }),
    ]);

    return NextResponse.json({ data: items, meta: { total, page, limit } });
  } catch (error) {
    console.error("[API/items GET]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
