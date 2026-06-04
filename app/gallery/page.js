import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ClientInteractions from "../components/ClientInteractions";
import { PHOTOS } from "../lib/photos";
import { breadcrumbsLd } from "../lib/seo";

export const metadata = {
  title: "Cleaning Results Gallery — Real Melbourne Jobs | ARG Cleaners",
  description:
    "Real phone-shot results from Melbourne bond cleans, builders cleans and deep cleans. No stock photos. See the standard we deliver before you book.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Cleaning Results Gallery — Real Melbourne Jobs | ARG Cleaners",
    description: "Real phone-shot results from Melbourne bond cleans, builders cleans and deep cleans. No stock photos. See the standard we deliver before you book.",
    url: "/gallery",
    type: "website",
  },
};

export default function Gallery() {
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
          <p className="section-sub">No renders. No stock photos. Real phone shots from real Melbourne jobs.</p>
        </div>

        <div className="gallery-grid">
          {PHOTOS.map((p, i) => (
            <figure key={i} className="gallery-grid-item">
              <img src={p.src} alt={`${p.category} — ${p.caption}, Melbourne`} loading="lazy" />
              <figcaption>
                <span>{p.category}</span>
                <p>{p.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "4rem" }}>
          <Link href="/book" className="btn-primary">Get a quote for your property</Link>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <ClientInteractions />
    </>
  );
}
