import type { Metadata } from "next";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://genuinegigs.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "GenuineGigs",
  title: { default: "GenuineGigs | Supply chain planning and procurement for manufacturers", template: "%s | GenuineGigs" },
  description: "Turn changing customer schedules into a dated plan, supplier commitments and buyer actions, with an AI assistant across all of it.",
  alternates: { canonical: "/" },
  creator: "GenuineGigs",
  publisher: "GenuineGigs",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "GenuineGigs | Supply chain planning and procurement for manufacturers",
    description: "Customers change the schedule. Your plan, suppliers and buyers keep up.",
    type: "website",
    url: "/",
    siteName: "GenuineGigs",
    images: [{ url: "/screens/control-tower.png", width: 1920, height: 1000, alt: "GenuineGigs Control Tower showing which parts run short and who they affect" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "GenuineGigs",
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon.png`,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: "GenuineGigs",
        url: `${siteUrl}/`,
        provider: { "@id": `${siteUrl}/#organization` },
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Supply chain planning and procurement for manufacturers: customer schedules, monthly replanning, shortages, suppliers, buyers and factory mail in one system, with the Gigi AI assistant.",
        featureList: ["Supply chain planning", "Customer schedules and monthly replanning", "Supplier capacity and communication", "Procurement", "Mail intake", "Gigi AI assistant"],
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" className="site-main">{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
