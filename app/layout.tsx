import type { Metadata } from "next";
import { Inter, Inter_Tight, Cormorant_Garamond, Unbounded } from "next/font/google";
import "./globals.css";
import { SITE } from "@/app/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Humanverse | AI-Powered Digital Marketing Agency",
    template: "%s | Humanverse",
  },
  description:
    "AI-powered digital marketing agency for restaurants, hospitality and product brands worldwide. Social media, SEO, GEO, ads and AI video. Free audit.",
  openGraph: {
    type: "website",
    siteName: "Humanverse",
    locale: "en_IN",
  },
  icons: { icon: "/humanverse-mark-maroon.png" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  name: "Humanverse",
  description:
    "AI-native digital marketing agency for restaurants, hospitality and product brands worldwide.",
  url: SITE.url,
  logo: `${SITE.url}/humanverse-logo-maroon.png`,
  telephone: SITE.phone,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  areaServed: "Worldwide",
  founder: { "@type": "Person", name: "Mahika Aswani" },
  sameAs: [SITE.instagramHref],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${cormorant.variable} ${unbounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
