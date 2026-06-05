"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [seedMsg, setSeedMsg] = useState("");
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((d) => (d.ok ? setStats(d) : setError(d.error)))
      .catch(() => setError("Failed to load stats."));
  }, []);

  async function seed() {
    setSeeding(true);
    setSeedMsg("");
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error);
      setSeedMsg("Done: " + Object.entries(d.result).map(([k, v]) => `${k} — ${v}`).join("; "));
    } catch (err) {
      setSeedMsg("Error: " + (err.message || "seed failed"));
    } finally {
      setSeeding(false);
    }
  }

  if (error) return <div className="a-msg error">{error}</div>;
  if (!stats) {
    return (
      <>
        <div className="dash-header">
          <div>
            <div className="a-skeleton a-skeleton-title" style={{ width: 140 }} />
            <div className="a-skeleton a-skeleton-sub" style={{ width: 250, display: "block" }} />
          </div>
        </div>

        {/* Stat cards skeleton */}
        <div className="a-cards">
          {[1, 2, 3, 4].map((i) => (
            <div className="a-card" key={i}>
              <div className="a-skeleton a-skeleton-stat-num" />
              <div className="a-skeleton a-skeleton-stat-label" style={{ display: "block" }} />
            </div>
          ))}
        </div>

        {/* Chart panel skeleton */}
        <div className="a-panel a-chart-panel">
          <div className="a-skeleton a-skeleton-title" style={{ width: 200, marginBottom: "1.5rem" }} />
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end", height: 120, paddingBottom: 20 }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="a-skeleton" style={{ flex: 1, height: `${30 + ((i * 17) % 70)}px`, borderRadius: 4 }} />
            ))}
          </div>
        </div>

        {/* Status + Services grid skeleton */}
        <div className="a-dashboard-grid">
          <div className="a-panel">
            <div className="a-skeleton a-skeleton-title" style={{ width: 120, marginBottom: "1.25rem" }} />
            {Array.from({ length: 5 }).map((_, i) => (
              <div className="a-skeleton-progress-row" key={i}>
                <div className="a-skeleton a-skeleton-pill" />
                <div className="a-skeleton a-skeleton-bar-track" />
                <div className="a-skeleton a-skeleton-bar-count" />
              </div>
            ))}
          </div>

          <div className="a-panel">
            <div className="a-skeleton a-skeleton-title" style={{ width: 140, marginBottom: "1.25rem" }} />
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="a-skeleton-progress-row" key={i}>
                <div className="a-skeleton" style={{ width: 120, height: 16 }} />
                <div className="a-skeleton a-skeleton-bar-track" />
                <div className="a-skeleton a-skeleton-bar-count" />
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  const maxDay = Math.max(1, ...stats.timeline.map((t) => t.count));

  return (
    <>
      <div className="dash-header">
        <div>
          <h1 className="admin-h1">Dashboard</h1>
          <p className="admin-sub">Overview of incoming leads and activity.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="a-cards">
        <div className="a-card">
          <div className="a-card-num">{stats.total}</div>
          <div className="a-card-label">Total leads</div>
        </div>
        <div className="a-card">
          <div className="a-card-num">{stats.last7}</div>
          <div className="a-card-label">Last 7 days</div>
        </div>
        <div className="a-card">
          <div className="a-card-num">{stats.byStatus.new || 0}</div>
          <div className="a-card-label">New / unactioned</div>
        </div>
        <div className="a-card">
          <div className="a-card-num">{stats.byStatus.won || 0}</div>
          <div className="a-card-label">Won</div>
        </div>
      </div>

      {/* Chart */}
      <div className="a-panel a-chart-panel">
        <h2 className="a-panel-title">Leads — last 14 days</h2>
        <div className="a-chart-wrapper">
          <div className="a-chart-grid">
            <div className="a-chart-grid-line" />
            <div className="a-chart-grid-line" />
            <div className="a-chart-grid-line" />
            <div className="a-chart-grid-line" />
          </div>
          <div className="a-chart-bars">
            {stats.timeline.map((t) => (
              <div key={t.day} className="a-chart-bar-container" title={`${t.day}: ${t.count} leads`}>
                <span className="a-chart-val">{t.count || ""}</span>
                <div className="a-chart-bar-track">
                  <div
                    className={`a-chart-bar${t.count ? " active" : ""}`}
                    style={{ height: `${(t.count / maxDay) * 100}%` }}
                  />
                </div>
                <span className="a-chart-label">{t.day.slice(5).replace("-", "/")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status + Services */}
      <div className="a-dashboard-grid">
        <div className="a-panel">
          <h2 className="a-panel-title">By status</h2>
          <div className="a-status-list">
            {Object.entries(stats.byStatus).map(([s, n]) => (
              <div key={s} className="a-status-row">
                <span className={`a-pill ${s}`}>{s}</span>
                <div className="a-status-line-wrapper">
                  <div className="a-status-line-bg">
                    <div
                      className={`a-status-line-fill ${s}`}
                      style={{ width: `${stats.total > 0 ? (n / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
                <span className="a-status-count">{n}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="a-panel">
          <h2 className="a-panel-title">Top services</h2>
          {stats.topServices.length === 0 ? (
            <p className="a-empty" style={{ padding: "1rem 0", textAlign: "left" }}>No data yet.</p>
          ) : (
            <div className="a-services-list">
              {stats.topServices.map((t) => {
                const maxCount = Math.max(1, ...stats.topServices.map((x) => x.count));
                return (
                  <div key={t.service} className="a-service-row">
                    <span className="a-service-name">{t.service}</span>
                    <div className="a-service-line-wrapper">
                      <div className="a-service-line-bg">
                        <div
                          className="a-service-line-fill"
                          style={{ width: `${(t.count / maxCount) * 100}%` }}
                        />
                      </div>
                    </div>
                    <span className="a-service-count">{t.count}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Seed */}
      <div className="a-panel">
        <h2 className="a-panel-title">Content setup</h2>
        <p style={{ fontSize: "0.875rem", color: "var(--a-text-mid)", marginBottom: "1rem", lineHeight: 1.6 }}>
          One-time: copy the site&apos;s current gallery, FAQ, services and homepage text into Firestore so you can edit them. Safe to re-run — it only fills empty collections.
        </p>
        {seedMsg && <div className={`a-msg ${seedMsg.startsWith("Error") ? "error" : "ok"}`}>{seedMsg}</div>}
        <button className="a-btn a-btn-primary" onClick={seed} disabled={seeding}>
          {seeding ? "Seeding…" : "Seed default content"}
        </button>
      </div>
    </>
  );
}
