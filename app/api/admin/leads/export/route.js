// GET /api/admin/leads/export — download filtered leads as CSV.
import { verifyAdmin } from "../../../../lib/adminAuth";
import { fetchAllLeads, applyFilters, toCsv } from "../../../../lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const filters = {
    status: searchParams.get("status") || "",
    service: searchParams.get("service") || "",
    q: searchParams.get("q") || "",
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
  };

  try {
    const leads = applyFilters(await fetchAllLeads(), filters);
    const csv = toCsv(leads);
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-export.csv"`,
      },
    });
  } catch (err) {
    console.error("[admin/leads/export] failed:", err.message);
    return Response.json({ ok: false, error: "Export failed." }, { status: 500 });
  }
}
