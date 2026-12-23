"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { formatArea, formatDimensions, formatPrice, statusLabel, whatsappUrl } from "@/lib/format";
import type { GalleryItem, Lot } from "@/lib/schemas";
import { Badge } from "./ui";
import { Modal } from "./ui/modal";

const primary = "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 font-bold text-ink";
const secondary = "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-brand px-6 font-bold text-brand";

type Props = { lot: Lot | null; blockName: string; images: GalleryItem[]; whatsapp: string | null; siteName: string; onClose: () => void; example?: boolean };

/** Ficha del lote: hoja inferior en el celular, ventana centrada en pantallas grandes. */
export function LotModal({ lot, blockName, images, whatsapp, siteName, onClose, example }: Props) {
  const [photo, setPhoto] = useState(0);
  const photos = lot ? images.filter((i) => lot.imageIds.includes(i.id)) : [];
  const current = photos[photo] ?? photos[0];
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const close = () => { setPhoto(0); setDrag(0); start.current = null; onClose(); };

  // Gestos sobre la foto y la barrita: abajo cierra la ficha, a los lados cambia de foto.
  const gestures = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || (e.target as HTMLElement).closest("button")) return;
      start.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      if (start.current) setDrag(Math.max(0, e.clientY - start.current.y));
    },
    onPointerUp: (e: PointerEvent) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      start.current = null;
      setDrag(0);
      if (dy > 110 && dy > Math.abs(dx)) close();
      else if (Math.abs(dx) > 50 && photos.length > 1) setPhoto((i) => (i + (dx < 0 ? 1 : photos.length - 1)) % photos.length);
    },
    onPointerCancel: () => { start.current = null; setDrag(0); },
  };

  return (
    <Modal
      open={lot !== null}
      onClose={close}
      label={lot ? `Descripción del lote ${lot.code}` : "Descripción del lote"}
      style={{ translate: `0 ${drag}px` }}
      className="sheet mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-0 text-left text-ink sm:my-auto sm:rounded-3xl"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      {lot && (
        <div>
          <div {...gestures} className="touch-none sm:touch-auto">
            <div className="flex justify-center py-3 sm:hidden"><span className="h-1.5 w-12 rounded-full bg-line" /></div>
          <div className="relative aspect-video bg-canvas">
            {current ? (
              <Image src={current.poster ?? current.src} alt={current.alt} fill sizes="(max-width: 672px) 100vw, 672px" className="object-cover" />
            ) : (
              <span className="absolute inset-0 grid place-items-center text-muted">Sin fotografías todavía</span>
            )}
            <button type="button" onClick={close} aria-label="Cerrar" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-white text-2xl shadow-soft">
              <i className="bx bx-x" aria-hidden />
            </button>
          </div>
          </div>
          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto px-6 pt-3">
              {photos.map((p, i) => (
                <button key={p.id} type="button" onClick={() => setPhoto(i)} aria-label={`Ver foto: ${p.title}`} aria-pressed={i === photo} className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-transparent aria-pressed:border-brand">
                  <Image src={p.poster ?? p.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="p-6">
            {example && <p className="mb-4 rounded-2xl bg-accent/15 px-4 py-3 text-sm font-bold">Ejemplo de ficha: los datos son ficticios y este lote no está a la venta.</p>}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">Lote {lot.code}</h2>
              <Badge tone={lot.status as "available"}>{statusLabel[lot.status]}</Badge>
            </div>
            <p className="text-muted">{blockName} · Lote {lot.number}</p>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {[["bx-area", "Superficie", formatArea(lot.areaM2)], ["bx-ruler", "Dimensiones", formatDimensions(lot.dimensions)], ["bx-purchase-tag", "Precio", formatPrice(lot.price)]].map(([icon, k, v]) => (
                <div key={k} className="rounded-2xl border border-line bg-canvas p-3">
                  <dt className="text-xs text-muted"><i className={`bx ${icon} mr-1 text-base text-brand`} aria-hidden />{k}</dt>
                  <dd className="mt-1 font-bold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-6 text-xl font-semibold">Descripción</h3>
            <p className="mt-2 text-muted">{lot.description ?? "La descripción de este lote todavía no está publicada."}</p>
            {!example && (
              <div className="sticky bottom-0 -mx-6 mt-6 -mb-6 flex flex-wrap gap-3 border-t border-line bg-white px-6 py-4">
                {whatsapp ? (
                  <a className={primary} target="_blank" rel="noopener noreferrer" href={whatsappUrl(whatsapp, `Hola, quiero información sobre el lote ${lot.code} de ${siteName}.`)}>
                    <i className="bx bxl-whatsapp text-xl" aria-hidden /> Consultar
                  </a>
                ) : (
                  <Link className={primary} href="/contacto">Consultar este lote</Link>
                )}
                <Link className={secondary} href={`/lotes/${lot.id}`}>Ver página completa</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

const sample: Lot = {
  id: "lot-ejemplo", code: "EJEMPLO", blockId: "block-ejemplo", number: 1, areaM2: 300,
  dimensions: { frontM: 12, depthM: 25 }, price: null, status: "available", imageIds: [],
  description: "Aquí irá la descripción del lote: ubicación dentro del manzano, calles que lo rodean, forma del terreno y servicios cercanos.",
};

export function LotExample({ images }: { images: GalleryItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand bg-white px-6 font-bold text-brand">
        <i className="bx bx-show text-xl" aria-hidden /> Ver ejemplo de ficha
      </button>
      <LotModal example lot={open ? { ...sample, imageIds: images.map((i) => i.id) } : null} blockName="Manzano de ejemplo" images={images} whatsapp={null} siteName="" onClose={() => setOpen(false)} />
    </>
  );
}
