import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ReadMore } from "@/components/eyfa/ReadMore";
import {
  ABOUT_LINE,
  EYFA,
  FOCUS_AREAS,
  MISSION,
  OBJECTIVES,
  OVERVIEW,
  PARTNERSHIPS_TEXT,
  PROFILE_FACTS,
  SLOGAN,
  VISION,
  px,
  srcSet,
} from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";
import { Arrow } from "@/components/eyfa/Arrow";

const DESCRIPTION = 
  "About the Ekurhuleni Youth Farmers Association (EYFA), a registered non-profit in Gauteng: our mission, vision, objectives, key areas of focus and partnerships.";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About Us: Vision, Mission and Objectives",
  description: DESCRIPTION,
});

/** Short labels for the six objectives, so each card can be scanned. The objectives themselves are the client's words. */
const OBJECTIVE_LABELS = [
  "Youth participation",
  "Entrepreneurship and livelihoods",
  "Access to resources",
  "Food security",
  "Strategic partnerships",
  "Inclusivity and equity",
] as const;

/**
 * About Us, in the order the client set out in the website review (December 2026):
 * About EYFA, Leadership Team, Our Slogan, Our Mission, Our Vision, Our Objectives, Our Key Areas of Focus and
 * Our Partnerships. All text comes from the revised organisational profile, word for word.
 */
export default function About() {
  return (
    <>
      <JsonLd graph={pageGraph({ type: "AboutPage", description: DESCRIPTION, trail: [["About Us", "/about"]] })} />
      <section className="e-phero" id="about-eyfa">
        <div className="e-wrap">
          <span className="e-label rv">About EYFA</span>
          <h1 className="e-h1 ab-h1 rv d1">{ABOUT_LINE}</h1>
        </div>
      </section>
      <div className="e-wide-img rv">
        <img
          src={px(31472079, 2000)}
          srcSet={srcSet(31472079)}
          sizes="96vw"
          alt="A group of farmers working a field together"
          fetchPriority="high"
        />
      </div>

      <section className="e-sec">
        <div className="e-wrap ab-overview">
          <div className="ab-overview-copy rv">
            <span className="e-label">Organisational overview</span>
            <ReadMore height={200}>
              {OVERVIEW.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </ReadMore>
          </div>
          <dl className="ab-facts rv d1">
            {PROFILE_FACTS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
            {EYFA.npoNumber ? <div><dt>NPO number</dt><dd>{EYFA.npoNumber}</dd></div> : null}
          </dl>
        </div>
      </section>

      <section className="e-sec flush" id="leadership" aria-labelledby="leadership-title">
        <div className="e-wrap">
          <div className="ab-head">
            <span className="e-label rv">Leadership Team</span>
            <h2 id="leadership-title" className="e-h2 rv d1">Leadership Team</h2>
          </div>
          {/* Left blank on the client's instruction until the names and photos arrive. */}
          <div className="ab-blank rv" aria-hidden="true" />
        </div>
      </section>

      <section className="ab-slogan" id="slogan" aria-labelledby="slogan-title">
        <div className="e-wrap">
          <h2 id="slogan-title" className="e-label rv">Our Slogan</h2>
          <p className="rv d1">{SLOGAN}</p>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap e-vm">
          <div className="rv" id="mission">
            <h2 className="e-label">Our Mission</h2>
            <p>{MISSION}</p>
          </div>
          <div className="rv d1" id="vision">
            <h2 className="e-label">Our Vision</h2>
            <p>{VISION}</p>
          </div>
        </div>
      </section>

      <section className="ab-objectives" id="objectives" aria-labelledby="objectives-title">
        <div className="e-wrap">
          <div className="ab-head">
            <span className="e-label rv">What we set out to do</span>
            <h2 id="objectives-title" className="e-h2 rv d1">Our Objectives</h2>
          </div>
          <ReadMore height={560}>
          <ol className="ab-obj-grid">
            {OBJECTIVES.map((text, i) => (
              <li key={i} className={`ab-obj rv${i % 3 ? ` d${i % 3}` : ""}`}>
                <span className="ab-obj-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{OBJECTIVE_LABELS[i]}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          </ReadMore>
        </div>
      </section>

      <section className="e-sec" id="focus" aria-labelledby="focus-title">
        <div className="e-wrap">
          <div className="ab-head">
            <span className="e-label rv">Programmes and areas of focus</span>
            <h2 id="focus-title" className="e-h2 rv d1">Our Key Areas of Focus</h2>
          </div>
          <ReadMore height={520}>
          <ul className="ab-focus">
            {FOCUS_AREAS.map(([title, text], i) => (
              <li key={title} className={`rv${i % 2 ? " d1" : ""}`}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
            <li className="ab-focus-wide rv">
              <h3>Partnerships and Collaboration</h3>
              {PARTNERSHIPS_TEXT.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </li>
          </ul>
          </ReadMore>
        </div>
      </section>

      <section className="e-sec flush" id="partnerships" aria-labelledby="partnerships-title">
        <div className="e-wrap">
          <div className="ab-head">
            <span className="e-label rv">Working together</span>
            <h2 id="partnerships-title" className="e-h2 rv d1">Our Partnerships</h2>
          </div>
          <div className="ab-partners">
            <a className="ab-partner rv" href="https://bakwenagroup.co.za">
              <span className="ab-partner-logo">
                <img src="/brand/bakwena-lockup.png" alt="Bakwena Poultry and Livestock Farming" width={542} height={346} loading="lazy" />
              </span>
              <b>Bakwena Poultry and Livestock Farming</b>
              <span className="e-more">Visit Bakwena Group <Arrow /></span>
            </a>
            {/* GEYFSP pages have their own look: a plain link loads them fresh */}
            <a className="ab-partner rv d1" href="/geyfsp">
              <span className="ab-partner-logo ab-geyfsp-logo">
                <img src="/brand/geyfsp-icon.svg" alt="" width={64} height={64} loading="lazy" />
                <span><b>GEYFSP</b> {PROGRAMME.year}</span>
              </span>
              <b>{PROGRAMME.name}, {PROGRAMME.year}</b>
              <span className="e-more">About the programme <Arrow /></span>
            </a>
          </div>
        </div>
      </section>

      <section className="e-sec line">
        <div className="e-wrap e-two">
          <span className="e-label rv">Governance and accountability</span>
          <ReadMore height={200} className="rv d1 ab-prose">
            <p>
              EYFA recognises the importance of responsible leadership, transparency and accountability. The
              organisation’s governance and management arrangements should be guided by its approved constitution,
              applicable laws and the requirements that apply to registered non-profit organisations.
            </p>
            <p>
              The association’s leadership and authorised office-bearers are responsible for providing strategic
              direction, overseeing programmes, safeguarding organisational resources, maintaining appropriate records
              and reporting to relevant stakeholders.
            </p>
          </ReadMore>
        </div>
      </section>

      <section className="e-sec line">
        <div className="e-wrap e-two">
          <span className="e-label rv">Organisational commitment</span>
          <div className="rv d1 ab-prose">
            <ReadMore height={200}>
            <p>
              Ekurhuleni Youth Farmers Association is committed to promoting an environment in which young people can
              become active participants in agriculture, as learners, producers, entrepreneurs and future contributors
              to the sector. EYFA believes that supporting youth in agriculture can strengthen communities, expand
              economic participation and contribute to a more resilient food system.
            </p>
            </ReadMore>
            <div className="e-actions" style={{ marginTop: 16 }}>
              <Link href="/get-involved/donate" className="e-btn primary">Donate Now and Make an Impact</Link>
              <Link href="/get-involved" className="e-more">Get Involved <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
