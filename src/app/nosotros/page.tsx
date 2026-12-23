import { ConsultButton, PageHero } from "@/components/blocks";
import { Card, Section } from "@/components/ui";
import { about, site } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/nosotros");

export default function Page() {
  const sections = [about.history, about.mission, about.vision, about.philosophy].filter((s) => s.published && s.text);
  const values = about.values.filter((v) => v.published);
  return (
    <>
      <PageHero title="Nosotros" intro={about.presentation.text} imageId={about.heroImageId} path="/nosotros" />
      <Section>
        <Card className="mb-8 text-center">
          <p className="text-muted">Desarrolla este proyecto inmobiliario</p>
          <p className="mt-1 text-2xl font-bold tracking-wide text-brand uppercase">{site.developer}</p>
        </Card>
        {sections.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((s) => <Card key={s.id}><h2 className="text-2xl font-semibold">{s.title}</h2><p className="mt-3 text-muted">{s.text}</p></Card>)}
          </div>
        )}
        {values.length > 0 && (
          <>
            <h2 className="mt-12 text-3xl font-semibold">Valores</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {values.map((v) => <li key={v.id} className="border-t-2 border-accent pt-4"><h3 className="text-xl font-semibold">{v.title}</h3><p className="mt-2 text-muted">{v.text}</p></li>)}
            </ul>
          </>
        )}
        <div className="mt-10 text-center"><ConsultButton /></div>
      </Section>
    </>
  );
}
