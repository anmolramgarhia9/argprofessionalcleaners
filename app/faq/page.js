import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { SITE, breadcrumbsLd, faqLd } from "../lib/seo";

export const metadata = {
  title: "Cleaning FAQ Melbourne — Bond, Pricing, Coverage | ARG Cleaners",
  description:
    "Answers to common questions about bond cleaning, pricing, availability, insurance, and our 100% Bond Back Guarantee across Melbourne.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Cleaning FAQ Melbourne — Bond, Pricing, Coverage | ARG Cleaners",
    description: "Answers to common questions about bond cleaning, pricing, availability, insurance, and our 100% Bond Back Guarantee across Melbourne.",
    url: "/faq",
    type: "website",
  },
};

const FAQS = [
  { q: "What does the Bond Back Guarantee cover?", a: "All cleaning tasks on a typical Victorian REA exit checklist — wall marks, carpets, baseboards, window tracks, ovens, range hoods, bathrooms and exhaust fans. If your agent flags anything within 72 hours, we re-attend free." },
  { q: "How soon can you attend my Melbourne property?", a: "We usually need 3–5 days advance notice, especially end-of-month. For urgent handovers, submit the booking form and we'll attempt same-week fit-in." },
  { q: "Do you supply equipment and chemicals?", a: "Yes. The crew arrives with commercial degreasers, dual-motor HEPA vacuums, sanitisers and scrubbing tools. You provide nothing." },
  { q: "Are there hidden costs?", a: "Never. Quotes are fully fixed based on bedrooms / bathrooms / condition. The only adjustment is if condition is exceptional — we'll align with you before starting." },
  { q: "Which Melbourne suburbs do you service?", a: "All of Greater Melbourne — CBD, Inner North, Inner East, Inner West, Bayside, South East, North East, and Mornington Peninsula." },
  { q: "Are you insured?", a: "Yes. $10M Public Liability and WorkSafe Victoria compliant. Certificates available on request." },
  { q: "Can I book online?", a: "Yes — our 60-second form gives a fixed-price quote. We confirm bookings within 2 hours during business hours." },
  { q: "Do you do commercial recurring cleans?", a: "Yes — weekly, fortnightly or monthly. Single keyholder, consistent crew, transparent monthly invoicing." },
];

export default function FAQ() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQS)) }}
      />
      <Header />

      <section className="section faq-section" id="faq" style={{ paddingTop: "8rem" }}>
        <div className="faq-inner">
          <div className="faq-left">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>FAQ</span>
            </nav>
            <div className="section-label">FAQ</div>
            <h1 className="section-heading">Everything you need<br /><em>to know.</em></h1>
            <p className="faq-subtext">Can't find what you're looking for? Call us — we answer in seconds.</p>

            <div className="faq-stat-cards">
              <div className="faq-stat">
                <span className="faq-stat-num">72h</span>
                <span className="faq-stat-label">Free re-clean window</span>
              </div>
              <div className="faq-stat">
                <span className="faq-stat-num">5★</span>
                <span className="faq-stat-label">Average client rating</span>
              </div>
            </div>

            <a href={`tel:${SITE.phoneTel}`} className="btn-primary faq-cta-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Us Now
            </a>
          </div>

          <div className="faq-items">
            {FAQS.map((f, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-q" type="button">
                  <div className="faq-q-num">{String(i + 1).padStart(2, "0")}</div>
                  <span>{f.q}</span>
                  <div className="faq-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                  </div>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
