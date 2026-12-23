"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Scanner, type IDetectedBarcode } from "@yudiel/react-qr-scanner";
import {
  AlertCircle,
  Camera,
  CameraOff,
  CheckCircle2,
  LogOut,
  RotateCcw,
  Search,
  UserCheck,
  XCircle,
} from "lucide-react";
import type { MealType } from "@/app/generated/prisma/enums";
import { formatSlotLabel } from "@/app/lib/constants";

interface LookupMatch {
  id: string;
  name: string;
  teamName: string;
  domain: string;
  alreadyClaimed: boolean;
  markedAt: string | null;
}

interface CoordinatorScannerClientProps {
  currentDay: number;
  currentMeal: MealType;
  showTopBar?: boolean;
}

function formatTime(iso: string | null): string {
  if (!iso) return "--:--";
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function CoordinatorScannerClient({
  currentDay: initialDay,
  currentMeal: initialMeal,
  showTopBar = true,
}: CoordinatorScannerClientProps) {
  const router = useRouter();
  const [slotOverride, setSlotOverride] = useState<{
    day: number;
    meal: MealType;
  } | null>(null);
  const activeDay = slotOverride?.day ?? initialDay;
  const activeMeal = slotOverride?.meal ?? initialMeal;

  const [scannerActive, setScannerActive] = useState(false);
  const [scannerPaused, setScannerPaused] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const [manualName, setManualName] = useState("");
  const [manualTeam, setManualTeam] = useState("");

  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [matches, setMatches] = useState<LookupMatch[]>([]);
  const [selected, setSelected] = useState<LookupMatch | null>(null);

  const [markLoading, setMarkLoading] = useState(false);
  const [markSuccessTime, setMarkSuccessTime] = useState<string | null>(null);

  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const resetToScanner = useCallback(() => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setSelected(null);
    setMatches([]);
    setLookupError(null);
    setMarkSuccessTime(null);
    setScannerPaused(false);
  }, []);

  async function runLookup(payload: {
    qrHash?: string;
    name?: string;
    teamName?: string;
  }) {
    setLookupLoading(true);
    setLookupError(null);
    setMatches([]);
    setSelected(null);
    setMarkSuccessTime(null);

    try {
      const res = await fetch("/api/scan/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        matches?: LookupMatch[];
        currentDay?: number;
        currentMeal?: MealType;
      };

      if (res.status === 401) {
        router.refresh();
        return;
      }

      if (!res.ok || !data.matches) {
        setLookupError(data.error ?? "Lookup failed");
        return;
      }

      if (data.currentDay && data.currentMeal) {
        setSlotOverride({ day: data.currentDay, meal: data.currentMeal });
      }

      if (data.matches.length === 1) {
        setSelected(data.matches[0]);
      } else {
        setMatches(data.matches);
      }
    } catch {
      setLookupError("Network error during lookup");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleQrScan(detectedCodes: IDetectedBarcode[]) {
    if (scannerPaused || lookupLoading || selected) return;
    const raw = detectedCodes[0]?.rawValue?.trim();
    if (!raw) return;

    setScannerPaused(true);
    void runLookup({ qrHash: raw });
  }

  function handleManualSubmit(e: FormEvent) {
    e.preventDefault();
    if (!manualName.trim() && !manualTeam.trim()) return;
    setScannerPaused(true);
    void runLookup({
      name: manualName.trim() || undefined,
      teamName: manualTeam.trim() || undefined,
    });
  }

  async function handleMarkIn() {
    if (!selected || markLoading) return;
    setMarkLoading(true);
    setLookupError(null);

    try {
      const res = await fetch("/api/scan/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantId: selected.id }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        markedAt?: string;
        error?: string;
      };

      if (res.status === 401) {
        router.refresh();
        return;
      }

      if (res.status === 409) {
        setSelected({
          ...selected,
          alreadyClaimed: true,
          markedAt: data.markedAt ?? null,
        });
        return;
      }

      if (!res.ok) {
        setLookupError(data.error ?? "Failed to mark meal");
        return;
      }

      setMarkSuccessTime(data.markedAt ?? new Date().toISOString());
      setManualName("");
      setManualTeam("");

      resetTimerRef.current = setTimeout(() => {
        resetToScanner();
      }, 1600);
    } catch {
      setLookupError("Network error while marking meal");
    } finally {
      setMarkLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/staff", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-5">
      {showTopBar && (
        <div className="flex items-center justify-between gap-3 border-[3px] border-primary-dark bg-primary-light px-4 py-3 shadow-[5px_5px_0px_#0F0B14]">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Active Slot
            </div>
            <div className="text-sm font-bold uppercase tracking-wider text-primary-dark">
              {formatSlotLabel(activeDay, activeMeal)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Log out"
            className="inline-flex items-center gap-1.5 border-2 border-primary-dark bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-[2px_2px_0px_#0F0B14] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            <LogOut className="h-3.5 w-3.5" />
            Out
          </button>
        </div>
      )}

      {/* Verification Card (takes priority when a participant is selected) */}
      {selected ? (
        <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block border-2 border-primary-dark bg-secondary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-dark">
                {selected.domain}
              </span>
              <h2 className="mt-2 text-xl font-bold uppercase tracking-tight text-primary-dark">
                {selected.name}
              </h2>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                Team: {selected.teamName}
              </p>
            </div>
          </div>

          {markSuccessTime ? (
            <div className="mt-5 border-[3px] border-primary-dark bg-emerald-300 p-4 text-primary-dark">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Marked In at {formatTime(markSuccessTime)}
              </div>
              <p className="mt-1 text-xs">Returning to scanner...</p>
            </div>
          ) : selected.alreadyClaimed ? (
            <div className="mt-5 space-y-4">
              <div className="border-[3px] border-primary-dark bg-red-300 p-4 text-primary-dark">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  <XCircle className="h-5 w-5 shrink-0" />
                  Already Claimed at {formatTime(selected.markedAt)}
                </div>
              </div>

              <button
                type="button"
                onClick={resetToScanner}
                className="flex w-full items-center justify-center gap-2 border-[3px] border-primary-dark bg-secondary px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <RotateCcw className="h-4 w-4" />
                Scan Next
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {lookupError && (
                <div className="border-2 border-primary-dark bg-red-200 px-3 py-2 text-xs font-bold text-primary-dark">
                  {lookupError}
                </div>
              )}

              <button
                type="button"
                onClick={handleMarkIn}
                disabled={markLoading}
                className="flex w-full items-center justify-center gap-2 border-[3px] border-primary-dark bg-emerald-300 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
              >
                <UserCheck className="h-4 w-4" />
                {markLoading ? "Marking..." : "Mark In"}
              </button>

              <button
                type="button"
                onClick={resetToScanner}
                className="flex w-full items-center justify-center gap-2 border-2 border-primary-dark bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-dark"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Camera QR Scanner Card */}
          <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary-dark">
                QR Scanner
              </h2>
              {scannerActive && (
                <button
                  type="button"
                  onClick={() => {
                    setScannerActive(false);
                    setScannerPaused(false);
                    setCameraError(null);
                  }}
                  className="inline-flex items-center gap-1 border-2 border-primary-dark bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-dark"
                >
                  <CameraOff className="h-3.5 w-3.5" />
                  Stop
                </button>
              )}
            </div>

            {!scannerActive ? (
              <button
                type="button"
                onClick={() => {
                  setCameraError(null);
                  setLookupError(null);
                  setScannerPaused(false);
                  setScannerActive(true);
                }}
                className="flex w-full items-center justify-center gap-2.5 border-[3px] border-primary-dark bg-secondary px-5 py-4 text-sm font-bold uppercase tracking-wider text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <Camera className="h-5 w-5" />
                Start Scanner
              </button>
            ) : (
              <div className="overflow-hidden border-[3px] border-primary-dark bg-primary-dark">
                <Scanner
                  onScan={handleQrScan}
                  onError={(err) => {
                    const msg =
                      err instanceof Error
                        ? err.message
                        : "Unable to access camera";
                    setCameraError(msg);
                  }}
                  constraints={{ facingMode: "environment" }}
                  formats={["qr_code"]}
                  paused={scannerPaused}
                  components={{ finder: true }}
                />
              </div>
            )}

            {cameraError && (
              <div className="mt-3 flex items-start gap-2 border-2 border-primary-dark bg-red-200 px-3 py-2 text-xs font-bold text-primary-dark">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{cameraError}</span>
              </div>
            )}
          </div>

          {/* Multi-match Picker */}
          {matches.length > 1 && (
            <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary-dark">
                  Select Participant ({matches.length})
                </h3>
                <button
                  type="button"
                  onClick={resetToScanner}
                  className="text-xs font-bold uppercase underline text-primary"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-2">
                {matches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelected(m)}
                    className="flex w-full items-center justify-between border-2 border-primary-dark bg-white px-3.5 py-2.5 text-left transition-colors hover:bg-secondary/40"
                  >
                    <div>
                      <div className="text-sm font-bold text-primary-dark">
                        {m.name}
                      </div>
                      <div className="text-[11px] font-bold uppercase text-primary">
                        {m.teamName} • {m.domain}
                      </div>
                    </div>
                    <span
                      className={
                        m.alreadyClaimed
                          ? "border border-primary-dark bg-red-200 px-2 py-0.5 text-[10px] font-bold uppercase"
                          : "border border-primary-dark bg-emerald-200 px-2 py-0.5 text-[10px] font-bold uppercase"
                      }
                    >
                      {m.alreadyClaimed ? "Claimed" : "Eligible"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {lookupError && (
            <div className="flex items-center justify-between gap-2 border-[3px] border-primary-dark bg-red-200 px-4 py-3 text-xs font-bold text-primary-dark shadow-[4px_4px_0px_#0F0B14]">
              <span>{lookupError}</span>
              <button
                type="button"
                onClick={resetToScanner}
                className="shrink-0 border border-primary-dark bg-white px-2.5 py-1 text-[10px] uppercase"
              >
                Retry
              </button>
            </div>
          )}

          {/* Manual Fallback Lookup Form */}
          <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-primary-dark">
              Manual Fallback
            </h2>
            <form onSubmit={handleManualSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="manual-name"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-primary-dark"
                >
                  Participant Name
                </label>
                <input
                  id="manual-name"
                  type="text"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full border-2 border-primary-dark bg-white px-3 py-2 text-sm font-bold text-primary-dark placeholder:font-normal placeholder:text-primary-dark/40 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="manual-team"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-primary-dark"
                >
                  Team Name
                </label>
                <input
                  id="manual-team"
                  type="text"
                  value={manualTeam}
                  onChange={(e) => setManualTeam(e.target.value)}
                  placeholder="e.g. Team Nebula"
                  className="w-full border-2 border-primary-dark bg-white px-3 py-2 text-sm font-bold text-primary-dark placeholder:font-normal placeholder:text-primary-dark/40 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <button
                type="submit"
                disabled={
                  lookupLoading || (!manualName.trim() && !manualTeam.trim())
                }
                className="flex w-full items-center justify-center gap-2 border-[3px] border-primary-dark bg-primary px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-light shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
              >
                <Search className="h-4 w-4 text-secondary" />
                {lookupLoading ? "Searching..." : "Lookup Participant"}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
