import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { auth } from "@/auth";
import { prisma } from "@/app/lib/prisma";
import PassClient from "./PassClient";

export const metadata: Metadata = {
  title: "Meal Pass",
  description: "Participant QR Meal Pass for NMIT Hacks '27",
};

async function PassContent() {
  await connection();
  const session = await auth();
  const rawEmail = session?.user?.email;

  if (!rawEmail) {
    return <PassClient status="unauthenticated" />;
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
    return <PassClient status="unregistered" email={email} />;
  }

  return (
    <PassClient
      status="authenticated"
      participant={{
        id: participant.id,
        name: participant.name,
        teamName: participant.teamName,
        domain: participant.domain,
        email: participant.email,
        qrHash: participant.qrHash,
      }}
      meals={participant.meals.map((m) => ({
        id: m.id,
        day: m.day,
        mealType: m.mealType,
        markedAt: m.markedAt.toISOString(),
      }))}
    />
  );
}

function PassSkeleton() {
  return (
    <div className="mx-auto w-full max-w-md border-[3px] border-primary-dark bg-primary-light p-6 shadow-[6px_6px_0px_#0F0B14]">
      <div className="h-5 w-28 animate-pulse bg-primary/20" />
      <div className="mt-4 h-7 w-48 animate-pulse bg-primary-dark/15" />
      <div className="mt-6 h-56 w-full animate-pulse border-2 border-primary-dark/20 bg-white" />
    </div>
  );
}

export default function PassPage() {
  return (
    <main className="min-h-screen bg-primary px-4 py-8 text-primary-dark sm:py-12">
      <div className="mx-auto mb-6 flex max-w-md items-center justify-between">
        <Link
          href="/"
          className="border-2 border-primary-dark bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-[3px_3px_0px_#0F0B14]"
        >
          ← NMIT Hacks &apos;27
        </Link>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-light">
          /pass
        </span>
      </div>

      <Suspense fallback={<PassSkeleton />}>
        <PassContent />
      </Suspense>
    </main>
  );
}
