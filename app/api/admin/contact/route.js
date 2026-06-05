// GET /api/admin/contact — current business contact details (merged w/ defaults).
// PUT /api/admin/contact — save contact details. Admin-only; whitelisted,
// trimmed and length-capped to prevent oversized/garbage writes.
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "../../../lib/adminAuth";
import { getDb, FieldValue } from "../../../lib/firebaseAdmin";
import { DEFAULT_CONTACT } from "../../../lib/defaults";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS = Object.keys(DEFAULT_CONTACT);
const MAX_LEN = 300;

export async function GET() {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  try {
    const doc = await getDb().collection("content").doc("contact").get();
    const data = doc.exists ? { ...DEFAULT_CONTACT, ...doc.data() } : DEFAULT_CONTACT;
    delete data.updatedAt;
    return Response.json({ ok: true, content: data });
  } catch (err) {
    console.error("[admin/contact] GET failed:", err.message);
    return Response.json({ ok: false, error: "Failed to load." }, { status: 500 });
  }
}

export async function PUT(req) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  // Whitelist + trim + cap length. Only known string fields are persisted.
  // The Facebook URL is rendered into an href, so block unsafe schemes.
  const data = {};
  for (const f of FIELDS) {
    if (body[f] === undefined) continue;
    let v = String(body[f]).trim().slice(0, MAX_LEN);
    if (f === "facebook" && v && !/^https?:\/\//i.test(v)) v = "";
    data[f] = v;
  }

  try {
    await getDb().collection("content").doc("contact").set(
      { ...data, updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
    // Contact lives in the root layout — refresh every public page immediately.
    revalidatePath("/", "layout");
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[admin/contact] PUT failed:", err.message);
    return Response.json({ ok: false, error: "Save failed." }, { status: 500 });
  }
}
