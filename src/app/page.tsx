import Image from "next/image";
import Link from "next/link";
import { ConsultButton, ContactDetails, LocationBlock } from "@/components/blocks";
import { GalleryGrid } from "@/components/gallery-grid";
import { Badge, Container, EmptyState, Section, SectionTitle, SecondaryButton } from "@/components/ui";
import { about, features, gallery, getImage, project, publicLots, site, statistics } from "@/lib/data";
import { formatArea, statusLabel } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/");

export default function Home() {
  const hero = getImage("gallery-img-001");
  const second = getImage(project.heroImageId);
  const available = publicLots.filter((l) => l.status === "available").slice(0, 3);
  return (
    <>
      <div className="hero relative flex min-h-[34rem] overflow-hidden items-end sm:min-h-[40rem]">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-[#16241a]/90 via-[#16241a]/45 to-transparent" />
        <Container className="hero-text relative pb-12 text-white sm:pb-20">
          <p className="mb-3 text-sm font-bold tracking-widest text-accent uppercase">Un proyecto de {site.developer}</p>
          <h1 className="max-w-3xl text-5xl font-semibold sm:text-7xl">{site.name}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">{site.tagline}. Terrenos en un entorno verde, para construir su hogar o invertir en el futuro.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ConsultButton />
            <SecondaryButton href="/lotes">Ver lotes</SecondaryButton>
          </div>
        </Container>
      </div>

      <nav aria-label="Ayuda rápida" className="border-b border-line bg-white py-5">
        <Container>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["/ayuda#visita", "bx-calendar", "Pedir una visita"], ["/ayuda#guia", "bx-check-shield", "Cómo comprar seguro"], ["/ubicacion", "bx-map", "Ver el mapa"], ["/buscar", "bx-search", "Buscar información"]].map(([href, icon, label]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-14 items-center gap-3 rounded-2xl border border-line px-4 font-bold hover:border-brand">
                  <i className={`bx ${icon} text-2xl text-brand`} aria-hidden />{label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Un comienzo para su familia</h2>
            <p className="mt-4 text-lg">{about.presentation.text}</p>
            <p className="mt-4 text-muted">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SecondaryButton href="/nosotros">Sobre nosotros</SecondaryButton>
              <SecondaryButton href="/proyecto">Conocer el proyecto</SecondaryButton>
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-t-full rounded-b-3xl">
            <Image src={second.src} alt={second.alt} fill sizes="(max-width: 1024px) 100vw, 530px" className="object-cover" />
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionTitle title="Lo que se ve desde el aire" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f.id} className="flex gap-4 border-t border-line pt-5">
              <i className={`bx ${f.icon} text-3xl text-brand`} aria-hidden />
              <div><h3 className="text-xl font-semibold">{f.title}</h3><p className="mt-1 text-muted">{f.text}</p></div>
            </li>
          ))}
        </ul>
        {statistics.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-6 rounded-3xl bg-brand p-8 text-white md:grid-cols-4">
            {statistics.map((s) => (
              <div key={s.id} className="flex flex-col-reverse"><dt>{s.label}</dt><dd className="text-4xl font-bold tabular-nums">{s.value}</dd></div>
            ))}
          </dl>
        )}
      </Section>

      <Section>
        <SectionTitle title="Galería" action={<SecondaryButton href="/galeria">Ver galería</SecondaryButton>} />
        <GalleryGrid items={gallery.items.filter((i) => i.featured && i.id !== hero.id && i.id !== second.id)} />
      </Section>

      <Section className="bg-white">
        <SectionTitle title="Ubicación" />
        <LocationBlock />
      </Section>

      <Section>
        <SectionTitle title="Lotes disponibles" action={<SecondaryButton href="/lotes">Ver catálogo</SecondaryButton>} />
        {available.length ? (
          <ul className="grid gap-4 sm:grid-cols-3">
            {available.map((lot) => (
              <li key={lot.id} className="rounded-3xl border border-line bg-white p-5">
                <Badge tone="available">{statusLabel[lot.status]}</Badge>
                <h3 className="mt-3 text-2xl font-semibold">{lot.code}</h3>
                <p className="text-2xl font-bold text-brand">{formatArea(lot.areaM2)}</p>
                <SecondaryButton href={`/lotes/${lot.id}`} className="mt-4">Ver detalle</SecondaryButton>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon="bx-grid-alt" title="Catálogo en preparación" text="Estamos registrando los lotes con sus superficies y disponibilidad. Consúltenos para conocer las opciones actuales.">
            <ConsultButton label="Consultar disponibilidad" />
          </EmptyState>
        )}
      </Section>

      <div className="bg-brand py-16 text-center text-white">
        <Container>
          <h2 className="text-3xl font-semibold sm:text-4xl">Dé el primer paso hacia su terreno</h2>
          <p className="mx-auto mt-3 max-w-xl">Cuéntenos qué busca y le responderemos con la información confirmada del proyecto.</p>
          <ConsultButton className="mt-7" />
        </Container>
      </div>

      <Section>
        <SectionTitle title="Contacto" />
        <ContactDetails />
      </Section>
    </>
  );
}
