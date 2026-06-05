import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyCTA from "../../components/StickyCTA";
import ClientInteractions from "../../components/ClientInteractions";
import ServiceLanding from "../../components/ServiceLanding";
import { getServices } from "../../lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Builders & Post-Construction Cleaning Brisbane — ARG Cleaners",
  description:
    "Post-construction cleaning across Brisbane & Logan. Plaster, paint over-spray, dust, debris removed. Handover-ready homes & commercial fitouts. Fixed-price quotes. Free quote.",
  alternates: { canonical: "/services/builders-cleaning" },
  openGraph: {
    title: "Builders & Post-Construction Cleaning Brisbane — ARG Cleaners",
    description: "Post-construction cleaning across Brisbane & Logan. Plaster, paint over-spray, dust, debris removed. Handover-ready homes & commercial fitouts. Fixed-price quotes. Free quote.",
    url: "/services/builders-cleaning",
    type: "website",
  },
};

const FAQS = [
  {
    q: "What does a builders clean include?",
    a: "Removal of plaster scrapings, paint over-spray, silicone, adhesive labels, construction dust from all surfaces — including under cabinetry, on top of architraves, inside cupboards, and across glass.",
  },
  {
    q: "Do you handle multi-stage builders cleans?",
    a: "Yes. We do rough cleans (post-frame), detail cleans (post-fitout) and final handover cleans. Quote per stage or one combined rate.",
  },
  {
    q: "Do you follow site rules on active build sites?",
    a: "Yes. Our crew arrives PPE-equipped and site-induction ready, and is briefed on site rules before arrival so we work safely around trades and handover deadlines.",
  },
  {
    q: "How quickly can you mobilise?",
    a: "Most projects 24–72 hours from quote acceptance. Larger jobs may need a site walk first.",
  },
];

const INCLUSIONS = [
  "Removal of plaster spray, paint over-spray, silicone residue",
  "Adhesive label and sticker removal from windows, appliances, fittings",
  "Construction dust extraction — ceilings, walls, surfaces, floors",
  "Detail wipe of all skirting boards, architraves, door frames",
  "Inside-and-out cabinetry vacuum and damp wipe",
  "Inside-outside window cleaning (ground floor / accessible)",
  "Bathroom commissioning: seal scrub, fitting polish, fixture wipe",
  "Tile, grout and stone surface neutral-pH clean",
  "Floor finish: vacuum + mop or polish as required",
  "Final handover walk-through with site supervisor",
];

export default async function Page() {
  const svc = (await getServices()).find((s) => s.slug === "/services/builders-cleaning") || {};
  return (
    <>
      <Header />
      <ServiceLanding
        slug="/services/builders-cleaning"
        title="Builders & Post-Construction Cleaning"
        h1={<>Brisbane <em className="hero-italic">builders clean</em> specialists.</>}
        intro="From single-room renos to full new-build handovers across Brisbane — plaster, paint, dust and debris removed. Property delivered photo-ready for the client walk-through."
        heroImg={svc.heroImg || "/images/IMG-20251127-WA0034.jpeg"}
        heroAlt={svc.heroImgAlt || "Window frames cleaned during post-construction handover in Brisbane"}
        fromPrice="0 (custom)"
        defaultService="Builders & Post-Construction"
        source="builders-landing"
        inclusions={INCLUSIONS}
        whyChoose={{
          heading: "Why Brisbane builders use ARG",
          body: "We've handed over apartments, townhouses, café fitouts and entire commercial floors. Our crew knows the difference between a rough clean, a detail clean and a final clean — and quotes them properly.",
          points: [
            { title: "Stage-aware", body: "We quote rough, detail and final separately so you only pay for what's needed." },
            { title: "On-site safe", body: "PPE-equipped and site-induction ready, briefed on site rules before arrival." },
            { title: "Fast mobilisation", body: "24–72 hours for most jobs. Tight deadlines welcome." },
            { title: "Client-ready", body: "We aim for the photo-ready finish your handover demands." },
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
