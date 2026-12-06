import type { Metadata } from "next";
import { EYFA, mailto } from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Ekurhuleni Youth Farmers Association at info@eyfa.co.za.",
};

export default function Contact() {
  return (
    <>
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
          <a className="e-contact-row rv" href={mailto("Partnership or funding enquiry")}>
            <span className="e-label">Partners and funders</span>
            <div>
              <b>Partnerships and support</b>
              <p>Training, mentorship, resources, market access, funding and sponsorship.</p>
            </div>
          </a>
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
              <p>Eligibility, key dates and the online application are on the programme page.</p>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
