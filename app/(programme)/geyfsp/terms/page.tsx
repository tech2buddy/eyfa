import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { PRIVACY } from "@/lib/privacy";

const DESCRIPTION = `Terms for applying to the ${PROGRAMME.name} (${PROGRAMME.short}) ${PROGRAMME.year}, including our no-fees policy.`;

export const metadata: Metadata = pageMeta({
  path: "/geyfsp/terms",
  title: "Programme Terms",
  description: DESCRIPTION,
  share: "geyfsp",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd graph={pageGraph({ description: DESCRIPTION, trail: [[`${PROGRAMME.short} ${PROGRAMME.year}`, "/geyfsp"], ["Programme terms", "/geyfsp/terms"]] })} />
      <SiteHeader solid showNav={false} />
      <main id="main" className="apply-page">
        <div className="wrap apply-head">
          <span className="mono">{PROGRAMME.short} {PROGRAMME.year}</span>
          <h1>Programme terms</h1>
        </div>
        <div className="wrap">
          <article className="panel legal">
            <div className="scam-note" role="note">
              <b>The programme is free. We never ask for money.</b>
              <span>
                Nobody may charge you a fee to apply, to be selected or to receive chicks. Our emails only come from addresses ending
                in <b>@eyfa.co.za</b>. If anyone asks you for money in the name of {PROGRAMME.short}, do not pay. Report it to{" "}
                <a href={`mailto:${PROGRAMME.contactEmail}`}>{PROGRAMME.contactEmail}</a>.
              </span>
            </div>

            <p className="lede">
              These terms apply to everyone who applies to the {PROGRAMME.name} ({PROGRAMME.short}) {PROGRAMME.year}, run by the{" "}
              {PROGRAMME.partners[1]} and {PROGRAMME.partners[0]}. Last updated {PRIVACY.updated}.
            </p>

            <h2>1. Applying</h2>
            <ul>
              <li>Applications close on {formatDate(closesAtDate())} at 23:59. Late applications cannot be accepted.</li>
              <li>Apply once. If more than one application uses the same ID number, the programme team will review them together.</li>
              <li>You must be at least 18 on the day you apply and meet the other requirements in the call for applications.</li>
            </ul>

            <h2>2. Accurate information</h2>
            <p>
              Everything you submit must be true and your own. Applications with false information or documents may be disqualified, and
              support may be withdrawn if this is found later.
            </p>

            <h2>3. Selection</h2>
            <ul>
              <li>Places in this round are limited, so applying does not guarantee selection.</li>
              <li>The programme team decides who is selected, based on the criteria in the call for applications. Every decision is made by people.</li>
              <li>We will tell you the outcome by email. You can also check it on <Link href="/geyfsp/track">Track your application</Link>.</li>
            </ul>

            <h2>4. If you are selected</h2>
            <p>
              You agree to the commitments in the declarations you accepted when you applied, including training, monitoring and inspection
              visits, record keeping, biosecurity and using the birds only for the purposes of the programme.
            </p>

            <h2>5. Contact by email</h2>
            <p>
              We contact applicants by email. Please check your spam folder and keep your email address working until the programme has
              finished selecting beneficiaries.
            </p>

            <h2>6. Your personal information</h2>
            <p>
              How we use and protect your information is explained in the <Link href="/geyfsp/privacy">privacy notice</Link>.
            </p>

            <h2>7. Changes and law</h2>
            <p>
              If dates or requirements change, we will publish the changes on this website. These terms are governed by the law of the
              Republic of South Africa.
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
