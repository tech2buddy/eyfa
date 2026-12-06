import { NextResponse } from "next/server";
import { issueHumanCookie, verifyTurnstile } from "@/lib/human";

/** Receives a Turnstile token from the page and, if Cloudflare confirms it, sets the short-lived "human" cookie. */
export async function POST(request: Request) {
  let token = "";
  try {
    token = String(((await request.json()) as { token?: unknown }).token ?? "");
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!(await verifyTurnstile(token, request.headers))) return NextResponse.json({ ok: false }, { status: 403 });
  await issueHumanCookie();
  return NextResponse.json({ ok: true });
}
