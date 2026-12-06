import { NextResponse, after } from "next/server";
import { UPLOADS, applicationStatus } from "@/lib/config";
import { DOCUMENTS } from "@/lib/form-definition";
import { PREVIEW_MESSAGE, cleanupOrphanUploads, isPreviewOnly, saveUpload } from "@/lib/store";
import { ACTIVE_PDF_MESSAGE, pdfHasActiveContent, sniff } from "@/lib/file-type";
import { BUSY_MESSAGE, LIMIT_MESSAGE, allow, allowKey } from "@/lib/rate-limit";
import { HUMAN_MESSAGE, isHuman } from "@/lib/human";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (applicationStatus(new Date()) !== "open") return fail("Applications are closed.", 403);
  if (isPreviewOnly()) return fail(PREVIEW_MESSAGE, 503);
  if (!(await isHuman())) return fail(HUMAN_MESSAGE, 403);
  if (!(await allow("upload", request.headers))) return fail(LIMIT_MESSAGE, 429);
  if (!(await allowKey("uploadSite", "site"))) return fail(BUSY_MESSAGE, 503);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > UPLOADS.maxBytes + 64 * 1024) return fail("This file is larger than 5 MB. Please upload a smaller file.", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("The upload could not be read. Please try again.");
  }

  const document = String(form.get("document") ?? "");
  if (!DOCUMENTS.some((d) => d.key === document)) return fail("Unknown document type.");

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return fail("Please choose a file.");
  if (file.size > UPLOADS.maxBytes) return fail("This file is larger than 5 MB. Please upload a smaller file.", 413);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = sniff(bytes);
  if (!contentType) return fail("Please upload a PDF, JPG or PNG file.", 415);
  if (contentType === "application/pdf" && pdfHasActiveContent(bytes)) return fail(ACTIVE_PDF_MESSAGE, 415);

  // Now and then, tidy up files that were uploaded but never used in an application.
  if (Math.random() < 0.05) after(() => cleanupOrphanUploads().catch((e) => console.error("[cleanup]", e)));

  try {
    const saved = await saveUpload({
      bytes,
      contentType,
      ext: UPLOADS.types[contentType],
      document,
      originalName: file.name,
    });
    return NextResponse.json({ id: saved.id });
  } catch (e) {
    console.error("[upload]", e);
    return fail("We could not save your file. Please try again.", 500);
  }
}
