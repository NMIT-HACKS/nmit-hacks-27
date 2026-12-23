import { type NextRequest, NextResponse } from "next/server";
import type { MealType } from "@/app/generated/prisma/enums";
import { DAYS, MEAL_TYPES } from "@/app/lib/constants";
import { prisma } from "@/app/lib/prisma";
import { getStaffRole } from "@/app/lib/staff-auth";

export async function GET(request: NextRequest) {
  const role = await getStaffRole();
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const sp = request.nextUrl.searchParams;
  const domain = sp.get("domain")?.trim() || "";
  const team = sp.get("team")?.trim() || "";
  const search = sp.get("search")?.trim() || "";
  const dayParam = sp.get("day");
  const mealParam = sp.get("meal") as MealType | null;
  const statusParam = sp.get("status"); // "claimed" | "unclaimed" | null

  const settings = await prisma.settings.findUnique({
    where: { id: 1 },
    select: { currentDay: true, currentMeal: true },
  });

  if (!settings) {
    return NextResponse.json(
      { error: "Settings not initialized" },
      { status: 500 }
    );
  }

  const filterDay =
    dayParam && DAYS.includes(Number(dayParam) as (typeof DAYS)[number])
      ? Number(dayParam)
      : settings.currentDay;
  const filterMeal =
    mealParam && MEAL_TYPES.includes(mealParam)
      ? mealParam
      : settings.currentMeal;

  const [totalParticipants, slotCountsRaw, distinctDomains, distinctTeams] =
    await Promise.all([
      prisma.participant.count(),
      prisma.mealLog.groupBy({
        by: ["day", "mealType"],
        _count: { _all: true },
      }),
      prisma.participant.findMany({
        distinct: ["domain"],
        select: { domain: true },
        orderBy: { domain: "asc" },
      }),
      prisma.participant.findMany({
        distinct: ["teamName"],
        select: { teamName: true },
        orderBy: { teamName: "asc" },
      }),
    ]);

  const slotCounts = DAYS.flatMap((d) =>
    MEAL_TYPES.map((m) => {
      const match = slotCountsRaw.find((r) => r.day === d && r.mealType === m);
      return {
        day: d,
        mealType: m,
        count: match?._count._all ?? 0,
      };
    })
  );

  const activeSlotCount =
    slotCounts.find(
      (s) => s.day === settings.currentDay && s.mealType === settings.currentMeal
    )?.count ?? 0;

  const mealStatusFilter =
    statusParam === "claimed"
      ? { meals: { some: { day: filterDay, mealType: filterMeal } } }
      : statusParam === "unclaimed"
        ? { meals: { none: { day: filterDay, mealType: filterMeal } } }
        : {};

  const participants = await prisma.participant.findMany({
    where: {
      ...(domain ? { domain } : {}),
      ...(team ? { teamName: team } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { teamName: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
      ...mealStatusFilter,
    },
    include: {
      meals: {
        select: {
          day: true,
          mealType: true,
          markedAt: true,
        },
        orderBy: [{ day: "asc" }, { mealType: "asc" }],
      },
    },
    orderBy: [{ teamName: "asc" }, { name: "asc" }],
  });

  return NextResponse.json({
    settings,
    totalParticipants,
    activeSlotCount,
    slotCounts,
    domains: distinctDomains.map((d) => d.domain),
    teams: distinctTeams.map((t) => t.teamName),
    participants: participants.map((p) => ({
      id: p.id,
      name: p.name,
      teamName: p.teamName,
      domain: p.domain,
      email: p.email,
      meals: p.meals,
    })),
  });
}
