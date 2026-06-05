import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE } from "../lib/seo";
import { getContact } from "../lib/content";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Terms & Conditions | ARG Professional Cleaners Brisbane",
  description: "Terms and conditions for cleaning services provided by ARG Professional Cleaners in Brisbane.",
  alternates: { canonical: "/terms" },
};

export default async function Terms() {
  const contact = await getContact();
  return (
    <>
      <Header />
      <section className="section" style={{ paddingTop: "8rem", maxWidth: 820, margin: "0 auto" }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Terms</span>
        </nav>
        <h1 className="section-heading">Terms &amp; Conditions</h1>
        <p>By booking a service with {SITE.name} you agree to these terms.</p>
        <h2>Bookings &amp; quotes</h2>
        <p>Quotes are based on the property details you provide. If conditions on arrival materially differ, we'll align with you before any price adjustment is made.</p>
        <h2>Bond Back Guarantee</h2>
        <p>For bond cleans, our 100% Bond Back Guarantee covers items on a standard Queensland REA exit checklist. If your agent identifies an issue within 72 hours of completion, we'll re-attend free of charge once notified by phone or email.</p>
        <h2>Cancellations</h2>
        <p>Cancellations within 24 hours of the booking incur a $50 fee to cover crew scheduling. We waive this where there is a genuine emergency.</p>
        <h2>Liability</h2>
        <p>{SITE.name} does not accept liability for pre-existing damage, fragile items left unsecured, or items not disclosed at quoting. Where a cleaning result is disputed, our 72-hour free re-clean applies.</p>
        <h2>Payment</h2>
        <p>Payment is due on completion via bank transfer or card. Commercial recurring contracts are invoiced monthly with 14-day terms.</p>
        <h2>Contact</h2>
        <p>Questions: <a href={`mailto:${contact.email}`}>{contact.email}</a> · <a href={`tel:${contact.phoneTel}`}>{contact.phone}</a></p>
      </section>
      <Footer />
    </>
  );
}
