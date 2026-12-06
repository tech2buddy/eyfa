import "server-only";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import { PROGRAMME, formatDate } from "./config";
import { ASSETS } from "./email-templates";

/**
 * The personalised acceptance letter attached to the "you have been selected" email.
 * Built with pdf-lib (pure JavaScript, works on Cloudflare Workers). Logos are read from the public email-assets folder.
 * WORDING TO CONFIRM WITH THE CLIENT before launch.
 */

export type LetterInput = {
  fullName: string;
  reference: string;
  type: "business" | "individual";
  answers: Record<string, unknown>;
  date?: Date;
};

const INK = rgb(0.086, 0.129, 0.106); // #16211b
const BODY = rgb(0.227, 0.271, 0.251); // #3a4540
const MUTED = rgb(0.467, 0.502, 0.478); // #77807a
const RULE = rgb(0.894, 0.882, 0.847); // #e4e1d8
const GREEN = rgb(0.114, 0.416, 0.224); // #1d6a39

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Standard PDF fonts only cover Latin-1; swap the few typographic characters people paste in. */
const safe = (s: string) =>
  s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  for (const para of safe(text).split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) > width && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

async function image(doc: PDFDocument, url: string): Promise<PDFImage | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    return url.endsWith(".png") ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
  } catch {
    return null;
  }
}

export async function acceptanceLetter(input: LetterInput): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${PROGRAMME.short} ${PROGRAMME.year} acceptance letter, ${input.reference}`);
  doc.setAuthor("Ekurhuleni Youth Farmers Association");
  doc.setSubject(PROGRAMME.name);
  doc.setCreator("eyfa.co.za");

  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();
  const M = 64; // margin
  const W = width - M * 2;

  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const sansBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const serifItalic = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const [eyfa, bakwena] = await Promise.all([image(doc, `${ASSETS}/eyfa-mark.png`), image(doc, `${ASSETS}/bakwena.png`)]);

  // ── Letterhead ──
  page.drawRectangle({ x: 0, y: height - 6, width, height: 6, color: GREEN });
  let y = height - 50;
  if (eyfa) {
    const h = 40;
    page.drawImage(eyfa, { x: M, y: y - h, width: (eyfa.width / eyfa.height) * h, height: h });
  }
  if (bakwena) {
    const h = 42;
    const w = (bakwena.width / bakwena.height) * h;
    page.drawImage(bakwena, { x: width - M - w, y: y - h, width: w, height: h });
  }
  y -= 58;
  tracked(page, "EKURHULENI YOUTH FARMERS ASSOCIATION", { x: M, y, font: sans, color: INK });
  const partner = "IN PARTNERSHIP WITH BAKWENA GROUP";
  tracked(page, partner, { x: width - M - trackedWidth(partner, sans), y, font: sans, color: MUTED });
  y -= 14;
  page.drawLine({ start: { x: M, y }, end: { x: width - M, y }, thickness: 0.6, color: RULE });

  // ── Date and recipient ──
  y -= 34;
  const date = formatDate(input.date ?? new Date());
  page.drawText(date, { x: width - M - sans.widthOfTextAtSize(date, 10), y, size: 10, font: sans, color: BODY });

  const a = input.answers;
  const business = input.type === "business";
  const recipient = [
    input.fullName,
    business ? str(a.business_name) : "",
    business ? str(a.business_address) : str(a.address),
    [business ? str(a.business_city) : str(a.city), business ? str(a.business_postal_code) : str(a.postal_code)].filter(Boolean).join(", "),
  ].filter(Boolean);
  for (const [i, line] of recipient.entries()) {
    page.drawText(safe(line), { x: M, y, size: 10, font: i === 0 ? sansBold : sans, color: i === 0 ? INK : BODY });
    y -= 14;
  }

  y -= 10;
  page.drawText(`Reference: ${input.reference}`, { x: M, y, size: 10, font: sans, color: MUTED });

  // ── Title ──
  y -= 44;
  page.drawText("Letter of Acceptance", { x: M, y, size: 26, font: serif, color: INK });
  y -= 20;
  page.drawText(safe(`${PROGRAMME.name} ${PROGRAMME.year}`), { x: M, y, size: 10, font: sans, color: GREEN });

  // ── Body ──
  const para = (text: string, opts: { font?: PDFFont; size?: number; color?: ReturnType<typeof rgb>; after?: number } = {}) => {
    const size = opts.size ?? 11;
    const lh = size * 1.55;
    for (const line of wrap(text, opts.font ?? sans, size, W)) {
      page.drawText(line, { x: M, y, size, font: opts.font ?? sans, color: opts.color ?? BODY });
      y -= lh;
    }
    y -= opts.after ?? 8;
  };

  const first = input.fullName.trim().split(/\s+/)[0] || input.fullName;
  y -= 34;
  para(`Dear ${first},`, { after: 6 });
  para(
    `On behalf of the Ekurhuleni Youth Farmers Association and our partner, Bakwena Poultry and Livestock Farming (Pty) Ltd, we are pleased to confirm that your application to the ${PROGRAMME.name} (${PROGRAMME.short}) ${PROGRAMME.year} has been successful.`,
  );
  para(
    `You have been selected as a beneficiary of this round of the programme, which provides layer chicks, training and mentorship to help young farmers in Gauteng build their own egg businesses.`,
  );
  para(
    `As set out in the declarations you accepted when you applied, beneficiaries take part in the poultry farming, biosecurity and business management training arranged for the programme. The programme team will contact you soon with the next steps.`,
  );
  para(`Please keep this letter for your records and quote your reference number in all correspondence.`, { after: 14 });

  // ── Details ──
  const rows: [string, string][] = [
    ["Beneficiary", input.fullName],
    ...(business && str(a.business_name) ? ([["Business", str(a.business_name)]] as [string, string][]) : []),
    ["Reference number", input.reference],
    ["Programme", `${PROGRAMME.short} ${PROGRAMME.year}`],
    ["Date of this letter", date],
  ];
  page.drawLine({ start: { x: M, y: y + 4 }, end: { x: width - M, y: y + 4 }, thickness: 0.8, color: INK });
  for (const [k, v] of rows) {
    y -= 18;
    page.drawText(k, { x: M, y, size: 10, font: sans, color: MUTED });
    const val = safe(v);
    page.drawText(val, { x: width - M - sansBold.widthOfTextAtSize(val, 10), y, size: 10, font: sansBold, color: INK });
    y -= 8;
    page.drawLine({ start: { x: M, y }, end: { x: width - M, y }, thickness: 0.5, color: RULE });
  }

  // ── Sign-off ──
  y -= 34;
  para("Congratulations, and welcome to the programme.", { after: 14 });
  para("Kind regards,", { after: 2 });
  page.drawText("The GEYFSP Programme Team", { x: M, y: y - 4, size: 16, font: serifItalic, color: INK });
  y -= 22;
  page.drawText("Ekurhuleni Youth Farmers Association", { x: M, y, size: 10, font: sans, color: MUTED });

  footer(page, sans, width, M);
  return doc.save();
}

/** Small capitals with letter spacing (pdf-lib has no tracking option, so each letter is placed by hand). */
const TRACK = 1.6;
const trackedWidth = (text: string, font: PDFFont, size = 8) => font.widthOfTextAtSize(text, size) + TRACK * (text.length - 1);
function tracked(page: PDFPage, text: string, o: { x: number; y: number; font: PDFFont; color: ReturnType<typeof rgb>; size?: number }) {
  const size = o.size ?? 8;
  let x = o.x;
  for (const ch of text) {
    page.drawText(ch, { x, y: o.y, size, font: o.font, color: o.color });
    x += o.font.widthOfTextAtSize(ch, size) + TRACK;
  }
}

function footer(page: PDFPage, font: PDFFont, width: number, M: number) {
  page.drawLine({ start: { x: M, y: 62 }, end: { x: width - M, y: 62 }, thickness: 0.5, color: RULE });
  const l1 = "Ekurhuleni Youth Farmers Association (NPO)  |  Bakwena Poultry and Livestock Farming (Pty) Ltd";
  const l2 = "eyfa.co.za  |  info@eyfa.co.za";
  page.drawText(l1, { x: (width - font.widthOfTextAtSize(l1, 8)) / 2, y: 46, size: 8, font, color: MUTED });
  page.drawText(l2, { x: (width - font.widthOfTextAtSize(l2, 8)) / 2, y: 34, size: 8, font, color: MUTED });
}
