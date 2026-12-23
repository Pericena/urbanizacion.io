"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => setShow(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Subir al inicio de la página"
      // inert: oculto tampoco recibe el foco del teclado
      inert={!show}
      className={`fixed right-5 bottom-40 z-20 grid size-12 place-items-center rounded-full border border-brand bg-white text-brand shadow-soft hover:bg-brand hover:text-white lg:bottom-24 ${show ? "opacity-100" : "translate-y-4 opacity-0"}`}
    >
      <i className="bx bx-up-arrow-alt text-3xl" aria-hidden />
    </button>
  );
}
