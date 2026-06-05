// PATCH  /api/admin/collections/:collection/:id — update a doc.
// DELETE /api/admin/collections/:collection/:id — delete a doc.
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "../../../../../lib/adminAuth";
import { updateDoc, deleteDoc } from "../../../../../lib/adminCrud";
import { fieldsFor } from "../../../../../lib/collectionConfig";

export const runtime = "nodejs";

export async function PATCH(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { collection, id } = await params;
  const fields = fieldsFor(collection);
  if (!fields) return Response.json({ ok: false, error: "Unknown collection" }, { status: 404 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }

  try {
    const item = await updateDoc(collection, id, body, fields);
    revalidatePath("/", "layout");
    return Response.json({ ok: true, item });
  } catch (err) {
    console.error(`[admin/${collection}] PATCH failed:`, err.message);
    return Response.json({ ok: false, error: "Update failed." }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { collection, id } = await params;
  if (!fieldsFor(collection)) return Response.json({ ok: false, error: "Unknown collection" }, { status: 404 });

  try {
    await deleteDoc(collection, id);
    revalidatePath("/", "layout");
    return Response.json({ ok: true });
  } catch (err) {
    console.error(`[admin/${collection}] DELETE failed:`, err.message);
    return Response.json({ ok: false, error: "Delete failed." }, { status: 500 });
  }
}
