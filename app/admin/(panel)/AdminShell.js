"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebaseClient";
import { useState, useEffect } from "react";

const NAV = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    )
  },
  {
    href: "/admin/leads",
    label: "Leads",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    href: "/admin/gallery",
    label: "Gallery",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    )
  },
  {
    href: "/admin/faqs",
    label: "FAQ",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  },
  {
    href: "/admin/services",
    label: "Services",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    )
  },
  {
    href: "/admin/homepage",
    label: "Homepage",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    )
  },
  {
    href: "/admin/contact",
    label: "Contact",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  },
];

export default function AdminShell({ email, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => {});
    await signOut(auth).catch(() => {});
    router.replace("/admin/login");
  }

  const currentLabel = NAV.find((item) =>
    item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
  )?.label ?? "Admin";

  const NavLinks = ({ onLinkClick }) => (
    <>
      <nav className="admin-nav-list">
        {NAV.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`admin-nav-link${active ? " active" : ""}`}
              onClick={onLinkClick}
            >
              <span className="nav-link-icon">{item.icon}</span>
              <span className="nav-link-text">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="admin-nav-spacer" />
      <div className="admin-user-profile">
        <div className="admin-avatar">
          {email ? email.charAt(0).toUpperCase() : "A"}
        </div>
        <div className="admin-user-info">
          <span className="admin-user-role">Administrator</span>
          <span className="admin-user-email" title={email}>{email}</span>
        </div>
      </div>
      <button className="admin-logout-btn" onClick={handleLogout}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span>Log out</span>
      </button>
    </>
  );

  return (
    <div className="admin-root">
      {/* ── Mobile top bar ─────────────────────────────────── */}
      <header className="admin-mobile-bar">
        {/* Brand */}
        <div className="admin-mobile-brand">
          <div className="admin-mobile-logo-wrap">
            <img src="/images/arg-logo.png" alt="ARG" className="admin-mobile-logo-img" />
          </div>
          <div className="admin-mobile-brand-text">
            <span className="admin-mobile-brand-name">ARG Cleaner</span>
            <span className="admin-mobile-brand-sub">Admin Panel</span>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className="admin-hamburger"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation"
        >
          <span /><span /><span />
        </button>
      </header>

      {/* ── Drawer overlay ─────────────────────────────────── */}
      {drawerOpen && (
        <div
          className="admin-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
        />
      )}
      <aside className={`admin-drawer${drawerOpen ? " open" : ""}`}>
        <div className="admin-brand-container">
          <div className="admin-logo-badge">
            <img src="/images/arg-logo.png" alt="ARG" className="admin-brand-logo" />
          </div>
          <div className="admin-brand-text">
            <span className="brand-title">ARG Cleaner</span>
            <span className="brand-subtitle">Admin Panel</span>
          </div>
          <button
            className="admin-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <NavLinks onLinkClick={() => setDrawerOpen(false)} />
      </aside>

      {/* ── Desktop sidebar ────────────────────────────────── */}
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <div className="admin-brand-container">
            <div className="admin-logo-badge">
              <img src="/images/arg-logo.png" alt="ARG" className="admin-brand-logo" />
            </div>
            <div className="admin-brand-text">
              <span className="brand-title">ARG Cleaner</span>
              <span className="brand-subtitle">Admin Panel</span>
            </div>
          </div>
          <NavLinks onLinkClick={undefined} />
        </aside>

        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
