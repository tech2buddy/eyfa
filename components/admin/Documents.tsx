"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkDocument, requestDocument } from "@/app/(programme)/admin/actions";
import { fmtBytes, fmtDate, fmtDateTime } from "@/lib/admin/format";
import type { DocumentItem, DocumentRequestInfo } from "@/lib/admin/model";

type Missing = { key: string; ref: string; label: string; request: DocumentRequestInfo | null };

const kind = (t: string) => (t === "application/pdf" ? "PDF" : t === "image/png" ? "PNG" : "JPG");
const src = (id: string) => `/admin/documents/${id}`;

/* ───── The documents section: list, inline viewer, verify, and "request a new copy" ───── */
export function DocumentsPanel({ reference, documents, missing }: { reference: string; documents: DocumentItem[]; missing: Missing[] }) {
  const [viewing, setViewing] = useState<number | null>(null);
  return (
    <>
      <ul className="a-docs-list">
        {documents.map((d, i) => (
          <li key={d.uploadId}>
            <button type="button" className="a-file" onClick={() => setViewing(i)} aria-label={`View ${d.label}`}>
              {kind(d.contentType)}
            </button>
            <span className="a-doc-text">
              <b><span className="a-ref">{d.ref}</span> {d.label}</b>
              <small>
                {d.originalName || "Upload"} · {fmtBytes(d.size)}
                {d.verifiedBy && d.verifiedAt && ` · ${d.verified ? "Verified" : "Not acceptable"} by ${d.verifiedBy}, ${fmtDateTime(d.verifiedAt)}`}
              </small>
              <RequestNote request={d.request} />
            </span>
            <button type="button" className="a-btn ghost sm" onClick={() => setViewing(i)}>
              View
            </button>
            <DocumentCheck reference={reference} doc={d} />
          </li>
        ))}
        {missing.map((d) => (
          <li key={d.key} className="missing">
            <span className="a-file" aria-hidden="true">×</span>
            <span className="a-doc-text">
              <b><span className="a-ref">{d.ref}</span> {d.label}</b>
              <small>Required but not uploaded</small>
              <RequestNote request={d.request} />
            </span>
            <RequestButton reference={reference} document={d.key} label={d.label} again={d.request?.state === "open"} />
          </li>
        ))}
      </ul>
      {viewing !== null && documents[viewing] && (
        <DocumentViewer
          reference={reference}
          docs={documents}
          index={viewing}
          onIndex={setViewing}
          onClose={() => setViewing(null)}
        />
      )}
    </>
  );
}

function RequestNote({ request }: { request: DocumentRequestInfo | null }) {
  if (!request || request.state === "cancelled") return null;
  const text =
    request.state === "open"
      ? `New copy requested by ${request.requestedBy}, ${fmtDateTime(request.requestedAt)}. Link open until ${fmtDate(request.expiresAt)}.`
      : request.state === "fulfilled"
        ? `Replacement received. Requested by ${request.requestedBy}: “${request.reason}”`
        : `Request link expired on ${fmtDate(request.expiresAt)} without a new copy.`;
  return <small className={`a-req ${request.state}`}>{text}</small>;
}

/* ───── Inline viewer ───── */
function DocumentViewer({
  reference,
  docs,
  index,
  onIndex,
  onClose,
}: {
  reference: string;
  docs: DocumentItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const d = docs[index];
  // Which document has finished loading; switching documents shows the spinner again without an effect.
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const loaded = loadedId === d.uploadId;

  useEffect(() => {
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("textarea, input")) return;
      if (e.key === "ArrowRight" && index < docs.length - 1) onIndex(index + 1);
      if (e.key === "ArrowLeft" && index > 0) onIndex(index - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [index, docs.length, onIndex]);

  return (
    <dialog
      ref={ref}
      className="a-viewer"
      aria-label={`${d.label}, document ${index + 1} of ${docs.length}`}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="a-viewer-frame">
        <header className="a-viewer-head">
          <div className="a-viewer-title">
            <span className="a-ref">{d.ref}</span>
            <div>
              <b>{d.label}</b>
              <small>
                {d.originalName || "Upload"} · {kind(d.contentType)} · {fmtBytes(d.size)}
              </small>
            </div>
          </div>
          <div className="a-viewer-tools">
            <DocumentCheck reference={reference} doc={d} />
            <span className="a-viewer-sep" aria-hidden="true" />
            <a className="a-icon-btn" href={src(d.uploadId)} target="_blank" rel="noopener" title="Open in a new tab">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
              <span className="sr-only">Open in a new tab</span>
            </a>
            <a className="a-icon-btn" href={`${src(d.uploadId)}?download=1`} title="Download">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              <span className="sr-only">Download</span>
            </a>
            <button type="button" className="a-icon-btn" onClick={onClose} title="Close (Esc)" autoFocus>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              <span className="sr-only">Close</span>
            </button>
          </div>
        </header>

        <div className={`a-viewer-body${loaded ? " ready" : ""}`}>
          {!loaded && <span className="a-viewer-loading"><span className="a-spin" aria-hidden="true" /> Loading document…</span>}
          {d.contentType === "application/pdf" ? (
            <iframe key={d.uploadId} src={`${src(d.uploadId)}#view=FitH`} title={d.label} onLoad={() => setLoadedId(d.uploadId)} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={d.uploadId} src={src(d.uploadId)} alt={d.label} onLoad={() => setLoadedId(d.uploadId)} onError={() => setLoadedId(d.uploadId)} />
          )}
        </div>

        {docs.length > 1 && (
          <footer className="a-viewer-foot">
            <button type="button" className="a-btn ghost sm" disabled={index === 0} onClick={() => onIndex(index - 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
              Previous
            </button>
            <span>
              {index + 1} of {docs.length}
            </span>
            <button type="button" className="a-btn ghost sm" disabled={index === docs.length - 1} onClick={() => onIndex(index + 1)}>
              Next
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </footer>
        )}
      </div>
    </dialog>
  );
}

/* ───── Verify / not acceptable (the PDF's "Verified by, office use only" column) ───── */
function DocumentCheck({ reference, doc }: { reference: string; doc: DocumentItem }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [asking, setAsking] = useState(false);
  const verified = doc.verified;

  const set = (v: boolean | null) =>
    start(async () => {
      const r = await checkDocument(reference, doc.uploadId, v);
      setError(r.ok ? "" : r.error);
      if (r.ok) setAsking(false);
    });

  return (
    <div className={`a-verify${pending ? " busy" : ""}`} role="group" aria-label="Verify document">
      <button
        type="button"
        className={verified === true ? "on ok" : undefined}
        aria-pressed={verified === true}
        onClick={() => set(verified === true ? null : true)}
        disabled={pending}
        title={verified === true ? "Verified. Click to clear" : "Mark as verified"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        <span>{verified === true ? "Verified" : "Verify"}</span>
      </button>
      <button
        type="button"
        className={verified === false ? "on bad" : asking ? "on" : undefined}
        aria-pressed={verified === false}
        aria-expanded={asking}
        onClick={() => (verified === false ? set(null) : setAsking((a) => !a))}
        disabled={pending}
        title={verified === false ? "Not acceptable. Click to clear" : "Not acceptable or ask for a new copy"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
        <span className="sr-only">{verified === false ? "Not acceptable" : "Reject"}</span>
      </button>
      {error && <span className="a-form-error small" role="alert">{error}</span>}
      {asking && (
        <RequestPopover
          reference={reference}
          document={doc.key}
          label={doc.label}
          onClose={() => setAsking(false)}
          secondary={{ label: "Only mark as not acceptable", run: () => set(false), pending }}
        />
      )}
    </div>
  );
}

/* ───── "Request" on a missing document ───── */
function RequestButton({ reference, document, label, again }: { reference: string; document: string; label: string; again: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="a-req-wrap">
      <button type="button" className="a-btn ghost sm" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {again ? "Send again" : "Request"}
      </button>
      {open && <RequestPopover reference={reference} document={document} label={label} onClose={() => setOpen(false)} />}
    </div>
  );
}

const REASONS: { chip: string; text: string }[] = [
  { chip: "Not certified", text: "The copy you sent is not certified. Please upload a certified copy." },
  { chip: "Out of date", text: "The document is out of date. Please upload a recent copy." },
  { chip: "Unreadable", text: "We could not read the file clearly. Please upload a clear, complete scan or photo." },
  { chip: "Wrong document", text: "The file you uploaded is not the document we asked for. Please upload the correct document." },
  { chip: "Pages missing", text: "Some pages are missing. Please upload the complete document." },
];

function RequestPopover({
  reference,
  document,
  label,
  onClose,
  secondary,
}: {
  reference: string;
  document: string;
  label: string;
  onClose: () => void;
  secondary?: { label: string; run: () => void; pending: boolean };
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ warning?: string } | null>(null);
  const [pending, start] = useTransition();
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && !(e.target as HTMLElement).closest("[aria-expanded=true]") && onClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    addEventListener("mousedown", onDown);
    box.current?.addEventListener("keydown", onKey);
    const el = box.current;
    return () => {
      removeEventListener("mousedown", onDown);
      el?.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const send = () =>
    start(async () => {
      const r = await requestDocument(reference, document, reason);
      if (!r.ok) return setError(r.error);
      setError("");
      setResult({ warning: r.warning });
      router.refresh();
    });

  return (
    <div className="a-pop a-req-pop" role="dialog" aria-label={`Ask for a new copy of ${label}`} ref={box}>
      {result ? (
        <div className="a-pop-confirm">
          {result.warning ? (
            <p className="a-form-error" role="alert">{result.warning}</p>
          ) : (
            <p className="a-req-sent" role="status">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              Request emailed with a private upload link.
            </p>
          )}
          <div className="a-pop-actions">
            <button type="button" className="a-btn ghost sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      ) : (
        <div className="a-pop-confirm">
          <div>
            <p className="a-req-title">Ask for a new copy</p>
            <small className="a-req-sub">{label}</small>
          </div>
          <div className="a-chips" role="group" aria-label="Common reasons">
            {REASONS.map((r) => (
              <button key={r.chip} type="button" className={reason === r.text ? "on" : undefined} onClick={() => setReason(r.text)}>
                {r.chip}
              </button>
            ))}
          </div>
          <label className="a-field">
            <span>Reason for the applicant</span>
            <textarea
              rows={3}
              value={reason}
              maxLength={1000}
              autoFocus
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explain what is wrong and what to send instead."
            />
            <small className="a-hint">This goes into the email, with a private link to upload the new file.</small>
          </label>
          {error && <p className="a-form-error" role="alert">{error}</p>}
          <div className="a-pop-actions spread">
            {secondary ? (
              <button type="button" className="a-link-btn" onClick={secondary.run} disabled={secondary.pending || pending}>
                {secondary.label}
              </button>
            ) : (
              <span />
            )}
            <button type="button" className="a-btn primary sm" onClick={send} disabled={pending || reason.trim().length < 3}>
              {pending && <span className="a-spin" aria-hidden="true" />}
              Email request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
