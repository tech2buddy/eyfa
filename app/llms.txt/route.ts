import { BENEFICIARIES, EYFA, FOCUS_AREAS, MISSION, OBJECTIVES, OVERVIEW, PILLARS, PROFILE_FACTS, SLOGAN, SOCIAL, VISION } from "@/lib/eyfa";
import { PROGRAMME, closesAtDate, formatDate } from "@/lib/config";
import { ABOUT, EMAIL_APPLY, OBJECTIVES as GEYFSP_OBJECTIVES, WHO_CAN_APPLY } from "@/lib/geyfsp-call";

export const dynamic = "force-static";

const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const pairs = (items: readonly (readonly [string, string])[]) => items.map(([a, b]) => `- **${a}:** ${b}`).join("\n");
const link = (name: string, path: string, about: string) => `- [${name}](${EYFA.url}${path}): ${about}`;

/** /llms.txt: a plain-text summary of the site, built from the same text visitors read. */
export function GET() {
  const text = `# ${EYFA.name} (${EYFA.short})

> ${OVERVIEW[0]}

Website: ${EYFA.url}
Email: ${EYFA.email}
Slogan: ${SLOGAN}
${pairs(SOCIAL.map((s) => [s.name, s.url] as const))}

## Key facts

${pairs(PROFILE_FACTS)}

## Mission

${MISSION}

## Vision

${VISION}

## Objectives

${list(OBJECTIVES)}

## Areas of focus

${pairs(FOCUS_AREAS)}

## How EYFA supports young people

${pairs(PILLARS)}

## Who EYFA serves

${list(BENEFICIARIES)}

## ${PROGRAMME.name} (${PROGRAMME.short}) ${PROGRAMME.year}

${ABOUT[0]}

${ABOUT[1]}

${ABOUT[2]}

- **Call:** ${PROGRAMME.round}
- **Closing date:** ${formatDate(closesAtDate())}
- **Cost to apply:** Free
- **How to apply:** Online at ${EYFA.url}/geyfsp/apply, or by email to ${EMAIL_APPLY.to}

### Who can apply

${list(WHO_CAN_APPLY)}

### Programme objectives

${pairs(GEYFSP_OBJECTIVES)}

## Pages

${[
  link("Home", "/", "Who EYFA is and what it does"),
  link("About Us", "/about", "Mission, vision, objectives, areas of focus and partnerships"),
  link("Call for Applications", "/calls", "Open and closed calls"),
  link("Get Involved", "/get-involved", "Ways to support EYFA"),
  link("Donate", "/get-involved/donate", "Pledge money, goods or services"),
  link("Volunteer", "/get-involved/volunteer", "Offer time, skills and experience"),
  link("Partner", "/get-involved/partner", "Send a partnership enquiry"),
  link("Sponsor", "/get-involved/sponsor", "Send a sponsorship enquiry"),
  link("Contact", "/contact", "How to reach EYFA"),
  link(`${PROGRAMME.short} ${PROGRAMME.year}`, "/geyfsp", "The programme, who can apply and how"),
  link("Apply online", "/geyfsp/apply", "The online application form"),
  link("Track your application", "/geyfsp/track", "Check an application's status"),
].join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
