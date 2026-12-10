import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import { PROGRAMME, applicationStatus, closesAtDate, formatDate } from "@/lib/config";
import { ABOUT, CALL_TITLE, EMAIL_APPLY } from "@/lib/geyfsp-call";

const DESCRIPTION = `Open and closed calls from EYFA. The ${PROGRAMME.short} ${PROGRAMME.year} call for emerging young poultry farmers in Gauteng closes on ${formatDate(closesAtDate())}.`;

export const metadata: Metadata = pageMeta({
  path: "/calls",
  title: `Call for Applications ${PROGRAMME.year}: Young Farmers in Gauteng`,
  description: DESCRIPTION,
});

/**
 * Call for Applications (replaces "Programmes", client review December 2026): Open Calls and Closed Calls.
 * The programme introduction is copied from the client's "1st Call for Applications" PDF.
 * When the GEYFSP 2027 call closes, it moves to Closed Calls automatically.
 */
export default function Calls() {
  const closes = formatDate(closesAtDate());
  const open = applicationStatus(new Date()) === "open";

  const call = (
    <article className="cl-call rv">
      <div className="cl-call-top">
        <img src="/brand/geyfsp-icon.svg" alt="" width={56} height={56} />
        <span className={`cl-status${open ? " on" : ""}`}>{open ? "Open" : "Closed"} · Closing date: {closes}</span>
      </div>
      <h3>{CALL_TITLE}</h3>
      <div className="cl-intro">
        <p>{ABOUT[0]}</p>
        <p>{ABOUT[1]}</p>
      </div>
      {open ? (
        <div className="cl-actions">
          {/* GEYFSP pages have their own look: plain links load them fresh */}
          <a href="/geyfsp/apply" className="y-pill lg">Apply online</a>
          <a href="/geyfsp" className="y-link lg">Read the full call <span aria-hidden="true">›</span></a>
          <a href={EMAIL_APPLY.form} className="y-link lg" download>Download the Application Form (PDF) <span aria-hidden="true">›</span></a>
        </div>
      ) : (
        <div className="cl-actions">
          <a href="/geyfsp" className="y-link lg">Read the call <span aria-hidden="true">›</span></a>
          <a href="/geyfsp/track" className="y-link lg">Track an application <span aria-hidden="true">›</span></a>
        </div>
      )}
    </article>
  );

  return (
    <>
      <JsonLd graph={pageGraph({ type: "CollectionPage", description: DESCRIPTION, trail: [["Call for Applications", "/calls"]] })} />
      <section className="e-phero">
        <div className="e-wrap">
          <span className="e-label rv">{PROGRAMME.short} {PROGRAMME.year}</span>
          <h1 className="e-h1 rv d1">Call for Applications</h1>
        </div>
      </section>

      <section className="e-sec flush" id="open" aria-labelledby="open-title">
        <div className="e-wrap">
          <h2 id="open-title" className="e-h2 cl-h2 rv">Open Calls</h2>
          {open ? call : <p className="cl-empty rv">There are no open calls at the moment. Please check again soon.</p>}
        </div>
      </section>

      <section className="e-sec" id="closed" aria-labelledby="closed-title">
        <div className="e-wrap">
          <h2 id="closed-title" className="e-h2 cl-h2 rv">Closed Calls</h2>
          {open ? <p className="cl-empty rv">There are no closed calls yet.</p> : call}
        </div>
      </section>
    </>
  );
}
