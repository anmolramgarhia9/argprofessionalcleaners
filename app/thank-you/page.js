import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { getContact } from "../lib/content";
import ConversionPing from "./ConversionPing";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Thanks — We'll Be in Touch Within 2 Hours | ARG Cleaners Brisbane",
  description:
    "Your quote request has been received. We'll confirm by phone, SMS or email within 2 business hours.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default async function ThankYou() {
  const contact = await getContact();
  return (
    <>
      <Header />
      <ConversionPing />

      <section className="section" style={{ paddingTop: "10rem", paddingBottom: "8rem", textAlign: "center" }}>
        <div className="section-inner" style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ width: 96, height: 96, margin: "0 auto 2rem", borderRadius: "50%", background: "var(--cyan-lt)", display: "grid", placeItems: "center", color: "var(--cyan)" }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className="section-label" style={{ justifyContent: "center", display: "flex" }}>Quote received</div>
          <h1 className="section-heading">Thanks — <em>we're on it.</em></h1>
          <p style={{ fontSize: "1.15rem", color: "var(--ink-mid)", maxWidth: 560, margin: "0 auto 2.5rem" }}>
            We've received your request and a member of our Brisbane team will reach out within 2 business hours with a fixed-price quote and available dates.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
            <a href={`tel:${contact.phoneTel}`} className="btn-primary">Call us now: {contact.phone}</a>
            <Link href="/gallery" className="btn-ghost">See real Brisbane results</Link>
          </div>

          <div className="thank-you-meta">
            <div>
              <strong>What happens next</strong>
              <ol>
                <li>We review your job details (within 2 hours).</li>
                <li>You receive a fixed-price quote by SMS or email.</li>
                <li>Pick a time that suits — we confirm same day.</li>
              </ol>
            </div>
            <div>
              <strong>While you wait</strong>
              <ul>
                <li><Link href="/services/end-of-lease-bond-cleaning">Read about our bond clean</Link></li>
                <li><Link href="/gallery">Browse real before/after photos</Link></li>
                <li><Link href="/faq">Browse common questions</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
