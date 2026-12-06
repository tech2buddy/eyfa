import Link from "next/link";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { BENEFICIARIES, PILLARS, SECTORS, px, srcSet } from "@/lib/eyfa";
import { Arrow } from "@/components/eyfa/Arrow";

export default function Home() {
  const closes = formatDate(closesAtDate());
  return (
    <>
      <section className="e-hero">
        <img
          src={px(36718185, 1920)}
          srcSet={srcSet(36718185)}
          sizes="100vw"
          alt="Green Highveld grassland under a summer sky, with the Gauteng skyline on the horizon"
          fetchPriority="high"
        />
        <div className="e-wrap">
          <h1 className="e-display rv">
            Empowering youth. Growing agriculture.
          </h1>
          <div className="rv d1">
            <p>
              The Ekurhuleni Youth Farmers Association is a registered non-profit opening the way for young people
              into farming and agri-business, through education, practical skills, mentorship and real opportunities.
            </p>
            <div className="e-actions">
              <a href="/geyfsp" className="e-btn white">GEYFSP {PROGRAMME.year} applications</a>
              <Link href="/about" className="e-more on-dark">About EYFA <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap e-two">
          <span className="e-label rv">Who we are</span>
          <div className="rv d1">
            <p className="e-statement">
              Agriculture feeds communities, builds skills and creates livelihoods.{" "}
              <span className="q">EYFA makes sure young people have a real place in it, as learners, producers and entrepreneurs.</span>
            </p>
            <p style={{ marginTop: 28 }}><Link href="/about" className="e-more">Our vision and mission <Arrow /></Link></p>
          </div>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">What young farmers grow with us</span>
            <h2 className="e-h2 rv d1">Crops, poultry and livestock.</h2>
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
                  <h3 className="e-h3">{s.short}</h3>
                  <p>{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="e-after rv"><Link href="/programmes#focus" className="e-more">All our focus areas <Arrow /></Link></p>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">How we work</span>
            <h2 className="e-h2 rv d1">Five pillars, one pathway into agriculture.</h2>
          </div>
          <ol className="e-rows numbered">
            {PILLARS.map(([title, text]) => (
              <li key={title} className="rv">
                <h3 className="e-h3">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="e-band" aria-labelledby="programme-title">
        <div className="e-band-in">
          <div className="copy">
            <span className="e-label">Open now · closes {closes}</span>
            <h2 id="programme-title" className="e-h1">GEYFSP {PROGRAMME.year}</h2>
            <p>
              The {PROGRAMME.name} gives young farmers training, mentorship and
              layer chicks to start an egg business. Run by EYFA with Bakwena Poultry and Livestock Farming.
            </p>
            <div className="facts">
              <div><b>Free</b><span>to apply</span></div>
              <div><b>{PROGRAMME.maxAge}</b><span>and younger</span></div>
              <div><b>Gauteng</b><span>residents</span></div>
            </div>
            <div className="e-actions">
              <a href="/geyfsp/apply" className="e-btn primary">Apply now</a>
              <a href="/geyfsp" className="e-more on-dark">About the programme <Arrow /></a>
            </div>
          </div>
          <div className="media">
            <img
              src={px(4530413, 1400)}
              srcSet={srcSet(4530413)}
              sizes="(max-width: 1000px) 100vw, 50vw"
              alt="Young chicks under a warm brooder lamp"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">Who we serve</span>
            <div className="rv d1" style={{ display: "grid", gap: 18 }}>
              <h2 className="e-h2">For young people ready to grow.</h2>
              <p className="e-lead">
                Young people in Ekurhuleni and surrounding communities who want to enter, take part in or grow within
                agriculture.
              </p>
            </div>
          </div>
          <ul className="e-list rv">
            {BENEFICIARIES.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </section>

      <section className="e-sec flush">
        <div className="e-wrap">
          <div className="e-partner rv">
            <img src="/brand/bakwena-lockup.png" alt="Bakwena Group" width={542} height={346} loading="lazy" />
            <div>
              <span className="e-label">In partnership with</span>
              <h3 className="e-h3" style={{ margin: "6px 0 10px" }}>Bakwena Poultry and Livestock Farming</h3>
              <p>
                A South African poultry and livestock business that leads GEYFSP’s training, sets its biosecurity
                standards and supports young farmers on the farm.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-wrap">
          <div className="e-two e-head">
            <span className="e-label rv">Get involved</span>
            <h2 className="e-h2 rv d1">Grow the next generation of farmers.</h2>
          </div>
          <div className="e-cols rv">
            <div>
              <h3 className="e-h3">Young people</h3>
              <p>Starting out or already farming, tell us what you want to grow.</p>
              <Link href="/get-involved#join" className="e-more">Get started <Arrow /></Link>
            </div>
            <div>
              <h3 className="e-h3">Partners</h3>
              <p>Training, mentorship, resources, markets and funding for young farmers.</p>
              <Link href="/get-involved#partner" className="e-more">Partner with us <Arrow /></Link>
            </div>
            <div>
              <h3 className="e-h3">Supporters</h3>
              <p>Land, equipment, inputs, expertise or funding that helps a young farmer start.</p>
              <Link href="/get-involved#support" className="e-more">Ways to support <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="e-sec line">
        <div className="e-wrap e-close">
          <h2 className="e-h2 rv">GEYFSP {PROGRAMME.year} applications close on {closes}.</h2>
          <div className="e-actions rv d1">
            <a href="/geyfsp#eligibility" className="e-more">Check eligibility <Arrow /></a>
            <a href="/geyfsp/apply" className="e-btn primary">Apply now</a>
          </div>
        </div>
      </section>
    </>
  );
}
