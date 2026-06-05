// One-off: reset the homepage logo + hero heading back to the built-in
// defaults by deleting their overrides from the Firestore `content/homepage`
// doc (getHomeContent merges defaults, so deleting = restore original).
//
// Run: node scripts/reset-homepage.js
const fs = require("fs");
const path = require("path");
const admin = require("firebase-admin");

// Load .env.local manually (this is a plain node script, not Next).
const envPath = path.join(__dirname, "..", ".env.local");
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) {
    // Strip wrapping single/double quotes (keeps embedded \n intact).
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  console.error("Missing Firebase credentials in .env.local");
  process.exit(1);
}

admin.initializeApp({ credential: admin.credential.cert({ projectId, clientEmail, privateKey }) });

// Fields to restore to original (logo + hero heading lines).
const RESET = ["logoSrc", "heroTitleTop", "heroTitleEm", "heroTitleBottom"];

(async () => {
  const ref = admin.firestore().collection("content").doc("homepage");
  const snap = await ref.get();
  if (!snap.exists) {
    console.log("No homepage override doc — already on defaults. Nothing to do.");
    process.exit(0);
  }
  const del = {};
  for (const f of RESET) del[f] = admin.firestore.FieldValue.delete();
  await ref.update(del);
  console.log("Reset to original:", RESET.join(", "));
  process.exit(0);
})().catch((e) => {
  console.error("Reset failed:", e.message);
  process.exit(1);
});
