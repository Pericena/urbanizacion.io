import { LocationBlock, PageHero } from "@/components/blocks";
import { Section } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/ubicacion");

export default function Page() {
  return (
    <>
      <PageHero title="Ubicación" intro="Cómo llegar y qué hay alrededor." path="/ubicacion" />
      <Section><LocationBlock /></Section>
    </>
  );
}
