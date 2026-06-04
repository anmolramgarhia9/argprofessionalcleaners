import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyCTA from "../../components/StickyCTA";
import ClientInteractions from "../../components/ClientInteractions";
import ServiceLanding from "../../components/ServiceLanding";

export const metadata = {
  title: "End of Lease & Bond Cleaning Melbourne — 100% Bond Back Guarantee",
  description:
    "Melbourne's #1 end of lease cleaners. REA-compliant checklist, 72-hour re-clean shield, $10M insured. Fixed-price quotes from $260. Same-week bookings.",
  alternates: { canonical: "/services/end-of-lease-bond-cleaning" },
  openGraph: {
    title: "End of Lease & Bond Cleaning Melbourne — 100% Bond Back Guarantee",
    description: "Melbourne's #1 end of lease cleaners. REA-compliant checklist, 72-hour re-clean shield, $10M insured. Fixed-price quotes from $260. Same-week bookings.",
    url: "/services/end-of-lease-bond-cleaning",
    type: "website",
  },
};

const FAQS = [
  {
    q: "How much does end of lease cleaning cost in Melbourne?",
    a: "Bond cleans in Melbourne start from $260 for a 1-bed unit. Price scales by bedrooms, bathrooms, and condition. Get a fixed-price quote in 60 seconds with no obligation.",
  },
  {
    q: "What does the Bond Back Guarantee actually cover?",
    a: "Everything on a typical Victorian REA exit checklist: walls, baseboards, window tracks, carpets, ovens, range hoods, exhaust fans, cabinetry rails, and bathrooms. If your agent flags anything in the first 72 hours, we re-attend free.",
  },
  {
    q: "Do you bring all equipment and chemicals?",
    a: "Yes. Our crew arrives fully equipped with commercial degreasers, dual-motor HEPA vacuums, scrubbers and sanitising agents. You provide nothing.",
  },
  {
    q: "How soon can you book my Melbourne property?",
    a: "Most weeks we can offer next-day bookings. End-of-month is busy — book 3–5 days ahead where possible. Submit the quote form and we'll confirm availability within 2 hours.",
  },
  {
    q: "Are carpets and windows included?",
    a: "Yes — interior windows, tracks and frames are included. Steam carpet cleaning is bundled in our standard bond quote. External windows or special treatments are quoted separately if required.",
  },
];

const INCLUSIONS = [
  "Full kitchen detail: oven interior, racks, range hood, grates, splashback",
  "Cabinet rails, hinges, drawer runners — degreased & wiped",
  "Bathroom decalcification: shower glass, grout, tiles, taps, sinks",
  "Toilet sanitisation and seal scrub",
  "Window tracks, sills and interior glass",
  "Skirting boards, door frames and switch plates",
  "Ceiling fan blades, exhaust fan vents, air-con filters (front face)",
  "Carpet steam cleaning (standard inclusion)",
  "Mop, vacuum and finish all hard floors",
  "Digital before/after report sent to your inbox",
];

export default function Page() {
  return (
    <>
      <Header />
      <ServiceLanding
        slug="/services/end-of-lease-bond-cleaning"
        title="End of Lease Bond Cleaning"
        h1={<>Melbourne's <em className="hero-italic">100% Bond Back</em> end of lease cleaners.</>}
        intro="Our flagship program — engineered for Victorian agency handovers. Every surface, fitting and appliance on the REA checklist, finished to inspection standard. 72-hour re-clean shield if anything's flagged."
        heroImg="/images/20251126_140226.jpg.jpeg"
        heroAlt="Spotless bathroom result from end of lease bond clean in Melbourne"
        fromPrice="260"
        defaultService="End of Lease / Bond Clean"
        source="end-of-lease-landing"
        inclusions={INCLUSIONS}
        whyChoose={{
          heading: "Why Melbourne renters choose ARG",
          body: "We don't \"clean\" — we audit-prep. Every clean is built around the exact items property managers actually mark down for, with photo proof at every stage.",
          points: [
            { title: "Real REA checklist", body: "Built from 1,200+ actual Victorian handovers, not a generic template." },
            { title: "Agent liaison", body: "We talk directly to your real estate agent if any issue is raised." },
            { title: "72-hr re-clean", body: "Any flagged item — we re-attend within 24 hours at no cost." },
            { title: "Digital proof", body: "Before/after photos emailed to you for your records." },
          ],
        }}
        faqs={FAQS}
      />
      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
