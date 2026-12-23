"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, Lock } from "lucide-react";

export default function StaffGateClient() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setError(data.error ?? "Invalid password");
        setLoading(false);
        return;
      }

      setPassword("");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md border-[3px] border-primary-dark bg-primary-light p-6 shadow-[6px_6px_0px_#0F0B14]">
      <div className="mb-4 inline-flex items-center gap-2 border-2 border-primary-dark bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
        <Lock className="h-3.5 w-3.5" />
        Staff Access
      </div>

      <h1 className="text-2xl font-bold uppercase tracking-tight text-primary-dark">
        Meal Counter Gate
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-primary-dark/80">
        Enter your coordinator or admin password to unlock the scanner or
        dashboard.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="staff-password"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-primary-dark"
          >
            Staff Password
          </label>
          <div className="relative flex items-center">
            <input
              id="staff-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password..."
              autoComplete="current-password"
              required
              className="w-full border-[3px] border-primary-dark bg-white px-3.5 py-3 pr-11 text-sm font-bold text-primary-dark placeholder:font-normal placeholder:text-primary-dark/40 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 p-1 text-primary-dark/70 hover:text-primary-dark"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="border-2 border-primary-dark bg-red-200 px-3 py-2 text-xs font-bold text-primary-dark">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !password.trim()}
          className="flex w-full items-center justify-center gap-2 border-[3px] border-primary-dark bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-light shadow-[4px_4px_0px_#0F0B14] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
        >
          <KeyRound className="h-4 w-4 text-secondary" />
          {loading ? "Verifying..." : "Unlock"}
        </button>
      </form>
    </div>
  );
}
