// Generic admin CRUD for the ordered content collections (gallery/faqs/services).
// Each route file supplies a collection name + a field whitelist so only known
// fields are persisted. All callers must verifyAdmin() first.

import { getDb, FieldValue } from "./firebaseAdmin";

function serialize(doc) {
  const d = doc.data();
  const { createdAt, updatedAt, ...rest } = d;
  return { id: doc.id, ...rest };
}

export async function listDocs(name) {
  const db = getDb();
  let snap;
  try {
    snap = await db.collection(name).orderBy("order", "asc").get();
  } catch {
    snap = await db.collection(name).get();
  }
  return snap.docs.map(serialize);
}

const MAX_LEN = 5000;
// Keys that hold a URL/path and get rendered into an href/src — block unsafe
// schemes (javascript:, data:, etc.) so a compromised admin can't plant XSS.
const URL_KEYS = new Set(["src", "img", "heroImg"]);

function safeUrl(s) {
  return /^(\/|https?:\/\/)/i.test(s) ? s : "";
}

// Pick only whitelisted keys, trimming + length-capping strings and
// sanitising URL fields. Booleans/numbers (visible/order) pass through.
function pick(input, fields) {
  const out = {};
  for (const f of fields) {
    if (input[f] === undefined) continue;
    let v = input[f];
    if (typeof v === "string") {
      v = v.trim().slice(0, MAX_LEN);
      if (URL_KEYS.has(f)) v = safeUrl(v);
    }
    out[f] = v;
  }
  return out;
}

export async function createDoc(name, input, fields) {
  const db = getDb();
  const data = pick(input, fields);
  if (data.visible === undefined) data.visible = true;
  if (data.order === undefined) {
    // Append to the end.
    const snap = await db.collection(name).get();
    data.order = snap.size;
  }
  const ref = await db.collection(name).add({
    ...data,
    createdAt: FieldValue.serverTimestamp(),
  });
  return { id: ref.id, ...data };
}

export async function updateDoc(name, id, input, fields) {
  const data = pick(input, fields);
  await getDb()
    .collection(name)
    .doc(id)
    .update({ ...data, updatedAt: FieldValue.serverTimestamp() });
  return { id, ...data };
}

export async function deleteDoc(name, id) {
  await getDb().collection(name).doc(id).delete();
}
