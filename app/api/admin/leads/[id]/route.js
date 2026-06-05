// PATCH  /api/admin/leads/:id — update status and/or admin notes.
// DELETE /api/admin/leads/:id — remove a lead.
import { verifyAdmin } from "../../../../lib/adminAuth";
import { getDb, FieldValue } from "../../../../lib/firebaseAdmin";
import { LEAD_STATUSES } from "../../../../lib/leads";

export const runtime = "nodejs";

export async function PATCH(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { id } = await params;

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const update = { updatedAt: FieldValue.serverTimestamp() };
  if (typeof body.status === "string") {
    if (!LEAD_STATUSES.includes(body.status)) {
      return Response.json({ ok: false, error: "Invalid status" }, { status: 400 });
    }
    update.status = body.status;
  }
  if (typeof body.adminNotes === "string") {
    update.adminNotes = body.adminNotes;
  }

  try {
    await getDb().collection("leads").doc(id).update(update);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[admin/leads] PATCH failed:", err.message);
    return Response.json({ ok: false, error: "Update failed." }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await getDb().collection("leads").doc(id).delete();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[admin/leads] DELETE failed:", err.message);
    return Response.json({ ok: false, error: "Delete failed." }, { status: 500 });
  }
}
