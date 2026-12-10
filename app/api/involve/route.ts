import { NextResponse } from "next/server";
import { FORMS, isKind, validate } from "@/lib/involve";
import { HUMAN_MESSAGE, isHuman } from "@/lib/human";
import { LIMIT_MESSAGE, allow } from "@/lib/rate-limit";
import { sendEnquiry } from "@/lib/email";

/**
 * Receives the Get Involved forms (donate, volunteer, partner, sponsor) and emails them to info@eyfa.co.za.
 * Nothing is stored. Protected like the other public forms: the Turnstile human check, a per-connection limit,
 * a hidden honeypot field, strict field checks, and every value escaped in the email.
 */
const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 32_000) return fail("That message is too long.", 413);
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail("Something went wrong. Please try again.");
  }
  if (!body || typeof body !== "object" || !isKind(body.kind)) return fail("Unknown form.");
  // Bots fill every field; people never see this one. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  if (!(await isHuman())) return fail(HUMAN_MESSAGE, 403);
  if (!(await allow("enquiry", request.headers))) return fail(LIMIT_MESSAGE, 429);

  const form = FORMS[body.kind];
  const result = validate(form, body);
  if (!result.ok) return fail(result.error);

  const replyTo = String(body.email).trim();
  const sent = await sendEnquiry(form, result.values, replyTo);
  if (!sent) return fail("We could not send your form just now. Please try again, or email info@eyfa.co.za.", 502);
  return NextResponse.json({ ok: true });
}
