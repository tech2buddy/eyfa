import { readFile } from "node:fs/promises";
import { getAdmin } from "@/lib/admin/auth";
import { documentSource } from "@/lib/admin/data";

/**
 * Streams one applicant document to a signed-in admin. Files are never public.
 * Shown inline so the dashboard viewer can display it; add ?download=1 to save it instead.
 */
export async function GET(req: Request, ctx: RouteContext<"/admin/documents/[id]">) {
  if (!(await getAdmin())) return new Response("Please sign in.", { status: 401 });
  const { id } = await ctx.params;
  const src = await documentSource(id);
  if (!src) return new Response("Document not found.", { status: 404 });

  const download = new URL(req.url).searchParams.get("download") === "1";
  const safeName = src.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120) || "document";
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Type": src.contentType,
    "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${safeName}"`,
  });

  if (src.kind === "url") {
    const upstream = await fetch(src.url);
    if (!upstream.ok || !upstream.body) return new Response("Document unavailable.", { status: 502 });
    return new Response(upstream.body, { headers });
  }
  return new Response(await readFile(src.file), { headers });
}
