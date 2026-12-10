import "server-only";
import { PROGRAMME, siteUrl } from "./config";
import {
  applicantConfirmation,
  decisionNotSelected,
  decisionSelected,
  documentRequest,
  teamDocumentReceived,
  teamNotification,
  type Email,
} from "./email-templates";
import { acceptanceLetter, type LetterInput } from "./letter";
import { enquiryEmail } from "./email-templates";
import { EYFA } from "./eyfa";
import type { InvolveForm } from "./involve";

/**
 * Sends email through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without a key (local development) the message is only logged.
 * Email failures never block a submission — the application is already saved.
 * Templates: lib/email-templates.ts. Acceptance letter: lib/letter.ts.
 */

type Attachment = { filename: string; content: string; content_type?: string };

async function send(to: string, email: Email, opts: { replyTo?: string; attachments?: Attachment[]; fromName?: string } = {}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  let from = process.env.EMAIL_FROM ?? `GEYFSP <noreply@eyfa.co.za>`;
  if (opts.fromName) from = `${opts.fromName} <${from.match(/<([^>]+)>/)?.[1] ?? from}>`;
  if (!key) {
    console.info(`[email:dev] to=${to} subject="${email.subject}" attachments=${opts.attachments?.length ?? 0}`);
    return true;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: email.subject,
        html: email.html,
        text: email.text,
        reply_to: opts.replyTo,
        attachments: opts.attachments,
      }),
    });
    if (!res.ok) {
      console.error(`[email] failed (${res.status}): ${await res.text()}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error("[email] failed", e);
    return false;
  }
}

const base64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");

export async function sendApplicantConfirmation(to: string, name: string, reference: string) {
  await send(to, applicantConfirmation(name, reference), { replyTo: PROGRAMME.contactEmail });
}

export async function notifyProgrammeTeam(reference: string, name: string, type: string) {
  const to = process.env.NOTIFY_EMAIL ?? PROGRAMME.contactEmail;
  await send(to, teamNotification(reference, name, type));
}

export async function sendDocumentRequest(to: string, input: Parameters<typeof documentRequest>[0]): Promise<boolean> {
  return send(to, documentRequest(input), { replyTo: PROGRAMME.contactEmail });
}

export async function notifyDocumentReceived(input: { name: string; reference: string; document: string }) {
  const to = process.env.NOTIFY_EMAIL ?? PROGRAMME.contactEmail;
  const url = `${siteUrl()}/admin/applications/${encodeURIComponent(input.reference)}`;
  await send(to, teamDocumentReceived({ ...input, url }));
}

export type Decision = "approved" | "unsuccessful";

/** The email exactly as it will be sent. Used for the admin preview too. */
export function decisionEmail(decision: Decision, input: { name: string; reference: string; message: string }): Email {
  return decision === "approved" ? decisionSelected(input) : decisionNotSelected(input);
}

export const letterFileName = (reference: string) => `GEYFSP-${PROGRAMME.year}-Acceptance-Letter-${reference.replace(/^GEYFSP-\d{4}-/, "")}.pdf`;

export async function sendDecision(to: string, decision: Decision, input: { message: string } & LetterInput): Promise<boolean> {
  const email = decisionEmail(decision, { name: input.fullName, reference: input.reference, message: input.message });
  const attachments: Attachment[] = [];
  if (decision === "approved") {
    const pdf = await acceptanceLetter(input);
    attachments.push({ filename: letterFileName(input.reference), content: base64(pdf), content_type: "application/pdf" });
  }
  return send(to, email, { replyTo: PROGRAMME.contactEmail, attachments });
}

/** A Get Involved form (donate, volunteer, partner, sponsor), sent to EYFA's inbox. Replies go to the sender. */
export async function sendEnquiry(form: InvolveForm, values: [string, string][], replyTo: string): Promise<boolean> {
  return send(EYFA.email, enquiryEmail(form.label, values), { replyTo, fromName: "EYFA website" });
}
