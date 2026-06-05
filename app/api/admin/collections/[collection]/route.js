// GET  /api/admin/collections/:collection — list all docs (incl. hidden).
// POST /api/admin/collections/:collection — create a doc.
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "../../../../lib/adminAuth";
import { listDocs, createDoc } from "../../../../lib/adminCrud";
import { fieldsFor } from "../../../../lib/collectionConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { collection } = await params;
  const fields = fieldsFor(collection);
  if (!fields) return Response.json({ ok: false, error: "Unknown collection" }, { status: 404 });

  try {
    return Response.json({ ok: true, items: await listDocs(collection) });
  } catch (err) {
    console.error(`[admin/${collection}] GET failed:`, err.message);
    return Response.json({ ok: false, error: "Failed to load." }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { collection } = await params;
  const fields = fieldsFor(collection);
  if (!fields) return Response.json({ ok: false, error: "Unknown collection" }, { status: 404 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  try {
    const item = await createDoc(collection, body, fields);
    revalidatePath("/", "layout");
    return Response.json({ ok: true, item });
  } catch (err) {
    console.error(`[admin/${collection}] POST failed:`, err.message);
    return Response.json({ ok: false, error: "Create failed." }, { status: 500 });
  }
}
