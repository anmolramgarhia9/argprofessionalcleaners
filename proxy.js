// Edge proxy (Next 16's successor to "middleware") — gate for /admin/* routes.
//
// NOTE: firebase-admin does NOT run on the Edge runtime, so this proxy
// only checks for the PRESENCE of the session cookie and redirects to the
// login page when it is missing. The actual cryptographic verification of the
// session cookie + ADMIN_EMAILS allowlist happens in the nodejs runtime via
// verifyAdmin() (app/lib/adminAuth.js), called from the protected layout and
// every admin API route. Presence-only here is intentional and safe.

import { NextResponse } from "next/server";

const SESSION_COOKIE = "__session";

export function proxy(req) {
  const { pathname } = req.nextUrl;

  // The login page itself must stay public.
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const hasSession = req.cookies.has(SESSION_COOKIE);
  if (!hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
