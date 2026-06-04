import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE } from "../lib/seo";

export const metadata = {
  title: "Privacy Policy | ARG Professional Cleaners Melbourne",
  description: "How ARG Professional Cleaners collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function Privacy() {
  return (
    <>
      <Header />
      <section className="section" style={{ paddingTop: "8rem", maxWidth: 820, margin: "0 auto" }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Privacy</span>
        </nav>
        <h1 className="section-heading">Privacy Policy</h1>
        <p>{SITE.name} ("we", "us") respects your privacy. This page explains what we collect, why, and how to contact us with questions.</p>
        <h2>Information we collect</h2>
        <p>When you submit a quote request we collect your name, email, phone, suburb, service type, preferred date, and any notes you provide. We also collect standard server logs (IP, browser, page visited).</p>
        <h2>How we use it</h2>
        <p>To respond to your quote request, schedule the job, and communicate during and after the clean. We never sell or share your details with third parties for marketing.</p>
        <h2>Storage</h2>
        <p>Lead data is stored in our internal Google Workspace (Sheets, Gmail). Access is restricted to operations staff.</p>
        <h2>Your rights</h2>
        <p>You can request a copy or deletion of your data at any time by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        <h2>Contact</h2>
        <p>{SITE.name} · {SITE.address.street}, {SITE.address.suburb} {SITE.address.state} {SITE.address.postcode}</p>
      </section>
      <Footer />
    </>
  );
}
