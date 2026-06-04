import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { breadcrumbsLd } from "../lib/seo";

export const metadata = {
  title: "Cleaning Services Melbourne — Bond, Builders, Commercial, Deep",
  description:
    "Full-service cleaning across Melbourne. End of lease, builders, commercial, deep cleans. 100% Bond Back Guarantee. Get a fixed-price quote in 60 seconds.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Cleaning Services Melbourne — Bond, Builders, Commercial, Deep",
    description: "Full-service cleaning across Melbourne. End of lease, builders, commercial, deep cleans. 100% Bond Back Guarantee. Get a fixed-price quote in 60 seconds.",
    url: "/services",
    type: "website",
  },
};

const SERVICES = [
  {
    slug: "/services/end-of-lease-bond-cleaning",
    title: "End of Lease / Bond Cleaning",
    short: "REA-compliant bond cleans with our 100% Bond Back Guarantee.",
    img: "/images/20251126_140226.jpg.jpeg",
    price: "From $260",
  },
  {
    slug: "/services/builders-cleaning",
    title: "Builders & Post-Construction",
    short: "Plaster, dust, paint and debris removed. Handover-ready.",
    img: "/images/IMG-20251127-WA0034.jpeg",
    price: "Custom quote",
  },
  {
    slug: "/services/commercial-cleaning",
    title: "Commercial & Office Cleaning",
    short: "Recurring or one-off cleans for Melbourne offices, retail & gyms.",
    img: "/images/20251127_162125.jpg.jpeg",
    price: "From $55/hr",
  },
  {
    slug: "/services/deep-cleaning",
    title: "Deep / Spring Cleaning",
    short: "Top-to-bottom surgical deep cleans for tired homes.",
    img: "/images/20251124_184103.jpg.jpeg",
    price: "From $320",
  },
];

export default function ServicesIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ])),
        }}
      />
      <Header />

      <section className="hero hero-slim">
        <div className="hero-bg">
          <div className="hero-grain"></div>
          <div className="hero-glow hero-glow-1"></div>
        </div>
        <div className="hero-inner" style={{ gridTemplateColumns: "1fr" }}>
          <div className="hero-left" style={{ maxWidth: 800 }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Services</span>
            </nav>
            <h1 className="hero-title">Cleaning services<br /><em>for every Melbourne property.</em></h1>
            <p className="hero-body">From bond cleans to commercial scrubs, builders handovers to seasonal deep cleans — one trusted team across Greater Melbourne, backed by our 100% Bond Back Guarantee.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="svc-cards-grid">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={s.slug} className="svc-card-link">
              <article className="svc-card-tile">
                <div className="svc-card-img">
                  <img src={s.img} alt={s.title} loading="lazy" />
                </div>
                <div className="svc-card-body">
                  <div className="svc-card-price">{s.price}</div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <span className="svc-card-arrow">
                    Explore
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
