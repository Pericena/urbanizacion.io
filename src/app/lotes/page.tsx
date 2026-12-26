import { ConsultButton, PageHero } from "@/components/blocks";
import { LotCatalog } from "@/components/lot-catalog";
import { GalleryGrid } from "@/components/gallery-grid";
import { Section, SectionTitle } from "@/components/ui";
import { blocks, contact, gallery, publicLots, site } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/lotes");

export default function Page() {
  return (
    <>
      <PageHero title="Lotes" intro={publicLots.length ? "Busque terrenos por código, manzano, superficie y disponibilidad." : "Conozca los terrenos en fotografías y consulte superficies y disponibilidad."} path="/lotes" />
      <Section>
        {publicLots.length ? (
          <LotCatalog lots={publicLots} blocks={blocks} images={gallery.items} whatsapp={contact.whatsapp} siteName={site.name} />
        ) : (
          <>
            <SectionTitle title="Los terrenos" intro="Toque una fotografía para verla en grande." />
            <GalleryGrid items={gallery.items.filter((i) => i.categoryId !== "gallery-cat-001")} categories={gallery.categories} />
            <div className="mt-10 text-center">
              <ConsultButton label="Consultar disponibilidad" message="Hola, quiero saber qué lotes están disponibles en Urbanización La Esperanza." />
            </div>
          </>
        )}
      </Section>
    </>
  );
}
