import { PROGRAMME, closesAtDate, formatDate, siteUrl } from "./config";
import { EYFA } from "./eyfa";

/**
 * Branded GEYFSP emails, written as letters from the programme team.
 * Plain HTML tables with inline styles so they look the same in Gmail, Outlook, Apple Mail and phone apps.
 * Images are linked from a public storage folder (copies of public/email/*), because many webmail apps
 * (Afrihost's included) don't show embedded cid: images. Override the folder with EMAIL_ASSETS_URL.
 */

export type Email = { subject: string; html: string; text: string };

export const ASSETS = (process.env.EMAIL_ASSETS_URL ?? "https://fqwhvcdaddveftuwyvzw.supabase.co/storage/v1/object/public/email-assets").replace(/\/$/, "");
const IMG = {
  eyfa: `${ASSETS}/eyfa-mark.png`,
  bakwena: `${ASSETS}/bakwena.png`,
  heroChicks: `${ASSETS}/hero-chicks.jpg`,
};

const C = {
  paper: "#f3f1ea",
  card: "#ffffff",
  ink: "#16211b",
  body: "#3a4540",
  muted: "#77807a",
  rule: "#e4e1d8",
  green: "#1d6a39",
};

const SERIF = "Georgia,'Times New Roman',Times,serif";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "'SF Mono',SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const firstName = (full: string) => full.trim().split(/\s+/)[0] || full;

const p = (html: string, extra = "") =>
  `<p style="margin:0 0 18px;font:400 16px/1.65 ${SANS};color:${C.body};${extra}">${html}</p>`;

/** A receipt-style list: label on the left, value on the right, hairlines between rows. */
function details(rows: [string, string][]) {
  const tr = rows
    .map(
      ([k, v]) => `<tr>
      <td style="padding:13px 16px 13px 0;border-bottom:1px solid ${C.rule};font:400 14px/1.4 ${SANS};color:${C.muted};white-space:nowrap">${k}</td>
      <td align="right" style="padding:13px 0;border-bottom:1px solid ${C.rule};font:600 14px/1.4 ${SANS};color:${C.ink}">${v}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 28px;border-top:1px solid ${C.ink}">${tr}</table>`;
}

const mono = (s: string) => `<span style="font-family:${MONO};font-weight:600;letter-spacing:0.03em;white-space:nowrap">${esc(s)}</span>`;

function layout(opts: { preheader: string; hero?: { src: string; alt: string }; body: string; footerNote: string }) {
  const hero = opts.hero
    ? `<tr><td style="padding:0;line-height:0"><img src="${opts.hero.src}" width="560" alt="${esc(opts.hero.alt)}" style="display:block;width:100%;max-width:560px;height:auto;border:0"></td></tr>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${PROGRAMME.short} ${PROGRAMME.year}</title>
<style>
  :root { color-scheme: light only; }
  body { margin:0; padding:0; -webkit-text-size-adjust:100%; }
  @media (max-width:600px) {
    .outer { padding:0 !important; }
    .pad { padding-left:24px !important; padding-right:24px !important; }
    .h1 { font-size:27px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.paper}">${esc(opts.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.paper}" style="background:${C.paper}">
<tr><td class="outer" align="center" style="padding:36px 12px 40px">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
    <tr><td class="pad" align="center" style="padding:28px 0 26px">
      <img src="${IMG.eyfa}" width="88" height="37" alt="EYFA" style="display:block;border:0;width:88px;height:37px;margin:0 auto 12px">
      <p style="margin:0;font:400 11px/1 ${SANS};letter-spacing:0.22em;text-transform:uppercase;color:${C.ink}">Ekurhuleni Youth Farmers Association</p>
    </td></tr>
  </table>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="max-width:560px;background:${C.card};border-top:3px solid ${C.green}">
    ${hero}
    <tr><td class="pad" style="padding:44px 48px 46px">${opts.body}</td></tr>
  </table>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
    <tr><td class="pad" align="center" style="padding:34px 32px 0">
      <p style="margin:0 0 16px;font:400 10px/1 ${SANS};letter-spacing:0.22em;text-transform:uppercase;color:${C.muted}">In partnership</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>
        <td valign="middle" style="padding:0 18px"><img src="${IMG.eyfa}" width="72" height="30" alt="Ekurhuleni Youth Farmers Association" style="display:block;border:0;width:72px;height:30px"></td>
        <td valign="middle" style="padding:0 18px;border-left:1px solid ${C.rule}"><img src="${IMG.bakwena}" width="56" height="36" alt="Bakwena Group" style="display:block;border:0;width:56px;height:36px"></td>
      </tr></table>
      <p style="margin:22px 0 6px;font:400 12px/1.6 ${SANS};color:${C.muted}">${esc(PROGRAMME.partners[1])}<br>${esc(PROGRAMME.partners[0])}</p>
      <p style="margin:0 0 6px;font:400 12px/1.6 ${SANS};color:${C.muted}">
        <a href="${EYFA.url}" style="color:${C.muted};text-decoration:underline">eyfa.co.za</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="mailto:${PROGRAMME.contactEmail}" style="color:${C.muted};text-decoration:underline">${PROGRAMME.contactEmail}</a>
      </p>
      <p style="margin:14px 0 0;font:400 11px/1.6 ${SANS};color:#9aa29c">${opts.footerNote}</p>
    </td></tr>
  </table>

</td></tr>
</table>
</body>
</html>`;
}

/** Sent to the applicant right after a successful submission. */
export function applicantConfirmation(name: string, reference: string, submittedAt = new Date()): Email {
  const closes = formatDate(closesAtDate());
  const submitted = formatDate(submittedAt);
  const body = `
    <h1 class="h1" style="margin:0 0 26px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">Your application has been received.</h1>
    ${p(`Dear ${esc(firstName(name))},`)}
    ${p(`Thank you for applying to the ${esc(PROGRAMME.name)}. Your application and documents reached us safely, and there is nothing more you need to do for now.`)}
    ${details([
      ["Reference number", mono(reference)],
      ["Programme", `${PROGRAMME.short} ${PROGRAMME.year}`],
      ["Submitted", esc(submitted)],
      ["Applications close", esc(closes)],
    ])}
    ${p(`Please keep your reference number and quote it whenever you contact us. The programme team will contact successful applicants after the closing date.`)}
    ${p(`You can check the progress of your application at any time with your reference number and this email address.`)}
    ${cta(`${siteUrl()}/geyfsp/track`, "Track your application")}
    ${p(`The programme is free. We will never ask you for money, and our emails only come from addresses ending in @eyfa.co.za.`)}
    ${p(`If you have a question, simply reply to this email.`, "margin-bottom:30px")}
    <p style="margin:0 0 4px;font:400 16px/1.6 ${SANS};color:${C.body}">Kind regards,</p>
    <p style="margin:0;font:italic 400 19px/1.5 ${SERIF};color:${C.ink}">The GEYFSP Programme Team</p>
    <p style="margin:2px 0 0;font:400 13px/1.5 ${SANS};color:${C.muted}">Ekurhuleni Youth Farmers Association</p>`;

  const html = layout({
    preheader: `Reference ${reference}. Keep it for any message to the programme team.`,
    hero: { src: IMG.heroChicks, alt: "Young chicks under a brooder lamp" },
    body,
    footerNote: `You're receiving this email because you applied to ${PROGRAMME.short} ${PROGRAMME.year} at eyfa.co.za.`,
  });

  const text = [
    `Your application has been received.`,
    ``,
    `Dear ${firstName(name)},`,
    ``,
    `Thank you for applying to the ${PROGRAMME.name}. Your application and documents reached us safely, and there is nothing more you need to do for now.`,
    ``,
    `Reference number:   ${reference}`,
    `Programme:          ${PROGRAMME.short} ${PROGRAMME.year}`,
    `Submitted:          ${submitted}`,
    `Applications close: ${closes}`,
    ``,
    `Please keep your reference number and quote it whenever you contact us. The programme team will contact successful applicants after the closing date.`,
    ``,
    `Track your application at any time with your reference number and this email address: ${siteUrl()}/geyfsp/track`,
    ``,
    `The programme is free. We will never ask you for money, and our emails only come from addresses ending in @eyfa.co.za.`,
    ``,
    `If you have a question, simply reply to this email.`,
    ``,
    `Kind regards,`,
    `The GEYFSP Programme Team`,
    `Ekurhuleni Youth Farmers Association`,
    ``,
    `In partnership: ${PROGRAMME.partners[1]} and ${PROGRAMME.partners[0]}`,
    `eyfa.co.za`,
  ].join("\n");

  return { subject: `Your GEYFSP ${PROGRAMME.year} application (${reference})`, html, text };
}

/** Sent to the programme team for every new application. No ID numbers or documents, for privacy. */
export function teamNotification(reference: string, name: string, type: string, submittedAt = new Date()): Email {
  const when = new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Johannesburg",
  }).format(submittedAt);
  const typeLabel = type === "business" ? "Business" : type === "individual" ? "Individual" : type;
  const url = `${siteUrl()}/admin/applications/${encodeURIComponent(reference)}`;

  const body = `
    <p style="margin:0 0 12px;font:400 11px/1 ${SANS};letter-spacing:0.22em;text-transform:uppercase;color:${C.green}">New application</p>
    <h1 class="h1" style="margin:0 0 24px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">${esc(name)}</h1>
    ${details([
      ["Reference number", mono(reference)],
      ["Applicant type", esc(typeLabel)],
      ["Submitted", esc(when)],
    ])}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 26px"><tr>
      <td bgcolor="${C.green}" style="background:${C.green};border-radius:4px">
        <a href="${url}" style="display:inline-block;padding:14px 24px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none">Open in the dashboard</a>
      </td></tr></table>
    ${p(`ID numbers and documents are left out of this email for privacy. You'll find them in the dashboard.`, "margin:0;font-size:14px;color:" + C.muted)}`;

  const html = layout({
    preheader: `${name} · ${typeLabel} · ${reference}`,
    body,
    footerNote: `Sent to the ${PROGRAMME.short} programme team by the EYFA website.`,
  });

  const text = [
    `New ${PROGRAMME.short} ${PROGRAMME.year} application: ${name}`,
    ``,
    `Reference number: ${reference}`,
    `Applicant type:   ${typeLabel}`,
    `Submitted:        ${when}`,
    ``,
    `Open in the dashboard: ${url}`,
    ``,
    `ID numbers and documents are left out of this email for privacy.`,
  ].join("\n");

  return { subject: `New application: ${name} (${reference})`, html, text };
}

/* ───────────── Messages from the programme team ───────────── */

/** An admin's own words, shown as a quoted block. Line breaks are kept; HTML is escaped. */
function noteBlock(title: string, message: string) {
  if (!message.trim()) return "";
  const body = esc(message.trim()).replace(/\r?\n/g, "<br>");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 26px"><tr>
    <td style="border-left:3px solid ${C.green};padding:4px 0 4px 18px">
      <p style="margin:0 0 6px;font:400 11px/1 ${SANS};letter-spacing:0.18em;text-transform:uppercase;color:${C.muted}">${title}</p>
      <p style="margin:0;font:400 16px/1.6 ${SANS};color:${C.ink}">${body}</p>
    </td></tr></table>`;
}

function cta(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 26px"><tr>
    <td bgcolor="${C.green}" style="background:${C.green};border-radius:4px">
      <a href="${href}" style="display:inline-block;padding:15px 26px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none">${label}</a>
    </td></tr></table>`;
}

const signOff = `
    <p style="margin:0 0 4px;font:400 16px/1.6 ${SANS};color:${C.body}">Kind regards,</p>
    <p style="margin:0;font:italic 400 19px/1.5 ${SERIF};color:${C.ink}">The GEYFSP Programme Team</p>
    <p style="margin:2px 0 0;font:400 13px/1.5 ${SANS};color:${C.muted}">Ekurhuleni Youth Farmers Association</p>`;

const signOffText = [``, `Kind regards,`, `The GEYFSP Programme Team`, `Ekurhuleni Youth Farmers Association`, ``, `eyfa.co.za`];

/** Asks the applicant for a new copy of one document, with the reason and a private upload link. */
export function documentRequest(input: { name: string; reference: string; document: string; reason: string; link: string; expiresAt: Date }): Email {
  const until = formatDate(input.expiresAt);
  const body = `
    <h1 class="h1" style="margin:0 0 26px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">We need a new copy of one document.</h1>
    ${p(`Dear ${esc(firstName(input.name))},`)}
    ${p(`Thank you for your application to the ${esc(PROGRAMME.name)}. While reviewing it, we found a problem with one of your documents.`)}
    ${details([
      ["Document", esc(input.document)],
      ["Reference number", mono(input.reference)],
      ["Upload by", esc(until)],
    ])}
    ${noteBlock("Why we need a new copy", input.reason)}
    ${p(`Please upload the new copy using the button below. It only takes a minute, and the rest of your application stays as it is.`)}
    ${cta(input.link, "Upload the new document")}
    ${p(`This link is private to you and works until ${esc(until)}. If you have a question, simply reply to this email.`, "margin-bottom:30px;font-size:14px;color:" + C.muted)}
    ${signOff}`;
  const html = layout({
    preheader: `Please upload a new copy of: ${input.document}.`,
    body,
    footerNote: `You're receiving this email because you applied to ${PROGRAMME.short} ${PROGRAMME.year} at eyfa.co.za.`,
  });
  const text = [
    `We need a new copy of one document.`,
    ``,
    `Dear ${firstName(input.name)},`,
    ``,
    `Thank you for your application to the ${PROGRAMME.name}. While reviewing it, we found a problem with one of your documents.`,
    ``,
    `Document:         ${input.document}`,
    `Reference number: ${input.reference}`,
    `Upload by:        ${until}`,
    ``,
    `Why we need a new copy:`,
    input.reason.trim(),
    ``,
    `Upload the new document here (private link, works until ${until}):`,
    input.link,
    ``,
    `If you have a question, simply reply to this email.`,
    ...signOffText,
  ].join("\n");
  return { subject: `Action needed: new copy of a document (${input.reference})`, html, text };
}

/** Tells the applicant they were selected. The personalised acceptance letter is attached by lib/email.ts. */
export function decisionSelected(input: { name: string; reference: string; message: string }): Email {
  const body = `
    <p style="margin:0 0 12px;font:400 11px/1 ${SANS};letter-spacing:0.22em;text-transform:uppercase;color:${C.green}">${PROGRAMME.short} ${PROGRAMME.year}</p>
    <h1 class="h1" style="margin:0 0 26px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">Congratulations, you have been selected.</h1>
    ${p(`Dear ${esc(firstName(input.name))},`)}
    ${p(`We are pleased to tell you that your application to the ${esc(PROGRAMME.name)} was successful. You have been selected as a beneficiary of the ${PROGRAMME.year} programme, which provides layer chicks, training and mentorship.`)}
    ${noteBlock("A note from the programme team", input.message)}
    ${p(`Your acceptance letter is attached to this email. Please keep it for your records.`)}
    ${details([
      ["Reference number", mono(input.reference)],
      ["Programme", `${PROGRAMME.short} ${PROGRAMME.year}`],
      ["Attached", "Acceptance letter (PDF)"],
    ])}
    ${p(`The programme team will contact you soon about the next steps. If you have a question in the meantime, simply reply to this email.`, "margin-bottom:30px")}
    ${signOff}`;
  const html = layout({
    preheader: `Your application to ${PROGRAMME.short} ${PROGRAMME.year} was successful. Your acceptance letter is attached.`,
    hero: { src: IMG.heroChicks, alt: "Young chicks under a brooder lamp" },
    body,
    footerNote: `You're receiving this email because you applied to ${PROGRAMME.short} ${PROGRAMME.year} at eyfa.co.za.`,
  });
  const text = [
    `Congratulations, you have been selected.`,
    ``,
    `Dear ${firstName(input.name)},`,
    ``,
    `We are pleased to tell you that your application to the ${PROGRAMME.name} was successful. You have been selected as a beneficiary of the ${PROGRAMME.year} programme, which provides layer chicks, training and mentorship.`,
    ...(input.message.trim() ? [``, `A note from the programme team:`, input.message.trim()] : []),
    ``,
    `Your acceptance letter is attached to this email. Please keep it for your records.`,
    ``,
    `Reference number: ${input.reference}`,
    ``,
    `The programme team will contact you soon about the next steps. If you have a question in the meantime, simply reply to this email.`,
    ...signOffText,
  ].join("\n");
  return { subject: `You have been selected for ${PROGRAMME.short} ${PROGRAMME.year}`, html, text };
}

/** Tells the applicant they were not selected this round, respectfully, with an optional note. */
export function decisionNotSelected(input: { name: string; reference: string; message: string }): Email {
  const body = `
    <h1 class="h1" style="margin:0 0 26px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">An update on your application.</h1>
    ${p(`Dear ${esc(firstName(input.name))},`)}
    ${p(`Thank you for applying to the ${esc(PROGRAMME.name)} and for the time you put into your application.`)}
    ${p(`After careful review, we are sorry to tell you that your application was not selected for the ${PROGRAMME.year} programme. Places in this round are limited.`)}
    ${noteBlock("A note from the programme team", input.message)}
    ${details([["Reference number", mono(input.reference)]])}
    ${p(`We encourage you to keep growing your farming plans and to stay in touch with EYFA for future opportunities. If you have a question, simply reply to this email.`, "margin-bottom:30px")}
    ${signOff}`;
  const html = layout({
    preheader: `An update on your ${PROGRAMME.short} ${PROGRAMME.year} application (${input.reference}).`,
    body,
    footerNote: `You're receiving this email because you applied to ${PROGRAMME.short} ${PROGRAMME.year} at eyfa.co.za.`,
  });
  const text = [
    `An update on your application.`,
    ``,
    `Dear ${firstName(input.name)},`,
    ``,
    `Thank you for applying to the ${PROGRAMME.name} and for the time you put into your application.`,
    ``,
    `After careful review, we are sorry to tell you that your application was not selected for the ${PROGRAMME.year} programme. Places in this round are limited.`,
    ...(input.message.trim() ? [``, `A note from the programme team:`, input.message.trim()] : []),
    ``,
    `Reference number: ${input.reference}`,
    ``,
    `We encourage you to keep growing your farming plans and to stay in touch with EYFA for future opportunities. If you have a question, simply reply to this email.`,
    ...signOffText,
  ].join("\n");
  return { subject: `Your ${PROGRAMME.short} ${PROGRAMME.year} application (${input.reference})`, html, text };
}

/** Tells the programme team that an applicant has sent a new copy of a document. */
export function teamDocumentReceived(input: { name: string; reference: string; document: string; url: string }): Email {
  const body = `
    <p style="margin:0 0 12px;font:400 11px/1 ${SANS};letter-spacing:0.22em;text-transform:uppercase;color:${C.green}">New copy received</p>
    <h1 class="h1" style="margin:0 0 24px;font:400 31px/1.2 ${SERIF};letter-spacing:-0.01em;color:${C.ink}">${esc(input.name)}</h1>
    ${details([
      ["Reference number", mono(input.reference)],
      ["Document", esc(input.document)],
    ])}
    ${cta(input.url, "Check it in the dashboard")}
    ${p(`The new copy is waiting to be verified.`, "margin:0;font-size:14px;color:" + C.muted)}`;
  const html = layout({
    preheader: `${input.name} sent a new copy of ${input.document}.`,
    body,
    footerNote: `Sent to the ${PROGRAMME.short} programme team by the EYFA website.`,
  });
  const text = [`${input.name} sent a new copy of ${input.document} (${input.reference}).`, ``, `Check it: ${input.url}`].join("\n");
  return { subject: `New copy received: ${input.name} (${input.reference})`, html, text };
}

/** A Get Involved form submission for the EYFA inbox: a plain table of the answers, every value escaped. */
export function enquiryEmail(kind: string, values: [string, string][]): Email {
  const name = values.find(([k]) => k === "Full name" || k === "Contact person")?.[1] ?? "";
  const org = values.find(([k]) => k.startsWith("Organisation"))?.[1];
  const who = org ? `${name} (${org})` : name;
  const subject = `${kind}: ${who}`.replace(/[\r\n]+/g, " ").slice(0, 180);
  const rows = values
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 16px 10px 0;border-bottom:1px solid ${C.rule};font:600 13px/1.5 ${SANS};color:${C.muted};vertical-align:top;width:34%">${esc(k)}</td>` +
        `<td style="padding:10px 0;border-bottom:1px solid ${C.rule};font:400 15px/1.55 ${SANS};color:${C.ink};white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  const html =
    `<div style="background:${C.paper};padding:28px 12px"><div style="max-width:640px;margin:0 auto;background:${C.card};border-radius:12px;padding:28px">` +
    `<p style="margin:0 0 6px;font:600 12px/1.4 ${SANS};letter-spacing:.08em;text-transform:uppercase;color:${C.green}">eyfa.co.za · Get Involved</p>` +
    `<h1 style="margin:0 0 18px;font:600 22px/1.3 ${SERIF};color:${C.ink}">${esc(kind)} form</h1>` +
    `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${rows}</table>` +
    `<p style="margin:18px 0 0;font:400 13px/1.5 ${SANS};color:${C.muted}">Reply to this email to answer the sender directly.</p>` +
    `</div></div>`;
  const text = `${kind} form (eyfa.co.za)\n\n${values.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to answer the sender directly.`;
  return { subject, html, text };
}
