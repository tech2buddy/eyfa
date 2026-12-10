import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { GEYFSP_PROGRAMME, ORGANIZATION, pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Portal } from "@/components/Portal";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { ABOUT, CALL_SLOGAN, EMAIL_APPLY, INSTRUCTIONS, OBJECTIVES, OUTCOMES, SDGS, WHO_CAN_APPLY } from "@/lib/geyfsp-call";
import { px, srcSet } from "@/lib/photos";
import { Gallery } from "@/components/Gallery";

const DESCRIPTION = `GEYFSP ${PROGRAMME.year} will provide qualifying young poultry farmers in Gauteng with layer chicks, training and mentorship. See who can apply. Closes ${formatDate(closesAtDate())}.`;

export const metadata: Metadata = pageMeta({
  path: "/geyfsp",
  description: DESCRIPTION,
  share: "geyfsp",
});

/** The first About paragraph in two tones: its opening sentence bright, the rest quieter. */
const LEAD_CUT = ABOUT[0].indexOf(". ") + 1;
const LEAD_A = ABOUT[0].slice(0, LEAD_CUT);
const LEAD_B = ABOUT[0].slice(LEAD_CUT + 1);

/** Line icons (24px grid, drawn with a 1.6 stroke) for the objective and eligibility cards. */
const ICON: Record<string, string> = {
  youth: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.5 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2.5 19.5c.6-3.3 2.8-5.5 5.5-5.5s4.9 2.2 5.5 5.5M13.6 14.6c.9-.6 1.9-.9 2.9-.9 2.4 0 4.3 1.9 4.9 4.8",
  sprout: "M12 21v-9M12 12c0-4 2.6-6.6 7-7 0 4.4-2.6 7-7 7zM12 14c0-3.3-2.2-5.5-6-6 0 3.8 2.2 6 6 6zM7 21h10",
  learn: "M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9zM6.5 11v4.6c0 1.7 2.5 3.4 5.5 3.4s5.5-1.7 5.5-3.4V11M21.5 9v5.5",
  access: "M14 4h6v6M20 4l-8.5 8.5M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10",
  food: "M12 3.5c3.6 0 6.5 5 6.5 9.6A6.4 6.4 0 0 1 12 19.5a6.4 6.4 0 0 1-6.5-6.4c0-4.6 2.9-9.6 6.5-9.6z",
  growth: "M3.5 20.5h17M5.5 16.5l4.5-4.5 3.5 3 6-6.5M15 8.5h4.5V13",
  flag: "M5 21V4M5 4.5c4-2 7 2 11 0v8c-4 2-7-2-11 0",
  calendar: "M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12zM4 10h16M8.5 3v4M15.5 3v4",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};
const OBJ_ICONS = ["youth", "sprout", "learn", "access", "food", "growth"] as const;
const WHO_ICONS = ["flag", "calendar", "pin", "food"] as const;
function Icon({ name }: { name: string }) {
  return (
    <svg className="ax-ico" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d={ICON[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Short tile labels for the four criteria; the full wording from the call sits under each. */
const WHO = [
  ["South African", "citizen"],
  ["35", "years or younger"],
  ["Gauteng", "resident"],
  ["Poultry", "a passion for layers"],
] as const;

/**
 * The GEYFSP programme page. On the client's instruction (website review, December 2026) it carries only what is in
 * the "1st Call for Applications, GEYFSP 2027" document (lib/geyfsp-call.ts), plus the way to apply online.
 * The application form, tracking, resubmission, privacy notice and terms live on their own pages.
 */
export default function Home() {
  const closes = closesAtDate();
  const closesLabel = formatDate(closes);

  return (
    <>
      <JsonLd graph={[ORGANIZATION, ...pageGraph({ description: DESCRIPTION, trail: [[`${PROGRAMME.short} ${PROGRAMME.year}`, "/geyfsp"]], extra: [GEYFSP_PROGRAMME] })]} />
      <Portal />
      <SiteHeader />
      <main id="main">
        <section className="hero ax-hero">
          <div className="media">
            <img
              src={px(31560885, 1920)}
              srcSet={srcSet(31560885)}
              sizes="(max-width: 960px) 100vw, 70vw"
              alt="Three brown eggs on a black background"
              fetchPriority="high"
            />
          </div>
          <div className="wrap inner">
            <p className="ax-eyebrow fade-in" style={{ ["--d" as string]: "0.05s" }}>{PROGRAMME.round}</p>
            <h1 className="ax-h1">
              <span className="ln"><span style={{ ["--d" as string]: "0.15s" }}>{PROGRAMME.short} {PROGRAMME.year}.</span></span>
            </h1>
            <p className="ax-name fade-in" style={{ ["--d" as string]: "0.35s" }}>
              {PROGRAMME.name}. <span>{CALL_SLOGAN}.</span>
            </p>
            <div className="ax-cta fade-in" style={{ ["--d" as string]: "0.5s" }}>
              <Link href="/geyfsp/apply" className="btn primary">Apply now</Link>
              <a href="#who-can-apply" className="ax-link">Who can apply <span aria-hidden="true">›</span></a>
            </div>
            <p className="ax-closes fade-in" style={{ ["--d" as string]: "0.6s" }}>Applications close {closesLabel}.</p>
          </div>
        </section>

        <section className="ax-sec wrap" id="about">
          <p className="ax-kicker rv">About the Programme</p>
          <p className="ax-lead rv">{LEAD_A} <span>{LEAD_B}</span></p>
          <details className="ax-more rv">
            <summary>
              <span>Read more about the programme</span>
              <i aria-hidden="true" />
            </summary>
            <div className="ax-more-body">
              {ABOUT.slice(1).map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            </div>
          </details>
        </section>

        <section className="ax-sec wrap" id="objectives">
          <h2 className="ax-h2 rv">Programme Objectives</h2>
          <p className="ax-sub rv">The primary objectives of the GEYFSP are to:</p>
          <ol className="ax-tiles">
            {OBJECTIVES.map(([t, d], i) => (
              <li key={t} className="ax-tile rv">
                <div className="ax-tile-top">
                  <span className="ax-ico-wrap"><Icon name={OBJ_ICONS[i]} /></span>
                  <span className="ax-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ax-sec wrap" id="outcomes">
          <div className="ax-split">
            <div className="ax-split-head rv">
              <h2 className="ax-h2">Expected Outcomes</h2>
              <p className="ax-sub">Through the implementation of the programme, GEYFSP aims to achieve the following outcomes:</p>
            </div>
            <ul className="ax-list rv">
              {OUTCOMES.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </section>

        <section className="ax-sec" id="sdgs">
          <div className="wrap">
            <h2 className="ax-h2 ax-narrow rv">How does the GEYFSP Align with the Global Sustainable Development Goals (SDGs)?</h2>
            <p className="ax-sub rv">
              The GEYFSP contributes meaningfully to the achievement of multiple United Nations Sustainable Development
              Goals (SDGs).
            </p>
          </div>
          <Gallery label="Sustainable Development Goals">
            {SDGS.map((g) => (
              <li key={g.n} className="ax-sdg" style={{ ["--c" as string]: g.c }}>
                <span className="ax-sdg-badge" style={{ background: g.c }}>{g.n}</span>
                <h3>SDG {g.n}: {g.t}</h3>
                <p className="ax-sdg-aim">{g.aim}</p>
                <details className="ax-sdg-more">
                  <summary><span>How GEYFSP contributes</span><i aria-hidden="true" /></summary>
                  <p>{g.d}</p>
                </details>
              </li>
            ))}
          </Gallery>
        </section>

        <section className="ax-sec wrap" id="who-can-apply">
          <h2 className="ax-h2 ax-center rv">Who can apply?</h2>
          <ul className="ax-crit">
            {WHO.map(([big, small], i) => (
              <li key={big} className="ax-crit-tile rv">
                <span className="ax-ico-wrap"><Icon name={WHO_ICONS[i]} /></span>
                <b>{big}</b>
                <span>{small}</span>
                <p>{WHO_CAN_APPLY[i]}</p>
              </li>
            ))}
          </ul>
          <div className="ax-instr rv">
            <h3>Instructions</h3>
            <ul>{INSTRUCTIONS.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="ax-instr-date">Closing date for applications: <b>{closesLabel}</b></p>
          </div>
        </section>

        <section className="ax-sec wrap" id="how-to-apply">
          <h2 className="ax-h2 rv">How to apply</h2>
          <p className="ax-sub rv">Apply online, or complete the Application Form and submit it by email.</p>
          <div className="ap-rows">
            <div className="ap-row rv">
              <h3>Apply online</h3>
              <div>
                <p>Complete the form on your phone or computer and upload your documents. You receive a reference number by email straight away and can track your application.</p>
                <div className="ap-cta">
                  <Link href="/geyfsp/apply" className="btn primary">Apply online</Link>
                  <Link href="/geyfsp/track" className="ax-link">Track an application <span aria-hidden="true">›</span></Link>
                </div>
              </div>
            </div>
            <div className="ap-row rv">
              <h3>Apply by email</h3>
              <div>
                <p>
                  Submit the completed form via email to{" "}
                  <a href={`mailto:${EMAIL_APPLY.to}?subject=${encodeURIComponent(EMAIL_APPLY.subject)}`}>{EMAIL_APPLY.to}</a>{" "}
                  (using the subject line: {EMAIL_APPLY.subject}).
                </p>
                <div className="ap-cta">
                  <a href={EMAIL_APPLY.form} className="ax-link" download>Download the Application Form (PDF) <span aria-hidden="true">↓</span></a>
                </div>
                <details className="ax-more ax-more-sm">
                  <summary><span>Steps for applying by email</span><i aria-hidden="true" /></summary>
                  <ol className="ax-steps">{EMAIL_APPLY.steps.map((c) => <li key={c}>{c}</li>)}</ol>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section className="finale">
          <img src={px(4530413, 1920)} srcSet={srcSet(4530413)} sizes="100vw" alt="Young chicks under a warm brooder lamp" loading="lazy" />
          <div className="wrap rv">
            <h2>Apply for the {PROGRAMME.short} {PROGRAMME.year}.</h2>
            <p>Closing date for applications: {closesLabel}.</p>
            <div className="center-cta">
              <Link href="/geyfsp/apply" className="btn primary">Apply now</Link>
              <Link href="/geyfsp/track" className="btn ghost">Track an application</Link>
            </div>
            <p className="free-note">
              Applying is free. <Link href="/geyfsp/privacy">Privacy notice</Link> · <Link href="/geyfsp/terms">Programme terms</Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
