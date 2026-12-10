import Link from "next/link";
import { EYFA, SLOGAN, SOCIAL } from "@/lib/eyfa";
import { FooterCol } from "./FooterCol";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="e-ftr">
      <div className="e-wrap">
        <div className="e-ftr-top">
          <div className="e-ftr-brand">
            <div className="e-ftr-lockup">
              <img src="/brand/eyfa-mark.png" alt="" width={360} height={151} loading="lazy" />
              <span>{EYFA.name}</span>
            </div>
            <p>A registered non-profit organisation that empowers and supports young people interested in “everything” agriculture.</p>
            <p className="e-ftr-tag">{SLOGAN}</p>
            <div className="e-social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener" aria-label={`${EYFA.short} on ${s.name} (opens in a new tab)`}>
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>
          <div className="e-ftr-cols">
            <FooterCol title="Organisation">
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/calls">Call for Applications</Link>
              <Link href="/contact">Contact</Link>
            </FooterCol>
            <FooterCol title="Get Involved">
              <Link href="/get-involved/donate">Donate</Link>
              <Link href="/get-involved/volunteer">Volunteer</Link>
              <Link href="/get-involved/partner">Partner</Link>
              <Link href="/get-involved/sponsor">Sponsor</Link>
            </FooterCol>
            <FooterCol title="GEYFSP 2027">
              <a href="/geyfsp">The programme</a>
              <a href="/geyfsp/apply">Apply</a>
              <a href="/geyfsp/track">Track your application</a>
            </FooterCol>
            <FooterCol title="Contact">
              <a href={`mailto:${EYFA.email}`}>{EYFA.email}</a>
              <span>{EYFA.area}</span>
              <a href="https://bakwenagroup.co.za">Partner: Bakwena Group</a>
            </FooterCol>
          </div>
        </div>
        <div className="e-ftr-bot">
          <span>© {year} {EYFA.name}. A registered non-profit organisation.</span>
          <span className="e-ftr-legal">
            Personal information is processed in line with POPIA. <a href="/geyfsp/privacy">Privacy notice</a> ·{" "}
            <a href="/geyfsp/terms">Programme terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
