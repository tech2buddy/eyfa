"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { changeStatus, postNote, previewDecision, type DecisionPreview } from "@/app/(programme)/admin/actions";
import { STATUSES, STATUS_LABEL, type Status } from "@/lib/admin/model";
import { StatusBadge } from "./StatusBadge";

/* ───── Status: pick a new status, add an optional note; "Selected" / "Not selected" can email the applicant ───── */
const DECISIONS: Status[] = ["approved", "unsuccessful"];
type Preview = Extract<DecisionPreview, { ok: true }>;

export function StatusControl({ reference, status }: { reference: string; status: Status }) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<Status | null>(null);
  const [note, setNote] = useState("");
  const [notify, setNotify] = useState(true);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [warning, setWarning] = useState("");
  const [pending, start] = useTransition();
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const decision = target !== null && DECISIONS.includes(target);
  const emailing = decision && notify;

  useEffect(() => {
    if (!open || preview) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("mousedown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("mousedown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, [open, preview]);

  function close() {
    setOpen(false);
    setTarget(null);
    setNote("");
    setMessage("");
    setNotify(true);
    setPreview(null);
    setError("");
  }

  function showPreview() {
    if (!target) return;
    start(async () => {
      const r = await previewDecision(reference, target, message);
      if (r.ok) {
        setError("");
        setPreview(r);
      } else setError(r.error);
    });
  }

  function save() {
    if (!target) return;
    start(async () => {
      const r = await changeStatus(reference, target, note, emailing ? { send: true, message } : undefined);
      if (!r.ok) {
        setPreview(null);
        return setError(r.error);
      }
      close();
      router.refresh();
      setWarning(r.warning ?? "");
      setSaved(emailing && !r.warning ? "Saved and emailed" : "Saved");
      setTimeout(() => setSaved(null), 3200);
    });
  }

  return (
    <div className="a-status" ref={box}>
      <span className="a-status-label">Status</span>
      <button type="button" className="a-status-btn" aria-haspopup="true" aria-expanded={open} onClick={() => (open ? close() : setOpen(true))}>
        <StatusBadge status={status} size="lg" />
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {saved && <span className="a-saved" role="status">{saved}</span>}
      {warning && (
        <p className="a-form-error a-status-warn" role="alert">
          {warning}
          <button type="button" onClick={() => setWarning("")} aria-label="Dismiss">×</button>
        </p>
      )}
      {open && (
        <div className={`a-pop${decision ? " wide" : ""}`} role="dialog" aria-label="Change status">
          {!target ? (
            <ul className="a-pop-list">
              {STATUSES.map((s) => (
                <li key={s.key}>
                  <button type="button" disabled={s.key === status} onClick={() => setTarget(s.key)}>
                    <StatusBadge status={s.key} />
                    <small>{s.key === status ? "Current status" : s.hint}</small>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="a-pop-confirm">
              <p>
                Move to <b>{STATUS_LABEL[target]}</b>
              </p>
              <label className="a-field">
                <span>Internal note (optional)</span>
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} autoFocus placeholder="Only the team sees this, in the activity log" />
              </label>
              {decision && (
                <div className={`a-mail${notify ? " on" : ""}`}>
                  <label className="a-switch">
                    <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
                    <i aria-hidden="true" />
                    <span>
                      <b>Email the applicant</b>
                      <small>{target === "approved" ? "With their personalised letter of acceptance (PDF)" : "A respectful “not selected this time” letter"}</small>
                    </span>
                  </label>
                  {notify && (
                    <label className="a-field">
                      <span>Personal message (optional)</span>
                      <textarea
                        rows={3}
                        value={message}
                        maxLength={2000}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={target === "approved" ? "e.g. We look forward to meeting you at the orientation day." : "e.g. Your business plan was strong; we encourage you to apply again."}
                      />
                      <small className="a-hint">Shown in the email as “A note from the programme team”.</small>
                    </label>
                  )}
                </div>
              )}
              {error && <p className="a-form-error" role="alert">{error}</p>}
              <div className="a-pop-actions">
                <button type="button" className="a-btn ghost sm" onClick={() => setTarget(null)} disabled={pending}>
                  Back
                </button>
                {emailing ? (
                  <button type="button" className="a-btn primary sm" onClick={showPreview} disabled={pending}>
                    {pending && <span className="a-spin" aria-hidden="true" />}
                    Preview email
                  </button>
                ) : (
                  <button type="button" className="a-btn primary sm" onClick={save} disabled={pending}>
                    {pending && <span className="a-spin" aria-hidden="true" />}
                    Save status
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      {preview && target && (
        <EmailPreview reference={reference} preview={preview} status={target} pending={pending} onBack={() => setPreview(null)} onSend={save} />
      )}
    </div>
  );
}

/* ───── The decision email exactly as the applicant will see it ───── */
function EmailPreview({
  reference,
  preview,
  status,
  pending,
  onBack,
  onSend,
}: {
  reference: string;
  preview: Preview;
  status: Status;
  pending: boolean;
  onBack: () => void;
  onSend: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="a-viewer a-preview"
      aria-label="Email preview"
      onCancel={(e) => {
        e.preventDefault();
        if (!pending) onBack();
      }}
    >
      <div className="a-viewer-frame">
        <header className="a-viewer-head">
          <div className="a-viewer-title">
            <span className="a-ref">Preview</span>
            <div>
              <b>{preview.subject}</b>
              <small>
                To {preview.to} · moves the application to {STATUS_LABEL[status]}
              </small>
            </div>
          </div>
          <div className="a-viewer-tools">
            <button type="button" className="a-icon-btn" onClick={onBack} disabled={pending} title="Back to edit (Esc)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              <span className="sr-only">Back to edit</span>
            </button>
          </div>
        </header>
        <div className="a-viewer-body ready mail">
          <iframe title="Email preview" srcDoc={preview.html} sandbox="allow-popups" />
        </div>
        <footer className="a-viewer-foot">
          {preview.attachment ? (
            <a className="a-attach" href={`/admin/applications/${encodeURIComponent(reference)}/letter`} target="_blank" rel="noopener" title="Open the letter">
              <span className="a-file sm" aria-hidden="true">PDF</span>
              <span>
                <b>{preview.attachment}</b>
                <small>Attached · open to check</small>
              </span>
            </a>
          ) : (
            <span className="a-muted">No attachment</span>
          )}
          <div className="a-pop-actions">
            <button type="button" className="a-btn ghost sm" onClick={onBack} disabled={pending}>
              Back to edit
            </button>
            <button type="button" className="a-btn primary sm" onClick={onSend} disabled={pending}>
              {pending && <span className="a-spin" aria-hidden="true" />}
              Save and send
            </button>
          </div>
        </footer>
      </div>
    </dialog>
  );
}

/* ───── Notes ───── */
export function NoteComposer({ reference }: { reference: string }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const submit = () =>
    start(async () => {
      const r = await postNote(reference, text);
      if (r.ok) setText("");
      setError(r.ok ? "" : r.error);
    });
  return (
    <div className="a-note">
      <label className="sr-only" htmlFor="note">Add a note</label>
      <textarea
        id="note"
        rows={2}
        placeholder="Add a note for the team…"
        value={text}
        maxLength={2000}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && text.trim()) submit();
        }}
      />
      <div className="a-note-foot">
        <small>Ctrl + Enter to post</small>
        <button type="button" className="a-btn primary sm" disabled={pending || !text.trim()} onClick={submit}>
          {pending && <span className="a-spin" aria-hidden="true" />}
          Post note
        </button>
      </div>
      {error && <p className="a-form-error" role="alert">{error}</p>}
    </div>
  );
}

/* ───── ID number hidden until asked for (protects against shoulder-surfing) ───── */
export function RevealId({ value }: { value: string }) {
  const [shown, setShown] = useState(false);
  const masked = `${"•".repeat(Math.max(0, value.length - 4))}${value.slice(-4)}`;
  return (
    <span className="a-reveal">
      <span className="a-mono">{shown ? value.replace(/^(\d{6})(\d{4})(\d{3})$/, "$1 $2 $3") : masked}</span>
      <button type="button" onClick={() => setShown((s) => !s)}>{shown ? "Hide" : "Show"}</button>
    </span>
  );
}
