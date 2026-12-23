"use client";

import { signIn, signOut } from "next-auth/react";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertTriangle,
  Check,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import type { MealType } from "@/app/generated/prisma/enums";
import {
  DAY_LABELS,
  DAYS,
  MEAL_LABELS,
  MEAL_TYPES,
} from "@/app/lib/constants";

export interface PassMeal {
  id: string;
  day: number;
  mealType: MealType;
  markedAt: string;
}

export interface PassParticipant {
  id: string;
  name: string;
  teamName: string;
  domain: string;
  email: string;
  qrHash: string;
}

type PassClientProps =
  | { status: "unauthenticated" }
  | { status: "unregistered"; email: string }
  | {
      status: "authenticated";
      participant: PassParticipant;
      meals: PassMeal[];
    };

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function PassClient(props: PassClientProps) {
  if (props.status === "unauthenticated") {
    return (
      <div className="mx-auto w-full max-w-md space-y-5">
        <div className="border-[3px] border-primary-dark bg-primary-light p-6 shadow-[6px_6px_0px_#0F0B14]">
          <div className="mb-4 inline-flex items-center gap-2 border-2 border-primary-dark bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
            <Utensils className="h-3.5 w-3.5" />
            Meal Pass
          </div>

          <h1 className="text-2xl font-bold uppercase tracking-tight text-primary-dark">
            NMIT Hacks &apos;27
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-primary-dark/80">
            Sign in with your registered Google email to access your personal
            meal QR pass and 3-day meal tracker.
          </p>

          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/pass" })}
            className="mt-6 flex w-full items-center justify-center gap-3 border-[3px] border-primary-dark bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-light shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <ShieldCheck className="h-4 w-4 text-secondary" />
            Sign in with Google
          </button>
        </div>

        <div className="border-[3px] border-primary-dark bg-secondary p-4 text-primary-dark shadow-[4px_4px_0px_#0F0B14]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="text-xs leading-relaxed">
              <p className="font-bold uppercase tracking-wide">
                Using WhatsApp, Instagram, or Gmail?
              </p>
              <p className="mt-1">
                In-app browsers block Google Sign-In. Tap the menu icon and
                choose <strong>Open in Chrome / Safari</strong> before signing
                in.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (props.status === "unregistered") {
    return (
      <div className="mx-auto w-full max-w-md border-[3px] border-primary-dark bg-primary-light p-6 shadow-[6px_6px_0px_#0F0B14]">
        <div className="mb-4 inline-flex items-center gap-2 border-2 border-primary-dark bg-red-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
          <AlertTriangle className="h-3.5 w-3.5" />
          Not Registered
        </div>

        <h1 className="text-xl font-bold uppercase tracking-tight text-primary-dark">
          Email Not Found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-primary-dark/85">
          This email isn&apos;t registered for NMIT Hacks &apos;27. Sign in with
          your registered email.
        </p>

        <div className="mt-4 border-2 border-primary-dark bg-white px-3 py-2 text-xs font-bold text-primary-dark break-all">
          Signed in as: {props.email}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/pass" })}
            className="flex flex-1 items-center justify-center gap-2 border-[3px] border-primary-dark bg-secondary px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <RefreshCw className="h-4 w-4" />
            Switch Account
          </button>

          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/pass" })}
            className="flex items-center justify-center gap-2 border-[3px] border-primary-dark bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const { participant, meals } = props;
  const mealMap = new Map<string, PassMeal>();
  for (const m of meals) {
    mealMap.set(`${m.day}-${m.mealType}`, m);
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-5">
      {/* Top Identity Card */}
      <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block border-2 border-primary-dark bg-secondary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-dark">
              {participant.domain}
            </span>
            <h1 className="mt-2 text-xl font-bold uppercase tracking-tight text-primary-dark">
              {participant.name}
            </h1>
            <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-primary">
              Team: {participant.teamName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/pass" })}
            title="Sign out"
            className="inline-flex items-center gap-1.5 border-2 border-primary-dark bg-white px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-dark shadow-[2px_2px_0px_#0F0B14] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            <LogOut className="h-3.5 w-3.5" />
            Out
          </button>
        </div>

        {/* High-Contrast QR Container */}
        <div className="mt-5 flex flex-col items-center border-[3px] border-primary-dark bg-white p-5">
          <QRCodeSVG
            value={participant.qrHash}
            size={216}
            level="H"
            marginSize={4}
            bgColor="#FFFFFF"
            fgColor="#000000"
          />
          <p className="mt-3 text-center text-[11px] font-bold uppercase tracking-widest text-primary-dark/70">
            Show at Meal Counter
          </p>
        </div>
      </div>

      {/* Read-Only 3x4 Meal Grid */}
      <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary-dark">
            Meal Tracker
          </h2>
          <span className="text-xs font-bold text-primary">
            {meals.length} / {DAYS.length * MEAL_TYPES.length} Claimed
          </span>
        </div>

        <div className="space-y-3">
          {DAYS.map((day) => (
            <div
              key={day}
              className="border-2 border-primary-dark bg-white p-3"
            >
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                {DAY_LABELS[day]}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MEAL_TYPES.map((mealType) => {
                  const claimed = mealMap.get(`${day}-${mealType}`);
                  return (
                    <div
                      key={mealType}
                      className={
                        claimed
                          ? "flex flex-col justify-between border-2 border-primary-dark bg-emerald-200 px-2.5 py-2 text-primary-dark"
                          : "flex flex-col justify-between border-2 border-dashed border-primary-dark/35 bg-primary-light/60 px-2.5 py-2 text-primary-dark/55"
                      }
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          {MEAL_LABELS[mealType]}
                        </span>
                        {claimed && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </div>
                      <span className="mt-1 text-[10px] font-bold">
                        {claimed ? formatTime(claimed.markedAt) : "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
