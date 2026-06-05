// Shared Firebase Admin (server-only) singleton.
// Used by the public lead endpoint, the admin auth/session layer,
// and all admin content/lead mutation routes.
//
// REQUIRED ENV VARS:
//   FIREBASE_PROJECT_ID
//   FIREBASE_CLIENT_EMAIL
//   FIREBASE_PRIVATE_KEY
// OPTIONAL:
//   FIREBASE_STORAGE_BUCKET (defaults to "<projectId>.appspot.com")

import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { getStorage } from "firebase-admin/storage";

export function getFirebaseApp() {
  if (getApps().length > 0) return getApps()[0];

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !rawKey) {
    throw new Error(
      "Missing Firebase credentials. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in .env.local"
    );
  }

  const privateKey = rawKey.replace(/\\n/g, "\n");
  // New Firebase projects use the "<projectId>.firebasestorage.app" bucket
  // domain; only legacy projects use "<projectId>.appspot.com". Default to the
  // new domain so uploads don't fail with "bucket does not exist" when the env
  // var is unset.
  const storageBucket =
    process.env.FIREBASE_STORAGE_BUCKET ||
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    `${projectId}.firebasestorage.app`;

  return initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
    storageBucket,
  });
}

export function getDb() {
  return getFirestore(getFirebaseApp());
}

export function getAdminAuth() {
  return getAuth(getFirebaseApp());
}

export function getBucket() {
  return getStorage(getFirebaseApp()).bucket();
}

export { FieldValue };
