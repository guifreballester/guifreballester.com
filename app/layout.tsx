import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/ui/back-to-top";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const TITLE = "Guifré Ballester | Product Lead, AI & Data Products";
const DESCRIPTION =
  "Product Lead at Hilbert, focused on measurable business value through AI and data products. Helped grow SE Ranking's Data API from $0 to $50K MRR in nine months.";

export const metadata: Metadata = {
  metadataBase: new URL("https://guifreballester.com"),
  title: {
    default: TITLE,
    template: "%s | Guifré Ballester",
  },
  description: DESCRIPTION,
  keywords: [
    "Guifré Ballester",
    "Product Lead",
    "Product Leadership",
    "Product Strategy",
    "B2B AI Products",
    "Data Products",
    "Hilbert",
    "API Product Manager",
    "Model Context Protocol",
    "MCP",
    "AI agents",
    "AI Search",
    "AEO",
    "Developer Platforms",
    "Platform Engineering",
    "SE Ranking",
  ],
  authors: [{ name: "Guifré Ballester" }],
  creator: "Guifré Ballester",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://guifreballester.com",
    siteName: "Guifré Ballester",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Guifré Ballester, Product Lead in AI and data products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Guifré Ballester",
  url: "https://guifreballester.com",
  jobTitle: "Product Lead",
  worksFor: { "@type": "Organization", name: "Hilbert", url: "https://hilberts.ai" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressCountry: "ES",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitat Politècnica de Catalunya",
  },
  knowsAbout: [
    "Product Strategy",
    "Product Team Leadership",
    "B2B AI and Data Products",
    "Pricing and Go-to-Market",
    "API Product Management",
    "Model Context Protocol (MCP)",
    "AI Search / Answer Engine Optimization",
    "Developer Platforms",
    "Platform Engineering",
  ],
  sameAs: ["https://www.linkedin.com/in/guifre-ballester/"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Guifré Ballester",
  url: "https://guifreballester.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${jetbrainsMono.variable} ${display.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]),
          }}
        />
        <div className="flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[#3453df] focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
