import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export const dynamic = "force-static";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    lang: site.language,
    start_url: `${base}/`,
    display: "standalone",
    background_color: "#F8FAF7",
    theme_color: "#46734D",
    icons: [192, 512].map((s) => ({ src: `${base}/images/branding/icon-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })),
  };
}
