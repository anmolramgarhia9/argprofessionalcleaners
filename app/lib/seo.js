// Central SEO + business constants. Single source of truth for NAP
// (Name / Address / Phone) — used in metadata, JSON-LD, header, footer.

export const SITE = {
  name: "ARG Professional Cleaners",
  shortName: "ARG Cleaners",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://argcleaners.com.au",
  phone: "+61 415 159 143",
  phoneTel: "+61415159143",
  email: "argprofessionalcleaners@gmail.com",
  abn: "88 000 000 000",
  address: {
    street: "3 Breckenridge Road",
    suburb: "Logan Reserve",
    state: "QLD",
    postcode: "4133",
    country: "AU",
  },
  hours: "Mon–Sun · 7:00am – 8:00pm",
  hoursSpec: [
    { days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "07:00", closes: "20:00" },
  ],
  social: {
    facebook: "https://www.facebook.com/1202359092952659",
  },
  // Areas listed for local SEO long-tail.
  serviceAreas: [
    "Brisbane CBD", "Fortitude Valley", "New Farm", "West End", "Kangaroo Point",
    "Spring Hill", "Paddington", "Milton", "Auchenflower", "Toowong",
    "Indooroopilly", "St Lucia", "Ashgrove", "Kelvin Grove", "Red Hill",
    "Bardon", "Hamilton", "Ascot", "Clayfield", "Nundah",
    "Chermside", "Kedron", "Stafford", "Coorparoo", "Camp Hill",
    "Bulimba", "Hawthorne", "Carindale", "Mount Gravatt", "Sunnybank",
    // Logan City — our local base, strong organic relevance.
    "Logan Reserve", "Logan Central", "Springwood", "Shailer Park", "Loganholme",
    "Marsden", "Waterford", "Park Ridge", "Browns Plains", "Crestmead",
    "Beenleigh", "Daisy Hill", "Rochedale", "Underwood", "Slacks Creek",
  ],
};

export const BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  image: `${SITE.url}/images/arg-logo.png`,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.suburb,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postcode,
    addressCountry: SITE.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -27.7188,
    longitude: 153.1009,
  },
  areaServed: SITE.serviceAreas.map((s) => ({ "@type": "City", name: `${s}, Brisbane QLD` })),
  openingHoursSpecification: SITE.hoursSpec.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days,
    opens: s.opens,
    closes: s.closes,
  })),
  sameAs: [SITE.social.facebook],
  // NOTE: aggregateRating intentionally omitted. Google can issue a manual
  // action for self-serving star ratings with no corresponding on-page
  // Review markup. Re-add an AggregateRating ONLY alongside real, visible
  // reviews (e.g. imported Google/Facebook reviews with Review schema).
};

// Brand entity graph: WebSite + Organization, linked to the
// ProfessionalService node. Helps Google + AI engines (Perplexity,
// Gemini, AI Overviews) recognise ARG as a single consistent entity.
export const SITE_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en-AU",
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/images/arg-logo.png`,
        width: 512,
        height: 512,
      },
      email: SITE.email,
      telephone: SITE.phone,
      sameAs: [SITE.social.facebook],
    },
  ],
};

export function breadcrumbsLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function faqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceLd({ name, description, slug }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: { "@type": "City", name: "Brisbane, QLD, Australia" },
    name,
    description,
    url: `${SITE.url}${slug}`,
  };
}
