import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FORMS, KINDS, isKind } from "@/lib/involve";
import { InvolveFormView } from "@/components/eyfa/InvolveFormView";

/** What search results show for each form. */
const SEARCH: Record<(typeof KINDS)[number], { title: string; description: string }> = {
  donate: {
    title: "Donate to Young Farmers in Ekurhuleni",
    description: "Donate money, goods or services to EYFA, a registered non-profit supporting young farmers in Ekurhuleni. Tell us what you would like to give and we will contact you.",
  },
  volunteer: {
    title: "Volunteer with Young Farmers in Ekurhuleni",
    description: "Share your time, skills and experience with young people in agriculture. Tell EYFA how you would like to help and we will be in touch.",
  },
  partner: {
    title: "Partner with Us on Youth Agriculture",
    description: "EYFA seeks partners in government, education, farming, business and the community to support youth agriculture in Ekurhuleni. Send a partnership enquiry.",
  },
  sponsor: {
    title: "Sponsor Youth Farming in Ekurhuleni",
    description: "Sponsor land, equipment, farming inputs, training or the GEYFSP 2027 programme for young farmers in Ekurhuleni. Send your sponsorship enquiry to EYFA.",
  },
};

export const dynamicParams = false;
export const generateStaticParams = () => KINDS.map((kind) => ({ kind }));

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  const { kind } = await params;
  if (!isKind(kind)) return {};
  return pageMeta({ path: `/get-involved/${kind}`, ...SEARCH[kind] });
}

export default async function InvolvePage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!isKind(kind)) notFound();
  const form = FORMS[kind];
  return (
    <section className="e-phero iv-page">
      <JsonLd graph={pageGraph({ description: SEARCH[kind].description, trail: [["Get Involved", "/get-involved"], [form.label, `/get-involved/${kind}`]] })} />
      <div className="e-wrap iv-wrap">
        <div className="iv-intro">
          <Link href="/get-involved" className="e-label iv-back">‹ Get Involved</Link>
          <h1 className="e-h1">{form.title}</h1>
          <p className="e-lead">{form.intro}</p>
        </div>
        <InvolveFormView form={form} />
      </div>
    </section>
  );
}
