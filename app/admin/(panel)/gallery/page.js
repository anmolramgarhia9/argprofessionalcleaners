"use client";

import { useEffect, useRef, useState } from "react";

export default function GalleryAdmin() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  function load() {
    fetch("/api/admin/collections/gallery")
      .then((r) => r.json())
      .then((d) => (d.ok ? setItems(sort(d.items)) : setError(d.error)))
      .catch(() => setError("Failed to load."))
      .finally(() => setLoading(false));
  }
  useEffect(load, []);

  function sort(list) {
    return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  function setField(id, field, value) {
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, [field]: value, _dirty: true } : i)));
  }

  async function save(item) {
    const res = await fetch(`/api/admin/collections/gallery/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        caption: item.caption, category: item.category,
        order: Number(item.order) || 0, visible: item.visible !== false,
      }),
    });
    const d = await res.json();
    if (!d.ok) return setError(d.error);
    setItems((cur) => sort(cur.map((i) => (i.id === item.id ? { ...i, _dirty: false } : i))));
  }

  async function remove(id) {
    if (!confirm("Remove this image from the gallery?")) return;
    const res = await fetch(`/api/admin/collections/gallery/${id}`, { method: "DELETE" });
    const d = await res.json();
    if (!d.ok) return setError(d.error);
    setItems((cur) => cur.filter((i) => i.id !== id));
  }

  async function handleFiles(files) {
    const file = files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const up = await fetch("/api/admin/gallery/upload", { method: "POST", body: fd });
      const ud = await up.json();
      if (!ud.ok) throw new Error(ud.error);

      const create = await fetch("/api/admin/collections/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: ud.url, caption: "", category: "", order: items.length, visible: true }),
      });
      const cd = await create.json();
      if (!cd.ok) throw new Error(cd.error);
      setItems((cur) => sort([...cur, cd.item]));
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }

  return (
    <>
      <h1 className="admin-h1">Gallery</h1>
      <p className="admin-sub">Upload, caption, reorder and hide gallery photos. Lower order number shows first.</p>

      {error && <div className="a-msg error">{error}</div>}

      {/* Upload zone */}
      <div
        className={`gallery-upload-zone${dragOver ? " drag-over" : ""}${uploading ? " uploading" : ""}`}
        onClick={() => !uploading && fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
          style={{ display: "none" }}
        />
        <div className="gallery-upload-icon">
          {uploading ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          )}
        </div>
        <p className="gallery-upload-label">
          {uploading ? "Uploading image…" : "Click to upload or drag & drop"}
        </p>
        <p className="gallery-upload-hint">JPG, PNG, WEBP — max 10 MB</p>
      </div>

      {/* Gallery count */}
      {!loading && items.length > 0 && (
        <div className="gallery-meta-row">
          <span className="gallery-count">{items.length} image{items.length !== 1 ? "s" : ""}</span>
          <span className="gallery-hint">Edit caption or category, then hit Save. Toggle Visible to show/hide on site.</span>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="gallery-grid">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="a-skeleton-gallery-card">
              <div className="a-skeleton a-skeleton-gallery-img" />
              <div className="a-skeleton-gallery-body">
                <div className="gallery-card-field">
                  <div className="a-skeleton" style={{ width: 50, height: 10, marginBottom: 4 }} />
                  <div className="a-skeleton a-skeleton-input" style={{ height: 32 }} />
                </div>
                <div className="gallery-card-row">
                  <div className="gallery-card-field" style={{ flex: 1 }}>
                    <div className="a-skeleton" style={{ width: 60, height: 10, marginBottom: 4 }} />
                    <div className="a-skeleton a-skeleton-input" style={{ height: 32 }} />
                  </div>
                  <div className="gallery-card-field" style={{ width: 56 }}>
                    <div className="a-skeleton" style={{ width: 35, height: 10, marginBottom: 4 }} />
                    <div className="a-skeleton a-skeleton-input" style={{ height: 32 }} />
                  </div>
                </div>
                <div className="gallery-card-footer">
                  <div className="a-skeleton" style={{ width: 50, height: 18 }} />
                  <div style={{ display: "flex", gap: 6 }}>
                    <div className="a-skeleton a-skeleton-btn" style={{ width: 50, height: 28 }} />
                    <div className="a-skeleton a-skeleton-btn" style={{ width: 60, height: 28 }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="a-empty">No gallery images yet. Upload one above, or seed defaults from the Dashboard.</div>
      ) : (
        <div className="gallery-grid">
          {items.map((item) => (
            <div key={item.id} className={`gallery-card${item.visible === false ? " hidden-card" : ""}`}>
              {/* Image */}
              <div className="gallery-card-img-wrap">
                <img src={item.src} alt={item.caption || "gallery image"} className="gallery-card-img" />
                {item.visible === false && (
                  <div className="gallery-hidden-badge">Hidden</div>
                )}
                {item._dirty && (
                  <div className="gallery-dirty-badge">Unsaved</div>
                )}
              </div>

              {/* Controls */}
              <div className="gallery-card-body">
                <div className="gallery-card-field">
                  <label className="gallery-card-label">Caption</label>
                  <input
                    className="gallery-card-input"
                    placeholder="e.g. Pristine oven interior deep clean"
                    value={item.caption || ""}
                    onChange={(e) => setField(item.id, "caption", e.target.value)}
                  />
                </div>

                <div className="gallery-card-row">
                  <div className="gallery-card-field" style={{ flex: 1 }}>
                    <label className="gallery-card-label">Category</label>
                    <input
                      className="gallery-card-input"
                      placeholder="e.g. Kitchen"
                      value={item.category || ""}
                      onChange={(e) => setField(item.id, "category", e.target.value)}
                    />
                  </div>
                  <div className="gallery-card-field" style={{ width: 56 }}>
                    <label className="gallery-card-label">Order</label>
                    <input
                      className="gallery-card-input"
                      type="number"
                      value={item.order ?? 0}
                      onChange={(e) => setField(item.id, "order", e.target.value)}
                      title="Display order — lower number shows first"
                    />
                  </div>
                </div>

                <div className="gallery-card-footer">
                  <label className="gallery-visible-toggle">
                    <input
                      type="checkbox"
                      checked={item.visible !== false}
                      onChange={(e) => setField(item.id, "visible", e.target.checked)}
                    />
                    <span>Visible</span>
                  </label>
                  <div className="gallery-card-actions">
                    <button
                      className={`gallery-btn gallery-btn-save${item._dirty ? " active" : ""}`}
                      onClick={() => save(item)}
                      disabled={!item._dirty}
                    >
                      Save
                    </button>
                    <button className="gallery-btn gallery-btn-delete" onClick={() => remove(item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
