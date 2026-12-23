import { NextResponse } from "next/server";
import { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/app/lib/prisma";
import { requireStaffRole } from "@/app/lib/staff-auth";

export async function POST(request: Request) {
  const role = await requireStaffRole(["coordinator", "admin"]);
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { participantId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const participantId =
    typeof body.participantId === "string" ? body.participantId.trim() : "";

  if (!participantId) {
    return NextResponse.json(
      { error: "participantId is required" },
      { status: 400 }
    );
  }

  // Never trust client-sent day/meal; always read active slot from Settings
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

  try {
    const log = await prisma.mealLog.create({
      data: {
        participantId,
        day: settings.currentDay,
        mealType: settings.currentMeal,
      },
      select: {
        markedAt: true,
        day: true,
        mealType: true,
      },
    });

    return NextResponse.json({
      ok: true,
      markedAt: log.markedAt,
      day: log.day,
      mealType: log.mealType,
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002") {
        const existing = await prisma.mealLog.findUnique({
          where: {
            participantId_day_mealType: {
              participantId,
              day: settings.currentDay,
              mealType: settings.currentMeal,
            },
          },
          select: { markedAt: true },
        });
        return NextResponse.json(
          {
            error: "Already claimed",
            markedAt: existing?.markedAt ?? null,
          },
          { status: 409 }
        );
      }

      if (err.code === "P2003") {
        return NextResponse.json(
          { error: "Participant not found" },
          { status: 404 }
        );
      }
    }

    throw err;
  }
}
