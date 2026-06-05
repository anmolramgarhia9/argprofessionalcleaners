// GET /api/site — public, lightweight site settings for client components
// (the header/sticky CTA are client components and can't read Firestore directly).
import { getHomeContent, getContact } from "../../lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [{ logoSrc }, contact] = await Promise.all([getHomeContent(), getContact()]);
    return Response.json({ ok: true, logoSrc: logoSrc || "/images/arg-logo.png", contact });
  } catch {
    return Response.json({ ok: true, logoSrc: "/images/arg-logo.png", contact: null });
  }
}
