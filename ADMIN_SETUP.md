# Admin Panel — Setup Guide

The admin panel lives at **`/admin`** and lets your team manage leads and site
content (gallery, FAQ, services, homepage). It is protected by Firebase
Authentication with a server-verified session cookie and an email allowlist.

## How security works (in brief)

- Admins sign in at `/admin/login` with **email/password** or **Google**.
- The browser sends the Firebase ID token to `/api/admin/session`, which:
  1. verifies the token,
  2. checks the email against the **`ADMIN_EMAILS`** allowlist,
  3. issues an httpOnly **session cookie**.
- Edge middleware (`middleware.js`) blocks `/admin/*` without the cookie.
- Every admin page and API route re-verifies the cookie **and** the allowlist
  server-side (`app/lib/adminAuth.js`) — so a cookie alone is never enough.
- All Firestore/Storage access is server-side via the Admin SDK. Direct client
  access is denied by `firestore.rules` / `storage.rules`.

---

## 1. Firebase Console setup

You already use Firebase for leads. Add the following:

### a) Enable Authentication
1. Firebase Console → **Build → Authentication → Get started**.
2. **Sign-in method** tab → enable **Email/Password**.
3. Enable **Google** (pick a support email).
4. Under Authentication → **Settings → Authorized domains**, ensure your
   production domain (and `localhost`) are listed.

### b) Create your admin user (email/password)
- Authentication → **Users → Add user** → enter your email + a password.
- (Google sign-in users are created automatically on first login — but they
  must still be on the `ADMIN_EMAILS` allowlist to get in.)

### c) Enable Storage (for gallery uploads)
1. Firebase Console → **Build → Storage → Get started**.
2. Accept the default bucket (usually `your-project-id.appspot.com`).

### d) Get the Web App config (client login)
1. Project Settings → **General → Your apps**.
2. If no Web app exists, click **Add app → Web** and register one.
3. Copy the `firebaseConfig` values into `.env.local` (see below).

---

## 2. Environment variables (`.env.local`)

Add these to the existing `.env.local` (see `.env.example` for the template):

```bash
# Allowlist — only these emails can access /admin
ADMIN_EMAILS=you@example.com,teammate@example.com

# Firebase Web App config (safe to expose; from Project Settings → Web app)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# Optional — only if your bucket name differs from "<projectId>.appspot.com"
# FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
```

The server-side `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and
`FIREBASE_PRIVATE_KEY` are already configured for lead capture and are reused
by the admin panel.

Restart `npm run dev` after editing env vars.

---

## 3. Deploy the security rules

The repo includes `firestore.rules` and `storage.rules` that deny all direct
client access (everything goes through the server). Deploy them with the
Firebase CLI, or paste their contents into the Console:

- Firestore: **Firestore Database → Rules** → paste `firestore.rules` → Publish.
- Storage: **Storage → Rules** → paste `storage.rules` → Publish.

(CLI alternative: `firebase deploy --only firestore:rules,storage`.)

---

## 4. First run

1. `npm run dev`
2. Go to **`/admin`** → you'll be redirected to **`/admin/login`**.
3. Sign in with an allowlisted account.
4. On the **Dashboard**, click **"Seed default content"** once. This copies the
   site's current gallery, FAQ, services and homepage text into Firestore so you
   can edit them. (Idempotent — only fills empty collections.)
5. Edit content under **Gallery / FAQ / Services / Homepage**. Public pages
   update immediately (they read from Firestore, with the original hardcoded
   content as a safe fallback).

---

## Notes

- **Before seeding**, public pages render the built-in default content, so
  nothing breaks if you deploy before clicking Seed.
- Gallery uploads are limited to images ≤ 8 MB (jpg/png/webp/avif).
- To add/remove admins, edit `ADMIN_EMAILS` and redeploy. No code changes.
- Leads continue to be captured exactly as before; the panel just reads and
  annotates them.
