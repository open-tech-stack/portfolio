import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/outfit";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import { AppProvider } from "@/lib/store";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Nestor COMPAORE — Ingénieur Logiciel & Data | Software & Data Engineer";
const description =
  "Portfolio de Nestor COMPAORE, ingénieur logiciel Full-Stack & Data (Next.js, React, NestJS, Python, Java) basé à Ouagadougou, Burkina Faso. Software & Data engineer portfolio.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  keywords: ["Nestor COMPAORE", "développeur Full-Stack", "ingénieur logiciel", "Data Science", "Next.js", "React", "NestJS", "Burkina Faso", "Ouagadougou", "Open Numeric", "portfolio"],
  authors: [{ name: "Nestor COMPAORE", url: "https://opennumeric.com" }],
  creator: "Nestor COMPAORE",
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: "/", siteName: "Nestor COMPAORE", images: [{ url: "/images/profile.jpg", width: 720, height: 720, alt: "Nestor COMPAORE" }], locale: "fr_FR", alternateLocale: ["en_US"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/profile.jpg"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#070b16", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nestor COMPAORE",
  jobTitle: "Software & Data Engineer",
  email: "mailto:tech00.02in@gmail.com",
  url: site,
  image: `${site}/images/profile.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Ouagadougou", addressCountry: "BF" },
  worksFor: { "@type": "Organization", name: "ATEC Burkina Faso" },
  founder: { "@type": "Organization", name: "Open Numeric", url: "https://opennumeric.com" },
  sameAs: ["https://github.com/open-tech-stack", "https://opennumeric.com"],
  knowsAbout: ["Next.js", "React", "TypeScript", "NestJS", "Python", "Java", "Rust", "Data Science", "Software architecture"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-tpl="aurora" data-theme="dark" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
