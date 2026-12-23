// Esqueleto que se muestra mientras llega la siguiente página.
export default function Loading() {
  return (
    <div role="status" aria-label="Cargando" className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
      <div className="shimmer h-10 w-2/3 max-w-sm rounded-xl" />
      <div className="shimmer mt-4 h-5 w-full max-w-lg rounded-lg" />
      <div className="shimmer mt-8 aspect-video rounded-3xl sm:aspect-[21/9]" />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((i) => <div key={i} className="shimmer h-40 rounded-3xl" />)}
      </div>
    </div>
  );
}
