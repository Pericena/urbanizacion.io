"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/schemas";

type Props = { items: NavItem[]; logo: { src: string; width: number; height: number }; siteName: string };
const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));
const round = "grid size-11 place-items-center rounded-full border border-line bg-white hover:border-brand";

export function Header({ items, logo, siteName }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src={logo.src} width={logo.width} height={logo.height} alt={siteName} className="h-11 w-auto" priority unoptimized={!process.env.NEXT_PUBLIC_BASE_PATH} />
        </Link>
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex gap-1 rounded-full border border-line bg-white p-1 shadow-soft">
            {items.map((item) => (
              <li key={item.id}>
                <Link href={item.href} aria-current={isActive(path, item.href) ? "page" : undefined} className="block rounded-full px-4 py-2 text-sm font-bold text-muted hover:bg-brand/10 hover:text-brand aria-[current=page]:bg-brand aria-[current=page]:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2">
          <Link href="/buscar" onClick={() => setOpen(false)} aria-label="Buscar en el sitio" className={round}>
            <i className="bx bx-search text-2xl" aria-hidden />
          </Link>
          <button type="button" className={`${round} xl:hidden`} aria-expanded={open} aria-controls="menu-movil" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
            <i className={`bx ${open ? "bx-x" : "bx-menu"} text-2xl`} aria-hidden />
          </button>
        </div>
      </div>
      {open && (
        <>
          <nav id="menu-movil" aria-label="Menú móvil" className="max-h-[70dvh] overflow-y-auto border-t border-line bg-canvas xl:hidden">
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 p-5 sm:grid-cols-4">
              {items.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} onClick={() => setOpen(false)} aria-current={isActive(path, item.href) ? "page" : undefined} className="flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-white font-bold aria-[current=page]:border-brand aria-[current=page]:bg-brand aria-[current=page]:text-white">
                    <i className={`bx ${item.icon} text-3xl`} aria-hidden />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div aria-hidden onClick={() => setOpen(false)} className="absolute inset-x-0 top-full -z-10 h-dvh bg-ink/40 xl:hidden" />
        </>
      )}
      <div aria-hidden className="scroll-progress" />
    </header>
  );
}

export function MobileBar({ items }: { items: NavItem[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Accesos rápidos" className="fixed inset-x-3 bottom-3 z-30 rounded-3xl border border-line bg-white/95 p-1.5 shadow-soft backdrop-blur lg:hidden">
      <ul className="grid grid-flow-col auto-cols-fr gap-1">
        {items.filter((i) => i.mobileBar).map((item) => (
          <li key={item.id}>
            <Link href={item.href} aria-current={isActive(path, item.href) ? "page" : undefined} className="flex h-14 flex-col items-center justify-center rounded-2xl text-muted aria-[current=page]:bg-brand aria-[current=page]:text-white">
              <i className={`bx ${item.icon} text-2xl`} aria-hidden />
              <span className="text-[0.7rem] font-bold">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
