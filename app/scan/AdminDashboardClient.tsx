"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { MealType } from "@/app/generated/prisma/enums";
import {
  DAYS,
  formatSlotLabel,
  MEAL_LABELS,
  MEAL_SHORT_LABELS,
  MEAL_TYPES,
} from "@/app/lib/constants";
import CoordinatorScannerClient from "./CoordinatorScannerClient";

interface SlotCount {
  day: number;
  mealType: MealType;
  count: number;
}

interface ParticipantMeal {
  day: number;
  mealType: MealType;
  markedAt: string;
}

interface OverviewParticipant {
  id: string;
  name: string;
  teamName: string;
  domain: string;
  email: string;
  meals: ParticipantMeal[];
}

interface OverviewResponse {
  settings: {
    currentDay: number;
    currentMeal: MealType;
  };
  totalParticipants: number;
  activeSlotCount: number;
  slotCounts: SlotCount[];
  domains: string[];
  teams: string[];
  participants: OverviewParticipant[];
}

interface AdminDashboardClientProps {
  initialDay: number;
  initialMeal: MealType;
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function AdminDashboardClient({
  initialDay,
  initialMeal,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"dashboard" | "scanner">("dashboard");

  const [currentDay, setCurrentDay] = useState(initialDay);
  const [currentMeal, setCurrentMeal] = useState<MealType>(initialMeal);
  const [savingSlot, setSavingSlot] = useState(false);

  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("");
  const [teamFilter, setTeamFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | "claimed" | "unclaimed">(
    ""
  );
  const [filterDay, setFilterDay] = useState<number>(initialDay);
  const [filterMeal, setFilterMeal] = useState<MealType>(initialMeal);

  const [selectedCellInfo, setSelectedCellInfo] = useState<string | null>(null);

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (domainFilter) params.set("domain", domainFilter);
      if (teamFilter) params.set("team", teamFilter);
      if (statusFilter) {
        params.set("status", statusFilter);
        params.set("day", String(filterDay));
        params.set("meal", filterMeal);
      }

      const res = await fetch(`/api/admin/overview?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.status === 401 || res.status === 403) {
        router.refresh();
        return;
      }

      const data = (await res.json()) as OverviewResponse & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Failed to load overview");
        return;
      }

      setOverview(data);
      setCurrentDay(data.settings.currentDay);
      setCurrentMeal(data.settings.currentMeal);
    } catch {
      setError("Network error while loading overview");
    } finally {
      setLoading(false);
    }
  }, [
    search,
    domainFilter,
    teamFilter,
    statusFilter,
    filterDay,
    filterMeal,
    router,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchOverview();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchOverview]);

  async function handleUpdateSlot(nextDay: number, nextMeal: MealType) {
    setSavingSlot(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentDay: nextDay, currentMeal: nextMeal }),
      });

      if (res.status === 401 || res.status === 403) {
        router.refresh();
        return;
      }

      const data = (await res.json()) as {
        currentDay?: number;
        currentMeal?: MealType;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error ?? "Failed to update active slot");
        return;
      }

      if (data.currentDay) setCurrentDay(data.currentDay);
      if (data.currentMeal) setCurrentMeal(data.currentMeal);
      void fetchOverview();
    } catch {
      setError("Network error while updating slot");
    } finally {
      setSavingSlot(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/staff", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Admin Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-[3px] border-primary-dark bg-primary-light p-4 shadow-[6px_6px_0px_#0F0B14]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border-2 border-primary-dark bg-secondary px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
            Admin
          </span>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Active Meal Slot
            </div>
            <div className="text-sm font-bold uppercase tracking-wider text-primary-dark">
              {formatSlotLabel(currentDay, currentMeal)}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("dashboard")}
            className={`inline-flex items-center gap-1.5 border-2 border-primary-dark px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
              tab === "dashboard"
                ? "bg-primary text-primary-light"
                : "bg-white text-primary-dark"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Dashboard
          </button>

          <button
            type="button"
            onClick={() => setTab("scanner")}
            className={`inline-flex items-center gap-1.5 border-2 border-primary-dark px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
              tab === "scanner"
                ? "bg-primary text-primary-light"
                : "bg-white text-primary-dark"
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            Scanner
          </button>

          <button
            type="button"
            onClick={() => void fetchOverview()}
            title="Refresh"
            className="inline-flex items-center gap-1.5 border-2 border-primary-dark bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-dark"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            Sync
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 border-2 border-primary-dark bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-dark"
          >
            <LogOut className="h-3.5 w-3.5" />
            Out
          </button>
        </div>
      </div>

      {error && (
        <div className="border-[3px] border-primary-dark bg-red-200 px-4 py-3 text-xs font-bold text-primary-dark shadow-[4px_4px_0px_#0F0B14]">
          {error}
        </div>
      )}

      {tab === "scanner" ? (
        <CoordinatorScannerClient
          currentDay={currentDay}
          currentMeal={currentMeal}
          showTopBar={false}
        />
      ) : (
        <>
          {/* Active Meal Control Bar */}
          <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary-dark">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                Active Meal Control
              </h2>
              {savingSlot && (
                <span className="text-xs font-bold uppercase text-primary">
                  Updating...
                </span>
              )}
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-bold uppercase text-primary-dark/70">
                  Day:
                </span>
                {DAYS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    disabled={savingSlot}
                    onClick={() => void handleUpdateSlot(d, currentMeal)}
                    className={`border-2 border-primary-dark px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      currentDay === d
                        ? "bg-secondary text-primary-dark shadow-[2px_2px_0px_#0F0B14]"
                        : "bg-white text-primary-dark hover:bg-secondary/30"
                    }`}
                  >
                    Day {d}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-bold uppercase text-primary-dark/70">
                  Meal:
                </span>
                {MEAL_TYPES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    disabled={savingSlot}
                    onClick={() => void handleUpdateSlot(currentDay, m)}
                    className={`border-2 border-primary-dark px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      currentMeal === m
                        ? "bg-secondary text-primary-dark shadow-[2px_2px_0px_#0F0B14]"
                        : "bg-white text-primary-dark hover:bg-secondary/30"
                    }`}
                  >
                    {MEAL_LABELS[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[5px_5px_0px_#0F0B14]">
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                Total Participants
              </div>
              <div className="mt-2 text-3xl font-bold text-primary-dark">
                {overview?.totalParticipants ?? "—"}
              </div>
            </div>

            <div className="border-[3px] border-primary-dark bg-secondary p-5 shadow-[5px_5px_0px_#0F0B14]">
              <div className="text-xs font-bold uppercase tracking-wider text-primary-dark">
                Active Slot ({formatSlotLabel(currentDay, currentMeal)})
              </div>
              <div className="mt-2 text-3xl font-bold text-primary-dark">
                {overview
                  ? `${overview.activeSlotCount} / ${overview.totalParticipants}`
                  : "—"}
              </div>
            </div>

            <div className="border-[3px] border-primary-dark bg-primary-light p-4 shadow-[5px_5px_0px_#0F0B14]">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                All 12 Slots
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-bold">
                {overview?.slotCounts.map((s) => {
                  const isActive =
                    s.day === currentDay && s.mealType === currentMeal;
                  return (
                    <div
                      key={`${s.day}-${s.mealType}`}
                      className={`border border-primary-dark px-1 py-1 ${
                        isActive ? "bg-secondary" : "bg-white"
                      }`}
                    >
                      <div className="text-primary-dark/70">
                        D{s.day} {MEAL_SHORT_LABELS[s.mealType]}
                      </div>
                      <div className="text-xs text-primary-dark">{s.count}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Participant Matrix & Filters */}
          <div className="border-[3px] border-primary-dark bg-primary-light p-5 shadow-[6px_6px_0px_#0F0B14]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary-dark">
                Participant Meal Matrix (
                {overview?.participants.length ?? 0})
              </h2>
              {selectedCellInfo && (
                <span className="border-2 border-primary-dark bg-emerald-200 px-2.5 py-1 text-xs font-bold text-primary-dark">
                  {selectedCellInfo}
                </span>
              )}
            </div>

            {/* Filter Bar */}
            <div className="mb-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-primary-dark/50" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, or team..."
                  className="w-full border-2 border-primary-dark bg-white py-2 pl-9 pr-3 text-xs font-bold text-primary-dark placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                className="border-2 border-primary-dark bg-white px-2.5 py-2 text-xs font-bold text-primary-dark"
              >
                <option value="">All Domains</option>
                {overview?.domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="border-2 border-primary-dark bg-white px-2.5 py-2 text-xs font-bold text-primary-dark"
              >
                <option value="">All Teams</option>
                {overview?.teams.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as "" | "claimed" | "unclaimed"
                  )
                }
                className="border-2 border-primary-dark bg-white px-2.5 py-2 text-xs font-bold text-primary-dark"
              >
                <option value="">All Meal Status</option>
                <option value="claimed">Claimed</option>
                <option value="unclaimed">Unclaimed</option>
              </select>
            </div>

            {statusFilter && (
              <div className="mb-4 flex flex-wrap items-center gap-2 border-2 border-primary-dark bg-white px-3 py-2 text-xs font-bold">
                <span className="uppercase text-primary">
                  Filtering {statusFilter} for:
                </span>
                <select
                  value={filterDay}
                  onChange={(e) => setFilterDay(Number(e.target.value))}
                  className="border border-primary-dark bg-primary-light px-2 py-1 text-xs"
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      Day {d}
                    </option>
                  ))}
                </select>
                <select
                  value={filterMeal}
                  onChange={(e) => setFilterMeal(e.target.value as MealType)}
                  className="border border-primary-dark bg-primary-light px-2 py-1 text-xs"
                >
                  {MEAL_TYPES.map((m) => (
                    <option key={m} value={m}>
                      {MEAL_LABELS[m]}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto border-2 border-primary-dark bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-primary-dark bg-primary text-primary-light">
                    <th className="px-3 py-2.5 font-bold uppercase">
                      Participant
                    </th>
                    <th className="px-3 py-2.5 font-bold uppercase">Team</th>
                    <th className="px-3 py-2.5 font-bold uppercase">Domain</th>
                    {DAYS.flatMap((d) =>
                      MEAL_TYPES.map((m) => (
                        <th
                          key={`h-${d}-${m}`}
                          className="border-l border-primary-light/20 px-1.5 py-2.5 text-center text-[10px] font-bold uppercase"
                        >
                          D{d}
                          <br />
                          {MEAL_SHORT_LABELS[m]}
                        </th>
                      ))
                    )}
                  </tr>
                </thead>
                <tbody>
                  {overview?.participants.length === 0 ? (
                    <tr>
                      <td
                        colSpan={15}
                        className="px-4 py-8 text-center text-xs font-bold uppercase text-primary-dark/60"
                      >
                        No participants match the current filters.
                      </td>
                    </tr>
                  ) : (
                    overview?.participants.map((p) => {
                      const mealMap = new Map<string, string>();
                      for (const m of p.meals) {
                        mealMap.set(`${m.day}-${m.mealType}`, m.markedAt);
                      }

                      return (
                        <tr
                          key={p.id}
                          className="border-b border-primary-dark/20 hover:bg-primary-light/60"
                        >
                          <td className="px-3 py-2">
                            <div className="font-bold text-primary-dark">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-primary-dark/60">
                              {p.email}
                            </div>
                          </td>
                          <td className="px-3 py-2 font-bold text-primary">
                            {p.teamName}
                          </td>
                          <td className="px-3 py-2">
                            <span className="border border-primary-dark bg-secondary/40 px-1.5 py-0.5 text-[10px] font-bold uppercase">
                              {p.domain}
                            </span>
                          </td>
                          {DAYS.flatMap((d) =>
                            MEAL_TYPES.map((m) => {
                              const markedAt = mealMap.get(`${d}-${m}`);
                              return (
                                <td
                                  key={`${p.id}-${d}-${m}`}
                                  className="border-l border-primary-dark/15 px-1 py-2 text-center"
                                >
                                  {markedAt ? (
                                    <button
                                      type="button"
                                      title={`Claimed at ${formatTime(markedAt)}`}
                                      onClick={() =>
                                        setSelectedCellInfo(
                                          `${p.name} • D${d} ${MEAL_LABELS[m]} claimed at ${formatTime(markedAt)}`
                                        )
                                      }
                                      className="mx-auto inline-flex h-6 w-6 items-center justify-center border border-primary-dark bg-emerald-300 text-primary-dark"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                    </button>
                                  ) : (
                                    <span className="text-primary-dark/25">
                                      —
                                    </span>
                                  )}
                                </td>
                              );
                            })
                          )}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
