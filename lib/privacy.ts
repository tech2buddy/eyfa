/**
 * Facts for the GEYFSP privacy notice (/geyfsp/privacy) and programme terms (/geyfsp/terms).
 * Everything here must be confirmed by the client (and their attorney) before launch. Empty values are simply left
 * off the page; nothing is invented.
 */
export const PRIVACY = {
  /** Last time the notice changed (shown on the page). */
  updated: "6 December 2026",

  /** Information Officer registered with the Information Regulator. Name and email, once registered. */
  informationOfficer: "",
  informationOfficerEmail: "info@eyfa.co.za",
  /** EYFA's physical or postal address, from the client. */
  address: "",

  /**
   * PROPOSED retention periods: the client must confirm these (POPIA section 14). Shown on the privacy notice.
   */
  retention: {
    notSelected: "12 months after the beneficiaries for this round are announced",
    selected: "for as long as you take part in the programme, and 5 years after it ends, for programme monitoring and reporting",
    withdrawn: "12 months after you withdraw",
    unsubmitted: "48 hours (files uploaded to an application that was never submitted)",
  },

  /** Service providers (operators) that process applicants' information for us. */
  operators: [
    { name: "Supabase", role: "database and secure document storage", where: "European Union (Frankfurt, Germany)" },
    { name: "Resend", role: "sending emails such as your confirmation and decision letters", where: "USA-based company, sending from the European Union (Ireland)" },
    { name: "Cloudflare", role: "website hosting and protection against attacks and bots", where: "global network, including South Africa" },
  ],

  regulator: { name: "Information Regulator (South Africa)", url: "https://inforegulator.org.za" },
} as const;
