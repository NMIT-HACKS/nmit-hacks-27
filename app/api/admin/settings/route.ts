import { NextResponse } from "next/server";
import type { MealType } from "@/app/generated/prisma/enums";
import { DAYS, MEAL_TYPES } from "@/app/lib/constants";
import { prisma } from "@/app/lib/prisma";
import { getStaffRole } from "@/app/lib/staff-auth";

async function requireAdmin() {
  const role = await getStaffRole();
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  const settings = await prisma.settings.findUnique({
    where: { id: 1 },
    select: {
      currentDay: true,
      currentMeal: true,
      updatedAt: true,
    },
  });

  if (!settings) {
    return NextResponse.json(
      { error: "Settings not initialized" },
      { status: 500 }
    );
  }

  return NextResponse.json(settings);
}

export async function PATCH(request: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;

  let body: { currentDay?: unknown; currentMeal?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const currentDay = Number(body.currentDay);
  const currentMeal = body.currentMeal as MealType;

  if (!DAYS.includes(currentDay as (typeof DAYS)[number])) {
    return NextResponse.json(
      { error: "currentDay must be 1, 2, or 3" },
      { status: 400 }
    );
  }

  if (!MEAL_TYPES.includes(currentMeal)) {
    return NextResponse.json(
      { error: "Invalid currentMeal" },
      { status: 400 }
    );
  }

  const updated = await prisma.settings.update({
    where: { id: 1 },
    data: { currentDay, currentMeal },
    select: {
      currentDay: true,
      currentMeal: true,
      updatedAt: true,
    },
  });

  return NextResponse.json(updated);
}
