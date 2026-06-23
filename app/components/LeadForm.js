"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Helper to format phone numbers dynamically (Australian mobile & landline)
function formatPhone(value) {
  const clean = value.replace(/[^\d+]/g, "");
  
  if (clean.startsWith("+61")) {
    const rest = clean.substring(3);
    if (rest.length <= 3) {
      return `+61 ${rest}`;
    } else if (rest.length <= 6) {
      return `+61 ${rest.substring(0, 3)} ${rest.substring(3)}`;
    } else {
      return `+61 ${rest.substring(0, 3)} ${rest.substring(3, 6)} ${rest.substring(6, 10)}`;
    }
  }
  
  const digits = clean.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    if (digits.length <= 4) {
      return digits;
    } else if (digits.length <= 7) {
      return `${digits.substring(0, 4)} ${digits.substring(4)}`;
    } else {
      return `${digits.substring(0, 4)} ${digits.substring(4, 7)} ${digits.substring(7, 11)}`;
    }
  } else if (digits.startsWith("4") || digits.startsWith("5")) {
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 6) {
      return `${digits.substring(0, 3)} ${digits.substring(3)}`;
    } else {
      return `${digits.substring(0, 3)} ${digits.substring(3, 6)} ${digits.substring(6, 10)}`;
    }
  }
  
  return value;
}

// Per-field validators. Each returns an error string (or "" when valid).
// Required: name, email, phone. Optional: suburb, date (validated only if filled).
const VALIDATORS = {
  name: (v) => {
    const t = (v || "").trim();
    if (!t) return "Please enter your full name.";
    if (t.length < 2) return "Name is too short.";
    if (!/^[\p{L}][\p{L} .'-]*$/u.test(t)) return "Use letters only (no numbers).";
    return "";
  },
  email: (v) => {
    const t = (v || "").trim();
    if (!t) return "Please enter your email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return "Enter a valid email address.";
    return "";
  },
  phone: (v) => {
    const raw = (v || "").trim();
    if (!raw) return "Please enter your mobile number.";
    
    // Normalise: drop spaces/brackets/dashes, replace +61 or 61 with 0
    let digits = raw.replace(/[\s()-]/g, "");
    if (digits.startsWith("+61")) {
      digits = "0" + digits.substring(3);
    } else if (digits.startsWith("61")) {
      digits = "0" + digits.substring(2);
    }
    
    // Auto-prepend zero for 9-digit numbers starting with 4 or 5
    if (digits.length === 9 && (digits.startsWith("4") || digits.startsWith("5"))) {
      digits = "0" + digits;
    }

    if (!/^0[2-578]\d{8}$/.test(digits)) {
      return "Enter a valid Australian number (e.g. 04xx xxx xxx).";
    }
    return "";
  },
  suburb: (v) => {
    if (v && v.trim().length < 2) return "Enter a valid suburb.";
    return "";
  },
  date: (v) => {
    if (!v) return "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(v + "T00:00:00");
    if (isNaN(d.getTime())) return "Enter a valid date.";
    if (d < today) return "Please choose today or a future date.";
    return "";
  },
};

// Reusable lead-capture form. Posts to /api/lead which forwards to a
// Google Sheets API directly or to a Google Apps Script webhook.
export default function LeadForm({ defaultService = "End of Lease / Bond Clean", source = "general" }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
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

  const todayStr = new Date().toISOString().split("T")[0];

  function update(k, v) {
    let finalVal = v;
    if (k === "phone") {
      finalVal = formatPhone(v);
    }
    setForm((s) => ({ ...s, [k]: finalVal }));
    // Clear a field's error as soon as it becomes valid again.
    if (errors[k] && VALIDATORS[k]) {
      const msg = VALIDATORS[k](finalVal);
      if (!msg) setErrors((e) => ({ ...e, [k]: "" }));
    }
  }

  function handleBlur(k) {
    if (!VALIDATORS[k]) return;
    setErrors((e) => ({ ...e, [k]: VALIDATORS[k](form[k]) }));
  }

  function validateAll() {
    const next = {};
    for (const k of Object.keys(VALIDATORS)) {
      const msg = VALIDATORS[k](form[k]);
      if (msg) next[k] = msg;
    }
    return next;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const found = validateAll();
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      const el = document.getElementById(`lf-${firstBad}`);
      if (el) el.focus();
      setError("Please fix the highlighted fields.");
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
        // Fire conversion with event_callback so beacon sends before page changes.
        // Fallback timeout navigates if callback never fires (e.g. ad blocker).
        let navigated = false;
        const go = () => { if (!navigated) { navigated = true; window.location.href = "/thank-you"; } };
        window.gtag("event", "conversion", {
          send_to: "AW-18223090122/3cvsCJvG_sMcEMqTufFD",
          value: 1.0,
          currency: "AUD",
          event_callback: go,
        });
        setTimeout(go, 1500);
      } else {
        window.location.href = "/thank-you";
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form className="leadform" onSubmit={onSubmit} noValidate>
      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-name">Full name</label>
          <input id="lf-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => update("name", e.target.value)} onBlur={() => handleBlur("name")} aria-invalid={errors.name ? "true" : undefined} aria-describedby={errors.name ? "lf-name-err" : undefined} placeholder="Sarah Henderson" />
          {errors.name ? <span id="lf-name-err" className="lf-field-error">{errors.name}</span> : null}
        </div>
        <div className="lf-field">
          <label htmlFor="lf-phone">Mobile</label>
          <input id="lf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} onBlur={() => handleBlur("phone")} aria-invalid={errors.phone ? "true" : undefined} aria-describedby={errors.phone ? "lf-phone-err" : undefined} placeholder="04xx xxx xxx" />
          {errors.phone ? <span id="lf-phone-err" className="lf-field-error">{errors.phone}</span> : null}
        </div>
      </div>

      <div className="lf-row">
        <div className="lf-field">
          <label htmlFor="lf-email">Email</label>
          <input id="lf-email" name="email" type="email" inputMode="email" autoComplete="email" required value={form.email} onChange={(e) => update("email", e.target.value)} onBlur={() => handleBlur("email")} aria-invalid={errors.email ? "true" : undefined} aria-describedby={errors.email ? "lf-email-err" : undefined} placeholder="you@example.com" />
          {errors.email ? <span id="lf-email-err" className="lf-field-error">{errors.email}</span> : null}
        </div>
        <div className="lf-field">
          <label htmlFor="lf-suburb">Suburb</label>
          <input id="lf-suburb" name="suburb" type="text" autoComplete="address-level2" value={form.suburb} onChange={(e) => update("suburb", e.target.value)} onBlur={() => handleBlur("suburb")} aria-invalid={errors.suburb ? "true" : undefined} aria-describedby={errors.suburb ? "lf-suburb-err" : undefined} placeholder="e.g. Paddington, QLD 4064" />
          {errors.suburb ? <span id="lf-suburb-err" className="lf-field-error">{errors.suburb}</span> : null}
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
          <input id="lf-date" name="date" type="date" min={todayStr} value={form.date} onChange={(e) => update("date", e.target.value)} onBlur={() => handleBlur("date")} aria-invalid={errors.date ? "true" : undefined} aria-describedby={errors.date ? "lf-date-err" : undefined} />
          {errors.date ? <span id="lf-date-err" className="lf-field-error">{errors.date}</span> : null}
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
