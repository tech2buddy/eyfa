import { getAdmin } from "@/lib/admin/auth";
import { getApplication } from "@/lib/admin/data";
import { letterFileName } from "@/lib/email";
import { acceptanceLetter } from "@/lib/letter";

/** Preview of the personalised acceptance letter, for signed-in admins only. */
export async function GET(_req: Request, ctx: { params: Promise<{ reference: string }> }) {
  if (!(await getAdmin())) return new Response("Please sign in.", { status: 401 });
  const { reference } = await ctx.params;
  const app = await getApplication(decodeURIComponent(reference).toUpperCase());
  if (!app) return new Response("Application not found.", { status: 404 });
  const pdf = await acceptanceLetter({ fullName: app.name, reference: app.reference, type: app.type, answers: app.answers });
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${letterFileName(app.reference)}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
