// GET /api/admin/homepage — current homepage content (merged with defaults).
// PUT /api/admin/homepage — save homepage content.
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "../../../lib/adminAuth";
import { getDb, FieldValue } from "../../../lib/firebaseAdmin";
import { DEFAULT_HOME } from "../../../lib/defaults";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS = Object.keys(DEFAULT_HOME);
// Image/URL fields rendered into src — block unsafe schemes.
const URL_KEYS = new Set(["logoSrc", "heroImg1", "heroImg2", "whyImg1", "whyImg2", "whyImg3", "aboutHeroImg"]);

function sanitize(field, value) {
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((x) => String(x).trim().slice(0, 200));
  }
  if (typeof value === "boolean" || typeof value === "number") return value;
  let s = String(value).trim().slice(0, 5000);
  if (URL_KEYS.has(field) && s && !/^(\/|https?:\/\/)/i.test(s)) s = "";
  return s;
}

export async function GET() {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  try {
    const doc = await getDb().collection("content").doc("homepage").get();
    const data = doc.exists ? { ...DEFAULT_HOME, ...doc.data() } : DEFAULT_HOME;
    delete data.updatedAt;
    return Response.json({ ok: true, content: data });
  } catch (err) {
    console.error("[admin/homepage] GET failed:", err.message);
    return Response.json({ ok: false, error: "Failed to load." }, { status: 500 });
  }
}

export async function PUT(req) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  const data = {};
  for (const f of FIELDS) if (body[f] !== undefined) data[f] = sanitize(f, body[f]);

  try {
    await getDb().collection("content").doc("homepage").set(
      { ...data, updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
    // Logo + homepage content surface site-wide via the root layout.
    revalidatePath("/", "layout");
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[admin/homepage] PUT failed:", err.message);
    return Response.json({ ok: false, error: "Save failed." }, { status: 500 });
  }
}
