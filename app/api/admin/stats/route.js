// GET /api/admin/stats — dashboard aggregates computed server-side.
import { verifyAdmin } from "../../../lib/adminAuth";
import { fetchAllLeads, LEAD_STATUSES } from "../../../lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await verifyAdmin())) {
    return Response.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  try {
    const leads = await fetchAllLeads();

    const byStatus = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0]));
    const byService = {};
    const byDay = {};
    let last7 = 0;

    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

    for (const l of leads) {
      byStatus[l.status] = (byStatus[l.status] || 0) + 1;
      if (l.service) byService[l.service] = (byService[l.service] || 0) + 1;
      if (l.createdAt) {
        const day = l.createdAt.slice(0, 10);
        byDay[day] = (byDay[day] || 0) + 1;
        if (new Date(l.createdAt).getTime() >= sevenDaysAgo) last7 += 1;
      }
    }

    const topServices = Object.entries(byService)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([service, count]) => ({ service, count }));

    // Last 14 days timeline (oldest → newest).
    const timeline = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now - i * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      timeline.push({ day: d, count: byDay[d] || 0 });
    }

    return Response.json({
      ok: true,
      total: leads.length,
      last7,
      byStatus,
      topServices,
      timeline,
    });
  } catch (err) {
    console.error("[admin/stats] failed:", err.message);
    return Response.json({ ok: false, error: "Failed to load stats." }, { status: 500 });
  }
}
