"use client";
import Link from "next/link";
import { SITE } from "../lib/seo";
import { useSiteSettings } from "../lib/useSiteSettings";

export default function StickyCTA() {
  const settings = useSiteSettings();
  const phone = settings?.contact?.phone || SITE.phone;
  const phoneTel = settings?.contact?.phoneTel || SITE.phoneTel;
  return (
    <div className="sticky-cta" role="region" aria-label="Quick contact">
      <Link href="/book" className="sticky-cta-btn sticky-cta-quote">
        Get Free Quote
      </Link>
    </div>
  );
}
