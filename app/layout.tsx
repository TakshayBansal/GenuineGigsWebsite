import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "@/lib/site";

const description = "Turn changing customer schedules into a dated plan, supplier commitments and buyer actions, with an AI assistant across all of it.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "GenuineGigs",
  title: { default: "GenuineGigs · Supply chain planning and procurement for manufacturers", template: "%s · GenuineGigs" },
  description,
  creator: "GenuineGigs",
  publisher: "GenuineGigs",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "GenuineGigs · Supply chain planning and procurement for manufacturers",
    description,
    type: "website",
    url: "/",
    siteName: "GenuineGigs",
    images: [{ url: "/screens/control-tower.png", width: 1920, height: 1000, alt: "GenuineGigs Control Tower" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "GenuineGigs", url: `${siteUrl}/`, logo: `${siteUrl}/icon.png` },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: "GenuineGigs",
        url: `${siteUrl}/`,
        provider: { "@id": `${siteUrl}/#organization` },
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Supply chain planning and procurement for manufacturers: customer schedules, shortage planning, supplier communication, procurement and factory mail intake, with an AI assistant across all of it.",
        featureList: ["Customer schedule checks", "Monthly replanning", "Shortage planning and recovery", "Supplier capacity checks", "Procurement connected to planning", "Factory mail intake", "AI assistant"],
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Content is visible without JavaScript; the scroll-in animation only hides it once scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
