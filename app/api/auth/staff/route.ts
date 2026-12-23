import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import {
  STAFF_COOKIE_NAME,
  STAFF_SESSION_MAX_AGE_SECONDS,
  signStaffToken,
  type StaffRole,
} from "@/app/lib/staff-auth";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const password =
    typeof (body as { password?: unknown })?.password === "string"
      ? (body as { password: string }).password
      : "";

  if (!password) {
    return NextResponse.json(
      { error: "Password is required" },
      { status: 400 }
    );
  }

  const settings = await prisma.settings.findUnique({
    where: { id: 1 },
    select: { coordHash: true, adminHash: true },
  });

  if (!settings) {
    return NextResponse.json(
      { error: "Staff settings are not initialized" },
      { status: 500 }
    );
  }

  let role: StaffRole | null = null;
  if (await bcrypt.compare(password, settings.adminHash)) {
    role = "admin";
  } else if (await bcrypt.compare(password, settings.coordHash)) {
    role = "coordinator";
  }

  if (!role) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = await signStaffToken(role);
  const response = NextResponse.json({ role }, { status: 200 });

  response.cookies.set(STAFF_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: STAFF_SESSION_MAX_AGE_SECONDS,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(STAFF_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
