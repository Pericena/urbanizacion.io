import { JsonLd, PageHero } from "@/components/blocks";
import { AreaCalculator, VisitForm } from "@/components/help-tools";
import { Section, SectionTitle } from "@/components/ui";
import { contact, faq, guide, site } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/ayuda");

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <PageHero title="Ayuda para comprar" intro="Qué revisar, respuestas rápidas y herramientas antes de decidir." path="/ayuda" />
      <Section id="guia" className="scroll-mt-20">
        <SectionTitle title="Antes de comprar un terreno" intro="Recomendaciones generales; no reemplazan la asesoría legal." />
        <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {guide.map((g, i) => (
            <li key={g.id} className="flex gap-4 border-t border-line pt-4">
              <span className="text-3xl font-bold text-brand tabular-nums">{i + 1}</span>
              <div><h3 className="text-xl font-semibold">{g.title}</h3><p className="mt-1 text-muted">{g.text}</p></div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="preguntas" className="scroll-mt-20 bg-white">
        <SectionTitle title="Preguntas frecuentes" />
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.id} className="rounded-3xl border border-line bg-canvas px-6 py-4">
              <summary className="font-bold">{f.question}</summary>
              <p className="mt-3 text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>
      <Section id="visita" className="scroll-mt-20">
        <SectionTitle title="Solicite una visita" />
        <VisitForm whatsapp={contact.whatsapp} siteName={site.name} />
      </Section>
      <Section className="bg-white">
        <SectionTitle title="Calculadora de superficie" />
        <AreaCalculator />
      </Section>
    </>
  );
}
