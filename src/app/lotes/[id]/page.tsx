import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultButton } from "@/components/blocks";
import { GalleryGrid } from "@/components/gallery-grid";
import { Badge, Breadcrumbs, Card, Section } from "@/components/ui";
import { getBlockById, getImage, getLotById, publicLots, site } from "@/lib/data";
import { formatArea, formatDimensions, formatPrice, statusLabel } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

// La exportación estática exige al menos una ruta; sin lotes se genera una que muestra "no encontrado".
export const generateStaticParams = () => (publicLots.length ? publicLots.map((l) => ({ id: l.id })) : [{ id: "sin-lotes" }]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lot = getLotById((await params).id);
  if (!lot) return { title: "Lote no encontrado", robots: { index: false } };
  return buildMetadata(`/lotes/${lot.id}`, { title: `Lote ${lot.code}`, description: `Lote ${lot.code} de ${formatArea(lot.areaM2)} en ${site.name}.` });
}

export default async function Page({ params }: Props) {
  const lot = getLotById((await params).id);
  if (!lot) notFound();
  const data = [
    ["Manzano", getBlockById(lot.blockId)!.name],
    ["Número de lote", lot.number],
    ["Superficie", formatArea(lot.areaM2)],
    ["Dimensiones", formatDimensions(lot.dimensions)],
    ["Precio", formatPrice(lot.price)],
  ];
  return (
    <Section>
      <Breadcrumbs items={[{ label: "Lotes", href: "/lotes" }, { label: lot.code }]} />
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <h1 className="text-4xl font-semibold sm:text-5xl">Lote {lot.code}</h1>
        <Badge tone={lot.status as "available"}>{statusLabel[lot.status]}</Badge>
      </div>
      {lot.description && <p className="mt-4 max-w-2xl">{lot.description}</p>}
      <Card className="mt-8">
        <dl className="grid gap-5 sm:grid-cols-3">
          {data.map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="text-2xl font-bold tabular-nums">{v}</dd></div>)}
        </dl>
        <ConsultButton className="mt-6" label="Consultar este lote" message={`Hola, quiero información sobre el lote ${lot.code} de ${site.name}.`} />
      </Card>
      {lot.imageIds.length > 0 && <div className="mt-10"><GalleryGrid items={lot.imageIds.map(getImage)} /></div>}
    </Section>
  );
}
