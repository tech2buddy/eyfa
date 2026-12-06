import type { Metadata } from "next";
import Link from "next/link";
import { EYFA, MISSION, OBJECTIVES, VISION, px, srcSet } from "@/lib/eyfa";
import { Arrow } from "@/components/eyfa/Arrow";

export const metadata: Metadata = {
  title: "About",
  description:
    "EYFA is a registered non-profit in Ekurhuleni empowering young people through agricultural education, skills, mentorship, entrepreneurship and access to opportunities.",
};

export default function About() {
  return (
    <>
      <section className="e-phero">
        <div className="e-wrap">
          <span className="e-label rv">About EYFA</span>
          <h1 className="e-h1 rv d1">A platform for young people in agriculture.</h1>
          <p className="e-lead rv d2">
            The {EYFA.name} is a registered non-profit organisation creating pathways for young people to take part
            meaningfully in agriculture: through education, practical skills, mentorship, entrepreneurship support and
            connections to real opportunities.
          </p>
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
        <div className="e-wrap e-two">
          <span className="e-label rv">Why agriculture</span>
          <div className="rv d1" style={{ display: "grid", gap: 24 }}>
            <p className="e-statement">
              Agriculture is food security, economic development, skills and livelihoods.{" "}
              <span className="q">Young people belong at the centre of it.</span>
            </p>
            <p className="e-lead">
              EYFA helps young people build the knowledge, confidence and capacity to farm: to start farming projects,
              grow them, and explore sustainable agri-business opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap e-vm">
          <div className="rv">
            <span className="e-label">Our vision</span>
            <p>{VISION}</p>
          </div>
          <div className="rv d1">
            <span className="e-label">Our mission</span>
            <p>{MISSION}</p>
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">What we set out to do</span>
            <h2 className="e-h2 rv d1">Our objectives.</h2>
          </div>
          <ol className="e-rows numbered">
            {OBJECTIVES.map(([title, text]) => (
              <li key={title} className="rv">
                <h3 className="e-h3">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap e-media">
          <div className="e-img rv">
            <img
              src={px(31182328, 1200)}
              srcSet={srcSet(31182328)}
              sizes="(max-width: 860px) 100vw, 50vw"
              alt="Farmers working the land under a blue sky"
              loading="lazy"
            />
          </div>
          <div className="txt rv d1">
            <span className="e-label">Where we work</span>
            <h2 className="e-h2">Rooted in Ekurhuleni.</h2>
            <p>
              EYFA works with young people in Ekurhuleni and surrounding communities on Gauteng’s East Rand, and
              actively encourages young women and youth from underserved communities to take part.
            </p>
            <p><Link href="/programmes" className="e-more">Our programmes <Arrow /></Link></p>
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap e-two">
          <span className="e-label rv">Governance and accountability</span>
          <div className="rv d1" style={{ display: "grid", gap: 20 }}>
            <h2 className="e-h2">Run responsibly.</h2>
            <p className="e-lead">
              EYFA is guided by its approved constitution, the law and the requirements for registered non-profit
              organisations. Its leadership and office-bearers set strategic direction, oversee programmes, safeguard
              the organisation’s resources, keep proper records and report to stakeholders.
            </p>
            {EYFA.npoNumber ? <p className="e-label">NPO registration number {EYFA.npoNumber}</p> : null}
          </div>
        </div>
      </section>

      <section className="e-sec line">
        <div className="e-wrap">
          <span className="e-label rv" style={{ display: "block", marginBottom: 22 }}>Our commitment</span>
          <p className="e-commit rv d1">
            Young people in agriculture as <b>learners</b>, <b>producers</b>, <b>entrepreneurs</b> and{" "}
            <b>future contributors to the sector</b>.
          </p>
          <div className="e-actions rv d2" style={{ marginTop: 40 }}>
            <Link href="/get-involved" className="e-btn primary">Get involved</Link>
            <Link href="/contact" className="e-more">Contact us <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
