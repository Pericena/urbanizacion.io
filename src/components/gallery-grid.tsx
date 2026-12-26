"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryCategory, GalleryItem } from "@/lib/schemas";
import { Modal } from "./ui/modal";

export function GalleryGrid({ items, categories = [] }: { items: GalleryItem[]; categories?: GalleryCategory[] }) {
  const [category, setCategory] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef(0);

  const used = categories.filter((c) => items.some((i) => i.categoryId === c.id));
  const visible = category === "all" ? items : items.filter((i) => i.categoryId === category);
  const current = index === null ? null : visible[index];
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + visible.length) % visible.length));
  const control = "grid size-12 place-items-center rounded-full bg-white/15 text-2xl hover:bg-white/30";

  return (
    <>
      {used.length > 1 && (
        <div role="group" aria-label="Filtrar por categoría" className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {[{ id: "all", name: "Todas" }, ...used].map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className="min-h-11 shrink-0 rounded-full border border-line bg-white px-5 font-bold aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white">
              {c.name}
            </button>
          ))}
        </div>
      )}
      <ul key={category} className="gallery columns-2 gap-3 sm:gap-4 lg:columns-3">
        {visible.map((item, i) => (
          <li key={item.id} className="gallery-item mb-3 break-inside-avoid sm:mb-4">
            <button type="button" onClick={() => setIndex(i)} style={{ aspectRatio: `${item.width} / ${item.height}` }} className="group relative block w-full overflow-hidden rounded-2xl text-left sm:rounded-3xl" aria-label={`Ampliar: ${item.title}`}>
              <Image src={item.poster ?? item.src} alt={item.alt} fill sizes="(max-width: 1024px) 50vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-3 pt-10 text-sm font-bold text-white sm:p-4 sm:pt-10 sm:text-base">
                {item.type === "video" && <i className="bx bx-play-circle mr-1 align-middle text-xl" aria-hidden />}
                {item.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Modal
        open={current !== null}
        onClose={() => setIndex(null)}
        label={current?.title ?? "Vista ampliada"}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); }}
      >
        {current && (
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm">{index! + 1} / {visible.length}</p>
              <button type="button" className={control} onClick={() => setIndex(null)} aria-label="Cerrar"><i className="bx bx-x" aria-hidden /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {current.type === "video" ? (
                <video key={current.id} src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${current.src}`} poster={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${current.poster}`} controls playsInline className="h-full w-full" />
              ) : (
                <Image key={current.id} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              )}
            </div>
            <div className="flex items-center gap-3">
              {visible.length > 1 && <button type="button" className={control} onClick={() => move(-1)} aria-label="Anterior"><i className="bx bx-chevron-left" aria-hidden /></button>}
              <p className="flex-1 text-center"><strong>{current.title}</strong><br /><span className="text-sm text-white/75">{current.description}</span></p>
              {visible.length > 1 && <button type="button" className={control} onClick={() => move(1)} aria-label="Siguiente"><i className="bx bx-chevron-right" aria-hidden /></button>}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
