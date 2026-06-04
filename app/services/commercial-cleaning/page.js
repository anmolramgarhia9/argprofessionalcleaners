import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyCTA from "../../components/StickyCTA";
import ClientInteractions from "../../components/ClientInteractions";
import ServiceLanding from "../../components/ServiceLanding";

export const metadata = {
  title: "Commercial & Office Cleaning Melbourne — Recurring or One-Off | ARG",
  description:
    "Reliable commercial cleaning for Melbourne offices, retail, gyms, clinics and cafés. Weekly, fortnightly or one-off. $10M insured, uniformed crew. Free quote.",
  alternates: { canonical: "/services/commercial-cleaning" },
  openGraph: {
    title: "Commercial & Office Cleaning Melbourne — Recurring or One-Off | ARG",
    description: "Reliable commercial cleaning for Melbourne offices, retail, gyms, clinics and cafés. Weekly, fortnightly or one-off. $10M insured, uniformed crew. Free quote.",
    url: "/services/commercial-cleaning",
    type: "website",
  },
};

const FAQS = [
  {
    q: "Do you do after-hours commercial cleaning?",
    a: "Yes — most clients prefer evenings or early mornings. We schedule around your team and provide a single keyholder.",
  },
  {
    q: "Can you sign an ongoing service agreement?",
    a: "Yes. Weekly, fortnightly or monthly cleans on a rolling agreement. Cancel with 14 days' notice.",
  },
  {
    q: "Do you supply consumables (paper, soap, bin liners)?",
    a: "Optional. Either we supply at cost + 10%, or you supply directly. Your call.",
  },
  {
    q: "What's the minimum booking?",
    a: "Two hours minimum on hourly cleans. For larger venues we quote a flat rate per visit.",
  },
];

const INCLUSIONS = [
  "Dust, wipe and sanitise all workstations and surfaces",
  "Vacuum carpets, mop hard floors",
  "Full bathroom sanitisation: toilets, basins, mirrors, dispensers",
  "Kitchen / break room: surfaces, fridge exterior, microwave, sink",
  "Glass entrance doors and reception polish",
  "Bin emptying and liner replacement",
  "Touch-point disinfection (door handles, light switches, lift buttons)",
  "Stock check and re-order of consumables (optional)",
  "Digital sign-in / sign-off via shared log",
  "Single uniformed keyholder for after-hours access",
];

export default function Page() {
  return (
    <>
      <Header />
      <ServiceLanding
        slug="/services/commercial-cleaning"
        title="Commercial & Office Cleaning"
        h1={<>Melbourne <em className="hero-italic">commercial</em> cleaning, on schedule.</>}
        intro="Office, retail, gym, clinic and café cleaning across Melbourne. Weekly, fortnightly, monthly or one-off. Police-checked, uniformed crew. WorkSafe-compliant operations."
        heroImg="/images/20251127_162125.jpg.jpeg"
        heroAlt="Polished stainless steel kitchen sink in a Melbourne office"
        fromPrice="55/hr"
        defaultService="Commercial & Office Clean"
        source="commercial-landing"
        inclusions={INCLUSIONS}
        whyChoose={{
          heading: "Why Melbourne businesses choose ARG",
          body: "We treat your premises like a reputation, not a checklist. Consistent crews, transparent scopes, instant communication when something needs attention.",
          points: [
            { title: "Consistent crew", body: "Same faces every visit. They learn your space; standards stay high." },
            { title: "Instant comms", body: "WhatsApp / SMS / email — your operations manager always has a direct line." },
            { title: "$10M insured", body: "Public liability + WorkSafe Victoria coverage included." },
            { title: "Flexible cadence", body: "Scale up before audits, scale down in quiet periods." },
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
