import Link from "next/link";
import { SITE } from "../lib/seo";
import { getHomeContent, getContact } from "../lib/content";

export default async function Footer() {
  const [{ logoSrc }, contact] = await Promise.all([getHomeContent(), getContact()]);
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <div className="brand footer-brand-logo">
            <img src={logoSrc || "/images/arg-logo.png"} alt={SITE.name} className="brand-logo brand-logo-footer" />
          </div>
          <p>Surgical-precision bond &amp; commercial cleaning across Brisbane. Clean spaces. Better places.</p>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link href="/services/end-of-lease-bond-cleaning">End of Lease / Bond Clean</Link></li>
            <li><Link href="/services/builders-cleaning">Builders &amp; Post-Construction</Link></li>
            <li><Link href="/services/commercial-cleaning">Commercial &amp; Office Clean</Link></li>
            <li><Link href="/services/deep-cleaning">Deep / Spring Clean</Link></li>
            <li><Link href="/services">All Services</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about">About ARG</Link></li>
            <li><Link href="/gallery">Our Work</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/book">Book a Clean</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p style={{ color: "rgba(255,255,255,.5)", marginBottom: "1rem", fontSize: ".9rem" }}>
            {contact.addressStreet}<br />
            {contact.addressSuburb} {contact.addressState} {contact.addressPostcode}
          </p>
          <p style={{ color: "rgba(255,255,255,.5)", marginBottom: "1rem", fontSize: ".9rem" }}>{contact.hours}</p>
          <a href={`tel:${contact.phoneTel}`} className="footer-tel" style={{ display: "block", marginBottom: ".5rem" }}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="footer-email" style={{ display: "block", color: "var(--cream)", textDecoration: "none", fontSize: ".95rem", marginBottom: "1.25rem" }}>{contact.email}</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="footer-social-link" style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", color: "rgba(255,255,255,.7)", textDecoration: "none", fontSize: ".9rem", marginBottom: "1.5rem" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
            Follow us on Facebook
          </a>
          <div className="footer-badges">
            <span>ABN {contact.abn}</span>
            <span>Bond Back Guarantee</span>
            <span>Brisbane &amp; Logan Wide</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved · Brisbane, Queensland, Australia.</p>
        <div className="footer-bottom-links">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
