import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROGRAMME } from "@/lib/config";
import { Tracker } from "./TrackForm";

const DESCRIPTION = `Check the status of your ${PROGRAMME.short} ${PROGRAMME.year} application with your reference number and the email address you applied with.`;

export const metadata: Metadata = { ...pageMeta({
  path: "/geyfsp/track",
  title: "Track Your Application",
  description: DESCRIPTION,
  share: "geyfsp",
}), referrer: "no-referrer" };

export default function TrackPage() {
  return (
    <>
      <JsonLd graph={pageGraph({ description: DESCRIPTION, trail: [[`${PROGRAMME.short} ${PROGRAMME.year}`, "/geyfsp"], ["Track your application", "/geyfsp/track"]] })} />
      <SiteHeader solid showNav={false} />
      <main id="main" className="apply-page">
        <div className="wrap apply-head">
          <span className="mono">{PROGRAMME.short} {PROGRAMME.year}</span>
          <h1>Track your application</h1>
        </div>
        <div className="wrap">
          <Tracker />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
