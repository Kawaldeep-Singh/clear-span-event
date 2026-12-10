import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./session";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** Constant-time check of the admin username and password from the environment. */
export function credentialsMatch(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUser || !expectedPassword) return false;
  const userOk = timingSafeEqual(digest(username.trim().toLowerCase()), digest(expectedUser.trim().toLowerCase()));
  const passOk = timingSafeEqual(digest(password), digest(expectedPassword));
  return userOk && passOk;
}

export async function getAdmin() {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
}

/** Use in every admin API route, in addition to the middleware. Returns a 401 response when not signed in. */
export async function requireAdmin(): Promise<NextResponse | null> {
  return (await getAdmin()) ? null : NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

// Small in-memory limiter: good enough to slow down guessing on a single instance.
const attempts = new Map<string, { count: number; until: number }>();
export function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.until < now) { attempts.set(key, { count: 1, until: now + windowMs }); return false; }
  entry.count += 1;
  return entry.count > max;
}

export function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}
