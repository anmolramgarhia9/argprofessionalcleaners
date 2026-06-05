import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import LeadForm from "../components/LeadForm";
import { SITE, breadcrumbsLd } from "../lib/seo";
import { getGallery, getContact } from "../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Book a Clean Brisbane — Free Quote in 60 Seconds | ARG Cleaners",
  description:
    "Book your Brisbane bond, builders, deep or commercial clean. Fixed-price quote, confirmed within 2 hours. 100% Bond Back Guarantee.",
  alternates: { canonical: "/book" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Book a Clean Brisbane — Free Quote in 60 Seconds | ARG Cleaners",
    description: "Book your Brisbane bond, builders, deep or commercial clean. Fixed-price quote, confirmed within 2 hours. 100% Bond Back Guarantee.",
    url: "/book",
    type: "website",
  },
};

export default async function Book() {
  // Same editable gallery as /gallery, split into two marquee rows.
  const PHOTOS = await getGallery();
  const contact = await getContact();
  const half = Math.ceil(PHOTOS.length / 2);
  const ROW_1 = PHOTOS.slice(0, half);
  const ROW_2 = PHOTOS.slice(half);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "Book", path: "/book" },
          ])),
        }}
      />
      <Header />

      <section className="book-page" id="book">
        {/* Same warm background treatment as the rest of the site */}
        <div className="hero-bg">
          <div className="hero-grain"></div>
          <div className="hero-glow hero-glow-1"></div>
          <div className="hero-glow hero-glow-2"></div>
        </div>

        <div className="book-page-inner">
          <div className="book-page-left">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Book</span>
            </nav>
            <div className="section-label">Book a Clean</div>
            <h1 className="section-heading">60 seconds to<br /><em>your free quote.</em></h1>
            <p className="book-page-desc">No upfront payment. Confirmed within 2 hours. Servicing all of Greater Brisbane.</p>

            <div className="book-trust-list">
              <div className="book-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                <span>100% Bond Back Guarantee</span>
              </div>
              <div className="book-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                <span>Fixed-Price Quotes · No Hidden Costs</span>
              </div>
              <div className="book-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                <span>Fully Equipped, Uniformed Crew</span>
              </div>
              <div className="book-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                <span>Same-Week Availability</span>
              </div>
              <div className="book-trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                <span>REA Checklist Compliant</span>
              </div>
            </div>

            <div className="book-call-box">
              <div className="book-call-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <strong>Prefer to call?</strong>
                <p>
                  <a href={`tel:${contact.phoneTel}`}>{contact.phone}</a>
                  <br />Mon–Sun · 7 am – 8 pm AEST
                </p>
              </div>
            </div>
          </div>

          <div className="book-page-right">
            <div className="book-form-card">
              <div className="svc-form-eyebrow">Free Quote · 60s</div>
              <h3>Tell us about your job</h3>
              <p className="svc-form-sub">We'll send a fixed-price quote within 2 hours.</p>
              <LeadForm source="book-page" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Work — scrolling photo gallery ── */}
      <section className="section gallery-section" id="our-work">
        <div className="section-inner">
          <div className="section-label">Our Work</div>
          <h2 className="section-heading">Real results from<br /><em>real Brisbane jobs.</em></h2>
          <p className="section-sub">No renders. No stock photos. Every image is a phone shot from an actual ARG clean.</p>
        </div>

        <div className="gallery-rows">
          {/* Row 1 — slides left */}
          <div className="gallery-row">
            <div className="gallery-track">
              {[...ROW_1, ...ROW_1].map((p, i) => (
                <div className="gallery-item" key={`r1-${i}`}>
                  <Image src={p.src} alt={`${p.category} — ${p.caption}`} fill sizes="300px" style={{ objectFit: "cover" }} />
                  <div className="gallery-item-overlay"></div>
                  <div className="gallery-item-info">
                    <span>{p.category}</span>
                    <p>{p.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 — slides right (reverse) */}
          <div className="gallery-row">
            <div className="gallery-track gallery-track-reverse">
              {[...ROW_2, ...ROW_2].map((p, i) => (
                <div className="gallery-item" key={`r2-${i}`}>
                  <Image src={p.src} alt={`${p.category} — ${p.caption}`} fill sizes="300px" style={{ objectFit: "cover" }} />
                  <div className="gallery-item-overlay"></div>
                  <div className="gallery-item-info">
                    <span>{p.category}</span>
                    <p>{p.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/gallery" className="btn-ghost">
            View full gallery
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
