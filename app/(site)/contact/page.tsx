import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { EYFA, SOCIAL } from "@/lib/eyfa";
import { SocialIcon } from "@/components/eyfa/SocialIcon";
import { PROGRAMME } from "@/lib/config";

const DESCRIPTION = 
  "Contact the Ekurhuleni Youth Farmers Association (EYFA) about our programmes, partnerships or support. Email info@eyfa.co.za and we will get back to you.";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact Us",
  description: DESCRIPTION,
});

export default function Contact() {
  return (
    <>
      <JsonLd graph={pageGraph({ type: "ContactPage", description: DESCRIPTION, trail: [["Contact", "/contact"]] })} />
      <section className="e-phero">
        <div className="e-wrap">
          <span className="e-label rv">Contact</span>
          <h1 className="e-h1 rv d1">Talk to us.</h1>
          <p className="e-lead rv d2">
            Questions about EYFA, our programmes, partnerships or support? Send us an email and we’ll get back to you.
          </p>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap e-contact">
          <a className="e-contact-row rv" href={`mailto:${EYFA.email}`}>
            <span className="e-label">Email</span>
            <div>
              <b>{EYFA.email}</b>
              <p>General questions and young people who want to get involved.</p>
            </div>
          </a>
          <div className="rv">
            <span className="e-label">Follow us</span>
            <div>
              {SOCIAL.map((s) => (
                <a key={s.name} className="e-follow" href={s.url} target="_blank" rel="noopener">
                  <SocialIcon name={s.name} />
                  <b>{s.name}</b>
                  <span className="e-sr">(opens in a new tab)</span>
                </a>
              ))}
              <p>News and opportunities from EYFA.</p>
            </div>
          </div>
          <Link className="e-contact-row rv" href="/get-involved">
            <span className="e-label">Get Involved</span>
            <div>
              <b>Donate, volunteer, partner or sponsor</b>
              <p>Each has its own short online form that comes straight to our inbox.</p>
            </div>
          </Link>
          <div className="rv">
            <span className="e-label">Where we work</span>
            <div>
              <b>{EYFA.areaFull}</b>
              <p>Young people in Ekurhuleni and surrounding communities.</p>
            </div>
          </div>
          <a className="e-contact-row rv" href="/geyfsp">
            <span className="e-label">GEYFSP {PROGRAMME.year}</span>
            <div>
              <b>Applying to the programme?</b>
              <p>Read the call for applications and apply online or by email.</p>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
