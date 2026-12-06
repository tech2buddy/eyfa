import type { Metadata } from "next";
import { PARTNER_TYPES, SUPPORT_NEEDS, mailto, px, srcSet } from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";
import { Arrow } from "@/components/eyfa/Arrow";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Get involved with EYFA as a young person, partner with us, or support young farmers in Ekurhuleni with resources, expertise or funding.",
};

const COLLABORATE = [
  ["Training and mentorship", "Share what you know through workshops, mentorship and demonstration projects, the way Bakwena does with GEYFSP.", "Partnership: training and mentorship"],
  ["Resources and markets", "Help young farmers access production resources, market linkages and value-chain opportunities.", "Partnership: resources and markets"],
  ["Funding and enterprise", "Fund programmes and back enterprise development for young agri-businesses.", "Partnership: funding"],
] as const;

export default function GetInvolved() {
  return (
    <>
      <section className="e-phero">
        <div className="e-wrap">
          <span className="e-label rv">Get involved</span>
          <h1 className="e-h1 rv d1">Grow the next generation of farmers.</h1>
          <p className="e-lead rv d2">
            Whether you want to farm, build an agri-business, or help young people do it, there is a place for you at
            EYFA.
          </p>
        </div>
      </section>

      <section className="e-sec flush" id="join">
        <div className="e-wrap e-two">
          <span className="e-label rv">For young people</span>
          <div className="rv d1" style={{ display: "grid", gap: 22, justifyItems: "start" }}>
            <h2 className="e-h2">Start your journey.</h2>
            <p className="e-lead">
              If you are young, live in Ekurhuleni or nearby, and want to farm, learn or build an agricultural business,
              EYFA is for you, whether you are just starting or already farming. Tell us about yourself and what you
              want to grow.
            </p>
            <div className="e-actions">
              <a className="e-btn primary" href={mailto("I want to get involved with EYFA")}>Get in touch</a>
              <a className="e-more" href="/geyfsp/apply">Apply to GEYFSP {PROGRAMME.year} <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="e-sec" id="partner">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">For organisations</span>
            <div className="rv d1" style={{ display: "grid", gap: 18 }}>
              <h2 className="e-h2">Partner with us.</h2>
              <p className="e-lead">
                Sustainable agricultural development takes cooperation. We look for partnerships that are purposeful,
                transparent and aligned with measurable benefit to the community.
              </p>
              <p className="e-note" style={{ marginTop: 0 }}>We work with {PARTNER_TYPES.charAt(0).toLowerCase() + PARTNER_TYPES.slice(1)}</p>
            </div>
          </div>
          <ul className="e-rows">
            {COLLABORATE.map(([title, text, subject]) => (
              <li key={title} className="rv">
                <h3 className="e-h3">{title}</h3>
                <div>
                  <p>{text}</p>
                  <a className="e-more" href={mailto(subject)}>Talk to us <Arrow /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="e-sec flush" id="support">
        <div className="e-wrap e-media">
          <div className="e-img rv">
            <img
              src={px(30677598, 1200)}
              srcSet={srcSet(30677598)}
              sizes="(max-width: 860px) 100vw, 50vw"
              alt="Two people shaking hands at a meeting"
              loading="lazy"
            />
          </div>
          <div className="txt rv d1">
            <span className="e-label">For funders, sponsors and donors</span>
            <h2 className="e-h2">Support our work.</h2>
            <p>
              We welcome financial and non-financial support that helps young people start and grow in agriculture.
            </p>
            <p><a className="e-btn primary" href={mailto("Supporting EYFA")}>Offer your support</a></p>
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">What helps most</span>
            <h2 className="e-h2 rv d1">Every contribution puts a young farmer closer to a harvest.</h2>
          </div>
          <ul className="e-list rv">
            {SUPPORT_NEEDS.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
