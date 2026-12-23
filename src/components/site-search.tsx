"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "./ui";

export type SearchEntry = { id: string; type: string; title: string; text: string; href: string };
const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = words.length ? entries.filter((e) => words.every((w) => normalize(`${e.type} ${e.title} ${e.text}`).includes(w))) : [];
  return (
    <>
      <Input label="¿Qué está buscando?" type="search" placeholder="Precio, visita, ubicación, fotos…" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="mt-4 flex flex-wrap gap-2">
        {["Precio", "Visita", "Servicios", "Ubicación", "Pago"].map((s) => (
          <button key={s} type="button" onClick={() => setQuery(s)} className="min-h-11 rounded-full border border-line bg-white px-5 font-bold">{s}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-muted">{words.length ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}` : "Escriba una palabra o elija una sugerencia."}</p>
      <ul className="mt-3 space-y-3">
        {results.map((r) => (
          <li key={r.id}>
            <Link href={r.href} className="block rounded-3xl border border-line bg-white p-5 hover:shadow-soft">
              <span className="text-sm text-brand">{r.type}</span>
              <strong className="block text-lg">{r.title}</strong>
              <span className="text-muted">{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
