import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { DOCUMENTS } from "./form-definition";
import { requestsFor } from "./doc-requests";
import { LOCAL_DIR, requireBackend } from "./store";

/**
 * "Track my application": an applicant looks up their own application with their reference number AND the email
 * address they applied with. A reference alone is not enough, because references get shared (WhatsApp, printouts).
 * Only what the applicant needs is returned: no ID number, answers, scores or team notes.
 */

export type TrackStage = "received" | "review" | "selected" | "not_selected" | "withdrawn";

export type TrackedApplication = {
  reference: string;
  firstName: string;
  submittedAt: string;
  stage: TrackStage;
  /** Documents the team has asked the applicant to send again. */
  requests: { document: string; requestedAt: string; expiresAt: string; state: "open" | "expired" }[];
};

/** GEYFSP-2027-7KQ4MX. Also accepts just the last part, lower case and stray spaces. */
export function normaliseReference(input: string, year: number): string | null {
  const s = input.toUpperCase().replace(/\s+/g, "");
  const full = /^[2-9A-HJ-NP-Z]{6}$/.test(s) ? `GEYFSP-${year}-${s}` : s;
  return /^GEYFSP-\d{4}-[2-9A-HJ-NP-Z]{6}$/.test(full) ? full : null;
}

const STAGE: Record<string, TrackStage> = {
  submitted: "received",
  under_review: "review",
  // Shortlisting is an internal step; to the applicant it is still "being reviewed".
  shortlisted: "review",
  approved: "selected",
  unsuccessful: "not_selected",
  withdrawn: "withdrawn",
};

/** Constant-time comparison, so response timing does not reveal how much of an email matched. */
function sameEmail(a: string, b: string): boolean {
  const h = (s: string) => createHash("sha256").update(s.trim().toLowerCase()).digest();
  return timingSafeEqual(h(a), h(b));
}

export async function trackApplication(reference: string, email: string): Promise<TrackedApplication | null> {
  const backend = requireBackend();
  let row: { id: string; reference: string; fullName: string; email: string; status: string; submittedAt: string } | null = null;

  if (backend === "local") {
    try {
      const a = JSON.parse(await readFile(path.join(LOCAL_DIR, "applications", `${reference}.json`), "utf8"));
      row = { id: a.id ?? a.reference, reference: a.reference, fullName: a.fullName, email: a.email, status: a.status ?? "submitted", submittedAt: a.createdAt };
    } catch {
      row = null;
    }
  } else {
    const { data, error } = await backend
      .from("geyfsp_applications")
      .select("id, reference, full_name, email, status, submitted_at")
      .eq("reference", reference)
      .maybeSingle();
    if (error) throw new Error(`Could not look up the application: ${error.message}`);
    if (data) row = { id: data.id, reference: data.reference, fullName: data.full_name, email: data.email, status: data.status, submittedAt: data.submitted_at };
  }

  // Same answer whether the reference or the email is wrong, so neither can be confirmed on its own.
  if (!row || !sameEmail(row.email, email)) return null;

  const latest = new Map<string, Awaited<ReturnType<typeof requestsFor>>[number]>();
  for (const r of await requestsFor(row.id, row.reference)) if (!latest.has(r.document)) latest.set(r.document, r); // newest first
  const requests = [...latest.values()]
    .filter((r) => r.state === "open" || r.state === "expired")
    .map((r) => {
      const def = DOCUMENTS.find((d) => d.key === r.document);
      return {
        document: def ? `${def.ref} ${def.label}` : r.document,
        requestedAt: r.requestedAt,
        expiresAt: r.expiresAt,
        state: r.state as "open" | "expired",
      };
    });

  const stage = STAGE[row.status] ?? "received";
  return {
    reference: row.reference,
    firstName: row.fullName.trim().split(/\s+/)[0] || row.fullName,
    submittedAt: row.submittedAt,
    stage,
    // Outstanding requests do not matter once the application is closed.
    requests: stage === "not_selected" || stage === "withdrawn" ? [] : requests,
  };
}
