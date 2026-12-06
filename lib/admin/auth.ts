import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { requireBackend } from "@/lib/store";
import { SESSION_COOKIE, unsealSession } from "./session";

/**
 * Admin sign-in. One role: every admin can see and manage every application.
 *  - Production: passwords are checked by Supabase Auth (hashed and rate-limited there), and the
 *    email must also be listed and active in `geyfsp_admins`. Public sign-up must be switched off.
 *  - Local development: one admin from DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD in .env.local.
 */

export type Admin = { email: string; name: string };

const norm = (e: string) => e.trim().toLowerCase();

async function sha256(s: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}

/** Compares two strings without leaking where they differ. */
async function safeEqual(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function devAdmin(): (Admin & { password: string }) | null {
  // DEMO_ADMIN_* is the login for demo mode on a hosted preview; DEV_ADMIN_* is the local .env.local login.
  const email = process.env.DEMO_ADMIN_EMAIL || process.env.DEV_ADMIN_EMAIL;
  const password = process.env.DEMO_ADMIN_PASSWORD || process.env.DEV_ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) return null;
  return { email: norm(email), name: process.env.DEMO_ADMIN_NAME || process.env.DEV_ADMIN_NAME || "Programme admin", password };
}

/** Local development only: sign-outs, kept in memory. */
const devSignOuts = new Map<string, number>();

/** Looks the email up in the admin list. Returns null if it is not an active admin. */
export async function findAdmin(email: string): Promise<Admin | null> {
  return (await findAdminRecord(email))?.admin ?? null;
}

async function findAdminRecord(email: string): Promise<{ admin: Admin; validAfter: number } | null> {
  const backend = requireBackend();
  if (backend === "local") {
    const dev = devAdmin();
    return dev && dev.email === norm(email)
      ? { admin: { email: dev.email, name: dev.name }, validAfter: devSignOuts.get(dev.email) ?? 0 }
      : null;
  }
  const { data, error } = await backend
    .from("geyfsp_admins")
    .select("email, name, active, sessions_valid_after")
    .eq("email", norm(email))
    .maybeSingle();
  if (error) throw new Error(`Could not check admin list: ${error.message}`);
  if (!data?.active) return null;
  return {
    admin: { email: data.email, name: data.name || data.email },
    validAfter: data.sessions_valid_after ? new Date(data.sessions_valid_after).getTime() : 0,
  };
}

/** Ends every session of this admin on the server, including copies of the cookie. */
export async function revokeSessions(email: string): Promise<void> {
  const backend = requireBackend();
  if (backend === "local") {
    devSignOuts.set(norm(email), Date.now());
    return;
  }
  const { error } = await backend.from("geyfsp_admins").update({ sessions_valid_after: new Date().toISOString() }).eq("email", norm(email));
  if (error) throw new Error(`Could not sign out: ${error.message}`);
}

export async function checkCredentials(email: string, password: string): Promise<Admin | null> {
  const backend = requireBackend();
  if (backend === "local") {
    const dev = devAdmin();
    if (!dev) return null;
    const ok = (await safeEqual(norm(email), dev.email)) && (await safeEqual(password, dev.password));
    return ok ? { email: dev.email, name: dev.name } : null;
  }

  // A throwaway client: the Supabase session is only used to prove the password, then discarded.
  const auth = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  }).auth;
  const { data, error } = await auth.signInWithPassword({ email: norm(email), password });
  if (error || !data.user?.email) return null;
  void auth.signOut().catch(() => {});

  const admin = await findAdmin(data.user.email);
  if (admin) {
    await backend.from("geyfsp_admins").update({ last_login_at: new Date().toISOString() }).eq("email", admin.email);
  }
  return admin;
}

/**
 * The signed-in admin, or null. Re-checks the admin list on every request, so a removed admin loses access at once,
 * and refuses sessions issued before the admin last signed out.
 */
export async function getAdmin(): Promise<Admin | null> {
  const session = await unsealSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return null;
  const rec = await findAdminRecord(session.email);
  if (!rec || session.iat < rec.validAfter) return null;
  return rec.admin;
}

export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
