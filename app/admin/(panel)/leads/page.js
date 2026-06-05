"use client";

import { useCallback, useEffect, useState } from "react";

const STATUSES = ["new", "contacted", "quoted", "won", "lost"];

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [services, setServices] = useState([]);
  const [filters, setFilters] = useState({ q: "", status: "", service: "", from: "", to: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");

  const query = useCallback(() => {
    const p = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && p.set(k, v));
    return p.toString();
  }, [filters]);

  const load = useCallback(() => {
    fetch(`/api/admin/leads?${query()}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) { setLeads(d.leads); setServices(d.services); setError(""); }
        else setError(d.error);
      })
      .catch(() => setError("Failed to load leads."))
      .finally(() => setLoading(false));
  }, [query]);

  useEffect(() => { load(); }, [load]);

  async function updateLead(id, patch) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const d = await res.json();
    if (!d.ok) { setError(d.error || "Update failed."); return false; }
    setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    return true;
  }

  async function deleteLead(id) {
    if (!confirm("Delete this lead permanently?")) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    const d = await res.json();
    if (!d.ok) { setError(d.error || "Delete failed."); return; }
    setLeads((cur) => cur.filter((l) => l.id !== id));
  }

  function openNotes(lead) {
    setOpenId(lead.id);
    setNoteDraft(lead.adminNotes || "");
  }
  async function saveNotes() {
    if (await updateLead(openId, { adminNotes: noteDraft })) setOpenId(null);
  }

  return (
    <>
      <h1 className="admin-h1">Leads</h1>
      <p className="admin-sub">{leads.length} shown. Search, filter, update status and export.</p>

      {error && <div className="a-msg error">{error}</div>}

      <div className="a-panel leads-filters-panel">
        <div className="leads-filters-row">
          <div className="a-field filter-q">
            <label className="a-label">Search</label>
            <input className="a-input" placeholder="Name, email, phone, suburb…"
              value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
          </div>
          <div className="a-field filter-status">
            <label className="a-label">Status</label>
            <select className="a-select" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="">All</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="a-field filter-service">
            <label className="a-label">Service</label>
            <select className="a-select" value={filters.service} onChange={(e) => setFilters({ ...filters, service: e.target.value })}>
              <option value="">All</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="a-field filter-date">
            <label className="a-label">From</label>
            <input type="date" className="a-input" value={filters.from} onChange={(e) => setFilters({ ...filters, from: e.target.value })} />
          </div>
          <div className="a-field filter-date">
            <label className="a-label">To</label>
            <input type="date" className="a-input" value={filters.to} onChange={(e) => setFilters({ ...filters, to: e.target.value })} />
          </div>
          <div className="leads-filters-actions">
            <button className="a-btn a-btn-ghost filter-clear-btn" onClick={() => setFilters({ q: "", status: "", service: "", from: "", to: "" })}>Clear</button>
            <a className="a-btn a-btn-primary filter-export-btn" href={`/api/admin/leads/export?${query()}`}>Export CSV</a>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="a-table-wrap leads-desktop-table">
        <table className="a-table">
          <thead>
            <tr>
              <th>Date</th><th>Name</th><th>Contact</th><th>Service</th>
              <th>Property</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx}>
                  <td><div className="a-skeleton a-skeleton-text" style={{ width: 70 }} /></td>
                  <td>
                    <div className="a-skeleton a-skeleton-text" style={{ width: 100, fontWeight: "bold" }} />
                    <div className="a-skeleton a-skeleton-text" style={{ width: 60, height: 10 }} />
                  </td>
                  <td>
                    <div className="a-skeleton a-skeleton-text" style={{ width: 110 }} />
                    <div className="a-skeleton a-skeleton-text" style={{ width: 130 }} />
                  </td>
                  <td><div className="a-skeleton a-skeleton-text" style={{ width: 120 }} /></td>
                  <td>
                    <div className="a-skeleton a-skeleton-text" style={{ width: 80 }} />
                    <div className="a-skeleton a-skeleton-text" style={{ width: 90 }} />
                  </td>
                  <td><div className="a-skeleton a-skeleton-text" style={{ width: 80, height: 28 }} /></td>
                  <td>
                    <div className="a-skeleton a-skeleton-btn" style={{ marginRight: 6 }} />
                    <div className="a-skeleton a-skeleton-btn" style={{ width: 40 }} />
                  </td>
                </tr>
              ))
            ) : leads.length === 0 ? (
              <tr><td colSpan={7} className="a-empty">No leads match these filters.</td></tr>
            ) : leads.map((l) => (
              <tr key={l.id}>
                <td>{l.createdAt ? new Date(l.createdAt).toLocaleDateString("en-AU") : "—"}</td>
                <td>
                  <b>{l.name}</b>
                  {l.suburb && <div style={{ color: "var(--a-text-mid)", fontSize: "0.8rem" }}>{l.suburb}</div>}
                </td>
                <td style={{ fontSize: "0.82rem" }}>
                  <a href={`tel:${l.phone}`} style={{ color: "var(--a-cyan)" }}>{l.phone}</a><br />
                  <a href={`mailto:${l.email}`} style={{ color: "var(--a-cyan)" }}>{l.email}</a>
                </td>
                <td>{l.service}</td>
                <td style={{ fontSize: "0.82rem" }}>
                  {(l.bedrooms || l.bathrooms) ? `${l.bedrooms||"?"} bed / ${l.bathrooms||"?"} bath` : "—"}
                  {l.date && <div style={{ color: "var(--a-text-mid)" }}>Pref: {l.date}</div>}
                </td>
                <td>
                  <select className="a-select a-btn-sm" value={l.status}
                    onChange={(e) => updateLead(l.id, { status: e.target.value })}
                    style={{ width: "auto" }}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td style={{ whiteSpace: "nowrap" }}>
                  <button className="a-btn a-btn-ghost a-btn-sm" onClick={() => openNotes(l)}>
                    Notes{l.adminNotes ? " •" : ""}
                  </button>{" "}
                  <button className="a-btn a-btn-danger a-btn-sm" onClick={() => deleteLead(l.id)}>Del</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="leads-mobile-list">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="lead-mobile-card">
              <div className="lead-card-header">
                <div className="lead-card-title-block" style={{ width: "60%" }}>
                  <div className="a-skeleton a-skeleton-text" style={{ height: 18, width: "80%" }} />
                  <div className="a-skeleton a-skeleton-text" style={{ height: 14, width: "40%", marginTop: 4 }} />
                </div>
                <div className="a-skeleton a-skeleton-text" style={{ width: 70, height: 14 }} />
              </div>
              <div className="lead-card-content">
                {[1, 2, 3, 4].map((i) => (
                  <div className="lead-card-info-row" key={i}>
                    <div className="a-skeleton a-skeleton-text" style={{ width: 60 }} />
                    <div className="a-skeleton a-skeleton-text" style={{ width: 120 }} />
                  </div>
                ))}
              </div>
              <div className="lead-card-footer">
                <div className="a-skeleton a-skeleton-text" style={{ width: 110, height: 28 }} />
                <div style={{ display: "flex", gap: 6 }}>
                  <div className="a-skeleton a-skeleton-btn" style={{ width: 50, height: 28 }} />
                  <div className="a-skeleton a-skeleton-btn" style={{ width: 40, height: 28 }} />
                </div>
              </div>
            </div>
          ))
        ) : leads.length === 0 ? (
          <div className="a-panel a-empty" style={{ textAlign: "center", padding: "2rem" }}>No leads match these filters.</div>
        ) : leads.map((l) => (
          <div key={l.id} className="lead-mobile-card">
            {/* Card Header */}
            <div className="lead-card-header">
              <div className="lead-card-title-block">
                <h3 className="lead-card-name">{l.name}</h3>
                {l.suburb && <span className="lead-card-suburb">{l.suburb}</span>}
              </div>
              <span className="lead-card-date">
                {l.createdAt ? new Date(l.createdAt).toLocaleDateString("en-AU") : "—"}
              </span>
            </div>

            {/* Card Content Grid */}
            <div className="lead-card-content">
              {/* Service Details */}
              <div className="lead-card-info-row">
                <span className="info-label">Service</span>
                <span className="info-value service-highlight">{l.service}</span>
              </div>

              {/* Property Details */}
              <div className="lead-card-info-row">
                <span className="info-label">Property</span>
                <span className="info-value">
                  {(l.bedrooms || l.bathrooms) ? `${l.bedrooms||"?"} bed / ${l.bathrooms||"?"} bath` : "—"}
                  {l.date && <span className="pref-date"> (Pref: {l.date})</span>}
                </span>
              </div>

              {/* Contact Details */}
              <div className="lead-card-info-row">
                <span className="info-label">Phone</span>
                <span className="info-value">
                  <a href={`tel:${l.phone}`} className="lead-contact-link">{l.phone}</a>
                </span>
              </div>

              <div className="lead-card-info-row">
                <span className="info-label">Email</span>
                <span className="info-value">
                  <a href={`mailto:${l.email}`} className="lead-contact-link email-link">{l.email}</a>
                </span>
              </div>
            </div>

            {/* Card Footer / Actions */}
            <div className="lead-card-footer">
              <div className="lead-card-status-block">
                <span className="status-label">Status</span>
                <select className="a-select a-btn-sm lead-status-select" value={l.status}
                  onChange={(e) => updateLead(l.id, { status: e.target.value })}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="lead-card-actions">
                <button className="a-btn a-btn-ghost a-btn-sm" onClick={() => openNotes(l)}>
                  Notes{l.adminNotes ? " •" : ""}
                </button>
                <button className="a-btn a-btn-danger a-btn-sm" onClick={() => deleteLead(l.id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {openId && (
        <div onClick={() => setOpenId(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "grid", placeItems: "center", padding: "1rem", zIndex: 50 }}>
          <div onClick={(e) => e.stopPropagation()} className="a-panel" style={{ maxWidth: 460, width: "100%", margin: 0 }}>
            <h2 className="a-panel-title">Internal notes</h2>
            <textarea className="a-textarea" value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} placeholder="Private notes about this lead…" />
            <div className="a-row" style={{ justifyContent: "flex-end", marginTop: "1rem" }}>
              <button className="a-btn a-btn-ghost" onClick={() => setOpenId(null)}>Cancel</button>
              <button className="a-btn a-btn-primary" onClick={saveNotes}>Save notes</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
