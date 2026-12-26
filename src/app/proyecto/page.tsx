import { ConsultButton, PageHero } from "@/components/blocks";
import { Card, EmptyState, Section, SectionTitle } from "@/components/ui";
import { features, project } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/proyecto");

export default function Page() {
  const sections = project.sections.filter((s) => s.published && s.items.length);
  return (
    <>
      <PageHero title="El proyecto" intro={project.summary} imageId={project.heroImageId} path="/proyecto" />
      <Section>
        <SectionTitle title="Características" intro="Observaciones a partir de las fotografías aéreas." />
        <ul className="grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f.id}><Card className="h-full"><i className={`bx ${f.icon} text-3xl text-brand`} aria-hidden /><h3 className="mt-2 text-xl font-semibold">{f.title}</h3><p className="mt-1 text-muted">{f.text}</p></Card></li>
          ))}
        </ul>
      </Section>
      <Section className="bg-white">
        <SectionTitle title="Información técnica" />
        {sections.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((s) => (
              <Card key={s.id}>
                <h3 className="flex items-center gap-2 text-xl font-semibold"><i className={`bx ${s.icon} text-brand`} aria-hidden />{s.title}</h3>
                <ul className="mt-3 list-disc pl-5">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState icon="bx-file" title="Ficha técnica en preparación" text="La información de infraestructura, servicios, áreas verdes y accesos se publicará cuando esté documentada.">
            <ConsultButton label="Preguntar por el proyecto" message="Hola, quiero información técnica sobre Urbanización La Esperanza." />
          </EmptyState>
        )}
      </Section>
    </>
  );
}
