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

(async () => {
  console.log("=== HOMEPAGE DOC ===");
  const homeDoc = await db.collection("content").doc("homepage").get();
  if (homeDoc.exists) {
    console.log(JSON.stringify(homeDoc.data(), null, 2));
  } else {
    console.log("Does not exist.");
  }

  console.log("\n=== SERVICES ===");
  const svcs = await db.collection("services").get();
  svcs.forEach(doc => {
    console.log(`ID: ${doc.id}`);
    console.log(JSON.stringify(doc.data(), null, 2));
  });

  console.log("\n=== FAQS ===");
  const faqs = await db.collection("faqs").get();
  faqs.forEach(doc => {
    console.log(`ID: ${doc.id}`);
    console.log(JSON.stringify(doc.data(), null, 2));
  });

  process.exit(0);
})().catch(err => {
  console.error(err);
  process.exit(1);
});
