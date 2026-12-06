import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { RESUBMIT_DAYS } from "./config";
import { LOCAL_DIR, requireBackend, type StoredUpload } from "./store";

/**
 * "Please send a new copy" requests. An admin asks for a document again with a reason; the applicant gets a private
 * link (/geyfsp/resubmit/<token>) to upload the replacement. Only a SHA-256 hash of the token is stored.
 */

export type RequestState = "open" | "expired" | "fulfilled" | "cancelled";

export type DocRequest = {
  id: string;
  applicationId: string;
  reference: string;
  fullName: string;
  email: string;
  document: string;
  reason: string;
  requestedBy: string;
  requestedAt: string;
  expiresAt: string;
  fulfilledAt: string | null;
  cancelledAt: string | null;
  state: RequestState;
};

const hash = (token: string) => createHash("sha256").update(token).digest("hex");
const TOKEN = /^[A-Za-z0-9_-]{43}$/;

function stateOf(r: { expiresAt: string; fulfilledAt: string | null; cancelledAt: string | null }): RequestState {
  if (r.cancelledAt) return "cancelled";
  if (r.fulfilledAt) return "fulfilled";
  return new Date(r.expiresAt) < new Date() ? "expired" : "open";
}

/* ───── Local development store (.data/admin/requests.json) ───── */

type LocalRequest = Omit<DocRequest, "state" | "fullName" | "email" | "applicationId"> & { tokenHash: string; newUploadId: string | null };
const LOCAL_FILE = () => path.join(LOCAL_DIR, "admin", "requests.json");

async function readLocal(): Promise<LocalRequest[]> {
  try {
    return JSON.parse(await readFile(LOCAL_FILE(), "utf8"));
  } catch {
    return [];
  }
}
async function writeLocal(rows: LocalRequest[]) {
  await mkdir(path.dirname(LOCAL_FILE()), { recursive: true });
  await writeFile(LOCAL_FILE(), JSON.stringify(rows, null, 2));
}
async function localApp(reference: string) {
  try {
    return JSON.parse(await readFile(path.join(LOCAL_DIR, "applications", `${reference}.json`), "utf8")) as {
      id: string;
      reference: string;
      fullName: string;
      email: string;
      documents: Record<string, string>;
    };
  } catch {
    return null;
  }
}

/* ───── Admin side ───── */

/** Creates a request and returns the raw token (only ever sent to the applicant by email). Earlier open requests for the same document are cancelled. */
export async function createRequest(input: {
  applicationId: string;
  reference: string;
  document: string;
  reason: string;
  actor: string;
}): Promise<{ token: string; expiresAt: Date }> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + RESUBMIT_DAYS * 86_400_000);
  const now = new Date().toISOString();
  const backend = requireBackend();

  if (backend === "local") {
    const rows = await readLocal();
    for (const r of rows) if (r.reference === input.reference && r.document === input.document && stateOf(r) === "open") r.cancelledAt = now;
    rows.push({
      id: randomUUID(),
      reference: input.reference,
      document: input.document,
      reason: input.reason,
      requestedBy: input.actor,
      requestedAt: now,
      expiresAt: expiresAt.toISOString(),
      fulfilledAt: null,
      cancelledAt: null,
      tokenHash: hash(token),
      newUploadId: null,
    });
    await writeLocal(rows);
    return { token, expiresAt };
  }

  const { error: cErr } = await backend
    .from("geyfsp_document_requests")
    .update({ cancelled_at: now })
    .eq("application_id", input.applicationId)
    .eq("document", input.document)
    .is("fulfilled_at", null)
    .is("cancelled_at", null);
  if (cErr) throw new Error(`Could not update earlier requests: ${cErr.message}`);
  const { error } = await backend.from("geyfsp_document_requests").insert({
    application_id: input.applicationId,
    document: input.document,
    reason: input.reason,
    token_hash: hash(token),
    requested_by: input.actor,
    expires_at: expiresAt.toISOString(),
  });
  if (error) throw new Error(`Could not save the request: ${error.message}`);
  return { token, expiresAt };
}

/** Requests for one application, newest first (for the dashboard). */
export async function requestsFor(applicationId: string, reference: string): Promise<DocRequest[]> {
  const backend = requireBackend();
  if (backend === "local") {
    return (await readLocal())
      .filter((r) => r.reference === reference)
      .map((r) => ({ ...r, applicationId, fullName: "", email: "", state: stateOf(r) }))
      .sort((a, b) => b.requestedAt.localeCompare(a.requestedAt));
  }
  const { data, error } = await backend
    .from("geyfsp_document_requests")
    .select("id, document, reason, requested_by, requested_at, expires_at, fulfilled_at, cancelled_at")
    .eq("application_id", applicationId)
    .order("requested_at", { ascending: false });
  if (error) throw new Error(`Could not load document requests: ${error.message}`);
  return (data ?? []).map((r) => {
    const base = { expiresAt: r.expires_at, fulfilledAt: r.fulfilled_at, cancelledAt: r.cancelled_at };
    return {
      id: r.id,
      applicationId,
      reference,
      fullName: "",
      email: "",
      document: r.document,
      reason: r.reason,
      requestedBy: r.requested_by,
      requestedAt: r.requested_at,
      ...base,
      state: stateOf(base),
    };
  });
}

/* ───── Applicant side ───── */

export async function findByToken(token: string): Promise<DocRequest | null> {
  if (!TOKEN.test(token)) return null;
  const h = hash(token);
  const backend = requireBackend();

  if (backend === "local") {
    const r = (await readLocal()).find((x) => x.tokenHash === h);
    if (!r) return null;
    const app = await localApp(r.reference);
    if (!app) return null;
    return { ...r, applicationId: app.id ?? app.reference, fullName: app.fullName, email: app.email, state: stateOf(r) };
  }

  const { data, error } = await backend
    .from("geyfsp_document_requests")
    .select("id, application_id, document, reason, requested_by, requested_at, expires_at, fulfilled_at, cancelled_at, geyfsp_applications(reference, full_name, email)")
    .eq("token_hash", h)
    .maybeSingle();
  if (error) throw new Error(`Could not look up the link: ${error.message}`);
  if (!data) return null;
  const app = (Array.isArray(data.geyfsp_applications) ? data.geyfsp_applications[0] : data.geyfsp_applications) as
    | { reference: string; full_name: string; email: string }
    | null;
  if (!app) return null;
  const base = { expiresAt: data.expires_at, fulfilledAt: data.fulfilled_at, cancelledAt: data.cancelled_at };
  return {
    id: data.id,
    applicationId: data.application_id,
    reference: app.reference,
    fullName: app.full_name,
    email: app.email,
    document: data.document,
    reason: data.reason,
    requestedBy: data.requested_by,
    requestedAt: data.requested_at,
    ...base,
    state: stateOf(base),
  };
}

/**
 * Attaches a freshly saved upload to the application in place of the old copy, and closes the request.
 * The old file is kept (marked as replaced) so the record shows what was sent first.
 */
export async function fulfil(req: DocRequest, upload: StoredUpload): Promise<void> {
  const now = new Date().toISOString();
  const backend = requireBackend();

  if (backend === "local") {
    const appFile = path.join(LOCAL_DIR, "applications", `${req.reference}.json`);
    const app = JSON.parse(await readFile(appFile, "utf8"));
    const oldId: string | undefined = app.documents?.[req.document];
    app.documents = { ...app.documents, [req.document]: upload.id };
    await writeFile(appFile, JSON.stringify(app, null, 2));
    const metaFile = path.join(LOCAL_DIR, "uploads", `${upload.id}.json`);
    const meta = JSON.parse(await readFile(metaFile, "utf8"));
    await writeFile(metaFile, JSON.stringify({ ...meta, applicationId: req.reference }, null, 2));
    if (oldId) {
      const oldFile = path.join(LOCAL_DIR, "uploads", `${oldId}.json`);
      try {
        const old = JSON.parse(await readFile(oldFile, "utf8"));
        await writeFile(oldFile, JSON.stringify({ ...old, supersededAt: now }, null, 2));
      } catch {
        /* the old file may not exist */
      }
    }
    const rows = await readLocal();
    const r = rows.find((x) => x.id === req.id);
    if (r) {
      r.fulfilledAt = now;
      r.newUploadId = upload.id;
    }
    await writeLocal(rows);
    return;
  }

  // 1. Attach the new file first, so the application is never left without a copy.
  const { error: linkErr } = await backend
    .from("geyfsp_uploads")
    .update({ application_id: req.applicationId })
    .eq("id", upload.id)
    .is("application_id", null);
  if (linkErr) throw new Error(`Could not attach the new file: ${linkErr.message}`);
  // 2. Mark earlier copies of this document as replaced.
  const { error: oldErr } = await backend
    .from("geyfsp_uploads")
    .update({ superseded_at: now })
    .eq("application_id", req.applicationId)
    .eq("document", req.document)
    .is("superseded_at", null)
    .neq("id", upload.id);
  if (oldErr) throw new Error(`Could not mark the old file as replaced: ${oldErr.message}`);
  // 3. Close the request.
  const { error: reqErr } = await backend
    .from("geyfsp_document_requests")
    .update({ fulfilled_at: now, new_upload_id: upload.id })
    .eq("id", req.id)
    .is("fulfilled_at", null);
  if (reqErr) throw new Error(`Could not close the request: ${reqErr.message}`);
}
