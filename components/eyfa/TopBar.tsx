import { PROGRAMME, applicationStatus, closesAtDate } from "@/lib/config";
import { DaysLeft } from "@/components/Client";

/** A one-line ribbon above the header while applications are open, in the manner of Apple's promo ribbon. */
export function TopBar() {
  if (applicationStatus(new Date()) !== "open") return null;
  return (
    <div className="y-ribbon">
      <p className="e-wrap">
        <span className="y-hide-sm">GEYFSP {PROGRAMME.year} applications are open, </span>
        <span className="y-show-sm">GEYFSP {PROGRAMME.year} is open, </span>
        <DaysLeft closesAtIso={closesAtDate().toISOString()} />.{" "}
        <a href="/geyfsp/apply">Apply now <span aria-hidden="true">›</span></a>
      </p>
    </div>
  );
}
