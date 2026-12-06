import type { Metadata } from "next";
import Link from "next/link";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { SECTORS, SUPPORT_AREAS, px, srcSet } from "@/lib/eyfa";
import { Arrow } from "@/components/eyfa/Arrow";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "EYFA's programmes and focus areas: crops, poultry and livestock, with training, entrepreneurship, access to resources and sustainable farming. Includes GEYFSP 2027.",
};

export default function Programmes() {
  return (
    <>
      <section className="e-phero">
        <div className="e-wrap">
          <span className="e-label rv">Programmes</span>
          <h1 className="e-h1 rv d1">From a first harvest to a growing business.</h1>
          <p className="e-lead rv d2">
            Our programmes cover the whole journey: what young people farm, and the skills, support and connections
            that turn it into a living.
          </p>
        </div>
      </section>

      <section className="e-band" aria-labelledby="geyfsp-title">
        <div className="e-band-in">
          <div className="copy">
            <span className="e-label">Current programme · closes {formatDate(closesAtDate())}</span>
            <h2 id="geyfsp-title" className="e-h2">Gauteng Emerging Young Farmers Support Programme</h2>
            <p>
              GEYFSP {PROGRAMME.year} gives young farmers training, mentorship and
              layer chicks to start an egg business. Run by EYFA with Bakwena Poultry and Livestock Farming.
            </p>
            <div className="facts">
              <div><b>Free</b><span>to apply</span></div>
              <div><b>{PROGRAMME.maxAge}</b><span>and younger</span></div>
              <div><b>Layers</b><span>egg production</span></div>
            </div>
            <div className="e-actions">
              <a href="/geyfsp/apply" className="e-btn primary">Apply now</a>
              <a href="/geyfsp" className="e-more on-dark">Full programme details <Arrow /></a>
            </div>
          </div>
          <div className="media">
            <img
              src={px(4530413, 1400)}
              srcSet={srcSet(4530413)}
              sizes="(max-width: 1000px) 100vw, 50vw"
              alt="Young chicks under a warm brooder lamp"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="e-sec" id="focus">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">What you can farm</span>
            <h2 className="e-h2 rv d1">Three sectors to grow in.</h2>
          </div>
          <div className="e-trio">
            {SECTORS.map((s, i) => (
              <figure key={s.title} className={`rv${i ? ` d${Math.min(i, 2)}` : ""}`}>
                <div className="e-img">
                  <img
                    src={px(s.photo, 900)}
                    srcSet={srcSet(s.photo)}
                    sizes="(max-width: 860px) 100vw, 32vw"
                    alt={s.alt}
                    style={{ objectPosition: s.pos }}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <h3 className="e-h3">{s.title}</h3>
                  <p>{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">How we help</span>
            <h2 className="e-h2 rv d1">Support that goes beyond the farm.</h2>
          </div>
          <ol className="e-rows numbered">
            {SUPPORT_AREAS.map(([title, text]) => (
              <li key={title} className="rv">
                <h3 className="e-h3">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap e-media rev">
          <div className="e-img rv">
            <img
              src={px(8761332, 1200)}
              srcSet={srcSet(8761332)}
              sizes="(max-width: 860px) 100vw, 50vw"
              alt="A presenter leading a business training session"
              loading="lazy"
            />
          </div>
          <div className="txt rv d1">
            <span className="e-label">What’s next</span>
            <h2 className="e-h2">More programmes as partners join.</h2>
            <p>
              Every programme is built with partners who bring expertise, resources or opportunities. As more come on
              board, new programmes in crops, livestock, skills and enterprise will be announced here.
            </p>
            <p><Link href="/get-involved#partner" className="e-more">Partner with us <Arrow /></Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
