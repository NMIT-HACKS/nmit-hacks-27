import type { MealType } from "@/app/generated/prisma/enums";

export const DAYS = [1, 2, 3] as const;
export type HackathonDay = (typeof DAYS)[number];

export const MEAL_TYPES: readonly MealType[] = [
  "BREAKFAST",
  "LUNCH",
  "SNACK",
  "DINNER",
] as const;

export const DAY_LABELS: Record<HackathonDay, string> = {
  1: "DAY 1",
  2: "DAY 2",
  3: "DAY 3",
};

export const MEAL_LABELS: Record<MealType, string> = {
  BREAKFAST: "BREAKFAST",
  LUNCH: "LUNCH",
  SNACK: "SNACK",
  DINNER: "DINNER",
};

export const MEAL_SHORT_LABELS: Record<MealType, string> = {
  BREAKFAST: "B",
  LUNCH: "L",
  SNACK: "S",
  DINNER: "D",
};

export function formatSlotLabel(day: number, mealType: MealType): string {
  return `DAY ${day} — ${MEAL_LABELS[mealType] ?? mealType}`;
}
