"use client";

import { useState, type FormEvent } from "react";
import { HumanCheck } from "@/components/HumanCheck";
import type { InvolveForm } from "@/lib/involve";

/** One Get Involved form. Sends to /api/involve, which emails it to info@eyfa.co.za. */
export function InvolveFormView({ form }: { form: InvolveForm }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [giving, setGiving] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = { kind: form.kind, website: fd.get("website") ?? "" };
    for (const f of form.fields) body[f.name] = f.type === "checks" ? fd.getAll(f.name) : (fd.get(f.name) ?? "");
    setState("sending");
    try {
      const res = await fetch("/api/involve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setState("done");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      setError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setError("You seem to be offline. Please check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "done") {
    return (
      <div className="iv-done" role="status">
        <span className="iv-tick" aria-hidden="true">✓</span>
        <h2>Thank you.</h2>
        <p>{form.done}</p>
      </div>
    );
  }

  // Donations: show the amount box for money and the in-kind box for goods or services.
  const hidden = (name: string) =>
    form.kind === "donate" &&
    ((name === "amount" && !(giving === "Money" || giving === "Both")) || (name === "inkind" && !(giving && giving !== "Money")));

  return (
    <form className="iv-form" onSubmit={onSubmit} noValidate={false}>
      {form.fields.map((f) => {
        if (hidden(f.name)) return null;
        const id = `iv-${f.name}`;
        const req = f.required || (form.kind === "donate" && (f.name === "amount" || f.name === "inkind"));
        const label = (
          <span className="iv-label">
            {f.label}
            {req ? <span className="iv-req" aria-hidden="true"> *</span> : null}
          </span>
        );
        if (f.type === "radio" || f.type === "checks") {
          return (
            <fieldset key={f.name} className="iv-field iv-choices">
              <legend>{label}</legend>
              <div className={f.type === "checks" ? "iv-checks" : "iv-radios"}>
                {f.options!.map((o) => (
                  <label key={o} className="iv-choice">
                    <input
                      type={f.type === "radio" ? "radio" : "checkbox"}
                      name={f.name}
                      value={o}
                      required={f.type === "radio" && f.required}
                      onChange={f.name === "giving" ? (e) => setGiving(e.target.value) : undefined}
                    />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }
        return (
          <label key={f.name} className={`iv-field${f.half ? " half" : ""}`} htmlFor={id}>
            {label}
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={req} maxLength={f.max} rows={5} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} defaultValue="">
                <option value="" disabled>Choose one</option>
                {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input id={id} name={f.name} type={f.type} required={req} maxLength={f.max} autoComplete={f.autoComplete} />
            )}
            {f.hint ? <small>{f.hint}</small> : null}
          </label>
        );
      })}
      <div className="iv-hp" aria-hidden="true">
        <label>Leave this empty <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <HumanCheck action={`involve_${form.kind}`} />
      {error ? <p className="iv-error" role="alert">{error}</p> : null}
      <div className="iv-foot">
        <button type="submit" className="y-pill lg" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : form.submit}
        </button>
        <p>Your details go straight to EYFA at info@eyfa.co.za and are used only to reply to you, in line with POPIA.</p>
      </div>
    </form>
  );
}
