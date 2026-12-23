import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

export type StaffRole = "coordinator" | "admin";

export const STAFF_COOKIE_NAME = "nh27_staff_session";
export const STAFF_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 hours

function getJwtSecret(): Uint8Array {
  const secret = process.env.STAFF_JWT_SECRET;
  if (!secret) {
    throw new Error("STAFF_JWT_SECRET environment variable is not set.");
  }
  return new TextEncoder().encode(secret);
}

export async function signStaffToken(role: StaffRole): Promise<string> {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${STAFF_SESSION_MAX_AGE_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyStaffToken(
  token: string
): Promise<StaffRole | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      algorithms: ["HS256"],
    });
    if (payload.role === "admin" || payload.role === "coordinator") {
      return payload.role;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getStaffRole(): Promise<StaffRole | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(STAFF_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyStaffToken(token);
}

export async function requireStaffRole(
  allowedRoles: readonly StaffRole[] = ["coordinator", "admin"]
): Promise<StaffRole | null> {
  const role = await getStaffRole();
  if (!role || !allowedRoles.includes(role)) {
    return null;
  }
  return role;
}
