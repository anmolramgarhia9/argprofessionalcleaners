// POST /api/admin/seed — populate Firestore content collections from the
// canonical defaults. Idempotent: only seeds collections/docs that are empty,
// so it never overwrites edits you've already made.
import { verifyAdmin } from "../../../lib/adminAuth";
import { getDb, FieldValue } from "../../../lib/firebaseAdmin";
import {
  DEFAULT_GALLERY, DEFAULT_FAQS, DEFAULT_SERVICES, DEFAULT_HOME,
} from "../../../lib/defaults";

export const runtime = "nodejs";

async function seedCollection(db, name, items) {
  const existing = await db.collection(name).limit(1).get();
  if (!existing.empty) return { [name]: "skipped (not empty)" };
  const batch = db.batch();
  items.forEach((item) => {
    const ref = db.collection(name).doc();
    batch.set(ref, { ...item, createdAt: FieldValue.serverTimestamp() });
  });
  await batch.commit();
  return { [name]: `seeded ${items.length}` };
}

export async function POST() {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  try {
    const db = getDb();
    const result = {};
    Object.assign(result, await seedCollection(db, "gallery", DEFAULT_GALLERY));
    Object.assign(result, await seedCollection(db, "faqs", DEFAULT_FAQS));
    Object.assign(result, await seedCollection(db, "services", DEFAULT_SERVICES));

    const homeRef = db.collection("content").doc("homepage");
    const home = await homeRef.get();
    if (!home.exists) {
      await homeRef.set({ ...DEFAULT_HOME, updatedAt: FieldValue.serverTimestamp() });
      result.homepage = "seeded";
    } else {
      result.homepage = "skipped (exists)";
    }

    return Response.json({ ok: true, result });
  } catch (err) {
    console.error("[admin/seed] failed:", err.message);
    return Response.json({ ok: false, error: "Seed failed: " + err.message }, { status: 500 });
  }
}
