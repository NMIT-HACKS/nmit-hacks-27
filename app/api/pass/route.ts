import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const session = await auth();
  const rawEmail = session?.user?.email;

  if (!rawEmail) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const email = rawEmail.toLowerCase().trim();

  const participant = await prisma.participant.findUnique({
    where: { email },
    include: {
      meals: {
        orderBy: [{ day: "asc" }, { mealType: "asc" }],
      },
    },
  });

  if (!participant) {
    return NextResponse.json(
      { error: "Participant not registered", email },
      { status: 404 }
    );
  }

  return NextResponse.json({
    participant: {
      id: participant.id,
      name: participant.name,
      teamName: participant.teamName,
      domain: participant.domain,
      email: participant.email,
      qrHash: participant.qrHash,
    },
    meals: participant.meals,
  });
}
