import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROGRAMME } from "@/lib/config";
import { PRIVACY } from "@/lib/privacy";

const DESCRIPTION = `How the ${PROGRAMME.short} ${PROGRAMME.year} programme collects, uses and protects your personal information under POPIA.`;

export const metadata: Metadata = pageMeta({
  path: "/geyfsp/privacy",
  title: "Privacy Notice",
  description: DESCRIPTION,
  share: "geyfsp",
});

const [BAKWENA, EYFA_NPO] = PROGRAMME.partners;

export default function PrivacyPage() {
  const r = PRIVACY.retention;
  return (
    <>
      <JsonLd graph={pageGraph({ description: DESCRIPTION, trail: [[`${PROGRAMME.short} ${PROGRAMME.year}`, "/geyfsp"], ["Privacy notice", "/geyfsp/privacy"]] })} />
      <SiteHeader solid showNav={false} />
      <main id="main" className="apply-page">
        <div className="wrap apply-head">
          <span className="mono">{PROGRAMME.short} {PROGRAMME.year}</span>
          <h1>Privacy notice</h1>
        </div>
        <div className="wrap">
          <article className="panel legal">
            <p className="lede">
              This notice explains how your personal information is handled when you apply to the {PROGRAMME.name} (
              {PROGRAMME.short}) {PROGRAMME.year}, as required by the Protection of Personal Information Act, 2013 (POPIA).
              Last updated {PRIVACY.updated}.
            </p>

            <h2>1. Who is responsible for your information</h2>
            <p>
              The programme is run by the {EYFA_NPO} and {BAKWENA}. Together they decide how your information is used,
              so both are responsible for protecting it.
            </p>
            <ul>
              <li>Email: <a href={`mailto:${PROGRAMME.contactEmail}`}>{PROGRAMME.contactEmail}</a></li>
              {PRIVACY.informationOfficer && (
                <li>
                  Information Officer: {PRIVACY.informationOfficer} (
                  <a href={`mailto:${PRIVACY.informationOfficerEmail}`}>{PRIVACY.informationOfficerEmail}</a>)
                </li>
              )}
              {PRIVACY.address && <li>Address: {PRIVACY.address}</li>}
            </ul>

            <h2>2. What we collect</h2>
            <ul>
              <li><b>Identity and contact details:</b> name, South African ID number, date of birth, gender, email address, phone number and address.</li>
              <li><b>Business details</b> if you apply as a business: business name, registration and tax details, and business address.</li>
              <li><b>Your background:</b> education, farming experience, housing and equipment for the birds, and how you will fund running costs.</li>
              <li><b>Disability:</b> whether you live with a disability and, if so, proof of it. POPIA treats this as special personal information (see section 4).</li>
              <li><b>Documents:</b> your CV, references, certified ID copy, proof of address and education, and other documents the form asks for.</li>
              <li><b>Your declarations, consent and electronic signature.</b></li>
              <li><b>Security information:</b> a scrambled (hashed) form of your internet address to limit abuse, and short-lived security cookies. We do not use advertising or tracking cookies.</li>
            </ul>
            <p>
              The questions in the form are required unless marked otherwise. Without them we cannot consider your application.
            </p>

            <h2>3. Why we use it</h2>
            <ul>
              <li>To check that you are eligible and to assess and select beneficiaries.</li>
              <li>To contact you about your application, including asking for a new copy of a document and telling you the decision.</li>
              <li>To run and monitor the programme if you are selected (training, mentorship, visits and records).</li>
              <li>To keep the application system secure and prevent fraud, for example two applications with the same ID number.</li>
            </ul>
            <p>
              We use your information because you consent to it and because it is needed to consider your application. We do not
              sell it, and we do not use it for marketing.
            </p>

            <h2>4. Disability information</h2>
            <p>
              If you tell us you live with a disability, we ask for your separate, explicit consent before using that information. It is
              used only to assess your application and to plan any support you may need, and only the programme team can see it.
            </p>

            <h2>5. How decisions are made</h2>
            <p>
              The application system gives each application a screening score to help the team sort applications. The score is a guide
              only: every decision is made by people on the programme team, who read your full application and documents.
            </p>

            <h2>6. Who can see your information</h2>
            <p>
              Only named members of the programme team at EYFA and {BAKWENA} can open applications, and every action they take is
              recorded. We use these service providers, who may only process your information on our instructions and must keep it secure:
            </p>
            <ul>
              {PRIVACY.operators.map((o) => (
                <li key={o.name}><b>{o.name}</b>: {o.role} ({o.where}).</li>
              ))}
            </ul>

            <h2>7. Information sent outside South Africa</h2>
            <p>
              Some of these providers store or process information outside South Africa, mainly in the European Union, whose data-protection
              law gives protection at least as strong as POPIA, and in the USA. You consent to this when you apply. We choose providers that
              are bound by agreements to protect your information.
            </p>

            <h2>8. How long we keep it</h2>
            <ul>
              <li>If you are not selected: {r.notSelected}.</li>
              <li>If you are selected: {r.selected}.</li>
              <li>If you withdraw your application: {r.withdrawn}.</li>
              <li>Files uploaded to an application that was never submitted: {r.unsubmitted}.</li>
            </ul>
            <p>After that, your information and documents are deleted.</p>

            <h2>9. How we protect it</h2>
            <p>
              Your information is encrypted in storage and in transit, documents are kept in private storage that only the programme team can
              open, and access is limited and logged. If your information is ever compromised, we will tell you and the Information Regulator
              as soon as reasonably possible.
            </p>

            <h2>10. Your device</h2>
            <p>
              While you fill in the form, your progress is saved in your browser for 48 hours so you can continue later. Your ID number, phone
              number and address are never saved there. On a shared computer, finish your application in one session or clear the form.
            </p>

            <h2>11. Your rights</h2>
            <p>You may:</p>
            <ul>
              <li>ask what information we hold about you and for a copy of it;</li>
              <li>ask us to correct or delete information;</li>
              <li>object to how we use it, or withdraw your consent (we will then no longer be able to consider your application);</li>
              <li>
                complain to the {PRIVACY.regulator.name} at{" "}
                <a href={PRIVACY.regulator.url} target="_blank" rel="noopener">{PRIVACY.regulator.url.replace("https://", "")}</a>.
              </li>
            </ul>
            <p>
              To use these rights, email <a href={`mailto:${PRIVACY.informationOfficerEmail}`}>{PRIVACY.informationOfficerEmail}</a> from
              the address you applied with and quote your reference number. You can check the progress of your application at any time on{" "}
              <Link href="/geyfsp/track">Track your application</Link>.
            </p>

            <h2>12. Changes</h2>
            <p>If we change this notice, the new version will be published on this page with a new date.</p>

            <p className="legal-foot">
              See also the <Link href="/geyfsp/terms">programme terms</Link>.
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
