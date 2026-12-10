import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ORGANIZATION, WEBSITE, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PROGRAMME } from "@/lib/config";
import {
  ABOUT_LINE,
  BENEFICIARIES,
  FOCUS_AREAS,
  IMPACT,
  IMPACT_NOTE,
  MISSION,
  OBJECTIVES,
  OVERVIEW,
  PILLARS,
  PROFILE_FACTS,
  SUPPORT_NEEDS,
  VISION,
  WHY_PARTNER,
  px,
  srcSet,
} from "@/lib/eyfa";
import { LineIcon } from "@/components/eyfa/LineIcons";
import { ObjectiveList } from "@/components/eyfa/ObjectiveList";
import { ReadMore } from "@/components/eyfa/ReadMore";
import { NeedIcon } from "@/components/eyfa/NeedIcons";
import { HeroSlides, type Slide } from "@/components/eyfa/HeroSlides";

const DESCRIPTION = 
  "EYFA is a registered non-profit helping young people in Ekurhuleni, Gauteng into farming through training, mentorship, enterprise support and opportunities.";

export const metadata: Metadata = pageMeta({
  path: "/",
  description: DESCRIPTION,
});

/**
 * EYFA home, laid out the way Apple presents its own causes (Environment, Racial Equity and Justice, Education):
 * one large idea per section, short plain sentences, photography in rounded frames, soft grey tiles,
 * and a single clear action. Every photo on the site is used once.
 */

/** Home hero slideshow (Pexels; credits in PHOTO-CREDITS.md). */
const HERO: Slide[] = [
  { photo: 29091325, alt: "A young farmer in a greenhouse holding a ripe melon among the vines", pos: "50% 40%", posSm: "30% 50%" },
  { photo: 7456786, alt: "A young woman holding a purple cauliflower and fresh lettuce beside rows of crops", pos: "50% 35%", posSm: "45% 35%" },
  { photo: 11588032, alt: "A farmer tending green crops in a wide field under a dramatic sky", pos: "50% 50%", posSm: "50% 50%" },
  { photo: 5028047, alt: "A smiling young woman with a watering can in a greenhouse, with others working behind her", pos: "50% 35%", posSm: "42% 35%" },
  { photo: 13834206, alt: "A farmer carrying stacked crates through green fields", pos: "50% 30%", posSm: "50% 30%" },
];

/** The profile's details, less the two that repeat the name. */
const FACTS = PROFILE_FACTS.filter(([k]) => k !== "Organisation name" && k !== "Abbreviation");
const PILLAR_ICONS = ["book", "spade", "people", "chart", "link"];
const FOCUS_ICONS = ["sprout", "egg", "barn", "cap", "chart", "key", "leaf"];
/** Short headings for the profile's six objectives; the objectives themselves are shown word for word. */
const OBJECTIVE_LABELS = ["Youth participation", "Entrepreneurship and livelihoods", "Access to resources", "Food security and sustainability", "Strategic partnerships", "Inclusivity and equity"];

/** "Potential areas of collaboration include …", the profile's own list, one item per line. */
const COLLAB = ["Training", "Mentorship", "Demonstration projects", "Access to production resources", "Enterprise development", "Market linkages", "Funding support"];

const Chevron = () => <span aria-hidden="true">›</span>;

export default function Home() {
  return (
    <>
      <JsonLd graph={[ORGANIZATION, WEBSITE]} />
      {/* ── Hero: full-bleed farming photos with the client's slogan over them ── */}
      <section className="hx" aria-labelledby="hero-title">
        <HeroSlides slides={HERO} />
        <div className="hx-shade" aria-hidden="true" />
        <div className="e-wrap hx-copy">
          <p className="hx-eyebrow rv">Ekurhuleni Youth Farmers Association</p>
          <h1 id="hero-title" className="hx-title rv d1">
            Transforming Lives Through Agriculture, <span>Empowering Youth, Building Sustainable Communities</span>
          </h1>
          <p className="hx-sub rv d2">
            We empower young people in Ekurhuleni to participate meaningfully in the agricultural sector by providing
            practical training, mentorship, technical support, and access to farming opportunities.
          </p>
          <div className="hx-actions rv d3">
            <Link href="/get-involved/donate" className="hx-pill">Donate Now and Make an Impact</Link>
            {/* GEYFSP pages have their own look: a plain link loads them fresh */}
            <a href="/geyfsp" className="hx-more">
              Apply for the {PROGRAMME.year} EYFA-partnered Agricultural Programme <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="hm-overview" aria-labelledby="overview-title">
        <div className="e-wrap hm-overview-in">
          <div className="hm-overview-head">
            <p className="y-eyebrow rv">Organisational Overview</p>
            <h2 id="overview-title" className="rv d1">{ABOUT_LINE}</h2>
          </div>
          <div className="hm-overview-body rv d2">
            <ReadMore height={190}>
              {OVERVIEW.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </ReadMore>
            <Link href="/about" className="y-link lg">More about EYFA<Chevron /></Link>
          </div>
        </div>
        <dl className="e-wrap hm-facts">
          {FACTS.map(([k, v], i) => (
            <div key={k} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Vision and mission: a wide photo, then two plain editorial rows ── */}
      <section className="y-sec hm-vm" aria-label="Vision and mission">
        <div className="e-wrap">
          <figure className="hm-vm-photo rv">
            <img src={px(36718185, 1600)} srcSet={srcSet(36718185)} sizes="(max-width: 1068px) 92vw, 980px" alt="Highveld grassland with the Gauteng skyline on the horizon" loading="lazy" />
          </figure>
          <dl className="hm-vm-rows">
            <div className="rv">
              <dt>Vision</dt>
              <dd>{VISION}</dd>
            </div>
            <div className="rv">
              <dt>Mission</dt>
              <dd>{MISSION}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── Youth empowerment approach: the five pillars ── */}
      <section className="y-sec hm-pillars" aria-labelledby="pillars-title">
        <div className="e-wrap">
          <div className="y-head">
            <p className="y-eyebrow rv">Youth Empowerment Approach</p>
            <h2 id="pillars-title" className="rv d1">Five pillars. One pathway.</h2>
            <p className="rv d2">EYFA&rsquo;s approach is based on connecting young people to practical knowledge and opportunities.</p>
          </div>
          <ol className="hm-pillar-row">
            {PILLARS.map(([title, text], i) => (
              <li key={title} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
                <span className="hm-pillar-n">{String(i + 1).padStart(2, "0")}</span>
                <LineIcon name={PILLAR_ICONS[i]} className="hm-pillar-ico" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Programmes and areas of focus ── */}
      <section className="y-sec hm-focus" aria-labelledby="focus-title">
        <div className="e-wrap">
          <div className="y-head row">
            <div>
              <p className="y-eyebrow rv">Programmes and Areas of Focus</p>
              <h2 id="focus-title" className="rv d1">Seven ways into agriculture.</h2>
            </div>
            <Link href="/about#focus" className="y-link rv d2">Our Key Areas of Focus<Chevron /></Link>
          </div>
          <ul className="hm-focus-grid">
            {FOCUS_AREAS.map(([title, text], i) => (
              <li key={title} className={`rv${i % 4 ? ` d${i % 4}` : ""}`}>
                <LineIcon name={FOCUS_ICONS[i]} className="hm-focus-ico" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
            <li className="hm-focus-cta rv d3">
              <h3>Help a young farmer grow.</h3>
              <Link href="/get-involved/donate" className="y-pill white">Donate Now</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Organisational objectives ── */}
      <section className="hm-obj" aria-labelledby="obj-title">
        <div className="e-wrap hm-obj-in">
          <div className="hm-obj-head">
            <p className="y-eyebrow light rv">Organisational Objectives</p>
            <h2 id="obj-title" className="rv d1">What we set out to do.</h2>
            <Link href="/about#objectives" className="y-link light rv d2">Read our objectives in full<Chevron /></Link>
          </div>
          <ObjectiveList items={OBJECTIVES.map((t, i) => [OBJECTIVE_LABELS[i], t] as const)} />
        </div>
      </section>

      {/* ── Who we serve ── */}
      <section className="y-sec" aria-labelledby="serve-title">
        <div className="e-wrap y-split bare">
          <div className="y-split-photo rv">
            <img src={px(6508542, 1024)} srcSet={srcSet(6508542)} sizes="(max-width: 834px) 92vw, 50vw" alt="A young woman with a tablet checking plants in a greenhouse" style={{ objectPosition: "58% 50%" }} loading="lazy" />
          </div>
          <div className="y-split-copy">
            <p className="y-eyebrow rv">Who we serve</p>
            <h2 id="serve-title" className="rv d1">Young people ready to grow.</h2>
            <ReadMore height={190} className="rv d2">
              <ul className="y-ticks">
                {BENEFICIARIES.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </ReadMore>
            <Link href="/get-involved/volunteer" className="y-link lg rv d2">Get involved<Chevron /></Link>
          </div>
        </div>
      </section>

      {/* ── Expected impact ── */}
      <section className="y-sec hm-impact" aria-labelledby="impact-title">
        <div className="e-wrap">
          <div className="y-head">
            <p className="y-eyebrow rv">Community Development and Expected Impact</p>
            <h2 id="impact-title" className="rv d1">Stronger communities, grown locally.</h2>
          </div>
          <ul className="hm-impact-grid">
            {IMPACT.map((t, i) => (
              <li key={t} className={`rv${i % 3 ? ` d${i % 3}` : ""}`}>
                <span className="hm-impact-n">{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
              </li>
            ))}
          </ul>
          <p className="hm-impact-note rv">{IMPACT_NOTE}</p>
        </div>
      </section>

      {/* ── Where support goes ── */}
      <section className="y-sec" aria-labelledby="support-title">
        <div className="e-wrap">
          <div className="y-head">
            <h2 id="support-title" className="rv">Where support goes.</h2>
            <p className="rv d1">Financial and in-kind support both put a young farmer closer to their first harvest.</p>
          </div>
          <ul className="y-bento">
            {SUPPORT_NEEDS.map((n, i) => (
              <li key={n} className="rv"><NeedIcon index={i} /><span>{n}</span></li>
            ))}
            <li className="y-bento-cta rv">
              <NeedIcon index={SUPPORT_NEEDS.length} />
              <b>Can you help with any of these?</b>
              <Link href="/get-involved/donate" className="y-pill white">Donate Now</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Why partner with EYFA ── */}
      <section className="y-sec hm-partner" aria-labelledby="partner-title">
        <div className="e-wrap hm-partner-in">
          <div className="hm-partner-copy">
            <p className="y-eyebrow rv">Partnerships and Collaboration</p>
            <h2 id="partner-title" className="rv d1">Why Partner with EYFA?</h2>
            <ReadMore height={170} className="rv d1">
              {WHY_PARTNER.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </ReadMore>
            <div className="hm-partner-actions rv d2">
              <Link href="/get-involved/partner" className="y-pill">Become a partner</Link>
              <Link href="/get-involved/donate" className="y-link">Donate Now and Make an Impact<Chevron /></Link>
            </div>
          </div>
          <div className="hm-collab rv d1">
            <h3>Potential areas of collaboration</h3>
            <ul>
              {COLLAB.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
