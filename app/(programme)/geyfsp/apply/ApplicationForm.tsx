"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import {
  DECLARATIONS,
  DOCUMENTS,
  EDUCATION,
  GENDER,
  HOUSING_ITEMS,
  INCOME_SOURCES,
  STEPS,
  type ApplicantType,
  type ApplicationData,
  type StepKey,
} from "@/lib/form-definition";
import { declarationsDeclined, firstStepWithError, validate, type Errors } from "@/lib/validate";
import { parseSaId, ageOn } from "@/lib/sa-id";
import { PROGRAMME, UPLOADS, formatDate } from "@/lib/config";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { HumanCheck } from "@/components/HumanCheck";
import { submitApplication } from "./actions";

const DRAFT_KEY = `geyfsp-${PROGRAMME.year}-draft`;
/**
 * The draft lives on the applicant's device. Many people apply from shared computers (community centres, internet
 * cafés), so the most sensitive answers are never saved there and a draft is forgotten after 48 hours, the same time
 * the uploaded files are kept before submission.
 */
const NOT_SAVED = ["id_number", "phone", "address", "postal_code", "business_address", "business_postal_code"];
const DRAFT_HOURS = 48;

type UploadState = { status: "idle" | "uploading" | "done" | "error"; name?: string; message?: string };

export function ApplicationForm({ closesAtIso }: { closesAtIso: string }) {
  const closesAt = new Date(closesAtIso);
  const [data, setData] = useState<ApplicationData>({});
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [uploads, setUploads] = useState<Record<string, UploadState>>({});
  const [restored, setRestored] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState("");
  const [pending, startTransition] = useTransition();
  const topRef = useRef<HTMLDivElement>(null);

  // Restore a saved draft from this device.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { data: ApplicationData; step: number; files: Record<string, string>; savedAt?: number };
        if (!saved.savedAt || Date.now() - saved.savedAt > DRAFT_HOURS * 3_600_000) throw new Error("old draft");
        setData(saved.data ?? {});
        setStep(Math.min(saved.step ?? 0, STEPS.length - 1));
        setUploads(
          Object.fromEntries(Object.entries(saved.files ?? {}).map(([k, name]) => [k, { status: "done", name }])),
        );
      }
    } catch {
      // A damaged or expired draft: start fresh and forget it.
      localStorage.removeItem(DRAFT_KEY);
    }
    setRestored(true);
  }, []);

  // Save the draft on every change.
  useEffect(() => {
    if (!restored || reference) return;
    const files = Object.fromEntries(
      Object.entries(uploads).filter(([, u]) => u.status === "done").map(([k, u]) => [k, u.name ?? "file"]),
    );
    const safe = Object.fromEntries(Object.entries(data).filter(([k]) => !NOT_SAVED.includes(k)));
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ data: safe, step, files, savedAt: Date.now() }));
  }, [data, step, uploads, restored, reference]);

  const s = (k: string) => (typeof data[k] === "string" ? (data[k] as string) : "");
  const set = (k: string, v: string | string[]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };
  const type = s("applicant_type") as ApplicantType | "";
  const current: StepKey = STEPS[step].key;

  // Scroll after the new step is on the page (its height differs). On phones it jumps, like an app changing screens.
  const toTop = useRef(false);
  const scrollTop = () => {
    toTop.current = true;
  };
  useEffect(() => {
    if (!toTop.current) return;
    toTop.current = false;
    const phone = matchMedia("(max-width: 734px)").matches;
    topRef.current?.scrollIntoView({ behavior: phone ? "instant" : "smooth", block: "start" });
  });

  const focusFirstError = (errs: Errors) => {
    const k = Object.keys(errs)[0];
    if (!k) return;
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[name="${k}"], [data-field="${k}"] input, [data-field="${k}"] button`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const next = () => {
    const errs = validate(data, { closesAt, today: new Date(), only: current });
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    setStep((x) => Math.min(x + 1, STEPS.length - 1));
    scrollTop();
  };
  const back = () => {
    setErrors({});
    setStep((x) => Math.max(x - 1, 0));
    scrollTop();
  };
  const goTo = (key: StepKey) => {
    setErrors({});
    setStep(STEPS.findIndex((x) => x.key === key));
    scrollTop();
  };

  async function upload(docKey: string, picked: File | undefined) {
    if (!picked) return;
    setUploads((u) => ({ ...u, [docKey]: { status: "uploading", name: picked.name } }));
    const file = await shrinkPhoto(picked);
    if (!UPLOADS.types[file.type]) {
      setUploads((u) => ({ ...u, [docKey]: { status: "error", message: "Please upload a PDF, JPG or PNG file." } }));
      return;
    }
    if (file.size > UPLOADS.maxBytes) {
      setUploads((u) => ({ ...u, [docKey]: { status: "error", message: "This file is larger than 5 MB. Please upload a smaller file." } }));
      return;
    }
    setUploads((u) => ({ ...u, [docKey]: { status: "uploading", name: file.name } }));
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("document", docKey);
      const res = await fetch("/api/upload", { method: "POST", body });
      const json = (await res.json()) as { id?: string; error?: string };
      if (!res.ok || !json.id) throw new Error(json.error ?? "Upload failed.");
      set(docKey, json.id);
      setUploads((u) => ({ ...u, [docKey]: { status: "done", name: file.name } }));
    } catch (err) {
      setUploads((u) => ({
        ...u,
        [docKey]: { status: "error", message: err instanceof Error ? err.message : "Upload failed. Please try again." },
      }));
    }
  }

  const submit = () => {
    setSubmitError("");
    const errs = validate(data, { closesAt, today: new Date() });
    if (Object.keys(errs).length) {
      setErrors(errs);
      const first = firstStepWithError(errs);
      if (first && first !== "review") goTo(first);
      setErrors(errs);
      return focusFirstError(errs);
    }
    startTransition(async () => {
      const res = await submitApplication(data);
      if (res.ok) {
        setReference(res.reference);
        localStorage.removeItem(DRAFT_KEY);
        scrollTop();
      } else {
        setSubmitError(res.message);
        if (res.errors) {
          setErrors(res.errors);
          const first = firstStepWithError(res.errors);
          if (first) goTo(first);
          setErrors(res.errors);
        }
      }
    });
  };

  const startOver = () => {
    if (!confirm("Clear everything you have entered and start again?")) return;
    localStorage.removeItem(DRAFT_KEY);
    setData({});
    setUploads({});
    setErrors({});
    setStep(0);
    scrollTop();
  };

  /* ───────── field helpers ───────── */
  const err = (k: string) =>
    errors[k] ? (
      <span className="msg" id={`${k}-err`} role="alert">
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: string) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  const Text = (p: { k: string; label: string; type?: string; hint?: string; full?: boolean; half?: boolean; auto?: string; inputMode?: "numeric" | "tel" | "email" | "text"; max?: number }) => (
    <div className={`field${p.full ? " full" : ""}${p.half ? " half" : ""}${errors[p.k] ? " err" : ""}`}>
      <label htmlFor={p.k}>{p.label}</label>
      <input
        id={p.k}
        name={p.k}
        type={p.type ?? "text"}
        value={s(p.k)}
        onChange={(e) => set(p.k, e.target.value)}
        autoComplete={p.auto}
        autoCapitalize={p.auto === "name" ? "words" : undefined}
        inputMode={p.inputMode}
        maxLength={p.max}
        {...aria(p.k)}
      />
      {p.hint && !errors[p.k] && <span className="hint">{p.hint}</span>}
      {err(p.k)}
    </div>
  );

  const Radios = (p: { k: string; label: string; options: readonly string[]; full?: boolean; list?: boolean; values?: readonly string[] }) => (
    <div className={`field${p.full ? " full" : ""}${errors[p.k] ? " err" : ""}`} data-field={p.k} role="radiogroup" aria-labelledby={`${p.k}-l`} {...aria(p.k)}>
      <span className="lbl" id={`${p.k}-l`}>{p.label}</span>
      <div className={`choices${p.list ? " list" : ""}`}>
        {p.options.map((o, i) => {
          const v = p.values ? p.values[i] : o;
          return (
            <label className="choice" key={v}>
              <input type="radio" name={p.k} value={v} checked={s(p.k) === v} onChange={() => set(p.k, v)} />
              <span>{o}</span>
            </label>
          );
        })}
      </div>
      {err(p.k)}
    </div>
  );

  const YesNo = (p: { k: string; q: React.ReactNode; small?: string }) => (
    <div className={`yn${errors[p.k] ? " err" : ""}`} data-field={p.k}>
      <div className="q" id={`${p.k}-q`}>
        {p.q}
        {p.small && <small>{p.small}</small>}
        {errors[p.k] && <small style={{ color: "var(--danger)" }} id={`${p.k}-err`} role="alert">{errors[p.k]}</small>}
      </div>
      <div className="seg" role="radiogroup" aria-labelledby={`${p.k}-q`}>
        {(["yes", "no"] as const).map((v) => (
          <label key={v}>
            <input type="radio" name={p.k} value={v} checked={s(p.k) === v} onChange={() => set(p.k, v)} />
            <span>{v === "yes" ? "Yes" : "No"}</span>
          </label>
        ))}
      </div>
    </div>
  );

  /* ───────── not ready yet ─────────
     Render nothing interactive until the browser has hydrated and restored any draft,
     so the form can never be submitted natively (which would put answers in the URL). */
  if (!restored) {
    return (
      <div className="panel" aria-busy="true">
        <div className="section-ref">Loading</div>
        <p className="lede">Getting your form ready…</p>
      </div>
    );
  }

  /* ───────── submitted ───────── */
  if (reference) {
    return (
      <div className="panel done" ref={topRef}>
        <div className="tick" aria-hidden="true">✓</div>
        <h2>You’re in. Good luck!</h2>
        <p className="lede">
          Thank you for applying to {PROGRAMME.short} {PROGRAMME.year}. We’ve emailed a confirmation to{" "}
          <b>{s("email")}</b>. If you can’t see it, check your spam folder.
        </p>
        <div className="ref" role="status" aria-label={`Your reference number: ${reference}`}>{reference}</div>
        <p className="lede" style={{ marginTop: 18 }}>
          This is your reference number, so keep it somewhere safe. Use it to track your application, and include it
          whenever you email {PROGRAMME.contactEmail}.
        </p>
        <div className="done-btns">
          <Link href="/geyfsp/track" className="btn primary">Track your application</Link>
          <Link href="/geyfsp" className="btn ghost">Back to the programme page</Link>
        </div>
      </div>
    );
  }

  /* ───────── eligibility summary from ID ───────── */
  const idInfo = (() => {
    const id = parseSaId(s("id_number"));
    if (!id.valid) return null;
    return { age: ageOn(id.dateOfBirth, closesAt), citizen: id.citizen };
  })();

  const visibleDocs = DOCUMENTS.filter((d) => d.applies(type, s("disability")));
  const neededDocs = visibleDocs.filter((d) => d.required(type, s("disability")));
  const declined = declarationsDeclined(data);

  return (
    <>
      <div ref={topRef} className="form-top" />
      <div className="prog">
        <div className="prog-top" aria-hidden="true"><b>{STEPS[step].label}</b><span>Step {step + 1} of {STEPS.length}</span></div>
        <ol className="stepper" aria-label="Application progress">
          {STEPS.map((x, i) => (
            <li key={x.key} className={i < step ? "done" : i === step ? "on" : ""} aria-current={i === step ? "step" : undefined}>
              <div className="bar"><i /></div>
              <span>{x.label}</span>
            </li>
          ))}
        </ol>
      </div>

      <form
        className="panel form"
        data-step={step}
        method="post"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (current === "review") submit();
          else next();
        }}
      >
        <div className="section-ref step-ref">Step {step + 1} of {STEPS.length}</div>

        {current === "eligibility" && (
          <>
            <h2>Can you apply?</h2>
            <p className="lede">Three quick questions and your ID number, so you know you qualify before you go any further.</p>
            <div className="yn-list" style={{ marginTop: 22 }}>
              {YesNo({ k: "citizen", q: "Are you a South African citizen?" })}
              {YesNo({ k: "resident", q: "Do you live in Gauteng?" })}
              {YesNo({ k: "poultry_interest", q: "Do you want to farm poultry, particularly layers (egg-laying hens)?" })}
            </div>
            <div className="grid2">
              {Text({
                k: "id_number",
                label: type === "business" ? "Your ID number (business owner or representative)" : "Your South African ID number",
                inputMode: "numeric",
                max: 13,
                auto: "off",
                hint: `13 digits. We use it to confirm you are ${PROGRAMME.maxAge} or younger on ${formatDate(closesAt)}.`,
                full: true,
              })}
            </div>
            {idInfo && !errors.id_number && idInfo.citizen && idInfo.age <= PROGRAMME.maxAge && idInfo.age >= 18 && (
              <div className="note green">✓ Your ID number shows you will be {idInfo.age} on {formatDate(closesAt)}.</div>
            )}
          </>
        )}

        {current === "details" && (
          <>
            <h2>Tell us about you.</h2>
            <p className="lede">First, are you applying on your own or as a registered business?</p>
            <div className="grid2">
              {Radios({
                k: "applicant_type",
                label: "I am applying as",
                options: ["A registered business", "An individual (no registered business)"],
                values: ["business", "individual"],
                full: true,
                list: true,
              })}
              {Text({ k: "email", label: "Email address", type: "email", auto: "email", inputMode: "email" })}
              {Text({ k: "phone", label: "Cellphone number", type: "tel", auto: "tel", inputMode: "tel", hint: "e.g. 082 123 4567" })}
            </div>

            {type === "business" && (
              <>
                <hr />
                <div className="section-ref">Section 1 · Registered business</div>
                <p className="lede">Fill this in even if the business isn’t trading yet.</p>
                <div className="grid2">
                  {Text({ k: "business_name", label: "Name of the business", auto: "organization" })}
                  {Text({ k: "trading_as", label: "Trading as (optional)" })}
                  {Text({ k: "business_reg_number", label: "Business registration number", hint: "e.g. 2021/123456/07" })}
                  {Text({ k: "sars_tax_number", label: "SARS tax number", inputMode: "numeric", max: 12 })}
                  {Text({ k: "business_address", label: "Physical address", full: true, auto: "street-address" })}
                  {Text({ k: "business_city", label: "Town / city", half: true, auto: "address-level2" })}
                  {Text({ k: "business_postal_code", label: "Postal code", half: true, inputMode: "numeric", max: 4, auto: "postal-code" })}
                </div>
                <div className="yn-list" style={{ marginTop: 16 }}>
                  {YesNo({ k: "business_poultry_active", q: "Is the business currently conducting poultry-related business?" })}
                </div>
                <div className="grid2">
                  {Text({ k: "rep_full_name", label: "Representative’s full name and surname", auto: "name" })}
                  {Text({ k: "rep_designation", label: "Designation", hint: "e.g. Director, Owner" })}
                </div>
              </>
            )}

            {type === "individual" && (
              <>
                <hr />
                <div className="section-ref">Section 2 · Individual applicant</div>
                <div className="grid2">
                  {Text({ k: "full_name", label: "Name and surname", full: true, auto: "name" })}
                  {Text({ k: "address", label: "Physical address", full: true, auto: "street-address" })}
                  {Text({ k: "city", label: "Town / city", half: true, auto: "address-level2" })}
                  {Text({ k: "postal_code", label: "Postal code", half: true, inputMode: "numeric", max: 4, auto: "postal-code" })}
                  {Radios({ k: "education", label: "What is your level of education?", options: EDUCATION, full: true, list: true })}
                  {Radios({ k: "gender", label: "Please indicate your gender", options: GENDER, full: true })}
                </div>
                <div className="yn-list" style={{ marginTop: 16 }}>
                  {YesNo({ k: "disability", q: "Are you a person living with a disability?" })}
                  {YesNo({ k: "poultry_active", q: "Are you currently involved in poultry-related operations?" })}
                </div>
              </>
            )}
          </>
        )}

        {current === "housing" && (
          <>
            <div className="section-ref">Section 3</div>
            <h2>Where will your birds live?</h2>
            <p className="lede">Tell us what you already have. There are no wrong answers here: being honest helps us see where you’ll need support.</p>
            <div className="yn-list" style={{ marginTop: 18 }}>
              {HOUSING_ITEMS.map((h) => <span key={h.key} style={{ display: "contents" }}>{YesNo({ k: h.key, q: h.key === "h_water" ? "Do you have access to clean water?" : h.label })}</span>)}
            </div>
          </>
        )}

        {current === "finance" && (
          <>
            <div className="section-ref">Section 4</div>
            <h2>Running costs.</h2>
            <p className="lede">Hens need feed and care every day. Tell us how you’ll cover those costs.</p>
            <div className="yn-list" style={{ marginTop: 18 }}>
              {YesNo({ k: "can_afford", q: "Are you able to afford feed, vaccines, bedding and other medication?" })}
            </div>
            {s("can_afford") === "yes" && (
              <div className="grid2">
                <div className={`field full${errors.income_sources ? " err" : ""}`} data-field="income_sources">
                  <span className="lbl">What is your source of income? Tick all that apply.</span>
                  <div className="choices two">
                    {INCOME_SOURCES.map((o) => {
                      const cur = Array.isArray(data.income_sources) ? (data.income_sources as string[]) : [];
                      return (
                        <label className="choice" key={o}>
                          <input
                            type="checkbox"
                            name="income_sources"
                            checked={cur.includes(o)}
                            onChange={(e) => set("income_sources", e.target.checked ? [...cur, o] : cur.filter((x) => x !== o))}
                          />
                          <span>{o}</span>
                        </label>
                      );
                    })}
                  </div>
                  {err("income_sources")}
                </div>
                {Array.isArray(data.income_sources) && (data.income_sources as string[]).includes("Other") &&
                  Text({ k: "income_other", label: "Other (please specify)", full: true })}
              </div>
            )}
          </>
        )}

        {current === "declarations" && (
          <>
            <div className="section-ref">Section 5</div>
            <h2>Your commitments.</h2>
            <p className="lede">
              If you’re selected, these are the promises you make. Read each one and tell us whether you agree.
            </p>
            {DECLARATIONS.map((d) => (
              <div className={`decl${errors[d.key] ? " err" : ""}`} key={d.key} data-field={d.key}>
                <p id={`${d.key}-q`}><b>{d.ref} {d.title}.</b> {d.text}</p>
                <div className="seg" role="radiogroup" aria-labelledby={`${d.key}-q`}>
                  {(["yes", "no"] as const).map((v) => (
                    <label key={v}>
                      <input type="radio" name={d.key} value={v} checked={s(d.key) === v} onChange={() => set(d.key, v)} />
                      <span>{v === "yes" ? "I agree" : "No"}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            {DECLARATIONS.some((d) => errors[d.key]) && <div className="note red" role="alert">Please answer every commitment.</div>}
            {declined.length > 0 && (
              <div className="note red">
                <span>
                  <b>Please note:</b> you answered “No” to {declined.join(", ")}. Failure to comply with these obligations may
                  result in the suspension, withdrawal or recovery of programme benefits.
                </span>
              </div>
            )}
          </>
        )}

        {current === "documents" && (
          <>
            <div className="section-ref">Section 7 · Checklist</div>
            <h2>Add your documents.</h2>
            <p className="lede">
              PDF, JPG or PNG, up to 5 MB each. A clear phone photo works, and we make large photos smaller for you. Make sure every required document is here:
              applications with missing documents can’t be considered.
            </p>
            <p className="up-count" aria-live="polite">
              <b>{neededDocs.filter((d) => uploads[d.key]?.status === "done").length} of {neededDocs.length}</b> required documents added
            </p>
            <div className="uploads">
              {visibleDocs.map((doc) => {
                const u = uploads[doc.key];
                const has = s(doc.key) && u?.status === "done";
                const required = doc.required(type, s("disability"));
                const cls = errors[doc.key] || u?.status === "error" ? " err" : has ? " ok" : "";
                return (
                  <div className={`up${cls}`} key={doc.key} data-field={doc.key}>
                    <div>
                      <div className="t">
                        {doc.ref} {doc.label}
                        <em>{required ? "Required" : "Optional"}</em>
                      </div>
                      {doc.note && <div className="d">{doc.note}</div>}
                      {has && <div className="file">✓ {u?.name}</div>}
                      {u?.status === "error" && <div className="bad" role="alert">{u.message}</div>}
                      {errors[doc.key] && u?.status !== "error" && <div className="bad" role="alert">{errors[doc.key]}</div>}
                    </div>
                    <label className="btn ghost sm pick">
                      {u?.status === "uploading" ? <><span className="spinner" aria-hidden="true" /> Uploading…</> : has ? "Replace" : "Choose file"}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        disabled={u?.status === "uploading"}
                        aria-label={`Upload ${doc.label}`}
                        onChange={(e) => {
                          upload(doc.key, e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {current === "review" && (
          <>
            <div className="section-ref">Section 6 · Review and sign</div>
            <h2>Check it, then sign.</h2>
            <p className="lede">Take a minute to read through your answers. Once you submit, you can’t change them online.</p>
            <Review data={data} uploads={uploads} onEdit={goTo} />
            <hr />
            <h3>Signature</h3>
            <div className="grid2">
              {Text({
                k: "sign_name",
                label: type === "business" ? "Representative’s full name (as signature)" : "Your full name (as signature)",
                auto: "name",
                full: type !== "business",
              })}
              {type === "business" && Text({ k: "sign_designation", label: "Designation" })}
            </div>
            <div className="yn-list" style={{ marginTop: 14 }}>
              <label className={`yn chk${errors.confirm_true ? " err" : ""}`} data-field="confirm_true">
                <input type="checkbox" name="confirm_true" checked={s("confirm_true") === "yes"} onChange={(e) => set("confirm_true", e.target.checked ? "yes" : "")} />
                <span className="q">I declare that the information in this application is true and correct.{errors.confirm_true && <small style={{ color: "var(--danger)" }}>{errors.confirm_true}</small>}</span>
              </label>
              <label className={`yn chk${errors.confirm_popia ? " err" : ""}`} data-field="confirm_popia">
                <input type="checkbox" name="confirm_popia" checked={s("confirm_popia") === "yes"} onChange={(e) => set("confirm_popia", e.target.checked ? "yes" : "")} />
                <span className="q">
                  I consent to the Ekurhuleni Youth Farmers Association and {PROGRAMME.partners[0]} processing my personal
                  information and documents to assess this application and run the programme, as explained in the{" "}
                  <Link href="/geyfsp/privacy" target="_blank">privacy notice</Link>. This includes storing them with service
                  providers outside South Africa: in the European Union (Germany) and with an email provider based in the USA.
                  {errors.confirm_popia && <small style={{ color: "var(--danger)" }}>{errors.confirm_popia}</small>}
                </span>
              </label>
              {s("disability") === "yes" && (
                <label className={`yn chk${errors.confirm_disability_info ? " err" : ""}`} data-field="confirm_disability_info">
                  <input type="checkbox" name="confirm_disability_info" checked={s("confirm_disability_info") === "yes"} onChange={(e) => set("confirm_disability_info", e.target.checked ? "yes" : "")} />
                  <span className="q">
                    I consent to the programme team using the information about my disability, and my proof of disability, only
                    to assess my application and to plan any support I may need. Only the programme team can see it.
                    {errors.confirm_disability_info && <small style={{ color: "var(--danger)" }}>{errors.confirm_disability_info}</small>}
                  </span>
                </label>
              )}
              <label className={`yn chk${errors.confirm_terms ? " err" : ""}`} data-field="confirm_terms">
                <input type="checkbox" name="confirm_terms" checked={s("confirm_terms") === "yes"} onChange={(e) => set("confirm_terms", e.target.checked ? "yes" : "")} />
                <span className="q">
                  I have read the <Link href="/geyfsp/terms" target="_blank">programme terms</Link>, including that the programme
                  never charges a fee and that applying does not guarantee selection.
                  {errors.confirm_terms && <small style={{ color: "var(--danger)" }}>{errors.confirm_terms}</small>}
                </span>
              </label>
            </div>
            <p className="lede" style={{ fontSize: ".88rem", marginTop: 14 }}>Signed electronically on {formatDate(new Date())}.</p>
            {submitError && <div className="note red" role="alert">{submitError}</div>}
          </>
        )}

        <HumanCheck action="apply" />
        <p className="saved-sm">
          Saved on this device for 48 hours, except your ID number, phone and address.
          {step === 0 && Object.keys(data).length > 0 && <button type="button" onClick={startOver} disabled={pending}>Start over</button>}
        </p>
        <div className="nav-row">
          <div className={step > 0 ? undefined : "start-over"}>
            {step > 0 ? (
              <button type="button" className="btn ghost" onClick={back} disabled={pending}>Back</button>
            ) : (
              <button type="button" className="btn ghost" onClick={startOver} disabled={pending}>Start over</button>
            )}
          </div>
          <span className="saved" aria-live="polite">{restored ? "Progress saved on this device for 48 hours (not your ID number, phone or address)" : ""}</span>
          <button type="submit" className="btn primary" disabled={pending || Object.values(uploads).some((u) => u.status === "uploading")}>
            {current === "review" ? (pending ? "Submitting…" : "Submit application") : "Continue"}
          </button>
        </div>
      </form>
    </>
  );
}

/* ───────── review summary ───────── */
function ReviewBlock({ step, title, rows, onEdit }: { step: StepKey; title: string; rows: [string, string][]; onEdit: (k: StepKey) => void }) {
  return (
    <div className="rv-block">
      <h4>{title}<button type="button" onClick={() => onEdit(step)} aria-label={`Edit ${title}`}>Edit</button></h4>
      <dl>{rows.map(([a, b]) => <div key={a} style={{ display: "contents" }}><dt>{a}</dt><dd>{b || "Not answered"}</dd></div>)}</dl>
    </div>
  );
}

function Review({ data, uploads, onEdit }: { data: ApplicationData; uploads: Record<string, UploadState>; onEdit: (k: StepKey) => void }) {
  const s = (k: string) => (typeof data[k] === "string" ? (data[k] as string) : "");
  const yn = (k: string) => (s(k) === "yes" ? "Yes" : s(k) === "no" ? "No" : "Not answered");
  const type = s("applicant_type");
  return (
    <div className="review">
      <ReviewBlock onEdit={onEdit} step="eligibility" title="Eligibility" rows={[
        ["South African citizen", yn("citizen")], ["Lives in Gauteng", yn("resident")], ["ID number", s("id_number")],
      ]} />
      <ReviewBlock onEdit={onEdit} step="details" title={type === "business" ? "Business details" : "Personal details"} rows={
        type === "business"
          ? [["Business", s("business_name")], ["Trading as", s("trading_as")], ["Registration no.", s("business_reg_number")], ["SARS tax no.", s("sars_tax_number")],
             ["Address", [s("business_address"), s("business_city"), s("business_postal_code")].filter(Boolean).join(", ")], ["Poultry business active", yn("business_poultry_active")],
             ["Representative", `${s("rep_full_name")} (${s("rep_designation")})`], ["Email", s("email")], ["Phone", s("phone")]]
          : [["Name", s("full_name")], ["Address", [s("address"), s("city"), s("postal_code")].filter(Boolean).join(", ")], ["Education", s("education")], ["Gender", s("gender")],
             ["Disability", yn("disability")], ["In poultry operations", yn("poultry_active")], ["Email", s("email")], ["Phone", s("phone")]]
      } />
      <ReviewBlock onEdit={onEdit} step="housing" title="Housing and equipment" rows={HOUSING_ITEMS.map((h) => [h.label, yn(h.key)])} />
      <ReviewBlock onEdit={onEdit} step="finance" title="Financial readiness" rows={[
        ["Can afford running costs", yn("can_afford")],
        ["Income sources", (Array.isArray(data.income_sources) ? (data.income_sources as string[]) : []).map((x) => (x === "Other" ? `Other: ${s("income_other")}` : x)).join(", ")],
      ]} />
      <ReviewBlock onEdit={onEdit} step="declarations" title="Declarations" rows={DECLARATIONS.map((d) => [`${d.ref} ${d.title}`, s(d.key) === "yes" ? "I agree" : s(d.key) === "no" ? "No" : "Not answered"])} />
      <ReviewBlock onEdit={onEdit} step="documents" title="Documents" rows={DOCUMENTS.filter((d) => d.applies(type as ApplicantType, s("disability"))).map((d) => [`${d.ref} ${d.label}`, uploads[d.key]?.status === "done" ? `✓ ${uploads[d.key]?.name}` : "Not uploaded"])} />
    </div>
  );
}
