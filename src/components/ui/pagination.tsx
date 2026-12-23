export function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (page: number) => void }) {
  if (total <= 1) return null;
  const item = "min-h-11 min-w-11 rounded-full border border-line bg-white px-3 font-bold disabled:opacity-40";
  return (
    <nav aria-label="Paginación" className="mt-8 flex items-center justify-center gap-3">
      <button type="button" className={item} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
        <i className="bx bx-chevron-left" aria-hidden />
      </button>
      <span className="text-sm">Página {page} de {total}</span>
      <button type="button" className={item} disabled={page === total} onClick={() => onChange(page + 1)} aria-label="Página siguiente">
        <i className="bx bx-chevron-right" aria-hidden />
      </button>
    </nav>
  );
}
