"use client";

import { useState } from "react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { HumanCheck } from "@/components/HumanCheck";

type Props = { token: string; firstName: string; reference: string; document: string; note: string; reason: string; until: string };

/** One file, one button: the applicant replaces the document the programme team asked for. */
export function ResubmitForm({ token, firstName, reference, document, note, reason, until }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function send() {
    if (!file) return setError("Please choose a file first.");
    if (file.size > 5 * 1024 * 1024) return setError("This file is larger than 5 MB. Please upload a smaller file.");
    setError("");
    setState("sending");
    const body = new FormData();
    body.set("token", token);
    body.set("file", file);
    try {
      const res = await fetch("/api/resubmit", { method: "POST", body });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(json.error ?? "We could not save your file. Please try again.");
        setState("idle");
        return;
      }
      setState("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("You seem to be offline. Please check your connection and try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="panel done resubmit">
        <div className="tick" aria-hidden="true">✓</div>
        <h2>Thank you, {firstName}.</h2>
        <p className="lede">
          We have received your new copy of <b>{document}</b>. The programme team will check it. There is nothing more you need to do.
        </p>
        <div className="ref">{reference}</div>
      </div>
    );
  }

  return (
    <div className="panel resubmit">
      <div className="section-ref">Reference {reference}</div>
      <h2>Hi {firstName}, please send a new copy.</h2>
      <p className="lede">The programme team reviewed your application and needs a new copy of one document. The rest of your application stays as it is.</p>

      <div className="resubmit-reason">
        <span>Why we need a new copy</span>
        <p>{reason}</p>
      </div>

      <div className={`up${error ? " err" : file ? " ok" : ""}`}>
        <div>
          <div className="t">{document}<em>Required</em></div>
          {note && <div className="d">{note}</div>}
          <div className="d">PDF, JPG or PNG, up to 5 MB. A clear phone photo is fine.</div>
          {file && <div className="file">✓ {file.name}</div>}
          {error && <div className="bad" role="alert">{error}</div>}
        </div>
        <label className="btn ghost sm pick">
          {file ? "Change file" : "Choose file"}
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            disabled={state === "sending"}
            aria-label={`Choose the new ${document}`}
            onChange={async (e) => {
              const picked = e.target.files?.[0];
              e.target.value = "";
              setError("");
              setFile(picked ? await shrinkPhoto(picked) : null);
            }}
          />
        </label>
      </div>

      <HumanCheck action="resubmit" />
      <div className="resubmit-foot">
        <small>This private link works until {until}.</small>
        <button type="button" className="btn primary" onClick={send} disabled={!file || state === "sending"}>
          {state === "sending" ? <><span className="spinner" aria-hidden="true" /> Sending…</> : "Send new document"}
        </button>
      </div>
    </div>
  );
}
