import { LocationBlock, PageHero } from "@/components/blocks";
import { Section } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/ubicacion");

export default function Page() {
  return (
    <>
      <PageHero title="Ubicación" intro="Dónde encontrarnos y cómo visitar el terreno." path="/ubicacion" />
      <Section><LocationBlock /></Section>
    </>
  );
}
