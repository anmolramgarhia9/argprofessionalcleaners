import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import LeadForm from "../components/LeadForm";
import { SITE, breadcrumbsLd } from "../lib/seo";
import { getContact } from "../lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Contact ARG Professional Cleaners Brisbane — Phone, Email, Quote",
  description:
    "Speak to Brisbane's bond cleaning specialists. Phone, email, and instant quote form. We respond within 2 hours during business hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ARG Professional Cleaners Brisbane — Phone, Email, Quote",
    description: "Speak to Brisbane's bond cleaning specialists. Phone, email, and instant quote form. We respond within 2 hours during business hours.",
    url: "/contact",
    type: "website",
  },
};

export default async function Contact() {
  const contact = await getContact();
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
          <h1 className="section-heading">Speak to Brisbane's<br /><em>bond cleaning team.</em></h1>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-tile">
              <h3>Phone</h3>
              <a href={`tel:${contact.phoneTel}`} className="contact-big-link">{contact.phone}</a>
              <p>{contact.hours}</p>
            </div>
            <div className="contact-tile">
              <h3>Email</h3>
              <a href={`mailto:${contact.email}`} className="contact-big-link">{contact.email}</a>
              <p>Replies within 2 business hours</p>
            </div>
            <div className="contact-tile">
              <h3>Office</h3>
              <p>{contact.addressStreet}<br />{contact.addressSuburb} {contact.addressState} {contact.addressPostcode}</p>
              <p>ABN {contact.abn}</p>
            </div>
            <div className="contact-tile">
              <h3>Service area</h3>
              <p>All of Greater Brisbane — CBD, Northside, Southside, East Brisbane, and Western Suburbs.</p>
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
