/** Checks the real file type from its first bytes, so a renamed file cannot pass as a PDF or image. */
export function sniff(b: Uint8Array): "application/pdf" | "image/jpeg" | "image/png" | null {
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return "application/pdf"; // %PDF
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  return null;
}

/**
 * Scanned documents and photos never need scripts, launch actions or attached files. A PDF that has them is
 * refused, because such features are how malicious PDFs attack the person who opens them (here: the admin team).
 * This reads the uncompressed parts of the file; it is a filter, not a full virus scan.
 */
const ACTIVE = /\/(JavaScript|JS|Launch|EmbeddedFile|RichMedia|XFA|ImportData|SubmitForm)\b/;
export function pdfHasActiveContent(b: Uint8Array): boolean {
  // latin1 keeps one character per byte, so PDF keywords can be matched anywhere in the file.
  return ACTIVE.test(new TextDecoder("latin1").decode(b));
}

export const ACTIVE_PDF_MESSAGE =
  "This PDF contains scripts or attached files, which we can't accept. Please upload a plain scan or photo of the document, or print it to a new PDF.";
