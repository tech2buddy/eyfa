"use client";

import Link from "next/link";
import { useState } from "react";
import { parseSaId, ageOn } from "@/lib/sa-id";

type YN = "" | "yes" | "no";

/** Instant self-check using the same ID rules as the application form. Nothing is sent or stored. */
export function EligibilityCheck({ closesAtIso, closesLabel, maxAge }: { closesAtIso: string; closesLabel: string; maxAge: number }) {
  const [a, setA] = useState<Record<string, YN>>({ citizen: "", gauteng: "", poultry: "" });
  const [id, setId] = useState("");

  const Q = ({ k, q }: { k: string; q: string }) => (
    <div className="q">
      <span id={`ec-${k}`}>{q}</span>
      <div className="seg" role="radiogroup" aria-labelledby={`ec-${k}`}>
        {(["yes", "no"] as const).map((v) => (
          <label key={v}>
            <input type="radio" name={`ec-${k}`} checked={a[k] === v} onChange={() => setA((x) => ({ ...x, [k]: v }))} />
            <span>{v === "yes" ? "Yes" : "No"}</span>
          </label>
        ))}
      </div>
    </div>
  );

  let verdict: { kind: "yes" | "no" | "wait"; text: string };
  const digits = id.replace(/\s/g, "");
  const parsed = digits.length === 13 ? parseSaId(digits) : null;
  if (a.citizen === "no") verdict = { kind: "no", text: "Sorry, this programme is only open to South African citizens." };
  else if (a.gauteng === "no") verdict = { kind: "no", text: "Sorry, you need to live in Gauteng to apply." };
  else if (a.poultry === "no") verdict = { kind: "no", text: "This round is for poultry farmers, mainly egg-laying hens." };
  else if (parsed && !parsed.valid) verdict = { kind: "no", text: parsed.reason };
  else if (parsed && parsed.valid && !parsed.citizen) verdict = { kind: "no", text: "This ID number belongs to a permanent resident. The programme is only open to South African citizens." };
  else if (parsed && parsed.valid) {
    const age = ageOn(parsed.dateOfBirth, new Date(closesAtIso));
    if (age > maxAge) verdict = { kind: "no", text: `You'll be ${age} on ${closesLabel}, and the age limit is ${maxAge}. Sorry, you can't apply this round.` };
    else if (age < 18) verdict = { kind: "no", text: `You'll only be ${age} on ${closesLabel}. You need to be 18 to apply.` };
    else if (ageOn(parsed.dateOfBirth, new Date()) < 18)
      verdict = { kind: "wait", text: `You turn 18 before applications close. Come back and apply from your 18th birthday.` };
    else if (a.citizen === "yes" && a.gauteng === "yes" && a.poultry === "yes")
      verdict = { kind: "yes", text: `Good news: you qualify. You'll be ${age} on ${closesLabel}.` };
    else verdict = { kind: "wait", text: "Now answer the three questions above." };
  } else verdict = { kind: "wait", text: "Answer three questions and add your ID number to find out." };

  return (
    <div className="checker" aria-live="polite">
      <h3>Do you qualify? Find out in a minute</h3>
      <p>This check happens on your device. Nothing you enter here is sent or saved.</p>
      {Q({ k: "citizen", q: "Are you a South African citizen?" })}
      {Q({ k: "gauteng", q: "Do you live in Gauteng?" })}
      {Q({ k: "poultry", q: "Do you want to keep egg-laying hens?" })}
      <div className="idrow">
        <label htmlFor="ec-id">SA ID number</label>
        <input id="ec-id" inputMode="numeric" maxLength={13} autoComplete="off" placeholder="0000000000000" value={id} onChange={(e) => setId(e.target.value.replace(/[^\d]/g, ""))} />
        <small>We only use it to work out your age on {closesLabel}.</small>
      </div>
      <div className={`verdict ${verdict.kind}`}>
        <span className="dot" aria-hidden="true" />
        <span>{verdict.text}</span>
      </div>
      {verdict.kind === "yes" && (
        <Link href="/geyfsp/apply" className="btn primary go">
          Start your application
        </Link>
      )}
    </div>
  );
}
