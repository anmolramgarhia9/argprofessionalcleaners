import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { getGallery } from "../lib/content";
import { breadcrumbsLd } from "../lib/seo";
import GalleryClient from "./GalleryClient";

// ISR: pre-render to static HTML, refresh CMS content every 10 min (SEO + Core Web Vitals).
export const revalidate = 600;

export const metadata = {
  title: "Cleaning Results Gallery — Real Brisbane Jobs | ARG Cleaners",
  description:
    "Real phone-shot results from Brisbane bond cleans, builders cleans and deep cleans. No stock photos. See the standard we deliver before you book.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Cleaning Results Gallery — Real Brisbane Jobs | ARG Cleaners",
    description: "Real phone-shot results from Brisbane bond cleans, builders cleans and deep cleans. No stock photos. See the standard we deliver before you book.",
    url: "/gallery",
    type: "website",
  },
};

export default async function Gallery() {
  const PHOTOS = await getGallery();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsLd([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ])),
        }}
      />
      <Header />

      <section className="section" style={{ paddingTop: "8rem" }}>
        <div className="section-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Gallery</span>
          </nav>
          <div className="section-label">Real Results</div>
          <h1 className="section-heading">Proof in our<br /><em>performance.</em></h1>
          <p className="section-sub">No renders. No stock photos. Real phone shots from real Brisbane jobs.</p>
        </div>

        <GalleryClient photos={PHOTOS} />
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
