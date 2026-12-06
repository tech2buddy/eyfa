import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Portal } from "@/components/Portal";
import { EligibilityCheck } from "@/components/EligibilityCheck";
import { DaysLeft } from "@/components/Client";
import { SdgGoals } from "@/components/SdgGoals";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { DOCUMENTS, HOUSING_ITEMS } from "@/lib/form-definition";
import { px, srcSet } from "@/lib/photos";

const SUPPORT_JOURNEY = [
  { t: "Training", d: "Poultry care, biosecurity and running a farm business." },
  { t: "Mentorship", d: "Guidance from the programme partners as you grow." },
  { t: "Chicks delivered", d: "Your flock of layers arrives, ready to raise." },
  { t: "Networks", d: "Links to funders, buyers and support programmes." },
];

const CRITERIA = [
  { t: "South African citizen", d: "You need a South African ID." },
  { t: `Aged 18 to ${PROGRAMME.maxAge}`, d: `You must be 18 when you apply and no older than ${PROGRAMME.maxAge} on the closing date. We work it out from your ID number.` },
  { t: "Living in Gauteng", d: "Your chicks will be raised here, so you need to live in the province." },
  { t: "Serious about poultry", d: "You want to keep egg-laying hens, whether you’re just starting or already farming." },
];

function icsFor(closes: Date) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const start = new Date(closes.getTime() - 60 * 60 * 1000);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GEYFSP//EN", "BEGIN:VEVENT",
    "UID:geyfsp-2027-closing@eyfa.co.za", `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(closes)}`,
    "SUMMARY:GEYFSP 2027 applications close",
    "DESCRIPTION:Apply at https://eyfa.co.za/geyfsp/apply",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

export default function Home() {
  const closes = closesAtDate();
  const closesLabel = formatDate(closes);
  const closesShort = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", timeZone: "Africa/Johannesburg" }).format(closes);

  return (
    <>
      <Portal />
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="media">
            <img
              src={px(31560885, 1920)}
              srcSet={srcSet(31560885)}
              sizes="(max-width: 960px) 100vw, 70vw"
              alt="Three brown eggs on a black background"
              fetchPriority="high"
            />
          </div>
          <div className="wrap inner">
            <h1>
              <span className="ln"><span style={{ ["--d" as string]: "0.15s" }}>Start your own egg business.</span></span>
              <span className="ln"><span className="soft" style={{ ["--d" as string]: "0.27s" }}>We’ll back you from day one.</span></span>
            </h1>
            <p className="lede fade-in" style={{ ["--d" as string]: "0.5s" }}>
              Training, mentorship and layer chicks for young farmers in Gauteng. Places are
              limited. It’s free to apply and takes about 20 minutes.
            </p>
            <div className="row fade-in" style={{ ["--d" as string]: "0.65s" }}>
              <Link href="/geyfsp/apply" className="btn primary">Apply now</Link>
              <a href="#eligibility" className="btn ghost">Check eligibility</a>
            </div>
            <dl className="facts-bar fade-in" style={{ ["--d" as string]: "0.8s" }}>
              <div><dt className="mono">Cost to apply</dt><dd>Free</dd></div>
              <div><dt className="mono">Age</dt><dd>18–{PROGRAMME.maxAge}</dd></div>
              <div><dt className="mono">Province</dt><dd>Gauteng</dd></div>
              <div><dt className="mono">Closing date</dt><dd>{closesShort}</dd></div>
            </dl>
          </div>
        </section>

        {/* Overview + at a glance */}
        <section className="sec wrap" id="overview">
          <div className="overview">
            <div className="rv">
              <h2 className="h2">Why this programme exists</h2>
              <p className="statement">
                Plenty of young people want to farm. What stops most of them is getting started:{" "}
                <b>no birds, no training, nobody to ask and nowhere to sell.</b> GEYFSP is a new yearly programme built
                to clear those hurdles.
              </p>
              <p className="body">
                It’s based in the City of Ekurhuleni and run by {PROGRAMME.partners[0]} together with the{" "}
                {PROGRAMME.partners[1]}. The plan is to grow it, round by round, until it reaches young farmers in all
                nine provinces.
              </p>
            </div>
            <aside className="glance rv" aria-labelledby="glance-title">
              <h3 id="glance-title" className="mono">At a glance</h3>
              <dl>
                <div><dt>Programme</dt><dd>{PROGRAMME.name}</dd></div>
                <div><dt>Round</dt><dd>{PROGRAMME.round}, {PROGRAMME.year}</dd></div>
                <div><dt>Support</dt><dd>Layer chicks, training, mentorship and networks</dd></div>
                <div><dt>Who can apply</dt><dd>South African citizens aged 18 to {PROGRAMME.maxAge}, living in Gauteng</dd></div>
                <div><dt>Closing date</dt><dd>{closesLabel}, 23:59</dd></div>
                <div><dt>How to apply</dt><dd>Online, on a phone or a computer</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Benefits */}
        <section className="sec wrap" id="benefits">
          <div className="sec-head">
            <h2 className="h2 rv">What you get</h2>
            <p className="rv">Training and mentorship come first, then your chicks, with support that carries on as your business grows.</p>
          </div>
          <div className="bento">
            <div className="bx3 rv">
              <article className="bx3-card">
                <div className="bx3-img">
                  <img src={px(7781984, 900)} srcSet={srcSet(7781984)} sizes="(max-width:860px) 92vw, 31vw" alt="Hands holding a bowl of chicken feed" loading="lazy" style={{ objectPosition: "50% 45%" }} />
                </div>
                <span className="bx3-k">Learn</span>
                <h3>Training and mentorship</h3>
                <p>How to keep birds healthy, protect them from disease and run your farm like a business, with a mentor to call when you’re unsure.</p>
              </article>
              <article className="bx3-card">
                <div className="bx3-img">
                  <img src={px(35878137, 900)} srcSet={srcSet(35878137)} sizes="(max-width:860px) 92vw, 31vw" alt="Hands holding a day-old chick" loading="lazy" style={{ objectPosition: "50% 50%" }} />
                </div>
                <span className="bx3-k">Raise</span>
                <h3>Layer chicks</h3>
                <p>Your own flock of egg-laying hens to start or grow a small egg business. People buy eggs every week, which makes them a solid place to begin.</p>
              </article>
              <article className="bx3-card">
                <div className="bx3-img">
                  <img src={px(20518741, 900)} srcSet={srcSet(20518741)} sizes="(max-width:860px) 92vw, 31vw" alt="Trays of eggs stacked for sale at a market" loading="lazy" style={{ objectPosition: "50% 60%" }} />
                </div>
                <span className="bx3-k">Grow</span>
                <h3>Networks and markets</h3>
                <p>Introductions to buyers, funders, government support programmes and other farmers who can help your business grow.</p>
              </article>
            </div>

            <div className="journey rv">
              <div className="journey-head">
                <h3>How the support works</h3>
                <p>Here’s what happens once you’re selected.</p>
              </div>
              <ol className="journey-steps">
                {SUPPORT_JOURNEY.map((s, i) => (
                  <li key={s.t}>
                    <span className="dot" aria-hidden="true">{i + 1}</span>
                    <h4>{s.t}</h4>
                    <p>{s.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="sec wrap" id="eligibility">
          <div className="sec-head">
            <h2 className="h2 rv">Can you apply?</h2>
            <p className="rv">You can apply on your own or as a registered business. You need to meet all four of these.</p>
          </div>
          <div className="criteria">
            <ol className="crit-list rv">
              {CRITERIA.map((c, i) => (
                <li key={c.t}>
                  <span className="n">{i + 1}</span>
                  <div><h3>{c.t}</h3><p>{c.d}</p></div>
                </li>
              ))}
            </ol>
            <EligibilityCheck closesAtIso={closes.toISOString()} closesLabel={closesLabel} maxAge={PROGRAMME.maxAge} />
          </div>
        </section>

        {/* Key dates */}
        <section className="sec wrap" id="dates">
          <div className="sec-head">
            <h2 className="h2 rv">Important dates</h2>
            <p className="rv">We’ll confirm the dates after closing day here and by email.</p>
          </div>
          <ol className="dates rv">
            <li className="date now">
              <div className="bar" />
              <span className="when">Now</span>
              <h3>Applications are open</h3>
              <p>Set aside about 20 minutes and have your documents nearby.</p>
            </li>
            <li className="date key">
              <div className="bar" />
              <span className="when">{closesLabel}, 23:59</span>
              <h3>Applications close</h3>
              <p className="left"><DaysLeft closesAtIso={closes.toISOString()} /></p>
              <a className="link" href={icsFor(closes)} download="GEYFSP-2027-closing-date.ics">Add to calendar</a>
            </li>
            <li className="date">
              <div className="bar" />
              <span className="when">Early {PROGRAMME.year}</span>
              <h3>We choose our farmers</h3>
              <p>The team reads every application, and we let everyone know the outcome by email.</p>
            </li>
            <li className="date">
              <div className="bar" />
              <span className="when">{PROGRAMME.year}</span>
              <h3>Your farm gets going</h3>
              <p>Training begins, then chicks are delivered.</p>
            </li>
          </ol>
        </section>

        {/* How to apply */}
        <section className="sec wrap" id="apply-steps">
          <div className="sec-head">
            <h2 className="h2 rv">Apply in three steps</h2>
            <p className="rv">Use your phone or a computer. Most of your answers save as you go, so you can stop and come back later.</p>
          </div>
          <ol className="steps3">
            <li className="step rv"><span className="k">Step 1</span><h3>Check you qualify</h3><p>Go through the four requirements above, or try the quick check. It takes a minute.</p></li>
            <li className="step rv"><span className="k">Step 2</span><h3>Get your documents ready</h3><p>Your CV, a certified copy of your ID, references and proof of address. A PDF or a clear phone photo is fine.</p></li>
            <li className="step rv"><span className="k">Step 3</span><h3>Fill in the form</h3><p>Answer the questions, upload your documents and sign. We’ll email you a reference number straight away.</p></li>
          </ol>
          <div className="center-cta rv">
            <Link href="/geyfsp/apply" className="btn primary">Start your application</Link>
          </div>
        </section>

        {/* Requirements */}
        <section className="sec wrap">
          <div className="sec-head">
            <h2 className="h2 rv">Have these ready</h2>
            <p className="rv">The form asks where your birds will live and what documents you have. Gathering them first makes it much quicker.</p>
          </div>
          <div className="spec">
            <div className="spec-card rv">
              <h3>Housing and equipment</h3>
              <ul>{HOUSING_ITEMS.map((h) => <li key={h.key}>{h.label}</li>)}</ul>
            </div>
            <div className="spec-card rv">
              <h3>Supporting documents</h3>
              <ul>
                {DOCUMENTS.map((d) => (
                  <li key={d.key}>
                    {d.label}
                    {d.note?.includes("businesses") && <small>Businesses</small>}
                    {d.key === "doc_personal_address" && <small>Individuals</small>}
                    {d.key === "doc_disability" && <small>If applicable</small>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Partnership */}
        <section className="sec wrap" id="partners">
          <div className="sec-head">
            <h2 className="h2 rv">Who runs the programme</h2>
            <p className="rv">
              A working poultry business and a youth farmers’ association, building this together for young farmers.
            </p>
          </div>
          <div className="pship rv">
            <div className="pship-logos">
              <img src="/brand/bakwena-lockup.png" alt="Bakwena Group" width={542} height={346} />
              <img src="/brand/eyfa-logo.png" alt="Ekurhuleni Youth Farmers Association" width={760} height={539} />
            </div>
            <div className="pship-cols">
              <article className="partner">
                <span className="role">Poultry and livestock partner</span>
                <h3>Bakwena Poultry and Livestock Farming</h3>
                <p>
                  A South African poultry and livestock business. Bakwena runs the training, sets the biosecurity
                  standards and helps beneficiaries on their farms.
                </p>
                <a className="link" href="https://bakwenagroup.co.za">Visit Bakwena Group</a>
              </article>
              <article className="partner">
                <span className="role">Youth development partner</span>
                <h3>Ekurhuleni Youth Farmers Association</h3>
                <p>
                  A registered non-profit helping young people into agriculture through education, skills, mentorship
                  and opportunities. EYFA brings the programme to the young farmers it was made for.
                </p>
                <Link className="link" href="/">Visit EYFA</Link>
              </article>
            </div>
          </div>
          <h3 className="commit-title rv">What we’re working towards</h3>
          <ul className="commit rv" aria-label="What we are working towards">
            <li><b>Youth-led agriculture</b><span>Young people farming as a real career and business</span></li>
            <li><b>Food security</b><span>More local food for households and communities</span></li>
            <li><b>Job creation</b><span>Youth-owned enterprises that employ others</span></li>
          </ul>
        </section>

        {/* SDGs */}
        <section className="sec wrap">
          <SdgGoals />
        </section>

        {/* FAQ */}
        <section className="sec wrap" id="faq">
          <div className="sec-head center">
            <h2 className="h2 rv">Questions people ask</h2>
          </div>
          <div className="faq rv">
            <details><summary>When do applications close?</summary><p>{closesLabel} at 23:59. We can’t accept late applications, so don’t leave it to the last night.</p></details>
            <details><summary>Can a registered business apply?</summary><p>Yes. Choose “Registered business” in the form and add your registration and tax details. You can also apply on your own without a registered business.</p></details>
            <details><summary>What would I be signing up for?</summary><p>If you’re selected, you agree to attend training, let the team visit and check on the farm, keep records of your production and sales, follow biosecurity rules, and use the birds only for the programme.</p></details>
            <details><summary>I don’t have a computer. Can I still apply?</summary><p>Yes. The form works on a phone and accepts photos of your documents. If you get stuck, email {PROGRAMME.contactEmail} and we’ll help.</p></details>
            <details><summary>Do I have to pay anything?</summary><p>No. The programme is free, and nobody may charge you to apply, to be selected or to receive chicks. Our emails only come from addresses ending in @eyfa.co.za. If anyone asks you for money in the name of {PROGRAMME.short}, don’t pay. Report it to {PROGRAMME.contactEmail}. See the <Link href="/geyfsp/terms">programme terms</Link>.</p></details>
            <details><summary>How do I check on my application?</summary><p>Go to <Link href="/geyfsp/track">Track your application</Link> and enter the reference number from your confirmation email and the email address you applied with. You’ll see where your application is and whether we need a new copy of any document.</p></details>
            <details><summary>I made a mistake. Can I change my application?</summary><p>Not online, but we can help. Email {PROGRAMME.contactEmail} with your reference number and tell us what needs to change.</p></details>
            <details><summary>What happens to my personal information?</summary><p>Only the programme team can see your details and documents, and we use them only to assess your application, as POPIA requires. They’re stored encrypted on servers in Frankfurt, Germany. The <Link href="/geyfsp/privacy">privacy notice</Link> has the details.</p></details>
          </div>
          <p className="faq-more rv">Still wondering about something? Email <a href={`mailto:${PROGRAMME.contactEmail}`}>{PROGRAMME.contactEmail}</a></p>
        </section>

        {/* Closing CTA */}
        <section className="finale">
          <img src={px(4530413, 1920)} srcSet={srcSet(4530413)} sizes="100vw" alt="Young chicks under a warm brooder lamp" loading="lazy" />
          <div className="wrap rv">
            <h2>Your flock could be next.</h2>
            <p>Applications close on {closesLabel} at 23:59. Get your documents together, set aside 20 minutes and apply.</p>
            <p className="free-note">Applying is free. We will never ask you for money.</p>
            <div className="center-cta">
              <Link href="/geyfsp/apply" className="btn primary">Apply now</Link>
              <Link href="/geyfsp/track" className="btn ghost">Track an application</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
