import Link from "next/link";
import Image from "next/image";

const BLUR_PLACEHOLDER = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNlNWU3ZWIiLz48L3N2Zz4=";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";
import ClientInteractions from "./components/ClientInteractions";
import { SITE, breadcrumbsLd, faqLd } from "./lib/seo";
import { getHomeContent, getGallery, getContact } from "./lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Brisbane Bond Cleaners | 100% Bond Back Guarantee — ARG",
  description:
    "Bond, end of lease, builders & commercial cleaners across Brisbane & Logan. 100% Bond Back Guarantee with a 72-hour free re-clean, REA-checklist compliant, same-week availability. Free instant quote.",
  alternates: { canonical: "/" },
};

const HOME_FAQS = [
  {
    q: "How much does end of lease cleaning cost in Brisbane?",
    a: "Brisbane bond cleans typically start from $300 for a 1-bedroom unit and scale by bedrooms, bathrooms, and condition. Get a fixed-price quote in 60 seconds using our calculator.",
  },
  {
    q: "Do you guarantee my bond back?",
    a: "Yes. Every bond clean is backed by our 100% Bond Back Guarantee. If your real estate agent flags anything within 72 hours, we re-attend free of charge.",
  },
  {
    q: "Which Brisbane suburbs do you service?",
    a: "All of Greater Brisbane — CBD, Northside, Southside, East Brisbane, and Western Suburbs.",
  },
  {
    q: "How fast can I get a quote and booking?",
    a: "Our 60-second online form gives an instant fixed-price quote, and we confirm bookings within 2 hours during business hours — with same-week availability across Brisbane and Logan.",
  },
];

export default async function Home() {
  const home = await getHomeContent();
  const contact = await getContact();
  // Sanitiser: strip any unverifiable trust claims (ratings, insurance, police,
  // WorkSafe) that may persist in older CMS-seeded data, mapping each to an
  // honest fallback so the hero never shows a fabricated badge.
  const HONEST_PILLS = ["72-Hr Re-Clean Shield", "Bond Back Guarantee", "REA Checklist Compliant"];
  const BANNED_PILL = /5\.?0|rated|rating|review|10m|insured|police|worksafe/i;
  const trustPills = (home.trustPills?.length ? home.trustPills : HONEST_PILLS).map(
    (pill, i) => (BANNED_PILL.test(pill) ? HONEST_PILLS[i % HONEST_PILLS.length] : pill)
  );
  const heroImg1 = home.heroImg1 || "/images/20251126_132735.jpg.jpeg";
  const heroImg2 = home.heroImg2 || "/images/20251126_140226.jpg.jpeg";

  // Same editable gallery as /gallery, split into two marquee rows.
  const PHOTOS = await getGallery();
  const half = Math.ceil(PHOTOS.length / 2);
  const ROW_1 = PHOTOS.slice(0, half);
  const ROW_2 = PHOTOS.slice(half);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([{ name: "Home", path: "/" }])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(HOME_FAQS)) }}
      />
      <Header />

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-grain"></div>
          <div className="hero-glow hero-glow-1"></div>
          <div className="hero-glow hero-glow-2"></div>
        </div>

        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="dot-live"></span>
              <span>{home.heroEyebrow}</span>
            </div>

            <h1 className="hero-title">
              {home.heroTitleTop}<br />
              <em className="hero-italic">{home.heroTitleEm}</em><br />
              {home.heroTitleBottom}
            </h1>

            <p className="hero-body">
              {home.heroBody}
            </p>

            <div className="hero-prices">
              <div className="hero-price-tag">
                <span className="price-num"><sup>$</sup>{home.bondPrice}</span>
                <span className="price-desc">Bond Clean Starting</span>
              </div>
              <div className="hero-price-divider"></div>
              <div className="hero-price-tag">
                <span className="price-num"><sup>$</sup>{home.hourlyPrice}<small>/hr</small></span>
                <span className="price-desc">Hourly &amp; Commercial</span>
              </div>
            </div>

            <div className="hero-actions">
              <Link href="/book" className="btn-primary">Get Free Quote</Link>
              <a href={`tel:${contact.phoneTel}`} className="btn-ghost">
                <span className="desktop-phone-text">Call {contact.phone}</span>
                <span className="mobile-phone-text">Call Us</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>

            <div className="hero-trust">
              {trustPills.map((pill, i) => (
                <div className="trust-pill" key={i}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {pill}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card hero-card-main">
              <Image src={heroImg1} alt={home.heroImg1Alt} fill priority sizes="(max-width: 900px) 80vw, 600px" style={{ objectFit: "cover" }} />
              <div className="hero-card-badge">
                <span className="badge-stars">✓ REA Checklist</span>
                <span>Bond Back Guarantee</span>
              </div>
            </div>
            <div className="hero-card hero-card-secondary">
              <Image src={heroImg2} alt={home.heroImg2Alt} fill sizes="(max-width: 900px) 50vw, 300px" style={{ objectFit: "cover" }} />
              <div className="hero-card-label">Spotless Glass Detail</div>
            </div>
            <div className="hero-stat-box">
              <div className="stat-num" data-target="100" data-suffix="%">0</div>
              <div className="stat-label">Bond Back Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-strip">
        <div className="ticker-track">
          <div className="ticker-content" id="tickerContent">
            <span>Bond Back Guarantee</span>
            <span className="ticker-dot">✦</span>
            <span>Brisbane CBD &amp; Suburbs</span>
            <span className="ticker-dot">✦</span>
            <span>Same-Week Availability</span>
            <span className="ticker-dot">✦</span>
            <span>72-Hour Re-Clean Free</span>
            <span className="ticker-dot">✦</span>
            <span>Fixed-Price Quotes</span>
            <span className="ticker-dot">✦</span>
            <span>Real Phone-Shot Results</span>
            <span className="ticker-dot">✦</span>
            <span>Oven &amp; Kitchen Specialists</span>
            <span className="ticker-dot">✦</span>
            <span>Bond Back Guarantee</span>
            <span className="ticker-dot">✦</span>
            <span>REA Checklist Compliant</span>
            <span className="ticker-dot">✦</span>
            <span>Fully Equipped Crew</span>
            <span className="ticker-dot">✦</span>
            <span>Logan &amp; Brisbane Wide</span>
            <span className="ticker-dot">✦</span>
          </div>
        </div>
      </div>

      {/* STATS */}
      <section className="stats-section" aria-label="Trust statistics">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-big" data-target="60" data-suffix="s">0</div>
            <p>Free online quote</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-big" data-target="100" data-suffix="%">0</div>
            <p>Bond Back Guarantee</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-big" data-target="72" data-suffix="hr">0</div>
            <p>Free re-clean window</p>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section services-section" id="services">
        <div className="services-header-wrap">
          <div className="services-header-inner">
            <div className="services-header-left">
              <div className="section-label">Our Programs</div>
              <h2 className="section-heading">Cleaning programs<br /><em>built for Brisbane.</em></h2>
            </div>
            <div className="services-header-right">
              <p className="services-header-desc">Every service is precision-designed to meet Queensland real estate inspection standards — backed by our guarantee that protects your deposit.</p>
              <div className="services-trust-row">
                <div className="services-trust-item">
                  <span className="strust-num">100%</span>
                  <span className="strust-lbl">Bond back guarantee</span>
                </div>
                <div className="services-trust-item">
                  <span className="strust-num">REA</span>
                  <span className="strust-lbl">Checklist compliant</span>
                </div>
                <div className="services-trust-item">
                  <span className="strust-num">72hr</span>
                  <span className="strust-lbl">Re-clean shield</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="services-stack">
          <article className="svc-hero-card">
            <div className="svc-hero-img">
              <Image src="/images/20251126_140226.jpg.jpeg" alt="End of lease bond cleaning bathroom result, Brisbane" fill sizes="(max-width: 768px) 100vw, 600px" style={{ objectFit: "cover" }} />
              <div className="svc-hero-img-overlay"></div>
            </div>
            <div className="svc-hero-body">
              <div className="service-tag">Most popular in Brisbane</div>
              <h3>End of Lease<br />Bond Clean</h3>
              <p>Our flagship program — engineered strictly for Queensland agency handovers. Every baseboard, window track, ceiling fan, range hood and appliance covered to checklist standard.</p>
              <ul className="svc-hero-checklist">
                <li>Full REA checklist compliance</li>
                <li>72-hour free re-attend guarantee</li>
                <li>Appliances, carpets &amp; windows included</li>
              </ul>
              <div className="service-footer">
                <span className="service-price">From $300</span>
                <Link href="/services/end-of-lease-bond-cleaning" className="service-link">
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>

          <div className="svc-row">
            <article className="svc-sm-card">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <div className="svc-sm-tag">Custom Quote</div>
              <h3>Builders &amp; Post-Construction</h3>
              <p>Dust, plaster spray scrapings and construction debris removed. New build or renovation made instantly livable.</p>
              <div className="service-footer">
                <span className="service-price">Custom quote</span>
                <Link href="/services/builders-cleaning" className="service-link">Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </article>

            <article className="svc-sm-card svc-sm-dark">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </div>
              <div className="svc-sm-tag">Hourly Rate</div>
              <h3>Commercial &amp; Office Clean</h3>
              <p>Reliable recurring or one-off hourly programs for Brisbane offices, gyms, retail and workspaces.</p>
              <div className="service-footer">
                <span className="service-price">From $55/hr</span>
                <Link href="/services/commercial-cleaning" className="service-link">Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </article>

            <article className="svc-sm-card">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3" />
                  <path d="M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </div>
              <div className="svc-sm-tag">Deep Clean</div>
              <h3>Spring / Deep Clean</h3>
              <p>Top-to-bottom surgical deep cleans for tired homes. Walls, fans, vents, ovens, grout — restored.</p>
              <div className="service-footer">
                <span className="service-price">Get a quote</span>
                <Link href="/services/deep-cleaning" className="service-link">Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHY ARG */}
      <section className="section why-section" id="why">
        <div className="why-inner">
          <div className="why-left">
            <div className="section-label">The ARG Difference</div>
            <h2 className="section-heading">Why Brisbane clients<br />choose us.</h2>

            <div className="why-blocks">
              <div className="why-block" data-panel="0">
                <div className="why-block-num">01</div>
                <div className="why-block-content">
                  <h3>72-Hour Bond Back Protection</h3>
                  <p>If your Brisbane agent finds any oversight during inspection, we re-attend within 24 hours at absolutely no cost. We liaise directly with your real estate agent.</p>
                  <ul className="why-list">
                    <li>Agent direct liaison included</li>
                    <li>24-hour express re-dispatch</li>
                    <li>Full 72-hour audit shield</li>
                  </ul>
                </div>
              </div>

              <div className="why-block" data-panel="1">
                <div className="why-block-num">02</div>
                <div className="why-block-content">
                  <h3>Surgical Level Detail</h3>
                  <p>No surface wiping. We scrub inside cabinetry drawer runners, scrape built-up grease, degrease fans, and polish hardware to a mirror finish.</p>
                  <ul className="why-list">
                    <li>Cabinet rail and hinge cleaning</li>
                    <li>Grout decalcification</li>
                    <li>Window tracking vacuumed and wiped</li>
                  </ul>
                </div>
              </div>

              <div className="why-block" data-panel="2">
                <div className="why-block-num">03</div>
                <div className="why-block-content">
                  <h3>Fully Equipped Local Team</h3>
                  <p>Our crew arrives fully equipped with commercial-grade vacuums, degreasers and sanitisers — uniformed, identifiable on site, and trained on the Queensland REA agency checklists agents inspect against.</p>
                  <ul className="why-list">
                    <li>Trained on REA exit checklists</li>
                    <li>Fully equipped — we bring everything</li>
                    <li>Uniformed, identifiable crew</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="why-right" id="whyRight">
            <div className="why-sticky">
              <div className="why-image-stack">
                <div className="why-panel active" id="wp0">
                  <Image src={home.whyImg1} alt={home.whyLabel1} fill sizes="(max-width: 900px) 90vw, 600px" style={{ objectFit: "cover" }} />
                  <div className="why-panel-label">{home.whyLabel1}</div>
                </div>
                <div className="why-panel" id="wp1">
                  <Image src={home.whyImg2} alt={home.whyLabel2} fill sizes="(max-width: 900px) 90vw, 600px" style={{ objectFit: "cover" }} />
                  <div className="why-panel-label">{home.whyLabel2}</div>
                </div>
                <div className="why-panel" id="wp2">
                  <Image src={home.whyImg3} alt={home.whyLabel3} fill sizes="(max-width: 900px) 90vw, 600px" style={{ objectFit: "cover" }} />
                  <div className="why-panel-label">{home.whyLabel3}</div>
                </div>
              </div>
              <div className="why-guarantee-box">
                <div className="guarantee-icon">🛡</div>
                <div>
                  <strong>100% Bond Back Guaranteed</strong>
                  <p>We stake our reputation on every Brisbane clean</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR WORK — scrolling photo gallery */}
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
                  <Image src={p.src} alt={`${p.category} — ${p.caption}`} fill sizes="300px" style={{ objectFit: "cover" }} placeholder="blur" blurDataURL={BLUR_PLACEHOLDER} />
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
                  <Image src={p.src} alt={`${p.category} — ${p.caption}`} fill sizes="300px" style={{ objectFit: "cover" }} placeholder="blur" blurDataURL={BLUR_PLACEHOLDER} />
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

      {/* PROCESS */}
      <section className="section process-section" id="process">
        <div className="section-inner">
          <div className="section-label">How It Works</div>
          <h2 className="section-heading">Three steps to<br /><em>pristine spaces.</em></h2>
        </div>

        <div className="process-steps">
          <div className="process-step" id="ps0">
            <div className="process-step-num">01</div>
            <div className="process-step-body">
              <h3>Get an Instant Quote</h3>
              <p>Use our 60-second form. Fixed-price quote, no phone tag, no surprises.</p>
            </div>
            <div className="process-step-line"></div>
          </div>
          <div className="process-step" id="ps1">
            <div className="process-step-num">02</div>
            <div className="process-step-body">
              <h3>Professional Execution</h3>
              <p>Our uniformed Brisbane crew arrives fully equipped with commercial degreasers, HEPA vacuums, and specialist machinery.</p>
            </div>
            <div className="process-step-line"></div>
          </div>
          <div className="process-step" id="ps2">
            <div className="process-step-num">03</div>
            <div className="process-step-body">
              <h3>Inspection &amp; Bond Return</h3>
              <p>We send a digital before/after report. Hand over the keys with confidence, backed by our 72-hour bond guarantee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOME FAQ TEASER */}
      <section className="section faq-section" id="faq">
        <div className="faq-inner">
          <div className="faq-left">
            <div className="section-label">FAQ</div>
            <h2 className="section-heading">Got<br /><em>questions?</em></h2>
            <p className="faq-subtext">Can't find what you're looking for? Call us — we answer in seconds.</p>
            <a href={`tel:${contact.phoneTel}`} className="btn-primary faq-cta-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call {contact.phone}
            </a>
            <p style={{ marginTop: "1rem" }}><Link href="/faq" style={{ color: "var(--cyan)" }}>See all FAQs →</Link></p>
          </div>

          <div className="faq-items">
            {HOME_FAQS.map((f, i) => (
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

      {/* CONVERSION CTA */}
      <section className="section booking-section" id="book">
        <div className="booking-inner cta-centered">
          <div className="booking-cta-card">
            <div className="booking-badge-wrapper">
              <span className="dot-live"></span>
              <span>Available This Week in Brisbane</span>
            </div>
            
            <h2 className="section-heading light centered">
              Ready to get your <br />
              <em>100% Bond Back</em> guaranteed?
            </h2>
            
            <p className="booking-cta-lead">
              Get a fixed-price quote and secure your booking in under 60 seconds. No credit card required, agent-direct liaison, and a full 72-hour re-clean shield.
            </p>

            <div className="booking-cta-actions">
              <Link href="/book" className="btn-cta-primary">
                Get Your Free Quote
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a href={`tel:${contact.phoneTel}`} className="btn-cta-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call {contact.phone}
              </a>
            </div>

            <div className="booking-cta-trust-row">
              <div className="trust-item-cta">
                <span className="trust-item-check">✓</span>
                <span>72-Hr Re-Clean Shield</span>
              </div>
              <div className="trust-item-cta">
                <span className="trust-item-check">✓</span>
                <span>Fixed-Price Quotes</span>
              </div>
              <div className="trust-item-cta">
                <span className="trust-item-check">✓</span>
                <span>REA Checklist Compliant</span>
              </div>
            </div>

            <div className="booking-cta-rating">
              <span>🛡️ <strong>100% Bond Back Guaranteed</strong> · Servicing Greater Brisbane</span>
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
