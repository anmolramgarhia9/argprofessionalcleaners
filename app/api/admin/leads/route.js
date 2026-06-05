// GET /api/admin/leads — filtered lead list for the admin table.
import { verifyAdmin } from "../../../lib/adminAuth";
import { fetchAllLeads, applyFilters } from "../../../lib/leads";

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
    const all = await fetchAllLeads();
    const leads = applyFilters(all, filters);
    // Distinct services for the filter dropdown.
    const services = [...new Set(all.map((l) => l.service).filter(Boolean))].sort();
    return Response.json({ ok: true, leads, services, total: all.length });
  } catch (err) {
    console.error("[admin/leads] GET failed:", err.message);
    return Response.json({ ok: false, error: "Failed to load leads." }, { status: 500 });
  }
}
