"use client";

import { useEffect, useState } from "react";
import ImageField from "../ImageField";

export default function HomepageAdmin() {
  const [content, setContent] = useState(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    fetch("/api/admin/homepage")
      .then((r) => r.json())
      .then((d) => (d.ok ? setContent(d.content) : setError(d.error)))
      .catch(() => setError("Failed to load."));
  }, []);

  function set(key, value) {
    setContent((c) => ({ ...c, [key]: value }));
    setMsg("");
    setDirty(true);
  }

  function setPill(i, value) {
    setContent((c) => {
      const pills = [...(c.trustPills || ["", "", ""])];
      pills[i] = value;
      return { ...c, trustPills: pills };
    });
    setMsg("");
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    setError("");
    setMsg("");
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error);
      setMsg("Saved — changes are live on the homepage.");
      setDirty(false);
    } catch (err) {
      setError(err.message || "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  if (error && !content) return <div className="a-msg error">{error}</div>;
  if (!content) {
    return (
      <>
        {/* Page header */}
        <div className="hp-page-header">
          <div>
            <div className="a-skeleton a-skeleton-title" style={{ width: 140 }} />
            <div className="a-skeleton a-skeleton-sub" style={{ width: 350, display: "block" }} />
          </div>
          <div className="a-skeleton a-skeleton-btn" style={{ width: 100, height: 36 }} />
        </div>

        {/* Section cards skeletons */}
        {Array.from({ length: 3 }).map((_, sIdx) => (
          <div className="hp-section" key={sIdx}>
            <div className="hp-section-label">
              <div className="a-skeleton" style={{ width: 30, height: 30, borderRadius: 7 }} />
              <div style={{ flex: 1, marginLeft: 8 }}>
                <div className="a-skeleton a-skeleton-title" style={{ width: 120, height: 14, marginBottom: 4 }} />
                <div className="a-skeleton a-skeleton-sub" style={{ width: 220, height: 10, marginBottom: 0 }} />
              </div>
            </div>
            <div className="hp-section-body">
              <div className="hp-field">
                <div className="a-skeleton" style={{ width: 100, height: 10, marginBottom: 6 }} />
                <div className="a-skeleton a-skeleton-input" />
              </div>
              <div className="hp-field-row hp-field-row-3" style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                {[1, 2, 3].map((f) => (
                  <div className="hp-field" style={{ flex: 1 }} key={f}>
                    <div className="a-skeleton" style={{ width: 80, height: 10, marginBottom: 6 }} />
                    <div className="a-skeleton a-skeleton-input" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </>
    );
  }

  const pills = content.trustPills || ["", "", ""];

  return (
    <>
      {/* Page header */}
      <div className="hp-page-header">
        <div>
          <h1 className="admin-h1">Homepage</h1>
          <p className="admin-sub">Edit the hero headline, pricing, trust badges, stats and images.</p>
        </div>
        <button
          className={`hp-save-btn${dirty ? " ready" : ""}`}
          onClick={save}
          disabled={saving || !dirty}
        >
          {saving ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Saving…
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {dirty ? "Save changes" : "Saved"}
            </>
          )}
        </button>
      </div>

      {error && <div className="a-msg error">{error}</div>}
      {msg && <div className="a-msg ok">{msg}</div>}

      {/* ── SECTION: Hero Text ─────────────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">Hero Headline</span>
            <span className="hp-section-desc">The large title text on the homepage hero</span>
          </div>
        </div>
        <div className="hp-section-body">
          <div className="hp-field-row">
            <div className="hp-field">
              <label className="hp-label">Eyebrow badge text</label>
              <input className="hp-input" placeholder="e.g. Same-Week Bookings · Brisbane-Wide" value={content.heroEyebrow ?? ""} onChange={(e) => set("heroEyebrow", e.target.value)} />
            </div>
          </div>
          <div className="hp-field-row hp-field-row-3">
            <div className="hp-field">
              <label className="hp-label">Title — Line 1</label>
              <input className="hp-input" placeholder="e.g. Brisbane's" value={content.heroTitleTop ?? ""} onChange={(e) => set("heroTitleTop", e.target.value)} />
            </div>
            <div className="hp-field">
              <label className="hp-label">Title — Emphasised line</label>
              <input className="hp-input hp-input-em" placeholder="e.g. 100% Bond Back" value={content.heroTitleEm ?? ""} onChange={(e) => set("heroTitleEm", e.target.value)} />
            </div>
            <div className="hp-field">
              <label className="hp-label">Title — Line 3</label>
              <input className="hp-input" placeholder="e.g. Cleaners." value={content.heroTitleBottom ?? ""} onChange={(e) => set("heroTitleBottom", e.target.value)} />
            </div>
          </div>
          <div className="hp-field">
            <label className="hp-label">Hero body paragraph</label>
            <textarea className="hp-textarea" rows={3} placeholder="Short supporting paragraph under the headline" value={content.heroBody ?? ""} onChange={(e) => set("heroBody", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── SECTION: Pricing & Stats ───────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">Pricing & Stats</span>
            <span className="hp-section-desc">Numbers shown in the price box and counter badge</span>
          </div>
        </div>
        <div className="hp-section-body">
          <div className="hp-field-row hp-field-row-3">
            <div className="hp-field">
              <label className="hp-label">Bond clean from (number only)</label>
              <div className="hp-input-prefix-wrap">
                <span className="hp-input-prefix">$</span>
                <input className="hp-input hp-input-prefixed" type="number" placeholder="300" value={content.bondPrice ?? ""} onChange={(e) => set("bondPrice", e.target.value)} />
              </div>
            </div>
            <div className="hp-field">
              <label className="hp-label">Hourly / commercial (number only)</label>
              <div className="hp-input-prefix-wrap">
                <span className="hp-input-prefix">$</span>
                <input className="hp-input hp-input-prefixed" type="number" placeholder="55" value={content.hourlyPrice ?? ""} onChange={(e) => set("hourlyPrice", e.target.value)} />
              </div>
            </div>
            <div className="hp-field">
              <label className="hp-label">Jobs completed (number)</label>
              <input className="hp-input" type="number" placeholder="e.g. 0 (leave blank to hide)" value={content.jobsCompleted ?? ""} onChange={(e) => set("jobsCompleted", e.target.value)} />
            </div>
          </div>
          <div className="hp-field" style={{ maxWidth: 280 }}>
            <label className="hp-label">Jobs counter label</label>
            <input className="hp-input" placeholder="e.g. Cleans completed" value={content.jobsLabel ?? ""} onChange={(e) => set("jobsLabel", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── SECTION: Trust Badges ──────────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">Trust Badges</span>
            <span className="hp-section-desc">Short credibility labels shown below the hero CTA</span>
          </div>
        </div>
        <div className="hp-section-body">
          <div className="hp-field-row hp-field-row-3">
            {[0, 1, 2].map((i) => (
              <div className="hp-field" key={i}>
                <label className="hp-label">Badge {i + 1}</label>
                <input className="hp-input" placeholder={["100% Bond Back Guarantee", "72-Hr Re-Clean Shield", "REA Checklist Compliant"][i]} value={pills[i] || ""} onChange={(e) => setPill(i, e.target.value)} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SECTION: Logo ─────────────────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">Logo</span>
            <span className="hp-section-desc">Shown in the site header and footer</span>
          </div>
        </div>
        <div className="hp-section-body">
          <ImageField label="Site logo (header & footer)" folder="logo" value={content.logoSrc} onChange={(v) => set("logoSrc", v)} />
        </div>
      </div>

      {/* ── SECTION: Hero Images ──────────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">Hero Images</span>
            <span className="hp-section-desc">The two floating photo cards on the homepage</span>
          </div>
        </div>
        <div className="hp-section-body">
          <div className="hp-image-pair">
            <div className="hp-image-block">
              <p className="hp-image-block-label">Main card (large)</p>
              <ImageField label="Hero image 1" folder="hero" value={content.heroImg1} onChange={(v) => set("heroImg1", v)} />
              <div className="hp-field" style={{ marginTop: "0.65rem" }}>
                <label className="hp-label">Alt text</label>
                <input className="hp-input" value={content.heroImg1Alt ?? ""} onChange={(e) => set("heroImg1Alt", e.target.value)} />
              </div>
            </div>
            <div className="hp-image-block">
              <p className="hp-image-block-label">Secondary card (small)</p>
              <ImageField label="Hero image 2" folder="hero" value={content.heroImg2} onChange={(v) => set("heroImg2", v)} />
              <div className="hp-field" style={{ marginTop: "0.65rem" }}>
                <label className="hp-label">Alt text</label>
                <input className="hp-input" value={content.heroImg2Alt ?? ""} onChange={(e) => set("heroImg2Alt", e.target.value)} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION: Why ARG Panels ───────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">"Why ARG" Panels</span>
            <span className="hp-section-desc">The three feature panels below the hero</span>
          </div>
        </div>
        <div className="hp-section-body">
          <div className="hp-why-grid">
            {[1, 2, 3].map((n) => (
              <div className="hp-image-block" key={n}>
                <p className="hp-image-block-label">Panel {n}</p>
                <ImageField label={`Image ${n}`} folder="why" value={content[`whyImg${n}`]} onChange={(v) => set(`whyImg${n}`, v)} />
                <div className="hp-field" style={{ marginTop: "0.65rem" }}>
                  <label className="hp-label">Panel label</label>
                  <input className="hp-input" placeholder="e.g. Streak-Free Windows" value={content[`whyLabel${n}`] ?? ""} onChange={(e) => set(`whyLabel${n}`, e.target.value)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SECTION: About Page ───────────────────── */}
      <div className="hp-section">
        <div className="hp-section-label">
          <div className="hp-section-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </div>
          <div>
            <span className="hp-section-title">About Page</span>
            <span className="hp-section-desc">Hero image on the About us page</span>
          </div>
        </div>
        <div className="hp-section-body">
          <ImageField label="About hero image" folder="about" value={content.aboutHeroImg} onChange={(v) => set("aboutHeroImg", v)} />
          <div className="hp-field" style={{ marginTop: "0.65rem" }}>
            <label className="hp-label">Alt text</label>
            <input className="hp-input" value={content.aboutHeroImgAlt ?? ""} onChange={(e) => set("aboutHeroImgAlt", e.target.value)} />
          </div>
        </div>
      </div>

      {/* Bottom save bar */}
      <div className="hp-bottom-bar">
        <span className="hp-bottom-status">
          {dirty ? "You have unsaved changes" : msg ? "All changes saved" : ""}
        </span>
        <button className={`hp-save-btn${dirty ? " ready" : ""}`} onClick={save} disabled={saving || !dirty}>
          {saving ? "Saving…" : dirty ? "Save all changes" : "Saved"}
        </button>
      </div>
    </>
  );
}
