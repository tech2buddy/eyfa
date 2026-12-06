"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROGRAMME, formatDate } from "@/lib/config";
import type { TrackedApplication, TrackStage } from "@/lib/track";
import { lookUp, type TrackState } from "./actions";
import { HumanCheck } from "@/components/HumanCheck";

export function Tracker() {
  const [run, setRun] = useState(0);
  return <TrackForm key={run} onReset={() => setRun((n) => n + 1)} />;
}

function TrackForm({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<TrackState, FormData>(lookUp, { status: "idle" });
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "found") top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state.status]);

  if (state.status === "found") {
    return (
      <div ref={top}>
        <Result app={state.application} onReset={onReset} />
      </div>
    );
  }

  const err = state.status === "error" ? state : null;
  return (
    <form className="panel track" action={action} noValidate>
      <div className="section-ref">Track your application</div>
      <h2>Where’s my application?</h2>
      <p className="lede">
        Enter the reference number from your confirmation email and the email address you applied with. We ask for
        both so that only you can see your application.
      </p>

      <div className="grid2">
        <div className={`field${err?.field === "reference" ? " err" : ""}`}>
          <label htmlFor="reference">Reference number</label>
          <input
            id="reference"
            name="reference"
            type="text"
            defaultValue={err?.reference ?? ""}
            placeholder={`GEYFSP-${PROGRAMME.year}-XXXXXX`}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={40}
            required
            className="mono-input"
            aria-invalid={err?.field === "reference" || undefined}
          />
          <span className="hint">In the subject of your confirmation email.</span>
        </div>
        <div className={`field${err?.field === "email" ? " err" : ""}`}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            defaultValue={err?.email ?? ""}
            maxLength={200}
            required
            aria-invalid={err?.field === "email" || undefined}
          />
          <span className="hint">The one you used on your application.</span>
        </div>
      </div>

      {err && (
        <p className="note red" role="alert">
          {err.message}
        </p>
      )}

      <div className="track-foot">
        <small>Lost your reference? Write to {PROGRAMME.contactEmail} from the email address you applied with.</small>
        <button type="submit" className="btn primary" disabled={pending}>
          {pending ? "Checking…" : "Check status"}
          {!pending && <span className="arr" aria-hidden="true">→</span>}
        </button>
      </div>
      <HumanCheck action="track" />
    </form>
  );
}

const STEPS = ["Received", "Being reviewed", "Decision"] as const;

const COPY: Record<TrackStage, { step: number; title: string; text: string; tone: "wait" | "good" | "end" }> = {
  received: {
    step: 0,
    tone: "wait",
    title: "Application received",
    text: "We have your application and it’s in the queue. The team will start reviewing applications soon.",
  },
  review: {
    step: 1,
    tone: "wait",
    title: "Your application is being reviewed",
    text: "The team is reading your application now. We’ll email you as soon as there’s a decision.",
  },
  selected: {
    step: 2,
    tone: "good",
    title: "Congratulations, you’ve been selected!",
    text: "Welcome to the programme. Look out for an email from the team with your acceptance letter and what happens next.",
  },
  not_selected: {
    step: 2,
    tone: "end",
    title: "Not selected this round",
    text: `Thank you for applying. Places were limited, and this time your application wasn’t selected for ${PROGRAMME.short} ${PROGRAMME.year}. Please keep farming, and look out for the next round.`,
  },
  withdrawn: {
    step: 2,
    tone: "end",
    title: "Application withdrawn",
    text: `This application has been withdrawn. If that doesn’t sound right, email ${PROGRAMME.contactEmail} and we’ll look into it.`,
  },
};

function Result({ app, onReset }: { app: TrackedApplication; onReset: () => void }) {
  const c = COPY[app.stage];
  const decision = app.stage === "selected" ? "Selected" : app.stage === "not_selected" ? "Not selected" : app.stage === "withdrawn" ? "Withdrawn" : "Decision";
  return (
    <div className="panel track">
      <div className="section-ref">Reference {app.reference}</div>
      <h2>Hi {app.firstName}.</h2>
      <p className="lede">Submitted on {formatDate(new Date(app.submittedAt))}.</p>

      <ol className={`track-steps ${c.tone}`} aria-label="Application progress">
        {STEPS.map((label, i) => {
          const state = i < c.step ? "done" : i === c.step ? "now" : "next";
          return (
            <li key={label} className={state} aria-current={state === "now" ? "step" : undefined}>
              <i aria-hidden="true">{state === "done" || (state === "now" && c.tone === "good") ? "✓" : i + 1}</i>
              <span>{i === 2 ? decision : label}</span>
            </li>
          );
        })}
      </ol>

      <div className={`track-status ${c.tone}`} role="status">
        <h3>{c.title}</h3>
        <p>{c.text}</p>
      </div>

      {app.requests.length > 0 && (
        <div className="track-actions">
          <h3>Action needed</h3>
          <ul>
            {app.requests.map((r) => (
              <li key={r.document} className={r.state}>
                <b>Send a new copy of {r.document}</b>
                {r.state === "open" ? (
                  <span>
                    On {formatDate(new Date(r.requestedAt))} we emailed you a private link to upload it. The link works until{" "}
                    {formatDate(new Date(r.expiresAt))}. Check your spam folder if you can’t find the email.
                  </span>
                ) : (
                  <span>
                    The upload link we emailed you has expired. Please write to {PROGRAMME.contactEmail} to ask for a new one.
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="track-foot">
        <small>Questions? Write to {PROGRAMME.contactEmail} and quote your reference number.</small>
        <div className="track-btns">
          <button type="button" className="btn ghost sm" onClick={onReset}>
            Check another
          </button>
          <Link href="/geyfsp" className="btn ghost sm">
            Programme page
          </Link>
        </div>
      </div>
    </div>
  );
}
