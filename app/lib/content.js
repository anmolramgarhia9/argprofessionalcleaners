// Server-side content getters for PUBLIC pages (nodejs runtime).
// Each reads from Firestore and falls back to the canonical defaults if the
// collection/doc is empty or Firestore is unreachable — so the marketing site
// keeps rendering even before seeding or if credentials are missing.
//
// Public pages should call these from server components.

import { getDb } from "./firebaseAdmin";
import {
  DEFAULT_GALLERY,
  DEFAULT_FAQS,
  DEFAULT_SERVICES,
  DEFAULT_HOME,
  DEFAULT_CONTACT,
} from "./defaults";

function strip(doc) {
  const { order, visible, createdAt, updatedAt, ...rest } = doc.data();
  return { id: doc.id, order: order ?? 0, ...rest };
}

async function getCollection(name, fallback) {
  try {
    const snap = await getDb().collection(name).orderBy("order", "asc").get();
    if (snap.empty) return fallback;
    return snap.docs
      .map(strip)
      .filter((d) => d.visible !== false);
  } catch {
    return fallback;
  }
}

export async function getGallery() {
  return getCollection("gallery", DEFAULT_GALLERY);
}

export async function getFaqs() {
  return getCollection("faqs", DEFAULT_FAQS);
}

export async function getServices() {
  return getCollection("services", DEFAULT_SERVICES);
}

export async function getHomeContent() {
  try {
    const doc = await getDb().collection("content").doc("homepage").get();
    if (!doc.exists) return DEFAULT_HOME;
    // Merge so any missing fields fall back to defaults.
    return { ...DEFAULT_HOME, ...doc.data() };
  } catch {
    return DEFAULT_HOME;
  }
}

// Business contact details (NAP). Adds a derived `phoneTel` (digits + leading +)
// for tel: links so admins only have to maintain the display `phone`.
export async function getContact() {
  let data = { ...DEFAULT_CONTACT };
  try {
    const doc = await getDb().collection("content").doc("contact").get();
    if (doc.exists) data = { ...DEFAULT_CONTACT, ...doc.data() };
  } catch {
    // fall through to defaults
  }
  delete data.updatedAt;
  data.phoneTel = (data.phone || "").replace(/[^\d+]/g, "");
  return data;
}
