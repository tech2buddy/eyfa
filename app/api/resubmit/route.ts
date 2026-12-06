import { NextResponse } from "next/server";
import { UPLOADS } from "@/lib/config";
import { DOCUMENTS } from "@/lib/form-definition";
import { ACTIVE_PDF_MESSAGE, pdfHasActiveContent, sniff } from "@/lib/file-type";
import { HUMAN_MESSAGE, isHuman } from "@/lib/human";
import { saveUpload } from "@/lib/store";
import { findByToken, fulfil } from "@/lib/doc-requests";
import { recordResubmission } from "@/lib/admin/data";
import { notifyDocumentReceived } from "@/lib/email";
import { LIMIT_MESSAGE, allow } from "@/lib/rate-limit";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/**
 * Receives a replacement document through the private link an admin sent. Works after the closing date,
 * because the programme team asked for it. One upload per link.
 */
export async function POST(request: Request) {
  if (!(await isHuman())) return fail(HUMAN_MESSAGE, 403);
  if (!(await allow("resubmit", request.headers))) return fail(LIMIT_MESSAGE, 429);
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > UPLOADS.maxBytes + 64 * 1024) return fail("This file is larger than 5 MB. Please upload a smaller file.", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("The upload could not be read. Please try again.");
  }

  const req = await findByToken(String(form.get("token") ?? "")).catch(() => null);
  if (!req) return fail("This link is not valid.", 404);
  if (req.state === "fulfilled") return fail("A new copy has already been sent with this link. Thank you.", 409);
  if (req.state === "expired") return fail("This link has expired. Please reply to the email to ask for a new one.", 410);
  if (req.state === "cancelled") return fail("This link has been replaced by a newer one. Please use the link in the latest email.", 410);

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return fail("Please choose a file.");
  if (file.size > UPLOADS.maxBytes) return fail("This file is larger than 5 MB. Please upload a smaller file.", 413);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = sniff(bytes);
  if (!contentType) return fail("Please upload a PDF, JPG or PNG file.", 415);
  if (contentType === "application/pdf" && pdfHasActiveContent(bytes)) return fail(ACTIVE_PDF_MESSAGE, 415);

  try {
    const saved = await saveUpload({ bytes, contentType, ext: UPLOADS.types[contentType], document: req.document, originalName: file.name });
    await fulfil(req, saved);
  } catch (e) {
    console.error("[resubmit]", e);
    return fail("We could not save your file. Please try again.", 500);
  }

  const def = DOCUMENTS.find((d) => d.key === req.document);
  const label = def ? `${def.ref} ${def.label}` : req.document;
  await Promise.allSettled([
    recordResubmission(req.reference, req.document),
    notifyDocumentReceived({ name: req.fullName, reference: req.reference, document: label }),
  ]);
  return NextResponse.json({ ok: true });
}
