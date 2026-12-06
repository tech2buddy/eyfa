"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkCredentials, getAdmin, revokeSessions } from "@/lib/admin/auth";
import { isDemo, isPreviewOnly } from "@/lib/store";
import { addNote, getApplication, recordEmail, requestNewCopy, setDocumentCheck, setStatus } from "@/lib/admin/data";
import { siteUrl } from "@/lib/config";
import { decisionEmail, letterFileName, sendDecision, sendDocumentRequest, type Decision } from "@/lib/email";
import { isStatus } from "@/lib/admin/model";
import { SESSION_COOKIE, SESSION_HOURS, sealSession } from "@/lib/admin/session";
import { allow, allowKey } from "@/lib/rate-limit";
import { HUMAN_MESSAGE, isHuman } from "@/lib/human";

export type LoginState = { error?: string; email?: string };

/*
 * Password guessing is slowed down per connection and per account, with counts kept in the database (so they hold
 * across every server instance), behind the Turnstile bot check. This also stops attackers from using up Supabase's
 * own sign-in limit, which counts every request from this server together.
 */

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);
  const next = String(form.get("next") ?? "");
  if (!email || !password) return { error: "Enter your email address and password.", email };

  if (!(await isHuman())) return { error: HUMAN_MESSAGE, email };
  const okIp = await allow("loginIp", await headers());
  const okEmail = await allowKey("loginEmail", email);
  if (!okIp || !okEmail) return { error: "Too many attempts. Please wait 15 minutes and try again.", email };

  if (isPreviewOnly() && !isDemo()) return { error: "This is a preview of the site. Admin sign-in opens when the site goes live.", email };

  let admin = null;
  try {
    admin = await checkCredentials(email, password);
  } catch (e) {
    console.error("[admin login]", e);
    return { error: "Sign-in is unavailable right now. Please try again shortly.", email };
  }

  if (!admin) {
    await new Promise((r) => setTimeout(r, 500));
    return { error: "That email and password don’t match an admin account.", email };
  }

  (await cookies()).set(SESSION_COOKIE, await sealSession(admin.email, admin.name), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_HOURS * 3600,
  });
  redirect(next.startsWith("/admin") && !next.startsWith("//") && !next.includes("\\") ? next : "/admin");
}

export async function logout() {
  const admin = await getAdmin();
  if (admin) await revokeSessions(admin.email).catch((e) => console.error("[admin logout]", e));
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

export type ActionResult = { ok: true; warning?: string } | { ok: false; error: string };

const REF = /^GEYFSP-\d{4}-[A-Z0-9]{5,8}$/;

async function guard(reference: string): Promise<{ email: string; name: string } | ActionResult> {
  const admin = await getAdmin();
  if (!admin) return { ok: false, error: "Your session has ended. Please sign in again." };
  if (!REF.test(reference)) return { ok: false, error: "Unknown application." };
  return admin;
}

function done(reference: string, saved: boolean): ActionResult {
  if (!saved) return { ok: false, error: "This application could not be found." };
  revalidatePath("/admin", "layout");
  revalidatePath(`/admin/applications/${reference}`);
  return { ok: true };
}

const isDecision = (s: string): s is Decision => s === "approved" || s === "unsuccessful";

/**
 * Saves a status change. For "Selected" and "Not selected" the admin can also email the applicant (with a personal
 * message); a selection email carries the personalised acceptance letter.
 */
export async function changeStatus(
  reference: string,
  status: string,
  note: string,
  email?: { send: boolean; message: string },
): Promise<ActionResult> {
  const admin = await guard(reference);
  if ("ok" in admin) return admin;
  if (!isStatus(status)) return { ok: false, error: "Choose a valid status." };
  let saved: boolean;
  try {
    saved = await setStatus(reference, status, admin.name, note.trim().slice(0, 1000));
  } catch (e) {
    console.error("[admin status]", e);
    return { ok: false, error: "The status could not be saved. Please try again." };
  }
  if (!saved || !email?.send || !isDecision(status)) return done(reference, saved);

  const app = await getApplication(reference);
  if (!app) return done(reference, saved);
  let sent = false;
  try {
    sent = await sendDecision(app.email, status, {
      fullName: app.name,
      reference: app.reference,
      type: app.type,
      answers: app.answers,
      message: email.message.trim().slice(0, 2000),
    });
  } catch (e) {
    console.error("[admin decision email]", e);
  }
  await recordEmail(reference, admin.name, status, app.email, sent).catch((e) => console.error("[admin email log]", e));
  const result = done(reference, saved);
  return sent || !result.ok ? result : { ok: true, warning: "The status was saved, but the email could not be sent. Please try again later." };
}

export type DecisionPreview = { ok: true; to: string; subject: string; html: string; attachment: string | null } | { ok: false; error: string };

/** Shows the admin the exact email before it is sent. */
export async function previewDecision(reference: string, status: string, message: string): Promise<DecisionPreview> {
  const admin = await guard(reference);
  if ("ok" in admin) return { ok: false, error: admin.ok ? "Please try again." : admin.error };
  if (!isDecision(status)) return { ok: false, error: "There is no email for this status." };
  const app = await getApplication(reference);
  if (!app) return { ok: false, error: "This application could not be found." };
  const e = decisionEmail(status, { name: app.name, reference: app.reference, message: message.trim().slice(0, 2000) });
  return { ok: true, to: app.email, subject: e.subject, html: e.html, attachment: status === "approved" ? letterFileName(app.reference) : null };
}

/** Asks the applicant for a new copy of a document: emails them the reason and a private upload link. */
export async function requestDocument(reference: string, document: string, reason: string): Promise<ActionResult> {
  const admin = await guard(reference);
  if ("ok" in admin) return admin;
  const why = reason.trim().slice(0, 1000);
  if (why.length < 3) return { ok: false, error: "Please give the applicant a reason." };
  let req: Awaited<ReturnType<typeof requestNewCopy>>;
  try {
    req = await requestNewCopy(reference, document, why, admin.name);
  } catch (e) {
    console.error("[admin request document]", e);
    return { ok: false, error: "The request could not be saved. Please try again." };
  }
  if (!req) return { ok: false, error: "This document could not be found for this application." };
  const sent = await sendDocumentRequest(req.email, {
    name: req.fullName,
    reference,
    document: req.label,
    reason: why,
    link: `${siteUrl()}/geyfsp/resubmit/${req.token}`,
    expiresAt: req.expiresAt,
  });
  await recordEmail(reference, admin.name, "document_request", req.email, sent).catch((e) => console.error("[admin email log]", e));
  const result = done(reference, true);
  return sent ? result : { ok: true, warning: "The request was saved, but the email could not be sent. Please try again." };
}

export async function postNote(reference: string, text: string): Promise<ActionResult> {
  const admin = await guard(reference);
  if ("ok" in admin) return admin;
  const body = text.trim().slice(0, 2000);
  if (!body) return { ok: false, error: "Write a note first." };
  try {
    return done(reference, await addNote(reference, body, admin.name));
  } catch (e) {
    console.error("[admin note]", e);
    return { ok: false, error: "The note could not be saved. Please try again." };
  }
}

export async function checkDocument(reference: string, uploadId: string, verified: boolean | null): Promise<ActionResult> {
  const admin = await guard(reference);
  if ("ok" in admin) return admin;
  if (verified !== null && typeof verified !== "boolean") return { ok: false, error: "Invalid choice." };
  try {
    return done(reference, await setDocumentCheck(reference, uploadId, verified, admin.name));
  } catch (e) {
    console.error("[admin document]", e);
    return { ok: false, error: "The check could not be saved. Please try again." };
  }
}
