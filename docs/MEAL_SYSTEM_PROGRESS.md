# NMIT Hacks '27 — QR Meal-Tracking System Progress & Context

> **Purpose:** Persistent handoff & context document so any new session/account can immediately resume work without losing architectural decisions, installed versions, or step status.

---

## 1. Repository & Environment Facts

- **Framework:** Next.js `16.4.6` (App Router, `cacheComponents: true`, `partialPrefetching: true` in `next.config.ts`), React `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3`
- **Package Manager:** `pnpm@12.29.0`
- **Theme Tokens (`app/globals.css` & `app/layout.tsx`):**
  - Font: `Space_Mono` (`--font-space-mono`, weights `400`, `700`)
  - Primary: `#3B146B` (`--color-primary`)
  - Secondary: `#FFB458` (`--color-secondary`)
  - Light Surface: `#F7F4EE` (`--color-primary-light`)
  - Dark Surface: `#0F0B14` (`--color-primary-dark`)
- **Next.js 16 Note:** Always check `node_modules/next/dist/docs/` before writing server components, route handlers, or dynamic APIs (especially because `cacheComponents: true` is enabled in `next.config.ts`).

---

## 2. Installed Meal-System Packages

- `@prisma/client` (`7.10.1`) & `prisma` (dev)
- `next-auth` (`5.0.0-beta.32`) — stateless JWT Google OAuth for participants
- `bcryptjs` (`3.0.3`) & `@types/bcryptjs` (dev) — staff password hashing/verification
- `jose` (`6.3.1`) — `HttpOnly`, `Secure`, `SameSite=Lax` JWT cookie for coordinator/admin roles
- `qrcode.react` (`4.2.0`) — `level="H"`, `marginSize={4}` on solid white card
- `@yudiel/react-qr-scanner` (`2.6.0`) — tap-to-start rear camera (`facingMode: "environment"`)
- `tsx` (dev) — for running `prisma/seed.ts`

> **Note on Prisma 7:** `@prisma/client@7.10.1` was installed. When creating `prisma/schema.prisma`, `prisma.config.ts`, and `app/lib/prisma.ts` in Step 2, verify Prisma 7 conventions (e.g., `prisma.config.ts` vs `url = env("DATABASE_URL")` in `schema.prisma`, and driver adapter if required by Prisma 7).

---

## 3. Environment Variables (`.env.example`)

User will populate `.env` themselves later. Template lives at `.env.example`:
- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `QR_SECRET`
- `STAFF_JWT_SECRET`
- `SEED_COORD_PASSWORD`
- `SEED_ADMIN_PASSWORD`

---

## 4. Step-by-Step Roadmap & Status

| Step | Title | Status | Notes |
| --- | --- | --- | --- |
| 1 | Progress Tracker, Dependencies & `.env.example` | `done` | `.env.example` created, all deps installed (`prisma@7.10.1`, `@prisma/client@7.10.1`, `next-auth@5.0.0-beta.32`, `bcryptjs`, `jose`, `qrcode.react`, `@yudiel/react-qr-scanner`, `tsx`), `pnpm-workspace.yaml` build scripts approved |
| 2 | Database Schema, Prisma Client & Seed Script | `done` | `prisma7.config.ts`, `prisma/schema.prisma`, `app/lib/prisma.ts` (`@prisma/adapter-pg`), `app/lib/constants.ts`, `prisma/seed.ts`, `prisma/participants.example.csv`, `db:seed` script; `prisma generate` & `tsc --noEmit` passed |
| 3 | Authentication Layer (Google OAuth + Staff Gate) | `done` | `auth.ts`, `app/api/auth/[...nextauth]/route.ts`, `app/lib/staff-auth.ts`, `app/api/auth/staff/route.ts`; `tsc --noEmit` passed |
| 4 | Backend API Routes | `done` | `/api/pass`, `/api/scan/lookup`, `/api/scan/mark` (`P2002` -> `409`), `/api/admin/settings`, `/api/admin/overview`; `tsc --noEmit` passed |
| 5 | Participant Pass UI (`/pass`) | `done` | `app/pass/page.tsx` (`<Suspense>` for `cacheComponents`), `app/pass/PassClient.tsx` (Google sign-in, in-app browser warning, unregistered switch-account, `qrcode.react` white card, `3x4` meal grid); `tsc --noEmit` passed |
| 6 | Staff Gate & Coordinator Scanner UI (`/scan`) | `done` | `app/scan/page.tsx` (`<Suspense>`), `app/scan/StaffGateClient.tsx`, `app/scan/CoordinatorScannerClient.tsx` (`@yudiel/react-qr-scanner`, manual fallback, 2-step Mark In / Already Claimed); `tsc --noEmit` passed |
| 7 | Admin Dashboard UI & End-to-End Verification | `done` | `app/scan/AdminDashboardClient.tsx`, `app/scan/page.tsx` (admin role wired), `app/admin/page.tsx` (redirect to `/scan`); `next typegen`, `tsc --noEmit`, and `pnpm lint` passed (note: `pnpm build` hit Windows sandbox junction-point `os error 5` on `.next/node_modules/pg-*`; run `pnpm build` locally with `.env` set) |

---

## 5. Key Architectural Decisions & Safeguards

1. **No client trust on meal slots:** `/api/scan/mark` always reads `currentDay` and `currentMeal` from `Settings` (`id: 1`) on the server.
2. **DB-level race condition protection:** `MealLog` has `@@unique([participantId, day, mealType])`; `/api/scan/mark` catches Prisma `P2002` and returns `409 Conflict`.
3. **No hash leaks:** `/api/admin/settings` uses explicit `select` so `coordHash` and `adminHash` never leave the server.
4. **Email normalization:** Always `.toLowerCase().trim()` during CSV seed and Google OAuth lookup.
5. **Step-by-step confirmation:** Complete one step at a time, update this file, and ask the user for confirmation before starting the next step.
