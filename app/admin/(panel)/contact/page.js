"use client";

import { useEffect, useState } from "react";

// Owners edit the business contact details (phone, email, address, etc.) here.
// Saved to Firestore content/contact via /api/admin/contact and shown live in
// the header, footer and contact page.
const FIELDS = [
  { key: "phone", label: "Phone (display format)", placeholder: "+61 415 159 143" },
  { key: "email", label: "Email address", placeholder: "you@example.com", type: "email" },
  { key: "addressStreet", label: "Street / suite", placeholder: "3 Breckenridge Road" },
  { key: "addressSuburb", label: "Suburb / city", placeholder: "Logan Reserve" },
  { key: "addressState", label: "State", placeholder: "QLD" },
  { key: "addressPostcode", label: "Postcode", placeholder: "4133" },
  { key: "hours", label: "Opening hours", placeholder: "Mon–Sun · 7:00am – 8:00pm" },
  { key: "abn", label: "ABN", placeholder: "88 000 000 000" },
  { key: "facebook", label: "Facebook URL", placeholder: "https://facebook.com/…", type: "url" },
];

export default function ContactAdmin() {
  const [content, setContent] = useState(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/contact")
      .then((r) => r.json())
      .then((d) => (d.ok ? setContent(d.content) : setError(d.error)))
      .catch(() => setError("Failed to load."));
  }, []);

  function set(key, value) {
    setContent((c) => ({ ...c, [key]: value }));
    setMsg("");
  }

  async function save() {
    setSaving(true);
    setError("");
    setMsg("");
    try {
      const res = await fetch("/api/admin/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error);
      setMsg("Saved — contact details are live across the site.");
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
        <h1 className="admin-h1">Contact details</h1>
        <p className="admin-sub">Phone, email and address shown in the header, footer and contact page.</p>

        <div className="a-panel">
          {FIELDS.map((f) => (
            <div className="a-field" key={f.key}>
              <div className="a-skeleton a-skeleton-text" style={{ width: 120, height: 10, marginBottom: 8 }} />
              <div className="a-skeleton a-skeleton-input" />
            </div>
          ))}

          <div className="a-skeleton a-skeleton-btn" style={{ width: 160, height: 38, marginTop: 12 }} />
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="admin-h1">Contact details</h1>
      <p className="admin-sub">Phone, email and address shown in the header, footer and contact page.</p>

      {error && <div className="a-msg error">{error}</div>}
      {msg && <div className="a-msg ok">{msg}</div>}

      <div className="a-panel">
        {FIELDS.map((f) => (
          <div className="a-field" key={f.key}>
            <label className="a-label">{f.label}</label>
            <input
              className="a-input"
              type={f.type || "text"}
              placeholder={f.placeholder}
              value={content[f.key] ?? ""}
              onChange={(e) => set(f.key, e.target.value)}
            />
          </div>
        ))}

        <button className="a-btn a-btn-primary" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save contact details"}
        </button>
      </div>
    </>
  );
}
