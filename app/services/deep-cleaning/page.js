import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyCTA from "../../components/StickyCTA";
import ClientInteractions from "../../components/ClientInteractions";
import ServiceLanding from "../../components/ServiceLanding";
import { getServices } from "../../lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Deep & Spring Cleaning Brisbane — Top-to-Bottom Detail | ARG",
  description:
    "Brisbane deep cleans for tired homes — walls, fans, vents, ovens, grout, cabinetry restored. Photo-ready finish from $320. Free quote in 60 seconds.",
  alternates: { canonical: "/services/deep-cleaning" },
  openGraph: {
    title: "Deep & Spring Cleaning Brisbane — Top-to-Bottom Detail | ARG",
    description: "Brisbane deep cleans for tired homes — walls, fans, vents, ovens, grout, cabinetry restored. Photo-ready finish from $320. Free quote in 60 seconds.",
    url: "/services/deep-cleaning",
    type: "website",
  },
};

const FAQS = [
  {
    q: "How is a deep clean different from a regular clean?",
    a: "Regular cleans maintain. Deep cleans restore. We tackle build-up that's been ignored for months or years — soap scum, grease, dust on top of cabinets, fan blades, blind slats, window tracks.",
  },
  {
    q: "How long does a deep clean take?",
    a: "Typical 2-bed: 5–7 hours. 3-bed: 7–10 hours. Larger jobs split across two days with two crew members.",
  },
  {
    q: "Do I need to be home?",
    a: "No. Most clients drop us a key or use a lockbox. We send photos at start and end.",
  },
  {
    q: "Can I bundle a deep clean with carpet steam?",
    a: "Yes. Bundled rates apply when booked together — ask in the quote form.",
  },
];

const INCLUSIONS = [
  "Wall spot-clean and skirting board scrub",
  "Ceiling fan blades, light fittings, vent covers",
  "Inside oven, range hood, grates, splashback degrease",
  "Cabinet exterior + interior wipe (where empty)",
  "Bathroom decalcification — shower glass, grout, sealant",
  "Toilet, sink, mirror full sanitisation",
  "Window tracks, sills, interior glass",
  "Blinds dust and slat wipe (vertical / venetian)",
  "Carpet vacuum (steam clean as add-on)",
  "Mop, polish or buff all hard floors",
];

export default async function Page() {
  const svc = (await getServices()).find((s) => s.slug === "/services/deep-cleaning") || {};
  return (
    <>
      <Header />
      <ServiceLanding
        slug="/services/deep-cleaning"
        title="Deep / Spring Cleaning"
        h1={<>Brisbane <em className="hero-italic">deep cleans</em> that restore your home.</>}
        intro="A full top-to-bottom reset for tired homes across Brisbane. Walls, fans, vents, ovens, grout and cabinetry brought back to photo-ready. Perfect before guests, after illness, or just because."
        heroImg={svc.heroImg || "/images/20251124_184103.jpg.jpeg"}
        heroAlt={svc.heroImgAlt || "Pristine oven interior after Brisbane deep clean"}
        fromPrice="320"
        defaultService="Deep / Spring Clean"
        source="deep-clean-landing"
        inclusions={INCLUSIONS}
        whyChoose={{
          heading: "Why our deep cleans land different",
          body: "We're not vacuuming louder than the last person. We're stripping months of build-up from places most cleaners skip — and proving it with before/after shots.",
          points: [
            { title: "Tested chemistry", body: "Commercial-grade degreasers and neutral-pH stone-safe agents." },
            { title: "Up & under", body: "Top of cabinets, behind appliances, under furniture — we go there." },
            { title: "Photo proof", body: "Before/after images for the spots that actually changed." },
            { title: "No surprises", body: "Fixed price up-front. No add-on shocks at the door." },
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
