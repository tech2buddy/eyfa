import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROGRAMME, formatDate } from "@/lib/config";
import { DOCUMENTS } from "@/lib/form-definition";
import { findByToken } from "@/lib/doc-requests";
import { ResubmitForm } from "./ResubmitForm";

export const metadata: Metadata = {
  title: "Upload a new document",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function Body({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const req = await findByToken(token).catch(() => null);

  const message = (title: string, text: string) => (
    <div className="panel closed">
      <div className="section-ref">{PROGRAMME.short} {PROGRAMME.year}</div>
      <h2>{title}</h2>
      <p className="lede">{text}</p>
      <div style={{ marginTop: 26 }}><Link href="/geyfsp" className="btn ghost">Back to the programme</Link></div>
    </div>
  );

  if (!req) return message("This link is not valid.", `Please check that you copied the whole link from the email, or contact ${PROGRAMME.contactEmail}.`);
  if (req.state === "fulfilled") return message("Thank you, we have your new document.", "The programme team will check it. There is nothing more you need to do.");
  if (req.state === "expired") return message("This link has expired.", `Please reply to the email or write to ${PROGRAMME.contactEmail} to ask for a new link.`);
  if (req.state === "cancelled") return message("This link has been replaced.", "We sent you a newer link. Please use the one in the most recent email.");

  const def = DOCUMENTS.find((d) => d.key === req.document);
  const first = req.fullName.trim().split(/\s+/)[0] || req.fullName;
  return (
    <ResubmitForm
      token={token}
      firstName={first}
      reference={req.reference}
      document={def ? `${def.ref} ${def.label}` : req.document}
      note={def?.note ?? ""}
      reason={req.reason}
      until={formatDate(new Date(req.expiresAt))}
    />
  );
}

export default function ResubmitPage({ params }: { params: Promise<{ token: string }> }) {
  return (
    <>
      <SiteHeader solid showNav={false} />
      <main id="main" className="apply-page">
        <div className="wrap apply-head">
          <span className="mono">{PROGRAMME.short} {PROGRAMME.year}</span>
          <h1>Upload a new document</h1>
        </div>
        <div className="wrap">
          <Suspense fallback={<div className="panel"><p className="lede">Loading…</p></div>}>
            <Body params={params} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
