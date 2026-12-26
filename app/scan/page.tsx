import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { prisma } from "@/app/lib/prisma";
import { getStaffRole } from "@/app/lib/staff-auth";
import AdminDashboardClient from "./AdminDashboardClient";
import CoordinatorScannerClient from "./CoordinatorScannerClient";
import StaffGateClient from "./StaffGateClient";

export const metadata: Metadata = {
  title: "Meal Scanner",
  description: "Staff QR Meal Scanner & Admin Dashboard for NMIT Hacks '27",
};

async function ScanContent() {
  await connection();
  const role = await getStaffRole();

  if (!role) {
    return <StaffGateClient />;
  }

  const settings = await prisma.settings.findUnique({
    where: { id: 1 },
    select: { currentDay: true, currentMeal: true },
  });

  if (!settings) {
    return (
      <div className="mx-auto max-w-md border-[3px] border-primary-dark bg-red-200 p-6 text-sm font-bold text-primary-dark shadow-[6px_6px_0px_#0F0B14]">
        Settings row (id: 1) is not initialized. Run the database seed script
        first.
      </div>
    );
  }

  if (role === "admin") {
    return (
      <AdminDashboardClient
        initialDay={settings.currentDay}
        initialMeal={settings.currentMeal}
      />
    );
  }

  return (
    <CoordinatorScannerClient
      currentDay={settings.currentDay}
      currentMeal={settings.currentMeal}
    />
  );
}

function ScanSkeleton() {
  return (
    <div className="mx-auto w-full max-w-md border-[3px] border-primary-dark bg-primary-light p-6 shadow-[6px_6px_0px_#0F0B14]">
      <div className="h-5 w-28 animate-pulse bg-primary/20" />
      <div className="mt-4 h-7 w-48 animate-pulse bg-primary-dark/15" />
      <div className="mt-6 h-40 w-full animate-pulse border-2 border-primary-dark/20 bg-white" />
    </div>
  );
}

export default function ScanPage() {
  return (
    <main className="min-h-screen bg-primary px-4 py-8 text-primary-dark sm:py-12">
      <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="border-2 border-primary-dark bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-[3px_3px_0px_#0F0B14]"
        >
          ← NMIT Hacks &apos;27
        </Link>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-light">
          /scan
        </span>
      </div>

      <Suspense fallback={<ScanSkeleton />}>
        <ScanContent />
      </Suspense>
    </main>
  );
}
