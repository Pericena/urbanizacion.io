import { PageHero } from "@/components/blocks";
import { SiteSearch, type SearchEntry } from "@/components/site-search";
import { Section } from "@/components/ui";
import { faq, features, gallery, guide, publicLots, seoPages } from "@/lib/data";
import { formatArea, statusLabel } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/buscar");

export default function Page() {
  const entries: SearchEntry[] = [
    ...seoPages.filter((p) => p.path !== "/buscar" && p.path !== "/").map((p) => ({ id: p.id, type: "Página", title: p.title, text: p.description, href: p.path })),
    ...faq.map((f) => ({ id: f.id, type: "Pregunta", title: f.question, text: f.answer, href: "/ayuda#preguntas" })),
    ...guide.map((g) => ({ id: g.id, type: "Guía del comprador", title: g.title, text: g.text, href: "/ayuda#guia" })),
    ...features.map((f) => ({ id: f.id, type: "Proyecto", title: f.title, text: f.text, href: "/proyecto" })),
    ...gallery.items.map((i) => ({ id: i.id, type: "Fotografía", title: i.title, text: i.description, href: "/galeria" })),
    ...publicLots.map((l) => ({ id: l.id, type: "Lote", title: l.code, text: `${formatArea(l.areaM2)}, ${statusLabel[l.status]}`, href: `/lotes/${l.id}` })),
  ];
  return (
    <>
      <PageHero title="Buscar" intro="Encuentre información, respuestas, fotografías y lotes." path="/buscar" />
      <Section><SiteSearch entries={entries} /></Section>
    </>
  );
}
