// Lead capture endpoint — Firebase-first architecture.
//
// Storage: Firestore `leads` collection (primary, secure, encrypted at rest).
//          Google Sheets API (secondary, if configured).
//
// Email:   Firebase "Trigger Email from Firestore" extension.
//          Writes to a `mail` collection; the extension handles SMTP delivery.
//
// FIREBASE SETUP (one-time):
// ──────────────────────────────────────────────────────────────────
// 1. Create a Firebase project (or use existing GCP project).
// 2. Enable Firestore Database in the Firebase console.
// 3. Go to Project Settings → Service Accounts → Generate new private key.
// 4. Copy the JSON values into .env.local (see below).
// 5. Install the "Trigger Email from Firestore" extension:
//    Firebase Console → Extensions → "Trigger Email from Firestore"
//    Configure it with your SMTP details (e.g. Gmail App Password).
//    Set the email documents collection to "mail".
// 6. Restart `npm run dev`.
//
// REQUIRED ENV VARS:
//   FIREBASE_PROJECT_ID
//   FIREBASE_CLIENT_EMAIL
//   FIREBASE_PRIVATE_KEY
//
// OPTIONAL ENV VARS:
//   GOOGLE_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY
//   GOOGLE_SHEET_TAB (defaults to "Leads")
//   NOTIFICATION_EMAIL (defaults to "argprofessionalcleaners@gmail.com")

import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { auth as googleAuth, sheets as createSheetsClient } from "@googleapis/sheets";
import { getFirebaseApp } from "../../lib/firebaseAdmin";

export const runtime = "nodejs";

// ── Validation ──────────────────────────────────────────────────────
function isValidEmail(s) {
  return typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function isValidAuPhone(s) {
  if (typeof s !== "string") return false;
  
  // Normalise: drop spaces/brackets/dashes, replace +61 or 61 with 0
  let digits = s.replace(/[\s()-]/g, "");
  if (digits.startsWith("+61")) {
    digits = "0" + digits.substring(3);
  } else if (digits.startsWith("61")) {
    digits = "0" + digits.substring(2);
  }
  
  // Auto-prepend zero for 9-digit numbers starting with 4 or 5
  if (digits.length === 9 && (digits.startsWith("4") || digits.startsWith("5"))) {
    digits = "0" + digits;
  }
  
  return /^0[2-578]\d{8}$/.test(digits);
}

// HTML-escape user input before embedding it in the notification email,
// preventing HTML/markup injection in the inbox view.
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Per-field length caps. Also acts as the field whitelist — only these keys are
// persisted/emailed, so arbitrary attacker-supplied fields can't be injected.
const FIELD_CAPS = {
  name: 100, email: 150, phone: 30, service: 120, suburb: 120,
  date: 30, bedrooms: 10, bathrooms: 10, notes: 4000, source: 80,
};

function cap(v, n) {
  return String(v ?? "").trim().slice(0, n);
}

// Best-effort per-IP rate limit via a Firestore counter. Fails OPEN so a
// transient Firestore issue never blocks a genuine lead.
async function withinRateLimit(db, ip) {
  if (!ip) return true;
  const key = ip.replace(/[^a-zA-Z0-9.:]/g, "_").slice(0, 60);
  if (!key) return true;
  const ref = db.collection("rate_limits").doc(`lead_${key}`);
  const WINDOW_MS = 10 * 60 * 1000;
  const MAX = 8;
  try {
    return await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const now = Date.now();
      const data = snap.exists ? snap.data() : null;
      if (!data || now - (data.windowStart || 0) > WINDOW_MS) {
        tx.set(ref, { windowStart: now, count: 1 });
        return true;
      }
      if ((data.count || 0) >= MAX) return false;
      tx.update(ref, { count: (data.count || 0) + 1 });
      return true;
    });
  } catch {
    return true;
  }
}

// ── Build the styled HTML email body ────────────────────────────────
function buildEmailHtml(payload) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Lead Alert</title>
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f9fc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0; }
        .header { background: #07264B; padding: 25px 20px; text-align: center; color: #ffffff; }
        .header h1 { margin: 0; font-size: 22px; font-weight: 700; letter-spacing: 0.5px; }
        .header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.8; }
        .content { padding: 30px 25px; }
        .lead-title { font-size: 16px; font-weight: 700; margin-bottom: 20px; color: #0f172a; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
        .detail-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
        .detail-table th, .detail-table td { padding: 12px 10px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .detail-table th { text-align: left; color: #64748b; font-weight: 600; width: 35%; }
        .detail-table td { color: #0f172a; font-weight: 500; }
        .notes-box { background: #f8fafc; border-left: 4px solid #1e9fd6; padding: 15px; border-radius: 4px; font-size: 14px; color: #334155; margin-bottom: 25px; line-height: 1.5; }
        .btn-group { display: flex; gap: 15px; margin-bottom: 20px; }
        .btn { flex: 1; text-align: center; padding: 14px 20px; border-radius: 999px; text-decoration: none; font-weight: 600; font-size: 14px; display: inline-block; }
        .btn-call { background-color: #07264B; color: #ffffff !important; }
        .btn-email { background-color: #1e9fd6; color: #ffffff !important; }
        .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
        .footer p { margin: 5px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>ARG Professional Cleaners</h1>
          <p>New Quote Request Received</p>
        </div>
        <div class="content">
          <div class="lead-title">Lead details summary</div>
          <table class="detail-table">
            <tr>
              <th>Client Name</th>
              <td><strong>${esc(payload.name)}</strong></td>
            </tr>
            <tr>
              <th>Phone Number</th>
              <td><a href="tel:${encodeURIComponent(payload.phone)}" style="color: #1e9fd6; text-decoration: none;">${esc(payload.phone)}</a></td>
            </tr>
            <tr>
              <th>Email Address</th>
              <td><a href="mailto:${encodeURIComponent(payload.email)}" style="color: #1e9fd6; text-decoration: none;">${esc(payload.email)}</a></td>
            </tr>
            <tr>
              <th>Service Required</th>
              <td><span style="background: #e0f2fe; color: #0369a1; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">${esc(payload.service)}</span></td>
            </tr>
            ${payload.suburb ? `
            <tr>
              <th>Suburb</th>
              <td>${esc(payload.suburb)}</td>
            </tr>` : ''}
            ${payload.date ? `
            <tr>
              <th>Preferred Date</th>
              <td>${esc(payload.date)}</td>
            </tr>` : ''}
            ${(payload.bedrooms || payload.bathrooms) ? `
            <tr>
              <th>Property Size</th>
              <td>${esc(payload.bedrooms)} Bed, ${esc(payload.bathrooms)} Bath</td>
            </tr>` : ''}
            <tr>
              <th>Traffic Source</th>
              <td><code>${esc(payload.source || 'general')}</code></td>
            </tr>
          </table>

          ${payload.notes ? `
          <div style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: #64748b; margin-bottom: 5px;">Client Notes:</div>
          <div class="notes-box">
            ${esc(payload.notes).replace(/\n/g, '<br>')}
          </div>
          ` : ''}

          <div class="btn-group">
            <a href="tel:${encodeURIComponent(payload.phone)}" class="btn btn-call">📞 Call Client</a>
            <a href="mailto:${encodeURIComponent(payload.email)}" class="btn btn-email">✉️ Email Client</a>
          </div>
        </div>
        <div class="footer">
          <p>This lead was captured on <strong>${esc(new Date(payload.ts).toLocaleString('en-AU', { timeZone: 'Australia/Brisbane' }))} AEST</strong></p>
          <p>IP: ${esc(payload.ip)} | User-Agent: ${esc(payload.userAgent)}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

// ── Store lead in Firestore ─────────────────────────────────────────
async function storeInFirestore(db, payload) {
  // Remove the webhook secret before persisting
  const { secret, ...cleanPayload } = payload;

  const docRef = await db.collection("leads").add({
    ...cleanPayload,
    createdAt: FieldValue.serverTimestamp(),
    status: "new",
  });

  console.log(`[lead] ✅ Lead stored in Firestore: ${docRef.id}`);
  return docRef.id;
}

// ── Trigger email via Firestore mail collection ─────────────────────
// Requires the Firebase "Trigger Email from Firestore" extension.
// Extension auto-sends when a doc is written to the `mail` collection.
async function triggerEmailViaFirestore(db, payload) {
  const notifyEmail = process.env.NOTIFICATION_EMAIL || "argprofessionalcleaners@gmail.com";

  // Strip CR/LF from subject to prevent header injection.
  const subjectSvc = String(payload.service || "").replace(/[\r\n]+/g, " ").slice(0, 120);
  const subjectName = String(payload.name || "").replace(/[\r\n]+/g, " ").slice(0, 100);

  await db.collection("mail").add({
    to: [notifyEmail],
    message: {
      subject: `🚨 New Lead: ${subjectSvc} — ${subjectName}`,
      html: buildEmailHtml(payload),
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log(`[lead] 📧 Email trigger document written to Firestore mail collection`);
}

// ── Secondary storage: Google Sheets ────────────────────────────────
async function storeInGoogleSheets(payload) {
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
  const sheetTab = process.env.GOOGLE_SHEET_TAB || "Leads";

  if (!serviceAccountEmail || !privateKey || !spreadsheetId) return false;

  const formattedKey = privateKey.replace(/\\n/g, "\n");
  const authClient = new googleAuth.JWT({
    email: serviceAccountEmail,
    key: formattedKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = createSheetsClient({ version: "v4", auth: authClient });

  const values = [
    [
      payload.ts,
      payload.source || "",
      payload.name || "",
      payload.email || "",
      payload.phone || "",
      payload.service || "",
      payload.bedrooms || "",
      payload.bathrooms || "",
      payload.suburb || "",
      payload.date || "",
      payload.notes || "",
      payload.userAgent || "",
      payload.ip || "",
    ],
  ];

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetTab}!A:M`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values },
    });
  } catch (appendErr) {
    console.warn(`[lead] Tab "${sheetTab}" not found, using first tab:`, appendErr.message);
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "A:M",
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values },
    });
  }

  console.log("[lead] ✅ Lead also stored in Google Sheets");
  return true;
}

// ── POST handler ────────────────────────────────────────────────────
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Whitelist + length-cap every field (drops any unknown attacker fields).
  const clean = {};
  for (const [k, n] of Object.entries(FIELD_CAPS)) clean[k] = cap(body[k], n);

  if (clean.name.length < 2 || !isValidEmail(clean.email) || !isValidAuPhone(clean.phone)) {
    return Response.json(
      { ok: false, error: "Missing name, valid email, or valid Australian phone." },
      { status: 400 }
    );
  }

  // Use only the first IP from x-forwarded-for (the rest are spoofable).
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();

  let db;
  try {
    db = getFirestore(getFirebaseApp());
  } catch (firebaseErr) {
    console.error("[lead] ❌ Firebase init failed:", firebaseErr.message);
    return Response.json({ ok: false, error: "Lead storage failed. Please try again." }, { status: 500 });
  }

  // Best-effort rate limit (fails open).
  if (!(await withinRateLimit(db, ip))) {
    return Response.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes or call us." },
      { status: 429 }
    );
  }

  const payload = {
    ...clean,
    secret: process.env.LEAD_WEBHOOK_SECRET,
    ip,
    userAgent: (req.headers.get("user-agent") || "").slice(0, 400),
    ts: new Date().toISOString(),
  };

  // ── 1. Primary: Firebase Firestore ─────────────────────────────
  try {
    // Store lead securely in Firestore
    const docId = await storeInFirestore(db, payload);

    // Trigger email notification via Firestore mail collection
    try {
      await triggerEmailViaFirestore(db, payload);
    } catch (emailErr) {
      // Non-fatal — lead is already stored securely
      console.warn("[lead] ⚠️ Email trigger failed (extension may not be configured):", emailErr.message);
    }

    // Also store in Google Sheets if configured (non-blocking secondary)
    storeInGoogleSheets(payload).catch((err) => {
      console.warn("[lead] ⚠️ Google Sheets secondary storage failed:", err.message);
    });

    return Response.json({
      ok: true,
      storedVia: "firestore",
      docId,
    });
  } catch (firebaseErr) {
    console.error("[lead] ❌ Firebase storage failed:", firebaseErr.message);
    return Response.json(
      { ok: false, error: "Lead storage failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({ ok: true, endpoint: "/api/lead", method: "POST" });
}
