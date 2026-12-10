import "server-only";
import { createHash } from "node:crypto";
import { supabase } from "./store";

/**
 * Limits on the public endpoints and admin sign-in, so scripts cannot flood storage, the inbox or the login.
 * Per-connection limits are generous enough for a community centre helping several young people apply on one
 * connection; the site-wide daily upload cap is a circuit breaker against a distributed attack.
 * Counts live in Supabase (shared by every server instance); in local development they are kept in memory.
 * If the count cannot be read, the request is allowed (a database glitch must not block real applicants).
 */

export const LIMITS = {
  upload: { max: 30, windowSeconds: 3600 },
  uploadSite: { max: 2500, windowSeconds: 86_400 },
  submit: { max: 10, windowSeconds: 3600 },
  resubmit: { max: 15, windowSeconds: 3600 },
  track: { max: 20, windowSeconds: 3600 },
  enquiry: { max: 6, windowSeconds: 3600 },
  loginIp: { max: 20, windowSeconds: 3600 },
  loginEmail: { max: 6, windowSeconds: 900 },
} as const;

export type LimitName = keyof typeof LIMITS;
export const LIMIT_MESSAGE = "Too many attempts from this connection. Please wait a while and try again.";
export const BUSY_MESSAGE = "The upload service is very busy right now. Please try again in a few hours, or email your documents to info@eyfa.co.za.";

/**
 * The visitor's IP address. Only headers set by the hosting platform are trusted (a visitor can fake
 * X-Forwarded-For): Cloudflare sets CF-Connecting-IP, Vercel sets X-Real-IP. Anything else shares one bucket.
 */
export function clientIp(headers: Headers): string {
  const cf = headers.get("cf-connecting-ip");
  if (cf) return cf;
  if (process.env.VERCEL) return headers.get("x-real-ip") ?? "unknown";
  return "unknown";
}

const memory = new Map<string, { window: number; hits: number }>();

async function hit(name: LimitName, subject: string): Promise<boolean> {
  const { max, windowSeconds } = LIMITS[name];
  const salt = process.env.ADMIN_SESSION_SECRET ?? "geyfsp";
  const key = createHash("sha256").update(`${name}:${subject}:${salt}`).digest("hex");
  const db = supabase();

  if (!db) {
    const window = Math.floor(Date.now() / 1000 / windowSeconds);
    const cur = memory.get(key);
    const hits = cur && cur.window === window ? cur.hits + 1 : 1;
    memory.set(key, { window, hits });
    return hits <= max;
  }

  try {
    const { data, error } = await db.rpc("geyfsp_hit", { p_key: key, p_window_seconds: windowSeconds });
    if (error) throw error;
    return typeof data === "number" ? data <= max : true;
  } catch (e) {
    console.error("[rate-limit]", e);
    return true;
  }
}

/** Records a hit for this visitor and returns false when they are over the limit. */
export function allow(name: LimitName, headers: Headers): Promise<boolean> {
  return hit(name, clientIp(headers));
}

/** Records a hit against something other than the visitor (an email address, or "site" for a global cap). */
export function allowKey(name: LimitName, subject: string): Promise<boolean> {
  return hit(name, subject.trim().toLowerCase());
}
