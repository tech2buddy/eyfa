import Link from "next/link";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { BENEFICIARIES, EYFA, SECTORS, SUPPORT_NEEDS, px, srcSet } from "@/lib/eyfa";
import { Gallery, type GalleryItem } from "@/components/eyfa/Gallery";
import { NeedIcon } from "@/components/eyfa/NeedIcons";

/**
 * EYFA home, laid out the way Apple presents its own causes (Environment, Racial Equity and Justice, Education):
 * one large idea per section, short plain sentences, photography in rounded frames, soft grey tiles,
 * swipeable story cards, and a single clear action. Every photo on the site is used once.
 */

const WHAT_WE_DO: GalleryItem[] = [
  {
    kicker: "Learn",
    title: "Skills to start with.",
    text: "Agricultural knowledge, practical training and real exposure to farming, so young people start with the skills to succeed.",
    photo: "eyfa-soil",
    alt: "A gloved hand holding a fistful of rich dark soil above a vegetable bed",
    pos: "50% 45%",
  },
  {
    kicker: "Grow",
    title: "Mentors who’ve done it.",
    text: "Guidance from farmers, agricultural practitioners and professionals who have built farms of their own.",
    photo: "eyfa-chicks-feed",
    alt: "Young chicks eating feed from a farmer’s open hand",
    pos: "50% 55%",
  },
  {
    kicker: "Earn",
    title: "A business of their own.",
    text: "Support to build agricultural businesses, with links to resources, partners and markets.",
    photo: "eyfa-egg-trays",
    alt: "A worker in gloves stacking trays of fresh brown eggs beside the hens that laid them",
    pos: "35% 50%",
  },
];

const JOURNEY = [
  ["Apply online", "Free, and takes about 20 minutes."],
  ["Training", "Poultry care, biosecurity and farm business."],
  ["Mentorship", "Guidance from the programme partners."],
  ["Chicks delivered", "Your flock of layers arrives."],
] as const;

const Chevron = () => <span aria-hidden="true">›</span>;

export default function Home() {
  const closes = formatDate(closesAtDate());
  return (
    <>
      {/* ── Hero: one sentence, one action, one photograph ── */}
      <section className="y-hero">
        <div className="e-wrap y-hero-copy">
          <p className="y-eyebrow rv">Ekurhuleni Youth Farmers Association</p>
          <h1 className="rv d1">Empowering youth.<br />Growing agriculture.</h1>
          <p className="y-hero-sub rv d2">
            We help young people in Ekurhuleni start and grow in farming, with training, mentorship and real
            opportunities.
          </p>
          <div className="y-actions center rv d2">
            <a href="/geyfsp/apply" className="y-pill lg">Apply to GEYFSP {PROGRAMME.year}</a>
            <Link href="/get-involved#partner" className="y-link lg">Partner with us<Chevron /></Link>
          </div>
        </div>
        <div className="y-hero-media rv d3">
          <img
            src={px(36718185, 1600)}
            srcSet={srcSet(36718185)}
            sizes="(max-width: 734px) 100vw, min(1440px, 94vw)"
            alt="Green farmland and grassy hills under a wide, cloudy sky"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* ── Statement ── */}
      <section className="y-statement" aria-label="Our purpose">
        <p className="e-wrap rv">
          Farming can be a future. <span>We open the way for young people, from a first lesson to a business of their own.</span>
        </p>
      </section>

      {/* ── What we do ── */}
      <section className="y-sec" aria-labelledby="do-title">
        <div className="e-wrap y-head">
          <h2 id="do-title" className="rv">Learn. Grow. Earn.</h2>
          <p className="rv d1">Three ways EYFA helps a young person build a life in agriculture.</p>
        </div>
        <Gallery items={WHAT_WE_DO} label="What EYFA does" />
      </section>

      {/* ── At a glance ── */}
      <section className="y-sec tight" aria-label="EYFA at a glance">
        <ul className="e-wrap y-stats">
          <li className="rv"><b>Free</b><span>to apply to GEYFSP {PROGRAMME.year}</span></li>
          <li className="rv d1"><b>18–{PROGRAMME.maxAge}</b><span>the age range we serve</span></li>
          <li className="rv d2"><b>3</b><span>sectors: crops, poultry and livestock</span></li>
          <li className="rv d3"><b>NPO</b><span>a registered non-profit organisation{EYFA.npoNumber ? `, ${EYFA.npoNumber}` : ""}</span></li>
        </ul>
      </section>

      {/* ── Current programme ── */}
      <section className="y-sec" aria-labelledby="programme-title">
        <div className="e-wrap">
          <div className="y-tile dark y-programme">
            <div className="y-programme-copy">
              <p className="y-badge rv">Applications close {closes}</p>
              <h2 id="programme-title" className="rv d1">Start your own egg business.</h2>
              <p className="rv d2">
                The {PROGRAMME.name} gives young farmers aged 18 to {PROGRAMME.maxAge} training, mentorship and layer
                chicks. Run by EYFA with Bakwena Poultry and Livestock Farming. Places are limited.
              </p>
              <div className="y-actions rv d2">
                <a href="/geyfsp/apply" className="y-pill lg white">Apply now</a>
                <a href="/geyfsp" className="y-link lg light">About the programme<Chevron /></a>
              </div>
            </div>
            <div className="y-programme-photo rv d1">
              <img
                src={px("eyfa-layer-house", 1024)}
                srcSet={srcSet("eyfa-layer-house")}
                sizes="(max-width: 1068px) 90vw, 560px"
                alt="Rows of laying hens in a layer house, with a tray of fresh brown eggs in front"
                loading="lazy"
              />
            </div>
            <ol className="y-steps" aria-label="How the programme works">
              {JOURNEY.map(([t, d], i) => (
                <li key={t} className="rv">
                  <span>{i + 1}</span>
                  <b>{t}</b>
                  <small>{d}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Sectors ── */}
      <section className="y-sec" aria-labelledby="sectors-title">
        <div className="e-wrap">
          <div className="y-head row">
            <div>
              <h2 id="sectors-title" className="rv">Crops, poultry and livestock.</h2>
              <p className="rv d1">Where young farmers in Ekurhuleni find their start.</p>
            </div>
            <Link href="/programmes#focus" className="y-link rv d2">All programmes<Chevron /></Link>
          </div>
          <div className="y-trio">
            {SECTORS.map((s, i) => (
              <article key={s.title} className={`y-ptile rv${i ? ` d${i}` : ""}`}>
                <img src={px(s.photo, 1024)} srcSet={srcSet(s.photo)} sizes="(max-width: 734px) 100vw, 33vw" alt={s.alt} style={{ objectPosition: s.pos }} loading="lazy" />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section className="y-sec" aria-labelledby="partners-title">
        <div className="e-wrap">
          <div className="y-tile y-split">
            <div className="y-split-copy">
              <p className="y-eyebrow rv">Partnerships</p>
              <h2 id="partners-title" className="rv d1">Stronger with partners.</h2>
              <p className="rv d2">
                We work with government, agricultural institutions, commercial farmers, companies, funders and community
                organisations, in partnerships that are purposeful, transparent and of measurable benefit.
              </p>
              <div className="y-partner rv d2">
                <img src="/brand/bakwena-lockup.png" alt="Bakwena Group" width={542} height={346} loading="lazy" />
                <p><b>Bakwena Poultry and Livestock Farming</b> leads GEYFSP’s training and biosecurity, and supports young farmers on the farm.</p>
              </div>
              <div className="y-actions rv d2">
                <Link href="/get-involved#partner" className="y-pill lg">Become a partner</Link>
                <a href={`mailto:${EYFA.email}?subject=${encodeURIComponent("Partnership enquiry")}`} className="y-link lg">Email us<Chevron /></a>
              </div>
            </div>
            <div className="y-split-photo rv d1">
              <img src={px(30677598, 1024)} srcSet={srcSet(30677598)} sizes="(max-width: 1068px) 90vw, 50vw" alt="Two people shaking hands across a meeting table" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Where support goes ── */}
      <section className="y-sec" aria-labelledby="support-title">
        <div className="e-wrap">
          <div className="y-head">
            <h2 id="support-title" className="rv">Where support goes.</h2>
            <p className="rv d1">Financial and in-kind support both put a young farmer closer to a first harvest.</p>
          </div>
          <ul className="y-bento">
            {SUPPORT_NEEDS.map((n, i) => (
              <li key={n} className="rv"><NeedIcon index={i} /><span>{n}</span></li>
            ))}
            <li className="y-bento-cta rv">
              <NeedIcon index={SUPPORT_NEEDS.length} />
              <b>Can you help with any of these?</b>
              <Link href="/get-involved#support" className="y-pill white">Offer support</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Who we serve ── */}
      <section className="y-sec" aria-labelledby="serve-title">
        <div className="e-wrap y-split bare">
          <div className="y-split-photo rv">
            <img src={px(31182328, 1024)} srcSet={srcSet(31182328)} sizes="(max-width: 1068px) 90vw, 50vw" alt="Farmers working the land together under a blue sky" loading="lazy" />
          </div>
          <div className="y-split-copy">
            <p className="y-eyebrow rv">Who we serve</p>
            <h2 id="serve-title" className="rv d1">Young people ready to grow.</h2>
            <ul className="y-ticks rv d2">
              {BENEFICIARIES.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <Link href="/get-involved#join" className="y-link lg rv d2">Get involved as a young person<Chevron /></Link>
          </div>
        </div>
      </section>

      {/* ── Closing ask ── */}
      <section className="y-close" aria-labelledby="close-title">
        <div className="e-wrap">
          <h2 id="close-title" className="rv">Help a young farmer start.</h2>
          <p className="rv d1">Apply to GEYFSP {PROGRAMME.year} before {closes}, or partner with EYFA to grow the next generation of farmers.</p>
          <div className="y-actions center rv d2">
            <a href="/geyfsp/apply" className="y-pill lg">Apply now</a>
            <Link href="/get-involved" className="y-link lg">Get involved<Chevron /></Link>
          </div>
          <p className="y-fine rv d2">
            Registered non-profit{EYFA.npoNumber ? ` · NPO ${EYFA.npoNumber}` : ""} · GEYFSP is delivered with Bakwena
            Poultry and Livestock Farming · Personal information is handled in line with POPIA.{" "}
            <a href="/geyfsp/privacy">Privacy notice</a>
          </p>
        </div>
      </section>
    </>
  );
}
