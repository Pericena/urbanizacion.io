import { ContactDetails, LocationBlock, PageHero } from "@/components/blocks";
import { Section, SectionTitle } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/contacto");

export default function Page() {
  return (
    <>
      <PageHero title="Contacto" intro="Canales de atención de Urbanización La Esperanza." path="/contacto" />
      <Section><ContactDetails /></Section>
      <Section className="bg-white"><SectionTitle title="Ubicación" /><LocationBlock /></Section>
    </>
  );
}
