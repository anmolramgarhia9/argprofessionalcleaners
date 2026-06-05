"use client";

// Reusable image control for the admin panel: thumbnail preview + an "Upload"
// button (POSTs to the shared gallery upload route and stores the returned URL)
// + a manual URL input. Used by the homepage and services editors so the
// upload logic lives in one place.

import { useState } from "react";

export default function ImageField({ label, value, onChange, folder = "gallery" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function upload(file) {
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/gallery/upload", { method: "POST", body: fd });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error || "Upload failed");
      onChange(d.url);
    } catch (e) {
      setErr(e.message || "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="a-field image-field-container">
      {label && <label className="a-label">{label}</label>}
      <div className="image-field-row">
        {value ? (
          <img
            src={value}
            alt=""
            className="image-field-preview"
          />
        ) : (
          <div className="image-field-preview empty">none</div>
        )}
        <div className="image-field-controls">
          <input
            className="a-input image-field-input"
            placeholder="Image URL (/images/… or uploaded URL)"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
          />
          <label className="a-btn a-btn-sm image-field-upload-btn">
            {busy ? "Uploading…" : "Upload image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              style={{ display: "none" }}
              disabled={busy}
              onChange={(e) => upload(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>
      {err && <div className="a-msg error" style={{ marginTop: 6 }}>{err}</div>}
    </div>
  );
}
