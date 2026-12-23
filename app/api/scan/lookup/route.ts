import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { requireStaffRole } from "@/app/lib/staff-auth";

export async function POST(request: Request) {
  const role = await requireStaffRole(["coordinator", "admin"]);
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { qrHash?: unknown; name?: unknown; teamName?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const qrHash = typeof body.qrHash === "string" ? body.qrHash.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const teamName = typeof body.teamName === "string" ? body.teamName.trim() : "";

  if (!qrHash && !name && !teamName) {
    return NextResponse.json(
      { error: "Provide qrHash or name/teamName to lookup" },
      { status: 400 }
    );
  }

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

  const mealFilter = {
    where: {
      day: settings.currentDay,
      mealType: settings.currentMeal,
    },
    select: {
      markedAt: true,
    },
  };

  let participants;
  if (qrHash) {
    const found = await prisma.participant.findUnique({
      where: { qrHash },
      include: { meals: mealFilter },
    });
    participants = found ? [found] : [];
  } else {
    participants = await prisma.participant.findMany({
      where: {
        ...(name
          ? { name: { contains: name, mode: "insensitive" as const } }
          : {}),
        ...(teamName
          ? { teamName: { contains: teamName, mode: "insensitive" as const } }
          : {}),
      },
      include: { meals: mealFilter },
      orderBy: [{ teamName: "asc" }, { name: "asc" }],
      take: 20,
    });
  }

  if (participants.length === 0) {
    return NextResponse.json(
      { error: "No matching participant found" },
      { status: 404 }
    );
  }

  const matches = participants.map((p) => ({
    id: p.id,
    name: p.name,
    teamName: p.teamName,
    domain: p.domain,
    alreadyClaimed: p.meals.length > 0,
    markedAt: p.meals[0]?.markedAt ?? null,
  }));

  return NextResponse.json({
    matches,
    currentDay: settings.currentDay,
    currentMeal: settings.currentMeal,
  });
}
