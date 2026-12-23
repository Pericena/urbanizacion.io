import { ConsultButton, PageHero } from "@/components/blocks";
import { LotCatalog } from "@/components/lot-catalog";
import { EmptyState, Section } from "@/components/ui";
import { LotExample } from "@/components/lot-modal";
import { blocks, contact, gallery, publicLots, showExample, site } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/lotes");

export default function Page() {
  return (
    <>
      <PageHero title="Lotes" intro="Busque terrenos por código, manzano, superficie y disponibilidad." path="/lotes" />
      <Section>
        {publicLots.length ? (
          <LotCatalog lots={publicLots} blocks={blocks} images={gallery.items} whatsapp={contact.whatsapp} siteName={site.name} />
        ) : (
          <EmptyState icon="bx-grid-alt" title="Catálogo en preparación" text="Todavía no hay lotes publicados. Consúltenos para conocer manzanos, superficies y disponibilidad.">
            <ConsultButton label="Consultar disponibilidad" />
            {showExample && <LotExample images={gallery.items.slice(0, 3)} />}
          </EmptyState>
        )}
      </Section>
    </>
  );
}
