import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROGRAMME } from "@/lib/config";
import { Tracker } from "./TrackForm";

export const metadata: Metadata = {
  title: "Track your application",
  description: `Check the status of your ${PROGRAMME.short} ${PROGRAMME.year} application with your reference number.`,
  referrer: "no-referrer",
};

export default function TrackPage() {
  return (
    <>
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
