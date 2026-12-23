import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "boxicons/css/boxicons.min.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer, JsonLd, WhatsAppFloat } from "@/components/blocks";
import { Splash, splashScript } from "@/components/splash";
import { BackToTop } from "@/components/back-to-top";
import { Header, MobileBar } from "@/components/header";
import { branding, contact, location, navigation, site, social } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  publisher: site.developer,
  category: "Bienes raíces",
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};
export const viewport: Viewport = { themeColor: "#46734D" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
      </head>
      <body>
        <Splash logo="/images/branding/isotipo.svg" name={site.name} tagline={site.tagline} />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Saltar al contenido</a>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, parentOrganization: { "@type": "Organization", name: site.developer }, url: siteUrl, logo: `${siteUrl}${branding.logo.src}`, ...(contact.phone && { telephone: contact.phone }), ...(contact.email && { email: contact.email }), ...(location.office && { location: { "@type": "Place", name: "Oficina de ventas", address: { "@type": "PostalAddress", addressRegion: location.department, addressCountry: "BO" }, geo: { "@type": "GeoCoordinates", latitude: location.office.lat, longitude: location.office.lng } } }), ...(social.length && { sameAs: social.map((s) => s.url) }) }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, alternateName: site.shortName, url: siteUrl, inLanguage: site.language }} />
        <Header items={navigation} logo={branding.logo} siteName={site.name} />
        <main id="contenido">{children}</main>
        <Footer />
        <BackToTop />
        <WhatsAppFloat />
        <MobileBar items={navigation} />
      </body>
    </html>
  );
}
