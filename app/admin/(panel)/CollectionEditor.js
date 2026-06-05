"use client";

// Reusable add/edit/reorder/delete editor for an ordered content collection.
// `fields` = [{ key, label, type? ("text"|"textarea") }]. `order` + `visible`
// are handled automatically.

import { useEffect, useState } from "react";
import ImageField from "./ImageField";

export default function CollectionEditor({ collection, title, subtitle, fields }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const blank = () => {
    const o = {};
    fields.forEach((f) => (o[f.key] = ""));
    return o;
  };
  const [draft, setDraft] = useState(blank());

  const sort = (l) => [...l].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  function load() {
    fetch(`/api/admin/collections/${collection}`)
      .then((r) => r.json())
      .then((d) => (d.ok ? setItems(sort(d.items)) : setError(d.error)))
      .catch(() => setError("Failed to load."))
      .finally(() => setLoading(false));
  }
  useEffect(load, [collection]);

  function setField(id, key, value) {
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, [key]: value, _dirty: true } : i)));
  }

  async function add() {
    setError("");
    const res = await fetch(`/api/admin/collections/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, order: items.length, visible: true }),
    });
    const d = await res.json();
    if (!d.ok) return setError(d.error);
    setItems((cur) => sort([...cur, d.item]));
    setDraft(blank());
    setAddOpen(false);
  }

  async function save(item) {
    setError("");
    const payload = { order: Number(item.order) || 0, visible: item.visible !== false };
    fields.forEach((f) => (payload[f.key] = item[f.key] ?? ""));
    const res = await fetch(`/api/admin/collections/${collection}/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const d = await res.json();
    if (!d.ok) return setError(d.error);
    setItems((cur) => sort(cur.map((i) => (i.id === item.id ? { ...i, _dirty: false } : i))));
  }

  async function remove(id) {
    if (!confirm("Delete this item?")) return;
    const res = await fetch(`/api/admin/collections/${collection}/${id}`, { method: "DELETE" });
    const d = await res.json();
    if (!d.ok) return setError(d.error);
    setItems((cur) => cur.filter((i) => i.id !== id));
  }

  const renderInput = (obj, onChange, f, compact = false) =>
    f.type === "image" ? (
      <ImageField folder={f.folder || collection} value={obj[f.key]} onChange={(v) => onChange(f.key, v)} />
    ) : f.type === "textarea" ? (
      <textarea
        className={compact ? "ce-textarea" : "ce-textarea ce-textarea-tall"}
        placeholder={f.label}
        value={obj[f.key] || ""}
        onChange={(e) => onChange(f.key, e.target.value)}
      />
    ) : (
      <input
        className="ce-input"
        placeholder={f.label}
        value={obj[f.key] || ""}
        onChange={(e) => onChange(f.key, e.target.value)}
      />
    );

  return (
    <>
      {/* Page heading + Add button */}
      <div className="ce-page-header">
        <div>
          <h1 className="admin-h1">{title}</h1>
          <p className="admin-sub">{subtitle}</p>
        </div>
        <button className="ce-add-toggle-btn" onClick={() => setAddOpen((v) => !v)}>
          {addOpen ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              Cancel
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add new
            </>
          )}
        </button>
      </div>

      {error && <div className="a-msg error">{error}</div>}

      {/* Add form — collapsible */}
      {addOpen && (
        <div className="ce-add-form">
          <p className="ce-add-form-label">New {title.toLowerCase()} entry</p>
          {fields.map((f) => (
            <div className="ce-field" key={f.key}>
              <label className="ce-label">{f.label}</label>
              {renderInput(draft, (k, v) => setDraft({ ...draft, [k]: v }), f)}
            </div>
          ))}
          <div className="ce-add-actions">
            <button className="a-btn a-btn-primary" onClick={add}>Add entry</button>
            <button className="a-btn a-btn-ghost" onClick={() => { setAddOpen(false); setDraft(blank()); }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Item count */}
      {!loading && items.length > 0 && (
        <div className="ce-meta-row">
          <span className="ce-count">{items.length} item{items.length !== 1 ? "s" : ""}</span>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="ce-list">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="ce-item">
              <div className="ce-item-header">
                <span className="ce-item-index">#{idx + 1}</span>
                <div className="ce-item-header-actions">
                  <div className="a-skeleton a-skeleton-text" style={{ width: 64, height: 16 }} />
                  <div className="a-skeleton a-skeleton-text" style={{ width: 80, height: 26 }} />
                </div>
              </div>
              <div className="ce-item-body">
                {fields.map((f) => (
                  <div className="ce-field" key={f.key}>
                    <div className="a-skeleton" style={{ width: 80, height: 10, marginBottom: 6 }} />
                    {f.type === "image" ? (
                      <div className="a-skeleton a-skeleton-gallery-img" style={{ height: 90, width: 120, borderRadius: 8 }} />
                    ) : f.type === "textarea" ? (
                      <div className="a-skeleton a-skeleton-input" style={{ minHeight: 60 }} />
                    ) : (
                      <div className="a-skeleton a-skeleton-input" />
                    )}
                  </div>
                ))}
              </div>
              <div className="ce-item-footer">
                <div className="a-skeleton a-skeleton-btn" style={{ width: 100, height: 28 }} />
                <div className="a-skeleton a-skeleton-btn" style={{ width: 64, height: 28 }} />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="a-empty">Nothing here yet. Use "Add new" above, or seed defaults from the Dashboard.</div>
      ) : (
        <div className="ce-list">
          {items.map((item, idx) => (
            <div key={item.id} className={`ce-item${item._dirty ? " dirty" : ""}${item.visible === false ? " hidden-item" : ""}`}>
              {/* Item header bar */}
              <div className="ce-item-header">
                <span className="ce-item-index">#{idx + 1}</span>
                {item._dirty && <span className="ce-unsaved-badge">Unsaved changes</span>}
                {item.visible === false && <span className="ce-hidden-badge">Hidden</span>}
                <div className="ce-item-header-actions">
                  <label className="ce-visible-toggle">
                    <input
                      type="checkbox"
                      checked={item.visible !== false}
                      onChange={(e) => setField(item.id, "visible", e.target.checked)}
                    />
                    <span>Visible</span>
                  </label>
                  <div className="ce-order-wrap">
                    <label className="ce-label" style={{ marginBottom: 0 }}>Order</label>
                    <input
                      className="ce-order-input"
                      type="number"
                      value={item.order ?? 0}
                      onChange={(e) => setField(item.id, "order", e.target.value)}
                      title="Lower number = shows first"
                    />
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div className="ce-item-body">
                {fields.map((f) => (
                  <div className="ce-field" key={f.key}>
                    <label className="ce-label">{f.label}</label>
                    {renderInput(item, (k, v) => setField(item.id, k, v), f, true)}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="ce-item-footer">
                <button
                  className={`gallery-btn gallery-btn-save${item._dirty ? " active" : ""}`}
                  onClick={() => save(item)}
                  disabled={!item._dirty}
                >
                  Save changes
                </button>
                <button className="gallery-btn gallery-btn-delete" onClick={() => remove(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
