// Bloques de contenido compartidos entre páginas (Server Components).
import Image from "next/image";
import Link from "next/link";
import { branding, contact, getImage, location, navigation, site, social } from "@/lib/data";
import { whatsappUrl } from "@/lib/format";
import { siteUrl } from "@/lib/seo";
import { Breadcrumbs, Card, Container, EmptyState, PrimaryButton, SecondaryButton } from "./ui";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PageHero({ title, intro, imageId, path }: { title: string; intro: string; imageId?: string; path: string }) {
  const image = imageId ? getImage(imageId) : null;
  return (
    <div className="pt-6">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl }, { "@type": "ListItem", position: 2, name: title, item: `${siteUrl}${path}` }] }} />
      <Container>
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>
        {image && (
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[21/9]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 1152px) 100vw, 1088px" className="object-cover" />
          </div>
        )}
      </Container>
    </div>
  );
}

/** Enlaza a WhatsApp solo si hay un número registrado; si no, lleva a Contacto. */
export function ConsultButton({ message = contact.whatsappMessage, label = "Solicitar información", className }: { message?: string; label?: string; className?: string }) {
  if (!contact.whatsapp) return <PrimaryButton href="/contacto" className={className}>{label}</PrimaryButton>;
  return (
    <PrimaryButton href={whatsappUrl(contact.whatsapp, message)} target="_blank" rel="noopener noreferrer" className={className}>
      <i className="bx bxl-whatsapp text-xl" aria-hidden /> {label}
    </PrimaryButton>
  );
}

export function WhatsAppFloat() {
  const cls = "fixed right-4 bottom-22 z-20 flex h-14 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 font-bold text-white shadow-soft lg:bottom-6";
  const content = (
    <>
      <i className="bx bxl-whatsapp text-3xl" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </>
  );
  // Sin número registrado el botón lleva a Contacto, donde se explica el estado de los canales.
  if (!contact.whatsapp) return <Link href="/contacto" aria-label="WhatsApp: ver contacto" className={cls}>{content}</Link>;
  return (
    <a href={whatsappUrl(contact.whatsapp, contact.whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className={cls}>{content}</a>
  );
}

export function ContactDetails() {
  const rows = [
    { icon: "bxl-whatsapp", label: "WhatsApp", value: contact.whatsapp && `+${contact.whatsapp}`, href: contact.whatsapp && whatsappUrl(contact.whatsapp, contact.whatsappMessage) },
    { icon: "bx-phone", label: "Teléfono", value: contact.phone, href: contact.phone && `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: "bx-envelope", label: "Correo", value: contact.email, href: contact.email && `mailto:${contact.email}` },
    { icon: "bx-map", label: "Dirección", value: contact.address, href: null },
    { icon: "bx-time", label: "Horarios", value: contact.hours.map((h) => `${h.days}: ${h.time}`).join(" · ") || null, href: null },
  ].filter((r) => r.value);

  if (!rows.length && !social.length)
    return <EmptyState icon="bx-phone-off" title="Canales de contacto en preparación" text="Muy pronto publicaremos aquí el número de WhatsApp, el teléfono, el correo y los horarios de atención." />;

  return (
    <Card>
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-4 py-4">
            <i className={`bx ${r.icon} text-2xl text-brand`} aria-hidden />
            <div>
              <p className="text-sm text-muted">{r.label}</p>
              {r.href ? <a className="font-bold underline" href={r.href}>{r.value}</a> : <p className="font-bold">{r.value}</p>}
            </div>
          </li>
        ))}
      </ul>
      {social.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-muted">Síganos</p>
          <SocialLinks />
        </div>
      )}
    </Card>
  );
}

function MapFrame({ lat, lng, span, title, marker }: { lat: number; lng: number; span: number; title: string; marker?: boolean }) {
  const box = [lng - span, lat - span * 0.7, lng + span, lat + span * 0.7].join("%2C");
  return <iframe title={title} loading="lazy" className="h-80 w-full rounded-3xl border border-line" src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}${marker ? `&marker=${lat}%2C${lng}` : ""}`} />;
}

export function LocationBlock() {
  const fields = [
    ["Departamento", location.department],
    ["Provincia", location.province],
    ["Municipio", location.municipality],
    ["Zona", location.zone],
    ["Dirección", location.address],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  const c = location.coordinates;
  const office = location.office;
  const pin = c ?? office;

  if (!fields.length && !pin && !location.references.length && !location.access.length) {
    const ref = location.reference;
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <EmptyState icon="bx-map-pin" title="Ubicación exacta por confirmar" text="Todavía no publicamos la dirección del terreno. Consúltenos y le indicaremos cómo llegar.">
          <SecondaryButton href="/contacto">Consultar ubicación</SecondaryButton>
        </EmptyState>
        {ref && (
          <figure>
            <MapFrame lat={ref.lat} lng={ref.lng} span={0.12} title="Mapa de referencia de Santa Cruz de la Sierra" />
            <figcaption className="mt-2 text-sm text-muted">{ref.label}</figcaption>
          </figure>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <dl className="space-y-3">
          {fields.map(([k, v]) => (
            <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-bold">{v}</dd></div>
          ))}
          {c && <div><dt className="text-sm text-muted">Coordenadas</dt><dd className="font-bold tabular-nums">{c.lat}, {c.lng}</dd></div>}
        </dl>
        {!c && office && <p className="mt-4 text-sm text-muted">El mapa señala nuestra <strong>oficina</strong>, no el terreno. Consúltenos para visitar los lotes.</p>}
        {[["Referencias", location.references], ["Accesos", location.access]].map(([title, list]) =>
          list.length ? (
            <div key={title as string} className="mt-5">
              <h3 className="text-xl font-semibold">{title}</h3>
              <ul className="mt-2 list-disc pl-5">{(list as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ) : null,
        )}
      </Card>
      {pin && (
        <div>
          <iframe title={c ? `Mapa de ${site.name}` : `Mapa de la oficina de ${site.name}`} loading="lazy" className="h-80 w-full rounded-3xl border border-line" src={`https://maps.google.com/maps?q=${pin.lat}%2C${pin.lng}&z=17&hl=es&output=embed`} />
          <a className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-bold text-ink" href={`https://www.google.com/maps/dir/?api=1&destination=${pin.lat},${pin.lng}`} target="_blank" rel="noopener noreferrer">
            <i className="bx bx-navigation text-xl" aria-hidden /> {c ? "Cómo llegar" : "Cómo llegar a la oficina"}
          </a>
        </div>
      )}
    </div>
  );
}

export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {social.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className={`grid size-12 place-items-center rounded-full border ${tone === "dark" ? "border-white/25 hover:bg-white hover:text-ink" : "border-line hover:border-brand hover:bg-brand hover:text-white"}`}>
            <i className={`bx ${s.icon} text-2xl`} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pt-14 pb-28 text-white lg:pb-10">
      <Container className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div>
          <Image src={branding.logoOnDark.src} width={branding.logoOnDark.width} height={branding.logoOnDark.height} alt={site.name} className="h-14 w-auto" unoptimized={!process.env.NEXT_PUBLIC_BASE_PATH} />
          <p className="mt-4 max-w-md text-white/75">{site.tagline}. Información sujeta a confirmación antes de cualquier compra.</p>
          <p className="mt-4 text-sm text-white/75">Desarrolla este proyecto inmobiliario:<br /><strong className="text-base tracking-wide text-accent uppercase">{site.developer}</strong></p>
          {contact.email && <a className="mt-3 inline-block break-all underline" href={`mailto:${contact.email}`}>{contact.email}</a>}
          <div className="mt-4"><SocialLinks tone="dark" /></div>
        </div>
        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-2">
            {navigation.map((n) => (
              <li key={n.id}><Link href={n.href} className="inline-block py-1 hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <p className="border-t border-white/15 pt-6 text-sm text-white/60 md:col-span-2">© {new Date().getFullYear()} {site.name}</p>
      </Container>
    </footer>
  );
}
