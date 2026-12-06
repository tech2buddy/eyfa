"use server";

import { headers } from "next/headers";
import { PROGRAMME } from "@/lib/config";
import { LIMIT_MESSAGE, allow } from "@/lib/rate-limit";
import { HUMAN_MESSAGE, isHuman } from "@/lib/human";
import { isPreviewOnly, PREVIEW_MESSAGE } from "@/lib/store";
import { normaliseReference, trackApplication, type TrackedApplication } from "@/lib/track";

export type TrackState =
  | { status: "idle"; reference?: string; email?: string }
  | { status: "error"; message: string; reference: string; email: string; field?: "reference" | "email" }
  | { status: "found"; application: TrackedApplication };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function lookUp(_prev: TrackState, form: FormData): Promise<TrackState> {
  const rawRef = String(form.get("reference") ?? "").slice(0, 40);
  const email = String(form.get("email") ?? "").trim().slice(0, 200);
  const fail = (message: string, field?: "reference" | "email"): TrackState => ({ status: "error", message, reference: rawRef, email, field });

  const reference = normaliseReference(rawRef, PROGRAMME.year);
  if (!reference) return fail("Please enter your reference number as it appears in your confirmation email, for example GEYFSP-2027-7KQ4MX.", "reference");
  if (!EMAIL.test(email)) return fail("Please enter the email address you applied with.", "email");
  if (isPreviewOnly()) return fail(PREVIEW_MESSAGE);
  if (!(await isHuman())) return fail(HUMAN_MESSAGE);
  if (!(await allow("track", await headers()))) return fail(LIMIT_MESSAGE);

  try {
    const application = await trackApplication(reference, email);
    if (!application) {
      return fail(
        `We could not find an application with that reference number and email address. Please check both against your confirmation email, or write to ${PROGRAMME.contactEmail}.`,
      );
    }
    return { status: "found", application };
  } catch (e) {
    console.error("[track]", e);
    return fail("Something went wrong on our side. Please try again in a few minutes.");
  }
}
