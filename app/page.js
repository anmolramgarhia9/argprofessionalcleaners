"use client";

import ClientInteractions from "./components/ClientInteractions";

export default function Home() {
  return (
    <>
      {/* Progress Line */}
      <div className="progress-line" id="progressLine"></div>

      {/* NAVBAR */}
      <header className="site-header" id="siteHeader">
        <div className="header-inner">
          <a
            href="#"
            className="brand"
            onClick={(e) => {
              if (typeof window !== "undefined") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <img src="/images/arg-logo.png" alt="ARG Professional Cleaners" className="brand-logo" />
          </a>
          <nav className="main-nav" id="mainNav">
            <a href="#services">Services</a>
            <a href="#why">Why ARG</a>
            <a href="#gallery">Our Work</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="header-actions">
            <a href="tel:+61492464231" className="tel-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              +61 492 464 231
            </a>
            <a href="#book" className="nav-cta">Book a Clean</a>
            <button className="burger" id="burgerBtn" aria-label="Menu">
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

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
              <span>Bond Back Guarantee Active</span>
            </div>

            <h1 className="hero-title">
              We clean<br />
              <em className="hero-italic">flawlessly</em>,<br />
              you get your<br />
              bond back.
            </h1>

            <p className="hero-body">
              Before handing over the keys, call ARG Professional Cleaners — providing professional End of Lease Cleaning, Builders Cleaning, Deep Cleaning, Standard Cleaning, and Commercial Cleaning across Brisbane &amp; Gold Coast.
            </p>

            <p className="hero-body" style={{ marginTop: "-1rem", opacity: 0.85 }}>
              From kitchens, bathrooms, walls, floors, to full builder mess — we clean everything properly and deliver inspection-ready results.
            </p>

            <div className="hero-actions">
              <a href="#book" className="btn-primary">Book a Clean</a>
              <a href="#gallery" className="btn-ghost">
                See Real Results
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-pill">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                72-Hr Re-Clean Shield
              </div>
              <div className="trust-pill">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                $10M Insured
              </div>
              <div className="trust-pill">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                5.0 Rated
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card hero-card-main">
              <img src="/images/20251126_132735.jpg.jpeg" alt="Pristine timber flooring after cleaning" />
              <div className="hero-card-badge">
                <span className="badge-stars">★★★★★</span>
                <span>100% bonds returned</span>
              </div>
            </div>
            <div className="hero-card hero-card-secondary">
              <img src="/images/20251126_140226.jpg.jpeg" alt="Spotless glass shower screen" />
              <div className="hero-card-label">Spotless Glass Detail</div>
            </div>
            <div className="hero-stat-box">
              <div className="stat-num" data-target="1200">0</div>
              <div className="stat-label">Jobs Completed</div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER STRIP */}
      <div className="ticker-strip">
        <div className="ticker-track">
          <div className="ticker-content" id="tickerContent">
            <span>Bond Back Guarantee</span>
            <span className="ticker-dot">✦</span>
            <span>Brisbane Professional Cleaning</span>
            <span className="ticker-dot">✦</span>
            <span>Gold Coast Top Rated</span>
            <span className="ticker-dot">✦</span>
            <span>72-Hour Re-Clean Free</span>
            <span className="ticker-dot">✦</span>
            <span>$10M Public Liability</span>
            <span className="ticker-dot">✦</span>
            <span>Real Phone-Shot Results</span>
            <span className="ticker-dot">✦</span>
            <span>Oven & Kitchen Specialists</span>
            <span className="ticker-dot">✦</span>
            <span>Bond Back Guarantee</span>
            <span className="ticker-dot">✦</span>
            <span>Brisbane Professional Cleaning</span>
            <span className="ticker-dot">✦</span>
            <span>Gold Coast Top Rated</span>
            <span className="ticker-dot">✦</span>
            <span>72-Hour Re-Clean Free</span>
            <span className="ticker-dot">✦</span>
            <span>$10M Public Liability</span>
            <span className="ticker-dot">✦</span>
            <span>Real Phone-Shot Results</span>
            <span className="ticker-dot">✦</span>
            <span>Oven & Kitchen Specialists</span>
            <span className="ticker-dot">✦</span>
          </div>
        </div>
      </div>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-big" data-target="1200" data-suffix="+">0</div>
            <p>Jobs completed across QLD</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-big" data-target="100" data-suffix="%">0</div>
            <p>Bond return rate</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-big" data-target="5.0" data-suffix="★" data-decimal="true">0.0</div>
            <p>Average star rating</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-big" data-target="72" data-suffix="hr">0</div>
            <p>Free re-clean guarantee window</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="services-header-wrap">
          <div className="services-header-inner">
            <div className="services-header-left">
              <div className="section-label">Our Programs</div>
              <h2 className="section-heading">Your Bond Back.<br /><em>That's Our Promise.</em></h2>
            </div>
            <div className="services-header-right">
              <p className="services-header-desc">Every service is precision-designed to meet real estate agency inspection standards — backed by our guarantee that protects your deposit.</p>
              <div className="services-trust-row">
                <div className="services-trust-item">
                  <span className="strust-num">100%</span>
                  <span className="strust-lbl">Bond back guarantee</span>
                </div>
                <div className="services-trust-item">
                  <span className="strust-num">500+</span>
                  <span className="strust-lbl">Properties cleaned</span>
                </div>
                <div className="services-trust-item">
                  <span className="strust-num">4.9★</span>
                  <span className="strust-lbl">Average rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="services-stack">
          {/* Hero card: End of Lease Bond Clean */}
          <article className="svc-hero-card">
            <div className="svc-hero-img">
              <img src="/images/20251126_140226.jpg.jpeg" alt="Spotless bathroom after bond clean" />
              <div className="svc-hero-img-overlay"></div>
            </div>
            <div className="svc-hero-body">
              <div className="service-tag">Most popular</div>
              <h3>End of Lease<br />Bond Clean</h3>
              <p>Our flagship program — engineered strictly for agency handovers. Every baseboard, window track, ceiling fan, range hood and appliance covered to checklist standard.</p>
              <ul className="svc-hero-checklist">
                <li>Full agency checklist compliance</li>
                <li>72-hour free re-attend guarantee</li>
                <li>Appliances, carpets & windows included</li>
              </ul>
              <div className="service-footer">
                <span className="service-price">From $300</span>
                <a href="#book" className="service-link">
                  Book now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </article>

          {/* Three small service cards */}
          <div className="svc-row">
            <article className="svc-sm-card">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <div className="svc-sm-tag">Custom Quote</div>
              <h3>Builders Post-Handover Clean</h3>
              <p>Dust, plaster spray scrapings and construction debris removed. New property made instantly livable.</p>
              <div className="service-footer">
                <span className="service-price">Custom quote</span>
                <a href="#book" className="service-link">Enquire
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
              </div>
            </article>

            <article className="svc-sm-card svc-sm-dark">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </div>
              <div className="svc-sm-tag">Hourly Rate</div>
              <h3>Standard &amp; Commercial Clean</h3>
              <p>Reliable recurring or one-off hourly programs for offices, workspaces, and standard home maintenance.</p>
              <div className="service-footer">
                <span className="service-price">From $55/hr</span>
                <a href="#book" className="service-link">Book hourly
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
              </div>
            </article>

            <article className="svc-sm-card">
              <div className="svc-sm-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3" />
                  <path d="M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </div>
              <div className="svc-sm-tag">Add-on Service</div>
              <h3>Oven & Kitchen Detail</h3>
              <p>Surgical degreasing of range hood mesh filters, ovens, racks, sink fittings and gloss cabinet panels.</p>
              <div className="service-footer">
                <span className="service-price">Get a quote</span>
                <a href="#book" className="service-link">Get quote
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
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
            <h2 className="section-heading">Why discerning clients<br />choose us.</h2>

            <div className="why-blocks">
              <div className="why-block" data-panel="0">
                <div className="why-block-num">01</div>
                <div className="why-block-content">
                  <h3>72-Hour Bond Back Protection</h3>
                  <p>If your agent finds any oversight during inspection, we re-attend within 24 hours at absolutely no cost
                    to you. We liaise directly with your real estate agent.</p>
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
                  <p>No surface wiping. We scrub inside cabinetry drawer runners, scrape built-up grease, degrease fans, and
                    polish hardware to a mirror finish.</p>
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
                  <h3>Fully Insured Trusted Team</h3>
                  <p>Every crew member has police clearances, rigorous quality training, and is covered under our $10M
                    public liability policy. Uniformed and identifiable on site.</p>
                  <ul className="why-list">
                    <li>Police background clearances</li>
                    <li>$10M liability protection</li>
                    <li>WorkCover compliant</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="why-right" id="whyRight">
            <div className="why-sticky">
              <div className="why-image-stack">
                <div className="why-panel active" id="wp0">
                  <img src="/images/20251126_140226.jpg.jpeg" alt="Spotless shower glass" />
                  <div className="why-panel-label">Spotless Glass Seal</div>
                </div>
                <div className="why-panel" id="wp1">
                  <img src="/images/20251127_162125.jpg.jpeg" alt="Polished sink" />
                  <div className="why-panel-label">Decalcified Sinks</div>
                </div>
                <div className="why-panel" id="wp2">
                  <img src="/images/IMG-20251127-WA0034.jpeg" alt="Window tracks cleaned" />
                  <div className="why-panel-label">Wiped Window Tracks</div>
                </div>
              </div>
              <div className="why-guarantee-box">
                <div className="guarantee-icon">🛡</div>
                <div>
                  <strong>100% Bond Back Guaranteed</strong>
                  <p>We stake our reputation on every clean</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">
        <div className="section-inner" style={{ marginBottom: "3.5rem" }}>
          <div className="section-label">Real Results</div>
          <h2 className="section-heading">Proof in our<br /><em>performance.</em></h2>
          <p className="section-sub">No renders. No stock photos. Real phone shots from real jobs.</p>
        </div>

        <div className="gallery-rows">
          <div className="gallery-row gallery-row-1">
            <div className="gallery-track" id="galleryTrack1"></div>
          </div>
          <div className="gallery-row gallery-row-2">
            <div className="gallery-track gallery-track-reverse" id="galleryTrack2"></div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <div className="lightbox" id="lightbox">
        <button className="lb-close" id="lbClose">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <button className="lb-nav lb-prev" id="lbPrev">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="lb-content">
          <img id="lbImg" src={null} alt="" />
          <div className="lb-caption">
            <span id="lbCat"></span>
            <p id="lbTitle"></p>
          </div>
        </div>
        <button className="lb-nav lb-next" id="lbNext">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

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
              <h3>Select & Get a Quote</h3>
              <p>Use our real-time calculator to get an instant honest flat or hourly quote. No phone tag, no surprises.</p>
            </div>
            <div className="process-step-line"></div>
          </div>
          <div className="process-step" id="ps1">
            <div className="process-step-num">02</div>
            <div className="process-step-body">
              <h3>Professional Execution</h3>
              <p>Our uniformed crew arrives fully equipped with commercial degreasers, HEPA vacuums, and specialized machinery.</p>
            </div>
            <div className="process-step-line"></div>
          </div>
          <div className="process-step" id="ps2">
            <div className="process-step-num">03</div>
            <div className="process-step-body">
              <h3>Inspection & Bond Return</h3>
              <p>We send digital reports. Return your keys with confidence, backed by our 72-hour bond guarantee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section pricing-section" id="pricing">
        <div className="section-inner">
          <div className="section-label">Transparent Pricing</div>
          <h2 className="section-heading">Honest &amp;<br /><em>no hidden fees.</em></h2>
          <p className="section-sub">Toggle between service types and configure your property below.</p>
        </div>

        <div className="pricing-calc-wrap">
          <div className="pricing-tabs">
            <button className="ptab active" data-mode="flat" id="tabFlat">Bond / Flat Rate</button>
            <button className="ptab" data-mode="hourly" id="tabHourly">Deep / Hourly Clean</button>
          </div>

          <div className="pricing-calc">
            <div className="calc-label" id="calcLabel">Bond Back Cleaning Estimate</div>
            <div className="calc-sliders">
              <div className="calc-row">
                <div className="calc-row-label">
                  <span>Bedrooms</span>
                  <span className="calc-val" id="bedVal">1 Bed</span>
                </div>
                <input type="range" className="slider" id="bedSlider" min="1" max="5" defaultValue="1" />
              </div>
              <div className="calc-row">
                <div className="calc-row-label">
                  <span>Bathrooms</span>
                  <span className="calc-val" id="bathVal">1 Bath</span>
                </div>
                <input type="range" className="slider" id="bathSlider" min="1" max="4" defaultValue="1" />
              </div>
            </div>
            <div className="calc-result">
              <div className="calc-result-label">
                <strong>Your Estimate</strong>
                <span>Includes full checklist sanitation</span>
              </div>
              <div className="calc-result-price">
                <sup>$</sup><span id="calcPrice">300</span>
                <sub id="calcUnit">flat rate</sub>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-cards">
          <div className="pricing-card">
            <div className="pc-header">
              <h3>Standard &amp; Commercial</h3>
              <div className="pc-price"><sup>$</sup>55<sub>/hour</sub></div>
              <p>Ideal for standard maintenance &amp; offices.</p>
            </div>
            <ul className="pc-features">
              <li className="has"><span>Dust &amp; vacuum floors/offices</span></li>
              <li className="has"><span>Wipe desks &amp; surfaces</span></li>
              <li className="has"><span>Sanitize kitchen &amp; bathrooms</span></li>
              <li className="has"><span>Transparent hourly rates</span></li>
              <li className="no"><span>Bond Back Guarantee</span></li>
            </ul>
            <a href="#book" className="pc-btn">Secure Booking</a>
          </div>

          <div className="pricing-card pricing-card-featured">
            <div className="pc-badge">Most Popular</div>
            <div className="pc-header">
              <h3>Agency Bond Clean</h3>
              <div className="pc-price"><sup>$</sup>300<sub>/base</sub></div>
              <p>Surgically built for 100% bond returns.</p>
            </div>
            <ul className="pc-features">
              <li className="has featured-item"><span>100% Bond Guarantee</span></li>
              <li className="has"><span>Deep-degreased oven & range hood</span></li>
              <li className="has"><span>Tracks, fans & baseboards</span></li>
              <li className="has"><span>Cabinet rails & panel restoration</span></li>
              <li className="has"><span>Full agency report & digital proof</span></li>
            </ul>
            <a href="#book" className="pc-btn pc-btn-featured">Book Guarantee Clean</a>
          </div>

          <div className="pricing-card">
            <div className="pc-header">
              <h3>Builders Heavy Clean</h3>
              <div className="pc-price"><sup>$</sup>550<sub>/base</sub></div>
              <p>Post-construction dust & paint extraction.</p>
            </div>
            <ul className="pc-features">
              <li className="has"><span>Industrial plaster scrapings</span></li>
              <li className="has"><span>Chemical paint treatment</span></li>
              <li className="has"><span>Detail windows inside & out</span></li>
              <li className="has"><span>Full cabinetry sanitization</span></li>
              <li className="no"><span>Bond Back Guarantee</span></li>
            </ul>
            <a href="#book" className="pc-btn">Request Quote</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section" id="testimonials">
        <div className="section-inner" style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 4rem auto" }}>
          <div className="section-label" style={{ justifyContent: "center", display: "flex" }}>Client Reviews</div>
          <h2 className="section-heading">Rated 5 stars<br /><em>across Queensland.</em></h2>
        </div>

        <div className="testimonials-wrap">
          <div className="testimonials-track" id="testimonialsTrack">
            <div className="testimonial-card">
              <div className="t-stars">★★★★★</div>
              <p className="t-text">"ARG Cleaner did our 3-bedroom bond clean in Brisbane. The property manager returned our 100% full bond within 4 hours of the keys being dropped off! The oven looked brand-new. Absolute professionals."</p>
              <div className="t-author">
                <strong>Sarah Henderson</strong>
                <span>End of Lease Client — Newstead, QLD</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="t-stars">★★★★★</div>
              <p className="t-text">"Outstanding service! Our commercial builder's clean at Gold Coast was incredible. Window tracks completely clean, sliding like silk. Highly recommend their high-attention crew for any post-construction work."</p>
              <div className="t-author">
                <strong>Marcus Aurelius</strong>
                <span>Construction Manager — Southport, QLD</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="t-stars">★★★★★</div>
              <p className="t-text">"Excellent oven and cabinetry detail. The drawer slides and baseboard tracks have zero grease. The phone-shot gallery online accurately reflects their actual workmanship. Completely satisfied."</p>
              <div className="t-author">
                <strong>Emily Watson</strong>
                <span>Detail Client — Hamilton, QLD</span>
              </div>
            </div>
          </div>

          <div className="testimonials-nav">
            <button className="t-btn" id="tPrev">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="t-dots" id="tDots"></div>
            <button className="t-btn" id="tNext">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="faq-inner">
          <div className="faq-left">
            <div className="section-label">FAQ</div>
            <h2 className="section-heading">Got<br /><em>questions?</em></h2>
            <p className="faq-subtext">Can't find what you're looking for? Call us directly and we'll answer in seconds.</p>

            <div className="faq-stat-cards">
              <div className="faq-stat">
                <span className="faq-stat-num">72h</span>
                <span className="faq-stat-label">Free re-clean guarantee</span>
              </div>
              <div className="faq-stat">
                <span className="faq-stat-num">5★</span>
                <span className="faq-stat-label">Average client rating</span>
              </div>
            </div>

            <a href="tel:+61492464231" className="btn-primary faq-cta-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .11h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Us Now
            </a>
          </div>

          <div className="faq-items">
            <div className="faq-item">
              <button className="faq-q">
                <div className="faq-q-num">01</div>
                <span>What does the Bond Back Guarantee cover?</span>
                <div className="faq-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">All cleaning tasks on typical agency checklists — wall marks, carpets, baseboards, window tracks, ovens, range hoods, bathroom scrubbing and exhaust fans. If an agent flags anything, we re-attend free within 72 hours.</div>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-q">
                <div className="faq-q-num">02</div>
                <span>How soon can you attend my property?</span>
                <div className="faq-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">We generally need 3–5 days advance booking notice, especially during busy end-of-month periods. For urgent express handovers, submit our booking form and we'll attempt to fit you in.</div>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-q">
                <div className="faq-q-num">03</div>
                <span>Do you supply all cleaning equipment?</span>
                <div className="faq-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">Yes. Our crew arrives fully equipped with commercial degreasers, sanitizing agents, dual-motor HEPA vacuums, and heavy scrubbing tools. You don't need to provide anything.</div>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-q">
                <div className="faq-q-num">04</div>
                <span>Are there hidden costs?</span>
                <div className="faq-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">Never. All quotes are fully transparent based on your bedroom/bathroom count. The only adjustment would be if property conditions are exceptionally beyond normal wear — which we'd align on with you before starting.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="section booking-section" id="book">
        <div className="booking-inner">
          <div className="booking-left">
            <div className="section-label light">Book a Clean</div>
            <h2 className="section-heading light">60 seconds to<br /><em>schedule your clean.</em></h2>
            <p>No upfront payments. No long wait. Our team confirms within 2 hours.</p>

            <div className="booking-trust-items">
              <div className="bt-item">
                <div className="bt-icon">✓</div>
                <span>100% Bond Back Guarantee</span>
              </div>
              <div className="bt-item">
                <div className="bt-icon">✓</div>
                <span>$10M Public Liability Insurance</span>
              </div>
              <div className="bt-item">
                <div className="bt-icon">✓</div>
                <span>Police Cleared, Uniformed Crew</span>
              </div>
            </div>
          </div>

          <div className="booking-form-wrap">
            <div className="booking-form-card">
              <div className="form-progress">
                <div className="form-progress-fill" id="formFill"></div>
                <div className="form-step-dots">
                  <div className="fsd active" data-step="0"><span>1</span></div>
                  <div className="fsd" data-step="1"><span>2</span></div>
                  <div className="fsd" data-step="2"><span>3</span></div>
                </div>
              </div>

              {/* Step 1 */}
              <div className="form-pane active" id="fpane0">
                <h3>Your Details</h3>
                <div className="fg">
                  <label>Full Name</label>
                  <input type="text" className="fi" placeholder="Sarah Henderson" required />
                </div>
                <div className="fg-row">
                  <div className="fg">
                    <label>Email</label>
                    <input type="email" className="fi" placeholder="sarah@gmail.com" required />
                  </div>
                  <div className="fg">
                    <label>Mobile</label>
                    <input type="tel" className="fi" placeholder="+61 492 464 231" required />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="form-pane" id="fpane1">
                <h3>Property Details</h3>
                <div className="fg">
                  <label>Cleaning Service</label>
                  <select className="fi">
                    <option>Agency Bond Clean (100% Guarantee)</option>
                    <option>Post-Construction Builders Clean</option>
                    <option>Standard / Deep Clean</option>
                    <option>Commercial Clean</option>
                    <option>Oven &amp; Kitchen Detail</option>
                  </select>
                </div>
                <div className="fg-row">
                  <div className="fg">
                    <label>Bedrooms</label>
                    <select className="fi">
                      <option>1 Bedroom</option>
                      <option>2 Bedrooms</option>
                      <option>3 Bedrooms</option>
                      <option>4 Bedrooms</option>
                      <option>5+ Bedrooms</option>
                    </select>
                  </div>
                  <div className="fg">
                    <label>Bathrooms</label>
                    <select className="fi">
                      <option>1 Bathroom</option>
                      <option>2 Bathrooms</option>
                      <option>3 Bathrooms</option>
                      <option>4+ Bathrooms</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="form-pane" id="fpane2">
                <h3>Scheduling</h3>
                <div className="fg">
                  <label>Property Address</label>
                  <input type="text" className="fi" placeholder="14 Albert St, Brisbane City QLD 4000" required />
                </div>
                <div className="fg-row">
                  <div className="fg">
                    <label>Preferred Date</label>
                    <input type="date" className="fi" required />
                  </div>
                  <div className="fg">
                    <label>Agent / Notes</label>
                    <input type="text" className="fi" placeholder="e.g. Ray White handover" />
                  </div>
                </div>
              </div>

              {/* Success */}
              <div className="form-success" id="formSuccess">
                <div className="success-check">✓</div>
                <h3>Booking Sent!</h3>
                <p>Our team will confirm via email or SMS within 2 hours.</p>
              </div>

              <div className="form-actions" id="formActions">
                <button className="btn-back" id="formBack" style={{ display: "none" }}>Back</button>
                <button className="btn-next" id="formNext">Continue
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-col footer-brand">
            <div className="brand footer-brand-logo">
              <img src="/images/arg-logo.png" alt="ARG Professional Cleaners" className="brand-logo brand-logo-footer" />
            </div>
            <p>Surgical-precision cleaning programs throughout Brisbane & Gold Coast. Clean spaces. Better places.</p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">End of Lease Clean</a></li>
              <li><a href="#services">Builders Deep Clean</a></li>
              <li><a href="#services">Standard &amp; Commercial Clean</a></li>
              <li><a href="#services">Deep Cleaning</a></li>
              <li><a href="#services">Oven &amp; Kitchen Detail</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#why">Why ARG</a></li>
              <li><a href="#gallery">Our Work</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p style={{ color: "rgba(255,255,255,.5)", marginBottom: ".75rem", fontSize: ".9rem" }}>Brisbane City HQ<br />Suite 104, 88 Albert St QLD 4000</p>
            <p style={{ color: "rgba(255,255,255,.5)", marginBottom: "1.5rem", fontSize: ".9rem" }}>Gold Coast Office<br />2/14 Orchid Ave, Surfers Paradise QLD 4217</p>
            <a href="tel:+61492464231" className="footer-tel" style={{ display: "block", marginBottom: ".5rem" }}>+61 492 464 231</a>
            <a href="mailto:argprofessionalcleaners@gmail.com" className="footer-email" style={{ display: "block", color: "var(--cream)", textDecoration: "none", fontSize: ".95rem", marginBottom: "1.25rem" }}>argprofessionalcleaners@gmail.com</a>
            <a href="https://www.facebook.com/1202359092952659?ref=PROFILE_EDIT_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="footer-social-link" style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", color: "rgba(255,255,255,.7)", textDecoration: "none", fontSize: ".9rem", marginBottom: "1.5rem" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "middle" }}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
              Follow us on Facebook
            </a>
            <div className="footer-badges">
              <span>ABN 88 000 000 000</span>
              <span>Fully Insured $10M</span>
              <span>WorkCover</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ARG Cleaner. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>

      {/* Client-side animations and interactions */}
      <ClientInteractions />
    </>
  );
}
