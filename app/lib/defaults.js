// Canonical default content. Serves two purposes:
//   1. Fallback when a Firestore collection/doc is empty or unreachable
//      (so public pages never break before seeding).
//   2. Seed source for /api/admin/seed.
//
// Mirrors the content that was previously hardcoded in the page components.

import { PHOTOS } from "./photos";

export const DEFAULT_GALLERY = PHOTOS.map((p, i) => ({
  ...p,
  order: i,
  visible: true,
}));

export const DEFAULT_FAQS = [
  { question: "What does the Bond Back Guarantee cover?", answer: "All cleaning tasks on a typical Queensland REA exit checklist — wall marks, carpets, baseboards, window tracks, ovens, range hoods, bathrooms and exhaust fans. If your agent flags anything within 72 hours, we re-attend free." },
  { question: "How soon can you attend my Brisbane property?", answer: "We usually need 3–5 days advance notice, especially end-of-month. For urgent handovers, submit the booking form and we'll attempt same-week fit-in." },
  { question: "Do you supply equipment and chemicals?", answer: "Yes. The crew arrives with commercial degreasers, dual-motor HEPA vacuums, sanitisers and scrubbing tools. You provide nothing." },
  { question: "Are there hidden costs?", answer: "Never. Quotes are fully fixed based on bedrooms / bathrooms / condition. The only adjustment is if condition is exceptional — we'll align with you before starting." },
  { question: "Which Brisbane suburbs do you service?", answer: "All of Greater Brisbane — CBD, Northside, Southside, East Brisbane, and Western Suburbs." },
  { question: "How fast can I get a quote and booking?", answer: "Our 60-second online form gives an instant fixed-price quote, and we confirm bookings within 2 hours during business hours — with same-week availability across Brisbane and Logan." },
  { question: "Can I book online?", answer: "Yes — our 60-second form gives a fixed-price quote. We confirm bookings within 2 hours during business hours." },
  { question: "Do you do commercial recurring cleans?", answer: "Yes — weekly, fortnightly or monthly. Single keyholder, consistent crew, transparent monthly invoicing." },
].map((f, i) => ({ ...f, order: i, visible: true }));

export const DEFAULT_SERVICES = [
  { slug: "/services/end-of-lease-bond-cleaning", title: "End of Lease / Bond Cleaning", short: "REA-compliant bond cleans with our 100% Bond Back Guarantee.", img: "/images/20251126_140226.jpg.jpeg", price: "From $300", heroImg: "/images/20251126_140226.jpg.jpeg", heroImgAlt: "Spotless bathroom result from end of lease bond clean in Brisbane" },
  { slug: "/services/builders-cleaning", title: "Builders & Post-Construction", short: "Plaster, dust, paint and debris removed. Handover-ready.", img: "/images/IMG-20251127-WA0034.jpeg", price: "Custom quote", heroImg: "/images/IMG-20251127-WA0034.jpeg", heroImgAlt: "Window frames cleaned during post-construction handover in Brisbane" },
  { slug: "/services/commercial-cleaning", title: "Commercial & Office Cleaning", short: "Recurring or one-off cleans for Brisbane offices, retail & gyms.", img: "/images/20251127_162125.jpg.jpeg", price: "From $55/hr", heroImg: "/images/20251127_162125.jpg.jpeg", heroImgAlt: "Polished stainless steel kitchen sink in a Brisbane office" },
  { slug: "/services/deep-cleaning", title: "Deep / Spring Cleaning", short: "Top-to-bottom surgical deep cleans for tired homes.", img: "/images/20251124_184103.jpg.jpeg", price: "From $320", heroImg: "/images/20251124_184103.jpg.jpeg", heroImgAlt: "Pristine oven interior after Brisbane deep clean" },
].map((s, i) => ({ ...s, order: i, visible: true }));

export const DEFAULT_HOME = {
  heroEyebrow: "Same-Week Bookings · Brisbane-Wide",
  heroTitleTop: "Brisbane's",
  heroTitleEm: "100% Bond Back",
  heroTitleBottom: "Cleaners.",
  heroBody:
    "ARG Professional Cleaners deliver inspection-ready bond, builders, deep & commercial cleaning across Brisbane. If your agent flags anything, we re-attend free within 72 hours.",
  bondPrice: "300",
  hourlyPrice: "55",
  trustPills: ["72-Hr Re-Clean Shield", "Bond Back Guarantee", "REA Checklist Compliant"],
  jobsCompleted: "",
  jobsLabel: "Jobs Completed",

  // Site logo (Header + Footer).
  logoSrc: "/images/arg-logo.png",

  // Homepage hero cards (2 images).
  heroImg1: "/images/20251126_132735.jpg.jpeg",
  heroImg1Alt: "Pristine timber flooring after bond clean in Brisbane apartment",
  heroImg2: "/images/20251126_140226.jpg.jpeg",
  heroImg2Alt: "Spotless glass shower screen after end of lease cleaning",

  // Homepage "Why ARG" sticky panels (3 images + labels).
  whyImg1: "/images/20251126_140226.jpg.jpeg",
  whyLabel1: "Spotless Glass Seal",
  whyImg2: "/images/20251127_162125.jpg.jpeg",
  whyLabel2: "Decalcified Sinks",
  whyImg3: "/images/IMG-20251127-WA0034.jpeg",
  whyLabel3: "Wiped Window Tracks",

  // About-page hero image.
  aboutHeroImg: "/images/20251125_135933.jpg.jpeg",
  aboutHeroImgAlt: "Detail finish from a Brisbane bond clean",
};

// Editable business contact details (NAP). Shown in the header, footer and
// contact page; admins edit these at /admin/contact. Seeded from the static
// SITE defaults so public output is unchanged until an owner edits them.
export const DEFAULT_CONTACT = {
  phone: "+61 415 159 143",
  email: "argprofessionalcleaners@gmail.com",
  addressStreet: "3 Breckenridge Road",
  addressSuburb: "Logan Reserve",
  addressState: "QLD",
  addressPostcode: "4133",
  hours: "Mon–Sun · 7:00am – 8:00pm",
  abn: "88 000 000 000",
  facebook: "https://www.facebook.com/1202359092952659",
};
