// Shared lead-reading helpers for the admin API routes (nodejs runtime).
// Firestore can't do substring search, so we read the collection ordered by
// createdAt and filter in memory — fine for this dataset's scale.

import { getDb } from "./firebaseAdmin";

export const LEAD_STATUSES = ["new", "contacted", "quoted", "won", "lost"];

// Normalise a Firestore lead doc into a plain, serialisable object.
function serialize(doc) {
  const d = doc.data();
  const createdAt =
    d.createdAt?.toDate?.()?.toISOString?.() || d.ts || null;
  return {
    id: doc.id,
    name: d.name || "",
    email: d.email || "",
    phone: d.phone || "",
    service: d.service || "",
    suburb: d.suburb || "",
    bedrooms: d.bedrooms || "",
    bathrooms: d.bathrooms || "",
    date: d.date || "",
    notes: d.notes || "",
    adminNotes: d.adminNotes || "",
    source: d.source || "",
    status: d.status || "new",
    createdAt,
  };
}

export async function fetchAllLeads(limit = 2000) {
  const db = getDb();
  let snap;
  try {
    snap = await db.collection("leads").orderBy("createdAt", "desc").limit(limit).get();
  } catch {
    // Fallback if createdAt missing on some docs / no index.
    snap = await db.collection("leads").limit(limit).get();
  }
  const leads = snap.docs.map(serialize);
  // Stable sort newest-first by createdAt when present.
  leads.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  return leads;
}

export function applyFilters(leads, { status, service, q, from, to } = {}) {
  let out = leads;
  if (status) out = out.filter((l) => l.status === status);
  if (service) out = out.filter((l) => l.service === service);
  if (q) {
    const needle = q.toLowerCase();
    out = out.filter(
      (l) =>
        l.name.toLowerCase().includes(needle) ||
        l.email.toLowerCase().includes(needle) ||
        l.phone.toLowerCase().includes(needle) ||
        l.suburb.toLowerCase().includes(needle)
    );
  }
  if (from) out = out.filter((l) => (l.createdAt || "") >= from);
  if (to) out = out.filter((l) => (l.createdAt || "") <= to + "T23:59:59.999Z");
  return out;
}

export function toCsv(leads) {
  const cols = [
    "createdAt", "name", "email", "phone", "service", "suburb",
    "bedrooms", "bathrooms", "date", "status", "source", "notes", "adminNotes",
  ];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = cols.join(",");
  const rows = leads.map((l) => cols.map((c) => esc(l[c])).join(","));
  return [header, ...rows].join("\r\n");
}
