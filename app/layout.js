import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { SITE, BUSINESS_JSONLD, SITE_JSONLD } from "./lib/seo";
import WhatsAppFloating from "./components/WhatsAppFloating";
import GtagPageView from "./components/GtagPageView";
import { SiteSettingsProvider } from "./lib/useSiteSettings";
import { getHomeContent, getContact } from "./lib/content";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif-display",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07264B",
};

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Brisbane & Logan Bond Cleaners | 100% Bond Back Guarantee`,
    template: `%s | ${SITE.name} Brisbane`,
  },
  description:
    "End of lease, bond, builders & commercial cleaners across Brisbane & Logan. 100% Bond Back Guarantee with a 72-hour free re-clean. REA-checklist compliant, fixed-price quotes. Free instant quote.",
  keywords: [
    "bond cleaning Brisbane",
    "end of lease cleaning Brisbane",
    "vacate cleaning Brisbane",
    "builders cleaning Brisbane",
    "commercial cleaning Brisbane",
    "deep cleaning Brisbane",
    "move out cleaners Brisbane",
    "oven cleaning Brisbane",
    "bond back guarantee Brisbane",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Brisbane's Bond Back Cleaning Experts`,
    description:
      "100% Bond Back Guarantee. Real phone-shot results. Servicing Brisbane CBD, Inner & Outer Suburbs. Book in 60 seconds.",
    images: [{ url: "/images/arg-logo.png", width: 512, height: 512, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Brisbane Bond Cleaners`,
    description: "100% Bond Back Guarantee. 72-hour free re-clean. REA-checklist compliant. Brisbane & Logan.",
    images: ["/images/arg-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/favicon.ico" },
};

export default async function RootLayout({ children }) {
  // Fetch site settings server-side so Header/StickyCTA/WhatsApp render the real
  // phone + logo in the initial HTML (no client fetch, no default-content flash).
  const [home, contact] = await Promise.all([getHomeContent(), getContact()]);
  const siteSettings = {
    logoSrc: home?.logoSrc || "/images/arg-logo.png",
    contact,
  };
  return (
    <html lang="en-AU" className={`${dmSans.variable} ${dmSerifDisplay.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_JSONLD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSONLD) }}
        />
        {process.env.NEXT_PUBLIC_GTAG_ID ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GTAG_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GTAG_ID}');`,
              }}
            />
          </>
        ) : null}
      </head>
      <body>
        <SiteSettingsProvider value={siteSettings}>
          {children}
          <WhatsAppFloating />
          <GtagPageView />
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
