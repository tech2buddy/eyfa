import { PROGRAMME, applicationStatus, closesAtDate, formatDate } from "@/lib/config";

/**
 * Apple-style ribbon above the header while GEYFSP applications are open: one quiet centred line on light grey,
 * with a single link. Two messages (the client's wording) take turns with a soft fade, so the programme is still
 * advertised with movement but without a busy ticker. Pauses on hover; people who ask for less motion see the
 * first message only. Pure CSS, no script.
 */
export function TopBar() {
  if (applicationStatus(new Date()) !== "open") return null;
  const closes = formatDate(closesAtDate());
  return (
    <div className="rb" role="region" aria-label="GEYFSP applications">
      <div className="rb-stage">
        {/* GEYFSP pages have their own look: plain links load them fresh */}
        <p className="rb-msg">
          Apply for the {PROGRAMME.year} EYFA-partnered Agricultural Programme.{" "}
          <a href="/geyfsp">Learn more <span aria-hidden="true">›</span></a>
        </p>
        <p className="rb-msg">
          <span className="y-hide-sm">
            Gauteng Emerging Young Farmers Support Programme ({PROGRAMME.short}), {PROGRAMME.year}. Applications close {closes}.
          </span>
          <span className="y-show-sm">{PROGRAMME.short} {PROGRAMME.year} closes <span className="rb-date">{closes}</span>.</span>{" "}
          <a href="/geyfsp/apply">Apply now <span aria-hidden="true">›</span></a>
        </p>
      </div>
    </div>
  );
}
