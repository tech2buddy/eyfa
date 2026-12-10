/**
 * The four Get Involved forms the client asked for (website review, December 2026): Donate, Volunteer, Partner and
 * Sponsor. Each is filled in online and emailed straight to EYFA's inbox (info@eyfa.co.za). Shared by the form on
 * the page and the endpoint that checks and sends it, so both always agree on the fields.
 * Donations: until the client supplies a bank account, EYFA replies to each pledge with the banking details.
 */

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "radio" | "checks";
  required?: boolean;
  options?: readonly string[];
  max?: number;
  hint?: string;
  half?: boolean;
  autoComplete?: string;
};

export type InvolveForm = {
  kind: "donate" | "volunteer" | "partner" | "sponsor";
  title: string;
  label: string;
  intro: string;
  submit: string;
  done: string;
  fields: readonly Field[];
};

const contact = (orgRequired: boolean): Field[] => [
  ...(orgRequired
    ? [
        { name: "organisation", label: "Organisation", type: "text", required: true, max: 160, autoComplete: "organization" } as Field,
        { name: "name", label: "Contact person", type: "text", required: true, max: 120, half: true, autoComplete: "name" } as Field,
        { name: "role", label: "Position", type: "text", max: 120, half: true, autoComplete: "organization-title" } as Field,
      ]
    : [{ name: "name", label: "Full name", type: "text", required: true, max: 120, autoComplete: "name" } as Field]),
  { name: "email", label: "Email address", type: "email", required: true, max: 200, half: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", required: true, max: 40, half: true, autoComplete: "tel" },
];

export const COLLABORATION_AREAS = [
  "Training",
  "Mentorship",
  "Demonstration projects",
  "Access to production resources",
  "Enterprise development",
  "Market linkages",
  "Funding support",
] as const;

export const SPONSOR_AREAS = [
  "Agricultural land, demonstration sites and farming infrastructure",
  "Tools, machinery, equipment and protective resources",
  "Seeds, seedlings, fertilisers, feed and other production inputs",
  "Poultry and livestock facilities and related start-up resources",
  "Training, workshops, technical expertise and mentorship",
  "Transport, programme coordination and operational support",
  "Business development, market access and agricultural value-chain opportunities",
  "The Gauteng Emerging Young Farmers Support Programme (GEYFSP), 2027",
] as const;

export const FORMS: Record<InvolveForm["kind"], InvolveForm> = {
  donate: {
    kind: "donate",
    title: "Donate Now and Make an Impact",
    label: "Donate",
    intro:
      "The organisation welcomes appropriate financial and non-financial support that advances its non-profit purpose. Tell us what you would like to give and EYFA will contact you with the details to complete your donation.",
    submit: "Send my donation pledge",
    done: "Thank you for your generosity. EYFA will contact you shortly with the details to complete your donation.",
    fields: [
      ...contact(false),
      { name: "organisation", label: "Organisation (if donating on behalf of one)", type: "text", max: 160, autoComplete: "organization" },
      { name: "giving", label: "How would you like to give?", type: "radio", required: true, options: ["Money", "In-kind (goods or services)", "Both"] },
      { name: "amount", label: "Amount (Rand)", type: "text", max: 40, hint: "For a money donation, e.g. R500." },
      { name: "inkind", label: "In-kind offer", type: "textarea", max: 1500, hint: "For goods or services, e.g. seeds, feed, tools or transport." },
      { name: "message", label: "Message (optional)", type: "textarea", max: 1500 },
    ],
  },
  volunteer: {
    kind: "volunteer",
    title: "Volunteer",
    label: "Volunteer",
    intro:
      "Share your time, skills and experience with young people in agriculture. Tell us about yourself and how you would like to help, and EYFA will be in touch.",
    submit: "Send my details",
    done: "Thank you for offering to volunteer. EYFA will be in touch with you soon.",
    fields: [
      ...contact(false),
      { name: "area", label: "Where do you live?", type: "text", max: 120, hint: "Town or suburb" },
      { name: "availability", label: "Availability", type: "select", required: true, options: ["Weekdays", "Weekends", "Weekdays and weekends", "Occasionally"] },
      { name: "skills", label: "How would you like to help?", type: "textarea", required: true, max: 2000, hint: "Your skills, experience and the kind of work you would like to do." },
    ],
  },
  partner: {
    kind: "partner",
    title: "Partner",
    label: "Partner",
    intro:
      "EYFA recognises that sustainable agricultural development requires cooperation. EYFA seeks partnerships that are purposeful, transparent and aligned with measurable community benefit.",
    submit: "Send partnership enquiry",
    done: "Thank you for your interest in partnering with EYFA. We will reply to you shortly.",
    fields: [
      ...contact(true),
      {
        name: "orgType",
        label: "Type of organisation",
        type: "select",
        required: true,
        options: [
          "Government department or municipality",
          "Youth development agency",
          "Agricultural institution",
          "Educational or research organisation",
          "Commercial farmer",
          "Private company",
          "Funder or development partner",
          "Community organisation",
          "Other",
        ],
      },
      { name: "areas", label: "Areas of collaboration", type: "checks", options: COLLABORATION_AREAS },
      { name: "message", label: "Tell us about the partnership you have in mind", type: "textarea", required: true, max: 3000 },
    ],
  },
  sponsor: {
    kind: "sponsor",
    title: "Sponsor",
    label: "Sponsor",
    intro:
      "To deliver its objectives, EYFA seeks to engage with public and private funders, development partners, sponsors and donors. Tell us what you would like to sponsor.",
    submit: "Send sponsorship enquiry",
    done: "Thank you for your interest in sponsoring EYFA. We will reply to you shortly.",
    fields: [
      ...contact(true),
      { name: "areas", label: "What would you like to sponsor?", type: "checks", options: SPONSOR_AREAS },
      { name: "message", label: "Details of your sponsorship", type: "textarea", required: true, max: 3000 },
    ],
  },
};

export const KINDS = Object.keys(FORMS) as InvolveForm["kind"][];
export const isKind = (k: unknown): k is InvolveForm["kind"] => typeof k === "string" && k in FORMS;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Checks a submission against its form. Returns the cleaned answers, or the first problem found. */
export function validate(form: InvolveForm, raw: Record<string, unknown>): { ok: true; values: [string, string][] } | { ok: false; error: string } {
  const values: [string, string][] = [];
  const got: Record<string, string> = {};
  for (const f of form.fields) {
    const v = raw[f.name];
    let s = "";
    if (f.type === "checks") {
      const list = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
      if (list.some((x) => !f.options!.includes(x))) return { ok: false, error: `Please choose from the list for “${f.label}”.` };
      s = list.join("; ");
    } else {
      s = typeof v === "string" ? v.trim() : "";
      if (s.length > (f.max ?? 200)) return { ok: false, error: `“${f.label}” is too long.` };
      if (s && (f.type === "select" || f.type === "radio") && !f.options!.includes(s)) return { ok: false, error: `Please choose an option for “${f.label}”.` };
      if (s && f.type === "email" && !EMAIL_RE.test(s)) return { ok: false, error: "Please enter a valid email address." };
      if (s && f.type === "tel" && !/^[+\d][\d\s()-]{6,}$/.test(s)) return { ok: false, error: "Please enter a valid phone number." };
    }
    if (f.required && !s) return { ok: false, error: `Please fill in “${f.label}”.` };
    got[f.name] = s;
    if (s) values.push([f.label, s]);
  }
  if (form.kind === "donate") {
    const money = got.giving === "Money" || got.giving === "Both";
    const kind = got.giving !== "Money";
    if (money && !got.amount) return { ok: false, error: "Please enter the amount you would like to donate." };
    if (kind && !got.inkind) return { ok: false, error: "Please describe your in-kind offer." };
  }
  return { ok: true, values };
}
