// Session management for the admin panel.
//
// POST { idToken }  → verify Firebase ID token, enforce ADMIN_EMAILS allowlist,
//                     mint an httpOnly session cookie.
// DELETE            → clear the session cookie (logout).

import { cookies } from "next/headers";
import { getAdminAuth } from "../../../lib/firebaseAdmin";
import { isAllowedEmail, SESSION_COOKIE } from "../../../lib/adminAuth";

export const runtime = "nodejs";

// 5 days, in milliseconds / seconds.
const EXPIRES_MS = 60 * 60 * 24 * 5 * 1000;

export async function POST(req) {
  let idToken;
  try {
    ({ idToken } = await req.json());
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!idToken) {
    return Response.json({ ok: false, error: "Missing idToken" }, { status: 400 });
  }

  try {
    const adminAuth = getAdminAuth();
    const decoded = await adminAuth.verifyIdToken(idToken);

    if (!isAllowedEmail(decoded.email)) {
      return Response.json(
        { ok: false, error: "This account is not authorised for admin access." },
        { status: 403 }
      );
    }

    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: EXPIRES_MS,
    });

    const store = await cookies();
    store.set(SESSION_COOKIE, sessionCookie, {
      maxAge: EXPIRES_MS / 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return Response.json({ ok: true, email: decoded.email });
  } catch (err) {
    console.error("[admin/session] verify failed:", err.message);
    return Response.json(
      { ok: false, error: "Authentication failed." },
      { status: 401 }
    );
  }
}

export async function DELETE() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  return Response.json({ ok: true });
}
