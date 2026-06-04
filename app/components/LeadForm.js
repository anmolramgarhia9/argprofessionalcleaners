"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Reusable lead-capture form. Posts to /api/lead which forwards to a
// Google Sheets API directly or to a Google Apps Script webhook.
export default function LeadForm({ defaultService = "End of Lease / Bond Clean", source = "general" }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    bedrooms: "2",
    bathrooms: "1",
    suburb: "",
    date: "",
    notes: "",
  });

  function update(k, v) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone || !form.email) {
      setError("Please complete name, email and phone.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source, ts: new Date().toISOString() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Submission failed. Please call us directly.");
      }
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "generate_lead", { event_category: "Lead", event_label: source });
      }
      setSuccess(true);
      setTimeout(() => {
        router.push("/thank-you");
      }, 3500);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="lf-success-card" style={{
        textAlign: "center",
        padding: "2.5rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem",
        color: "var(--ink)",
        background: "var(--cream)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-lg)",
        animation: "scaleIn 0.4s cubic-bezier(0.165, 0.84, 0.44, 1) both"
      }}>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scaleIn {
            0% { transform: scale(0.95); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes shrinkWidth {
            0% { transform: scaleX(1); }
            100% { transform: scaleX(0); }
          }
          @keyframes bounceCheck {
            0% { transform: scale(0.3); opacity: 0; }
            50% { transform: scale(1.1); }
            70% { transform: scale(0.9); }
            100% { transform: scale(1); opacity: 1; }
          }
        `}} />
        
        {/* Animated green check circle */}
        <div className="lf-success-icon-wrap" style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          background: "var(--cyan-lt)",
          color: "var(--cyan)",
          display: "grid",
          placeItems: "center",
          boxShadow: "0 4px 12px rgba(30, 159, 214, 0.15)",
          animation: "bounceCheck 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) both 0.1s"
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--ink)", margin: 0 }}>
            Quote Request Received!
          </h4>
          <p style={{ color: "var(--text-mid)", fontSize: "0.95rem", lineHeight: "1.5", margin: 0 }}>
            Thanks <strong>{form.name}</strong>, your details have been received. Our Melbourne team will confirm your quote shortly.
          </p>
        </div>

        {/* Structured summary box */}
        <div style={{
          width: "100%",
          background: "#fff",
          border: "1px solid var(--border-md)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          boxShadow: "var(--shadow-sm)"
        }}>
          <h5 style={{ 
            fontSize: "0.75rem", 
            fontWeight: "700", 
            textTransform: "uppercase", 
            letterSpacing: "0.05em", 
            color: "var(--text-mid)", 
            margin: 0, 
            paddingBottom: "0.5rem", 
            borderBottom: "1px solid var(--border)" 
          }}>
            Summary of Request
          </h5>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "0.6rem 1rem", fontSize: "0.88rem", color: "var(--ink-mid)" }}>
            <span style={{ color: "var(--text-mid)" }}>Service:</span>
            <strong>{form.service}</strong>
            
            {form.suburb && (
              <>
                <span style={{ color: "var(--text-mid)" }}>Suburb:</span>
                <strong>{form.suburb}</strong>
              </>
            )}
            
            {form.service.includes("Clean") && (form.bedrooms || form.bathrooms) && (
              <>
                <span style={{ color: "var(--text-mid)" }}>Property Size:</span>
                <strong>{form.bedrooms} Bed, {form.bathrooms} Bath</strong>
              </>
            )}
            
            {form.date && (
              <>
                <span style={{ color: "var(--text-mid)" }}>Date:</span>
                <strong>{new Date(form.date).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</strong>
              </>
            )}

            <span style={{ color: "var(--text-mid)" }}>Mobile:</span>
            <strong>{form.phone}</strong>
          </div>
        </div>

        <div style={{ width: "100%", marginTop: "0.5rem" }}>
          <p style={{ fontSize: "0.82rem", color: "var(--text-mid)", marginBottom: "0.6rem" }}>
            Redirecting to next steps...
          </p>
          {/* Progress bar container */}
          <div style={{
            width: "100%",
            height: "4px",
            background: "var(--border-md)",
            borderRadius: "999px",
            overflow: "hidden"
          }}>
            <div className="lf-success-progress" style={{
              width: "100%",
              height: "100%",
              background: "var(--cyan)",
              transformOrigin: "left",
              animation: "shrinkWidth 3.5s linear forwards"
            }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="leadform" onSubmit={onSubmit} noValidate>
      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-name">Full name</label>
          <input id="lf-name" type="text" required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Sarah Henderson" />
        </div>
        <div className="lf-field">
          <label htmlFor="lf-phone">Mobile</label>
          <input id="lf-phone" type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+61 4xx xxx xxx" />
        </div>
      </div>

      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-email">Email</label>
          <input id="lf-email" type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="lf-field">
          <label htmlFor="lf-suburb">Suburb</label>
          <input id="lf-suburb" type="text" value={form.suburb} onChange={(e) => update("suburb", e.target.value)} placeholder="e.g. Carlton, VIC 3053" />
        </div>
      </div>

      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-service">Service</label>
          <select id="lf-service" value={form.service} onChange={(e) => update("service", e.target.value)}>
            <option>End of Lease / Bond Clean</option>
            <option>Builders &amp; Post-Construction</option>
            <option>Commercial &amp; Office Clean</option>
            <option>Deep / Spring Clean</option>
            <option>Oven &amp; Kitchen Detail</option>
            <option>Regular / Weekly Clean</option>
          </select>
        </div>
        <div className="lf-field">
          <label htmlFor="lf-date">Preferred date</label>
          <input id="lf-date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} />
        </div>
      </div>

      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-beds">Bedrooms</label>
          <select id="lf-beds" value={form.bedrooms} onChange={(e) => update("bedrooms", e.target.value)}>
            {["1","2","3","4","5+"].map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div className="lf-field">
          <label htmlFor="lf-baths">Bathrooms</label>
          <select id="lf-baths" value={form.bathrooms} onChange={(e) => update("bathrooms", e.target.value)}>
            {["1","2","3","4+"].map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="lf-field">
        <label htmlFor="lf-notes">Notes (agent name, special requests…)</label>
        <textarea id="lf-notes" rows="3" value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="e.g. Ray White handover, oven needs heavy degrease" />
      </div>

      {error ? <div className="lf-error" role="alert">{error}</div> : null}

      <button type="submit" className="lf-submit" disabled={submitting}>
        {submitting ? "Sending…" : "Get My Free Quote"}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>

      <p className="lf-microcopy">No upfront payment. We confirm within 2 hours. Your details are never shared.</p>
    </form>
  );
}
