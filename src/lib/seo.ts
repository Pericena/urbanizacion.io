import type { Metadata } from "next";
import { branding, seoKeywords, seoPages, site } from "./data";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export function buildMetadata(path: string, override?: { title: string; description: string; keywords?: string[] }): Metadata {
  const page = override ?? seoPages.find((p) => p.path === path)!;
  const title = path === "/" ? { absolute: page.title } : page.title;
  const fullTitle = path === "/" ? page.title : `${page.title} | ${site.name}`;
  const images = [{ url: branding.ogImage, width: 1200, height: 630, alt: site.name }];
  return {
    title,
    description: page.description,
    keywords: [...seoKeywords, ...(page.keywords ?? [])],
    ...(path === "/buscar" && { robots: { index: false, follow: true } }),
    alternates: { canonical: path },
    openGraph: { type: "website", locale: site.locale, siteName: site.name, title: fullTitle, description: page.description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description: page.description, images: [branding.ogImage] },
  };
}
