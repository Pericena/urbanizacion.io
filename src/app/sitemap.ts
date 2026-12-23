import type { MetadataRoute } from "next";
import { gallery, publicLots, seoPages } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = gallery.items.filter((i) => i.type === "image").map((i) => `${siteUrl}${i.src}`);
  const pages = seoPages.filter((p) => p.path !== "/buscar").map((p) => ({
    url: `${siteUrl}${p.path === "/" ? "" : p.path}`,
    priority: p.path === "/" ? 1 : ["/lotes", "/proyecto", "/contacto"].includes(p.path) ? 0.8 : 0.6,
    ...((p.path === "/" || p.path === "/galeria") && { images }),
  }));
  return [...pages, ...publicLots.map((l) => ({ url: `${siteUrl}/lotes/${l.id}`, priority: 0.7 }))];
}
