import Link from "next/link";
import { EYFA } from "@/lib/eyfa";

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
            <p>A registered non-profit organisation empowering young people in Ekurhuleni through agriculture.</p>
            <p className="e-ftr-tag">{EYFA.tagline.join(" ")}</p>
          </div>
          <div className="e-ftr-cols">
            <div>
              <h2>Organisation</h2>
              <Link href="/about">About EYFA</Link>
              <Link href="/programmes">Programmes</Link>
              <Link href="/get-involved">Get involved</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h2>GEYFSP 2027</h2>
              <a href="/geyfsp">The programme</a>
              <a href="/geyfsp/apply">Apply</a>
              <a href="/geyfsp/track">Track your application</a>
            </div>
            <div>
              <h2>Contact</h2>
              <a href={`mailto:${EYFA.email}`}>{EYFA.email}</a>
              <span>{EYFA.area}</span>
              <a href="https://bakwenagroup.co.za">Partner: Bakwena Group</a>
            </div>
          </div>
        </div>
        <div className="e-ftr-bot">
          <span>© {year} {EYFA.name}. A registered non-profit organisation.</span>
          <span>
            Personal information is processed in line with POPIA. <a href="/geyfsp/privacy">Privacy notice</a> ·{" "}
            <a href="/geyfsp/terms">Programme terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
