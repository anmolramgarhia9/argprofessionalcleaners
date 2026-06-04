import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import LeadForm from "../components/LeadForm";
import { SITE, breadcrumbsLd } from "../lib/seo";

export const metadata = {
  title: "Contact ARG Professional Cleaners Melbourne — Phone, Email, Quote",
  description:
    "Speak to Melbourne's bond cleaning specialists. Phone, email, and instant quote form. We respond within 2 hours during business hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ARG Professional Cleaners Melbourne — Phone, Email, Quote",
    description: "Speak to Melbourne's bond cleaning specialists. Phone, email, and instant quote form. We respond within 2 hours during business hours.",
    url: "/contact",
    type: "website",
  },
};

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ])),
        }}
      />
      <Header />

      <section className="section" style={{ paddingTop: "8rem" }}>
        <div className="section-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>
          <div className="section-label">Get in touch</div>
          <h1 className="section-heading">Speak to Melbourne's<br /><em>bond cleaning team.</em></h1>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-tile">
              <h3>Phone</h3>
              <a href={`tel:${SITE.phoneTel}`} className="contact-big-link">{SITE.phone}</a>
              <p>Mon–Sun, 7am–8pm AEST</p>
            </div>
            <div className="contact-tile">
              <h3>Email</h3>
              <a href={`mailto:${SITE.email}`} className="contact-big-link">{SITE.email}</a>
              <p>Replies within 2 business hours</p>
            </div>
            <div className="contact-tile">
              <h3>Office</h3>
              <p>{SITE.address.street}<br />{SITE.address.suburb} {SITE.address.state} {SITE.address.postcode}</p>
              <p>ABN {SITE.abn}</p>
            </div>
            <div className="contact-tile">
              <h3>Service area</h3>
              <p>All of Greater Melbourne — CBD, Inner / Outer Suburbs, Bayside, South East, North East, Mornington Peninsula.</p>
            </div>
          </div>

          <div className="svc-form-card" style={{ maxWidth: 640 }}>
            <div className="svc-form-eyebrow">Free Quote · 60s</div>
            <h3>Send us a message</h3>
            <p className="svc-form-sub">We'll reply within 2 hours.</p>
            <LeadForm source="contact-page" />
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
