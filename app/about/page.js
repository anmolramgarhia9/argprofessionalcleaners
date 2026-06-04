import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { SITE, breadcrumbsLd } from "../lib/seo";

export const metadata = {
  title: "About ARG Professional Cleaners — Melbourne's Bond Clean Specialists",
  description:
    "Melbourne-owned cleaning company built on one promise: 100% bond back, every time. Police-checked crew, $10M insured, WorkSafe compliant.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ARG Professional Cleaners — Melbourne's Bond Clean Specialists",
    description: "Melbourne-owned cleaning company built on one promise: 100% bond back, every time. Police-checked crew, $10M insured, WorkSafe compliant.",
    url: "/about",
    type: "website",
  },
};

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ])),
        }}
      />
      <Header />

      <section className="hero hero-slim">
        <div className="hero-bg">
          <div className="hero-grain"></div>
          <div className="hero-glow hero-glow-1"></div>
        </div>
        <div className="hero-inner" style={{ gridTemplateColumns: "1.2fr .8fr" }}>
          <div className="hero-left">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
            </nav>
            <h1 className="hero-title">Melbourne-owned. <em className="hero-italic">Bond-back focused.</em></h1>
            <p className="hero-body">
              ARG Professional Cleaners was built around one promise: when a Melbourne tenant hands back the keys, they get 100% of their bond back. We protect that promise every single day with a police-checked, uniformed crew and a 72-hour re-clean shield.
            </p>
            <div className="hero-actions">
              <Link href="/book" className="btn-primary">Get Free Quote</Link>
              <a href={`tel:${SITE.phoneTel}`} className="btn-ghost">Call {SITE.phone}</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-card hero-card-main">
              <img src="/images/20251125_135933.jpg.jpeg" alt="Detail finish from a Melbourne bond clean" />
              <div className="hero-card-badge">
                <span className="badge-stars">★★★★★</span>
                <span>1,200+ Melbourne jobs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="about-grid">
          <div>
            <div className="section-label">Our story</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>Built by Melbourne renters who got fed up.</h2>
            <p>We started ARG after losing a bond ourselves to a clean that "looked fine" but didn't pass an REA checklist. We rebuilt the process around what property managers actually mark down for — and we haven't stopped refining it since.</p>
            <p>Today we operate Melbourne-wide with a permanent crew, our own equipment, and a single rule: the clean isn't finished until it would pass an inspection.</p>
          </div>
          <div>
            <div className="section-label">Our promise</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>If your agent flags it, we fix it free.</h2>
            <ul className="svc-incl-list">
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>72-hour re-clean shield on every bond job</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>$10M Public Liability insurance</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>Police-checked, uniformed crew</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>WorkSafe Victoria compliant</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>Fixed-price quote, no surprises</span></li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
