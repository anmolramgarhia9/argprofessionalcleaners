"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "../lib/seo";
import { useSiteSettings } from "../lib/useSiteSettings";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const settings = useSiteSettings();
  const logoSrc = settings?.logoSrc || "/images/arg-logo.png";
  const phone = settings?.contact?.phone || SITE.phone;
  const phoneTel = settings?.contact?.phoneTel || SITE.phoneTel;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="progress-line" id="progressLine"></div>
      <header className={`site-header${scrolled ? " scrolled" : ""}`} id="siteHeader">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
            <img src={logoSrc} alt={SITE.name} className="brand-logo" />
          </Link>
          <nav className={`main-nav${open ? " open" : ""}`} id="mainNav" aria-label="Main">
            <div className="nav-links-wrapper-mobile">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              ))}
            </div>
            <div className="nav-mobile-footer">
              <a href={`tel:${phoneTel}`} className="nav-mobile-phone">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{phone}</span>
              </a>
              <p className="nav-mobile-tagline">Brisbane's 100% Bond Cleaners</p>
            </div>
          </nav>
          <div className="header-actions">
            <a href={`tel:${phoneTel}`} className="tel-link" aria-label={`Call ${phone}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{phone}</span>
            </a>
            <Link href="/book" className="nav-cta">Free Quote</Link>
            <button
              className={`burger${open ? " open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
