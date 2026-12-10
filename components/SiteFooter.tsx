import Link from "next/link";
import { PROGRAMME } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <div className="wordmark"><b style={{ color: "var(--text)" }}>GEYFSP <span>2027</span></b></div>
            <p>
              The {PROGRAMME.name} is a partnership between {PROGRAMME.partners[0]} and the{" "}
              {PROGRAMME.partners[1]}, based in the City of Ekurhuleni, Gauteng.
            </p>
          </div>
          <div className="ftr-links">
            <div>
              <span className="mono">Programme</span>
              <Link href="/geyfsp#about">About the programme</Link>
              <Link href="/geyfsp#who-can-apply">Who can apply</Link>
              <Link href="/geyfsp#how-to-apply">How to apply</Link>
              <Link href="/geyfsp/apply">Apply</Link>
              <Link href="/geyfsp/track">Track application</Link>
            </div>
            <div>
              <span className="mono">Contact</span>
              <a href={`mailto:${PROGRAMME.contactEmail}`}>{PROGRAMME.contactEmail}</a>
              <Link href="/" aria-label="Ekurhuleni Youth Farmers Association"><span className="lg">Ekurhuleni Youth Farmers Association</span><span className="sm">EYFA website</span></Link>
              <a href="https://bakwenagroup.co.za">Bakwena Group</a>
            </div>
          </div>
        </div>
        <div className="ftr-bot">
          <span>© {PROGRAMME.year} {PROGRAMME.short}. All rights reserved.</span>
          <span>
            Personal information is processed in line with POPIA. <Link href="/geyfsp/privacy">Privacy notice</Link> ·{" "}
            <Link href="/geyfsp/terms">Programme terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
