import Link from "next/link";
import Image from "next/image";
import LeadForm from "./LeadForm";
import { SITE, breadcrumbsLd, faqLd, serviceLd } from "../lib/seo";
import { getContact } from "../lib/content";

// Reusable layout for every service landing page. Each service supplies
// its own copy, checklist, FAQs, hero image. Designed to score well on
// Google Ads Quality Score: H1 matches keyword, fast above-the-fold,
// single primary CTA, trust signals, local proof, FAQ schema.
export default async function ServiceLanding({
  slug,
  title,
  h1,
  intro,
  heroImg,
  heroAlt,
  fromPrice,
  defaultService,
  source,
  inclusions,
  whyChoose,
  faqs,
}) {
  const contact = await getContact();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: title, path: slug },
          ])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd({ name: title, description: intro, slug })) }}
      />
      {faqs?.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }}
        />
      ) : null}

      <section className="hero hero-slim">
        <div className="hero-bg">
          <div className="hero-grain"></div>
          <div className="hero-glow hero-glow-1"></div>
          <div className="hero-glow hero-glow-2"></div>
        </div>
        <div className="hero-inner">
          <div className="hero-left">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span>{title}</span>
            </nav>
            <div className="hero-eyebrow">
              <span className="dot-live"></span>
              <span>Brisbane · Same-Week Availability</span>
            </div>
            <h1 className="hero-title">{h1}</h1>
            <p className="hero-body">{intro}</p>
            <div className="hero-actions">
              <Link href="/book" className="btn-primary">Get Free Quote</Link>
              <a href={`tel:${contact.phoneTel}`} className="btn-ghost">Call {contact.phone}</a>
            </div>
            <div className="hero-trust">
              <div className="trust-pill">From ${fromPrice}</div>
              <div className="trust-pill">100% Bond Back</div>
              <div className="trust-pill">REA Compliant</div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-card hero-card-main">
              <Image src={heroImg} alt={heroAlt} fill priority sizes="(max-width: 900px) 80vw, 600px" style={{ objectFit: "cover" }} />
              <div className="hero-card-badge">
                <span className="badge-stars">✓ REA Checklist</span>
                <span>Bond Back Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section svc-content">
        <div className="svc-grid">
          <div className="svc-grid-main">
            <div className="section-label">What's included</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>Inclusion checklist</h2>
            <ul className="svc-incl-list">
              {inclusions.map((it, i) => (
                <li key={i}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            <div className="section-label" style={{ marginTop: "3rem" }}>Why ARG</div>
            <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>{whyChoose.heading}</h2>
            <p>{whyChoose.body}</p>

            <div className="why-mini-grid">
              {whyChoose.points.map((p, i) => (
                <div className="why-mini" key={i}>
                  <strong>{p.title}</strong>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>

            {faqs?.length ? (
              <>
                <div className="section-label" style={{ marginTop: "3rem" }}>FAQs</div>
                <h2 className="section-heading" style={{ fontSize: "2.4rem" }}>Common questions</h2>
                <div className="faq-items" style={{ marginTop: "1.5rem" }}>
                  {faqs.map((f, i) => (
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
              </>
            ) : null}
          </div>

          <aside className="svc-grid-side">
            <div className="svc-form-card">
              <div className="svc-form-eyebrow">Free Quote · 60s</div>
              <h3>Book {title}</h3>
              <p className="svc-form-sub">Confirmed within 2 hours. No upfront payment.</p>
              <LeadForm defaultService={defaultService} source={source} />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
