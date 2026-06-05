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

admin.initializeApp({ credential: admin.credential.cert({ projectId, clientEmail, privateKey }) });
const db = admin.firestore();

(async () => {
  console.log("Repairing FAQs database typo...");
  const faqs = await db.collection("faqs").get();
  for (const doc of faqs.docs) {
    const data = doc.data();
    if (data.answer && data.answer.includes("Queenslandn")) {
      const repaired = data.answer.replace(/Queenslandn/g, "Queensland");
      await doc.ref.update({ answer: repaired });
      console.log(`FAQ doc ${doc.id} repaired!`);
    }
  }
  console.log("Done.");
  process.exit(0);
})().catch(err => {
  console.error("Repair failed:", err);
  process.exit(1);
});
