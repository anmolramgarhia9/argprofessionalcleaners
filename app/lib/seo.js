// Central SEO + business constants. Single source of truth for NAP
// (Name / Address / Phone) — used in metadata, JSON-LD, header, footer.

export const SITE = {
  name: "ARG Professional Cleaners",
  shortName: "ARG Cleaners",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://argcleaners.com.au",
  phone: "+61 492 464 231",
  phoneTel: "+61492464231",
  email: "argprofessionalcleaners@gmail.com",
  abn: "88 000 000 000",
  // TODO: replace placeholder address with your real Melbourne HQ.
  address: {
    street: "Suite 12, 350 Collins Street",
    suburb: "Melbourne",
    state: "VIC",
    postcode: "3000",
    country: "AU",
  },
  hours: "Mon–Sun · 7:00am – 8:00pm",
  hoursSpec: [
    { days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "07:00", closes: "20:00" },
  ],
  social: {
    facebook: "https://www.facebook.com/1202359092952659?ref=PROFILE_EDIT_xav_ig_profile_page_web",
  },
  // Areas listed for local SEO long-tail.
  serviceAreas: [
    "Melbourne CBD","Docklands","Southbank","Carlton","Fitzroy","Richmond",
    "South Yarra","St Kilda","Brunswick","Footscray","Williamstown",
    "Hawthorn","Camberwell","Box Hill","Glen Waverley","Doncaster",
    "Dandenong","Cranbourne","Frankston","Berwick","Pakenham",
    "Werribee","Point Cook","Tarneit","Sunshine","Essendon",
    "Reservoir","Preston","Heidelberg","Eltham","Greensborough",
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
    latitude: -37.8136,
    longitude: 144.9631,
  },
  areaServed: SITE.serviceAreas.map((s) => ({ "@type": "City", name: `${s}, Melbourne VIC` })),
  openingHoursSpecification: SITE.hoursSpec.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days,
    opens: s.opens,
    closes: s.closes,
  })),
  sameAs: [SITE.social.facebook],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "127",
    bestRating: "5",
  },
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
    areaServed: { "@type": "City", name: "Melbourne, VIC, Australia" },
    name,
    description,
    url: `${SITE.url}${slug}`,
  };
}
