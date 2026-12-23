"use client";

import { useState } from "react";
import { formatArea, formatDimensions, formatPrice, statusLabel } from "@/lib/format";
import type { Block, GalleryItem, Lot } from "@/lib/schemas";
import { LotModal } from "./lot-modal";
import { Badge, EmptyState, Input, Select } from "./ui";
import { Pagination } from "./ui/pagination";

const PAGE_SIZE = 12;
const initial = { query: "", block: "", status: "", minArea: "", sort: "code" };

type Props = { lots: Lot[]; blocks: Block[]; images: GalleryItem[]; whatsapp: string | null; siteName: string };

export function LotCatalog({ lots, blocks, images, whatsapp, siteName }: Props) {
  const [selected, setSelected] = useState<Lot | null>(null);
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const set = (key: keyof typeof initial) => (e: { target: { value: string } }) => {
    setFilters({ ...filters, [key]: e.target.value });
    setPage(1);
  };
  const query = filters.query.trim().toLowerCase();
  const results = lots
    .filter((l) => (!query || l.code.toLowerCase().includes(query)) && (!filters.block || l.blockId === filters.block) && (!filters.status || l.status === filters.status) && (!filters.minArea || l.areaM2 >= Number(filters.minArea)))
    .sort((a, b) => (filters.sort === "area-asc" ? a.areaM2 - b.areaM2 : filters.sort === "area-desc" ? b.areaM2 - a.areaM2 : a.code.localeCompare(b.code, "es", { numeric: true })));
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const blockName = (id: string) => blocks.find((b) => b.id === id)?.name ?? "";

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-6 grid gap-4 rounded-3xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-5">
        <Input label="Código" type="search" placeholder="Buscar por código" value={filters.query} onChange={set("query")} />
        <Select label="Manzano" value={filters.block} onChange={set("block")}>
          <option value="">Todos</option>
          {blocks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </Select>
        <Select label="Estado" value={filters.status} onChange={set("status")}>
          <option value="">Todos</option>
          {[...new Set(lots.map((l) => l.status))].map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
        </Select>
        <Input label="Superficie mínima (m²)" type="number" min="0" inputMode="numeric" value={filters.minArea} onChange={set("minArea")} />
        <Select label="Ordenar" value={filters.sort} onChange={set("sort")}>
          <option value="code">Por código</option>
          <option value="area-asc">Menor superficie</option>
          <option value="area-desc">Mayor superficie</option>
        </Select>
      </form>
      <p aria-live="polite" className="mb-4 text-sm text-muted">{results.length} {results.length === 1 ? "lote encontrado" : "lotes encontrados"}</p>
      {results.length === 0 ? (
        <EmptyState icon="bx-search-alt" title="Sin resultados" text="Ningún lote coincide con esos filtros.">
          <button type="button" className="min-h-12 rounded-full border border-brand px-6 font-bold text-brand" onClick={() => setFilters(initial)}>Limpiar filtros</button>
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((lot) => (
            <li key={lot.id}>
              <button type="button" onClick={() => setSelected(lot)} aria-haspopup="dialog" className="block h-full w-full text-left rounded-3xl border border-line bg-white p-5 transition-shadow hover:shadow-soft">
                <div className="flex items-center justify-between"><h2 className="text-2xl font-semibold">{lot.code}</h2><Badge tone={lot.status as "available"}>{statusLabel[lot.status]}</Badge></div>
                <p className="mt-1 text-sm text-muted">{blockName(lot.blockId)} · Lote {lot.number}</p>
                <p className="mt-4 text-3xl font-bold tabular-nums text-brand">{formatArea(lot.areaM2)}</p>
                <p className="mt-1 text-sm">Dimensiones: {formatDimensions(lot.dimensions)}</p>
                <p className="mt-1 text-sm">Precio: <strong>{formatPrice(lot.price)}</strong></p>
                <span className="mt-4 inline-flex items-center gap-1 font-bold text-brand">Ver descripción <i className="bx bx-right-arrow-alt text-xl" aria-hidden /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={page} total={pages} onChange={setPage} />
      <LotModal lot={selected} blockName={selected ? blockName(selected.blockId) : ""} images={images} whatsapp={whatsapp} siteName={siteName} onClose={() => setSelected(null)} />
    </>
  );
}
