import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { SITE, breadcrumbsLd } from "../lib/seo";
import { getHomeContent, getContact } from "../lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "About ARG Professional Cleaners — Brisbane's Bond Clean Specialists",
  description:
    "Brisbane & Logan-based cleaning company built on one promise: 100% bond back. Backed by our 72-hour free re-clean and an REA-checklist-compliant standard.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ARG Professional Cleaners — Brisbane's Bond Clean Specialists",
    description: "Brisbane & Logan-based cleaning company built on one promise: 100% bond back. Backed by our 72-hour free re-clean and an REA-checklist-compliant standard.",
    url: "/about",
    type: "website",
  },
};

export default async function About() {
  const home = await getHomeContent();
  const contact = await getContact();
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
        <div className="hero-inner">
          <div className="hero-left">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
            </nav>
            <h1 className="hero-title">Brisbane-owned. <em className="hero-italic">Bond-back focused.</em></h1>
            <p className="hero-body">
              ARG Professional Cleaners was built around one promise: when a Brisbane tenant hands back the keys, they get 100% of their bond back. We protect that promise with a fully equipped, uniformed crew, an REA-checklist-driven standard, and a 72-hour free re-clean if your agent flags anything.
            </p>
            <div className="hero-actions">
              <Link href="/book" className="btn-primary">Get Free Quote</Link>
              <a href={`tel:${contact.phoneTel}`} className="btn-ghost">
                <span className="desktop-phone-text">Call {contact.phone}</span>
                <span className="mobile-phone-text">Call Us</span>
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-card hero-card-main">
              <Image src={home.aboutHeroImg} alt={home.aboutHeroImgAlt} fill priority sizes="(max-width: 900px) 80vw, 600px" style={{ objectFit: "cover" }} />
              <div className="hero-card-badge">
                <span className="badge-stars">✓ REA Checklist</span>
                <span>Bond Back Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="about-grid">
          <div>
            <div className="section-label">Our story</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>Built by Brisbane renters who got fed up.</h2>
            <p>We started ARG after losing a bond ourselves to a clean that "looked fine" but didn't pass an REA checklist. We rebuilt the process around what property managers actually mark down for — and we haven't stopped refining it since.</p>
            <p>Today we operate Brisbane-wide with a permanent crew, our own equipment, and a single rule: the clean isn't finished until it would pass an inspection.</p>
          </div>
          <div>
            <div className="section-label">Our promise</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>If your agent flags it, we fix it free.</h2>
            <ul className="svc-incl-list">
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>72-hour re-clean shield on every bond job</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>Cleaned to the Queensland REA exit checklist</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>Fully equipped, uniformed crew</span></li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg><span>Same-week availability, Brisbane &amp; Logan</span></li>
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
