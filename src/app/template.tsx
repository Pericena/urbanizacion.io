import type { ReactNode } from "react";

// Se vuelve a montar en cada navegación: produce la transición entre páginas.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
