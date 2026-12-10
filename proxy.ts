import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/session";

const APEX = "eyfa.co.za";

/**
 * Runs before every page and API request.
 *
 * 1. One address only: plain http and www.eyfa.co.za are sent permanently to https://eyfa.co.za. Cloudflare marks
 *    how the visitor connected in the cf-visitor header; without that header (local development) nothing is
 *    redirected, so this can never loop.
 * 2. Admin area: an optimistic check only (is there a session cookie at all?) so signed-out visitors go
 *    straight to the sign-in page. The real check runs on the server for every page, action and file.
 */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  const host = (req.headers.get("host") ?? "").toLowerCase();
  const insecure = /"scheme"\s*:\s*"http"/.test(req.headers.get("cf-visitor") ?? "");
  if (host === `www.${APEX}` || (insecure && host === APEX)) {
    return NextResponse.redirect(`https://${APEX}${pathname}${search}`, 301);
  }

  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) return NextResponse.next();

  const isLogin = pathname === "/admin/login";
  let res: NextResponse;
  if (!isLogin && !req.cookies.has(SESSION_COOKIE)) {
    const url = new URL("/admin/login", req.url);
    if (pathname !== "/admin") url.searchParams.set("next", pathname + search);
    res = NextResponse.redirect(url);
  } else {
    res = NextResponse.next();
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  return res;
}

// Everything except Next's own static files and the image optimiser.
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
