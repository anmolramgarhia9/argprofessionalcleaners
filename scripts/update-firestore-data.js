const fs = require("fs");
const path = require("path");
const admin = require("firebase-admin");

// Load .env.local manually
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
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
const db = admin.firestore();

function replaceText(val) {
  if (typeof val !== "string") return val;
  return val
    .replace(/Melbourne/g, "Brisbane")
    .replace(/Victoria/g, "Queensland")
    .replace(/Victorian/g, "Queensland")
    .replace(/VIC/g, "QLD")
    .replace(/\$260/g, "$300")
    .replace(/\b260\b/g, "300");
}

function processObject(obj) {
  const next = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === "string") {
      next[k] = replaceText(v);
    } else if (Array.isArray(v)) {
      next[k] = v.map(item => {
        if (typeof item === "string") return replaceText(item);
        if (item && typeof item === "object") return processObject(item);
        return item;
      });
    } else if (v && typeof v === "object" && !(v instanceof admin.firestore.Timestamp)) {
      next[k] = processObject(v);
    } else {
      next[k] = v;
    }
  }
  return next;
}

(async () => {
  console.log("Updating Homepage Document...");
  const homeRef = db.collection("content").doc("homepage");
  const homeDoc = await homeRef.get();
  if (homeDoc.exists) {
    const original = homeDoc.data();
    const updated = processObject(original);
    await homeRef.set({ ...updated, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
    console.log("Homepage document updated successfully!");
  } else {
    console.log("No homepage document exists to update.");
  }

  console.log("\nUpdating Services Collection...");
  const svcs = await db.collection("services").get();
  for (const doc of svcs.docs) {
    const original = doc.data();
    const updated = processObject(original);
    await doc.ref.set(updated);
    console.log(`Service doc ${doc.id} (${original.title}) updated!`);
  }

  console.log("\nUpdating FAQs Collection...");
  const faqs = await db.collection("faqs").get();
  for (const doc of faqs.docs) {
    const original = doc.data();
    const updated = processObject(original);
    await doc.ref.set(updated);
    console.log(`FAQ doc ${doc.id} updated!`);
  }

  console.log("\nFinished updating database overrides.");
  process.exit(0);
})().catch(err => {
  console.error("Database update failed:", err);
  process.exit(1);
});
