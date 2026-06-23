"use client";

// Client-side Firebase init for the admin panel login (browser only).
// Uses the public web-app config (NEXT_PUBLIC_FIREBASE_*).
// These values are safe to expose — security is enforced server-side via
// the session-cookie + ADMIN_EMAILS allowlist, and via Firestore/Storage rules.

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Guard against missing env vars at build time (NEXT_PUBLIC_* are inlined by
// Vercel at their build; locally they may be absent, which would crash the
// prerender pass even though this code only runs in the browser at runtime).
const app = firebaseConfig.apiKey
  ? (getApps().length ? getApp() : initializeApp(firebaseConfig))
  : null;

export const auth = app ? getAuth(app) : null;
export const googleProvider = app ? new GoogleAuthProvider() : null;
