import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { SITE, BUSINESS_JSONLD } from "./lib/seo";
import WhatsAppFloating from "./components/WhatsAppFloating";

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
    default: `${SITE.name} — Melbourne's #1 Bond Cleaners | 100% Bond Back Guarantee`,
    template: `%s | ${SITE.name} Melbourne`,
  },
  description:
    "Melbourne's most trusted end of lease, bond, builders & commercial cleaners. 100% Bond Back Guarantee, $10M insured, 5-star rated. Servicing all Melbourne suburbs. Free instant quote.",
  keywords: [
    "bond cleaning Melbourne",
    "end of lease cleaning Melbourne",
    "vacate cleaning Melbourne",
    "builders cleaning Melbourne",
    "commercial cleaning Melbourne",
    "deep cleaning Melbourne",
    "move out cleaners Melbourne",
    "oven cleaning Melbourne",
    "bond back guarantee Melbourne",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Melbourne's Bond Back Cleaning Experts`,
    description:
      "100% Bond Back Guarantee. Real phone-shot results. Servicing Melbourne CBD, Inner & Outer Suburbs. Book in 60 seconds.",
    images: [{ url: "/images/arg-logo.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Melbourne Bond Cleaners`,
    description: "100% Bond Back Guarantee. $10M Insured. 5-Star Rated.",
    images: ["/images/arg-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${dmSans.variable} ${dmSerifDisplay.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_JSONLD) }}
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
        {children}
        <WhatsAppFloating />
      </body>
    </html>
  );
}
