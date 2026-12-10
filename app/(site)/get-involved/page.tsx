import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { FORMS, KINDS } from "@/lib/involve";

const DESCRIPTION = 
  "Support young farmers in Ekurhuleni. Donate, volunteer, partner with or sponsor the Ekurhuleni Youth Farmers Association (EYFA), a registered non-profit.";

export const metadata: Metadata = pageMeta({
  path: "/get-involved",
  title: "Get Involved: Donate, Volunteer, Partner or Sponsor",
  description: DESCRIPTION,
});

/** The client asked for this page to be only the four links, each to its own online form (review, December 2026). */
export default function GetInvolved() {
  return (
    <section className="e-phero iv-hub">
      <JsonLd graph={pageGraph({ type: "CollectionPage", description: DESCRIPTION, trail: [["Get Involved", "/get-involved"]] })} />
      <div className="e-wrap">
        <span className="e-label rv">Get Involved</span>
        <h1 className="e-h1 rv d1">Get Involved</h1>
        <ul className="iv-links">
          {KINDS.map((k, i) => (
            <li key={k} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <Link href={`/get-involved/${k}`}>
                <span>{FORMS[k].label}</span>
                <span className="iv-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
