import { JsonLd, PageHero } from "@/components/blocks";
import { GalleryGrid } from "@/components/gallery-grid";
import { Section } from "@/components/ui";
import { gallery } from "@/lib/data";
import { buildMetadata, siteUrl } from "@/lib/seo";

export const metadata = buildMetadata("/galeria");

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ImageGallery", name: "Galería", image: gallery.items.filter((i) => i.type === "image").map((i) => ({ "@type": "ImageObject", contentUrl: `${siteUrl}${i.src}`, name: i.title, description: i.description })) }} />
      <PageHero title="Galería" intro="Fotografías aéreas del terreno y su entorno." path="/galeria" />
      <Section><GalleryGrid items={gallery.items} categories={gallery.categories} /></Section>
    </>
  );
}
