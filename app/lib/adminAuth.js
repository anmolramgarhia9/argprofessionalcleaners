// Server-side admin auth helpers (nodejs runtime only).
//
// Security model:
//   1. Client logs in with Firebase Auth (email/password or Google).
//   2. The ID token is exchanged for an httpOnly session cookie via
//      /api/admin/session (createSessionCookie), but ONLY if the email is
//      on the ADMIN_EMAILS allowlist.
//   3. Every protected page / mutation route calls verifyAdmin() which
//      re-verifies the session cookie AND re-checks the allowlist.
//
// ADMIN_EMAILS = comma-separated list of allowed admin emails.

import { cookies } from "next/headers";
import { getAdminAuth } from "./firebaseAdmin";

export const SESSION_COOKIE = "__session";

export function allowedEmails() {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedEmail(email) {
  if (!email) return false;
  const list = allowedEmails();
  // If no allowlist is configured, deny everyone (fail closed).
  if (list.length === 0) return false;
  return list.includes(email.toLowerCase());
}

// Verifies the session cookie and allowlist. Returns the decoded admin
// { uid, email } on success, or null if unauthenticated / not allowed.
export async function verifyAdmin() {
  const store = await cookies();
  const session = store.get(SESSION_COOKIE)?.value;
  if (!session) return null;

  try {
    const decoded = await getAdminAuth().verifySessionCookie(session, true);
    if (!isAllowedEmail(decoded.email)) return null;
    return { uid: decoded.uid, email: decoded.email };
  } catch {
    return null;
  }
}
