import "server-only";
import { cookies } from "next/headers";
import { clientIp } from "./rate-limit";

/**
 * Bot protection with Cloudflare Turnstile (free, usually invisible).
 * The page runs the Turnstile check in the background and posts the token to /api/human, which verifies it with
 * Cloudflare and sets a short-lived signed cookie. Uploads, submissions, tracking, resubmissions and admin sign-in
 * then require that cookie. Without TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY (local development)
 * the check is switched off.
 */

export const HUMAN_COOKIE = "geyfsp_human";
const HOURS = 2;
export const HUMAN_MESSAGE = "We are still checking your connection. Please wait a few seconds and try again.";

export const turnstileOn = () => Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const enc = new TextEncoder();
const b64url = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function sign(data: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("ADMIN_SESSION_SECRET must be set to at least 32 random characters.");
  const key = await crypto.subtle.importKey("raw", enc.encode(`human/${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

/** Checks a Turnstile token with Cloudflare. */
export async function verifyTurnstile(token: string, headers: Headers): Promise<boolean> {
  if (!turnstileOn()) return true;
  if (!token || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token });
    const ip = clientIp(headers);
    if (ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (e) {
    console.error("[turnstile]", e);
    return false;
  }
}

export async function issueHumanCookie(): Promise<void> {
  const exp = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(HUMAN_COOKIE, `${exp}.${await sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: HOURS * 3600,
  });
}

/** True when the visitor passed the Turnstile check recently (always true when Turnstile is not configured). */
export async function isHuman(): Promise<boolean> {
  if (!turnstileOn()) return true;
  const value = (await cookies()).get(HUMAN_COOKIE)?.value ?? "";
  const [exp, sig] = value.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  const expected = await sign(exp);
  if (expected.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}
