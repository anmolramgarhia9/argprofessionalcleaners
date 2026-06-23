"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "../../lib/firebaseClient";
import "../admin.css";

// Where to land after login — honour ?next= if it's a safe in-app path.
function nextTarget() {
  if (typeof window === "undefined") return "/admin";
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/admin") ? n : "/admin";
}

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Exchange a freshly-signed-in user for a server session cookie.
  async function establishSession(user) {
    const idToken = await user.getIdToken();
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      // Not authorised → drop the client auth state too.
      await signOut(auth).catch(() => {});
      throw new Error(data.error || "Login failed.");
    }
    router.replace(nextTarget());
  }

  async function handleEmailLogin(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await establishSession(cred.user);
    } catch (err) {
      setError(friendly(err));
      setBusy(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await establishSession(cred.user);
    } catch (err) {
      setError(friendly(err));
      setBusy(false);
    }
  }

  return (
    <div className="admin-root">
      <div className="admin-login-wrapper">
        {/* Left side: Image and branding */}
        <div className="admin-login-image-side">
          <div className="admin-login-image-overlay" />
          <div className="admin-login-image-brand">
            <img src="/images/arg-logo.png" alt="ARG Logo" className="admin-login-brand-logo" />
            <span className="admin-login-brand-name">ARG Cleaner</span>
          </div>
          <div className="admin-login-image-content">
            <h2>Professional Cleaning Services</h2>
            <p>Delivering high-quality residential, commercial, and bond cleaning services across Brisbane.</p>
          </div>
        </div>

        {/* Right side: Login form */}
        <div className="admin-login-form-side">
          <div className="admin-login-form-container">
            <div className="admin-login-mobile-brand">
              <img src="/images/arg-logo.png" alt="ARG Logo" className="admin-login-mobile-logo" />
              <span className="admin-login-mobile-name">ARG Cleaner</span>
            </div>
            <div className="admin-login-form-header">
              <h1>Admin Portal</h1>
              <p>Sign in to manage leads and site content.</p>
            </div>

            {error && <div className="a-msg error">{error}</div>}

            <form onSubmit={handleEmailLogin}>
              <div className="a-field">
                <label className="a-label" htmlFor="email">Email</label>
                <input
                  id="email" type="email" className="a-input" required
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  placeholder="Enter your email"
                />
              </div>
              <div className="a-field">
                <label className="a-label" htmlFor="password">Password</label>
                <div className="a-input-wrap">
                  <input
                    id="password" type={showPassword ? "text" : "password"} className="a-input" required
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="a-pw-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    )}
                  </button>
                </div>
              </div>
              <button type="submit" className="a-btn a-btn-primary" style={{ width: "100%" }} disabled={busy}>
                {busy ? "Signing in…" : "Sign in"}
              </button>
            </form>

            <div className="a-divider">or</div>

            <button type="button" className="a-btn a-google" onClick={handleGoogleLogin} disabled={busy}>
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.5 0 10.5-2.1 14.3-5.6l-6.6-5.6C29.6 34.5 26.9 35.5 24 35.5c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.6 5.6C41.7 36 44 30.6 44 24c0-1.3-.1-2.3-.4-3.5z"/></svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function friendly(err) {
  const code = err?.code || "";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found"))
    return "Incorrect email or password.";
  if (code.includes("popup-closed")) return "Sign-in cancelled.";
  if (code.includes("too-many-requests")) return "Too many attempts. Try again later.";
  return err?.message || "Login failed.";
}
